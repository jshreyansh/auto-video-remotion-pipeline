/**
 * Y Combinator clip-lane batch #3 (Emergent). Source: "Emergent: How Six
 * Months of Tinkering Led To A $100M ARR Company" (Y Combinator, Mukund Jha),
 * https://youtu.be/yyXCQHX55N4. ~18.9s fair-use commentary excerpt - the
 * video's own cold-open thesis statement.
 *
 * First clip-lane video to use ClipLaneVideoWithOutro (shared closing beat,
 * see [[project_cliplane_experiments]] / src/components/clip-lane-outro.tsx)
 * and the bumped +11% caption font size (36->40, see clip-lane-template.tsx).
 */
import "react";
import React from "react";
import { staticFile } from "remotion";
import { ClipLaneVideoWithOutro } from "./components/clip-lane-outro";
import words from "../public/audio/clip-lane/emergent-flatline-words.json";

export const FPS = 30;
export const DURATION = Math.round(18.9 * FPS);

const LINES = [
  "years like most of the economic",
  "gain in the world has come",
  "from software companies. If you remove",
  "all the software companies from you",
  "know NASDAQ and S &P you'll",
  "see it's been just a flat",
  "line and we started thinking okay",
  "what if we can bring this",
  "power to almost everybody in the",
  "world. Welcome!",
];

export const ClipEmergentFlatline: React.FC = () => (
  <ClipLaneVideoWithOutro
    videoSrc={staticFile("video/clip-lane/emergent-flatline.mp4")}
    headline={
      <>
        REMOVE SOFTWARE COMPANIES FROM THE STOCK MARKET AND IT'S <span style={{ color: "#ff5a1f" }}>A FLAT LINE</span>
      </>
    }
    lines={LINES}
    wordTimings={words}
    durationInFrames={DURATION}
    fps={FPS}
    sourceLabel="SOURCE: Y COMBINATOR · YOUTUBE"
  />
);
