// One sentence explaining a modern job to grandma.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line =
  "Grandma, I'm a cloud engineer: I keep other people's photo albums in a warehouse I never visit, and get called when the roof leaks.";

const words = line.trim().split(/\s+/).length;
if (words > 25) {
  throw new Error(`line is ${words} words, over the 25-word cap`);
}
if (line.length > 200) {
  throw new Error(`line is ${line.length} characters, over the 200-character gate`);
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), line + "\n", "utf8");

console.log(`wrote entry.txt: ${words} words, ${line.length} characters`);
