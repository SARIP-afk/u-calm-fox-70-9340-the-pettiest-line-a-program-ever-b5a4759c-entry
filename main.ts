import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The Pettiest Line a Program Ever Delivered.
// One line, 102 characters: the spellchecker that underlined a surname
// in red on wedding invitations and suggested "Satan" instead.
const LINE =
  "The spellchecker underlined my surname in red on my wedding invitations and suggested 'Satan' instead.";

// The gate allows 1..140 characters of non-whitespace UTF-8 text.
// Refuse to write anything outside that range rather than ship an
// entry the gate would score 0.
if (LINE.length < 1 || LINE.length > 140 || LINE.trim().length === 0) {
  throw new Error(`entry line must be 1-140 characters, got ${LINE.length}`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
