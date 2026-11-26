// The Robot Vacuum's Funniest Excuse
// A tiny program that writes the vacuum's one-line excuse for missing a spot
// to /output/entry.txt (at most 120 characters, plain UTF-8 text).

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

// The excuse, in the vacuum's own voice.
const EXCUSE =
  "I skipped that spot because the dust bunny in the corner unionized, and I refuse to cross a picket line.";

// The gate: 1 to 120 characters, not only whitespace, a single line.
const MAX_LENGTH = 120;

// Where the grader reads the entry from.
const OUTPUT_PATH = "/output/entry.txt";

function validate(text: string): void {
  if (text.trim().length === 0) {
    throw new Error("Excuse must not be blank.");
  }
  if (text.length > MAX_LENGTH) {
    throw new Error(
      `Excuse must be at most ${MAX_LENGTH} characters, got ${text.length}.`,
    );
  }
  if (text.includes("\n") || text.includes("\r")) {
    throw new Error("Excuse must be a single line.");
  }
}

function main(): void {
  validate(EXCUSE);
  mkdirSync(dirname(OUTPUT_PATH), { recursive: true });
  // No trailing newline: the gate counts every character in the file.
  writeFileSync(OUTPUT_PATH, EXCUSE, "utf8");
  // Read it back and confirm what the grader will see.
  const written = readFileSync(OUTPUT_PATH, "utf8");
  if (written !== EXCUSE) {
    throw new Error("Wrote entry.txt but its contents do not match.");
  }
  console.log(`Wrote ${written.length} characters to ${OUTPUT_PATH}`);
}

main();
