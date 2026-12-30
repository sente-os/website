/** Makes src/content/newsletters/ from a folder of the Be Newsletters' pages, as haiku-os.org has them.
    Their licence allows no changes: only the markup is made simpler, and an issue whose words come out
    different is refused. */
import { mkdirSync, readdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { language } from "./language.ts";

const from = process.argv[2];
const to = "src/content/newsletters";
const kept = new Set("p code pre em strong sup ul ol li table thead tbody tr th td blockquote br hr h2 h3 h4 h5 a".split(" "));
const single = new Set(["br", "hr", "img", "col"]);
const legacy = "https://www.haiku-os.org/legacy-docs/";

const attribute = (tag: string, name: string) => tag.match(new RegExp(`\\s${name}="([^"]*)"`))?.[1];
const words = (html: string) => html.replace(/<[^>]+>/g, "").replace(/\s+/g, "");
const entities: Record<string, string> = { lt: "<", gt: ">", quot: '"', amp: "&" };
const plain = (html: string) =>
  html.replace(/<[^>]+>/g, "").replace(/&(lt|gt|quot|amp);/g, (_, name) => entities[name]).replace(/\s+/g, " ").trim();
const plainLines = (html: string) => html.replace(/<[^>]+>/g, "");
/** The original names the language of most programs. */
function languageOf(name: string, code: string) {
  const [, given] = name.match(/^programlisting ?(\w*)$/) ?? [];
  if (given === undefined) return "";
  return given === "bash" ? "sh" : given || language(code);
}

const files = readdirSync(from).filter((file) => /^Issue\d+-\d+\.html$/.test(file));
const pages = new Map(files.map((file) => [file.slice(5, -5), readFileSync(join(from, file), "utf8")]));
const targets = new Set([...pages.values()].flatMap((page) => [...page.matchAll(/href="[^"#]*#([^"]+)"/g)].map(([, id]) => id)));

function link(href: string) {
  const issue = href.match(/^(?:\.\/)?Issue(\d+-\d+)\.html(#.*)?$/);
  if (issue) return `/knowledge/newsletters/${issue[1]}/${issue[2] ?? ""}`;
  const volume = href.match(/^(?:\.\/)?volume(\d)\.html/);
  if (volume) return `/knowledge/newsletters/volume-${volume[1]}/`;
  if (href.startsWith("../")) return legacy + href.slice(3);
  if (/^(#|[a-z]+:)/.test(href)) return href;
  return `${legacy}benewsletter/${href}`;
}

/** Another site opens in a tab of its own, as everywhere on ours. */
const tab = (href: string) => (/^(https?|ftp):/.test(href) ? ' target="_blank"' : "");

function convert(source: string) {
  const out: string[] = [];
  /** What each open tag became, to close it with. */
  const open: { tag: string; close: string }[] = [];
  const inside = (tag: string) => open.some((one) => one.tag === tag && one.close);
  for (const { 0: token, index } of source.matchAll(/<[^>]+>|[^<]+/g)) {
    if (!token.startsWith("<")) {
      out.push(token);
      continue;
    }
    const tag = token.match(/^<\/?([a-z0-9]+)/i)?.[1].toLowerCase();
    if (!tag) continue;
    if (token.startsWith("</")) {
      out.push(open.pop()?.close ?? "");
      continue;
    }
    const name = attribute(token, "class") ?? "";
    let start = "";
    let close = "";
    if (tag === "span" && name === "author") [start, close] = ['<p class="by">', "</p>"];
    else if (tag === "div" && ["title", "text"].includes(name) && !inside("h2")) [start, close] = ["<div>", "</div>"];
    else if (tag === "a") {
      const href = attribute(token, "href");
      const id = attribute(token, "id");
      const heading = out.findLastIndex((piece) => piece !== "");
      if (id && !href && /^<h\d>$/.test(out[heading] ?? "")) out[heading] = out[heading].replace(">", ` id="${id}">`);
      else if (href) [start, close] = [`<a${id ? ` id="${id}"` : ""} href="${link(href)}"${tab(link(href))}>`, "</a>"];
      else if (id && targets.has(id)) [start, close] = [`<a id="${id}">`, "</a>"];
    } else if (tag === "pre") {
      const lang = languageOf(name, plainLines(source.slice(index, source.indexOf("</pre>", index))));
      [start, close] = [lang ? `<pre class="${lang}">` : "<pre>", "</pre>"];
    } else if (kept.has(tag) && !(tag === "code" && (inside("code") || inside("pre")))) {
      const questions = tag === "table" && attribute(token, "summary") === "Q and A Set";
      const quote = tag === "table" && name === "blockquote";
      const span = attribute(token, "colspan");
      [start, close] = [questions ? '<table class="questions">' : quote ? '<table class="quote">' : span ? `<${tag} colspan="${span}">` : `<${tag}>`, single.has(tag) ? "" : `</${tag}>`];
    }
    out.push(start);
    if (!token.endsWith("/>") && !single.has(tag)) open.push({ tag, close });
    else out.push(close);
  }
  if (open.length) throw new Error(`${open.length} tags are left open`);
  return out.join("").replace(/<p>\s*<\/p>/g, "").trim();
}

mkdirSync(to, { recursive: true });
const issues = [...pages].map(([id, page]) => {
  const start = page.indexOf('<div class="article">');
  const end = page.indexOf('<div id="footer"');
  if (start < 0 || end < 0) throw new Error(`${id} has no article`);
  // Two numbers in the margin of a program are pictures.
  const source = page.slice(start, end).replace(/<img src="[^"]*callouts\/(\d)\.png"[^>]*>/g, "<sup>$1</sup>");
  const whole = convert(source);
  if (words(whole) !== words(source)) throw new Error(`${id} came out with other words`);
  const [heading, title] = whole.match(/^<h2 id="[^"]*">(.*?)<\/h2>/s)!;
  const [, date] = plain(title).match(/, (\w+ \d+, \d{4})$/) ?? [];
  if (!date) throw new Error(`${id} has no date: ${title}`);
  writeFileSync(join(to, `${id}.html`), `${whole.slice(heading.length).trim()}\n`);
  const articles = [...whole.matchAll(/<h2 id="([^"]*)">(.*?)<\/h2>\s*((?:<p class="by">.*?<\/p>\s*)*)/gs)]
    .slice(1)
    .map(([, id, title, by]) => ({ id, title: plain(title), by: [...by.matchAll(/<p class="by">(.*?)<\/p>/gs)].map(([, one]) => plain(one).replace(/^By /, "")).join(" and ") }));
  const day = new Date(`${date} UTC`).toISOString().slice(0, 10);
  return { id, title: plain(title), date: day, articles };
});
const order = ({ id }: { id: string }) => id.split("-").reduce((sum, n) => sum * 100 + Number(n), 0);
issues.sort((a, b) => order(a) - order(b));
writeFileSync(join(to, "issues.json"), `${JSON.stringify(issues, null, 1)}\n`);
console.log(`${issues.length} issues, ${issues.reduce((sum, { articles }) => sum + articles.length, 0)} articles`);
