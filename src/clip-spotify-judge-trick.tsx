/**
 * Spotify/Claude Agents Clip Lane #2. Source: "How Spotify runs agents
 * across 20M+ lines of code, with Niklas Gustavsson" (YouTube channel
 * "Claude"), https://www.youtube.com/watch?v=9DHZLw5653E, 26:11 total.
 * ~37s fair-use commentary excerpt (~2.3% of source) per
 * docs/CLIP_LANE_WORKFLOW.md - HONK's early "judge" step that pushed
 * automated PR success rate from ~20-30% to 80%, later retired once
 * base models got good enough. Picked as the concrete-technique/stat
 * entry in the batch - a specific engineering trick with a specific
 * before/after number.
 */
import "react";
import React from "react";
import { staticFile } from "remotion";
import { ClipLaneVideo } from "./components/clip-lane-template";
import words from "../public/audio/clip-lane/spotify-clip2-words.json";

export const FPS = 30;
export const DURATION = Math.round(36.84 * FPS);

const LINES = [
  "So we used to have a judge in Honk,",
  "but we actually have removed that because we found",
  "that the agent and models just, again,",
  "going back to 4 or 5 got good enough",
  "that we didn't need the judge anymore.",
  "The judge was very important in the first iterations",
  "of Honk, so it made us go from,",
  "if I remember the numbers correctly, roughly 20-30% success",
  "rate on PRs to 80% success rate.",
  "So it was a big, big change,",
  "but then again, as we talked about,",
  "the models caught up and the agent partners caught",
  "up. So we have now eliminated that judge from",
  "Honk.",
];

export const ClipSpotifyJudgeTrick: React.FC = () => (
  <ClipLaneVideo
    videoSrc={staticFile("video/clip-lane/spotify-judge-trick.mp4")}
    headline={
      <>
        THE TRICK THAT TOOK AI CODE REVIEWS FROM <span style={{ color: "#ff5a1f" }}>20% TO 80%</span>
      </>
    }
    lines={LINES}
    wordTimings={words}
    durationInFrames={DURATION}
    fps={FPS}
    definitionCard={{ term: "HONK", def: "Spotify's internal AI coding-agent platform", startSeconds: 1, durationSeconds: 7 }}
    sourceLabel="SOURCE: CLAUDE · YOUTUBE"
  />
);
