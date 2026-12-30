import { readFile } from "node:fs/promises";
import { fileURLToPath } from "node:url";
import type { AstroIntegration } from "astro";
import { close, createIndex } from "pagefind";
import { parse, serializeOuter, type DefaultTreeAdapterTypes } from "parse5";

type Node = DefaultTreeAdapterTypes.Node;
type Child = DefaultTreeAdapterTypes.ChildNode;

const childrenOf = (node: Node): Child[] => ("childNodes" in node ? node.childNodes : []);
const attribute = (node: Node, name: string) => ("attrs" in node ? node.attrs.find((one) => one.name === name)?.value : undefined);
const textOf = (node: Node): string => ("value" in node ? node.value : childrenOf(node).map(textOf).join(""));
const quoted = (text: string) => text.replaceAll("&", "&amp;").replaceAll('"', "&quot;");

function documentIn(node: Node): Node | undefined {
  if (attribute(node, "data-document")) return node;
  for (const child of childrenOf(node)) {
    const found = documentIn(child);
    if (found) return found;
  }
}

/** What a page has to be found by: the text in its `data-document`, a part to each heading that can be linked to. */
function parts(url: string, page: string) {
  const text = documentIn(parse(page));
  if (!text) return [];
  const document = attribute(text, "data-document")!;
  const chapter = attribute(text, "data-chapter");
  const found: { heading?: Child; body: Child[] }[] = [{ body: [] }];
  for (const node of childrenOf(text)) {
    if (node.nodeName === "h2" && attribute(node, "id")) found.push({ heading: node, body: [] });
    else found.at(-1)!.body.push(node);
  }
  return found
    .filter(({ body }) => body.some((node) => textOf(node).trim()))
    .map(({ heading, body }) => {
      const title = heading ? textOf(heading).trim() : (chapter ?? document);
      const from = heading && chapter ? `${document}, ${chapter}` : document;
      return {
        url: heading ? `${url}#${attribute(heading, "id")}` : url,
        content: `<html lang="en-GB"><body data-title="${quoted(title)}" data-from="${quoted(from)}" data-pagefind-meta="title[data-title], from[data-from]">${body.map((node) => serializeOuter(node)).join("")}</body></html>`,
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
