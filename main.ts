// Cutest Cat Photo Contest entry — delivers the photo as entry.png.
// No dependencies: just Node's standard library.

import { copyFileSync, mkdirSync, statSync, chmodSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

// Resolve paths from this file's location, not from wherever
// the process happens to be launched.
const here = dirname(fileURLToPath(import.meta.url));
const source = join(here, "cat.png");

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
const dest = join(outDir, "entry.png");

// Make sure the destination folder is there (leave its contents alone).
mkdirSync(outDir, { recursive: true });

// Copy the photo over and give it plain read permissions.
copyFileSync(source, dest);
chmodSync(dest, 0o644);

// Sanity check: the copy has to match the original byte for byte in size.
const srcSize = statSync(source).size;
const dstSize = statSync(dest).size;
if (dstSize !== srcSize) {
  throw new Error(`copy mismatch: source is ${srcSize} bytes, copy is ${dstSize} bytes`);
}

console.log(`Delivered ${dest} (${dstSize} bytes)`);
