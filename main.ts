// One Line, One Chill — make.fun entry.
// Writes a single horror sentence (148 chars, under the 200-char gate)
// to /output/entry.txt. No model call, no network, fully deterministic.
//
// The line (rule 31: a one-line story, not a joke):
//   beat 1 — Mum still sets a third plate every night for Dad
//            (ritual, a named person, a number)
//   beat 2 — Dad dead nine years; tonight the chair was pulled out
//            and the plate was empty (escalation with a number)
//   beat 3 — his fork was warm (a NEW concrete fact, 4-word punch:
//            someone has just been eating here)
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const LINE =
  "Mum still sets a third plate every night for Dad, dead nine years, and tonight the chair was pulled out, the plate was empty, and his fork was warm.";

// Gate: 1-200 UTF-8 characters, not only whitespace (RULES.txt).
if (LINE.length < 1 || LINE.length > 200) {
  throw new Error(`entry must be 1-200 characters, got ${LINE.length}`);
}
if (!LINE.trim()) {
  throw new Error("entry must not be only whitespace");
}
// Brief: a single sentence — exactly one terminal full stop.
if ((LINE.match(/\./g) ?? []).length !== 1 || !LINE.endsWith(".")) {
  throw new Error("entry must be exactly one sentence");
}

// Default output is the gate path; ENTRY_OUTPUT overrides it for local runs.
const outPath = process.env.ENTRY_OUTPUT ?? "/output/entry.txt";
mkdirSync(dirname(outPath), { recursive: true });
writeFileSync(outPath, LINE, "utf8");
console.log(`wrote ${outPath} (${LINE.length} chars)`);
