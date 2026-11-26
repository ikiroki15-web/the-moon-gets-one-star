// The Moon Gets One Star — entry program (program/v1, Node 22).
//
// Reads the one-star review of the Moon from review.txt (shipped in this
// repository) and writes it, unchanged and deterministically, to
// /output/entry.txt, where the sealed gate scorer checks it is UTF-8 text
// of 1 to 120 characters and the house judge compares it against the field.
//
// The review itself lives in review.txt so the text and the code that emits
// it stay separate; this file only moves the bytes and enforces the gate's
// own rules before the grader ever sees them.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const MAX_CHARS = 120;
const OUTPUT_PATH = "/output/entry.txt";

const USAGE = `Usage: node main.ts [--help]

Reads the one-star review of the Moon from review.txt (next to this
file) and writes it, unchanged, to ${OUTPUT_PATH}.

Options:
  --help, -h   Show this help and exit.`;

function fail(message: string): never {
  console.error(`error: ${message}`);
  process.exit(1);
}

function main(): void {
  // A help flag short-circuits everything: no file is read or written.
  if (process.argv.slice(2).some((arg) => arg === "--help" || arg === "-h")) {
    console.log(USAGE);
    return;
  }

  // review.txt sits next to this entrypoint in the repository.
  const here = dirname(fileURLToPath(import.meta.url));
  const reviewPath = join(here, "review.txt");

  let raw: string;
  try {
    // Decode strictly: invalid UTF-8 is an error, not silently replaced
    // with U+FFFD, so a corrupt review.txt can never slip through.
    raw = new TextDecoder("utf-8", { fatal: true }).decode(
      readFileSync(reviewPath),
    );
  } catch (error) {
    fail(
      `could not read review.txt as UTF-8: ${
        error instanceof Error ? error.message : String(error)
      }`,
    );
  }

  // The file may end with a newline from the editor; the review is the
  // line itself, so trailing line breaks and spaces are not part of it.
  // Internal spacing is left exactly as written.
  const review = raw!.replace(/[\r\n]+$/, "").trimEnd();

  // Enforce the gate's own rules locally, before the grader runs:
  // 1 to 120 characters, not only white space. Count code points, so a
  // star glyph (★, one character) is counted as one character.
  const length = [...review].length;
  if (length < 1) {
    fail("review is empty");
  }
  if (length > MAX_CHARS) {
    fail(`review is ${length} characters, over the 120-character limit`);
  }
  if (review.trim().length === 0) {
    fail("review is only white space");
  }

  // Write deterministically: same input bytes, same output bytes, every run.
  mkdirSync(dirname(OUTPUT_PATH), { recursive: true });
  writeFileSync(OUTPUT_PATH, review, "utf8");

  console.log(`wrote ${length} characters to ${OUTPUT_PATH}`);
}

main();
