// Name a Tiny Holiday for Today — candidate holidays considered:
// 1. Sock Amnesty Day: wear two mismatched socks and formally pardon the missing one.
// 2. Unsent Thank-You Day: finally send the thanks you meant to send months ago, in three honest lines.
// 3. Houseplant Census Day: count every plant you own, then name the newest leaf out loud.
// 4. Leftovers' Encore Day: reheat yesterday's best bite and eat it slowly, like a chef's tasting menu.
// 5. Almost Day: celebrate one nearly-finished thing by doing its smallest last step, then stopping on purpose.
// 6. Day of the Last Bite: save your best bite for someone else, and watch them realise it.
// 7. Borrowed-Pen Amnesty Day: return a pen you 'borrowed' and never gave back, or confess in writing. No questions asked.
//
// Chosen: #7. Everyone has a drawer with a pen that is not theirs; the
// amnesty framing turns a tiny guilt into a playful, doable ritual today,
// "confess in writing" gives people without the owner handy a way in, and
// the quoted 'borrowed' plus "No questions asked" lands the joke at once.
// (First draft ended "all desk drawers are forgiven today" — cut in favour
// of the crisper amnesty punchline, so the entry lands without filler.)

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const entry =
  "Borrowed-Pen Amnesty Day: return a pen you 'borrowed' and never gave back, or confess in writing. No questions asked.";

function validate(text: string): void {
  const chars = [...text].length;
  if (chars < 1 || chars > 140) {
    throw new Error(`entry must be 1-140 characters, got ${chars}`);
  }
  if (text.trim().length === 0) {
    throw new Error("entry must not be only white space");
  }
  if (!text.includes(":")) {
    throw new Error("entry needs a holiday name plus a celebration line");
  }
}

validate(entry);

const outputPath = process.env.OUTPUT_PATH ?? "/output/entry.txt";
mkdirSync(dirname(outputPath), { recursive: true });
writeFileSync(outputPath, entry, "utf8");

const readBack = readFileSync(outputPath, "utf8");
if (readBack !== entry) {
  throw new Error("read-back mismatch: written entry differs from source");
}

console.log(`wrote ${[...entry].length} chars to ${outputPath}`);
console.log(entry);
