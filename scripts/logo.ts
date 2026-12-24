/** Sente's logo and the site's icons: node scripts/logo.ts */
import { writeFileSync } from "node:fs";
import { join } from "node:path";
import sharp from "sharp";

const root = join(import.meta.dirname, "..");

const goldLight = "#f2cb5c";
const goldDeep = "#c38f22";
const ink = "#161412";
const paper = "#f7f2e8";

// "sente" in Noto Sans Display Medium (SIL Open Font Licence), and its ink's box.
const sans = [
  "M591.88 426.51Q591.88 442.04 584.77 452.62Q577.66 463.2 564.19 468.66Q550.72 474.12 531.09 474.12Q51",
  "5.36 474.12 503.84 471.61Q492.31 469.09 482.67 464.31V437.09Q493.08 442.14 506.22 446.06Q519.37 449.",
  "98 531.33 449.98Q547.08 449.98 554.11 444.4Q561.15 438.83 561.15 429.56Q561.15 424.2 558.28 419.94Q5",
  "55.41 415.67 547.85 411.15Q540.29 406.63 525.86 400.58Q511.94 394.53 502.25 388.53Q492.55 382.53 487",
  ".47 374.09Q482.38 365.65 482.38 352.56Q482.38 331.9 498.23 320.95Q514.08 310 539.81 310Q553.67 310 5",
  "65.76 312.83Q577.85 315.67 589.37 321.18L579.47 344.94Q572.87 341.83 565.95 339.49Q559.02 337.16 552",
  ".21 335.8Q545.39 334.43 538.69 334.43Q526.3 334.43 519.75 338.84Q513.2 343.24 513.2 351.01Q513.2 356",
  ".69 516.37 360.91Q519.55 365.13 527.23 369.21Q534.92 373.3 548.67 378.88Q562.5 384.45 572.18 390.37Q",
  "581.86 396.29 586.87 404.83Q591.88 413.37 591.88 426.51ZM685.8 310Q705.58 310 719.9 318.72Q734.22 32",
  "7.44 742.01 343.49Q749.8 359.54 749.8 381.58V398.78H650.44Q651.02 423.08 662.15 436.03Q673.28 448.98",
  " 693.54 448.98Q707.8 448.98 719.08 446.1Q730.35 443.23 742.35 437.6V463.5Q731.07 468.96 719.54 471.5",
  "4Q708.01 474.12 691.5 474.12Q669.84 474.12 653.21 465.06Q636.58 456 627.18 437.9Q617.77 419.8 617.77",
  " 393.23Q617.77 366.7 626.3 348.16Q634.82 329.62 650.17 319.81Q665.52 310 685.8 310ZM686.06 334.09Q67",
  "0.93 334.09 661.82 344.9Q652.7 355.7 651.11 375.72H718.43Q718.43 363.34 714.88 354.05Q711.32 344.76 ",
  "704.19 339.42Q697.06 334.09 686.06 334.09ZM862.95 310Q888.68 310 902.68 323.74Q916.68 337.48 916.68 ",
  "368.1V471.18H884.81V372.55Q884.81 353.99 877.71 344.81Q870.6 335.63 855.72 335.63Q833.72 335.63 825.",
  "47 350Q817.21 364.38 817.21 391.38V471.18H785.34V312.94H810.32L814.91 334.11H816.55Q821.34 325.89 82",
  "8.55 320.54Q835.76 315.2 844.57 312.6Q853.38 310 862.95 310ZM1016.51 448.91Q1022.52 448.91 1028.44 4",
  "47.75Q1034.35 446.59 1038.95 445.16V468.64Q1033.89 470.96 1025.71 472.54Q1017.53 474.12 1008.87 474.",
  "12Q996.43 474.12 986.14 469.73Q975.86 465.35 969.79 454.47Q963.73 443.6 963.73 424.08V336.71H943.4V3",
  "22.56L965.27 310.99L975.91 277.43H995.6V312.94H1037.6V336.71H995.6V423.67Q995.6 436.49 1001.45 442.7",
  "Q1007.31 448.91 1016.51 448.91ZM1127.99 310Q1147.77 310 1162.09 318.72Q1176.41 327.44 1184.2 343.49Q",
  "1191.99 359.54 1191.99 381.58V398.78H1092.63Q1093.22 423.08 1104.35 436.03Q1115.48 448.98 1135.73 44",
  "8.98Q1150 448.98 1161.27 446.1Q1172.54 443.23 1184.54 437.6V463.5Q1173.27 468.96 1161.74 471.54Q1150",
  ".21 474.12 1133.69 474.12Q1112.03 474.12 1095.4 465.06Q1078.78 456 1069.37 437.9Q1059.97 419.8 1059.",
  "97 393.23Q1059.97 366.7 1068.49 348.16Q1077.02 329.62 1092.36 319.81Q1107.71 310 1127.99 310ZM1128.2",
  "5 334.09Q1113.13 334.09 1104.01 344.9Q1094.89 355.7 1093.31 375.72H1160.63Q1160.63 363.34 1157.07 35",
  "4.05Q1153.51 344.76 1146.38 339.42Q1139.25 334.09 1128.25 334.09Z",
].join("");
const [left, top, right, bottom] = [482.38, 277.43, 1191.99, 474.12];

