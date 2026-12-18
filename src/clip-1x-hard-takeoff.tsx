/**
 * Clip-lane batch, 2026-07-29. Source: "The $1/Hour Robot Is Coming: Four
 * Industry Leaders Explain What's Next" (All-In Podcast),
 * https://youtu.be/TqNiSTeNtb0 (excerpt ~31:07-31:29, 1X's Bernt Børnich
 * segment). ~21.2s fair-use commentary excerpt with definition-card
 * commentary layer. Headline leads with the company name (1X / NEO) rather
 * than the speaker's name, per the 2026-07-29 refinement to the headline
 * convention (docs/CLIP_LANE_WORKFLOW.md).
 */
import "react";
import React from "react";
import { staticFile } from "remotion";
import { ClipLaneVideoWithOutro } from "./components/clip-lane-outro";
import words from "../public/audio/clip-lane/1x-hard-takeoff-words.json";

export const FPS = 30;
export const DURATION = 637;

const LINES = [
  "I am extremely sure that we're less than a",
  "decade away from hard takeoff. And when I say",
  "hard takeoff, I mean robots building the robots, the",
  "data centers, the chip fabs, doing the mining and",
  "refining. actually a true abundance of labor, a self-sufficient",
  "system that is just under 10 years. Under 10",
  "years, my current bet would be 3 years. Got",
  "it.",
];

export const Clip1xHardTakeoff: React.FC = () => (
  <ClipLaneVideoWithOutro
    videoSrc={staticFile("video/clip-lane/1x-hard-takeoff.mp4")}
    headline={
      <>
        1X'S CEO: <span style={{ color: "#ff5a1f" }}>ROBOTS WILL BE BUILDING ROBOTS WITHIN 3 YEARS</span>
      </>
    }
    lines={LINES}
    wordTimings={words}
    durationInFrames={DURATION}
    fps={FPS}
    speakers={[
      { name: "Bernt Børnich", role: "CEO", company: "1X (makers of NEO)", showAtSeconds: 0.4 },
    ]}
    definitionCard={{ term: "3 YEARS", def: "1X CEO Bernt Børnich's bet for 'hard takeoff' — robots autonomously building robots, chips, and data centers", startSeconds: 2, durationSeconds: 12 }}
    sourceLabel="SOURCE: ALL-IN PODCAST · YOUTUBE"
    endCardOnly
  />
);
