/**
 * Y Combinator clip-lane batch #4 (Giga ML). Source: "Why Two IIT Engineers
 * Turned Down $550K Jobs To Build A Startup" (Y Combinator, Varun),
 * https://youtu.be/2Ap1dnv-GXA. ~21.2s fair-use commentary excerpt - ties
 * directly to the video's own title (rejected high-paying job offers).
 *
 * Note: fixed whisper mis-hears at display-text level only (word
 * count/timing untouched): "boards" -> "boats" (both instances, "burning
 * the boats" is the actual idiom), "injected" -> "rejected".
 */
import "react";
import React from "react";
import { staticFile } from "remotion";
import { ClipLaneVideoWithOutro } from "./components/clip-lane-outro";
import words from "../public/audio/clip-lane/iit-burning-boats-words.json";

export const FPS = 30;
export const DURATION = Math.round(21.2 * FPS);

const LINES = [
  "Getting started on trying to sell",
  "the thing, just getting started and",
  "jumping the thing and burning the",
  "boats is a good thing to",
  "start. It is only like really",
  "valuable and things get really real",
  "if you burn the boats. That's",
  "when I really felt because we",
  "know that when the company was",
  "not working, me and my co",
  "-founder were thinking, oh my god,",
  "we rejected all the job offers,",
  "what are we going to do?",
  "It actually forces you to make...",
];

export const ClipIitBurningBoats: React.FC = () => (
  <ClipLaneVideoWithOutro
    videoSrc={staticFile("video/clip-lane/iit-burning-boats.mp4")}
    headline={
      <>
        THEY <span style={{ color: "#ff5a1f" }}>TURNED DOWN $550K JOBS</span> — THEN PANICKED WHEN IT WASN'T WORKING
      </>
    }
    lines={LINES}
    wordTimings={words}
    durationInFrames={DURATION}
    fps={FPS}
    sourceLabel="SOURCE: Y COMBINATOR · YOUTUBE"
  />
);
