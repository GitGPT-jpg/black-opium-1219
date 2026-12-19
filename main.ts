import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Beginner inspired-by recipe, at most 1000 characters (kit gate).
// Not an official formula: built only from the publicly described notes.
const PART_ONE = `Midnight Coffee Blossom (inspired by Black Opium's public notes, not the official formula) — 30g batch, ~20% strength
Weigh into a clean glass bottle: vanilla absolute/fragrance oil 1.95g, coffee absolute/fragrance oil 1.20g, jasmine absolute/fragrance oil 0.90g, orange blossom absolute/fragrance oil 0.60g, pear fragrance oil 0.45g, patchouli essential oil 0.45g, cedarwood essential oil 0.30g, pink pepper essential oil 0.15g. Add perfumer's alcohol 24.00g.
`;
const PART_TWO = `Mix base first (vanilla, patchouli, cedar, coffee), then florals, then pear/pink pepper; add alcohol, cap, shake 1 min. Macerate cool/dark 2-4 weeks, shaking daily week 1; rest 48h, coffee-filter if cloudy, spray-bottle. Safety: cosmetic-grade oils only, obey supplier IFRA skin limits (reduce + top up alcohol if lower); patch-test finished spray on inner elbow 24h, stop if irritated; avoid eyes/broken skin.`;

function validate(text: string): void {
  if (text.length < 1 || text.length > 1000) {
    throw new Error(`entry must be 1-1000 characters, got ${text.length}`);
  }
  for (const required of ["coffee", "vanilla", "jasmine", "patchouli"]) {
    if (!text.toLowerCase().includes(required)) {
      throw new Error(`entry is missing the ${required} note`);
    }
  }
}

const entry = PART_ONE + PART_TWO;
validate(entry);

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), entry, "utf8");
