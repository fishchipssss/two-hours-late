// Two Hours Late, One Perfect Excuse — make.fun bounty entry.
// Writes one short text to the boss to entry.txt in the output
// directory (MAKEFUN_OUTPUT_DIR, default /output), no trailing newline.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Trimmed under the 25-word brief: dropped the double apology and the
// trailing commute update so the fruit-snack negotiation lands last-ish.
const entry =
  "Boss, sorry — my neighbor's toddler locked himself in my bathroom and I spent two hours negotiating through the door with fruit snacks. Coming now.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), entry, "utf8");
