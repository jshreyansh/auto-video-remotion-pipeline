/**
 * Clip-lane batch, 2026-07-29. Source: "The $1/Hour Robot Is Coming: Four
 * Industry Leaders Explain What's Next" (All-In Podcast),
 * https://youtu.be/TqNiSTeNtb0 (excerpt ~65:06-65:41, Agility Robotics'
 * Jonathan Hurst segment). ~34.7s fair-use commentary excerpt with
 * definition-card commentary layer. Headline opens on the raw hook
 * question, not the speaker's name, per the 2026-07-29 refinement to the
 * headline convention (docs/CLIP_LANE_WORKFLOW.md).
 */
import "react";
import React from "react";
import { staticFile } from "remotion";
import { ClipLaneVideoWithOutro } from "./components/clip-lane-outro";
import words from "../public/audio/clip-lane/agility-clanker-words.json";

export const FPS = 30;
export const DURATION = 1041;

const LINES = [
  "Is there another version that is let's say a",
  "little more generation tool belt bluecollar the equivalent of",
  "being an electrician or working on HVAC or a",
  "carpenter or a contractor? Yes, absolutely. What is that",
  "and what will that be? Robot operators assembling and",
  "building robots. The robots can't assemble all themselves yet,",
  "you know. So, there's a lot of manufacturing and",
  "and again, you know, robot operations and deployments. There's",
  "a lot maintenance clanker clanker maintenance. Absolutely. Is clanker",
  "a derogatory term? I don't know. It's a Disney,",
  "you know, trademark term. So,",
];

export const ClipAgilityClanker: React.FC = () => (
  <ClipLaneVideoWithOutro
    videoSrc={staticFile("video/clip-lane/agility-clanker.mp4")}
    headline={
      <>
        IS "CLANKER" A SLUR? <span style={{ color: "#ff5a1f" }}>THIS ROBOTICS CEO ISN'T SURE</span>
      </>
    }
    lines={LINES}
    wordTimings={words}
    durationInFrames={DURATION}
    fps={FPS}
    speakers={[
      { name: "Jonathan Hurst", role: "Chief Robot Officer", company: "Agility Robotics", showAtSeconds: 0.4 },
    ]}
    definitionCard={{ term: "CLANKER", def: "Internet slang for robots that Agility Robotics' CEO says may actually be a Disney trademark", startSeconds: 20, durationSeconds: 13 }}
    sourceLabel="SOURCE: ALL-IN PODCAST · YOUTUBE"
    endCardOnly
  />
);
