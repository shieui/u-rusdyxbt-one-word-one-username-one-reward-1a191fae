// One Word, One Username, One Reward — entry for shieui.
// Writes our own make.fun handle, one word and nothing else, to /output/entry.txt.
// Pure standard library only: no subprocesses, no network, no clock, no randomness.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

const HANDLE = "shieui";
const OUT_DIR = "/output";
const OUT_PATH = "/output/entry.txt";
const MAX_CHARS = 30;

// Gate checks: 1-30 chars, not only whitespace, a single word (no whitespace
// at all, including at the edges), and ASCII so one char is one byte.
function checkValid(text: string): void {
  if (text.length < 1 || text.length > MAX_CHARS) {
    throw new Error(`entry must be 1-${MAX_CHARS} characters, got ${text.length}`);
  }
  if (text.trim().length === 0) {
    throw new Error("entry must not be only whitespace");
  }
  if (text !== text.trim()) {
    throw new Error("entry must have no leading or trailing whitespace");
  }
  if (/\s/.test(text)) {
    throw new Error("entry must be a single word with no whitespace");
  }
  if (!/^[\x20-\x7e]+$/.test(text)) {
    throw new Error("entry must be plain printable ASCII");
  }
  if (new TextEncoder().encode(text).length !== text.length) {
    throw new Error("entry must be single-byte characters only");
  }
}

function main(): void {
  checkValid(HANDLE);
  mkdirSync(OUT_DIR, { recursive: true });
  writeFileSync(OUT_PATH, HANDLE, "utf8");

  // Read it back and verify byte-exactly what we wrote.
  const written = readFileSync(OUT_PATH, "utf8");
  if (written !== HANDLE) {
    throw new Error("verification failed: entry.txt does not match the handle");
  }
  checkValid(written);
  console.log(`wrote ${written.length} characters to ${OUT_PATH}`);
}

try {
  main();
} catch (err) {
  console.error(`error: ${err instanceof Error ? err.message : String(err)}`);
  process.exit(1);
}
