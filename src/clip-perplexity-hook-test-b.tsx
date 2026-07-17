/**
 * Hook A/B test — Cycle 1, Variant B (direct question hook). Same source,
 * footage, captions, music, and duration as hook-test-a and hook-test-c —
 * see [[project_cliplane_experiments]]. Only the headline differs: this
 * variant poses the choice as a puzzle to the viewer before any numbers
 * appear on screen.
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

export const ClipPerplexityHookTestB: React.FC = () => (
  <ClipLaneVideo
    videoSrc={staticFile("video/clip-lane/perplexity-jeff-dean.mp4")}
    headline={
      <>
        WOULD YOU RATHER HIRE <span style={{ color: "#ff5a1f" }}>5 ENGINEERS</span> OR <span style={{ color: "#ff5a1f" }}>1 GENIUS?</span>
      </>
    }
    lines={LINES}
    wordTimings={words}
    durationInFrames={DURATION}
    fps={FPS}
    sourceLabel="SOURCE: 20VC WITH HARRY STEBBINGS · YOUTUBE"
  />
);
