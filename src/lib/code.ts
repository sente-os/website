import { codeToHtml, type ThemeRegistration } from "shiki";
import night from "@styles/code-theme.json";

const theme = night as ThemeRegistration;

const entities: Record<string, string> = { "&lt;": "<", "&gt;": ">", "&quot;": '"', "&amp;": "&" };

/** Colours the programs of a page whose markup is ready: each is a pre with its language as its class. */
export async function coloured(html: string) {
  const parts = html.split(/(<pre class="\w+">.*?<\/pre>)/s);
  const done = parts.map(async (part) => {
    const [, lang, code] = part.match(/^<pre class="(\w+)">(.*)<\/pre>$/s) ?? [];
    if (!lang || code.includes("<")) return part;
    const text = code.replace(/&(lt|gt|quot|amp);/g, (entity) => entities[entity]);
    return codeToHtml(text.replace(/^(\s*\n)+/, "").trimEnd(), { lang, theme });
  });
  return (await Promise.all(done)).join("");
}
