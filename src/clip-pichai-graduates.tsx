/**
 * Clip-lane batch, 2026-07-13. Source: "Sundar Pichai on A.I. Backlash, the Future of Work and Google's Next Era (Hard Fork)",
 * https://youtu.be/RgV57kDzcng (excerpt 00:13:10-00:14:16). ~66.0s fair-use commentary
 * excerpt with headline + definition-card/stat-chip commentary layer.
 * Speaker IDs: Karpathy via on-screen lower-third, Sarah Guo via her
 * Conviction reference, Pichai unambiguous; Hard Fork hosts tagged as a
 * pair (solo shots don't safely distinguish Roose vs Newton).
 */
import "react";
import React from "react";
import { staticFile } from "remotion";
import { ClipLaneVideoWithOutro } from "./components/clip-lane-outro";
import { TornLabel, PAPER_THEME } from "./components/paper";
import words from "../public/audio/clip-lane/pichai-graduates-words.json";

export const FPS = 30;
export const DURATION = Math.round(66.0 * FPS);
const f = (s: number) => Math.round(s * FPS);

const LINES = [
  "I'd be curious to hear a",
  "little bit more about your case",
  "that like that you think that",
  "sure jobs may change a lot,",
  "but you know, you entry-level graduate,",
  "the economic future is still bright",
  "for you. Like like what is",
  "that case in your mind? You",
  "know, on a basic level I",
  "do think we are uh you",
  "know there's a new level of",
  "capability all of us are going",
  "to have to be able to",
  "do things. And and you know,",
  "I I I wasn't there like",
  "when spreadsheets rolled out to people",
  "like you know, I I wouldn't",
  "know how you did financial analysis",
  "before that like you know, how",
  "did people do it right? I'll",
  "say it. I didn't do it.",
  "I had no idea how to",
  "do it. But you know, spreadsheets",
  "changed that and so there's an",
  "aspect of this I think it",
  "just is going to change the",
  "starting point for many many people.",
  "Just even coding I think if",
  "you fast forward the progress we",
  "are seeing there so many more",
  "people are going to be able",
  "to code in the world, right?",
  "And you know, I've heard you",
  "two might be examples of that",
  "and like you know, in that",
  "journey.",
];

export const ClipPichaiGraduates: React.FC = () => (
  <ClipLaneVideoWithOutro
    videoSrc={staticFile("video/clip-lane/pichai-graduates.mp4")}
    headline={
      <>
        PICHAI TO GRADUATES WORRIED ABOUT AI: <span style={{ color: "#ff5a1f" }}>REMEMBER SPREADSHEETS</span>
      </>
    }
    lines={LINES}
    wordTimings={words}
    durationInFrames={DURATION}
    fps={FPS}
    speakers={[
      { name: "Kevin Roose & Casey Newton", role: "Hosts", company: "Hard Fork · NYT", showAtSeconds: 0.4 },
      { name: "Sundar Pichai", role: "CEO, Google & Alphabet", company: "Hard Fork", showAtSeconds: 13.5 },
    ]}
    sourceLabel="SOURCE: HARD FORK (NYT) · YOUTUBE"
    overlays={
      <>
        <TornLabel text={"IT CHANGES THE STARTING POINT"} position={{ x: 540, y: 1555 }} delay={f(45.0)} color={PAPER_THEME.primary} fontSize={40} rotate={-2} seed="p3-chip" />
      </>
    }
  />
);
