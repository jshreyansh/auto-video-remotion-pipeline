/**
 * Clip-lane batch, 2026-07-29. Source: "The full-length interview with Elon
 * Musk" (The Economist), https://youtu.be/XuoqKYxDHVc (excerpt ~1:00-1:19).
 * ~18.9s fair-use commentary excerpt with definition-card commentary layer.
 * Headline leads with the speaker's name per the 2026-07-29 permanent
 * convention (docs/CLIP_LANE_WORKFLOW.md).
 */
import "react";
import React from "react";
import { staticFile } from "remotion";
import { ClipLaneVideoWithOutro } from "./components/clip-lane-outro";
import words from "../public/audio/clip-lane/musk-ai-5years-words.json";

export const FPS = 30;
export const DURATION = 566;

const LINES = [
  "In 10 years I would expect artificial intelligence to",
  "be far greater than the sum of human intelligence",
  "like far greater um in fact I think AI",
  "may exceed the sum of human intelligence in about",
  "in around five years exactly 5 years. Roughly 5",
  "years is my guess.",
];

export const ClipMuskAi5Years: React.FC = () => (
  <ClipLaneVideoWithOutro
    videoSrc={staticFile("video/clip-lane/musk-ai-5years.mp4")}
    headline={
      <>
        ELON MUSK: AI WILL <span style={{ color: "#ff5a1f" }}>EXCEED ALL OF HUMANITY'S INTELLIGENCE IN 5 YEARS</span>
      </>
    }
    lines={LINES}
    wordTimings={words}
    durationInFrames={DURATION}
    fps={FPS}
    speakers={[
      { name: "Elon Musk", role: "CEO", company: "Tesla, SpaceX, xAI", showAtSeconds: 0.4 },
    ]}
    definitionCard={{ term: "5 YEARS", def: "Musk's own timeline for AI to exceed the combined intelligence of every human on Earth", startSeconds: 3, durationSeconds: 12 }}
    sourceLabel="SOURCE: THE ECONOMIST · YOUTUBE"
    endCardOnly
  />
);
