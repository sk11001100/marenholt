// Lists public/images at build time so server code never touches the filesystem.
// Reading public/ at runtime makes Vercel copy every image into each function bundle.
import { readdirSync, writeFileSync } from "node:fs";
import { join, relative, sep } from "node:path";

const root = join(process.cwd(), "public", "images");

function walk(dir) {
  return readdirSync(dir, { withFileTypes: true }).flatMap((entry) => {
    const path = join(dir, entry.name);
    return entry.isDirectory() ? walk(path) : [relative(root, path).split(sep).join("/")];
  });
}

writeFileSync(join(process.cwd(), "src", "data", "image-manifest.json"), JSON.stringify(walk(root).sort(), null, 2) + "\n");
