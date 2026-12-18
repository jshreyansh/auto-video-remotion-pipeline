/**
 * Clip-lane, 2026-07-20. Source: "Abundance vs Scarcity: We Built 20
 * Brands With 30 Strangers In 90 Days | The Foundery", Nikhil Kamath,
 * https://youtu.be/JppIFIKz7uA (excerpt ~12:43-13:11, direct continuation
 * of the comeback moment). ~27.9s fair-use commentary excerpt with
 * definition-card commentary layer naming the concept KB is describing —
 * added context, not just captioning.
 */
import "react";
import React from "react";
import { staticFile } from "remotion";
import { ClipLaneVideoWithOutro } from "./components/clip-lane-outro";
import words from "../public/audio/clip-lane/foundery-philosophical-high-words.json";

export const FPS = 30;
export const DURATION = Math.round(27.92 * FPS);

const LINES = [
  "the previous peak to feel",
  "that capitalistic high? I think",
  "you lose the idea of",
  "capitalistic high because you become",
  "philosophical after you lose after",
  "you lose a lot. Mhm.",
  "So I think philosophically I",
  "think for me creating anything",
  "new is a good high.",
  "So for us for me",
  "in a way for us",
  "I would say foundry is",
  "a very big high in",
  "sense of uh creating a",
  "new idea and giving it",
  "to life",
];

export const ClipFounderyPhilosophicalHigh: React.FC = () => (
  <ClipLaneVideoWithOutro
    videoSrc={staticFile("video/clip-lane/foundery-philosophical-high.mp4")}
    headline={
      <>
        AFTER LOSING EVERYTHING, KB SAYS HE LOST SOMETHING ELSE TOO: <span style={{ color: "#ff5a1f" }}>THE NEED FOR A "CAPITALISTIC HIGH"</span>
      </>
    }
    lines={LINES}
    wordTimings={words}
    durationInFrames={DURATION}
    fps={FPS}
    speakers={[
      { name: "Kishore Biyani", role: "Founder", company: "Future Group", showAtSeconds: 0.3 },
    ]}
    definitionCard={{ term: "CAPITALISTIC HIGH", def: "The rush of winning bigger each time — until loss resets it", startSeconds: 3.0, durationSeconds: 10.0 }}
    sourceLabel="SOURCE: NIKHIL KAMATH · YOUTUBE"
  />
);
