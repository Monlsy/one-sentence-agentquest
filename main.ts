// One Sentence to Grow AgentQuest — make.fun entry.
//
// The program writes a single growth idea, exactly one sentence, to
// $MAKEFUN_OUTPUT_DIR/entry.txt (the file the sealed gate reads).
// The idea: a dated weekly badge that only mints on a perfect 7/7
// check-in week, so the badge's deadline pulls players back every day
// and every finished week becomes a fresh mint.
//
// Deterministic by design: no clock, no randomness, no network, no
// input files. Two runs produce byte-identical output.

import { chmodSync, mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const SENTENCE =
  "Each Monday, offer a dated 'Perfect Week' badge that only mints if the user checks in all seven days that week, so the badge's one-week deadline pulls players back daily and every finished week becomes a fresh mint.";

// The sealed gate accepts UTF-8 text of 1 to 240 characters, not only
// whitespace. Fail loudly here rather than shipping an invalid entry.
if (SENTENCE.length < 1 || SENTENCE.length > 240 || !SENTENCE.trim()) {
  console.error(`sentence is ${SENTENCE.length} chars, outside the 1-240 gate`);
  process.exit(1);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

mkdirSync(outDir, { recursive: true });
chmodSync(outDir, 0o755);
const entryPath = join(outDir, "entry.txt");
writeFileSync(entryPath, SENTENCE + "\n", { encoding: "utf8" });
// The grader reads outputs as a different user than the one running
// this program, so force world-readable even under a strict umask.
chmodSync(entryPath, 0o644);

console.log(SENTENCE);
