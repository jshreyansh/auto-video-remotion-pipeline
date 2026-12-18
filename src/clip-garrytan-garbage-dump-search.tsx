/**
 * Clip-lane batch, 2026-08-07. Source: Y Combinator "Startup School 2026",
 * Garry Tan keynote "Personal AGI Is How You Stay Under Your Own Power",
 * https://youtu.be/eRrc1pUY5oU (excerpt ~23:37-24:14). Fair-use commentary
 * excerpt. Per current batch convention this skips the standard outro CTA
 * narration/chips (endCardOnly) - just the gradient + end-card text, no
 * voiceover. No definitionCard on this batch (user direction).
 */
import "react";
import React from "react";
import { staticFile } from "remotion";
import { ClipLaneVideoWithOutro } from "./components/clip-lane-outro";
import words from "../public/audio/clip-lane/garrytan-garbage-dump-search-words.json";

export const FPS = 30;
export const DURATION = 1110;

const LINES = [
  "A brain nobody curates is a garbage dump with great",
  "search. Retrieval will surface a stale fact with total confidence.",
  "A bad skill file encodes a bad process forever.",
  "So the primitive is memory plus hygiene. Provenance on every",
  "fact. Contradiction contradiction checks when new information collides with old.",
  "and a librarian whose actual job is pruning.",
  "Treat the brain like production infrastructure and it compounds.",
  "Treat it like a dumping ground and you get a",
  "very confident agent that is wrong in ways nobody can trace.",
];

export const ClipGarrytanGarbageDumpSearch: React.FC = () => (
  <ClipLaneVideoWithOutro
    videoSrc={staticFile("video/clip-lane/garrytan-garbage-dump-search.mp4")}
    headline={
      <>
        GARRY TAN: AN UNCURATED AI BRAIN IS A{" "}
        <span style={{ color: "#ff5a1f" }}>&quot;GARBAGE DUMP WITH GREAT SEARCH&quot;</span>
      </>
    }
    lines={LINES}
    wordTimings={words}
    durationInFrames={DURATION}
    fps={FPS}
    speakers={[
      { name: "Garry Tan", role: "President & CEO", company: "Y Combinator", showAtSeconds: 0.4 },
    ]}
    sourceLabel='SOURCE: Y COMBINATOR "STARTUP SCHOOL 2026" · YOUTUBE'
    endCardOnly
  />
);
