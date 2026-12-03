// One-Star Earth: An Alien's Verdict — make.fun entry.
//
// The entry is one short text: a one-star review of planet Earth as filed
// by a disappointed alien tourist, no more than two sentences. This program
// writes that text to /output/entry.txt, where the sealed scorer reads it
// (1 to 250 characters, UTF-8, not only whitespace).
import { mkdirSync, writeFileSync } from "node:fs";

const REVIEW =
  "The gravity is cranked far too high, the complimentary air arrives unfiltered, and the only ground transport runs on liquefied dinosaurs. I booked a weekend and they kept my body — one star, would not visit again.";

// The gate: 1 to 250 characters, UTF-8, not only whitespace, and no more
// than two sentences. Fail loudly here rather than shipping an entry the
// sealed scorer would score 0.
const chars = [...REVIEW].length;
const sentences = (REVIEW.match(/[.!?](\s|$)/g) || []).length;
if (chars < 1 || chars > 250 || REVIEW.trim().length === 0) {
  throw new Error(`review must be 1-250 characters, got ${chars}`);
}
if (sentences < 1 || sentences > 2) {
  throw new Error(`review must be 1-2 sentences, got ${sentences}`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", REVIEW, "utf8");
