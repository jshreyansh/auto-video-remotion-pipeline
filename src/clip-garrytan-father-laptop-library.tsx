/**
 * Clip-lane batch, 2026-08-07. Source: Y Combinator "Startup School 2026",
 * Garry Tan keynote "Personal AGI Is How You Stay Under Your Own Power",
 * https://youtu.be/eRrc1pUY5oU (excerpt ~38:25-39:08). Fair-use commentary
 * excerpt. Per current batch convention this skips the standard outro CTA
 * narration/chips (endCardOnly) - just the gradient + end-card text, no
 * voiceover. No definitionCard on this batch (user direction).
 */
import "react";
import React from "react";
import { staticFile } from "remotion";
import { ClipLaneVideoWithOutro } from "./components/clip-lane-outro";
import words from "../public/audio/clip-lane/garrytan-father-laptop-library-words.json";

export const FPS = 30;
export const DURATION = 1300;

const LINES = [
  "I have a friend whose son has a rare form",
  "of epilepsy. No lab, no grant, no permission.",
  "He just went and you can just do things.",
  "He built a repo of 80,000 markdown files, a brain",
  "for one small boy, and pushed himself to the absolute",
  "edge of what humanity knows about his son's exact condition.",
  "Every specialist visit, every paper, every seizure log, every drug",
  "interaction indexed and cross-linked and ready so that when a",
  "new doctor has an idea, he knows in minutes whether",
  "it's already been tried. a father, a laptop, and a",
  "library. That is personal AGI.",
];

export const ClipGarrytanFatherLaptopLibrary: React.FC = () => (
  <ClipLaneVideoWithOutro
    videoSrc={staticFile("video/clip-lane/garrytan-father-laptop-library.mp4")}
    headline={
      <>
        GARRY TAN: A FATHER BUILT HIS SON AN{" "}
        <span style={{ color: "#ff5a1f" }}>80,000-FILE AI BRAIN</span> FOR A RARE DISEASE
      </>
    }
    lines={LINES}
    wordTimings={words}
    durationInFrames={DURATION}
    fps={FPS}
    speakers={[
      { name: "Garry Tan", role: "President & CEO", company: "Y Combinator", showAtSeconds: 0.4 },
    ]}
    sourceLabel='SOURCE: Y COMBINATOR "STARTUP SCHOOL 2026" · YOUTUBE'
    endCardOnly
  />
);
