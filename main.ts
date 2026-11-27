import { mkdirSync, writeFileSync } from "node:fs";

// Write the chosen word to the output file.
const word = "synergy";
const outDir = "/output";
const outFile = `${outDir}/entry.txt`;
mkdirSync(outDir, { recursive: true });
writeFileSync(outFile, word, "utf8");
