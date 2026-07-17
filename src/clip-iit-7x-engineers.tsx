/**
 * Y Combinator clip-lane batch #4 (Giga ML). Source: "Why Two IIT Engineers
 * Turned Down $550K Jobs To Build A Startup" (Y Combinator, Varun),
 * https://youtu.be/2Ap1dnv-GXA. ~25.2s fair-use commentary excerpt.
 *
 * Note: fixed one whisper mis-hear at display-text level only (word
 * count/timing untouched): "compatible now" -> "compared to now".
 */
import "react";
import React from "react";
import { staticFile } from "remotion";
import { ClipLaneVideoWithOutro } from "./components/clip-lane-outro";
import words from "../public/audio/clip-lane/iit-7x-engineers-words.json";

export const FPS = 30;
export const DURATION = Math.round(25.2 * FPS);

const LINES = [
  "didn't exist, how many engineers do",
  "you think would be at your",
  "company versus what it currently is?",
  "Like how much, what would the",
  "company look like without all of",
  "that? I think they should be",
  "at least like six to seven",
  "times more compared now. We're relatively",
  "like a very small engineering team,",
  "it's like a very strong talent",
  "and very small engineering team. That's",
  "crazy, right? Like 7x the number",
  "of engineers you would need if",
  "you didn't have one tool, it",
  "probably costs you much less than",
  "seven times your engineering team.",
];

export const ClipIit7xEngineers: React.FC = () => (
  <ClipLaneVideoWithOutro
    videoSrc={staticFile("video/clip-lane/iit-7x-engineers.mp4")}
    headline={
      <>
        WITHOUT AI CODING TOOLS THEY'D NEED <span style={{ color: "#ff5a1f" }}>7X THE ENGINEERS</span>
      </>
    }
    lines={LINES}
    wordTimings={words}
    durationInFrames={DURATION}
    fps={FPS}
    sourceLabel="SOURCE: Y COMBINATOR · YOUTUBE"
  />
);
