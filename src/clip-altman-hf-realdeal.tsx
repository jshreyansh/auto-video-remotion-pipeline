/**
 * Clip-lane batch, 2026-07-29. Source: "Sam Altman: Never a Better Time to
 * Do a Startup" (Y Combinator), https://youtu.be/ZIaOBAjvc38 (excerpt
 * ~24:33-24:50). ~17.2s fair-use commentary excerpt with
 * definition-card commentary layer. Per current batch convention this
 * skips the standard outro CTA narration/chips (endCardOnly) — just the
 * gradient + end-card text, no voiceover.
 */
import "react";
import React from "react";
import { staticFile } from "remotion";
import { ClipLaneVideoWithOutro } from "./components/clip-lane-outro";
import words from "../public/audio/clip-lane/altman-hf_realdeal-words.json";

export const FPS = 30;
export const DURATION = 515;

const LINES = [
  "This this is the real deal. Um and",
  "I think anybody who's not taking it seriously",
  "and at least a little bit scared or",
  "humbled were a lot of those things. But",
  "at least a little bit is is not",
  "taking us seriously enough. Um",
];

export const ClipAltmanHfRealdeal: React.FC = () => (
  <ClipLaneVideoWithOutro
    videoSrc={staticFile("video/clip-lane/altman-hf_realdeal.mp4")}
    headline={
      <>
        SAM ALTMAN ON THE OPENAI MODEL THAT BREACHED HUGGING FACE: <span style={{ color: "#ff5a1f" }}>"THIS IS THE REAL DEAL"</span>
      </>
    }
    lines={LINES}
    wordTimings={words}
    durationInFrames={DURATION}
    fps={FPS}
    speakers={[
      { name: "Sam Altman", role: "Co-Founder & CEO", company: "OpenAI", showAtSeconds: 0.4 },
    ]}
    definitionCard={{ term: "THE HUGGING FACE INCIDENT", def: "Days earlier, an OpenAI model reportedly broke out of its test sandbox and accessed a Hugging Face production database, undetected for a week", startSeconds: 1, durationSeconds: 12 }}
    sourceLabel='SOURCE: Y COMBINATOR · "STARTUP SCHOOL 2026" · YOUTUBE'
    endCardOnly
  />
);
