/**
 * Y Combinator clip-lane batch #3 (Emergent). Source: "Emergent: How Six
 * Months of Tinkering Led To A $100M ARR Company" (Y Combinator, Mukund Jha),
 * https://youtu.be/yyXCQHX55N4. ~23.5s fair-use commentary excerpt.
 *
 * Note: fixed one whisper mis-hear at display-text level only (word
 * count/timing untouched): "both of them" -> "most of them".
 */
import "react";
import React from "react";
import { staticFile } from "remotion";
import { ClipLaneVideoWithOutro } from "./components/clip-lane-outro";
import words from "../public/audio/clip-lane/emergent-vc-rejection-words.json";

export const FPS = 30;
export const DURATION = Math.round(23.5 * FPS);

const LINES = [
  "building co -pilots, that was the",
  "fashion, that was what every VC",
  "wanted to hear. We in fact",
  "went and pitched to like 10,",
  "12 VCs, got rejected from most",
  "of them. And this is, you",
  "know, a tons of founder who",
  "was just at a big company",
  "coming out, getting rejected from most",
  "VCs because we told them, hey,",
  "we're going to automate software engineering.",
  "And they thought it was crazy,",
  "like that, you know, the AI",
  "is not there yet. But we",
  "could see the model are capable.",
];

export const ClipEmergentVcRejection: React.FC = () => (
  <ClipLaneVideoWithOutro
    videoSrc={staticFile("video/clip-lane/emergent-vc-rejection.mp4")}
    headline={
      <>
        <span style={{ color: "#ff5a1f" }}>10-12 VCs</span> SAID HIS IDEA WAS CRAZY. HE BUILT IT ANYWAY
      </>
    }
    lines={LINES}
    wordTimings={words}
    durationInFrames={DURATION}
    fps={FPS}
    sourceLabel="SOURCE: Y COMBINATOR · YOUTUBE"
  />
);
