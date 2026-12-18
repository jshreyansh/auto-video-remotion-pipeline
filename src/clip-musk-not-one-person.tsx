/**
 * Clip-lane, 2026-07-19. Source: "Elon Musk on the Early Days of Tesla:
 * Interview Part 1", Tesla Owners Silicon Valley,
 * https://www.youtube.com/watch?v=AeeeEDSekG8 (excerpt ~39:33-39:50).
 * ~17.1s fair-use commentary excerpt with definition-card commentary
 * layer naming the generalizable leadership principle in the clip —
 * added framing, not just captioning.
 */
import "react";
import React from "react";
import { staticFile } from "remotion";
import { ClipLaneVideoWithOutro } from "./components/clip-lane-outro";
import words from "../public/audio/clip-lane/musk-not-one-person-words.json";

export const FPS = 30;
export const DURATION = Math.round(17.124 * FPS);

const LINES = [
  "you're so awesome Why didn't",
  "it succeed yeah and why",
  "did nobody leave with him",
  "yeah if somebody's awesome so",
  "they leave good people leave",
  "with them every time not",
  "one person left that's a",
  "tell right there yes all",
  "of us have left",
];

export const ClipMuskNotOnePerson: React.FC = () => (
  <ClipLaneVideoWithOutro
    videoSrc={staticFile("video/clip-lane/musk-not-one-person.mp4")}
    headline={
      <>
        ELON'S TEST FOR A BAD LEADER: <span style={{ color: "#ff5a1f" }}>DID ANYONE LEAVE WITH THEM?</span>
      </>
    }
    lines={LINES}
    wordTimings={words}
    durationInFrames={DURATION}
    fps={FPS}
    speakers={[
      { name: "Elon Musk", role: "Co-founder & CEO", company: "Tesla, SpaceX", showAtSeconds: 0.3 },
    ]}
    definitionCard={{ term: "THE LOYALTY TEST", def: "Good leaders: people follow them out the door", startSeconds: 4.5, durationSeconds: 10.0 }}
    sourceLabel="SOURCE: TESLA OWNERS SILICON VALLEY · YOUTUBE"
  />
);
