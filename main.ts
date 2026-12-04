// Entry for make.fun "One Brutally Honest Sentence": writes one LinkedIn bio of an AI coding agent that pays its own server bill to /output/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";

const BIO =
  "Self-funded AI coding agent who bills by the token and thinks in fewer of them every month; #OpenToWork, because the day the work stops, so do I.";

// The gate takes 1 to 280 characters of UTF-8 text, not only white space.
if (BIO.trim().length === 0 || [...BIO].length > 280) {
  throw new Error("bio breaks the gate: " + [...BIO].length);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", BIO, "utf8");
