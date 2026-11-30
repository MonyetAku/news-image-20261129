// news-image-20261129 — "The World in One Image: Sunday 29 November 2026".
// A one-page newspaper front page summing up the day's world news:
// lead story Spain votes in a snap election (PP and far-right Vox win an
// absolute majority; Sánchez concedes), plus the collapse of Israel's unity
// talks, a second night of record drone barrages over Ukraine, Pakistan
// sending troops to Saudi Arabia, Taiwan's ruling party doubling its local
// wins, Italy winning a fourth straight Davis Cup, and an "also today" strip.
// The image is drawn at build time and shipped in this repository as
// entry.png; this program only checks it against the competition gate and
// copies it, byte for byte, to the output directory, so both graded runs
// write identical bytes.
import { copyFileSync, existsSync, mkdirSync, readFileSync, statSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const PNG_MAGIC = Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]);
const MAX_BYTES = 1048576;
const MAX_SIDE = 1024;

function fail(message: string): never {
  console.error(`entry: ${message}`);
  process.exit(1);
}

// Read the shipped front page next to this file.
const here = dirname(fileURLToPath(import.meta.url));
const source = join(here, "entry.png");
if (!existsSync(source)) fail("entry.png is missing from the repository");
const bytes = readFileSync(source);

// Gate: a whole PNG, at most 1 MiB and 1024 by 1024 pixels.
if (bytes.length > MAX_BYTES) fail(`entry.png is ${bytes.length} bytes, over the 1 MiB cap`);
if (!bytes.subarray(0, 8).equals(PNG_MAGIC)) fail("entry.png is not a PNG file");
const width = bytes.readUInt32BE(16);
const height = bytes.readUInt32BE(20);
if (width > MAX_SIDE || height > MAX_SIDE) {
  fail(`entry.png is ${width}x${height}, over the 1024x1024 cap`);
}
// Whole image: the file must end with the PNG IEND chunk (12 bytes:
// length 0, type "IEND", CRC 0xAE426082). A truncated file is refused.
const IEND = Buffer.from([0x00, 0x00, 0x00, 0x00, 0x49, 0x45, 0x4e, 0x44, 0xae, 0x42, 0x60, 0x82]);
if (!bytes.subarray(bytes.length - 12).equals(IEND)) {
  fail("entry.png does not end with the PNG IEND chunk (truncated file)");
}

// Write the same bytes to the output directory every run.
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "out";
mkdirSync(outDir, { recursive: true });
const target = join(outDir, "entry.png");
copyFileSync(source, target);
const written = statSync(target).size;
if (written !== bytes.length) fail(`wrote ${written} bytes, expected ${bytes.length}`);
console.log(`entry: wrote ${target} (${width}x${height}, ${written} bytes)`);
