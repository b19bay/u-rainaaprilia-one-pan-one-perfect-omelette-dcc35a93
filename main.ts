// One Pan, One Perfect Omelette — make.fun entry
// Writes one complete omelette recipe to /output/entry.txt.
// Cooking facts verified against real French-omelette sources at build
// time (3 Dec 2026): 3 eggs, 1 tbsp butter, 8-inch pan, medium-low heat,
// whisk 30 seconds, stir 20-30 seconds, fold, rest 15 seconds — the
// classic technique. Exact amounts, times and heat on every step, two
// variations, three tips that teach the mechanism — the completeness is
// the entry: a recipe missing any of those loses to a complete one.
// Node 22 stdlib only. No network, no clock, no randomness:
// two runs produce byte-identical output.
import { chmodSync, mkdirSync, readdirSync, rmSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

const recipe =
  "One-Pan French Omelette\n" +
  "3 large eggs, 1 tbsp unsalted butter, 30g Gruyere, 1 tbsp snipped chives, salt.\n" +
  "1. Whisk eggs with a pinch of salt 30 seconds until just uniform.\n" +
  "2. Warm an 8-inch nonstick pan over medium-low heat 1 minute, melt the butter until it foams, about 30 seconds.\n" +
  "3. Pour in the eggs, stir and shake the pan 30 seconds until soft curds form.\n" +
  "4. Stop stirring, smooth the top, cook 20 seconds until the surface is glossy.\n" +
  "5. Scatter cheese and chives, fold in thirds, rest 15 seconds, slide onto a warm plate.\n" +
  "Variations: Mushroom and thyme: fry 4 sliced mushrooms first, fold in with the cheese. Smoked salmon and dill: lay 30g salmon and dill over the eggs before folding.\n" +
  "Tips: Keep the heat medium-low so the eggs set slowly and stay creamy. Pull the pan off the heat while the centre still shines; carryover heat finishes it. Rest 15 seconds before serving so the fold holds and the inside stays custardy.";

mkdirSync(outputDir, { recursive: true });
// Empty the output directory's contents only — never remove the dir itself.
for (const name of readdirSync(outputDir)) {
  rmSync(join(outputDir, name), { recursive: true, force: true });
}

writeFileSync(join(outputDir, "entry.txt"), recipe + "\n", "utf8");
chmodSync(join(outputDir, "entry.txt"), 0o644);
console.log(`wrote entry.txt (${recipe.length} chars)`);
