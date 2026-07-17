/**
 * Dario Amodei Clip Lane #2. Source: "Inside the Mind of Anthropic CEO
 * Dario Amodei | The Circuit | Extended Interview" (Bloomberg Originals),
 * https://youtu.be/x2VHFgyawPE, 70:04 total. ~50s fair-use commentary
 * excerpt (~1.2% of source) per docs/CLIP_LANE_WORKFLOW.md - Dario on why
 * Mythos (Anthropic's autonomous cyber-offense model) was deemed too
 * powerful to release, and the companies that begged them not to.
 * Picked as the cybersecurity/high-stakes entry in the batch, next to
 * the philosophical, jobs, existential-risk, and compute-math clips.
 */
import "react";
import React from "react";
import { staticFile } from "remotion";
import { ClipLaneVideo } from "./components/clip-lane-template";
import words from "../public/audio/clip-lane/dario-clip2-words.json";

export const FPS = 30;
export const DURATION = Math.round(49.53 * FPS);

const LINES = [
  "You said Mithos was too powerful to",
  "release to the public. What surprised you",
  "most about it? I think the thing",
  "that surprised me most about it was",
  "the models had been climbing in their",
  "ability to find vulnerabilities and importantly turn",
  "those vulnerabilities into exploits, which people only",
  "talk about the vulnerabilities. They don't often",
  "talk about turning the vulnerabilities into exploits,",
  "which it was quite good at. So",
  "the things that surprised me are we",
  "saw this huge jump. It was a",
  "particularly large jump. And without us really",
  "prompting them at all, some of the",
  "early companies that we gave this to",
  "said things like, this is a super",
  "weapon. You should have to own a",
  "gun license to use it. Please don't",
  "release this. Like the demand to do",
  "this was coming from the companies we",
  "gave it to who were finding so",
  "many critical vulnerabilities.",
];

export const ClipDarioMythos: React.FC = () => (
  <ClipLaneVideo
    videoSrc={staticFile("video/clip-lane/dario-clip2.mp4")}
    headline={
      <>
        SOME COMPANIES SAID THIS AI NEEDED A <span style={{ color: "#ff5a1f" }}>GUN LICENSE</span>
      </>
    }
    lines={LINES}
    wordTimings={words}
    durationInFrames={DURATION}
    fps={FPS}
    sourceLabel="SOURCE: BLOOMBERG ORIGINALS · YOUTUBE"
  />
);
