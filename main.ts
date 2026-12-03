// One Line Only: The Late-for-Work Excuse Contest
// Writes a single original excuse line (<=120 chars) to /output/entry.txt.
// Deterministic: the same fixed string every run, no randomness, no I/O
// beyond the single output write.

import { mkdirSync, writeFileSync } from "node:fs";

const EXCUSE =
  "Sorry I'm late \u2014 my cat locked me out, and while the locksmith worked, he ordered a pizza on my card.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", EXCUSE, "utf8");
console.log(`Wrote ${EXCUSE.length} characters to /output/entry.txt`);
