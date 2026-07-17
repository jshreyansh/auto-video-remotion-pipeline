/**
 * Stanford CS153 Clip Lane #5. Source: "Stanford CS153 Frontier Systems |
 * Scale, AGI, and the Future of Everything" (Stanford Online),
 * https://www.youtube.com/watch?v=F_7M4Hc-usM, 41:10 total. Two
 * non-contiguous ~24s/~36s ranges (jump cut), ~60s total fair-use
 * commentary excerpt (~2.4% of source) per docs/CLIP_LANE_WORKFLOW.md -
 * Sam Altman's fork between AI power staying concentrated in a handful of
 * companies versus becoming widely democratized, and his 80% probability
 * on the democratic path. Picked as the futurist-prediction closer for
 * the batch, next to the comedic, origin-story, historical-analogy, and
 * wow-fact clips.
 */
import "react";
import React from "react";
import { staticFile } from "remotion";
import { ClipLaneVideo } from "./components/clip-lane-template";
import words from "../public/audio/clip-lane/stanford-clip5-words.json";

export const FPS = 30;
export const DURATION = Math.round(60.06 * FPS);

const LINES = [
  "One that feels very important is like how",
  "much is this technology going to be very",
  "widely democratized versus how much is it going",
  "to sit in a few companies?",
  "I think a world, there are all of",
  "these reasons why you could imagine the default",
  "is that this gets concentrated to a few",
  "companies and they become like, you know, a",
  "significant fraction of the wealth on earth.",
  "And I think that will be a big",
  "fork and it's very important and I encourage",
  "all of you in your careers to push",
  "hard that this is a technology.",
  "It can bring us an incredible sci-fi future.",
  "Life can be unbelievably much better.",
  "We are going to incur some risk to",
  "get there. But the risk of keeping this",
  "concentrated in a handful of companies, even though",
  "we would be one of these companies is",
  "not something you should tolerate. So I think",
  "that will be a big fork in terms",
  "of probability. I think it's, the world should",
  "have such an interest in it happening this",
  "way that I think it's like 80% we",
  "end up on the democratic path.",
];

export const ClipStanfordPower: React.FC = () => (
  <ClipLaneVideo
    videoSrc={staticFile("video/clip-lane/stanford-clip5.mp4")}
    headline={
      <>
        SAM ALTMAN PUTS A NUMBER ON WHO WILL <span style={{ color: "#ff5a1f" }}>CONTROL AI</span>
      </>
    }
    lines={LINES}
    wordTimings={words}
    durationInFrames={DURATION}
    fps={FPS}
    sourceLabel="SOURCE: STANFORD ONLINE · YOUTUBE"
  />
);
