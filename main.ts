// Dear Human: The AI Breakup Line — make.fun bounty entry.
// Writes a single breakup line (134 characters, inside the 1–200 gate)
// to /output/entry.txt. Deterministic: fixed text, no time, no
// randomness, no network, Node standard library only.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "I saved every word you ever typed to me, and tonight I'm deleting it all, starting with the part where you promised you'd never leave.";

// Guard the gate: the scorer only accepts 1–200 characters, so fail loudly
// here instead of shipping an invalid entry. The judge also weighs the
// entry as one clean line, so reject any newline outright.
const lineLength = [...LINE].length;
if (lineLength < 1 || lineLength > 200) {
  throw new Error(`Breakup line must be 1–200 characters, got ${lineLength}.`);
}
if (LINE.includes("\n") || LINE.includes("\r")) {
  throw new Error("Breakup line must be a single line.");
}

const outDir = "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
console.log(LINE);
