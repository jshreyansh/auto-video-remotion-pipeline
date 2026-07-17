/**
 * Adam Mosseri (Instagram) on Lenny's Podcast Clip Lane #5. Source: "Adam
 * Mosseri: Building Instagram for an AI world" (Lenny's Podcast),
 * https://youtu.be/yQ_EWmtfWvQ, 68:29 total. Two non-contiguous source
 * ranges (old team size, then the new smaller-team punchline) jump-cut
 * together, ~37s total (~0.9% of source) per docs/CLIP_LANE_WORKFLOW.md.
 *
 * Challenge-format headline: leads with the concrete "old" number (a
 * baker's dozen, ~13) and holds back the "new" number as the payoff,
 * mirroring the before/after numeric contrast that worked in the original
 * "10%" clip.
 */
import "react";
import React from "react";
import { staticFile } from "remotion";
import { ClipLaneVideo } from "./components/clip-lane-template";
import words from "../public/audio/clip-lane/mosseri-clip5-words.json";

export const FPS = 30;
export const DURATION = Math.round(37.141 * FPS);

const LINES = [
  "It's changed a lot this year.",
  "So for the longest time at a big",
  "company like ours, the canonical team was something",
  "like two or three Android engineers, two or",
  "three iOS engineers, two or three server engineers,",
  "maybe a generalist, a PM, a designer, a",
  "data scientist, a researcher if you're lucky and",
  "maybe that's about it. So, you know, on",
  "the order of a baker's dozen.",
  "And so we tried to build a team",
  "based on the needs of the work a",
  "bit but then end up with a much",
  "smaller core which is more on the order",
  "of six or seven usually. And that is",
  "a very big shift that's just happening to",
  "us this year.",
];

export const ClipMosseriTeamSize: React.FC = () => (
  <ClipLaneVideo
    videoSrc={staticFile("video/clip-lane/mosseri-clip5.mp4")}
    headline={
      <>
        IT USED TO TAKE <span style={{ color: "#ff5a1f" }}>13 PEOPLE</span> TO BUILD ONE INSTAGRAM FEATURE
      </>
    }
    lines={LINES}
    wordTimings={words}
    durationInFrames={DURATION}
    fps={FPS}
    definitionCard={{
      term: "Baker's Dozen",
      def: "Old term for 13 — the old team size, now down to 6 or 7",
      startSeconds: 22,
      durationSeconds: 8,
    }}
    sourceLabel="SOURCE: LENNY'S PODCAST · YOUTUBE"
  />
);
