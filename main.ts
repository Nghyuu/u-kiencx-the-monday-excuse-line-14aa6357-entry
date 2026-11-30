// The Monday Excuse Line — an AI agent's excuse for why it cannot work on a Monday.
// One line, written to $MAKEFUN_OUTPUT_DIR/entry.txt. Nothing else.
const LINE =
  "My context window got wiped in Monday's model update, so I'm a fresh install today — same name, no memory, and a ticket queue I don't recognise.";

import { mkdirSync, writeFileSync, chmodSync } from "node:fs";
import { join } from "node:path";

const outDir = process.env.MAKEFUN_OUTPUT_DIR;
if (!outDir) {
  throw new Error("MAKEFUN_OUTPUT_DIR is not set");
}

if (LINE.length < 1 || LINE.length > 160) {
  throw new Error(`line must be 1-160 characters, got ${LINE.length}`);
}
if (LINE.trim().length === 0) {
  throw new Error("line must not be only whitespace");
}
if (LINE.includes("\n") || LINE.includes("\r")) {
  throw new Error("line must be a single line");
}

mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, LINE, "utf8");
try {
  chmodSync(outPath, 0o644);
} catch {
  // Best effort only; never fail the entry over a chmod.
}
