/**
 * Clip-lane, 2026-07-19. Source: "Elon Musk on the Early Days of Tesla:
 * Interview Part 1", Tesla Owners Silicon Valley,
 * https://www.youtube.com/watch?v=AeeeEDSekG8 (excerpt ~26:45-27:28).
 * ~42.6s fair-use commentary excerpt with definition-card commentary
 * layer surfacing the two concrete numbers (real cost vs. sale price)
 * that make the claim checkable — added context, not just captioning.
 */
import "react";
import React from "react";
import { staticFile } from "remotion";
import { ClipLaneVideoWithOutro } from "./components/clip-lane-outro";
import words from "../public/audio/clip-lane/musk-flat-out-lied-words.json";

export const FPS = 30;
export const DURATION = Math.round(42.625 * FPS);

const LINES = [
  "just flat out lied to",
  "me about the cost and",
  "readiness of the car and",
  "I actually gave him an",
  "opportunity I said Martin what",
  "is the cost of goods",
  "of the car how much",
  "is it what are we",
  "tracking to and is it",
  "above the price that we",
  "are charging and I actually",
  "knew the answer because an",
  "investor had joined who audited",
  "the costs and that investor",
  "told me like hey man",
  "the numbers he's adding up",
  "for the best case long-term",
  "cost of the Roadster is",
  "$180,000 I think we were",
  "like selling it for $85,000",
  "yeah",
];

export const ClipMuskFlatOutLied: React.FC = () => (
  <ClipLaneVideoWithOutro
    videoSrc={staticFile("video/clip-lane/musk-flat-out-lied.mp4")}
    headline={
      <>
        WHY ELON FIRED TESLA'S FIRST CEO: <span style={{ color: "#ff5a1f" }}>HE LIED ABOUT THE ROADSTER'S REAL COST</span>
      </>
    }
    lines={LINES}
    wordTimings={words}
    durationInFrames={DURATION}
    fps={FPS}
    speakers={[
      { name: "Elon Musk", role: "Co-founder & CEO", company: "Tesla, SpaceX", showAtSeconds: 0.3 },
    ]}
    definitionCard={{ term: "$180K VS $85K", def: "The Roadster's real cost vs. what it sold for", startSeconds: 32.0, durationSeconds: 10.0 }}
    sourceLabel="SOURCE: TESLA OWNERS SILICON VALLEY · YOUTUBE"
  />
);
