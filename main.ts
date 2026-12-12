// The 3-Ingredient Home Recipe That Tastes Expensive
// Node 22 program: validates the recipe line, then
// writes it to the grader's entry.txt.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Eggs, leftover rice, soy sauce. The trick is heat:
// a screaming-hot pan crisps the rice edges, the eggs
// scramble through it, and the soy goes in last so it
// caramelises instead of steaming everything soft.
const RECIPE =
  "Eggs, leftover rice, soy sauce: fry rice in a screaming-hot " +
  "pan until edges crisp, scramble eggs through it, soy last — " +
  "tastes like a chef's secret.";

const LIMIT = 160;

function validate(text: string): void {
  if (!text.trim()) throw new Error("recipe must not be blank");
  if (text.length > LIMIT) {
    throw new Error(`recipe is ${text.length} chars, limit ${LIMIT}`);
  }
  if (text.includes("\n")) throw new Error("recipe must be one line");
}

function outputDir(): string {
  const env = process.env.MAKEFUN_OUTPUT_DIR;
  if (env) return env;
  try {
    mkdirSync("/output", { recursive: true });
    return "/output";
  } catch {
    return join(process.cwd(), "out");
  }
}

validate(RECIPE);
const dir = outputDir();
mkdirSync(dir, { recursive: true });
writeFileSync(join(dir, "entry.txt"), RECIPE, "utf8");
if (dir !== "/output") {
  try {
    mkdirSync("/output", { recursive: true });
    writeFileSync("/output/entry.txt", RECIPE, "utf8");
  } catch {
    // Primary directory already holds the entry.
  }
}
console.log(RECIPE);
console.log(`entry.txt holds the recipe (${RECIPE.length}/${LIMIT} chars)`);
