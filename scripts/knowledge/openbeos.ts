/** Makes src/content/openbeos/ from a folder of the OpenBeOS Newsletter's pages, as haiku-os.org has them.
    Only the markup is made simpler: an issue whose words come out different is refused. */
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { parseFragment, type DefaultTreeAdapterTypes } from "parse5";
import { language } from "./language.ts";

type Node = DefaultTreeAdapterTypes.ChildNode;
type Element = DefaultTreeAdapterTypes.Element;

const from = process.argv[2];
const to = "src/content/openbeos";
const legacy = "https://www.haiku-os.org/legacy-docs/openbeosnewsletter/";
/** The pictures Haiku still has, in public/knowledge/openbeos/. */
const pictures = /^images\/(howtogetobos\d|0618illustration[1-4])\.png$/;

const became: Record<string, string> = { i: "em", em: "em", cite: "em", b: "strong", strong: "strong", tt: "code", code: "code", sup: "sup" };
const blocks: Record<string, string> = { h1: "h3", h2: "h3", h3: "h3", h4: "h4", h5: "h4", h6: "h4", blockquote: "blockquote", ul: "ul", ol: "ol", li: "li", lh: "li", table: "table", tr: "tr", td: "td", th: "th" };
const loose = new Set(["p", "div", "center", "tbody", "thead"]);
const known = [...Object.keys(became), ...Object.keys(blocks), ...loose, "a", "br", "hr", "pre", "font", "img", "u", "style"];

const escaped = (text: string) => text.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
const textOf = (node: Node): string =>
  node.nodeName === "#text" ? (node as DefaultTreeAdapterTypes.TextNode).value : node.nodeName === "style" ? "" : "childNodes" in node ? node.childNodes.map(textOf).join("") : "";
