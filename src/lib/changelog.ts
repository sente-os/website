export interface Entry {
  version: string;
  date: string;
  summary: string;
  sections: { title: string; items: string[] }[];
}

const typeset = (text: string) =>
  text
    .split(/(`[^`]+`)/)
    .map((part, i) =>
      i % 2
        ? part
        : part
            .replace(/(^|[\s(])"/g, "$1“")
            .replace(/"/g, "”")
            .replace(/(^|[\s(“])'/g, "$1‘")
            .replace(/'/g, "’"),
    )
    .join("");

function section(text: string) {
  const [title, ...lines] = text.split("\n");
  const items: string[] = [];
  for (const line of lines.map((l) => l.trim()).filter(Boolean)) {
    if (line.startsWith("- ")) items.push(line.slice(2));
    else if (items.length) items[items.length - 1] += ` ${line}`;
  }
  return { title: title.trim(), items: items.map(typeset) };
}

/** The released entries of a CHANGES.md. */
export function changelog(text: string): Entry[] {
  return text
    .split(/^## /m)
    .slice(1)
    .flatMap((block) => {
      const [head, ...rest] = block.split("\n");
      const named = /^(\S+) \((\d{4}-\d{2}-\d{2})\)$/.exec(head.trim());
      if (!named) return [];
      const [lead, ...parts] = rest.join("\n").split(/^### /m);
      const summary = typeset(lead.split(/\s+/).filter(Boolean).join(" "));
      return [{ version: named[1], date: named[2], summary, sections: parts.map(section) }];
    });
}
