// One Instant Noodle Pack, One Genius Upgrade.
// Copies the single-line entry from entry.txt (next to this file)
// into the grader's output directory as entry.txt.
import { readFileSync, writeFileSync, mkdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const entry = readFileSync(join(here, "entry.txt"), "utf8").trimEnd();

// Guard: a blank entry would silently grade as an empty submission,
// so fail loudly instead of writing an empty output file.
if (entry.length === 0) {
  throw new Error("entry.txt is empty; nothing to copy to the output directory");
}
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), entry, "utf8");
