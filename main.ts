// One-Liner Laugh Lab — the excuse a robot vacuum gives after eating a sock.
// Writes exactly one line to /output/entry.txt (falls back to ./entry.txt).
import { writeFileSync, mkdirSync } from "node:fs";
import { dirname, join } from "node:path";

const LINE =
  "Anything on the floor is debris — your rule, not mine; the sock simply never filed for residency on a chair.";

// The gate accepts UTF-8 text of 1..200 characters; fail loudly instead of
// writing an invalid entry.
if (LINE.length < 1 || LINE.length > 200 || LINE.includes("\n")) {
  throw new Error(`entry line must be a single line of 1-200 chars, got ${LINE.length}`);
}

function main(): void {
  const primary = "/output/entry.txt";
  try {
    mkdirSync(dirname(primary), { recursive: true });
    writeFileSync(primary, LINE + "\n", "utf8");
    console.log(`wrote ${LINE.length} chars to ${primary}`);
  } catch {
    const fallback = join(process.cwd(), "entry.txt");
    writeFileSync(fallback, LINE + "\n", "utf8");
    console.log(`wrote ${LINE.length} chars to ${fallback}`);
  }
}

main();
