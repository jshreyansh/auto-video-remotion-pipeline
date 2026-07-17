/**
 * Perplexity Clip Lane #6. Source: "Perplexity CEO: Micron Will Be More
 * Valuable Than Meta & How Export Controls Helped Not Hurt China" (20VC
 * with Harry Stebbings), https://youtu.be/OxFyVcO1Yow. ~28s fair-use
 * commentary excerpt.
 *
 * A concrete, checkable, already-happened stat (Cloudflare's own traffic
 * data) rather than a prediction — the "did you know" flavor of
 * [[project_cliplane_viral_formula]].
 */
import "react";
import React from "react";
import { staticFile } from "remotion";
import { ClipLaneVideo } from "./components/clip-lane-template";
import words from "../public/audio/clip-lane/perplexity-agent-traffic-words.json";

export const FPS = 30;
export const DURATION = Math.round(28.4 * FPS);

const LINES = [
  "I saw the Cloudflare announcement",
  "that now agent traffic has",
  "overtaken human traffic for them.",
  "Why are you shocked? It",
  "was quicker than I thought.",
  "Okay. Personally, I thought that",
  "would happen, but in two",
  "years, maybe not now.",
  "How does the world change",
  "when agent traffic far exceeds",
  "human traffic? I think people",
  "are just going to have",
  "a lot more agency. That's it.",
];

export const ClipPerplexityAgentTraffic: React.FC = () => (
  <ClipLaneVideo
    videoSrc={staticFile("video/clip-lane/perplexity-agent-traffic.mp4")}
    headline={
      <>
        AI BOTS JUST <span style={{ color: "#ff5a1f" }}>OVERTOOK HUMANS</span> ON THE INTERNET
      </>
    }
    lines={LINES}
    wordTimings={words}
    durationInFrames={DURATION}
    fps={FPS}
    sourceLabel="SOURCE: 20VC WITH HARRY STEBBINGS · YOUTUBE"
  />
);
