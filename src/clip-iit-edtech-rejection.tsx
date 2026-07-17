/**
 * Y Combinator clip-lane batch #4 (Giga ML). Source: "Why Two IIT Engineers
 * Turned Down $550K Jobs To Build A Startup" (Y Combinator, Varun),
 * https://youtu.be/2Ap1dnv-GXA. ~21.3s fair-use commentary excerpt - the
 * video's own cold open.
 *
 * Note: fixed whisper mis-hears at display-text level only (word
 * count/timing untouched): "XYZ" -> "YC", "Hudge" -> "Harj" (YC's Harj
 * Taggar, both instances), "get him" -> "get in".
 */
import "react";
import React from "react";
import { staticFile } from "remotion";
import { ClipLaneVideoWithOutro } from "./components/clip-lane-outro";
import words from "../public/audio/clip-lane/iit-edtech-rejection-words.json";

export const FPS = 30;
export const DURATION = Math.round(21.3 * FPS);

const LINES = [
  "prepared for anything. I mean I",
  "prepped so much for the interview",
  "that I chatted with a lot",
  "of YC interview founders etc they",
  "all told me what's your idea",
  "what's your time and everything but",
  "Harj didn't ask about any of",
  "those things and I thought genuinely",
  "interview went like so horrible that",
  "we are not gonna get in.",
  "Harj told us you guys are",
  "really good engineers just pick something",
  "else and work on it.",
];

export const ClipIitEdtechRejection: React.FC = () => (
  <ClipLaneVideoWithOutro
    videoSrc={staticFile("video/clip-lane/iit-edtech-rejection.mp4")}
    headline={
      <>
        YC TOLD THEM THEIR STARTUP IDEA WAS <span style={{ color: "#ff5a1f" }}>DEAD ON ARRIVAL</span>
      </>
    }
    lines={LINES}
    wordTimings={words}
    durationInFrames={DURATION}
    fps={FPS}
    sourceLabel="SOURCE: Y COMBINATOR · YOUTUBE"
  />
);
