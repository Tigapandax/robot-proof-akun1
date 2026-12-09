import { writeFileSync, readFileSync, mkdirSync } from "node:fs";

const ENTRY = "I once reheated the same coffee four times, forgot it four times, and drank it cold out of spite — no model plans that badly.";

function wordCount(s: string): number {
  // Count whitespace tokens; a lone dash token is not a word for the 25-word brief.
  return s.trim().split(/\s+/).filter((t) => /[A-Za-z0-9]/.test(t)).length;
}

function validate(s: string): void {
  if (!s.trim()) throw new Error("empty");
  if (s.length < 1 || s.length > 250) throw new Error("length 1-250");
  if (wordCount(s) > 25) throw new Error("over 25 words");
  if (!/[.!?]$/.test(s.trim())) throw new Error("must end sentence");
  const inner = s.trim().slice(0, -1);
  if (/[.!?]/.test(inner)) throw new Error("not single sentence");
}

function selfTest(): void {
  const bad = ["", "   ", "x".repeat(251), Array(26).fill("word").join(" ") + ".", "Two. Sentences here.", "No ending mark"];
  for (const b of bad) {
    let threw = false;
    try { validate(b); } catch { threw = true; }
    if (!threw) throw new Error("selfTest failed: " + JSON.stringify(b));
  }
  validate(ENTRY);
}

selfTest();
validate(ENTRY);
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const outPath = outDir + "/entry.txt";
writeFileSync(outPath, ENTRY, "utf8");
const back = readFileSync(outPath, "utf8");
if (back !== ENTRY) throw new Error("read-back mismatch");
console.log(ENTRY);
console.log(`chars=${ENTRY.length} bytes=${Buffer.byteLength(ENTRY, "utf8")} words=${wordCount(ENTRY)}`);
