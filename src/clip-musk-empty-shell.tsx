/**
 * Clip-lane, 2026-07-19. Source: "Elon Musk on the Early Days of Tesla:
 * Interview Part 1", Tesla Owners Silicon Valley,
 * https://www.youtube.com/watch?v=AeeeEDSekG8 (excerpt ~19:52-20:20).
 * ~27.3s fair-use commentary excerpt with definition-card commentary
 * layer contextualizing which company/moment he's describing — added
 * framing, not just captioning.
 */
import "react";
import React from "react";
import { staticFile } from "remotion";
import { ClipLaneVideoWithOutro } from "./components/clip-lane-outro";
import words from "../public/audio/clip-lane/musk-empty-shell-words.json";

export const FPS = 30;
export const DURATION = Math.round(27.3 * FPS);

const LINES = [
  "had there were no employees",
  "there were no offices there",
  "was no IP there was",
  "no nothing literally nothing there",
  "was no nothing you would",
  "call a company you said",
  "like where is the company",
  "I don't know where is",
  "it there was an empty",
  "shell corporation that had zero",
  "value and no employees no",
  "offices no designs no intellectual",
  "property no nothing",
];

export const ClipMuskEmptyShell: React.FC = () => (
  <ClipLaneVideoWithOutro
    videoSrc={staticFile("video/clip-lane/musk-empty-shell.mp4")}
    headline={
      <>
        THE COMPANY ELON "DIDN'T FOUND"? <span style={{ color: "#ff5a1f" }}>IT WAS AN EMPTY SHELL WITH ZERO EMPLOYEES</span>
      </>
    }
    lines={LINES}
    wordTimings={words}
    durationInFrames={DURATION}
    fps={FPS}
    speakers={[
      { name: "Elon Musk", role: "Co-founder & CEO", company: "Tesla, SpaceX", showAtSeconds: 0.3 },
    ]}
    definitionCard={{ term: "TESLA MOTORS, 2003", def: "No employees, no office, no IP — just an idea", startSeconds: 8.0, durationSeconds: 10.0 }}
    sourceLabel="SOURCE: TESLA OWNERS SILICON VALLEY · YOUTUBE"
  />
);
