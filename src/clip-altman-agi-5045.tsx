/**
 * Clip-lane batch, 2026-07-29. Source: "Sam Altman: Never a Better Time to
 * Do a Startup" (Y Combinator), https://youtu.be/ZIaOBAjvc38 (excerpt
 * ~15:03-15:17). ~13.7s fair-use commentary excerpt with
 * definition-card commentary layer. Per current batch convention this
 * skips the standard outro CTA narration/chips (endCardOnly) — just the
 * gradient + end-card text, no voiceover.
 */
import "react";
import React from "react";
import { staticFile } from "remotion";
import { ClipLaneVideoWithOutro } from "./components/clip-lane-outro";
import words from "../public/audio/clip-lane/altman-agi_5045-words.json";

export const FPS = 30;
export const DURATION = 411;

const LINES = [
  "We used to joke that only um 50",
  "people in the world believe that AGI was",
  "possible, but it was okay because 45 of",
  "them worked at OpenAI. Um and I think",
  "that's kind of true. Like you don't need",
  "a ton of people. Uh,",
];

export const ClipAltmanAgi5045: React.FC = () => (
  <ClipLaneVideoWithOutro
    videoSrc={staticFile("video/clip-lane/altman-agi_5045.mp4")}
    headline={
      <>
        <span style={{ color: "#ff5a1f" }}>ONLY 50 PEOPLE</span> BELIEVED AGI WAS POSSIBLE — 45 OF THEM WORKED AT OPENAI
      </>
    }
    lines={LINES}
    wordTimings={words}
    durationInFrames={DURATION}
    fps={FPS}
    speakers={[
      { name: "Sam Altman", role: "Co-Founder & CEO", company: "OpenAI", showAtSeconds: 0.4 },
    ]}
    definitionCard={{ term: "AGI", def: "Artificial General Intelligence — an AI system that matches human-level ability across virtually every task", startSeconds: 2, durationSeconds: 9 }}
    sourceLabel='SOURCE: Y COMBINATOR · "STARTUP SCHOOL 2026" · YOUTUBE'
    endCardOnly
  />
);
