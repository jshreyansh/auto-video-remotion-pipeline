/**
 * Clip-lane batch, 2026-08-07. Source: Y Combinator "Startup School 2026",
 * Garry Tan keynote "Personal AGI Is How You Stay Under Your Own Power",
 * https://youtu.be/eRrc1pUY5oU (excerpt ~12:50-13:44). Fair-use commentary
 * excerpt. Per current batch convention this skips the standard outro CTA
 * narration/chips (endCardOnly) - just the gradient + end-card text, no
 * voiceover. No definitionCard on this batch (user direction).
 */
import "react";
import React from "react";
import { staticFile } from "remotion";
import { ClipLaneVideoWithOutro } from "./components/clip-lane-outro";
import words from "../public/audio/clip-lane/garrytan-harry-potter-memory-words.json";

export const FPS = 30;
export const DURATION = 1634;

const LINES = [
  "You and I as human beings hold about seven things",
  "in our head at once. Seven plus or minus two.",
  "It's the most famous paper in cognitive psychology.",
  "It's why local phone numbers are seven digits and why",
  "you forget the eighth item on a grocery list.",
  "That is the entire working memory of a human being.",
  "and every institution humanity has ever built, every checklist, every",
  "org chart, every filing cabinet, every standup meeting is a",
  "prosthetic for that limit. An AI agent though holds a",
  "million tokens. That's about a thousand pages. Three Harry Potter",
  "books sitting open on its head all at once.",
  "And it can find a needle in any of them.",
  "and synthesized across all three in seconds.",
];

export const ClipGarrytanHarryPotterMemory: React.FC = () => (
  <ClipLaneVideoWithOutro
    videoSrc={staticFile("video/clip-lane/garrytan-harry-potter-memory.mp4")}
    headline={
      <>
        GARRY TAN: YOUR BRAIN HOLDS 7 THINGS. AI HOLDS{" "}
        <span style={{ color: "#ff5a1f" }}>3 HARRY POTTER BOOKS</span>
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
