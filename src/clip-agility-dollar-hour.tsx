/**
 * Clip-lane batch, 2026-07-29. Source: "The $1/Hour Robot Is Coming: Four
 * Industry Leaders Explain What's Next" (All-In Podcast),
 * https://youtu.be/TqNiSTeNtb0 (excerpt ~58:34-59:00, Agility Robotics'
 * Jonathan Hurst segment — this is the episode's own title claim).
 * ~26s fair-use commentary excerpt with definition-card commentary layer.
 * Headline leads with the raw claim ($1/hour), not the speaker's name, per
 * the 2026-07-29 refinement to the headline convention
 * (docs/CLIP_LANE_WORKFLOW.md).
 */
import "react";
import React from "react";
import { staticFile } from "remotion";
import { ClipLaneVideoWithOutro } from "./components/clip-lane-outro";
import words from "../public/audio/clip-lane/agility-dollar-hour-words.json";

export const FPS = 30;
export const DURATION = 781;

const LINES = [
  "Yeah. And people tend to think these things are",
  "going to cost 20, 30, $40,000. They will at",
  "some point. Yeah. It's going to need to go",
  "through the scaling and have 100,000 robots out there",
  "before that actually is real. So that's a dollar",
  "an hour. These people are being paid in factories",
  "currently $40 an hour. Yeah. Maybe in uh some",
  "other countries $10 an hour, but let's put it",
  "at 20 bucks an hour. You've got 90% compression",
  "in cost",
];

export const ClipAgilityDollarHour: React.FC = () => (
  <ClipLaneVideoWithOutro
    videoSrc={staticFile("video/clip-lane/agility-dollar-hour.mp4")}
    headline={
      <>
        THIS ROBOTICS CEO: LABOR IS HEADED TO <span style={{ color: "#ff5a1f" }}>$1 AN HOUR</span>
      </>
    }
    lines={LINES}
    wordTimings={words}
    durationInFrames={DURATION}
    fps={FPS}
    speakers={[
      { name: "Jonathan Hurst", role: "Chief Robot Officer", company: "Agility Robotics", showAtSeconds: 0.4 },
    ]}
    definitionCard={{ term: "$1/HOUR", def: "Agility Robotics' CEO on where robot labor costs land once production scales to 100,000+ units", startSeconds: 3, durationSeconds: 12 }}
    sourceLabel="SOURCE: ALL-IN PODCAST · YOUTUBE"
    endCardOnly
  />
);
