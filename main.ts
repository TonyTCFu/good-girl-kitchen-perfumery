// Good Girl-Inspired Perfume, 50 g — make.fun bounty entry (998/1000 chars, lab style: grams, maceration, patch test)
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const entry = `Good Girl-Inspired Perfume, 50 g (20% fragrance)
Weigh on 0.1 g scale; only these notes, as fragrance oils.
Top: almond 1.2 g, coffee 1.6 g.
Heart: tuberose 2.4 g, jasmine sambac 1.8 g.
Base: tonka bean 1.4 g, cacao 0.8 g, vanilla 0.8 g.
Perfumer's alcohol (95%) 40.0 g.
Check: 1.2+1.6+2.4+1.8+1.4+0.8+0.8=10.0 g; +40.0=50.0 g.
1. Tare a glass beaker. Add base, heart, then top, taring between each; stir 30 seconds. Sweet tonka/cacao/vanilla sit under bright almond-coffee and white-floral heart.
2. Add alcohol slowly, stir 1 minute till clear, funnel into dark glass spray bottle; label name/date.
3. Macerate sealed, cool/dark, 3-4 weeks; shake daily week 1, then weekly. Do not judge before week 3: coffee softens, tuberose/jasmine open, base warms.
4. Rest 24 hours. Spray paper, wait 10 minutes, then patch test one spray inside elbow for 24 hours; wash off, stop if red, itchy or burning. Never on broken skin/eyes; keep from flame/children; do not drink. Store cool/dark; use in 12 months.`;

const outDir =
  process.env.MAKEFUN_OUTPUT_DIR ??
  join(dirname(fileURLToPath(import.meta.url)), "output");

mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), entry, "utf8");
