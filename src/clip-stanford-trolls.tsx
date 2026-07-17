/**
 * Stanford CS153 Clip Lane #1. Source: "Stanford CS153 Frontier Systems |
 * Scale, AGI, and the Future of Everything" (Stanford Online),
 * https://www.youtube.com/watch?v=F_7M4Hc-usM, 41:10 total. ~47s fair-use
 * commentary excerpt (~1.9% of source) per docs/CLIP_LANE_WORKFLOW.md -
 * Sam Altman on the "Twitter trolls" who spent years saying AI scaling
 * wouldn't work, and why he doesn't even enjoy being proven right anymore.
 * Picked as the comedic/petty entry in the batch, next to the origin-story,
 * historical-analogy, wow-fact, and futurist-prediction clips.
 */
import "react";
import React from "react";
import { staticFile } from "remotion";
import { ClipLaneVideo } from "./components/clip-lane-template";
import words from "../public/audio/clip-lane/stanford-clip1-words.json";

export const FPS = 30;
export const DURATION = Math.round(47.0 * FPS);

const LINES = [
  "It doesn't get annoying to be the I",
  "told you so guy, no, I mean There",
  "are these like Twitter trolls that you know",
  "for years have just been like it's not",
  "gonna work It's not gonna work.",
  "This is so dumb like, you know, this",
  "is the fraud This company is gonna fail",
  "this research approach is gonna fail and I",
  "used to get more bothered by them But",
  "I don't even like feel the I told",
  "you so at this point. It's like, you",
  "were just here. You're still going on about",
  "it. The data is quite strong on our",
  "side. I don't even be that fun to",
  "say I told you so and also the",
  "fact that you're like still saying we're wrong",
  "It doesn't really bother me. I think there's",
  "that kind of move on There's that saying",
  "that like insanity is doing the same thing",
  "over and over again when presented with data",
  "That is not working and they keep repeating",
  "that and in a sense. It's it's it's",
  "a form of insanity. I think",
];

export const ClipStanfordTrolls: React.FC = () => (
  <ClipLaneVideo
    videoSrc={staticFile("video/clip-lane/stanford-clip1.mp4")}
    headline={
      <>
        WHY HE STOPPED SAYING <span style={{ color: "#ff5a1f" }}>"I TOLD YOU SO"</span> TO AI SKEPTICS
      </>
    }
    lines={LINES}
    wordTimings={words}
    durationInFrames={DURATION}
    fps={FPS}
    sourceLabel="SOURCE: STANFORD ONLINE · YOUTUBE"
  />
);
