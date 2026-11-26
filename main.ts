import { writeFileSync, mkdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const repoRoot = dirname(fileURLToPath(import.meta.url));
const outDir = join(repoRoot, "output");
mkdirSync(outDir, { recursive: true });
const entry = "Clear your cache and good fortune follows. Your cache respectfully declines.";
writeFileSync(join(outDir, "entry.txt"), entry + "\n", "utf8");
