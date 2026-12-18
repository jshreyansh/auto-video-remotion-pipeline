/**
 * Clip-lane, 2026-07-19. Source: "Elon Musk on the Early Days of Tesla:
 * Interview Part 1", Tesla Owners Silicon Valley,
 * https://www.youtube.com/watch?v=AeeeEDSekG8 (excerpt ~33:21-34:09).
 * ~47.4s fair-use commentary excerpt with definition-card commentary
 * layer summarizing the compounding crises named in the clip — added
 * framing, not just captioning.
 */
import "react";
import React from "react";
import { staticFile } from "remotion";
import { ClipLaneVideoWithOutro } from "./components/clip-lane-outro";
import words from "../public/audio/clip-lane/musk-pure-hell-words.json";

export const FPS = 30;
export const DURATION = Math.round(47.416 * FPS);

const LINES = [
  "partway through that year SpaceX",
  "had failed its third launch",
  "and I only ever thought",
  "we had enough money for",
  "three launches so we're zero",
  "for three launches with SpaceX",
  "my marriage was falling apart",
  "so I'm getting divorced the",
  "financing round is falling apart",
  "and we're nowhere near production",
  "and we have the Great",
  "Recession yeah good times worse",
  "than that perfect storm man",
  "yeah extremely brutal say the",
  "least the lowest of the",
  "lows so then that was",
  "pure hell",
];

export const ClipMuskPureHell: React.FC = () => (
  <ClipLaneVideoWithOutro
    videoSrc={staticFile("video/clip-lane/musk-pure-hell.mp4")}
    headline={
      <>
        2008: THE YEAR THAT NEARLY <span style={{ color: "#ff5a1f" }}>KILLED TESLA, SPACEX, AND ELON'S MARRIAGE</span>
      </>
    }
    lines={LINES}
    wordTimings={words}
    durationInFrames={DURATION}
    fps={FPS}
    speakers={[
      { name: "Elon Musk", role: "Co-founder & CEO", company: "Tesla, SpaceX", showAtSeconds: 0.3 },
    ]}
    definitionCard={{ term: "2008", def: "3rd SpaceX failure, divorce, recession, Tesla near bankrupt", startSeconds: 34.0, durationSeconds: 12.0 }}
    sourceLabel="SOURCE: TESLA OWNERS SILICON VALLEY · YOUTUBE"
  />
);
