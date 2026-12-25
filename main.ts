// One-Line Cheeseburger Recipe — 160 characters.
// Writes the one-line recipe to /output/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";
const line = "Smash 80g beef thin on a ripping-hot pan, salt it, flip once, melt cheddar on top, then stack on a toasted bun with pickles, onion, ketchup and mustard.";
if (line.length > 160) throw new Error("line too long: " + line.length);
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n");
console.log(line);
