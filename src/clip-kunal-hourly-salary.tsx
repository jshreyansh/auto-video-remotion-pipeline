/**
 * Kunal Shah Clip Lane #2. Source: "Kunal Shah on winning in India,
 * second-order thinking, the philosophy of startups, and more" (Lenny's
 * Podcast), https://www.youtube.com/watch?v=EgBOVDzUUAA, 78:57 total.
 * ~68s fair-use commentary excerpt (~1.4% of source) per
 * docs/CLIP_LANE_WORKFLOW.md - two non-contiguous source ranges
 * (the "never paid hourly" hook, then the "no word for efficiency"
 * payoff ~54s later), jump-cut past a personal tangent in between.
 * Picked for the cultural-surprise angle - a specific, almost
 * unbelievable claim about language and time, distinct in register
 * from the tactical framework and philosophical clips in this batch.
 */
import "react";
import React from "react";
import { staticFile } from "remotion";
import { ClipLaneVideo } from "./components/clip-lane-template";
import words from "../public/audio/clip-lane/kunal-clip2-words.json";

export const FPS = 30;
export const DURATION = Math.round(67.92 * FPS);

const LINES = [
  "So one of the things you",
  "will notice then is that no",
  "Indian has ever been paid an",
  "hourly salary in their entire life.",
  "So when you are not paid",
  "an hourly salary, the concept of",
  "time is not the same. And",
  "then the concept of time is",
  "not same. Paying for time is",
  "hard to do. And therefore, you'll",
  "see a lot of Indians who",
  "make, let's say, I don't know,",
  "maybe $100 an hour, still spend",
  "an hour to send $10 on",
  "a flight ticket, because that's what",
  "it is. And if you, by",
  "the way, discuss that with many",
  "of the Indians in the West",
  "Hall, so you'll realize that this",
  "is a common joke that they",
  "will still fight for the $10",
  "because the value of time is",
  "something that is harder to get",
  "used to, unless from your childhood,",
  "the unit of time was moved",
  "smaller and smaller. That is really",
  "interesting. And you're saying that comes",
  "from just the fact that people",
  "never get paid hourly. It's always",
  "a salary, and so people don't",
  "break down. The value in time,",
  "like many Indian languages, do not",
  "have a word for efficiency. Wow.",
  "And that's true for many Asian",
  "languages. The word for efficiency does",
  "not exist.",
];

export const ClipKunalHourlySalary: React.FC = () => (
  <ClipLaneVideo
    videoSrc={staticFile("video/clip-lane/kunal-clip2.mp4")}
    headline={
      <>
        WHY <span style={{ color: "#ff5a1f" }}>NO INDIAN</span> HAS EVER BEEN PAID BY THE HOUR
      </>
    }
    lines={LINES}
    wordTimings={words}
    durationInFrames={DURATION}
    fps={FPS}
    sourceLabel="SOURCE: LENNY'S PODCAST · YOUTUBE"
  />
);
