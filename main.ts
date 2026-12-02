// Adulthood, Reviewed in One Sentence — make.fun program/v1 entry.
// Writes exactly one sentence, the entry, to /output/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY =
  "One star: the free trial was childhood, the paid version is bills, and there is no cancel button.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY + "\n", "utf8");
