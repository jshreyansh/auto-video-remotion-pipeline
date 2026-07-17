/**
 * Y Combinator clip-lane batch #3 (Emergent). Source: "Emergent: How Six
 * Months of Tinkering Led To A $100M ARR Company" (Y Combinator, Mukund Jha),
 * https://youtu.be/yyXCQHX55N4. ~24s fair-use commentary excerpt (about
 * his earlier company Dunzo).
 */
import "react";
import React from "react";
import { staticFile } from "remotion";
import { ClipLaneVideoWithOutro } from "./components/clip-lane-outro";
import words from "../public/audio/clip-lane/emergent-87-companies-words.json";

export const FPS = 30;
export const DURATION = Math.round(24.0 * FPS);

const LINES = [
  "applicable here as well, is we",
  "picked up to solve the hard",
  "problems. When we started Dunzo, there",
  "were about 87 companies, which were",
  "doing exactly the same thing, right?",
  "Because we had, it was very",
  "simple, you could just WhatsApp us",
  "and we would, you know, we",
  "were kind of like a concierge",
  "on WhatsApp. So it was super",
  "easy to get started. But I",
  "think the hard part was the",
  "last mine, like how do you",
  "sort of really make sure the",
  "end consumer actually gets the product.",
];

export const ClipEmergent87Companies: React.FC = () => (
  <ClipLaneVideoWithOutro
    videoSrc={staticFile("video/clip-lane/emergent-87-companies.mp4")}
    headline={
      <>
        <span style={{ color: "#ff5a1f" }}>87 COMPANIES</span> WERE DOING WHAT HE DID — HE WON ANYWAY
      </>
    }
    lines={LINES}
    wordTimings={words}
    durationInFrames={DURATION}
    fps={FPS}
    sourceLabel="SOURCE: Y COMBINATOR · YOUTUBE"
  />
);
