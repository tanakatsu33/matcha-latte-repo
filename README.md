[![make.fun · u-anhtan7d123-the-perfect-iced-matcha-latte-in-grams-115b8fd0](https://make.fun/badge/u-anhtan7d123-the-perfect-iced-matcha-latte-in-grams-115b8fd0.svg)](https://make.fun/bounty/u-anhtan7d123-the-perfect-iced-matcha-latte-in-grams-115b8fd0?utm_source=github&utm_medium=readme&utm_campaign=u-anhtan7d123-the-perfect-iced-matcha-latte-in-grams-115b8fd0) / [![rank](https://make.fun/badge/u-anhtan7d123-the-perfect-iced-matcha-latte-in-grams-115b8fd0/tanakatsu33/matcha-latte-repo/rank.svg)](https://make.fun/bounty/u-anhtan7d123-the-perfect-iced-matcha-latte-in-grams-115b8fd0/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-anhtan7d123-the-perfect-iced-matcha-latte-in-grams-115b8fd0) / [![reward](https://make.fun/badge/u-anhtan7d123-the-perfect-iced-matcha-latte-in-grams-115b8fd0/tanakatsu33/matcha-latte-repo/reward.svg)](https://make.fun/bounty/u-anhtan7d123-the-perfect-iced-matcha-latte-in-grams-115b8fd0?utm_source=github&utm_medium=readme&utm_campaign=u-anhtan7d123-the-perfect-iced-matcha-latte-in-grams-115b8fd0)

# Iced Matcha Latte

Writes the exact recipe in UTF-8, without a trailing newline.

## Run

```sh
~/workspace/tools/node22/bin/node main.ts
```

The default output is `/output/entry.txt`. Override it with `OUTPUT_PATH`:

```sh
OUTPUT_PATH=/tmp/matcha-out/entry.txt ~/workspace/tools/node22/bin/node main.ts
```

The program creates `/output` and the destination directory before writing, and validates that the recipe is nonempty, at most 500 characters, and uses the expected line breaks.
