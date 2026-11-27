// One autocorrect disaster, exactly as it happened, written to a file.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const fail =
  "I texted my boss 'I love you' instead of 'I'll review it', and now HR would like a word.";

function checkFail(sentence: string): void {
  if (sentence.length < 10) throw new Error("too short to count as a disaster");
  if (sentence.length > 280) throw new Error("too long for one text message");
  if (sentence.includes("\n") || sentence.includes("\r")) {
    throw new Error("the fail must fit on a single line");
  }
}

checkFail(fail);

const dest = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(dest, { recursive: true });
writeFileSync(join(dest, "entry.txt"), fail, "utf8");

// Last word: the keyboard has been confiscated pending investigation.
