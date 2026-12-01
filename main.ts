import { mkdirSync, writeFileSync } from "node:fs";

const SETUP = "The AI apologized for its mistake,";
const PUNCHLINE = " then repeated it in bullet points with more confidence than I'll ever have.";

const MAX_CHARS = 160;

const ROAST = SETUP + PUNCHLINE;

function checkLine(line: string): void {
  const lines = line.split("\n");
  if (lines.length !== 1) {
    throw new Error("entry must be exactly one line");
  }
  if (line.length < 1 || line.length > MAX_CHARS) {
    throw new Error(`entry must be 1 to ${MAX_CHARS} characters`);
  }
  if (line.trim().length === 0) {
    throw new Error("entry must not be only whitespace");
  }
}

checkLine(ROAST);
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ROAST, "utf8");
console.log(`roast written: ${ROAST.length} characters`);
