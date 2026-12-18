/**
 * Clip-lane batch, 2026-07-31. Source: "Competition is for Losers with
 * Peter Thiel (How to Start a Startup 2014: 5)" (Y Combinator),
 * https://www.youtube.com/watch?v=3Fx5Q8xGU8k (excerpt ~40:27-41:20).
 * ~52.5s fair-use commentary excerpt with definition-card
 * commentary layer. Per current batch convention this skips the standard
 * outro CTA narration/chips (endCardOnly) — just the gradient + end-card
 * text, no voiceover.
 *
 * Music volume lowered further than the shared -20dB default (same
 * direction as clip-thiel-airlines-google.tsx, 2026-07-31): this excerpt
 * is a lecture-hall stage recording, not a close-mic'd interview, so the
 * music bed needed to sit further back than usual.
 */
import "react";
import React from "react";
import { staticFile } from "remotion";
import { ClipLaneVideoWithOutro } from "./components/clip-lane-outro";
import words from "../public/audio/clip-lane/thiel-alcatraz-story-words.json";

export const FPS = 30;
export const DURATION = 1575;

const LINES = [
  "there's always sort of a personal uh version",
  "of this that I I tell where um",
  "you know I was sort of hyper hypert",
  "tracked I you know my 8th grade Junior",
  "High School yearbook one of my friends wrote",
  "in you know I know you'll get into",
  "Stanford in four years as a sophomore I",
  "sort of went into went to Stanford four",
  "years later uh at the end of High",
  "School uh went to Stanford Law School uh",
  "you know ended up um at a big",
  "law firm in uh New York uh where",
  "from the outside everybody wanted to get in",
  "on the inside everybody wanted to leave um",
  "and and you had um and it was",
  "this very strange Dynamic where after I uh",
  "sort of realized this was maybe not the",
  "best idea um and left after seven months",
  "and 3 days you know one of the",
  "people down the hall from me uh told",
  "me um it's really reassuring to see you",
  "leave Peter I had no idea that it",
  "was possible to escape from Alcatraz which of",
  "course all you had to do was go",
  "out the front door and not come back",
];

export const ClipThielAlcatrazStory: React.FC = () => (
  <ClipLaneVideoWithOutro
    videoSrc={staticFile("video/clip-lane/thiel-alcatraz-story.mp4")}
    musicVolumeDb={-26}
    headline={
      <>
        PETER THIEL ON QUITTING HIS LAW FIRM JOB: <span style={{ color: "#ff5a1f" }}>"I HAD NO IDEA IT WAS POSSIBLE TO ESCAPE FROM ALCATRAZ"</span>
      </>
    }
    lines={LINES}
    wordTimings={words}
    durationInFrames={DURATION}
    fps={FPS}
    speakers={[
      { name: "Peter Thiel", role: "Co-Founder", company: "PayPal & Palantir", showAtSeconds: 0.4 },
    ]}
    definitionCard={{ term: "7 MONTHS, 3 DAYS", def: "How long Thiel lasted at his big New York law firm before quitting — a job everyone outside wanted in on, and everyone inside wanted out of", startSeconds: 2, durationSeconds: 13 }}
    sourceLabel='SOURCE: Y COMBINATOR · "HOW TO START A STARTUP" (2014) · YOUTUBE'
    endCardOnly
  />
);
