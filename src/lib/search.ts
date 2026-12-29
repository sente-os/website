import { readFile } from "node:fs/promises";
import { fileURLToPath } from "node:url";
import type { AstroIntegration } from "astro";
import { close, createIndex } from "pagefind";

const attribute = (tag: string, name: string) => tag.match(new RegExp(` ${name}="([^"]*)"`))?.[1] ?? "";
const plain = (html: string) => html.replace(/<[^>]+>/g, "").trim();

/** What a page has to be found by: the text in its `data-document`, a part to each heading that can be linked to. */
function parts(url: string, page: string) {
  const [, tag, text] = page.match(/(<div[^>]* data-document="[^>]*>)(.*?)<\/article>/s) ?? [];
  if (!tag) return [];
  const document = attribute(tag, "data-document");
  const chapter = attribute(tag, "data-chapter");
  return text.split(/(?=<h2[^>]* id=)/).flatMap((part) => {
    const [heading = ""] = part.match(/^<h2.*?<\/h2>/s) ?? [];
    const body = part.slice(heading.length);
    if (!plain(body)) return [];
    const title = plain(heading) || chapter || document;
    const from = heading && chapter ? `${document}, ${chapter}` : document;
    return {
      url: heading ? `${url}#${attribute(heading, "id")}` : url,
      content: `<html lang="en-GB"><body data-title="${title}" data-from="${from}" data-pagefind-meta="title[data-title], from[data-from]">${body}</body></html>`,
    };
  });
}

/** Writes the index the finder searches in Knowledge, once the pages are built. */
export const search: AstroIntegration = {
  name: "search",
  hooks: {
    "astro:build:done": async ({ dir, pages, logger }) => {
      const { index, errors } = await createIndex({});
      if (!index) throw new Error(errors.join("\n"));
      const read = pages
        .filter(({ pathname }) => pathname.startsWith("knowledge/"))
        .map(async ({ pathname }) => parts(`/${pathname}`, await readFile(new URL(`${pathname}index.html`, dir), "utf8")));
      const found = (await Promise.all(read)).flat();
      const failed = (await Promise.all(found.map((part) => index.addHTMLFile(part)))).flatMap(({ errors }) => errors);
      const written = await index.writeFiles({ outputPath: fileURLToPath(new URL("pagefind/", dir)) });
      await close();
      if (failed.length + written.errors.length) throw new Error([...failed, ...written.errors].join("\n"));
      logger.info(`${found.length} articles and sections of Knowledge can be searched`);
    },
  },
};
