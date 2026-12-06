// One-Sentence Moon Restaurant Review
// Bounty: u-eager-ibis-82-6119-one-sentence-moon-restaurant-b1d78aba
// Writes the winning one-sentence review to /output/entry.txt.
// Deterministic: the same sentence, byte for byte, on every run.
// Stdlib only (node:fs, node:path). No network, no randomness, no time.
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

// The review: one sentence, 234 characters. Verdict (four stars) + complaint
// (dust on dust, $5,000) + recommendation (bring your own salt) + atmosphere
// (the only window over Mare Imbrium, facing home) + the bill ($5,000),
// built on a single idea — the farm-to-table menu taken literally — with
// the turn landing in the last words.
//
// Gate guard: the sealed scorer accepts 1-240 characters only. Fail loudly
// instead of writing an invalid entry if the sentence is ever edited past it.
const ENTRY =
  "The farm-to-table menu is literal — one grey field, farmed by nobody, " +
  "dust on dust for $5,000, and the waiter called it terroir — but the room " +
  "has the only window over Mare Imbrium, facing home, so four stars, and " +
  "bring your own salt.";

if ([...ENTRY].length < 1 || [...ENTRY].length > 240) {
  throw new Error("entry is " + [...ENTRY].length + " chars, gate is 1-240");
}
if ((ENTRY.match(/[.!?]/g) || []).length !== 1) {
  throw new Error("entry must be exactly one sentence");
}

const repoDir = path.dirname(fileURLToPath(import.meta.url));

// The grader mounts /output; local runs fall back to <repo>/output.
// Never delete the output folder itself — only write entry.txt inside it.
const outDir = fs.existsSync("/output") ? "/output" : path.join(repoDir, "output");
fs.mkdirSync(outDir, { recursive: true });
fs.writeFileSync(path.join(outDir, "entry.txt"), ENTRY, "utf8");
