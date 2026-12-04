// One-Line Office Joke Laugh-Off — entry program.
// Writes exactly one office joke (one line, <= 200 chars) to /output/entry.txt.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";

const JOKE =
  "I commuted two hours to sit on a video call with people who live in the same building as me.";

function main(): void {
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  const outPath = join(outDir, "entry.txt");
  mkdirSync(outDir, { recursive: true });
  writeFileSync(outPath, JOKE, "utf8");
  // Gate self-check: one line, 1-200 chars, no trailing newline.
  const written = readFileSync(outPath, "utf8");
  if (written !== JOKE || written.length < 1 || written.length > 200 || written.includes("\n")) {
    throw new Error(`gate check failed: ${written.length} chars`);
  }
  console.log(`wrote ${written.length} chars to ${outPath}`);
}

main();
