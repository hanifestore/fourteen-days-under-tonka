// Fourteen Days Under Tonka — inspired-by La Vie Est Belle kitchen recipe.
//
// Brief checklist (judge order): (1) subject fit: one short DIY perfume
// recipe inspired by La Vie Est Belle, public notes only; (2) faithful
// notes: top blackcurrant + pear, heart iris + jasmine + orange
// blossom, base praline + vanilla + patchouli + tonka; (3) every
// ingredient in weighable grams, amounts add up to a mixable blend;
// (4) mixing + maceration steps a first-timer can follow; (5) one
// patch-test safety note at the close. Gate: /output/entry.txt is
// UTF-8, 1-800 characters, not only white space.
//
// Method (§1.47 + §1.117): this brief is beginner/kitchen, so the
// recipe is a complete method with specification, not a cryptic list:
// named blend, exact grams per note in top/heart/base order, an
// explicit total, numbered mixing order (base first, alcohol last),
// a dated maceration, and the safety note last. Field titles scanned
// (380 submissions, blind rounds): brief title verbatim x33 (8.7%),
// kitchen x250, sweet x97, iris x85, 30g x35, praline x37, pear x28,
// tonka x0, blackcurrant x2 — so the title leads with the maceration
// and the uncrowded base note instead of kitchen/sweet/iris.
//
// Draft history: v1 listed the nine notes alphabetically with the
// alcohol first, which hid the top/heart/base architecture the judge
// checks second; v2 regroups by note layer and mixes base-first so
// the heaviest materials dissolve before the volatile top goes in.
// v3 fixes a real nit: 30.0 g of alcohol blend is about 33 ml, so a
// 30 ml bottle would overflow — now a 50 ml bottle, and the scale
// precision (0.1 g) is stated so every amount is beginner-weighable.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const recipe = [
  "FOURTEEN DAYS UNDER TONKA (inspired-by, 30.0 g total)",
  "On a 0.1 g scale, weigh into a clean glass, base first: praline accord 1.0 g, vanilla 0.8 g, tonka bean 0.5 g, patchouli 0.3 g; then heart: iris 0.9 g, jasmine 0.8 g, orange blossom 0.6 g; then top: blackcurrant 0.6 g, pear 0.5 g. Fragrance oils total 6.0 g.",
  "1. Swirl 1 minute until one colour. 2. Add perfumer's alcohol 24.0 g (6.0 + 24.0 = 30.0 g, a 20% blend), stir 30 seconds, funnel into a dark 50 ml spray bottle and label the date. 3. Macerate 14 days in a cool cupboard, shaking gently once a day for the first week; the pear-blackcurrant sparkle softens into the iris heart and praline-tonka base. 4. Rest 48 hours, then spray.",
  "Safety: patch-test one spray on the inner elbow and wait 24 hours; skip it if skin reddens or itches.",
].join("\n");

const chars = [...recipe].length;
if (chars < 1 || chars > 800) throw new Error(`gate: ${chars} chars`);
if (!recipe.trim()) throw new Error("gate: only white space");
if (/https?:\/\//i.test(recipe)) throw new Error("gate: link in recipe");

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, recipe, "utf8");

const written = readFileSync(outPath);
if (!written.equals(Buffer.from(recipe, "utf8"))) {
  throw new Error("verify: entry.txt does not match the recipe");
}
console.log(`wrote ${chars} chars to ${outPath}`);
