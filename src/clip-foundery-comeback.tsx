/**
 * Clip-lane, 2026-07-20. Source: "Abundance vs Scarcity: We Built 20
 * Brands With 30 Strangers In 90 Days | The Foundery", Nikhil Kamath,
 * https://youtu.be/JppIFIKz7uA (excerpt ~11:49-12:43). ~53.5s fair-use
 * commentary excerpt with definition-card commentary layer naming who
 * KB is and the real fall he's referring to — added context, not just
 * captioning.
 */
import "react";
import React from "react";
import { staticFile } from "remotion";
import { ClipLaneVideoWithOutro } from "./components/clip-lane-outro";
import words from "../public/audio/clip-lane/foundery-comeback-words.json";

export const FPS = 30;
export const DURATION = Math.round(53.52 * FPS);

const LINES = [
  "What phase is this? If",
  "this were a chapter in",
  "the book of KB's life,",
  "what would this chapter be",
  "called? I think I'm probably",
  "it's the best phase of",
  "my life because uh I",
  "believe I've seen I saw",
  "a peak. I saw the",
  "downfall. I'm restarting again. I",
  "think uh the confidence which",
  "I have now probably is",
  "far greater than what I",
  "had earlier because whenever I",
  "took a decision something similar",
  "whether that was wrong or",
  "not. I think the ability",
  "to see through now because",
  "of the event which I",
  "have gone through is helping",
  "me a lot uh in",
  "terms of taking decisions and",
  "being more confident. This is",
  "very personal advice for me.",
  "When you get lucky in",
  "life or things work out",
  "in life, when you see",
  "a peak and then there",
  "is a fall, you rise",
  "again but not all the",
  "way to the peak but",
  "halfway. Do you have to",
  "overcome",
];

export const ClipFounderyComeback: React.FC = () => (
  <ClipLaneVideoWithOutro
    videoSrc={staticFile("video/clip-lane/foundery-comeback.mp4")}
    headline={
      <>
        FROM BANKRUPTCY TO REBUILDING: <span style={{ color: "#ff5a1f" }}>"YOU RISE AGAIN, BUT NOT ALL THE WAY TO THE PEAK"</span>
      </>
    }
    lines={LINES}
    wordTimings={words}
    durationInFrames={DURATION}
    fps={FPS}
    speakers={[
      { name: "Kishore Biyani", role: "Founder", company: "Future Group", showAtSeconds: 0.3 },
    ]}
    definitionCard={{ term: "KISHORE BIYANI", def: "Built India's Big Bazaar, lost it all in 2020, now rebuilding", startSeconds: 30.0, durationSeconds: 12.0 }}
    sourceLabel="SOURCE: NIKHIL KAMATH · YOUTUBE"
  />
);
