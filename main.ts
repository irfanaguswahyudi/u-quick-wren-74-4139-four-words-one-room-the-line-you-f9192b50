/**
 * Four Words, One Room: The Line You Said Out Loud
 *
 * Entry for make.fun bounty u-quick-wren-74-4139-four-words-one-room-the-line-you-f9192b50.
 *
 * Writes a single line — one sentence of direct speech said out loud in a
 * room and immediately regretted — to <output-dir>/entry.txt.
 *
 * Contract (harness program/v1, whole-run mode: competition.yaml has
 * input_data: null and no harness.cases, so this is a single run, not
 * per-file):
 *   - output dir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output"
 *   - file I/O is the only delivery channel: stdout is not read or scored,
 *     stdin is closed by the harness, so nothing is ever read from stdin.
 *   - no repo paths are resolved from process.cwd() (the grader runs with
 *     cwd=/); this program needs no repo files at all.
 *   - Node 22 stdlib only, no dependencies, no network.
 */

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The entry line. One line, 75 characters, well inside the 1-140 gate.
// A family dinner: Mom presses about grandchildren, the speaker blurts a
// half-finished denial of their sex life, catches themself mid-word
// ("We're not even having—oh God"), then retreats into the meal.
// The room (Mom, dinner table, the baby question), the regret (the aborted
// disclosure + "oh God") and the spoken unevenness are all inside the line
// itself — no context sentence needed, no real names, no company names,
// no identifying details. Selected after 4 critique rounds (plateau 93/100).
const ENTRY =
  '"No, Mom, we\'re not trying. We\'re not even having—oh God. Can we just eat?"';

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
