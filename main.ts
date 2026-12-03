import { mkdirSync, writeFileSync } from "node:fs";

// One-sentence product review of being an adult.
// Gate: 1-160 characters, at most 25 words, a single line.
const review =
  "One star: the free trial ended at eighteen, and nobody mentioned the subscription auto-renews in bills, back pain, and meetings about meetings.";

const words = review.split(/\s+/).length;
if (review.length < 1 || review.length > 160) {
  throw new Error(`entry is ${review.length} characters, outside the 1-160 gate`);
}
if (words > 25) {
  throw new Error(`entry is ${words} words, over the 25-word limit`);
}
if (review.includes("\n")) {
  throw new Error("entry must be a single line");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", review, "utf8");
