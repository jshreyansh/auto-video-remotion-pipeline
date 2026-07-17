/**
 * Y Combinator clip-lane batch #1 (Groww). Source: "Groww: If Your Customers
 * Don't Love It or Hate It, You've Already Lost" (Y Combinator, Lalit Keshre),
 * https://youtu.be/ObBAxL2dFzw. ~62s fair-use commentary excerpt (longer,
 * multi-beat explainer - within the established 20-60s+ range for
 * richer content per docs/CLIP_LANE_WORKFLOW.md).
 */
import "react";
import React from "react";
import { staticFile } from "remotion";
import { ClipLaneVideo } from "./components/clip-lane-template";
import words from "../public/audio/clip-lane/groww-ai-teamsize-words.json";

export const FPS = 30;
export const DURATION = Math.round(62.3 * FPS);

const LINES = [
  "in our world, like, you know,",
  "I call internet world as like",
  "past world, our world, how, how",
  "would you build a product, you",
  "would hire maybe engineers, let's say",
  "three engineers, then you will hire",
  "a product manager who will tell",
  "engineers what to do. And then",
  "you have to tell, okay, how",
  "should be the design, so you",
  "will hire a designer, right? And",
  "then if it is some operation",
  "involved, then you will hire operations",
  "folks. And then, oh, who will",
  "look at the P &L revenue",
  "cost and so on, so let's",
  "have a business guy and so",
  "on. So by the, like, to",
  "just to build like a startup,",
  "you have like 10, 15 people",
  "and so on, right? But now",
  "what happens? Like, now one person",
  "who thought about what needs to",
  "be built, he can sit down",
  "with some free credits, and then,",
  "you know, on Florence, like design,",
  "do product management, coding, and write",
  "some automation tasks for operations, and",
  "you are like, you know, the",
  "barrier to kind of doing something",
  "has just gone down so significantly.",
];

export const ClipGrowwAiTeamsize: React.FC = () => (
  <ClipLaneVideo
    videoSrc={staticFile("video/clip-lane/groww-ai-teamsize.mp4")}
    headline={
      <>
        AI JUST REPLACED THE <span style={{ color: "#ff5a1f" }}>10-15 PEOPLE</span> YOU NEEDED TO BUILD A STARTUP
      </>
    }
    lines={LINES}
    wordTimings={words}
    durationInFrames={DURATION}
    fps={FPS}
    sourceLabel="SOURCE: Y COMBINATOR · YOUTUBE"
  />
);
