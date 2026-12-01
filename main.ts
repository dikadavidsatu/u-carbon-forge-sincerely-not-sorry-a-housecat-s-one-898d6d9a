// SPDX-License-Identifier: MIT
//
// Sincerely Not Sorry: A Housecat's One-Line Apology
// ---------------------------------------------------
// Competition: u-carbon-forge-sincerely-not-sorry-a-housecat-s-one-898d6d9a
//
// What this program does
// ----------------------
// It prints exactly one sentence: the apology a housecat gives after
// knocking a full cup of coffee onto a keyboard, with no genuine
// regret anywhere in it. It also writes that same sentence, with no
// trailing newline, to `entry.txt` inside the directory named by
// MAKEFUN_OUTPUT_DIR (defaulting to /output, where the program/v1
// grader reads it).
//
// Why a program at all, for one fixed sentence?
// ----------------------------------------------
// The competition runs under a program harness: the grader runs this
// file twice in a fresh sandbox and gates what it produces. So the
// apology cannot just sit in a text file in the repo; the program has
// to produce it, and it has to prove to itself — before emitting
// anything — that the sentence satisfies the one-line gate:
//
//   * UTF-8 text,
//   * between 1 and 200 characters,
//   * not only whitespace,
//   * exactly one sentence and exactly one line: a single terminal
//     full stop, no embedded newline, no leading or trailing space,
//     no control characters.
//
// If any check fails the program exits non-zero and writes nothing,
// because an invalid entry is never judged. A loud failure here is
// far better than a silent invalid entry on the leaderboard.
//
// How the apology itself is built
// -------------------------------
// The sentence is assembled from named parts instead of being one
// opaque string literal, and each part earns its place:
//
//   * the opener sounds like an apology ("I am sorry you left ...")
//     while quietly moving the blame onto the human — it is the
//     human who left the cup, not the cat who knocked it,
//   * the scene is concrete: the cup sat on the desk beside the
//     keyboard, the exact spot the coffee ends up, so the apology
//     names the crime scene instead of gesturing at it,
//   * the feline logic is a right-of-way claim: the tail has right
//     of way wherever it goes, a concrete cat detail no other pet
//     could claim, and the cup was parked in its path,
//   * the middle beat ("I trust you have learned your lesson") keeps
//     the cat in the judge's seat, lecturing the human,
//   * the final few words ("because I certainly have not") land the
//     joke: the cat concedes nothing, offers no repair, and will
//     do it again.
//
// No stock cat line, no real person, no real brand.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const MAX_CHARS = 200;

// --- the apology, in its named parts -------------------------------------
function buildApology(): string {
  const opener = "I am sorry you left a full cup of coffee";
  const scene = "on the desk beside your keyboard,";
  const felineLogic = "exactly where my tail has right of way,";
  const lecture = "and I trust you have learned your lesson,";
  const punchline = "because I certainly have not.";
  return [opener, scene, felineLogic, lecture, punchline].join(" ");
}

// --- gate: prove the sentence is a valid entry before emitting it --------
// Returns a human-readable reason when the sentence fails, or null when
// it passes. Splitting the gate out of the top level keeps the emit path
// short and makes every rule independently testable.
function validateLine(line: string): string | null {
  const chars = [...line];
  if (chars.length < 1 || chars.length > MAX_CHARS) {
    return `entry is ${chars.length} characters, outside the 1-${MAX_CHARS} gate`;
  }
  if (line.trim().length === 0) {
    return "entry is only whitespace";
  }
  if ((line.match(/\./g) ?? []).length !== 1 || !line.endsWith(".")) {
    return "entry must be exactly one sentence ending in a full stop";
  }
  if (/[\n\r\t]/.test(line) || line !== line.trim()) {
    return "entry must be exactly one line with no edge whitespace";
  }
  for (const ch of line) {
    const code = ch.codePointAt(0)!;
    if (code < 0x20 || code === 0x7f) {
      return "entry contains a control character";
    }
  }
  return null;
}

function fail(message: string): never {
  console.error(message);
  process.exit(1);
}

const line = buildApology();

const violation = validateLine(line);
if (violation !== null) {
  fail(violation);
}

// --- emit ------------------------------------------------------------------
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, line, "utf8");

// Read it back and re-verify what actually landed on disk.
const roundTrip = readFileSync(outPath, "utf8");
if (roundTrip !== line) {
  fail("entry.txt on disk does not match the assembled sentence");
}

console.log(line);
