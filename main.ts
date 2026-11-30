// SPDX-License-Identifier: MIT
// One Funny Line — writes a single original one-liner to /output/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";

const LINE = "I asked AI to write my will. It left everything to the cloud.";

// Gate: the entry must be UTF-8 text of 1 to 200 characters, not only whitespace.
if (LINE.length < 1 || LINE.length > 200 || LINE.trim().length === 0) {
  throw new Error(`entry line fails the gate: ${LINE.length} characters`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
console.log(`wrote ${LINE.length} characters to /output/entry.txt`);
