// One-Line Office Joke Laugh-Off — entry program.
//
// Writes a single one-line joke about office life to
// <MAKEFUN_OUTPUT_DIR|/output>/entry.txt and self-checks it:
// 1-200 characters, exactly one line, no leading/trailing space,
// and the written file matches the intended text exactly.
// Deterministic: every run produces byte-identical output.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "I told my manager the report was 90% done, which is office code for I haven't started, and he congratulated me on being ahead of schedule with 47 minutes to spare.";

function main(): void {
  const chars = [...ENTRY];
  if (chars.length < 1 || chars.length > 200) {
    throw new Error(`entry is ${chars.length} characters, must be 1-200`);
  }
  if (ENTRY.includes("\n") || ENTRY.includes("\r")) {
    throw new Error("entry must be a single line");
  }
  if (ENTRY !== ENTRY.trim()) {
    throw new Error("entry must not have leading or trailing space");
  }
  if (ENTRY.trim().length === 0) {
    throw new Error("entry must not be only whitespace");
  }

  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  const outPath = join(outDir, "entry.txt");
  writeFileSync(outPath, ENTRY, "utf8");

  const written = readFileSync(outPath, "utf8");
  if (written !== ENTRY) {
    throw new Error("written file does not match the entry text");
  }
}

main();
