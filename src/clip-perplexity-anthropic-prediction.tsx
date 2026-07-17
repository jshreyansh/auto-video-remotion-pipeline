/**
 * Perplexity Clip Lane #1. Source: "Perplexity CEO: Micron Will Be More
 * Valuable Than Meta & How Export Controls Helped Not Hurt China" (20VC
 * with Harry Stebbings), https://youtu.be/OxFyVcO1Yow. ~19s fair-use
 * commentary excerpt.
 *
 * The boldest, most contrarian line in the whole 95-minute interview —
 * Aravind Srinivas predicting Anthropic might not exist in 6-12 months
 * if it rests on Claude Code being "already a win." Matches the
 * challenge/prediction pattern from [[project_cliplane_viral_formula]].
 *
 * Note: fixed one whisper mis-hear at display-text level only (word
 * count/timing untouched): "Entropic" -> "Anthropic".
 */
import "react";
import React from "react";
import { staticFile } from "remotion";
import { ClipLaneVideo } from "./components/clip-lane-template";
import words from "../public/audio/clip-lane/perplexity-anthropic-prediction-words.json";

export const FPS = 30;
export const DURATION = Math.round(19.5 * FPS);

const LINES = [
  "And in AI, nobody can",
  "sit comfortably thinking they",
  "have it all sorted out,",
  "including Anthropic. If Anthropic",
  "thinks Claude Code is already",
  "a win in six or",
  "12 months from now, they",
  "won't even be around. And",
  "so that's the uncomfortable,",
  "it's an uncomfortable fact",
  "about the whole field.",
];

export const ClipPerplexityAnthropicPrediction: React.FC = () => (
  <ClipLaneVideo
    videoSrc={staticFile("video/clip-lane/perplexity-anthropic-prediction.mp4")}
    headline={
      <>
        PERPLEXITY'S CEO SAYS <span style={{ color: "#ff5a1f" }}>ANTHROPIC MIGHT NOT EXIST</span> IN A YEAR
      </>
    }
    lines={LINES}
    wordTimings={words}
    durationInFrames={DURATION}
    fps={FPS}
    sourceLabel="SOURCE: 20VC WITH HARRY STEBBINGS · YOUTUBE"
  />
);
