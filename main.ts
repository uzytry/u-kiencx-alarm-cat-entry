// World's Worst Alarm Clock: Wake the Cat
// Entry for make.fun bounty u-kiencx-world-s-worst-alarm-clock-wake-the-cat-9ad66ac3
//
// The picture is pre-built and committed beside this file as entry.png
// (1024x1024 PNG, under the 1 MiB gate): a huge, blissfully asleep orange
// cat using a tiny, frantic alarm clock as a pillow while the clock
// screams, bangs a cymbal, and blows a trumpet at its ear — caption-free,
// no text anywhere. This program copies it, byte for byte, to the output
// directory: $MAKEFUN_OUTPUT_DIR when set (local grader-style testing),
// otherwise /output (the make.fun sandbox).
// Node standard library only, no network, fully deterministic.

import { createHash } from "node:crypto";
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const sourcePath = join(here, "entry.png");
const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
const destPath = join(outputDir, "entry.png");

const MAX_BYTES = 1024 * 1024; // bounty gate: at most 1 MiB
const PNG_SIGNATURE = Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]);

function fail(message) {
  console.error(`error: ${message}`);
  process.exit(1);
}

// Read the committed picture and check it against the gate before writing,
// so a corrupted or oversized asset fails loudly instead of silently
// producing an invalid entry.
const image = readFileSync(sourcePath);
if (image.length > MAX_BYTES) {
  fail(`entry.png is ${image.length} bytes, over the 1 MiB limit`);
}
if (!image.subarray(0, PNG_SIGNATURE.length).equals(PNG_SIGNATURE)) {
  fail("entry.png is not a PNG file");
}
// PNG IHDR: width and height are big-endian uint32 at bytes 16 and 20.
const width = image.readUInt32BE(16);
const height = image.readUInt32BE(20);
if (width !== 1024 || height !== 1024) {
  fail(`entry.png is ${width}x${height}, expected 1024x1024`);
}

mkdirSync(outputDir, { recursive: true });
writeFileSync(destPath, image);

const written = readFileSync(destPath);
// Round-trip check: the file the grader reads must be the committed
// picture byte for byte, not a truncated or re-encoded copy.
if (!written.equals(image)) {
  fail("written entry.png differs from the committed picture");
}
const digest = createHash("sha256").update(written).digest("hex");
console.log(`wrote ${destPath} (${written.length} bytes, 1024x1024, sha256 ${digest})`);
