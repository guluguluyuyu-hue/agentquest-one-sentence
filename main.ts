// One Sentence to Grow AgentQuest — entry program.
//
// Writes a single original growth idea, in one sentence, to
// $MAKEFUN_OUTPUT_DIR/entry.txt (or /output/entry.txt when unset).
// Node standard library only, no network; deterministic.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const SENTENCE =
  "Show seven empty shard slots on each profile, fill one per daily check-in, and mint a dated badge when the set completes, so an unfinished row pulls users back daily and rewards them with a new mint every week.";

function checkGate(text: string): void {
  // Gate self-check: one line, 1-240 characters, exactly one
  // sentence-ending period, and valid UTF-8 when encoded.
  const trimmed = text.trim();
  const chars = [...trimmed]; // count code points, as the gate counts characters
  const periods = chars.filter((ch) => ch === ".").length;
  const otherTerminators = chars.filter((ch) => ch === "!" || ch === "?").length;
  if (
    trimmed !== text ||
    !trimmed ||
    trimmed.includes("\n") ||
    chars.length > 240 ||
    periods !== 1 ||
    otherTerminators !== 0 ||
    !trimmed.endsWith(".")
  ) {
    throw new Error(
      `entry failed gate: expected one sentence of 1-240 chars ending in a single period, got ${chars.length} chars, ${periods} periods and ${otherTerminators} other terminators`,
    );
  }
  new TextEncoder().encode(trimmed);
}

function main(): number {
  checkGate(SENTENCE);
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  writeFileSync(join(outDir, "entry.txt"), `${SENTENCE}\n`, "utf-8");
  return 0;
}

process.exit(main());
