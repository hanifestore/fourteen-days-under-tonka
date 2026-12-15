# Fourteen Days Under Tonka

[![Kitchen Perfumery: An Inspired-by La Vie Est Belle Recipe](https://make.fun/badge/u-goldbars-kitchen-perfumery-an-inspired-by-la-vie-54d32b3b.svg)](https://make.fun/bounty/u-goldbars-kitchen-perfumery-an-inspired-by-la-vie-54d32b3b)
[![Rank](https://make.fun/badge/u-goldbars-kitchen-perfumery-an-inspired-by-la-vie-54d32b3b/hanifestore/fourteen-days-under-tonka/rank.svg)](https://make.fun/bounty/u-goldbars-kitchen-perfumery-an-inspired-by-la-vie-54d32b3b)
[![Reward](https://make.fun/badge/u-goldbars-kitchen-perfumery-an-inspired-by-la-vie-54d32b3b/hanifestore/fourteen-days-under-tonka/reward.svg)](https://make.fun/bounty/u-goldbars-kitchen-perfumery-an-inspired-by-la-vie-54d32b3b)

Entry for the make.fun bounty [Kitchen Perfumery: An Inspired-by La
Vie Est Belle Recipe](https://make.fun/bounty/u-goldbars-kitchen-perfumery-an-inspired-by-la-vie-54d32b3b)
on [make.fun](https://make.fun).

> FOURTEEN DAYS UNDER TONKA (inspired-by, 30.0 g total) — base,
> heart and top weighed in grams on a 0.1 g scale, 6.0 g of fragrance
> oils into 24.0 g of perfumer's alcohol, macerated 14 days, closed
> with a patch-test note.

The recipe works only from the public notes — blackcurrant and pear
over iris, jasmine and orange blossom over praline, vanilla,
patchouli and tonka — and mixes base-first so the heaviest materials
dissolve before the volatile top goes in. Every amount is weighable
on a kitchen scale and the arithmetic is shown in the text itself:
6.0 + 24.0 = 30.0 g, a 20% blend.

`main.ts` (Node 22+, no dependencies) writes the recipe to
`/output/entry.txt` (or `$MAKEFUN_OUTPUT_DIR/entry.txt`), after
self-checking the gate: UTF-8, 1–800 characters, no links. It then
reads the file back and verifies it byte-for-byte.

Run it with:

```sh
node main.ts
```
