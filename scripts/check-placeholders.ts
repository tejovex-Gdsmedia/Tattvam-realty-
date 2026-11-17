// Fails the build if a known placeholder value (phone/WhatsApp number,
// placeholder email) is hardcoded as a string literal OUTSIDE data/site.ts
// — i.e. someone bypassed the single source of truth. Also lists every
// TODO comment across the project as a reminder of what's still pending.
//
// Run with: npm run check-placeholders

import { readFileSync, readdirSync, statSync } from "fs";
import { join, relative } from "path";

const ROOT = join(__dirname, "..");

const EXCLUDE_DIRS = new Set([
  "node_modules",
  ".next",
  ".git",
  "legacy-static-site",
  "public",
]);

const SCAN_EXTENSIONS = new Set([".ts", ".tsx"]);

// The exact placeholder literals defined in data/site.ts. If any of these
// show up hardcoded in another file, that file should have imported the
// constant instead.
const PLACEHOLDER_LITERALS = [
  "+91 00000 00000",
  "+910000000000",
  "910000000000",
  "info@tattvamurbanrealty.com",
];

// Files allowed to contain the literal placeholder values: the single
// source of truth itself, and this script (which has to name the exact
// strings it's searching for).
const ALLOWED_FILES = new Set([
  join(ROOT, "data", "site.ts"),
  join(ROOT, "scripts", "check-placeholders.ts"),
]);

interface Hit {
  file: string;
  line: number;
  literal: string;
}

interface TodoHit {
  file: string;
  line: number;
  text: string;
}

function walk(dir: string, files: string[] = []): string[] {
  for (const entry of readdirSync(dir)) {
    const full = join(dir, entry);
    if (EXCLUDE_DIRS.has(entry)) continue;
    const stat = statSync(full);
    if (stat.isDirectory()) {
      walk(full, files);
    } else if (SCAN_EXTENSIONS.has(entry.slice(entry.lastIndexOf(".")))) {
      files.push(full);
    }
  }
  return files;
}

function main() {
  const files = walk(ROOT).filter((f) => !ALLOWED_FILES.has(f));

  const placeholderHits: Hit[] = [];
  const todoHits: TodoHit[] = [];

  for (const file of files) {
    const content = readFileSync(file, "utf-8");
    const lines = content.split("\n");

    lines.forEach((line, i) => {
      for (const literal of PLACEHOLDER_LITERALS) {
        if (line.includes(literal)) {
          placeholderHits.push({ file: relative(ROOT, file), line: i + 1, literal });
        }
      }
      if (/\bTODO\b/.test(line)) {
        todoHits.push({ file: relative(ROOT, file), line: i + 1, text: line.trim() });
      }
    });
  }

  if (todoHits.length) {
    console.log(`\n${todoHits.length} TODO(s) found:\n`);
    for (const hit of todoHits) {
      console.log(`  ${hit.file}:${hit.line}  ${hit.text}`);
    }
  }

  if (placeholderHits.length) {
    console.error(
      `\n✖ Found ${placeholderHits.length} hardcoded placeholder value(s) outside data/site.ts:\n`
    );
    for (const hit of placeholderHits) {
      console.error(`  ${hit.file}:${hit.line}  "${hit.literal}"`);
    }
    console.error(
      "\nImport the constant from data/site.ts instead of hardcoding the placeholder value.\n"
    );
    process.exit(1);
  }

  console.log("\n✔ No hardcoded placeholder values found outside data/site.ts.\n");
}

main();
