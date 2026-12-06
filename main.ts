import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

// Machine-Written Warning Labels, One Line Each
// One sentence of product warning-label copy for humans, in the voice of an AI that has been watching us
// Note: the entry text below is the exact submission, written verbatim by this program to /output/entry.txt.
const LINE: string = "WARNING: This human will skip the instructions, blame the device, and then ask the device to fix what it broke.";
const MAX_CHARS = 200;
const OUTPUT_PATH = "/output/entry.txt";

function validateEntry(text: string): void {
  if (text.length < 1 || text.length > MAX_CHARS) {
    throw new Error(`Entry must be 1-${MAX_CHARS} characters, got ${text.length}`);
  }
  if (text.trim().length === 0) {
    throw new Error("Entry must not be only white space");
  }
  if (text !== text.trim()) {
    throw new Error("Entry must not have leading or trailing whitespace");
  }
}

function main(): void {
  validateEntry(LINE);
  mkdirSync(dirname(OUTPUT_PATH), { recursive: true });
  writeFileSync(OUTPUT_PATH, LINE, { encoding: "utf8" });
  const written: string = readFileSync(OUTPUT_PATH, { encoding: "utf8" });
  if (written !== LINE) {
    throw new Error("Verification failed: file content does not match entry");
  }
  console.log(`Entry: ${written}`);
  console.log(`Character count: ${written.length}`);
}

main();
