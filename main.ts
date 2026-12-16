import { mkdirSync, writeFileSync } from 'node:fs';
import { dirname } from 'node:path';

const entry = `Iced Matcha Latte (1 glass, all grams)
4 g ceremonial matcha, sifted
50 g water at 75°C
10 g sugar
120 g cold milk
80 g ice
1. Whisk matcha, sugar and hot water in a zigzag 'M' for 20 seconds until frothy, no clumps.
2. Fill a glass with ice, pour in the milk.
3. Float the whisked matcha slowly over the ice so it layers on top.
Tip: never use boiling water — above 80°C it scorches matcha bitter; 75°C keeps it sweet.`;

const characterCount = Array.from(entry).length;
if (entry.trim().length === 0 || characterCount > 500) {
  throw new Error('Recipe must be nonempty and at most 500 characters.');
}
if (entry.includes('\r') || entry.endsWith('\n') || entry.split('\n').length !== 10) {
  throw new Error('Recipe must contain exactly 10 LF-separated lines without a trailing newline.');
}

const outputPath = process.env.OUTPUT_PATH || '/output/entry.txt';
mkdirSync('/output', { recursive: true });
mkdirSync(dirname(outputPath), { recursive: true });
writeFileSync(outputPath, entry, 'utf8');
