/**
 * Clip-lane batch, 2026-07-27. Source: "Jensen Huang: The Mindset That
 * Built NVIDIA" (Y Combinator), https://youtu.be/I4B37S1dyQQ (excerpt
 * ~3:31-4:04). ~33s fair-use commentary excerpt with definition-card
 * commentary layer. Per user direction this batch skips the standard
 * outro CTA narration/chips (endCardOnly) — just the gradient + end-card
 * text, no voiceover.
 */
import "react";
import React from "react";
import { staticFile } from "remotion";
import { ClipLaneVideoWithOutro } from "./components/clip-lane-outro";
import words from "../public/audio/clip-lane/jensen-fry_textbooks-words.json";

export const FPS = 30;
export const DURATION = 992;

const LINES = [
  "not only did we choose the wrong technology we",
  "didn't know how to do it the right way.",
  "And so so that that was a big day",
  "for me. I had a couple of couple of",
  "$60 you know a couple of $100 in my",
  "pocket and so I went down to Fry's and",
  "I bought three textbooks. And and the textbooks was",
  "about OpenGL and how to design uh pipelines.",
  "I brought it back to the company and gave",
  "it to the engineers, and here we are.",
  "Uh we reinvented computer graphics, we're the world leader",
  "in modern computer graphics, we invented most of the",
  "major breakthroughs in the last 25 years.",
];

export const ClipJensenFryTextbooks: React.FC = () => (
  <ClipLaneVideoWithOutro
    videoSrc={staticFile("video/clip-lane/jensen-fry_textbooks.mp4")}
    headline={
      <>
        NVIDIA'S ENTIRE TECHNOLOGY CAME FROM <span style={{ color: "#ff5a1f" }}>3 TEXTBOOKS</span> AT A STORE
      </>
    }
    lines={LINES}
    wordTimings={words}
    durationInFrames={DURATION}
    fps={FPS}
    speakers={[
      { name: "Jensen Huang", role: "Founder & CEO", company: "NVIDIA", showAtSeconds: 0.4 },
    ]}
    definitionCard={{ term: "$100 IN HIS POCKET", def: "What Jensen Huang says he had on him the day he bought the 3 textbooks that rebuilt NVIDIA's technology from scratch", startSeconds: 4, durationSeconds: 12 }}
    sourceLabel='SOURCE: Y COMBINATOR · "STARTUP SCHOOL" · YOUTUBE'
    endCardOnly
  />
);
