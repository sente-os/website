import type { ImageMetadata } from "astro";
import type { AppId } from "@content/apps";
import { shots, type ShotId } from "@content/shots";

const icons = import.meta.glob<string>("/src/assets/icons/*.svg", { eager: true, query: "?url", import: "default" });
const cards = import.meta.glob<string>("/src/assets/cards/*.jpg", { eager: true, query: "?url", import: "default" });
const examples = import.meta.glob<ImageMetadata>("/src/assets/knowledge/hig/*.png", { eager: true, import: "default" });
const pictures = import.meta.glob<ImageMetadata>("/src/assets/shots/*.png", { eager: true, import: "default" });

function pick<T>(from: Record<string, T>, path: string): T {
  const found = from[path];
  if (!found) throw new Error(`There is no ${path}`);
  return found;
}

export const icon = (id: AppId) => pick(icons, `/src/assets/icons/${id}.svg`);
export const card = (name: AppId | "sente") => pick(cards, `/src/assets/cards/${name}.jpg`);
export const shot = (id: ShotId) => ({ ...shots[id], src: pick(pictures, `/src/assets/shots/${id}.png`) });
/** A picture in Haiku's interface guidelines. */
export const example = (name: string) => pick(examples, `/src/assets/knowledge/hig/${name}.png`);
export type Shot = ReturnType<typeof shot>;

export const shape = ({ src }: Shot) => src.width / src.height;

/** A picture is taken at two pixels a point: drawn much past that, it blurs. */
export const widest = ({ width }: ImageMetadata) => Math.round(width / 1.3);

export const sizes = {
  eight: "(width < 64rem) 92vw, min(60vw, 950px)",
  four: "(width < 40rem) 92vw, (width < 64rem) 45vw, min(30vw, 459px)",
};
