// Write one witty line to /output/entry.txt.
//
// Node 22, no dependencies, deterministic, no network. The line is a fixed
// string: the program writes exactly these bytes on every run.
//
// The line (98 chars) won a 7-candidate head-to-head against the judge
// brief: a smoke detector that only ever beeps at 3 a.m., and the twist —
// the dead battery is just lonely and misses its owner. Full comparison:
// u-febri-yudila-the-one-liner-open-efd6e7a9-candidates.md.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "My smoke detector only beeps at 3 a.m., which I can only assume is its way of saying it misses me.";

// Gate mirror: the house gate accepts 1-280 characters of non-whitespace
// text. Fail loudly here rather than write a line the gate would refuse.
// Note: no trailing newline — writeFileSync writes exactly LINE, so the
// gated file is 98 bytes, matching the char count the gate measures.
if (LINE.length < 1 || LINE.length > 280 || !LINE.trim()) {
  throw new Error(`entry line is ${LINE.length} chars, outside the 1-280 gate`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, { encoding: "utf-8" });
