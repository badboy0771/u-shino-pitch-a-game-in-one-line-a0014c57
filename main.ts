// Pitch a Game in One Line — "Static Bloom"
// Writes a one-line game pitch (1–140 characters) to /output/entry.txt.
//
// The pitch names the game, shows its hook in one breath, and ends on a
// concrete moment of play — a publisher should be able to picture the game
// from this line alone, with no second sentence to lean on.
//
// STATIC BLOOM: grow radio stations like crops. Plant a whisper, prune
// conspiracy weeds, harvest the song the town hums by sundown.
//
// Why this line: the premise is a farming sim where the crop is broadcast.
// Planting a whisper, weeding conspiracy theories and harvesting a town-wide
// earworm are three playable verbs in one line, each stranger than the last,
// and the payoff ("the song the town hums") is a moment you can hear.

import { mkdirSync, writeFileSync } from "node:fs";

// The entry: one line, 133 characters, plain ASCII, no trailing newline.
const PITCH =
  "STATIC BLOOM: grow radio stations like crops. Plant a whisper, prune conspiracy weeds, harvest a song the whole town hums by sundown.";

// The gate the house scorer enforces: /output/entry.txt must be UTF-8 text
// of 1 to 140 characters, not only white space. Check it here first so a
// bad line fails loudly in development instead of silently at grading.
// The judge weighs, in order: a named game + hook in one line, originality,
// clarity on first read, a concrete moment of play, and every word earning
// its place — so the checks below mirror that brief, not just the gate.
function validatePitch(pitch: string): void {
  if (pitch.length < 1 || pitch.length > 140) {
    throw new Error(
      `Pitch is ${pitch.length} characters, outside the 1–140 limit.`,
    );
  }
  if (pitch.trim() !== pitch || pitch.includes("\n")) {
    throw new Error("Pitch must be a single line with no surrounding whitespace.");
  }
  if (pitch.includes("  ")) {
    throw new Error("Pitch must not contain double spaces.");
  }
  if (!pitch.includes("STATIC BLOOM")) {
    throw new Error("Pitch must name the game.");
  }
  if (!/[.!?]$/.test(pitch)) {
    throw new Error("Pitch must end in terminal punctuation.");
  }
  // Every word earns its place: no filler adverbs, no content word used twice
  // (articles a/an/the are exempt — a line this short cannot avoid them).
  const words = pitch.toLowerCase().replace(/[^a-z ]/g, "").split(" ").filter(Boolean);
  const filler = words.filter((w) => ["very", "really", "just", "quite"].includes(w));
  if (filler.length > 0) {
    throw new Error(`Pitch contains filler words: ${filler.join(", ")}.`);
  }
  const content = words.filter((w) => !["a", "an", "the"].includes(w));
  const repeated = content.filter((w, i) => content.indexOf(w) !== i);
  if (repeated.length > 0) {
    throw new Error(`Pitch repeats words: ${[...new Set(repeated)].join(", ")}.`);
  }
}

validatePitch(PITCH);

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", PITCH, "utf8");
console.log(`Wrote ${PITCH.length}-character pitch to /output/entry.txt`);
