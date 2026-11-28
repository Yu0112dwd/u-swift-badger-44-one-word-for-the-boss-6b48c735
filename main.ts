// One Word for the Boss — make.fun Mini entry
// Writes exactly one word describing the boss to /output/entry.txt.
//
// The word: "Lunchjacker"
// The boss who steals your time — your lunch break, your evening,
// your weekend — and calls it "quick alignment". You ask for five
// minutes; he takes the whole hour and your sandwich.
// It is funny on its own, it rings true in any office, kitchen or
// warehouse, and it is not the first word anyone reaches for.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const OUTPUT_PATH = "/output/entry.txt";
const WORD = "Lunchjacker";

mkdirSync(dirname(OUTPUT_PATH), { recursive: true });
writeFileSync(OUTPUT_PATH, WORD, "utf8");
console.log(`Wrote "${WORD}" to ${OUTPUT_PATH}`);
