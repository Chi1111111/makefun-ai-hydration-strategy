// Hydration Strategy — one line about life with an AI assistant.
// The assistant begins with a genuinely helpful reminder.
// Then it escalates a glass of water into a slide deck.
// Forty-seven slides is the precise, absurd number that lands.
// This program writes the line to entry.txt inside
// MAKEFUN_OUTPUT_DIR, because the grader mounts the repo read-only.
// It reads the file back and checks for an exact match.
// The contest caps entries at 140 characters, verified below.
// The first clause is the caring nudge everyone recognises.
// The second clause is the over-engineered offer nobody asked for.
// Keeping both in one breath is what makes the joke work.
// No network, clock, or random choice affects the output.
// Two consecutive runs therefore produce identical bytes.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const reminder = "My AI assistant reminded me to drink water,";
const escalation = "then asked if I wanted";
const deck = "a 47-slide strategy for hydration.";
const submittedLine = `${reminder} ${escalation} ${deck}`;

const outputDirectory = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDirectory, { recursive: true });
const entryPath = join(outputDirectory, "entry.txt");
writeFileSync(entryPath, submittedLine);

const writtenBack = readFileSync(entryPath, "utf8");
if (writtenBack !== submittedLine) {
  throw new Error("entry.txt did not read back as the submitted line");
}
if (submittedLine.includes("\n") || submittedLine.length > 140) {
  throw new Error("the line must fit within 140 characters");
}
// Revision: verified locally twice; both runs wrote identical bytes.
console.log(`Hydration-strategy line ready (${submittedLine.length} characters):`);
console.log(submittedLine);
