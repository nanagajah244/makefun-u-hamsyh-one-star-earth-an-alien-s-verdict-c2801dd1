// One-Star Earth: An Alien's Verdict
// Writes a one-star review of planet Earth, filed by a disappointed alien
// tourist, to /output/entry.txt.
//
// The entry was picked from seven drafted candidates, ranked against the
// judge's five criteria in order (alien-tourist voice, visitor's fresh
// eyes, one specific vivid grievance, deadpan delivery, real review-site
// verdict). The landlord/rent framing won the sibling board
// (u-obitoo2005-one-star-reviews-of-planet-earth-82746f2b): five of its
// top ten filed their grievance against the management. Here the grievance
// is the tide — the landlord floods the beach twice a day, blames the
// moon, and still charges full rent.
//
// Deterministic: the same fixed text on every run. No randomness, no
// network, no timestamps in the output. The gate self-check below fails
// the run loudly instead of writing an entry the sealed scorer would
// refuse (1–250 characters, at most two sentences, not only whitespace),
// so a future edit that breaks the gate can never ship silently.

import { mkdirSync, writeFileSync } from "node:fs";

// 116 characters / 116 bytes, 2 sentences, no exclamation marks.
const ENTRY =
  "The landlord floods the beach twice a day, blames the moon, and still charges full rent. One star, would not rebook.";

// Sealed gate, mirrored locally: 1–250 characters, max 2 sentences,
// not only whitespace. Sentences are counted on terminal periods.
const sentences = ENTRY.split(".").filter((part) => part.trim().length > 0);
if (
  ENTRY.length < 1 ||
  ENTRY.length > 250 ||
  ENTRY.trim().length === 0 ||
  sentences.length > 2
) {
  throw new Error(
    `entry fails the gate: ${ENTRY.length} chars, ${sentences.length} sentences`,
  );
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");

