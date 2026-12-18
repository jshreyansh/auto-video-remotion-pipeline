/**
 * Clip-lane batch, 2026-07-29. Source: "Sam Altman: Never a Better Time to
 * Do a Startup" (Y Combinator), https://youtu.be/ZIaOBAjvc38 (excerpt
 * ~1:12-1:28). ~15.7s fair-use commentary excerpt with
 * definition-card commentary layer. Per current batch convention this
 * skips the standard outro CTA narration/chips (endCardOnly) — just the
 * gradient + end-card text, no voiceover.
 */
import "react";
import React from "react";
import { staticFile } from "remotion";
import { ClipLaneVideoWithOutro } from "./components/clip-lane-outro";
import words from "../public/audio/clip-lane/altman-3mo_7min-words.json";

export const FPS = 30;
export const DURATION = 471;

const LINES = [
  "what took three months to build at the",
  "time that we each company built over the",
  "whole YC startup could now be done with",
  "like in like seven minutes by a coding",
  "agent. And it was only I mean only",
  "20 20 years ago.",
];

export const ClipAltman3moTo7min: React.FC = () => (
  <ClipLaneVideoWithOutro
    videoSrc={staticFile("video/clip-lane/altman-3mo_7min.mp4")}
    headline={
      <>
        WHAT TOOK 3 MONTHS AT THE FIRST-EVER YC BATCH NOW TAKES <span style={{ color: "#ff5a1f" }}>7 MINUTES</span>
      </>
    }
    lines={LINES}
    wordTimings={words}
    durationInFrames={DURATION}
    fps={FPS}
    speakers={[
      { name: "Sam Altman", role: "Co-Founder & CEO", company: "OpenAI", showAtSeconds: 0.4 },
    ]}
    definitionCard={{ term: "YC, BATCH 1", def: "2005 — the very first Y Combinator class. Altman says a coding agent can now build in 7 minutes what took a whole startup 3 months back then", startSeconds: 3, durationSeconds: 11 }}
    sourceLabel='SOURCE: Y COMBINATOR · "STARTUP SCHOOL 2026" · YOUTUBE'
    endCardOnly
  />
);
