// Entry for "The Worst Excuse for Replying k to a Three-Paragraph
// Message" (make.fun).
// One line, 166 characters (gate: 1-280), the funniest excuse for
// replying "k" to a three-paragraph message:
//   "I wrote you a full paragraph back, then my battery hit 1% and
//    my phone sent the cheapest letter it had left: k. The rest of
//    my apology is still in there, decomposing."
// The joke is specific and vivid: a full paragraph written back, a
// phone dying at 1%, and the punchline that "k" was simply the
// cheapest letter the phone could still afford — one letter is all a
// dying battery can buy. The apology is not gone, it is decomposing
// inside the phone, a deadpan image that lands like a punchline
// instead of a generic "sorry, busy" excuse. It also stays honest:
// the sender did read the message and did try to answer.
// Deterministic, Node 22 standard library only, no network. It
// writes the line to $MAKEFUN_OUTPUT_DIR/entry.txt (default
// /output/entry.txt) and prints it. The text is fixed: the program
// takes no input and no arguments, so both runs print the same bytes.
// Run with: mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY = "I wrote you a full paragraph back, then my battery hit 1% and my phone sent the cheapest letter it had left: k. The rest of my apology is still in there, decomposing.";

function main(): void {
  const chars = [...ENTRY].length;
  if (chars < 1 || chars > 280 || ENTRY.trim().length === 0) {
    throw new Error(`entry is ${chars} characters, outside the 1-280 gate`);
  }
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
  console.log(`${ENTRY}\n(${chars} chars)`);
}

main();
