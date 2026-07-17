/**
 * Y Combinator clip-lane batch #4 (Giga ML). Source: "Why Two IIT Engineers
 * Turned Down $550K Jobs To Build A Startup" (Y Combinator, Varun),
 * https://youtu.be/2Ap1dnv-GXA. ~18.9s fair-use commentary excerpt.
 *
 * Note: fixed whisper mis-hears at display-text level only (word
 * count/timing untouched): "Dodash" -> "DoorDash" (both instances), "we
 * want it" -> "we won it", "support lawyers" -> "support levers".
 */
import "react";
import React from "react";
import { staticFile } from "remotion";
import { ClipLaneVideoWithOutro } from "./components/clip-lane-outro";
import words from "../public/audio/clip-lane/iit-doordash-8people-words.json";

export const FPS = 30;
export const DURATION = Math.round(18.9 * FPS);

const LINES = [
  "leading companies that you were saying",
  "at DoorDash. We're like eight people",
  "going against this 400 % well",
  "-funded company, and we won it",
  "against them. And as you know,",
  "DoorDash is one of the massive",
  "support levers. That's when we truly",
  "like us. We realize that there's",
  "a lot of arbitrage of actually",
  "building a great product rather than",
  "a sales team.",
];

export const ClipIitDoordash8people: React.FC = () => (
  <ClipLaneVideoWithOutro
    videoSrc={staticFile("video/clip-lane/iit-doordash-8people.mp4")}
    headline={
      <>
        <span style={{ color: "#ff5a1f" }}>8 PEOPLE</span> BEAT A COMPANY WITH 4X THE FUNDING FOR DOORDASH'S CONTRACT
      </>
    }
    lines={LINES}
    wordTimings={words}
    durationInFrames={DURATION}
    fps={FPS}
    sourceLabel="SOURCE: Y COMBINATOR · YOUTUBE"
  />
);
