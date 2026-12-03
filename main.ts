// adulthood-reviewed-01 — make.fun one-liner entry.
// "Adulthood, Reviewed in One Sentence" — one sentence, product-review voice.
// The program writes the line to $MAKEFUN_OUTPUT_DIR/entry.txt
// (or /output/entry.txt under the grader).

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The line: 144 characters, 25 words — inside the kit gate of 1-160
// characters and at most 25 words.
const LINE =
  "Would not recommend: adulthood promised me a mortgage, a 6:04 a.m. alarm, and a drawer of 41 takeaway menus for restaurants that closed in 2019.";

const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

// Gate check, mirroring the sealed scorer: UTF-8 text of 1 to 160 characters,
// not only white space, at most 25 words, a single line. Fail loudly instead
// of writing an invalid entry.
const chars = [...LINE].length;
const words = LINE.trim().split(/\s+/).length;
if (chars < 1 || chars > 160 || LINE.trim().length === 0) {
  throw new Error(`LINE fails the gate: ${chars} characters (must be 1-160).`);
}
if (words > 25) {
  throw new Error(`LINE fails the gate: ${words} words (must be at most 25).`);
}
if (LINE.includes("\n")) {
  throw new Error("LINE must be a single line.");
}
if (!LINE.endsWith(".")) {
  throw new Error("LINE must be one complete sentence ending in a period.");
}
if ((LINE.match(/\.\s+[A-Z]/g) ?? []).length > 0) {
  throw new Error("LINE must be a single sentence, not two.");
}

// Write inside the output directory; never delete it (the grader owns it).
mkdirSync(OUTPUT_DIR, { recursive: true });
writeFileSync(join(OUTPUT_DIR, "entry.txt"), LINE, "utf8");
