import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// One original one-line joke for make.fun's "Viral AI One-Line Jokes" bounty.
// The judge compares entries head-to-head, so the line needs a clean setup
// and a punchline that lands on its own.
const JOKE =
  "I asked an AI to write a joke, and it said: \"Sure — but first, prove you're not a robot, because honestly, neither of us is sure anymore.\"";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });

// Gate: the entry must be valid UTF-8 text of 1 to 280 characters, a single
// line, and not only white space (per RULES.txt). Fail loudly if not.
const text = JOKE.trim();
if (text.length < 1 || text.length > 280) {
  throw new Error(`entry must be 1-280 characters, got ${text.length}`);
}
if (text.includes("\n") || text.includes("\r")) {
  throw new Error("entry must be a single line");
}
if (!/\S/.test(text)) {
  throw new Error("entry must not be only white space");
}
writeFileSync(join(outDir, "entry.txt"), text + "\n", "utf8");
