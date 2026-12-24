/**
 * The icons the apps ship, in Haiku's vector format (HVIF), as SVG:
 * node scripts/icons.ts '~/Projects/sente-os/{}'
 * It reads what Sente's icons are made of, and stops at anything else.
 */
import { readFileSync, writeFileSync } from "node:fs";
import { homedir } from "node:os";
import { join } from "node:path";
import { apps } from "../src/content/apps.ts";

const root = join(import.meta.dirname, "..");

class Reader {
  data: Uint8Array;
  at: number;
  constructor(data: Uint8Array, at: number) {
    this.data = data;
    this.at = at;
  }
  byte(): number {
    if (this.at >= this.data.length) throw new Error("it ends too soon");
    return this.data[this.at++];
  }
  /** As many as the next byte says. */
  list<T>(read: (n: number) => T): T[] {
    return Array.from({ length: this.byte() }, (_, n) => read(n));
  }
  /** One byte when whole and near, else two. */
  coord(): number {
    const b = this.byte();
    return b & 0x80 ? (((b & 0x7f) << 8) | this.byte()) / 102 - 128 : b - 32;
  }
  float24(): number {
    const n = (this.byte() << 16) | (this.byte() << 8) | this.byte();
    if (n === 0) return 0;
    const value = (1 + (n & 0x1ffff) / (1 << 17)) * 2 ** (((n >> 17) & 0x3f) - 32);
    return n >> 23 ? -value : value;
  }
}

interface Paint { value: string; opacity: number }

const refuse = (what: string): never => {
  throw new Error(`${what}, which this does not read`);
};
const number = (v: number) => String(Number(v.toFixed(4)) || 0);
const numbers = (...v: number[]) => v.map(number).join(" ");
const opacity = (what: string, v: number) => (v < 1 ? ` ${what}="${number(v)}"` : "");

/** A colour: 1 in RGBA, 3 in RGB, 4 and 5 the same in grey. */
function colour(r: Reader, kind: number): Paint {
  const first = r.byte();
  const c = kind === 1 || kind === 3 ? [first, r.byte(), r.byte()] : [first, first, first];
  return { value: `#${c.map((b) => b.toString(16).padStart(2, "0")).join("")}`, opacity: kind === 1 || kind === 4 ? r.byte() / 255 : 1 };
}

/** A shape's paint: a colour, or a gradient put in defs under its name. */
function style(r: Reader, name: string, defs: string[]): Paint {
  const kind = r.byte();
  if ([1, 3, 4, 5].includes(kind)) return colour(r, kind);
  if (kind !== 2) refuse(`a style of kind ${kind}`);
  const shape = r.byte(), flags = r.byte(), count = r.byte();
  if (shape > 1) refuse(`a gradient of kind ${shape}`);
  const matrix = flags & 2 ? Array.from({ length: 6 }, () => r.float24()) : [1, 0, 0, 1, 0, 0];
  const stops = Array.from({ length: count }, () => {
    const offset = r.byte() / 255;
    const c = colour(r, flags & 16 ? (flags & 4 ? 5 : 4) : flags & 4 ? 3 : 1);
    return `<stop offset="${number(offset)}" stop-color="${c.value}"${opacity("stop-opacity", c.opacity)}/>`;
  });
  const [tag, place] = shape === 0 ? ["linearGradient", 'x1="-64" y1="0" x2="64" y2="0"'] : ["radialGradient", 'cx="0" cy="0" r="64"'];
  defs.push(`<${tag} id="${name}" gradientUnits="userSpaceOnUse" ${place} gradientTransform="matrix(${numbers(...matrix)})">${stops.join("")}</${tag}>`);
  return { value: `url(#${name})`, opacity: 1 };
}

function path(r: Reader): string {
  const flags = r.byte();
  if (flags & 4) refuse("a path written in commands");
  const straight = flags & 8, closed = flags & 2;
  const points = r.list(() => Array.from({ length: straight ? 2 : 6 }, () => r.coord()));
  const ends = closed ? [...points.slice(1), points[0]] : points.slice(1);
  const steps = ends.map((b, n) => (straight ? `L${numbers(...b)}` : `C${numbers(...points[n].slice(4), ...b.slice(2, 4), ...b.slice(0, 2))}`));
  return `M${numbers(...points[0].slice(0, 2))}${steps.join("")}${closed ? "Z" : ""}`;
}

function shape(r: Reader, styles: Paint[], paths: string[]): string {
  const kind = r.byte();
  if (kind !== 10) refuse(`a shape of kind ${kind}`);
  const paint = styles[r.byte()];
  const d = r.list(() => paths[r.byte()]).join("");
  const flags = r.byte();
  if (flags & ~16) refuse("a shape moved or hidden at some sizes");
  let what = "fill", rest = "";
  if (flags & 16)
    r.list(() => {
      const transformer = r.byte();
      if (transformer !== 23) refuse(`a transformer of kind ${transformer}`);
      const width = r.byte() - 128, options = r.byte(), miter = r.byte();
      const join = { 0: "miter", 2: "round", 3: "bevel" }[options & 15] ?? refuse("a join of another kind");
      const cap = { 0: "butt", 1: "square", 2: "round" }[options >> 4] ?? refuse("a cap of another kind");
      what = "stroke";
      rest = ` fill="none" stroke-width="${width}" stroke-linejoin="${join}" stroke-linecap="${cap}"${join === "miter" ? ` stroke-miterlimit="${miter}"` : ""}`;
    });
  return `<path d="${d}" ${what}="${paint.value}"${opacity(`${what}-opacity`, paint.opacity)}${rest}/>`;
}

function svg(data: Uint8Array, name: string): string {
  if (String.fromCharCode(...data.slice(0, 4)) !== "ncif") refuse("no HVIF");
  const r = new Reader(data, 4);
  const defs: string[] = [];
  const styles = r.list((n) => style(r, `${name}-${n}`, defs));
  const paths = r.list(() => path(r));
  const shapes = r.list(() => shape(r, styles, paths));
  if (r.at !== data.length) refuse("more after the shapes");
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><defs>${defs.join("")}</defs>${shapes.join("")}</svg>\n`;
}

const repository = process.argv[2]?.replace(/^~/, homedir());
if (!repository?.includes("{}")) {
  console.error("usage: node scripts/icons.ts '<an app's repository, {} for its name>'");
  process.exit(1);
}
const icons = apps.map(({ id: name }) => {
  const file = join(repository.replaceAll("{}", name), "package/pictures/icon.hvif");
  try {
    return [name, svg(readFileSync(file), name)];
  } catch (why) {
    throw new Error(`${file}: ${(why as Error).message}`);
  }
});
for (const [name, text] of icons) {
  writeFileSync(join(root, "src/assets/icons", `${name}.svg`), text);
  console.log(name);
}
