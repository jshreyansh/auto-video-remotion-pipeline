/**
 * Clip-lane batch, 2026-07-29. Source: "The full-length interview with Elon
 * Musk" (The Economist), https://youtu.be/XuoqKYxDHVc (excerpt ~45:56-46:33).
 * ~37.3s fair-use commentary excerpt with definition-card commentary layer.
 * Headline leads with the speaker's name per the 2026-07-29 permanent
 * convention (docs/CLIP_LANE_WORKFLOW.md).
 */
import "react";
import React from "react";
import { staticFile } from "remotion";
import { ClipLaneVideoWithOutro } from "./components/clip-lane-outro";
import words from "../public/audio/clip-lane/musk-apple-jobs-words.json";

export const FPS = 30;
export const DURATION = 1120;

const LINES = [
  "you know, if you look at Apple after Steve",
  "Jobs, you know, Steve Jobs had, you know, he",
  "he he had a strategic vision and a bunch",
  "of products that um that that he had had",
  "ideas for and Apple has done very well. Um,",
  "but but but when you don't have a creative",
  "genius like Steve Jobs, you don't you you what",
  "what you miss what what Apple's missing are the",
  "incredible breakthrough products. Yeah. So they make amazing phones,",
  "you know, great computers. Um, but Apple hasn't come",
  "up with a sort of Steve's Jobs Steve Jobs",
  "level breakthrough product.",
];

export const ClipMuskAppleJobs: React.FC = () => (
  <ClipLaneVideoWithOutro
    videoSrc={staticFile("video/clip-lane/musk-apple-jobs.mp4")}
    headline={
      <>
        ELON MUSK: <span style={{ color: "#ff5a1f" }}>APPLE HASN'T HAD A BREAKTHROUGH SINCE STEVE JOBS</span>
      </>
    }
    lines={LINES}
    wordTimings={words}
    durationInFrames={DURATION}
    fps={FPS}
    speakers={[
      { name: "Elon Musk", role: "CEO", company: "Tesla, SpaceX, xAI", showAtSeconds: 0.4 },
    ]}
    definitionCard={{ term: "KEYMAN RISK", def: "Musk's own answer to 'what happens to your companies without you' — pointing at Apple's post-Jobs product gap", startSeconds: 2, durationSeconds: 12 }}
    sourceLabel="SOURCE: THE ECONOMIST · YOUTUBE"
    endCardOnly
  />
);
