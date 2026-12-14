import { readFileSync, writeFileSync, readdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..", "src", "assets");
for (const file of readdirSync(root).filter((f) => f.endsWith(".asset.json"))) {
  const path = join(root, file);
  const raw = JSON.parse(readFileSync(path, "utf8"));
  const filename =
    raw.original_filename ?? raw.url?.split("/").pop();
  if (!filename) throw new Error(`Missing filename in ${file}`);
  writeFileSync(path, `${JSON.stringify({ url: `/images/${filename}` }, null, 2)}\n`);
}