export const megabytes = (bytes: number) => `${(bytes / 1_000_000).toFixed(1)}\u00a0MB`;

export const day = (date: string) =>
  new Date(date).toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" });

export const breakAtSlashes = (address: string) => address.replaceAll("/", "/<wbr>");

/** As many whole sentences as a search engine shows, and one at least. */
export function summary(text: string, most = 160): string {
  const [first, ...rest] = text.split(/(?<=[.!?]) /);
  let said = first;
  for (const sentence of rest) {
    if (said.length + 1 + sentence.length > most) break;
    said += ` ${sentence}`;
  }
  return said;
}

const escaped = (text: string) => text.replace(/&/g, "&amp;").replace(/</g, "&lt;");

/** A change's own marks, `code` and *emphasis*, as HTML. */
export const marked = (text: string) =>
  escaped(text)
    .split(/(`[^`]+`)/)
    .map((part) =>
      /^`[^`]+`$/.test(part)
        ? `<code>${part.slice(1, -1)}</code>`
        : part.replace(/(?<![\w*])\*([^\s*](?:[^*]*[^\s*])?)\*(?![\w*])/g, "<em>$1</em>"),
    )
    .join("");
