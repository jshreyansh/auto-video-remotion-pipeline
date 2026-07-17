/**
 * Y Combinator clip-lane batch #2 (Meesho). Source: "How Meesho Became
 * India's Biggest Shopping App" (Y Combinator, Vidit Aatrey),
 * https://youtu.be/49L8lVe_PVo. ~25s fair-use commentary excerpt.
 */
import "react";
import React from "react";
import { staticFile } from "remotion";
import { ClipLaneVideo } from "./components/clip-lane-template";
import words from "../public/audio/clip-lane/meesho-killed-business-words.json";

export const FPS = 30;
export const DURATION = Math.round(25.6 * FPS);

const LINES = [
  "And actually there were a lot",
  "of other companies who were playing,",
  "who had a similar product to",
  "us back then in 2021. And",
  "none of them ever pivoted and",
  "none of them are known anymore.",
  "Most, all of them have shut",
  "down. They got acquired or shut",
  "down. They had some kind of",
  "like selling on WhatsApp type of",
  "thing. Yes, because a lot of",
  "our clones had come up. So",
  "they're running that business. But as",
  "I said, it's hard. It's hard",
  "to kill your existing business and",
  "start a new one. We did",
  "it.",
];

export const ClipMeeshoKilledBusiness: React.FC = () => (
  <ClipLaneVideo
    videoSrc={staticFile("video/clip-lane/meesho-killed-business.mp4")}
    headline={
      <>
        <span style={{ color: "#ff5a1f" }}>EVERY ONE OF MEESHO'S CLONES</span> IS DEAD — HERE'S WHY THEY SURVIVED
      </>
    }
    lines={LINES}
    wordTimings={words}
    durationInFrames={DURATION}
    fps={FPS}
    sourceLabel="SOURCE: Y COMBINATOR · YOUTUBE"
  />
);
