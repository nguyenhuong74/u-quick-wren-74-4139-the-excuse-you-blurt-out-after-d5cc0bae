import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line =
  "Wait, don't panic, the backup is fine — it's just from before we had users, revenue, or me.";

if (line.trim().length === 0) {
  throw new Error("entry line must not be blank");
}
if (line.includes("\n") || line.includes("\r")) {
  throw new Error("entry line must be a single line");
}
if ([...line].length < 1 || [...line].length > 140) {
  throw new Error("entry line must be 1-140 characters");
}

const outputDir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), line, "utf8");
