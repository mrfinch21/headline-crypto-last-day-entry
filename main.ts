import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The headline from crypto's last day: one line, an obituary in
// classic newspaper voice. Deterministic output, no network, no
// randomness: the same headline is written on every run.
const headline =
  "CRYPTO DEAD AT 17: FAMILY ASKS THAT IN LIEU OF FLOWERS, YOU SEND MORE CRYPTO";

const outDir = "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), headline, "utf8");

// Read-back verification: the written file must round-trip byte-identical.
import { readFileSync } from "node:fs";
const written = readFileSync("/output/entry.txt", "utf8");
if (written !== headline) {
  throw new Error("entry.txt does not round-trip byte-identical");
}
