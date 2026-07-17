/**
 * Chris Olah (FAR.AI) Clip Lane #3. Source: "Chris Olah - Looking Inside
 * Neural Networks with Mechanistic Interpretability" (FAR.AI),
 * https://www.youtube.com/watch?v=2Rdp9GvcYOE, 41:00 total, 14K views.
 * ~30s fair-use commentary excerpt (~1.2% of source), single contiguous
 * segment per docs/CLIP_LANE_WORKFLOW.md.
 *
 * The personal/controversial beat of the batch - a leading interpretability
 * researcher's own colleague calling his life's work "bullshit" to his
 * face. Deliberately picked for tonal variety against the four
 * technical-reveal clips elsewhere in this batch.
 *
 * Note: fixed one whisper mis-hear at display-text level only (word
 * count/timing untouched): "interpretive" -> "interpretability".
 */
import "react";
import React from "react";
import { staticFile } from "remotion";
import { ClipLaneVideo } from "./components/clip-lane-template";
import words from "../public/audio/clip-lane/olah-clip3-words.json";

export const FPS = 30;
export const DURATION = Math.round(30.23 * FPS);

const LINES = [
  "It might be useful to talk",
  "about the extent to which this",
  "work is bullshit, because I was",
  "very struck a few years ago,",
  "I had a colleague who I'd",
  "worked with for many years, and",
  "one day they just, matter of",
  "fact, told me that, well, obviously",
  "all interpretability research is bullshit. And",
  "that really stuck with me because",
  "it seemed to me that probably",
  "it was unusual for somebody to",
  "say such a thing so bluntly",
  "and directly, but it might be",
  "the case that quite a few",
  "people believe that.",
];

export const ClipOlahBullshit: React.FC = () => (
  <ClipLaneVideo
    videoSrc={staticFile("video/clip-lane/olah-clip3.mp4")}
    headline={
      <>
        A COLLEAGUE TOLD THIS AI RESEARCHER HIS WORK WAS <span style={{ color: "#ff5a1f" }}>BULLSHIT</span>
      </>
    }
    lines={LINES}
    wordTimings={words}
    durationInFrames={DURATION}
    fps={FPS}
    sourceLabel="SOURCE: FAR.AI · YOUTUBE"
  />
);
