/**
 * Adam Mosseri (Instagram) on Lenny's Podcast Clip Lane #2. Source: "Adam
 * Mosseri: Building Instagram for an AI world" (Lenny's Podcast),
 * https://youtu.be/yQ_EWmtfWvQ, 68:29 total. ~40s fair-use commentary
 * excerpt (~1% of source) per docs/CLIP_LANE_WORKFLOW.md.
 *
 * Challenge-format headline per the number+challenge formula: the concrete
 * 50-posts-a-day vs. once-a-week contrast is the exact kind of specific,
 * counter-intuitive number that made the "10%" clip work.
 */
import "react";
import React from "react";
import { staticFile } from "remotion";
import { ClipLaneVideo } from "./components/clip-lane-template";
import words from "../public/audio/clip-lane/mosseri-clip2-words.json";

export const FPS = 30;
export const DURATION = Math.round(40.125 * FPS);

const LINES = [
  "One is in some of this is the",
  "tension between an individual's interests and what works",
  "when you scale it up, right?",
  "So if you do a pure chronological feed",
  "the incentive for everybody is to just post",
  "as much as possible Because it will always",
  "be at the top of everyone who follows",
  "use feed as soon as you post So",
  "what ends up happening is that the feed",
  "gets Overwhelmed with professional content with usually large",
  "company content and publishers because they get you",
  "know The New York Times can pump out",
  "50 things a day. Your your best friend",
  "won't You know, you might get one thing",
  "a week",
];

export const ClipMosseriChronologicalFeed: React.FC = () => (
  <ClipLaneVideo
    videoSrc={staticFile("video/clip-lane/mosseri-clip2.mp4")}
    headline={
      <>
        GUESS WHY THE NEW YORK TIMES POSTING <span style={{ color: "#ff5a1f" }}>50X A DAY</span> WOULD RUIN YOUR FEED
      </>
    }
    lines={LINES}
    wordTimings={words}
    durationInFrames={DURATION}
    fps={FPS}
    definitionCard={{
      term: "Chronological Feed",
      def: "Posts shown in the exact order they were posted, no ranking",
      startSeconds: 3,
      durationSeconds: 6,
    }}
    sourceLabel="SOURCE: LENNY'S PODCAST · YOUTUBE"
  />
);
