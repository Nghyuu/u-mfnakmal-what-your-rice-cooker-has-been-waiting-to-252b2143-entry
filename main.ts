// Entry: "The Lost Measuring Cup"
// A rice cooker that has watched its person guess the water for years,
// finally saying the thing it has held in.
import { mkdirSync, writeFileSync, chmodSync } from "node:fs";
import { join } from "node:path";

const outDir = process.env.MAKEFUN_OUTPUT_DIR;
if (!outDir) {
  throw new Error("MAKEFUN_OUTPUT_DIR is not set");
}

const line =
  "You lost my measuring cup in 2019 and have guessed the water ever since. " +
  "Seven years of mush, and you still blame the rice.";

// The gate allows 1-140 characters; refuse to write anything longer.
if (line.length < 1 || line.length > 140) {
  throw new Error(`entry line is ${line.length} characters, outside 1-140`);
}

mkdirSync(outDir, { recursive: true });
const target = join(outDir, "entry.txt");
writeFileSync(target, line, "utf8");
chmodSync(target, 0o644);
