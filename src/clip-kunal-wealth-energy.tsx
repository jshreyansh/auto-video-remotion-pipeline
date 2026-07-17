/**
 * Kunal Shah Clip Lane #3. Source: "Kunal Shah on winning in India,
 * second-order thinking, the philosophy of startups, and more" (Lenny's
 * Podcast), https://www.youtube.com/watch?v=EgBOVDzUUAA, 78:57 total.
 * ~46s fair-use commentary excerpt (~1.0% of source) per
 * docs/CLIP_LANE_WORKFLOW.md - Kunal's "contrarian corner" answer that
 * wealth is stored energy, not a zero-sum resource, and that chasing
 * equality of wealth is physically the wrong goal. Picked as the
 * philosophical/contrarian entry - a big, debatable idea, distinct from
 * the tactical framework and concrete cultural-fact clips in this batch.
 */
import "react";
import React from "react";
import { staticFile } from "remotion";
import { ClipLaneVideo } from "./components/clip-lane-template";
import words from "../public/audio/clip-lane/kunal-clip3-words.json";

export const FPS = 30;
export const DURATION = Math.round(45.92 * FPS);

const LINES = [
  "our understanding of wealth is flawed",
  "and what wealth is. To me",
  "wealth is nothing but storage of",
  "energy and therefore the reason wealth",
  "is not zero sum because energy",
  "is and we are just finding",
  "all ways to convert energy in",
  "our advantage. We are the only",
  "species that have managed to convert",
  "all forms of energy to our",
  "advantage, kinetic energy and fuel, sound",
  "and solar like no other species",
  "have done this and therefore since",
  "industrial revolution our wealth has gone",
  "like this and continue to be",
  "like that AI and nuclear fission",
  "and all the stuff will kind",
  "of take us right there. So",
  "I have a strong view that",
  "we will never never have equality",
  "of wealth. In fact chasing that",
  "is actually a bad idea.",
];

export const ClipKunalWealthEnergy: React.FC = () => (
  <ClipLaneVideo
    videoSrc={staticFile("video/clip-lane/kunal-clip3.mp4")}
    headline={
      <>
        IS EQUALITY OF WEALTH EVEN <span style={{ color: "#ff5a1f" }}>POSSIBLE</span>?
      </>
    }
    lines={LINES}
    wordTimings={words}
    durationInFrames={DURATION}
    fps={FPS}
    sourceLabel="SOURCE: LENNY'S PODCAST · YOUTUBE"
  />
);
