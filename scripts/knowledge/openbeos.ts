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

/** What was drawn in table cells or in characters, drawn again in figures/: the words each begins with, its lines left out. */
const figures: { issue: string; file: string; begins: string }[] = [
  { issue: "10", file: "10-checkout", begins: "RepositoryWorkingCopy" },
  { issue: "10", file: "10-copies", begins: "RepositoryCopyA" },
  { issue: "14", file: "14-iochannel", begins: "clientsideserverside" },
  { issue: "16", file: "16-ffmpeg", begins: "specifichandlers" },
  { issue: "17", file: "17-servers", begins: "BWindow" },
  { issue: "17", file: "17-inside", begins: "MainThreads" },
  { issue: "32", file: "32-selected", begins: "ABCD" },
  { issue: "32", file: "32-queue", begins: "ThreadQueue" },
];
/** The elements of the original that a figure stands for, whose words are in it. */
const drawn = new Map<Node, string>();

const became: Record<string, string> = { i: "em", em: "em", cite: "em", b: "strong", strong: "strong", tt: "code", code: "code", sup: "sup" };
const blocks: Record<string, string> = { h1: "h3", h2: "h3", h3: "h3", h4: "h4", h5: "h4", h6: "h4", blockquote: "blockquote", ul: "ul", ol: "ol", li: "li", lh: "li", table: "table", tr: "tr", td: "td", th: "th" };
const loose = new Set(["p", "div", "center", "tbody", "thead"]);
const known = [...Object.keys(became), ...Object.keys(blocks), ...loose, "a", "br", "hr", "pre", "font", "img", "u", "style"];

const escaped = (text: string) => text.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
const textOf = (node: Node): string =>
  drawn.has(node) ? "" : node.nodeName === "#text" ? (node as DefaultTreeAdapterTypes.TextNode).value : node.nodeName === "style" ? "" : "childNodes" in node ? node.childNodes.map(textOf).join("") : "";
/** A program as it was meant: some lost their line ends to `<br>`, and some had every one doubled. */
function program(node: Node): string {
  const code = (function read(one: Node): string {
    return one.nodeName === "br" ? "\n" : one.nodeName === "#text" ? textOf(one) : "childNodes" in one ? one.childNodes.map(read).join("") : "";
  })(node).replace(/\r/g, "").replace(/^(\s*\n)+/, "").trimEnd();
  const lines = code.split("\n");
  const doubled = lines.length > 3 && lines.every((line, i) => i % 2 === 0 || !line.trim());
  return doubled ? lines.filter((_, i) => i % 2 === 0).join("\n") : code;
}
/** The cells of a table, a row at a time, but not those of a table inside it. */
const rowsOf = (table: Element): Element[][] =>
  table.childNodes.flatMap(function rows(one): Element[][] {
    if (one.nodeName === "tr") return [(one as Element).childNodes.filter(({ nodeName }) => nodeName === "td" || nodeName === "th") as Element[]];
    return "childNodes" in one ? one.childNodes.flatMap(rows) : [];
  });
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
    const figure = drawn.get(node);
    if (figure) return block(figure);
    if (name === "br") {
      if (/<br>\s*$/.test(words)) close();
      else words += "<br>";
    } else if (name === "hr") block("<hr>");
    else if (name === "img") {
      const src = link(attribute(element, "src") ?? "");
      if (src) block(`<img src="${src}" alt="${escaped(attribute(element, "alt") ?? "")}" loading="lazy">`);
    } else if (name === "pre") {
      const code = program(element);
      const lang = language(code);
      if (code) block(`<pre${lang ? ` class="${lang}"` : ""}>${escaped(code)}</pre>`);
    } else if (name === "table") {
      const rows = rowsOf(element);
      // A table with no two cells of words in a row only places what is in it.
      if (rows.every((cells) => cells.filter((cell) => textOf(cell).trim()).length < 2)) {
        for (const cell of rows.flat()) {
          close();
          for (const child of cell.childNodes) out(child);
        }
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
      const mark = became[name] ?? (href && `a href="${escaped(href).replace(/"/g, "%22")}"${href.startsWith("/") ? "" : ' target="_blank"'}`);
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
  const spans = ["colspan", "rowspan"].map((name) => [name, attribute(node as Element, name)]).filter(([, span]) => span && span !== "1");
  return `<${[node.nodeName, ...spans.map(([name, span]) => `${name}="${span}"`)].join(" ")}>${inline(node.childNodes).replace(/^<p>((?:(?!<\/p>).)*)<\/p>$/s, "$1")}</${node.nodeName}>`;
}

const bare = (nodes: Node[]) => nodes.map(textOf).join("").replace(/\s+/g, "");
const plain = (html: string) => parse(html).map(textOf).join("").replace(/\s+/g, " ").trim();
const slug = (title: string) => title.toLowerCase().replace(/&/g, " and ").normalize("NFD").replace(/[\u0300-\u036f'’]/g, "").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "") || "article";

const left = [...figures];
mkdirSync(to, { recursive: true });
const issues = Array.from({ length: 53 }, (_, i) => String(i + 1)).map((id) => {
  const page = new TextDecoder("windows-1252").decode(readFileSync(join(from, `nsl${id}.html`)));
  const [, date] = page.match(/<b>Issue \d+, (\d+ \w+ \d{4})<\/b>/) ?? [];
  if (!date) throw new Error(`${id} has no date`);
  const articles = [...page.matchAll(/<!-- Newsletter Article \(ID:\d+\) -->(.*?)<!-- \/ Newsletter Article -->/gs)].map(([, article]) => {
    const [head, title, by] = article.match(/^.*?<font face="verdana,arial" color="#331111">(.*?)<\/font><\/b>.*?<font size="-1">by(.*?)<\/font>.*?<\/table>\s*<\/td>\s*<\/tr>\s*<tr>\s*<td>\s*<font[^>]*>/s) ?? [];
    if (!head) throw new Error(`${id} has an article with no head`);
    const source = parse(article.slice(head.length).replace(/<\/font>\s*<\/td>\s*<\/tr>\s*$/, ""));
    source.forEach(function draw(node) {
      const words = ["table", "pre"].includes(node.nodeName) && bare([node]).replace(/[_|+=>-]/g, "");
      const at = words ? left.findIndex(({ issue, begins }) => issue === id && words.startsWith(begins)) : -1;
      if (at >= 0) drawn.set(node, `<figure class="drawing" tabindex="0">\n${readFileSync(join(import.meta.dirname, "figures", `${left.splice(at, 1)[0].file}.svg`), "utf8")}</figure>`);
      else if ("childNodes" in node) node.childNodes.forEach(draw);
    });
    const text = inline(source);
    const after = bare(parse(text.replace(/<figure.*?<\/figure>/gs, "")));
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
if (left.length) throw new Error(`Nothing was found to draw as ${left.map(({ file }) => file).join(", ")}`);
writeFileSync(join(to, "issues.json"), `${JSON.stringify(issues, null, 1)}\n`);
console.log(`${issues.length} issues, ${issues.reduce((sum, { articles }) => sum + articles.length, 0)} articles`);
