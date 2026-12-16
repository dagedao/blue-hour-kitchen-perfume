import { copyFileSync, mkdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));

mkdirSync("/output", { recursive: true });
copyFileSync(join(here, "recipe.txt"), "/output/entry.txt");
console.log("entry.txt written: Blue Hour kitchen perfume, 6.0 g oils + 24.0 g alcohol = 30 g.");
