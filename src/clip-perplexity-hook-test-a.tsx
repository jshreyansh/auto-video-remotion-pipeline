/**
 * Hook A/B test — Cycle 1, Variant A (number-led hook). Source: "Perplexity
 * CEO: Micron Will Be More Valuable Than Meta & How Export Controls Helped
 * Not Hurt China" (20VC with Harry Stebbings), https://youtu.be/OxFyVcO1Yow,
 * ~35s single continuous exchange, no jump cuts.
 *
 * See [[project_cliplane_experiments]] for the experiment this belongs to.
 * Identical footage/captions/music to hook-test-b and hook-test-c — the
 * ONLY variable under test is the headline framing. This variant leads
 * with the number itself ($1M vs $200K) before any question is posed.
 *
 * Note: fixed one whisper mis-hear at display-text level only (word
 * count/timing untouched): "he" -> "you" ("What would you do?").
 */
import "react";
import React from "react";
import { staticFile } from "remotion";
import { ClipLaneVideo } from "./components/clip-lane-template";
import words from "../public/audio/clip-lane/perplexity-jeff-dean-words.json";

export const FPS = 30;
export const DURATION = Math.round(35.0 * FPS);

const LINES = [
  "You kind of want to",
  "pay for the frontier. It's",
  "kind of like, if you",
  "know some engineers, awesome.",
  "If you know you have",
  "like the next Jeff Dean,",
  "would you rather hire that",
  "person and not hire five",
  "people who are medium engineers",
  "but not Jeff Dean level",
  "with the same amount of",
  "budget you have? Yes, right.",
  "Let's say you had a",
  "million dollars. You could hire",
  "five people worth 200K or",
  "you could hire one Jeff",
  "Dean and pay them a",
  "million. What would you do?",
  "The one Jeff Dean. Yeah.",
  "So I think you would pay for.",
];

export const ClipPerplexityHookTestA: React.FC = () => (
  <ClipLaneVideo
    videoSrc={staticFile("video/clip-lane/perplexity-jeff-dean.mp4")}
    headline={
      <>
        <span style={{ color: "#ff5a1f" }}>$1,000,000</span> VS <span style={{ color: "#ff5a1f" }}>$200,000</span>: WHICH ENGINEER WOULD YOU HIRE?
      </>
    }
    lines={LINES}
    wordTimings={words}
    durationInFrames={DURATION}
    fps={FPS}
    sourceLabel="SOURCE: 20VC WITH HARRY STEBBINGS · YOUTUBE"
  />
);
