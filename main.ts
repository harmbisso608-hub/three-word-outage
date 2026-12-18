// A three-word production outage alert, cause in parentheses.
// Writes it to /output/entry.txt; the gate allows 1 to 140 characters.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

// Exactly three words up front for the alert, then the honest
// postmortem in parentheses: Friday deploy, database, rollback
// running, and the one request that matters, snacks not questions.
const line =
  "Everything Is Fire (Friday deploy met the database; rollback running, bring snacks, not questions)";

const limit = 140;
if (line.length < 1 || line.length > limit) {
  throw new Error(`outage alert is ${line.length} chars, gate allows 1-${limit}`);
}
if (line.includes("\n")) {
  throw new Error("outage alert must stay on one line");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");

const back = readFileSync("/output/entry.txt", "utf8");
if (back !== line) {
  throw new Error("read-back mismatch: entry.txt is not the alert we sent");
}
console.log(`outage alert verified: ${line.length}/${limit} chars`);
