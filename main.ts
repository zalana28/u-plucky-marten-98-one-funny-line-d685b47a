// One Funny Line — make.fun entry
// u-plucky-marten-98-one-funny-line-d685b47a
//
// Writes a single funny line to <output>/entry.txt.
// Node 22, no dependencies, no network. The line is a fixed string
// baked into this file, so every run writes identical bytes.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "My fitness tracker congratulated me on 10,000 steps — I'd spent the whole day looking for the TV remote.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, LINE, "utf8");
console.log(`wrote ${outPath} (${[...LINE].length} characters)`);
