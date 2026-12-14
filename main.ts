import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

// One tiny invented holiday: a memorable name, then a celebration
// anyone can actually do today in a few seconds.
const entry =
  "Pocket Applause Day: give one sincere clap to someone nailing an ordinary thing, then pocket the good mood for later.";

function validate(text: string): void {
  if (!text.trim()) throw new Error("entry must not be blank");
  if (text.includes("\n")) throw new Error("entry must be one line");
  if ([...text].length > 140) throw new Error("entry exceeds 140 characters");
  const [name, celebration] = text.split(":").map((part) => part.trim());
  if (!name?.endsWith("Day")) throw new Error("holiday name must end in Day");
  if (!celebration || celebration.split(/\s+/).length < 6) {
    throw new Error("celebration must say what to do today");
  }
}

validate(entry);

const out = "/output/entry.txt";
mkdirSync(dirname(out), { recursive: true });
writeFileSync(out, entry + "\n", "utf8");
console.log(entry);
console.log(`characters: ${[...entry].length}/140`);
