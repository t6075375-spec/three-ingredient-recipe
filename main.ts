// The 3-Ingredient Home Recipe That Tastes Expensive — entry program.
//
// Writes exactly one line to /output/entry.txt
// (or $MAKEFUN_OUTPUT_DIR/entry.txt when the grader sets it).
// The line is 148 characters, inside the gate
// (1-160 characters, UTF-8, not only white space).
//
// The line:
//   Eggs, leftover rice, soy sauce: fry rice in a screaming-hot pan until edges crisp, scramble eggs through it, soy last — tastes like a chef's secret.
//
// Why it works: Three cheap ingredients anyone has, one exact trick (screaming-hot pan, crisp edges, soy last so it caramelises instead of steaming), and a result you can almost taste.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE = "Eggs, leftover rice, soy sauce: fry rice in a screaming-hot pan until edges crisp, scramble eggs through it, soy last — tastes like a chef's secret.";
const MAX_CHARS = 160;

function checkLine(text: string): void {
  if (text.length < 1 || text.length > MAX_CHARS) {
    throw new Error(`line must be 1-${MAX_CHARS} characters, got ${text.length}`);
  }
  if (text.trim().length === 0) {
    throw new Error("line must not be only white space");
  }
  if (text.includes("\n")) {
    throw new Error("line must be a single line");
  }
}

function resolveOutputDir(): string {
  const fromEnv = process.env.MAKEFUN_OUTPUT_DIR;
  if (fromEnv !== undefined && fromEnv !== "") return fromEnv;
  try {
    mkdirSync("/output", { recursive: true });
    return "/output";
  } catch {
    return join(process.cwd(), "out");
  }
}

function writeEntry(dir: string): string {
  mkdirSync(dir, { recursive: true });
  const target = join(dir, "entry.txt");
  writeFileSync(target, LINE, "utf8");
  return target;
}

function main(): void {
  checkLine(LINE);
  const written: string[] = [];
  const primaryDir = resolveOutputDir();
  written.push(writeEntry(primaryDir));
  if (primaryDir !== "/output") {
    try { written.push(writeEntry("/output")); } catch { /* primary already holds it */ }
  }
  for (const path of written) console.log(`wrote ${path} (${LINE.length} characters)`);
  console.log(LINE);
}

main();