// The pebble is as tall as the round letters, and half that parts it from them.
const round = { top: 310, bottom: 474.12 };
const r = (round.bottom - round.top) / 2;

type Point = [number, number];

// In a box 100 wide and 90 tall.
const start: Point = [50, 0];
const curves: Point[][] = [
  [[82, 0], [100, 18], [100, 46]], [[100, 74], [80, 90], [50, 90]],
  [[20, 90], [0, 74], [0, 46]], [[0, 18], [18, 0], [50, 0]],
];

function pebble(x: number, y: number, h: number): string {
  const k = h / 90;
  const p = ([px, py]: Point) => `${(x + px * k).toFixed(2)} ${(y + py * k).toFixed(2)}`;
  return `M${p(start)}${curves.map((c) => `C${c.map(p).join(" ")}`).join("")}Z`;
}

/** `id` differs from file to file, or a page showing two would mix their golds. */
function mark(x: number, y: number, h: number, id: string, colour?: string): string {
  const d = pebble(x, y, h);
  if (colour) return `<path d="${d}" fill="${colour}"/>`;
  const w = (h * 100) / 90, a = 0.35 * w, cx = x + w / 2, cy = y + h / 2;
  const [x1, y1, x2, y2] = [cx - a, cy - a, cx + a, cy + a].map((v) => v.toFixed(2));
  return `<defs><linearGradient id="${id}" gradientUnits="userSpaceOnUse" x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}">`
    + `<stop offset="0" stop-color="${goldLight}"/><stop offset="1" stop-color="${goldDeep}"/></linearGradient></defs>`
    + `<path d="${d}" fill="url(#${id})"/>`;
}

const svg = (box: string, body: string, w: number, h: number) =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${box}" width="${w.toFixed(0)}" height="${h.toFixed(0)}">${body}</svg>\n`;

function lockup(kind: "primary" | "inverted" | "mono" | "mono-inverted"): string {
  const word = kind === "primary" || kind === "mono" ? ink : paper;
  const h = 2 * r, x = left - r - (h * 100) / 90;
  const body = mark(x, round.top, h, `sente-gold-${kind}`, kind.startsWith("mono") ? word : undefined) + `<path d="${sans}" fill="${word}"/>`;
  return svg([x, top, right - x, bottom - top].map((v) => v.toFixed(2)).join(" "), body, (right - x) / 2, (bottom - top) / 2);
}

const pebbleAlone = svg("0 0 64 64", mark(2, 5, 54, "sente-gold-mark"), 64, 64);
const brand = (name: string) => `src/assets/brand/${name}.svg`;
const files = {
  [brand("sente-mark")]: pebbleAlone,
  [brand("sente-wordmark")]: svg(`${left} ${top} ${(right - left).toFixed(2)} ${(bottom - top).toFixed(2)}`,
    `<path d="${sans}" fill="${ink}"/>`, (right - left) / 2, (bottom - top) / 2),
  [brand("sente-logo")]: lockup("primary"),
  [brand("sente-logo-inverted")]: lockup("inverted"),
  [brand("sente-logo-mono")]: lockup("mono"),
  [brand("sente-logo-mono-inverted")]: lockup("mono-inverted"),
  "public/favicon.svg": pebbleAlone,
};
for (const [file, text] of Object.entries(files)) writeFileSync(join(root, file), text);

const icon = (size: number) => sharp(Buffer.from(pebbleAlone), { density: 72 * (size / 64) * 2 }).resize(size, size);
await icon(48).png().toFile(join(root, "public/favicon-48.png"));
// iOS shows what is clear as black.
await icon(132).extend({ top: 24, bottom: 24, left: 24, right: 24, background: paper }).flatten({ background: paper }).png().toFile(join(root, "public/apple-touch-icon.png"));
