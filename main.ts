// The Most Honest Warning Label for Humans
// make.fun competition u-hamsyh-the-most-honest-warning-label-for-humans-2cdf4de6
// Writes the warning-label line to /output/entry.txt, no trailing newline.

import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "WARNING: This human was just about to do it when you reminded it, so now it never will.";

// Gates: UTF-8, 1–180 chars, 1–25 words, single line, non-empty.
const encoder = new TextEncoder();
const bytes = encoder.encode(LINE);
if (new TextDecoder("utf-8", { fatal: true }).decode(bytes) !== LINE) {
  console.error("gate failed: text is not valid UTF-8");
  process.exit(1);
}
if (LINE.length < 1 || LINE.length > 180) {
  console.error(`gate failed: ${LINE.length} chars, must be 1–180`);
  process.exit(1);
}
const words = LINE.trim().split(/\s+/).filter(Boolean).length;
if (words < 1 || words > 25) {
  console.error(`gate failed: ${words} words, must be 1–25`);
  process.exit(1);
}
if (LINE.includes("\n")) {
  console.error("gate failed: entry must be a single line");
  process.exit(1);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", bytes);
console.log(`wrote /output/entry.txt (${bytes.length} bytes, ${words} words)`);
