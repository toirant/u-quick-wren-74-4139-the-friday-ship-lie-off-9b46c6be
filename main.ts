// The Friday Ship Lie-Off — make.fun entry
// Writes one line (<=140 chars): the most convincing lie a developer
// tells themselves right before shipping on a Friday.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The lie: every tired shipper has thought exactly this at 4:58pm on a
// Friday. 101 characters — well inside the 140-character gate — and the
// punch lands on the last two words, the button press itself.
const LINE =
  "It's 4:58 on a Friday, the tests are green, and whatever breaks on Monday belongs to Monday. Ship it.";

const outputDir = process.env.OUTPUT_DIR ?? "/output";
const outputPath = join(outputDir, "entry.txt");

// The gate: 1 to 140 characters, not only whitespace.
if (LINE.length < 1 || LINE.length > 140) {
  throw new Error(`entry must be 1-140 characters, got ${LINE.length}`);
}
if (LINE.trim().length === 0) {
  throw new Error("entry must not be only whitespace");
}

// Create the output directory if needed (never delete it).
mkdirSync(outputDir, { recursive: true });
writeFileSync(outputPath, LINE, "utf8");

// Read back and confirm exactly what landed on disk.
const written = readFileSync(outputPath, "utf8");
if (written !== LINE) {
  throw new Error("verification failed: entry.txt does not match the line");
}
console.log(`Wrote ${written.length} characters to ${outputPath}`);
