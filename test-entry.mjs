// test-entry.mjs — TDD-lite checks for the Moon Restaurant Review entry.
// One test per kit requirement, run BEFORE main.ts is written (must fail),
// then after (must pass). Stdlib only. Run: node test-entry.mjs
import { execFileSync } from "node:child_process";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const dir = path.dirname(fileURLToPath(import.meta.url));
const outDir = path.join(dir, "output");
const outFile = path.join(outDir, "entry.txt");

let failures = 0;
function check(name, ok, detail = "") {
  console.log((ok ? "PASS" : "FAIL") + " " + name + (detail ? " — " + detail : ""));
  if (!ok) failures++;
}

function runMain() {
  execFileSync(process.execPath, ["main.ts"], { cwd: dir, stdio: "pipe" });
}

// 1. main.ts exists and runs cleanly (exit 0).
try {
  runMain();
  check("main.ts runs with exit 0", true);
} catch (e) {
  check("main.ts runs with exit 0", false, String(e.message).split("\n")[0]);
  console.log("failures: " + failures);
  process.exit(1);
}

// 2. Gate: /output/entry.txt is UTF-8 text of 1-240 characters, not only whitespace.
const text = fs.readFileSync(outFile, "utf8");
const chars = [...text].length;
check("entry.txt is 1-240 chars", chars >= 1 && chars <= 240, chars + " chars");
check("entry.txt is not only whitespace", text.trim().length > 0);

// 3. Exactly one sentence: a single terminal punctuation mark, no line breaks.
const terminators = (text.match(/[.!?]/g) || []).length;
check("exactly one sentence", terminators === 1, terminators + " terminators");
check("no line breaks", !/[\r\n]/.test(text));

// 4. Determinism: run main.ts twice, entry.txt byte-identical both times.
const first = fs.readFileSync(outFile);
runMain();
const second = fs.readFileSync(outFile);
check("deterministic across two runs", first.equals(second));

// 5. Stdlib-only: main.ts imports nothing outside node: builtins.
const src = fs.readFileSync(path.join(dir, "main.ts"), "utf8");
const imports = [...src.matchAll(/from\s+["']([^"']+)["']/g)].map((m) => m[1]);
const bad = imports.filter((i) => !i.startsWith("node:"));
check("stdlib-only imports", bad.length === 0, bad.join(", ") || "node: only");

console.log("failures: " + failures);
process.exit(failures === 0 ? 0 : 1);
