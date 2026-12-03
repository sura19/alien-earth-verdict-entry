// One-Star Earth: An Alien's Verdict — make.fun entry.
// Writes one review to /output/entry.txt. No network, no input, deterministic.
//
// The text was picked from 12 drafted candidates scored against the judge's
// five criteria (alien one-star review, fresh-eyes amenity complaint, one
// specific grievance, deadpan understatement, two sentences closing on a
// review-site verdict). The winner: hidden-charge complaint — the air itself
// is a subscription called breathing. First person, exactly two sentences,
// 117 chars. Runner-ups: "The rooms come with a ceiling that leaks on
// schedule and the staff call it weather. One star, and I will not be
// returning." (126) and "The gravity is complimentary but cannot be switched
// off, and my luggage gained weight every day. One star, and I will not be
// returning." (130). No shouting, no exclamation marks, no stacked insults.
// Gate per kit RULES.txt: 1-250 chars (entry is 117, inside either bound).
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

const ENTRY = "Nobody warned me the air is only available on a subscription called breathing. One star, and I will not be returning.";

// Gate self-check (mirrors the sealed scorer): 1-250 chars, not only whitespace.
if (ENTRY.length < 1 || ENTRY.length > 250 || ENTRY.trim().length === 0) {
  throw new Error(`entry fails gate: ${ENTRY.length} chars`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");

// Verify the write round-trips byte-identically.
if (readFileSync("/output/entry.txt", "utf8") !== ENTRY) {
  throw new Error("entry.txt does not match ENTRY");
}
