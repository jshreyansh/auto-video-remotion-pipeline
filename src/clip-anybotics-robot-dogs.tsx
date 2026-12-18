/**
 * Clip-lane batch, 2026-07-29. Source: "The $1/Hour Robot Is Coming: Four
 * Industry Leaders Explain What's Next" (All-In Podcast),
 * https://youtu.be/TqNiSTeNtb0 (excerpt ~13:22-14:12, ANYbotics' Dr. Péter
 * Fankhauser segment). ~50.6s fair-use commentary excerpt with
 * definition-card commentary layer. Headline leads with the raw newsworthy
 * claim, not the speaker's name — neither Fankhauser nor ANYbotics is a
 * recognizable name to a scrolling viewer, per the 2026-07-29 refinement to
 * the headline convention (docs/CLIP_LANE_WORKFLOW.md).
 */
import "react";
import React from "react";
import { staticFile } from "remotion";
import { ClipLaneVideoWithOutro } from "./components/clip-lane-outro";
import words from "../public/audio/clip-lane/anybotics-robot-dogs-words.json";

export const FPS = 30;
export const DURATION = 1519;

const LINES = [
  "Clearly, China has done demonstrations of these same type",
  "of, you know, four-legged robots with guns on them.",
  "And obviously with AI, these Terminator scenarios are here.",
  "Yeah, they're being built in China already. Yeah, we've",
  "seen drones on the battlefield in Ukraine. Norway is",
  "not far away from Russia. It's it's not that",
  "close, but it's not that far away either. How",
  "do you think about the fact that communist countries",
  "are building these robots that have weapons on them?",
  "Yeah, I personally don't like it. I hate it.",
  "I think it's concerned, right? I mean, as an",
  "engineer, you should have pride, right, to build technology",
  "for good. Defense is one part. The active attack,",
  "putting a gun on it, it's just risky. These",
  "technologies getting mature, but they're not that mature that",
  "you would put somebody else in in harm's way.",
  "Yeah,",
];

export const ClipAnyboticsRobotDogs: React.FC = () => (
  <ClipLaneVideoWithOutro
    videoSrc={staticFile("video/clip-lane/anybotics-robot-dogs.mp4")}
    headline={
      <>
        CHINA IS ARMING ROBOT DOGS WITH GUNS — <span style={{ color: "#ff5a1f" }}>A ROBOTICS CEO REACTS</span>
      </>
    }
    lines={LINES}
    wordTimings={words}
    durationInFrames={DURATION}
    fps={FPS}
    speakers={[
      { name: "Dr. Péter Fankhauser", role: "CEO", company: "ANYbotics", showAtSeconds: 0.4 },
    ]}
    definitionCard={{ term: "TERMINATOR RISK", def: "China has already built four-legged robots armed with guns — ANYbotics' CEO says arming them is 'just risky'", startSeconds: 3, durationSeconds: 13 }}
    sourceLabel="SOURCE: ALL-IN PODCAST · YOUTUBE"
    endCardOnly
  />
);
