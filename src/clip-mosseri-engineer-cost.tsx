/**
 * Adam Mosseri (Instagram) on Lenny's Podcast Clip Lane #3. Source: "Adam
 * Mosseri: Building Instagram for an AI world" (Lenny's Podcast),
 * https://youtu.be/yQ_EWmtfWvQ, 68:29 total. ~34s fair-use commentary
 * excerpt (~0.8% of source) per docs/CLIP_LANE_WORKFLOW.md.
 *
 * Challenge-format headline mirrors the "WOULD YOU SPEND 30 MINUTES TO
 * SAVE ₹200?" pattern from the Kunal Shah/BeerBiceps batch — a direct
 * "would you believe" framing around a real, specific claim Mosseri makes
 * about AI token costs approaching an engineer's own salary.
 */
import "react";
import React from "react";
import { staticFile } from "remotion";
import { ClipLaneVideo } from "./components/clip-lane-template";
import words from "../public/audio/clip-lane/mosseri-clip3-words.json";

export const FPS = 30;
export const DURATION = Math.round(34.458 * FPS);

const LINES = [
  "But I think of it like as any",
  "other resource right like I have to decide",
  "how to deploy capacity to my different teams",
  "because I have a limited number of GPUs",
  "and CPUs and storage and RAM etc.",
  "I have to decide how to Deploy OPEX",
  "for ladling budgets across my teams.",
  "I have to decide how to deploy payroll",
  "for headcount across my teams I think that",
  "you can imagine at least in a year",
  "or two Coming that the the burn rate",
  "of a strong engineer might be the same",
  "as their salary or the cost of employment",
];

export const ClipMosseriEngineerCost: React.FC = () => (
  <ClipLaneVideo
    videoSrc={staticFile("video/clip-lane/mosseri-clip3.mp4")}
    headline={
      <>
        WOULD YOU BELIEVE AN ENGINEER'S AI BILL COULD <span style={{ color: "#ff5a1f" }}>MATCH THEIR SALARY</span>?
      </>
    }
    lines={LINES}
    wordTimings={words}
    durationInFrames={DURATION}
    fps={FPS}
    definitionCard={{
      term: "AI Burn Rate",
      def: "How fast a team spends on AI usage, relative to what they pay engineers",
      startSeconds: 14,
      durationSeconds: 8,
    }}
    sourceLabel="SOURCE: LENNY'S PODCAST · YOUTUBE"
  />
);
