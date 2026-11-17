// Reports the size of every image in public/ and flags anything over a
// reasonable threshold for manual compression. next/image already
// handles runtime resizing/format negotiation (AVIF/WebP — see
// next.config.ts), so this script's job is just to catch an oversized
// *source* file before it ever reaches that pipeline.
//
// Run with: npx tsx scripts/optimize-images.ts

import { readdirSync, statSync } from "fs";
import { join, extname } from "path";

const PUBLIC_DIR = join(__dirname, "..", "public");
const IMAGE_EXTENSIONS = new Set([".png", ".jpg", ".jpeg", ".webp", ".avif", ".svg"]);
const WARN_BYTES = 300 * 1024; // 300KB

function walk(dir: string, files: string[] = []): string[] {
  for (const entry of readdirSync(dir)) {
    const full = join(dir, entry);
    const stat = statSync(full);
    if (stat.isDirectory()) {
      walk(full, files);
    } else if (IMAGE_EXTENSIONS.has(extname(entry).toLowerCase())) {
      files.push(full);
    }
  }
  return files;
}

function formatSize(bytes: number): string {
  return `${(bytes / 1024).toFixed(1)}KB`;
}

function main() {
  const images = walk(PUBLIC_DIR);

  if (!images.length) {
    console.log("No images found in public/.");
    return;
  }

  console.log(`\nChecked ${images.length} image(s) in public/:\n`);

  let flagged = 0;
  for (const file of images) {
    const size = statSync(file).size;
    const label = file.replace(PUBLIC_DIR, "public");
    if (size > WARN_BYTES) {
      flagged++;
      console.log(`  ⚠ ${label} — ${formatSize(size)} (consider compressing)`);
    } else {
      console.log(`  ✔ ${label} — ${formatSize(size)}`);
    }
  }

  if (flagged) {
    console.log(
      `\n${flagged} image(s) are larger than ${formatSize(WARN_BYTES)}. Compress them before launch (e.g. with squoosh.app or tinypng.com) — this script does not modify files.\n`
    );
  } else {
    console.log("\nAll images are a reasonable size.\n");
  }
}

main();
