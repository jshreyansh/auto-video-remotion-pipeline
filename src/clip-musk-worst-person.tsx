/**
 * Clip-lane, 2026-07-19. Source: "Elon Musk on the Early Days of Tesla:
 * Interview Part 1", Tesla Owners Silicon Valley,
 * https://www.youtube.com/watch?v=AeeeEDSekG8 (excerpt ~15:26-15:46).
 * ~19.7s fair-use commentary excerpt with definition-card commentary
 * layer identifying who "the worst person" refers to (Martin Eberhard,
 * Tesla's ousted first CEO) — added context, not just captioning.
 */
import "react";
import React from "react";
import { staticFile } from "remotion";
import { ClipLaneVideoWithOutro } from "./components/clip-lane-outro";
import words from "../public/audio/clip-lane/musk-worst-person-words.json";

export const FPS = 30;
export const DURATION = Math.round(19.72 * FPS);

const LINES = [
  "has engaged in a Non-Stop",
  "campaign to try to effectively",
  "gain sole credit for Tesla",
  "for himself and he's the",
  "worst person I have ever",
  "worked with and that is",
  "saying something okay I've worked",
  "with some real okay so",
  "for somebody to be the",
  "worst person I ever worked",
  "with by far yeah that's",
  "not easy is what I'm",
  "saying",
];

export const ClipMuskWorstPerson: React.FC = () => (
  <ClipLaneVideoWithOutro
    videoSrc={staticFile("video/clip-lane/musk-worst-person.mp4")}
    headline={
      <>
        ELON CALLS OUT HIS CO-FOUNDER: <span style={{ color: "#ff5a1f" }}>"THE WORST PERSON I'VE EVER WORKED WITH"</span>
      </>
    }
    lines={LINES}
    wordTimings={words}
    durationInFrames={DURATION}
    fps={FPS}
    speakers={[
      { name: "Elon Musk", role: "Co-founder & CEO", company: "Tesla, SpaceX", showAtSeconds: 0.3 },
    ]}
    definitionCard={{ term: "MARTIN EBERHARD", def: "Tesla's first CEO — ousted by the board in 2007", startSeconds: 6.5, durationSeconds: 10.0 }}
    sourceLabel="SOURCE: TESLA OWNERS SILICON VALLEY · YOUTUBE"
  />
);
