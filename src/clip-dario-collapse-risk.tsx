/**
 * Dario Amodei Clip Lane #4. Source: "Inside the Mind of Anthropic CEO
 * Dario Amodei | The Circuit | Extended Interview" (Bloomberg Originals),
 * https://youtu.be/x2VHFgyawPE, 70:04 total. ~53s fair-use commentary
 * excerpt (~1.3% of source) per docs/CLIP_LANE_WORKFLOW.md - two
 * non-contiguous ranges jump-cut together: his 10-25% civilizational-
 * collapse figure, then (skipping the Oppenheimer/checks-and-balances
 * tangent in between) his airplane-crash analogy for why even a much
 * safer option isn't automatically an acceptable one. Picked as the
 * existential-risk entry in the batch, next to the philosophical,
 * cybersecurity, jobs, and compute-math clips.
 */
import "react";
import React from "react";
import { staticFile } from "remotion";
import { ClipLaneVideo } from "./components/clip-lane-template";
import words from "../public/audio/clip-lane/dario-clip4-words.json";

export const FPS = 30;
export const DURATION = Math.round(52.55 * FPS);

const LINES = [
  "You've said there's roughly a 10 to",
  "25 percent chance of civilizational collapse. That",
  "is not insignificant. Is there a scenario",
  "where it's something that anthropic built that",
  "caused that? I mean, I certainly hope",
  "not. My view is that, you know,",
  "the actions that we have taken lower",
  "that probability rather than increasing it. Right?",
  "I guess what I would say is,",
  "you know, suppose there are a bunch",
  "of like, you know, airline companies out",
  "there and you're like, well, I'm going",
  "to make an airline company that's safer.",
  "It can both be the case that,",
  "you know, your airline company is 10",
  "times safer than all the other airline",
  "companies. But you know, if someone comes",
  "and asks you, like, can you guarantee",
  "that your airplane will never crash? I",
  "mean, how could you? How could you",
  "possibly? But if there was a 25",
  "percent chance of an airplane crashing, you",
  "wouldn't get on that plane. That's right.",
  "25 percent is too high. We're trying",
  "to make that probability much, much lower.",
];

export const ClipDarioCollapseRisk: React.FC = () => (
  <ClipLaneVideo
    videoSrc={staticFile("video/clip-lane/dario-clip4.mp4")}
    headline={
      <>
        HE PUTS AN ACTUAL <span style={{ color: "#ff5a1f" }}>PERCENTAGE</span> ON AI CATASTROPHE
      </>
    }
    lines={LINES}
    wordTimings={words}
    durationInFrames={DURATION}
    fps={FPS}
    sourceLabel="SOURCE: BLOOMBERG ORIGINALS · YOUTUBE"
  />
);
