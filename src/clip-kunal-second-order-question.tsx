/**
 * Kunal Shah Clip Lane #5. Source: "Kunal Shah on winning in India,
 * second-order thinking, the philosophy of startups, and more" (Lenny's
 * Podcast), https://www.youtube.com/watch?v=EgBOVDzUUAA, 78:57 total.
 * ~35s fair-use commentary excerpt (~0.7% of source) per
 * docs/CLIP_LANE_WORKFLOW.md - Kunal's go-to interview question (a
 * COVID-vaccine hypothetical) for testing second-order thinking, and
 * his claim that fewer than 10% of smart people can answer it well.
 * Picked as the provocative-thought-experiment closer - a direct
 * challenge to the viewer, distinct from the framework, cultural-fact,
 * contrarian-take, and nature-analogy clips earlier in this batch.
 */
import "react";
import React from "react";
import { staticFile } from "remotion";
import { ClipLaneVideo } from "./components/clip-lane-template";
import words from "../public/audio/clip-lane/kunal-clip5-words.json";

export const FPS = 30;
export const DURATION = Math.round(34.98 * FPS);

const LINES = [
  "I like to ask a hypothetical",
  "second order of thinking question. For",
  "example, if everybody who has taken",
  "a COVID vaccine dies tonight, what",
  "happens in 12 months from now?",
  "Can you explain the world from",
  "what happens to money, what happens",
  "to law, what happens to countries,",
  "what happens to military, what happens",
  "to stock market, what happens to",
  "order of things, and I would",
  "say less than 10% of really",
  "smart people can really have good",
  "answers. So it tells you how",
  "good they are in second order",
  "of thinking.",
];

export const ClipKunalSecondOrderQuestion: React.FC = () => (
  <ClipLaneVideo
    videoSrc={staticFile("video/clip-lane/kunal-clip5.mp4")}
    headline={
      <>
        ONLY <span style={{ color: "#ff5a1f" }}>10%</span> OF SMART PEOPLE CAN ANSWER THIS QUESTION
      </>
    }
    lines={LINES}
    wordTimings={words}
    durationInFrames={DURATION}
    fps={FPS}
    definitionCard={{
      term: "Second-Order Thinking",
      def: "Judging the ripple effects of a decision, not just the first result",
      startSeconds: 2,
      durationSeconds: 7,
    }}
    sourceLabel="SOURCE: LENNY'S PODCAST · YOUTUBE"
  />
);
