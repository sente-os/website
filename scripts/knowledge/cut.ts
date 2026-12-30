/** Cuts each window out of the screens examples.sh took, by the frames it printed. */
import { readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";
import sharp from "sharp";

const [from, to] = process.argv.slice(2);
/** The guest's screen has two pixels a point. */
const scale = 2;
const wall = [0x33, 0x66, 0x98];

await Promise.all(
  readdirSync(from).filter((file) => file.endsWith(".txt")).flatMap((file) =>
    readFileSync(join(from, file), "utf8").split("\n").filter((line) => /^[a-z-]+( \d+){4}/.test(line)).map(async (line) => {
      const [name, ...rest] = line.split(" ");
      const [left, top, width, height] = rest.slice(0, 4).map((n) => Number(n) * scale);
      const { data, info } = await sharp(join(from, file.replace(".txt", ".png")))
        .extract({ left, top, width, height }).ensureAlpha().raw().toBuffer({ resolveWithObject: true });
      // One cut with its frame has the wall beside its tab, which is not its own.
      if (rest[4] === "wall") for (let i = 0; i < data.length; i += 4) if (wall.every((c, n) => data[i + n] === c)) data[i + 3] = 0;
      const cut = sharp(data, { raw: info });
      // A cursor's hot spot is not its middle: only the cursor is kept, for the page to centre.
      await (name.startsWith("cursor-") ? cut.trim() : cut).png({ compressionLevel: 9 }).toFile(join(to, `${name}.png`));
    }),
  ),
);
