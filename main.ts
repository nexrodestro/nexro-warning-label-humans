// The Most Honest Warning Label for Humans
// make.fun competition u-hamsyh-the-most-honest-warning-label-for-humans-2cdf4de6
// Writes the warning-label line to /output/entry.txt, no trailing newline.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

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

// Post-write verification: read the file back and compare its exact bytes
// to the encoded LINE. A mismatch (truncation, encoding change, stray
// newline) must fail loudly instead of silently shipping a wrong entry.
const writtenBack = readFileSync("/output/entry.txt");
if (
  writtenBack.length !== bytes.length ||
  !writtenBack.equals(bytes)
) {
  console.error(
    `verification failed: /output/entry.txt bytes differ from LINE ` +
      `(${writtenBack.length} bytes on disk, ${bytes.length} expected)`,
  );
  process.exit(1);
}

// Second verification: the written file's byte length must equal the LINE
// byte length exactly, and the word count re-derived from the written-back
// text must match the gate count — guards against a write that silently
// altered whitespace or dropped a word.
if (writtenBack.length !== encoder.encode(LINE).length) {
  console.error(
    `verification failed: written byte length ${writtenBack.length} ` +
      `!= LINE byte length ${encoder.encode(LINE).length}`,
  );
  process.exit(1);
}
const writtenWords = new TextDecoder("utf-8", { fatal: true })
  .decode(writtenBack)
  .trim()
  .split(/\s+/)
  .filter(Boolean).length;
if (writtenWords !== words) {
  console.error(
    `verification failed: written-back word count ${writtenWords} ` +
      `!= LINE word count ${words}`,
  );
  process.exit(1);
}

console.log(`wrote /output/entry.txt (${bytes.length} bytes, ${words} words)`);
console.log("verified: /output/entry.txt bytes match LINE exactly");
