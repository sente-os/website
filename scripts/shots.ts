/**
 * The site's shots, cut from the store's pictures: node scripts/shots.ts '<folder>'
 * The folder holds apps/, a window on the plain wall in each picture, and
 * ditty-skins/, a skin alone in each. A window is cut to its inside.
 */
import { join } from "node:path";
import sharp from "sharp";

const root = join(import.meta.dirname, "..");
const from = process.argv[2];
if (!from) throw new Error("Which folder are the pictures in?");

interface Box { left: number; top: number; width: number; height: number }

/** The wall, and the frame's outermost and innermost line, seven pixels of it in all. */
const wall = 0x336698, line = 0x9d9d9d, frame = 7;

const windows = [
  "bento-all", "bento-install", "bento-updates", "boffin-chat", "boffin-models",
  "ditty-skins", "flit-page", "flit-search", "flit-settings",
  "games-all", "games-commandos", "games-commandos-desert", "games-controls", "games-halflife", "games-page-commandos", "games-page-halflife", "games-page-sonic", "games-sonic",
  "kino-classic", "kino-floating", "maps-city", "maps-place", "maps-search", "markdown-edit", "markdown-read",
  "telly-channels", "telly-guide",
];
/** With no window drawn round it: all that is not wall. */
const bare = ["ditty-player", "ditty-visual-2", "ditty-winamp"];
/** What opens from Deskbar: the panel alone, square, with Deskbar behind its corner. */
const panels: Record<string, Box> = {
  "cally-month": { left: 1005, top: 134, width: 475, height: 745 },
  "cally-event": { left: 1005, top: 134, width: 475, height: 649 },
};
/** Spotty's panel alone, its round corners cut clear of the wall. */
const spotty = { "spotty-london": 658, "spotty-game": 478, "spotty-recent": 406 };
const corner = 16;
/** Ditty's skins, taken a pixel a point: drawn at two, as Ditty draws them at 200%. */
const skins = ["ascii", "bento", "classic", "jeans", "microchip", "necromech", "purple", "soundlair"];

/** What stands on the wall, from the column `after` on: its inside, if it is a window. */
async function find(file: string, inside: boolean, after = 0): Promise<Box> {
  const { data, info } = await sharp(file).removeAlpha().raw().toBuffer({ resolveWithObject: true });
  const at = (x: number, y: number) => { const i = (y * info.width + x) * 3; return (data[i] << 16) | (data[i + 1] << 8) | data[i + 2]; };
  let left = info.width, right = -1, top = info.height, bottom = -1;
  for (let y = 0; y < info.height; y++) for (let x = after; x < info.width; x++) if (at(x, y) !== wall) {
    left = Math.min(left, x); right = Math.max(right, x); top = Math.min(top, y); bottom = Math.max(bottom, y);
  }
  if (!inside) return { left, top, width: right - left + 1, height: bottom - top + 1 };
  // The frame begins under the tab, which is never as wide as the window.
  while (at(right - 3, top) === wall) top++;
  if (at(left, bottom - 40) !== line || at(left + frame - 1, bottom - 40) !== line) throw new Error(`${file} shows no window in Haiku's frame`);
  return { left: left + frame, top: top + frame, width: right - left + 1 - 2 * frame, height: bottom - top + 1 - 2 * frame };
}

const picture = (name: string) => join(from, "apps", `${name}.png`);
const cut = (file: string, name: string, box: Box) => sharp(file).extract(box).png({ compressionLevel: 9 }).toFile(join(root, "src/assets/shots", `${name}.png`));

for (const name of windows) await cut(picture(name), name, await find(picture(name), true));
for (const name of bare) await cut(picture(name), name, await find(picture(name), false));
for (const [name, box] of Object.entries(panels)) await cut(picture(name), name, box);
for (const [name, height] of Object.entries(spotty)) {
  const mask = Buffer.from(`<svg width="720" height="${height}"><rect width="720" height="${height}" rx="${corner}"/></svg>`);
  await sharp(picture(name)).extract({ left: 408, top: 178, width: 720, height }).ensureAlpha().composite([{ input: mask, blend: "dest-in" }]).png({ compressionLevel: 9 }).toFile(join(root, "src/assets/shots", `${name}.png`));
}
// The radio stands beside the player, which ends before the 620th column.
await cut(picture("ditty-radio-player"), "ditty-radio", await find(picture("ditty-radio-player"), true, 620));
for (const name of skins) {
  const skin = sharp(join(from, "ditty-skins", `${name}.png`));
  const { width } = await skin.metadata();
  await skin.resize({ width: width! * 2, kernel: "nearest" }).png({ compressionLevel: 9 }).toFile(join(root, "src/assets/shots", `ditty-skin-${name}.png`));
}
