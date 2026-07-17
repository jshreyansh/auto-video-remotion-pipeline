/**
 * Shared background-music track references. Every blueprint before this
 * file existed hardcoded "audio/music/tech/investigations.mp3" as its own
 * literal string (6 separate copies) - there was no single "default" to
 * update. This is that single source of truth going forward.
 */

import { staticFile } from "remotion";

/** Default background track for new videos - a mellower, storytelling-paced
 * bed rather than the punchier tech/energetic tracks, per direct feedback
 * ("this feels right for storytelling").
 *
 * 2026-07-13: switched from Caleb Arredondo's "Feeling Blue" to the
 * copyright-free prod.puls remake supplied by the user. Arredondo's "Echo
 * Sax End" turned out to be Content-ID registered with a global-block
 * policy (blocked ~11 uploads); "Feeling Blue" is the same artist and is
 * quarantined as unverified in MUSIC_LICENSES.json until proven safe. */
export const DEFAULT_MUSIC_TRACK = staticFile("audio/music/storytelling/echo-sax-remake.mp3");
