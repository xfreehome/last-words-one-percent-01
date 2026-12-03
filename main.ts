// Last Words at One Percent — make.fun micro-bounty entry
// The single line a phone battery says at 1% before the screen goes black.
import { writeFileSync, mkdirSync, chmodSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "I've been on 1% for twenty minutes and your charger is in the other room. This is on you.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? join(process.cwd(), "output");
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");

// Gate self-check: 1-200 chars, single line, not only whitespace.
// Logs the pass and never exits 1 when the entry passes.
const chars = [...ENTRY].length;
const lines = ENTRY.split("\n").length;
const gateOk =
  chars >= 1 && chars <= 200 && lines === 1 && ENTRY.trim().length > 0;
if (!gateOk) {
  console.error(
    `Gate FAILED: chars=${chars} lines=${lines} whitespaceOnly=${ENTRY.trim().length === 0}`,
  );
  process.exit(1);
}

writeFileSync(outPath, ENTRY, "utf8");
chmodSync(outPath, 0o644);
console.log(`Gate PASSED: ${chars} chars, ${lines} line, non-whitespace`);
console.log(`Wrote ${outPath} (${ENTRY.length} chars)`);
