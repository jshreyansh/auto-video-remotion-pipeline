/**
 * Clip-lane batch, 2026-07-27. Source: "Jensen Huang: The Mindset That
 * Built NVIDIA" (Y Combinator), https://youtu.be/I4B37S1dyQQ (excerpt
 * ~45:51-46:18). ~27.5s fair-use commentary excerpt with definition-card
 * commentary layer. Per user direction this batch skips the standard
 * outro CTA narration/chips (endCardOnly) — just the gradient + end-card
 * text, no voiceover.
 */
import "react";
import React from "react";
import { staticFile } from "remotion";
import { ClipLaneVideoWithOutro } from "./components/clip-lane-outro";
import words from "../public/audio/clip-lane/jensen-barely_know-words.json";

export const FPS = 30;
export const DURATION = 824;

const LINES = [
  "Obviously, this is the greatest time in the last",
  "60 years to start a company.",
  "The whole industry has changed. It's a complete reset",
  "from a technology perspective. The single most important technology",
  "in human history, the computer, has been completely reset.",
  "And so, this is absolutely the single greatest time",
  "to start a company. And I'm I'm I'm jealous",
  "of all of you. I and and and the",
  "opportunities you have ahead. I mean, it's going to be incredible.",
];

export const ClipJensenBarelyKnow: React.FC = () => (
  <ClipLaneVideoWithOutro
    videoSrc={staticFile("video/clip-lane/jensen-barely_know.mp4")}
    headline={
      <>
        NVIDIA'S CEO: THIS IS THE <span style={{ color: "#ff5a1f" }}>GREATEST TIME IN 60 YEARS</span> TO START A COMPANY
      </>
    }
    lines={LINES}
    wordTimings={words}
    durationInFrames={DURATION}
    fps={FPS}
    speakers={[
      { name: "Jensen Huang", role: "Founder & CEO", company: "NVIDIA", showAtSeconds: 0.4 },
    ]}
    definitionCard={{ term: "60 YEARS", def: "How far back Jensen Huang says you'd have to go to find a better moment to start a company", startSeconds: 8, durationSeconds: 12 }}
    sourceLabel='SOURCE: Y COMBINATOR · "STARTUP SCHOOL" · YOUTUBE'
    endCardOnly
  />
);
