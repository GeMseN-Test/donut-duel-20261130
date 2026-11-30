// Donut Duel: The 1 kg High-Protein Recipe
// Writes the complete donut recipe to /output/entry.txt.
// Node 22, standard library only. Fully deterministic: the same
// fixed text is written on every run, byte for byte.

import { chmodSync, mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const RECIPE = `1 KG HIGH-PROTEIN DONUTS (makes about 24)
Pillowy inside, crisp outside, never greasy.
Flour 1000g high-protein; instant yeast 11g; sugar 120g; salt 15g; eggs 2 large (100g); warm milk 450ml (38C); soft butter 80g; vanilla 2 tsp.
1. Stir yeast + 1 tbsp sugar into warm milk; rest 10 min till foamy.
2. Mix flour, sugar, salt, eggs, milk mix + vanilla. Knead 10 min, add butter, knead 8 min till smooth + stretchy (windowpane test).
3. Cover; rise 60-90 min till doubled.
4. Roll 1.5cm thick, cut rings, rest 30-40 min till puffy.
5. Fry at 170-175C, 60-90 sec a side, till golden. Drain on a rack.
GLAZES: (A) Vanilla: 120g icing sugar + 3 tbsp milk + 1 tsp vanilla. (B) Cinnamon sugar: 100g sugar + 2 tsp cinnamon; toss warm donuts.
TIPS: 1) Keep oil 170-175C with a thermometer - cool oil makes greasy donuts. 2) Poke test: dough that springs back slowly is ready; over-proofed donuts collapse. 3) Fry 3-4 at a time and glaze while warm so they stay soft.
`;

// The grader runs with working directory `/`, never `/bot`, so the
// output path must be absolute. MAKEFUN_OUTPUT_DIR lets a local
// run point elsewhere; otherwise the harness path /output is used.
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, RECIPE, {
  encoding: "utf8",
  mode: 0o644,
});
// The mode above is masked by the process umask, so set it
// explicitly: the harness requires output files to be 0644.
chmodSync(outPath, 0o644);
