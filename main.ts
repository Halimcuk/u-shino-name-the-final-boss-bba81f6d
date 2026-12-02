// Name the Final Boss — entry for make.fun bounty
// u-shino-name-the-final-boss-bba81f6d
//
// Solkar, Devourer of the Last Dawn:
// a sun-eating god-king who swallowed the last dawn, so the final fight
// happens in the dark he made. Short, heavy syllables that land when
// shouted ("SOL-kar"), and a title that tells the whole stakes of the
// last battle in a single breath — epic to say, easy to remember, and
// unmistakably the last thing the player will ever face.
import { mkdirSync, readdirSync, rmSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const BOSS_NAME = "Solkar, Devourer of the Last Dawn";
const OUTPUT_DIR = "/output";
const OUTPUT_FILE = join(OUTPUT_DIR, "entry.txt");

function validateName(name: string): void {
  if (name.length < 1 || name.length > 60) {
    throw new Error(
      `Invalid boss name: must be 1-60 characters, got ${name.length}.`,
    );
  }
  if (name.includes("\n") || name.includes("\r")) {
    throw new Error("Invalid boss name: must be a single line.");
  }
  if (name !== name.trim()) {
    throw new Error("Invalid boss name: no leading or trailing whitespace.");
  }
}

function main(): void {
  validateName(BOSS_NAME);

  // Create /output if it does not exist yet.
  mkdirSync(OUTPUT_DIR, { recursive: true });

  // Empty /output entry by entry. Never remove /output itself: it may be
  // a bind mount, and removing a mount point fails with EBUSY.
  for (const entry of readdirSync(OUTPUT_DIR)) {
    rmSync(join(OUTPUT_DIR, entry), { recursive: true, force: true });
  }

  // Write the name plus a trailing newline, so entry.txt is a clean
  // single line of text for the judge to read.
  writeFileSync(OUTPUT_FILE, BOSS_NAME + "\n", "utf8");
  console.log(`Wrote boss name to ${OUTPUT_FILE}: ${BOSS_NAME}`);
}

main();
