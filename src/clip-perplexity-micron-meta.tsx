/**
 * Perplexity Clip Lane #3. Source: "Perplexity CEO: Micron Will Be More
 * Valuable Than Meta & How Export Controls Helped Not Hurt China" (20VC
 * with Harry Stebbings), https://youtu.be/OxFyVcO1Yow. ~36s fair-use
 * commentary excerpt.
 *
 * The title-headline prediction itself: Micron (an unglamorous memory
 * chipmaker) could out-value Meta within a year, because whoever owns
 * the AI hardware bottleneck commands the price. Direct number+challenge
 * match per [[project_cliplane_viral_formula]].
 *
 * Note: fixed one whisper mis-hear at display-text level only (word
 * count/timing untouched): "HPMs" -> "HBMs".
 */
import "react";
import React from "react";
import { staticFile } from "remotion";
import { ClipLaneVideo } from "./components/clip-lane-template";
import words from "../public/audio/clip-lane/perplexity-micron-meta-words.json";

export const FPS = 30;
export const DURATION = Math.round(36.3 * FPS);

const LINES = [
  "Micron, the supplier of HBMs,",
  "might be more valuable than",
  "Meta in the next 6",
  "to 12 months. It's already",
  "at like a trillion, and",
  "Meta is like 1.3 to",
  "1.4 trillion.",
  "Can you help me understand",
  "that because memory is already",
  "a massive bottleneck, it's increased",
  "5x in price in terms",
  "of the cogs. Right.",
  "But people are going, wow,",
  "Micron is fully priced at",
  "this point. Why is it",
  "not fully priced? Because it's",
  "still the bottleneck. Whatever is",
  "the bottleneck will command the",
  "price.",
];

export const ClipPerplexityMicronMeta: React.FC = () => (
  <ClipLaneVideo
    videoSrc={staticFile("video/clip-lane/perplexity-micron-meta.mp4")}
    headline={
      <>
        PERPLEXITY'S CEO: <span style={{ color: "#ff5a1f" }}>MICRON COULD BE WORTH MORE THAN META</span> WITHIN A YEAR
      </>
    }
    lines={LINES}
    wordTimings={words}
    durationInFrames={DURATION}
    fps={FPS}
    definitionCard={{
      term: "HBM",
      def: "High Bandwidth Memory — the chip AI GPUs need and can't get enough of",
      startSeconds: 2,
      durationSeconds: 8,
    }}
    sourceLabel="SOURCE: 20VC WITH HARRY STEBBINGS · YOUTUBE"
  />
);
