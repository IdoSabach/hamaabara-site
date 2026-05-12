/**
 * מנסה להסיר רקע אחיד (לפי ממוצע צבע פינות) מ־public/brand/logo.png
 * שומר גיבוי: logo-with-bg.png (פעם אחת)
 */
import { copyFileSync, existsSync } from "node:fs";
import path from "node:path";
import sharp from "sharp";

const root = process.cwd();
const input = path.join(root, "public/brand/logo.png");
const backup = path.join(root, "public/brand/logo-with-bg.png");

const THRESHOLD = 42;

async function main() {
  const img = sharp(input);
  const { width, height } = await img.metadata();
  if (!width || !height) throw new Error("לא ניתן לקרוא מימדי תמונה");

  if (!existsSync(backup)) {
    copyFileSync(input, backup);
    console.log("נוצר גיבוי:", backup);
  }

  const { data, info } = await img.ensureAlpha().raw().toBuffer({
    resolveWithObject: true,
  });
  if (info.channels !== 4) throw new Error("צפוי RGBA");

  const sample = (x, y) => {
    const i = (y * width + x) * 4;
    return [data[i], data[i + 1], data[i + 2]];
  };

  const corners = [
    sample(2, 2),
    sample(width - 3, 2),
    sample(2, height - 3),
    sample(width - 3, height - 3),
  ];
  const bgR = corners.reduce((s, c) => s + c[0], 0) / 4;
  const bgG = corners.reduce((s, c) => s + c[1], 0) / 4;
  const bgB = corners.reduce((s, c) => s + c[2], 0) / 4;

  for (let y = 0; y < height; y++) {
    for (let x = 0; x < width; x++) {
      const i = (y * width + x) * 4;
      const r = data[i];
      const g = data[i + 1];
      const b = data[i + 2];
      const d = Math.hypot(r - bgR, g - bgG, b - bgB);
      if (d < THRESHOLD) {
        data[i + 3] = 0;
      }
    }
  }

  await sharp(data, {
    raw: { width, height, channels: 4 },
  })
    .png()
    .toFile(input);

  console.log("עודכן:", input, "(רקע לפי פינות, סף", THRESHOLD + ")");
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
