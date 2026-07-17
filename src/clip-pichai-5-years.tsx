/**
 * Clip-lane batch, 2026-07-13. Source: "Sundar Pichai on A.I. Backlash, the Future of Work and Google's Next Era (Hard Fork)",
 * https://youtu.be/RgV57kDzcng (excerpt 00:05:23-00:06:36). ~73.0s fair-use commentary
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
import words from "../public/audio/clip-lane/pichai-5-years-words.json";

export const FPS = 30;
export const DURATION = Math.round(73.0 * FPS);
const f = (s: number) => Math.round(s * FPS);

const LINES = [
  "progress. It seems like one uh",
  "thing that some of the AI",
  "companies are succeeding at is focus.",
  "Just you know, Anthropic and OpenAI",
  "have this sort of relentless focus",
  "on coding. And OpenAI was criticized",
  "last year for sort of spreading",
  "their bets too thin, doing trying",
  "to do too many things all",
  "at once. They've now sort of",
  "tightened that. Do you feel like",
  "Google is appropriately focused on coding",
  "or are all the other bets",
  "you're making taking away resources and",
  "time and focus from the main",
  "push? I think all of us",
  "saw sometime around, you know, there",
  "was an inflection point in coding",
  "and uh and I think we're",
  "all responding to it. Um I",
  "I I think we all have",
  "uh you know pretty serious strikes",
  "around this area. Uh and so",
  "I don't see this as an",
  "issue for We We are a",
  "large company and we have scale,",
  "so we we we will be",
  "able to focus on a few",
  "multiple things at the same time.",
  "I don't see it as any",
  "fundamental issues as much as we",
  "are making progress. We're going to",
  "make progress. I think we are",
  "in a moment in time in",
  "this field where 30 to 60",
  "days look like 5 years. That's",
  "all it is.",
];

export const ClipPichai5Years: React.FC = () => (
  <ClipLaneVideoWithOutro
    videoSrc={staticFile("video/clip-lane/pichai-5-years.mp4")}
    headline={
      <>
        SUNDAR PICHAI: "30 TO 60 DAYS NOW LOOK LIKE <span style={{ color: "#ff5a1f" }}>5 YEARS</span>"
      </>
    }
    lines={LINES}
    wordTimings={words}
    durationInFrames={DURATION}
    fps={FPS}
    definitionCard={{
      term: "THE QUESTION",
      def: "Is Google spread too thin vs Anthropic and OpenAI's coding focus?",
      startSeconds: 3,
      durationSeconds: 8,
    }}
    speakers={[
      { name: "Kevin Roose & Casey Newton", role: "Hosts", company: "Hard Fork · NYT", showAtSeconds: 0.4 },
      { name: "Sundar Pichai", role: "CEO, Google & Alphabet", company: "Hard Fork", showAtSeconds: 29.0 },
    ]}
    sourceLabel="SOURCE: HARD FORK (NYT) · YOUTUBE"
    overlays={
      <>
        <TornLabel text={"\"30-60 DAYS = 5 YEARS\""} position={{ x: 540, y: 1555 }} delay={f(68.0)} color={PAPER_THEME.primary} fontSize={44} rotate={-2} seed="p1-chip" />
      </>
    }
  />
);
