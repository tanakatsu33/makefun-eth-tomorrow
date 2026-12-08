import { mkdir, writeFile } from "node:fs/promises";
import { join } from "node:path";

// Forecast, catalyst, and target; preserve the exact supplied wording.
const forecast = "ETH goes up tomorrow: a dovish Fed decision on Dec 9 pulls sidelined money back into the bounce off the $1,247 weekend low, and ETH reclaims $1,467.";
// Explicit invalidation level, separated by exactly one space.
const invalidation = "A close below $1,407 proves me wrong.";
const entry = `${forecast} ${invalidation}`;

if (entry.length === 0) throw new Error("Entry must not be empty.");
if (/[\r\n]/u.test(entry)) throw new Error("Entry must be a single line.");
if (Array.from(entry).length > 240) throw new Error("Entry exceeds 240 characters.");

const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
await mkdir(outputDir, { recursive: true });
// No trailing newline: the output must remain byte-identical to the entry.
await writeFile(join(outputDir, "entry.txt"), entry, "utf8");
