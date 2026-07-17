/**
 * Clip-lane batch, 2026-07-13. Source: "Sundar Pichai on A.I. Backlash, the Future of Work and Google's Next Era (Hard Fork)",
 * https://youtu.be/RgV57kDzcng (excerpt 00:23:22-00:24:31). ~69.0s fair-use commentary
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
import words from "../public/audio/clip-lane/pichai-tpu-rivals-words.json";

export const FPS = 30;
export const DURATION = Math.round(69.0 * FPS);
const f = (s: number) => Math.round(s * FPS);

const LINES = [
  "Google is still selling access to",
  "TPUs to rivals and other companies",
  "in the race. Why? Why aren't",
  "you just keeping that for yourselves",
  "and your own models? I I",
  "think each is not a constraint",
  "on the other, right? So, as",
  "long as we can make enough",
  "chips, it's not a constraint. So,",
  "right the right way to think",
  "about it is we have our",
  "we have GDM and our first-party",
  "services. If you can think about",
  "that as a company business cash",
  "flows, you're planning for that. And",
  "then you have Google Cloud, which",
  "is a business and which has",
  "revenue cash flows, and you're doing",
  "long-term plan, and you're planning for",
  "that. Right? So, if you didn't",
  "have Cloud and we weren't providing,",
  "we wouldn't be planning those chips",
  "anyway. Right? And so, that's at",
  "the simplest level. You obviously, you",
  "know, it's a bit more complex",
  "than that. But there are a",
  "lot of advantages of providing TPUs",
  "to others. The fact that researchers",
  "at Anthropic are using TPUs is",
  "what will allow us to make,",
  "in addition to us, allows us",
  "to make the best hardware in",
  "terms of next generation.",
];

export const ClipPichaiTpuRivals: React.FC = () => (
  <ClipLaneVideoWithOutro
    videoSrc={staticFile("video/clip-lane/pichai-tpu-rivals.mp4")}
    headline={
      <>
        WHY GOOGLE SELLS ITS AI CHIPS <span style={{ color: "#ff5a1f" }}>TO ITS OWN RIVALS</span>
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
        <TornLabel text={"ANTHROPIC RUNS ON GOOGLE TPUs"} position={{ x: 540, y: 1555 }} delay={f(58.5)} color={PAPER_THEME.primary} fontSize={38} rotate={-2} seed="p5-chip" />
      </>
    }
  />
);
