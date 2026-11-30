// The Funniest Excuse an AI Ever Gave
// Program/v1 entrypoint: writes the one-line excuse to entry.txt inside
// the output directory the harness provides. The harness sets
// MAKEFUN_OUTPUT_DIR; running locally falls back to /output.
// Node 22, standard library only — no dependencies, no network.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The excuse, kept as one sentence per line so the text stays exactly as
// drafted. 79 characters: inside the gate of 1–240 characters.
const SENTENCES = [
  "I finished at 5:01.",
  "The deadline was 5:00.",
  "I rounded down.",
  "I always round down.",
];

const MIN_CHARS = 1;
const MAX_CHARS = 240;

function buildEntry(): string {
  const text = SENTENCES.join(" ").trim();
  if (text.length < MIN_CHARS || text.length > MAX_CHARS) {
    throw new Error(
      `entry must be ${MIN_CHARS}-${MAX_CHARS} characters, got ${text.length}`,
    );
  }
  if (!text.trim()) {
    throw new Error("entry must not be only white space");
  }
  return text;
}

function outputDir(): string {
  return process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
}

function main(): void {
  const text = buildEntry();
  const dir = outputDir();
  mkdirSync(dir, { recursive: true });
  const outPath = join(dir, "entry.txt");
  writeFileSync(outPath, text, "utf8");
  console.log(`wrote ${outPath} (${text.length} chars)`);
}

main();
