/**
 * Clip-lane, 2026-07-20. Source: "Abundance vs Scarcity: We Built 20
 * Brands With 30 Strangers In 90 Days | The Foundery", Nikhil Kamath,
 * https://youtu.be/JppIFIKz7uA (excerpt ~73:43-74:24, "Social mobility
 * and India's bubbles" chapter). ~25.3s fair-use commentary excerpt,
 * built from two concatenated segments of the same continuous exchange
 * (the messy overlapping crosstalk in between was cut, not the content
 * itself) with a definition-card layer identifying the actual speaker,
 * a cohort founder — not one of the three hosts, confirmed via an
 * on-screen name tag in the source video.
 */
import "react";
import React from "react";
import { staticFile } from "remotion";
import { ClipLaneVideoWithOutro } from "./components/clip-lane-outro";
import words from "../public/audio/clip-lane/foundery-rich-kid-words.json";

export const FPS = 30;
export const DURATION = Math.round(25.32 * FPS);

const LINES = [
  "Is it cool for rich",
  "rich people rich kids to",
  "pretend like they're not rich",
  "in society generally I don't",
  "know if it's looked down",
  "upon, but more it's like,",
  "oh, this person hasn't earned",
  "it. It's been given, right?",
  "Like it's that entire assumption",
  "that hard work is out",
  "of the picture. You've just",
  "been handed it. Which is",
  "fair in a sense. I",
  "think like the it's fair",
  "if that's the life you're",
  "living. But it it will",
  "not be that case if",
  "that's not the life you're",
  "living. So",
];

export const ClipFounderyRichKid: React.FC = () => (
  <ClipLaneVideoWithOutro
    videoSrc={staticFile("video/clip-lane/foundery-rich-kid.mp4")}
    headline={
      <>
        "IS IT COOL FOR RICH KIDS TO PRETEND THEY'RE NOT RICH?" <span style={{ color: "#ff5a1f" }}>A FOUNDER ANSWERS HONESTLY</span>
      </>
    }
    lines={LINES}
    wordTimings={words}
    durationInFrames={DURATION}
    fps={FPS}
    speakers={[
      { name: "Udai Chopra", role: "Co-founder", company: "Good Club", showAtSeconds: 5.5 },
    ]}
    definitionCard={{ term: "THE PRIVILEGE QUESTION", def: "Inherited wealth vs. earned wealth — a live debate in the room", startSeconds: 10.0, durationSeconds: 10.0 }}
    sourceLabel="SOURCE: NIKHIL KAMATH · YOUTUBE"
  />
);
