/**
 * Clip-lane, 2026-07-20. Source: "Abundance vs Scarcity: We Built 20
 * Brands With 30 Strangers In 90 Days | The Foundery", Nikhil Kamath,
 * https://youtu.be/JppIFIKz7uA (excerpt ~35:16-35:35, matches the video's
 * own chapter marker "The equity split everyone questions: 25% vs 75%").
 * ~18.3s fair-use commentary excerpt with definition-card commentary
 * layer naming the actual model (The Foundery, a venture builder) —
 * added context, not just captioning.
 */
import "react";
import React from "react";
import { staticFile } from "remotion";
import { ClipLaneVideoWithOutro } from "./components/clip-lane-outro";
import words from "../public/audio/clip-lane/foundery-equity-split-words.json";

export const FPS = 30;
export const DURATION = Math.round(18.32 * FPS);

const LINES = [
  "unlike a startup outside of",
  "foundry if they were to",
  "start a company in Bangalore",
  "or elsewhere here they get",
  "to keep 25% of equity",
  "whereas the foundry keeps 75%.",
  "And many have taken issue",
  "to it in different ways",
  "at different times.",
];

export const ClipFounderyEquitySplit: React.FC = () => (
  <ClipLaneVideoWithOutro
    videoSrc={staticFile("video/clip-lane/foundery-equity-split.mp4")}
    headline={
      <>
        THE VENTURE BUILDER MODEL EVERYONE'S DEBATING: <span style={{ color: "#ff5a1f" }}>FOUNDERS KEEP 25%, THE STUDIO KEEPS 75%</span>
      </>
    }
    lines={LINES}
    wordTimings={words}
    durationInFrames={DURATION}
    fps={FPS}
    speakers={[
      { name: "Nikhil Kamath", role: "Co-founder", company: "Zerodha, Gruhas", showAtSeconds: 0.3 },
    ]}
    definitionCard={{ term: "THE FOUNDERY", def: "A venture builder — 30 strangers, 20 brands, 90 days", startSeconds: 8.0, durationSeconds: 10.0 }}
    sourceLabel="SOURCE: NIKHIL KAMATH · YOUTUBE"
  />
);
