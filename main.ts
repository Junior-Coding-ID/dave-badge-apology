// The Apology After the Wrong Fix — entry v3 (M3)
// Writes the final one-line apology to /output/entry.txt.
// Node 22+ (runs its TypeScript as-is). No dependencies, no network.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Final line, byte-locked: 145 chars / 145 bytes, 100% ASCII.
// sha256: a6c38fb738485d5d617f61a11d96043ffceb3e45483259d8873e289f2dcff097
const ENTRY =
  "Sorry, I thought I'd fixed your AI receptionist's memory; it put Dave on your badge again and cited all 12 of your emails saying you're not Dave.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR?.trim() || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
console.log(`wrote entry.txt (${ENTRY.length} chars) to ${outDir}`);

// Self-check: read back and verify byte-identical output + gate (1-200 chars).
import { readFileSync } from "node:fs";
const written = readFileSync(join(outDir, "entry.txt"), "utf8");
if (written !== ENTRY) {
  console.error("MISMATCH: written entry.txt differs from expected text");
  process.exit(1);
}
if (written.length < 1 || written.length > 200) {
  console.error(`GATE FAIL: ${written.length} chars, must be 1-200`);
  process.exit(1);
}
import { Buffer } from "node:buffer";
if (Buffer.byteLength(written, "utf8") !== written.length) {
  console.error("GATE FAIL: entry is not pure ASCII (byte length != char length)");
  process.exit(1);
}
console.log("self-check OK: byte-identical, gate 1-200 chars passed");
