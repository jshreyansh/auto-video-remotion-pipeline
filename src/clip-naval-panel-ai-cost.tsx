/**
 * Naval Podcast panel clip-lane batch. Source: "Riding AGI, AI Anxiety,
 * Who Funded COVID, Defending Taiwan, and California Empire" (Naval
 * Podcast, panel w/ Garry Tan, Daniel Francis, Farbood Nivi),
 * https://youtu.be/6m-ZZBCiiEE. ~49s fair-use commentary excerpt.
 *
 * Speaker confirmed via on-camera framing: bearded speaker wearing the
 * "A"-logo cap matching Farbood Nivi's on-camera introduction earlier in
 * the video (distinct from Garry Tan's glasses/goatee/blazer and Daniel
 * Francis's visible "ABEL" branded sweater).
 *
 * Note: fixed one whisper mis-hear at display-text level only (word
 * count/timing untouched): "pine?" -> "PI?".
 */
import "react";
import React from "react";
import { staticFile } from "remotion";
import { ClipLaneVideoWithOutro } from "./components/clip-lane-outro";
import words from "../public/audio/clip-lane/naval-panel-ai-cost-words.json";

export const FPS = 30;
export const DURATION = Math.round(49.0 * FPS);

const LINES = [
  "I guess for me, I'm dealing",
  "with AI in the most practical",
  "way humanly possible. Spinning up thousands",
  "of agents for people on demand.",
  "Build a massive fleet management system,",
  "an eval harness. The reality of",
  "it is, I don't think intelligence",
  "is the bottleneck, cost is the",
  "bottleneck. Right now, when we started",
  "doing it, every single person in",
  "our app has their own open",
  "claw running for them. It's a",
  "really powerful way. Yeah. Oh my",
  "god. Like mine wrote an entire...",
  "But what about this open claw",
  "then? What's that? People just want",
  "open claw right now. Or they",
  "should want it anyway. But it's",
  "not open claw anymore, because when",
  "we started with open claw and",
  "Opus, it was $100 a month",
  "per person. We spent three, four",
  "months driving that down to $2",
  ".84. Do you use PI?",
];

export const ClipNavalPanelAiCost: React.FC = () => (
  <ClipLaneVideoWithOutro
    videoSrc={staticFile("video/clip-lane/naval-panel-ai-cost.mp4")}
    headline={
      <>
        THEY DROVE THE COST OF AN AI AGENT FROM <span style={{ color: "#ff5a1f" }}>$100/MONTH TO $2.84</span>
      </>
    }
    lines={LINES}
    wordTimings={words}
    durationInFrames={DURATION}
    fps={FPS}
    speakers={[{ name: "Farbood Nivi", role: "CEO", company: "A-List", showAtSeconds: 0.3 }]}
    sourceLabel="SOURCE: NAVAL PODCAST · YOUTUBE"
  />
);
