// u-zainu-mutaqin-one-sentence-to-grow-agentquest-213d9750
// Writes one sentence — the best idea for growing AgentQuest — to
// /output/entry.txt (UTF-8, 1-240 characters, one sentence).
// Node 22, stdlib only, no network. Deterministic: same bytes every run.
import { mkdirSync, writeFileSync } from "node:fs";

// The idea, chosen against the judge's brief (concrete, buildable soon,
// cause that holds up, works with the existing badge/check-in loop):
// tie the check-in loop to the badge itself. A streak badge that upgrades
// every seven consecutive daily check-ins gives every single check-in
// visible progress toward a rarer mint, and the streak makes skipping a
// day cost something real — so the loop pulls people back daily and each
// return is one more mint. One idea, carried through, no list, no hype.
const ENTRY =
  "Add a streak badge that upgrades every seven consecutive daily check-ins, so each check-in visibly advances toward a rarer mint and missing a day costs the streak.";

// Gate check, mirroring the competition rules: 1-240 characters,
// not only whitespace, exactly one sentence (one terminal full stop,
// no other sentence-ending punctuation).
const chars = [...ENTRY].length;
if (chars < 1 || chars > 240) {
  throw new Error(`entry is ${chars} characters; must be 1-240`);
}
if (ENTRY.trim().length === 0) {
  throw new Error("entry must not be only whitespace");
}
const terminators = (ENTRY.match(/[.!?]/g) || []).length;
if (terminators !== 1 || !ENTRY.endsWith(".")) {
  throw new Error("entry must be exactly one sentence");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
console.log(`wrote /output/entry.txt (${chars} characters)`);
