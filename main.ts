import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// One-line late excuse: a specific scene, a precise number, and a
// closing twist that only makes sense for this line. The mime mimes
// the ladder; the narrator ends up holding it steady.
const excuse =
  "Sorry I'm late: I spent 19 minutes trapped in an elevator with a mime miming a ladder, and by the end I was holding it steady.";

function validateGate(text: string): void {
  const chars = [...text].length;
  if (chars < 1 || chars > 200) {
    throw new Error(`entry.txt must be 1-200 characters, got ${chars}`);
  }
  if (text.trim().length === 0) {
    throw new Error("entry.txt must not be only white space");
  }
}

function main(): void {
  validateGate(excuse);
  const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outputDir, { recursive: true });
  writeFileSync(join(outputDir, "entry.txt"), excuse, "utf8");
}

main();
// Deterministic: same line, same bytes, every run.
