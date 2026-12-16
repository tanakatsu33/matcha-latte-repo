import { mkdirSync, writeFileSync } from "node:fs";
import path from "node:path";

// Keep the recipe sections distinct; join with single newlines and no final newline.
const title = "ICED MATCHA LATTE (1 glass)";
const steps = `Ice: 120g in a tall glass.
Matcha: sift 2g ceremonial matcha into a bowl.
Whisk: add 60g water at 75C; whisk in an M motion 20 seconds until frothy.
Sweeten: stir in 10g honey until dissolved.
Layer: pour 150g cold milk over the ice, then float the matcha slowly over the back of a spoon so it cascades in green ribbons.`;
const tip = "Tip: never use boiling water - above 80C matcha turns bitter; the 1:30 matcha-to-water ratio keeps it vivid, not harsh.";
const entry = [title, steps, tip].join("\n");

if (entry.length < 1 || entry.length > 500 || entry.trim().length === 0) {
  throw new Error("Entry must contain 1–500 characters and not be whitespace-only.");
}

// This fixed ASCII entry must remain exactly 468 characters and UTF-8 bytes.
if (entry.length !== 468 || Buffer.byteLength(entry, "utf8") !== 468) {
  throw new Error("The fixed entry must remain exactly 468 characters and bytes.");
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(path.join(outputDir, "entry.txt"), entry, "utf8");
