import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Setup: find an apparent upside to the production wipe.
const setup = "On the bright side, the rollback plan finally gets its moment";
// Realization: optimism collapses mid-sentence.
const realization = "— oh. Oh no.";
// Kicker: the recovery plan shared the database's fate.
const kicker = "That was in the database too.";
const entry = [setup, realization, kicker].join(" ");

const codePointLength = Array.from(entry).length;
if (codePointLength < 1 || codePointLength > 140) {
  throw new Error("Entry must contain between 1 and 140 code points.");
}
if (/[\r\n\u2028\u2029]/u.test(entry)) {
  throw new Error("Entry must be a single line.");
}
if (entry.trim().length === 0) {
  throw new Error("Entry must not be whitespace-only.");
}

const outputDirectory = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outputDirectory, { recursive: true });
writeFileSync(join(outputDirectory, "entry.txt"), `${entry}\n`, "utf8");
