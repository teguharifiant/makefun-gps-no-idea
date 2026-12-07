// The GPS Has No Idea Where You Are — make.fun entry
// Writes a single GPS-voiced one-liner to /output/entry.txt
// and validates the bounty gate: UTF-8, 1-200 chars, not only whitespace.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

const ENTRY =
  "In 400 feet, turn left. I have no idea what's over there, but I said it with confidence.";

const outDir = "/output";
const outFile = `${outDir}/entry.txt`;

mkdirSync(outDir, { recursive: true });
writeFileSync(outFile, ENTRY, "utf8");

// Read back what was written: the file on disk must be exactly the
// entry we validated, so a stray newline or encoding slip can't
// silently change what the judge sees.
const written = readFileSync(outFile, "utf8");
if (written !== ENTRY) {
  throw new Error("entry.txt on disk does not match the validated entry");
}

const chars = [...ENTRY].length;
if (chars < 1 || chars > 200) {
  throw new Error(`entry length ${chars} chars is outside the 1-200 gate`);
}
if (ENTRY.trim().length === 0) {
  throw new Error("entry is only whitespace");
}

console.log(`Wrote ${outFile} (${chars} characters)`);
console.log(ENTRY);