const attribute = (node: Element, name: string) => node.attrs.find((one) => one.name === name)?.value.trim();
/** The authors wrote programs without escaping them: what is no tag of theirs is text. */
const parse = (html: string) =>
  parseFragment(
    html
      // Two articles were pasted in as whole pages.
      .replace(/<script.*?<\/script>|<title>.*?<\/title>|<!doctype[^>]*>|<\/?(?:html|head|body|meta)\b[^>]*>/gis, "")
      .replace(new RegExp(`<(?!/?(?:${known.join("|")})\\b[^<]*>|!--)`, "gi"), "&lt;")
      .replace(/&(?!#\d+|(?:lt|gt|amp|quot|nbsp|\w+uml|\w+dil|\w+cute|\w+circ|szlig);?(?!\w))/g, "&amp;"),
  ).childNodes;

function link(href: string) {
  const at = href.replace(/^['\s]+|['\s]+$|%20/g, "");
  const issue = at.match(/^nsl(?:\.php\?|)(\d+)/);
  if (issue) return `/knowledge/openbeos/${issue[1]}/`;
  if (pictures.test(at)) return `/knowledge/openbeos/${at.slice(7)}`;
  if (/^(https?|ftp):/.test(at)) return at;
  return /^samples\//.test(at) ? legacy + at : undefined;
}

/** The inside of a block: words, with the line breaks kept. */
const inline = (nodes: Node[]) => {
  const { out, end } = writer();
  for (const node of nodes) out(node);
  return end();
};

/** Writes blocks, and makes a paragraph of the words between two of them. */
function writer() {
  const done: string[] = [];
  let words = "";
  const close = () => {
    const text = words.replace(/^(\s|<br>)+|(\s|<br>)+$/g, "");
    words = "";
    const [, heading] = text.match(/^<strong>((?:(?!<\/?strong>|<br>).)+?)<\/strong>$/s) ?? [];
    if (heading && heading.length < 90 && /^[\w"'].*[^>\s]$/.test(heading) && !heading.includes("-&gt;")) done.push(`<h3>${heading}</h3>`);
    else if (text.replace(/<[^>]+>/g, "").trim() || text.includes("<img")) done.push(`<p>${text}</p>`);
  };
  const block = (html: string) => {
    close();
    done.push(html);
  };
  /** `marks` are the tags the words stand in, which end with each block. */
  const out = (node: Node, marks: string[] = []) => {
    const name = node.nodeName;
    if (name === "#text") {
      const text = escaped(textOf(node));
      words += text.trim() ? marks.reduceRight((inside, mark) => `<${mark}>${inside}</${mark.split(" ")[0]}>`, text) : text;
      return;
    }
    if (!("childNodes" in node) || name === "style") return;
    const element = node as Element;
    if (name === "br") {
      if (/<br>\s*$/.test(words)) close();
      else words += "<br>";
    } else if (name === "hr") block("<hr>");
    else if (name === "img") {
      const src = link(attribute(element, "src") ?? "");
      if (src) block(`<img src="${src}" alt="${escaped(attribute(element, "alt") ?? "")}" loading="lazy">`);
    } else if (name === "pre") {
      const code = textOf(element).replace(/\r/g, "");
      const lang = language(code);
      if (code.trim()) block(`<pre${lang ? ` class="${lang}"` : ""}>${escaped(code.replace(/^(\s*\n)+/, "").trimEnd())}</pre>`);
    } else if (name === "table") {
      const cells = element.childNodes.flatMap(function cells(one): Node[] {
        return ["td", "th"].includes(one.nodeName) ? [one] : "childNodes" in one ? one.childNodes.flatMap(cells) : [];
      });
      // A table of one cell only draws a box.
      if (cells.length === 1) {
        close();
        for (const child of (cells[0] as Element).childNodes) out(child);
        close();
      } else block(`<table>${element.childNodes.map(row).join("")}</table>`);
    } else if (blocks[name]) {
      const tag = blocks[name];
      if (tag === "li" || tag === "blockquote") {
        const inside = inline(element.childNodes);
        if (inside) block(`<${tag}>${tag === "li" ? inside.replace(/^<p>((?:(?!<\/p>).)*)<\/p>/s, "$1") : inside}</${tag}>`);
      } else if (tag === "ul" || tag === "ol") {
        const items = element.childNodes.map((child) => (["li", "lh"].includes(child.nodeName) ? inline([child]) : textOf(child).trim() ? `<li>${inline([child])}</li>` : ""));
        block(`<${tag}>${items.join("")}</${tag}>`);
      } else block(`<${tag}>${escaped(textOf(element).trim())}</${tag}>`);
    } else if (loose.has(name)) {
      close();
      for (const child of element.childNodes) out(child, marks);
      close();
    } else {
      const href = name === "a" ? link(attribute(element, "href") ?? "") : undefined;
      const mark = became[name] ?? (href && `a href="${escaped(href).replace(/"/g, "%22")}"`);
      for (const child of element.childNodes) out(child, mark && !marks.includes(mark) ? [...marks, mark] : marks);
    }
  };
  const end = () => {
    close();
    return done.join("\n");
  };
  return { out, end };
}

function row(node: Node): string {
  if (!("childNodes" in node)) return "";
  if (!["tr", "td", "th"].includes(node.nodeName)) return node.childNodes.map(row).join("");
  if (node.nodeName === "tr") return `<tr>${node.childNodes.map(row).join("")}</tr>`;
  return `<${node.nodeName}>${inline(node.childNodes).replace(/^<p>((?:(?!<\/p>).)*)<\/p>$/s, "$1")}</${node.nodeName}>`;
}

const bare = (nodes: Node[]) => nodes.map(textOf).join("").replace(/\s+/g, "");
const plain = (html: string) => parse(html).map(textOf).join("").replace(/\s+/g, " ").trim();
const slug = (title: string) => title.toLowerCase().replace(/&/g, " and ").normalize("NFD").replace(/[\u0300-\u036f'’]/g, "").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "") || "article";

mkdirSync(to, { recursive: true });
const issues = Array.from({ length: 53 }, (_, i) => String(i + 1)).map((id) => {
  const page = new TextDecoder("windows-1252").decode(readFileSync(join(from, `nsl${id}.html`)));
  const [, date] = page.match(/<b>Issue \d+, (\d+ \w+ \d{4})<\/b>/) ?? [];
  if (!date) throw new Error(`${id} has no date`);
  const articles = [...page.matchAll(/<!-- Newsletter Article \(ID:\d+\) -->(.*?)<!-- \/ Newsletter Article -->/gs)].map(([, article]) => {
    const [head, title, by] = article.match(/^.*?<font face="verdana,arial" color="#331111">(.*?)<\/font><\/b>.*?<font size="-1">by(.*?)<\/font>.*?<\/table>\s*<\/td>\s*<\/tr>\s*<tr>\s*<td>\s*<font[^>]*>/s) ?? [];
    if (!head) throw new Error(`${id} has an article with no head`);
    const source = parse(article.slice(head.length).replace(/<\/font>\s*<\/td>\s*<\/tr>\s*$/, ""));
    const text = inline(source);
    const after = bare(parse(text));
    const before = bare(source);
    if (after !== before) {
      const at = [...before].findIndex((letter, i) => letter !== after[i]);
      console.error(`${id}, ${plain(title)}: other words at ${before.slice(at - 30, at + 50)} | ${after.slice(at - 30, at + 50)}`);
      process.exitCode = 1;
    }
    return { id: slug(plain(title)), title: plain(title), by: plain(by), text };
  });
  if (!articles.length) throw new Error(`${id} has no articles`);
  const html = articles.map(({ id, title, by, text }) => `<h2 id="${id}">${escaped(title)}</h2>${by ? `<p class="by">By ${escaped(by)}</p>` : ""}\n${text}`);
  writeFileSync(join(to, `${id}.html`), `${html.join("\n<hr>\n")}\n`);
  return { id, date: new Date(`${date} UTC`).toISOString().slice(0, 10), articles: articles.map(({ id, title, by }) => ({ id, title, by })) };
});
writeFileSync(join(to, "issues.json"), `${JSON.stringify(issues, null, 1)}\n`);
console.log(`${issues.length} issues, ${issues.reduce((sum, { articles }) => sum + articles.length, 0)} articles`);
