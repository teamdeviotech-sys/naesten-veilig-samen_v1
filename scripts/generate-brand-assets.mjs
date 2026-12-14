import { mkdir, readFile } from "node:fs/promises";
import { join } from "node:path";

import sharp from "sharp";
import toIco from "to-ico";

const root = join(import.meta.dirname, "..");
const source = join(root, "public", "images", "og", "naesten-share.webp");
const ogDir = join(root, "public", "images", "og");

const input = await readFile(source);

await mkdir(ogDir, { recursive: true });

await sharp(input)
  .resize(1200, 630, { fit: "cover", position: "centre" })
  .png({ compressionLevel: 9 })
  .toFile(join(ogDir, "naesten-share.png"));

await sharp(input)
  .resize(512, 512, { fit: "cover", position: "centre" })
  .png()
  .toFile(join(ogDir, "naesten-logo-512.png"));

await sharp(input).resize(180, 180, { fit: "cover" }).png().toFile(join(root, "public", "apple-touch-icon.png"));

const faviconPng = await sharp(input).resize(48, 48, { fit: "cover" }).png().toBuffer();
const { writeFile } = await import("node:fs/promises");
await writeFile(join(root, "public", "favicon.ico"), await toIco([faviconPng]));

console.log("Generated OG PNG, logo 512, apple-touch-icon, favicon.ico");