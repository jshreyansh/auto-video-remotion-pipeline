/**
 * Clip-lane, 2026-07-20. Source: "Abundance vs Scarcity: We Built 20
 * Brands With 30 Strangers In 90 Days | The Foundery", Nikhil Kamath,
 * https://youtu.be/JppIFIKz7uA (excerpt ~63:37-64:07, "What happens if
 * the brands fail" chapter). ~30.4s fair-use commentary excerpt with
 * definition-card commentary layer naming the actual stakes — added
 * context, not just captioning.
 */
import "react";
import React from "react";
import { staticFile } from "remotion";
import { ClipLaneVideoWithOutro } from "./components/clip-lane-outro";
import words from "../public/audio/clip-lane/foundery-our-fault-words.json";

export const FPS = 30;
export const DURATION = Math.round(30.4 * FPS);

const LINES = [
  "we founders? Are we investors?",
  "I think we have founders",
  "first founders. So if something",
  "fails, is it our fault",
  "or the kids we put",
  "through foundry? our fault. our",
  "fault. But I mean not",
  "fault in a I mean",
  "things are going to fail.",
  "it's okay. things are going",
  "to fail.",
];

export const ClipFounderyOurFault: React.FC = () => (
  <ClipLaneVideoWithOutro
    videoSrc={staticFile("video/clip-lane/foundery-our-fault.mp4")}
    headline={
      <>
        IF ALL 20 BRANDS FAIL, WHOSE FAULT IS IT? <span style={{ color: "#ff5a1f" }}>THE FOUNDERS ANSWER INSTANTLY</span>
      </>
    }
    lines={LINES}
    wordTimings={words}
    durationInFrames={DURATION}
    fps={FPS}
    speakers={[
      { name: "Kishore Biyani", role: "Founder", company: "Future Group", showAtSeconds: 0.3 },
      { name: "Ronnie Screwvala", role: "Co-founder", company: "The Foundery, UTV", showAtSeconds: 10.5 },
    ]}
    definitionCard={{ term: "THE FOUNDERY BET", def: "20 brands, 30 strangers, 90 days — no guaranteed outcome", startSeconds: 12.0, durationSeconds: 10.0 }}
    sourceLabel="SOURCE: NIKHIL KAMATH · YOUTUBE"
  />
);
