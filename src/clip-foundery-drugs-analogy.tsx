/**
 * Clip-lane, 2026-07-20. Source: "Abundance vs Scarcity: We Built 20
 * Brands With 30 Strangers In 90 Days | The Foundery", Nikhil Kamath,
 * https://youtu.be/JppIFIKz7uA (excerpt ~70:13-71:09, "What actually
 * drives Nikhil" chapter). ~55.9s fair-use commentary excerpt with
 * definition-card commentary layer naming the psychological mechanism
 * he's describing — added context, not just captioning.
 */
import "react";
import React from "react";
import { staticFile } from "remotion";
import { ClipLaneVideoWithOutro } from "./components/clip-lane-outro";
import words from "../public/audio/clip-lane/foundery-drugs-analogy-words.json";

export const FPS = 30;
export const DURATION = Math.round(55.92 * FPS);

const LINES = [
  "the sense you're young you're",
  "healthy have all the fame",
  "uh and you have all",
  "the capital in the world",
  "and whenever I see you",
  "I just feel what is",
  "something that you want to",
  "figure out Because to the",
  "young folks outside your life",
  "feels sorted boss. What are",
  "what's what's your out you",
  "know flaw? What is something",
  "that you aspire for what",
  "makes you do things? So",
  "for example you're doing this",
  "genuinely why you are doing",
  "this genuine answer. All of",
  "the things that you mention",
  "are like drugs. The more",
  "you consume of a drug,",
  "the more drugs you need",
  "to get high. So, I'm",
  "on that path. You asked",
  "for candid genuine answer I",
  "gave you. So, are you",
  "chasing capital? Are you chasing",
  "fame? They're all highs",
];

export const ClipFounderyDrugsAnalogy: React.FC = () => (
  <ClipLaneVideoWithOutro
    videoSrc={staticFile("video/clip-lane/foundery-drugs-analogy.mp4")}
    headline={
      <>
        NIKHIL KAMATH ON FAME AND MONEY: <span style={{ color: "#ff5a1f" }}>"ALL OF IT IS LIKE DRUGS"</span>
      </>
    }
    lines={LINES}
    wordTimings={words}
    durationInFrames={DURATION}
    fps={FPS}
    speakers={[
      { name: "Nikhil Kamath", role: "Co-founder", company: "Zerodha, Gruhas", showAtSeconds: 0.3 },
    ]}
    definitionCard={{ term: "HEDONIC ADAPTATION", def: "The more of a high you get, the more you need to feel it again", startSeconds: 30.0, durationSeconds: 12.0 }}
    sourceLabel="SOURCE: NIKHIL KAMATH · YOUTUBE"
  />
);
