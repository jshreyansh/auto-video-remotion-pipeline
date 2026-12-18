/**
 * Clip-lane batch, 2026-07-23. Source: "Building a Company in Stealth |
 * Travis Kalanick with a16z", https://youtu.be/z6gH_v0buUc (excerpt
 * ~28:55-29:37). ~42.1s fair-use commentary excerpt with definition-card
 * commentary layer. Per user direction this batch skips the standard
 * outro CTA narration/chips (endCardOnly) — just the gradient + end-card
 * text, no voiceover.
 */
import "react";
import React from "react";
import { staticFile } from "remotion";
import { ClipLaneVideoWithOutro } from "./components/clip-lane-outro";
import words from "../public/audio/clip-lane/kalanick-food_computer-words.json";

export const FPS = 30;
export const DURATION = 1262;

const LINES = [
  "will robotics I start with a really easy question.",
  "In 20 years, will people be cooking food regularly?",
  "And there will be a suite of robotics that",
  "basically will make higher quality meals.",
  "Uh like there just they will be doing a",
  "better job than any of us could do.",
  "And I think most people especially those in the",
  "robotics space be like of course that's obvious that",
  "that's going to happen. And you're like in 20",
  "years are we going to have I call them",
  "autonomous burritos like boxes on wheels that hold food",
  "at temperature that come to your house?",
  "Yes. Everybody will say yes absolutely.",
  "We see Waymos cruising around all the already.",
  "We just need a very",
];

export const ClipKalanickFoodComputer: React.FC = () => (
  <ClipLaneVideoWithOutro
    videoSrc={staticFile("video/clip-lane/kalanick-food_computer.mp4")}
    headline={
      <>
        KALANICK'S NEXT BET: <span style={{ color: "#ff5a1f" }}>AUTONOMOUS BURRITOS</span>
      </>
    }
    lines={LINES}
    wordTimings={words}
    durationInFrames={DURATION}
    fps={FPS}
    speakers={[
      { name: "Travis Kalanick", role: "Co-Founder & Former CEO", company: "Uber", showAtSeconds: 0.4 },
    ]}
    definitionCard={{ term: '"INTERNET FOOD COURT"', def: "Robotic kitchens + robotic couriers, aimed at grocery-store prices within 20 years", startSeconds: 25, durationSeconds: 12 }}
    sourceLabel='SOURCE: A16Z · "BUILDING A COMPANY IN STEALTH" · YOUTUBE'
    endCardOnly
  />
);
