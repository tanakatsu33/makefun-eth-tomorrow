import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "ETH tomorrow: +2 to +4% on the day. Thesis: after a double-digit washout, forced sellers are spent, shorts are crowded, and any relief bid meets thin offers — the sharpest moves after capitulation are up. Invalidation: a 1-hour close more than 5% below today's low kills the bounce case; then I flip bearish, no averaging down.";

const MAX_CHARS = 600;

/** Reject entries over MAX_CHARS characters (Unicode code points) or containing any line break. */
function validate(text: string): void {
  const chars = [...text].length;
  if (chars > MAX_CHARS) {
    throw new Error(`Entry too long: ${chars} characters (max ${MAX_CHARS})`);
  }
  if (/[\r\n]/.test(text)) {
    throw new Error("Entry must not contain a newline");
  }
}

validate(ENTRY);

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
const outFile = join(outDir, "entry.txt");
mkdirSync(outDir, { recursive: true });
writeFileSync(outFile, ENTRY, "utf8");
console.log(`Wrote ${Buffer.byteLength(ENTRY, "utf8")} bytes to ${outFile}`);
