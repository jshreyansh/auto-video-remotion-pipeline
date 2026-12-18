/**
 * Clip-lane batch, 2026-07-29. Source: "The full-length interview with Elon
 * Musk" (The Economist), https://youtu.be/XuoqKYxDHVc (excerpt ~17:19-17:44).
 * ~25.3s fair-use commentary excerpt with definition-card commentary layer.
 * Headline leads with the speaker's name per the 2026-07-29 permanent
 * convention (docs/CLIP_LANE_WORKFLOW.md).
 */
import "react";
import React from "react";
import { staticFile } from "remotion";
import { ClipLaneVideoWithOutro } from "./components/clip-lane-outro";
import words from "../public/audio/clip-lane/musk-robot-battles-words.json";

export const FPS = 30;
export const DURATION = 760;

const LINES = [
  "In fact, they have these like robot sporting events.",
  "I don't know if you've seen some of them. Yes,",
  "I have. I saw them. Last time I was",
  "in Beijing, I saw the the robots. Well, and",
  "then they have the sort of like a like",
  "a boxing match or fighting match with um the",
  "robots which is quite entertaining. And I I saw",
  "some video of robot that got his head knocked",
  "off kept fighting even with his head knocked off.",
  "It looked pretty funny. But um I mean in",
  "fact I think the the robot battles are going",
  "to be quite entertaining to watch.",
];

export const ClipMuskRobotBattles: React.FC = () => (
  <ClipLaneVideoWithOutro
    videoSrc={staticFile("video/clip-lane/musk-robot-battles.mp4")}
    headline={
      <>
        ELON MUSK: <span style={{ color: "#ff5a1f" }}>CHINA'S ROBOTS ARE ALREADY FIGHTING EACH OTHER</span>
      </>
    }
    lines={LINES}
    wordTimings={words}
    durationInFrames={DURATION}
    fps={FPS}
    speakers={[
      { name: "Elon Musk", role: "CEO", company: "Tesla, SpaceX, xAI", showAtSeconds: 0.4 },
    ]}
    definitionCard={{ term: "ROBOT COMBAT", def: "China now runs competitive robot boxing events — Musk says the matches are 'quite entertaining'", startSeconds: 2, durationSeconds: 11 }}
    sourceLabel="SOURCE: THE ECONOMIST · YOUTUBE"
    endCardOnly
  />
);
