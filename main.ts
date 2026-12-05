// Indonesia in One Line — entry for make.fun bounty
// u-rainaaprilia-indonesia-in-one-line-13ce195d
//
// Writes a single original line (max 280 characters) promoting Indonesia
// to $MAKEFUN_OUTPUT_DIR/entry.txt, deterministically.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "At dawn in Yogyakarta, a becak driver hands you gudeg still warm in a banana leaf as Merapi smokes on the horizon — and you're already looking up flights back before you've even left.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR;
if (!outDir) {
  throw new Error("MAKEFUN_OUTPUT_DIR is not set");
}

mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
