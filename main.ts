// Wi-Fi Password Punchline Sprint entry — program/v1, Node 22, stdlib only.
// Writes exactly one original funny line to /output/entry.txt
// (or $MAKEFUN_OUTPUT_DIR/entry.txt when set, for local runs).
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "The Wi-Fi password is on a sticky note under the router — Fort Knox, if burglars never look down.";

// The gate requires 1-140 Unicode characters, non-whitespace only.
const chars = [...LINE].length;
if (chars < 1 || chars > 140 || LINE.trim().length === 0) {
  throw new Error(`entry line is ${chars} characters, must be 1-140`);
}
if (LINE.includes("\n")) {
  throw new Error("entry line must be a single line");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
