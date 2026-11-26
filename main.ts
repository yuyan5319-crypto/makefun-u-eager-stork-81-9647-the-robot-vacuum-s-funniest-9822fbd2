// The Robot Vacuum's Funniest Excuse
// A tiny program that writes the vacuum's one-line excuse for missing a spot
// to /output/entry.txt (at most 120 characters, plain UTF-8 text).

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

// The excuse, in the vacuum's own voice.
const EXCUSE =
  "I skipped that spot because the dust bunny in the corner unionized, and I refuse to cross a picket line.";

// Where the grader reads the entry from.
const OUTPUT_PATH = "/output/entry.txt";

function main(): void {
  if (EXCUSE.length === 0 || EXCUSE.length > 120) {
    throw new Error(
      `Excuse must be 1-120 characters, got ${EXCUSE.length}.`,
    );
  }
  mkdirSync(dirname(OUTPUT_PATH), { recursive: true });
  // No trailing newline: the gate counts every character in the file.
  writeFileSync(OUTPUT_PATH, EXCUSE, "utf8");
  console.log(`Wrote ${EXCUSE.length} characters to ${OUTPUT_PATH}`);
}

main();
