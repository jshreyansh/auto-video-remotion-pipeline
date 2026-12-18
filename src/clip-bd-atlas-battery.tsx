/**
 * Clip-lane batch, 2026-07-29. Source: "The $1/Hour Robot Is Coming: Four
 * Industry Leaders Explain What's Next" (All-In Podcast),
 * https://youtu.be/TqNiSTeNtb0 (excerpt ~38:55-39:14, Boston Dynamics'
 * Amanda McMaster segment). ~18.6s fair-use commentary excerpt with
 * definition-card commentary layer. Headline leads with the company name
 * (Boston Dynamics), per the 2026-07-29 refinement to the headline
 * convention (docs/CLIP_LANE_WORKFLOW.md).
 */
import "react";
import React from "react";
import { staticFile } from "remotion";
import { ClipLaneVideoWithOutro } from "./components/clip-lane-outro";
import words from "../public/audio/clip-lane/bd-atlas-battery-words.json";

export const FPS = 30;
export const DURATION = 559;

const LINES = [
  "Does it automatically swap the batteries or It just",
  "sits down onto its charging part. Perfect. Yeah. Uh,",
  "Atlas has swappable batteries, though. Yes. But that the",
  "hot swap is a human has to do it.",
  "No. Uh, Atlas does it itself. Oh, it does",
  "it. So, Atlas will have two batteries. So, it",
  "turns it torso around and you replace one and",
  "put it with the other one. It always has",
  "a backup.",
];

export const ClipBdAtlasBattery: React.FC = () => (
  <ClipLaneVideoWithOutro
    videoSrc={staticFile("video/clip-lane/bd-atlas-battery.mp4")}
    headline={
      <>
        BOSTON DYNAMICS: <span style={{ color: "#ff5a1f" }}>ATLAS SWAPS ITS OWN BATTERIES</span>
      </>
    }
    lines={LINES}
    wordTimings={words}
    durationInFrames={DURATION}
    fps={FPS}
    speakers={[
      { name: "Amanda McMaster", role: "Interim CEO", company: "Boston Dynamics", showAtSeconds: 0.4 },
    ]}
    definitionCard={{ term: "SELF-SWAP", def: "Atlas is the first Boston Dynamics robot that changes its own batteries — no human needed", startSeconds: 2, durationSeconds: 11 }}
    sourceLabel="SOURCE: ALL-IN PODCAST · YOUTUBE"
    endCardOnly
  />
);
