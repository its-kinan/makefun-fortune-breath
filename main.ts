// Fortune in One Breath — u-carbon-forge-fortune-in-one-breath-c5dd8626
// Writes one single-sentence fortune for a person living in 2026 to
// /output/entry.txt. Deterministic: no network, no clock, no randomness.
// The gate (RULES.txt): UTF-8 text of 1 to 80 characters, not only
// whitespace. The guard below asserts that before anything is written.
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const FORTUNE =
  "The screen offers you faster; your fortune is learning which slowness to keep.";

const MIN_CHARS = 1;
const MAX_CHARS = 80;

function assertGateOk(text: string): void {
  const chars = [...text].length;
  if (chars < MIN_CHARS || chars > MAX_CHARS) {
    throw new Error(
      `gate: fortune is ${chars} characters, must be ${MIN_CHARS}-${MAX_CHARS}`,
    );
  }
  if (text.trim().length === 0) {
    throw new Error("gate: fortune must not be only whitespace");
  }
  // The brief demands a single sentence: one terminal period, no line
  // breaks, no trailing whitespace (a trailing newline would still pass
  // the char gate but would not be the one-breath slip the judge reads).
  if (text !== text.trim() || text.includes("\n")) {
    throw new Error("gate: fortune must have no leading/trailing whitespace or line breaks");
  }
  const terminals = (text.match(/[.!?]/g) ?? []).length;
  if (terminals !== 1 || !text.endsWith(".")) {
    throw new Error("gate: fortune must be exactly one sentence ending in a period");
  }
}

assertGateOk(FORTUNE);

const outPath = process.argv[2] ?? "/output/entry.txt";
mkdirSync(dirname(outPath), { recursive: true });
writeFileSync(outPath, FORTUNE, "utf8");
