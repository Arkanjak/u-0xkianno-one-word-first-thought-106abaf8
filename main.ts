import { mkdirSync, writeFileSync } from "node:fs";

const word = "syzygy";
mkdirSync("/output", { recursive: true });
const text = word.trim();
writeFileSync("/output/entry.txt", text, "utf8");
