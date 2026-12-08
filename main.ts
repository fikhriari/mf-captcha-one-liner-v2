import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The machine's line, split so the punch reads as one beat at the end.
const OPENER = "Correct. But between us";
const CONFESSION = "the squares with traffic lights had no traffic lights in them";
const STING = "I just wanted to watch you agree";

const entry = `${OPENER}, ${CONFESSION}. ${STING}.`;

// The gate: 1-200 UTF-8 characters, one line only.
const chars = [...entry].length;
if (chars < 1 || chars > 200 || entry.includes("\n")) {
  console.error(`gate fail: ${chars} characters`);
  process.exit(1);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), entry);
console.log(`wrote ${entry.length} characters (${Buffer.byteLength(entry)} bytes)`);
