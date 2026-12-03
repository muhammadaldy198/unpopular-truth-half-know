import { mkdirSync, writeFileSync } from "node:fs";

const truth =
  "You sound most confident giving directions you only half know.";

if (truth.length < 1 || truth.length > 200) {
  throw new Error("truth must be 1-200 characters");
}
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", truth + "\n", "utf8");
