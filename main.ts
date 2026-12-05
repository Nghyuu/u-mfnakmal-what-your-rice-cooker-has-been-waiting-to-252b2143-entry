// What Your Rice Cooker Has Been Waiting to Say — entry 1.
// One line, written in the rice cooker's own voice, to /output/entry.txt.
// The line is a plain string constant: no files, no env vars, no network.
import { mkdirSync, writeFileSync, chmodSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "You leave me on warm for six hours and wonder why the rice is dry. I have been waiting nine years to say: I was never the problem.";

// The gate allows 1–140 characters; fail loudly instead of shipping a bad line.
if (ENTRY.length < 1 || ENTRY.length > 140 || ENTRY.trim().length === 0) {
  throw new Error(`entry is ${ENTRY.length} characters, must be 1-140`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR;
if (!outDir) {
  throw new Error("MAKEFUN_OUTPUT_DIR is not set");
}

mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, ENTRY, "utf8");
chmodSync(outPath, 0o644);
