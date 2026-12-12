import { existsSync, mkdirSync, writeFileSync } from "node:fs";

// Loading-screen tip for real life: one sentence, written verbatim below.
const line =
  "Tip: The laundry chair is not a wardrobe, but at this point moving it would count as a home renovation.";

const charCount = [...line].length;
const wordCount = line.trim().split(/\s+/).filter(Boolean).length;

if (charCount < 1 || charCount > 160) {
  throw new Error(`entry must be 1-160 characters, got ${charCount}`);
}
if (wordCount > 25) {
  throw new Error(`entry must be at most 25 words, got ${wordCount}`);
}
if (line.trim().length === 0) {
  throw new Error("entry must not be whitespace-only");
}

if (!existsSync("/output")) {
  mkdirSync("/output", { recursive: true });
}

writeFileSync("/output/entry.txt", line, "utf8");
