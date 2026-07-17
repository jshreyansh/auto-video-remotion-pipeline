/**
 * Stanford CS153 Clip Lane #3. Source: "Stanford CS153 Frontier Systems |
 * Scale, AGI, and the Future of Everything" (Stanford Online),
 * https://www.youtube.com/watch?v=F_7M4Hc-usM, 41:10 total. ~57s fair-use
 * commentary excerpt (~2.3% of source) per docs/CLIP_LANE_WORKFLOW.md -
 * Sam Altman's analogy between how electricity companies had to market
 * a scary new utility a century ago, and how AI companies need to find
 * their own version of that pitch today. Picked as the historical-analogy
 * / explainer entry, next to the comedic, origin-story, wow-fact, and
 * futurist-prediction clips.
 */
import "react";
import React from "react";
import { staticFile } from "remotion";
import { ClipLaneVideo } from "./components/clip-lane-template";
import words from "../public/audio/clip-lane/stanford-clip3-words.json";

export const FPS = 30;
export const DURATION = Math.round(57.02 * FPS);

const LINES = [
  "world. But I was recently looking at what",
  "happened when electricity became a utility.",
  "And it's a good analogy for many reasons.",
  "It's imperfect, of course, too. But the electricity",
  "companies, at least the ones I could find",
  "information about, they didn't talk about selling electricity",
  "because no one knew what that was or",
  "why they wanted it. It sounds like very",
  "scary. It's this thing that's like going to",
  "come into your house and it can kill",
  "you. And it's like, here's some way.",
  "And, you know, it feels sort of very",
  "different than the world before. And maybe they",
  "tried to sell electricity or market electricity first.",
  "I don't know. But in any case, that",
  "didn't work. And then what they started marketing,",
  "selling to people was light at night.",
  "You know, we are going to, what you",
  "are getting from us is not electricity.",
  "It's light at night. By the way, you",
  "can use the same thing that lets you",
  "get light for all these other things.",
  "But people are like, well, why would I",
  "want that? And I'm like, well, you know,",
  "it'll wash your clothes for you someday.",
  "And I don't know it won't.",
  "I can't, that's too far of a jump",
  "for me. All right. So",
];

export const ClipStanfordElectricity: React.FC = () => (
  <ClipLaneVideo
    videoSrc={staticFile("video/clip-lane/stanford-clip3.mp4")}
    headline={
      <>
        THE 100-YEAR-OLD SALES TRICK SAM ALTMAN SAYS AI NEEDS TO <span style={{ color: "#ff5a1f" }}>COPY</span>
      </>
    }
    lines={LINES}
    wordTimings={words}
    durationInFrames={DURATION}
    fps={FPS}
    sourceLabel="SOURCE: STANFORD ONLINE · YOUTUBE"
  />
);
