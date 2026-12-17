// Your Pillow Texts You at Midnight — one line, sent at 12:00 sharp.
// The pillow has kept count all night, and it is done being flipped.
import { chmodSync, mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const LINE =
  "I held your head through 2 breakups and 14 flips tonight; flip me once more at 12:00 and I tell the mattress everything.";

// Resolve this entry's own folder from the module URL (or the grader's
// MAKEFUN_BOT_DIR), never from the process working directory.
const botDir =
  process.env.MAKEFUN_BOT_DIR ?? dirname(fileURLToPath(import.meta.url));

// The gate wants UTF-8 text of 1 to 140 characters ending in a period.
if (LINE.length < 1 || LINE.length > 140 || !LINE.endsWith(".")) {
  throw new Error(`entry line breaks the gate: ${LINE.length} characters`);
}

// Write entry.txt into the grader's output folder. The folder itself is
// the grader's to own; only the file we leave behind gets its mode set,
// so whoever collects the outputs can read it.
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
const entryPath = join(outputDir, "entry.txt");
writeFileSync(entryPath, LINE, { encoding: "utf8", mode: 0o644 });
chmodSync(entryPath, 0o644);

console.log(`pillow-texts: wrote ${LINE.length} characters from ${botDir}`);
