/**
 * Clip-lane, 2026-07-19. Source: "Elon Musk on the Early Days of Tesla:
 * Interview Part 1", Tesla Owners Silicon Valley,
 * https://www.youtube.com/watch?v=AeeeEDSekG8 (excerpt ~43:50-44:26).
 * ~36.3s fair-use commentary excerpt with definition-card commentary
 * layer confirming the claim isn't a joke — added framing, not just
 * captioning.
 */
import "react";
import React from "react";
import { staticFile } from "remotion";
import { ClipLaneVideoWithOutro } from "./components/clip-lane-outro";
import words from "../public/audio/clip-lane/musk-barbecue-factory-words.json";

export const FPS = 30;
export const DURATION = Math.round(36.333 * FPS);

const LINES = [
  "business decisions around how to",
  "make it were which Eberhard",
  "made were terrible among the",
  "many decisions that were insane",
  "were Outsourcing battery production to",
  "a barbecue Factory in Thailand",
  "yes so I'm sure they",
  "make great barbecues they didn't",
  "know how to make an",
  "advanced lithium battery pack oh",
  "my goodness found a factory",
  "though hey Factory yes are",
  "we even sure if it",
  "was real right just literally",
  "yeah",
];

export const ClipMuskBarbecueFactory: React.FC = () => (
  <ClipLaneVideoWithOutro
    videoSrc={staticFile("video/clip-lane/musk-barbecue-factory.mp4")}
    headline={
      <>
        TESLA'S BATTERIES WERE ONCE MADE <span style={{ color: "#ff5a1f" }}>AT A BARBECUE FACTORY IN THAILAND</span>
      </>
    }
    lines={LINES}
    wordTimings={words}
    durationInFrames={DURATION}
    fps={FPS}
    speakers={[
      { name: "Elon Musk", role: "Co-founder & CEO", company: "Tesla, SpaceX", showAtSeconds: 0.3 },
    ]}
    definitionCard={{ term: "TRUE STORY", def: "The Roadster's battery pack, outsourced to a BBQ maker", startSeconds: 16.0, durationSeconds: 10.0 }}
    sourceLabel="SOURCE: TESLA OWNERS SILICON VALLEY · YOUTUBE"
  />
);
