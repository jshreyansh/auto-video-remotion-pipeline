/**
 * Clip-lane batch, 2026-07-25. Source: "Elon Musk on AI: humans will no
 * longer be in control in ten years | The Economist",
 * https://youtu.be/1X-rr1DKSbY (excerpt ~4:12-4:33). ~20.3s fair-use
 * commentary excerpt with definition-card commentary layer. Per user
 * direction this batch skips the standard outro CTA narration/chips
 * (endCardOnly) — just the gradient + end-card text, no voiceover.
 */
import "react";
import React from "react";
import { staticFile } from "remotion";
import { ClipLaneVideoWithOutro } from "./components/clip-lane-outro";
import words from "../public/audio/clip-lane/musk-rocket_risk-words.json";

export const FPS = 30;
export const DURATION = 610;

const LINES = [
  "If it's 10 to 20% in 10 years, you",
  "know, would you go into one of your rockets",
  "if you thought there was a 10 to 20%",
  "chance of it blowing up and killing you?",
  "Yes. But but let's say there's you can't do",
  "anything about it. Mhm. that I guess the only",
  "thing we can try to do is minimize the",
  "probability of the bad outcome.",
];

export const ClipMuskRocketRisk: React.FC = () => (
  <ClipLaneVideoWithOutro
    videoSrc={staticFile("video/clip-lane/musk-rocket_risk.mp4")}
    headline={
      <>
        WOULD YOU GET IN A ROCKET WITH A <span style={{ color: "#ff5a1f" }}>1-IN-5 CHANCE OF DYING?</span>
      </>
    }
    lines={LINES}
    wordTimings={words}
    durationInFrames={DURATION}
    fps={FPS}
    speakers={[
      { name: "Elon Musk", role: "CEO", company: "Tesla, SpaceX, xAI", showAtSeconds: 0.4 },
    ]}
    definitionCard={{ term: "1 IN 5", def: "The odds Musk says he'd accept before stepping into one of his own rockets", startSeconds: 3, durationSeconds: 10 }}
    sourceLabel="SOURCE: THE ECONOMIST · YOUTUBE"
    endCardOnly
  />
);
