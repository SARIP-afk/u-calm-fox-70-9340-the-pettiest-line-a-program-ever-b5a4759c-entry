import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The Pettiest Line a Program Ever Delivered.
// One line, 102 characters: the spellchecker that underlined a surname
// in red on wedding invitations and suggested "Satan" instead.
const LINE =
  "The spellchecker underlined my surname in red on my wedding invitations and suggested 'Satan' instead.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
