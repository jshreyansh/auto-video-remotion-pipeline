/**
 * Dario Amodei Clip Lane #5. Source: "Inside the Mind of Anthropic CEO
 * Dario Amodei | The Circuit | Extended Interview" (Bloomberg Originals),
 * https://youtu.be/x2VHFgyawPE, 70:04 total. ~65s fair-use commentary
 * excerpt (~1.5% of source) per docs/CLIP_LANE_WORKFLOW.md - Dario
 * walking through the compute-planning math behind Anthropic's growth
 * (planned for 10x/year, actually saw 3x in a single quarter, which
 * compounds to 80x annualized) and why they didn't plan around it.
 * Picked as the business/scale-stat entry in the batch, next to the
 * philosophical, cybersecurity, jobs, and existential-risk clips.
 */
import "react";
import React from "react";
import { staticFile } from "remotion";
import { ClipLaneVideo } from "./components/clip-lane-template";
import words from "../public/audio/clip-lane/dario-clip5-words.json";

export const FPS = 30;
export const DURATION = Math.round(65.04 * FPS);

const LINES = [
  "while complaining about running out of tokens.",
  "You said other companies are yoloing on",
  "infrastructure. Do you actually have what you",
  "need or are you playing catch up?",
  "So one of these things about compute",
  "is there's a market compute, right? So,",
  "you know, my view is that over",
  "a period of time, even longer than",
  "a couple months, like, you know, we",
  "can get large amounts of compute. One",
  "thing that's worth saying here is, you",
  "know, I don't think we bought too",
  "little compute by any reasonable standard. So,",
  "you know, we were planning for a",
  "10x a year growth in compute. 10x",
  "a year is what we expect. That",
  "isn't what we've seen. Over the first",
  "quarter of 2026, we saw a greater",
  "than 3x growth in revenue quarterly, just",
  "not annualized, 3x in the quarter, which",
  "of course, three to the fourth power",
  "is 80x over the course of the",
  "year. We didn't plan for 80x annualized",
  "growth. It would not have been rational",
  "to plan for 80x annualized growth because",
  "that means if you only get 10x,",
  "you know, that you have eight times",
  "less.",
];

export const ClipDarioComputeMath: React.FC = () => (
  <ClipLaneVideo
    videoSrc={staticFile("video/clip-lane/dario-clip5.mp4")}
    headline={
      <>
        WHY A SINGLE QUARTER OF GROWTH BROKE ANTHROPIC'S <span style={{ color: "#ff5a1f" }}>OWN FORECAST</span>
      </>
    }
    lines={LINES}
    wordTimings={words}
    durationInFrames={DURATION}
    fps={FPS}
    sourceLabel="SOURCE: BLOOMBERG ORIGINALS · YOUTUBE"
  />
);
