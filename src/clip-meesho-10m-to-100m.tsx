/**
 * Y Combinator clip-lane batch #2 (Meesho). Source: "How Meesho Became
 * India's Biggest Shopping App" (Y Combinator, Vidit Aatrey),
 * https://youtu.be/49L8lVe_PVo. ~23s fair-use commentary excerpt.
 *
 * Note: fixed one whisper mis-hear at display-text level only (word
 * count/timing untouched): "MEU" -> "MAU" (Monthly Active Users).
 */
import "react";
import React from "react";
import { staticFile } from "remotion";
import { ClipLaneVideo } from "./components/clip-lane-template";
import words from "../public/audio/clip-lane/meesho-10m-to-100m-words.json";

export const FPS = 30;
export const DURATION = Math.round(23.8 * FPS);

const LINES = [
  "We used to have 10 million",
  "users as a set of our",
  "app which was built for these",
  "social sellers. Five months later, we",
  "had 100 million MAU. So 100",
  "million consumers were coming to our",
  "app. So that's why I believe",
  "that about 100 million people were",
  "buying or at least viewing a",
  "product via this because all they",
  "moved here in just five months.",
  "And I think now when you",
  "look back...",
];

export const ClipMeesho10mTo100m: React.FC = () => (
  <ClipLaneVideo
    videoSrc={staticFile("video/clip-lane/meesho-10m-to-100m.mp4")}
    headline={
      <>
        MEESHO WENT FROM <span style={{ color: "#ff5a1f" }}>10 MILLION TO 100 MILLION USERS</span> IN 5 MONTHS
      </>
    }
    lines={LINES}
    wordTimings={words}
    durationInFrames={DURATION}
    fps={FPS}
    sourceLabel="SOURCE: Y COMBINATOR · YOUTUBE"
  />
);
