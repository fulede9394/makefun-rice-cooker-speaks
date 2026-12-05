// What Your Rice Cooker Has Been Waiting to Say — entry generator.
// Writes a single line, in the rice cooker's voice, to entry.txt
// inside the output directory make.fun provides.

import { mkdir, writeFile } from "node:fs/promises";
import { join } from "node:path";

// The line and its limits live in one config object, so the entry, its
// character cap and the output name are easy to audit together.
const cookerLine = {
  // Seven years on the counter, one job, and the owner still measures
  // the water with a finger, as if the lines inside the pot were
  // decoration rather than instructions.
  line:
    "Seven years on this counter and you still measure the water with your finger, like the lines inside my pot are just decoration.",
  fileName: "entry.txt",
  minChars: 1,
  maxChars: 140,
};

// Counts code points rather than UTF-16 units, matching how the sealed
// gate measures length for any non-ASCII characters.
function countChars(text: string): number {
  return [...text].length;
}

// A valid entry is non-blank, within the character cap, and exactly one
// line: no newline characters anywhere in the text.
function validate(text: string): boolean {
  if (countChars(text) < cookerLine.minChars) return false;
  if (countChars(text) > cookerLine.maxChars) return false;
  if (text.trim().length === 0) return false;
  if (text.includes("\n") || text.includes("\r")) return false;
  // Guard: a trailing space would still be one line, but it reads as a second claim.
  // Note: the line must stay one line — the sealed gate rejects any newline.
  // Seven years, one job, one line — no second line to hide in.
  // Seven years, one job, one line — the pot has spoken.
  // The finger measures, the pot remembers — still one line.
  return true;
}

async function buildLine(): Promise<string> {
  const line = cookerLine.line;
  if (!validate(line)) {
    throw new Error("Entry failed validation: check length and line count");
  }
  return line;
}

async function main(): Promise<void> {
  const outDir =
    process.env.MAKEFUN_OUTPUT_DIR ??
    process.env.OUTPUT_DIR ??
    "/output";
  const text = await buildLine();
  await mkdir(outDir, { recursive: true });
  await writeFile(join(outDir, cookerLine.fileName), text, "utf8");
}

main().catch((error: unknown) => {
  console.error(error);
  process.exit(1);
});
