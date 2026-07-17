/**
 * Clip-lane batch, 2026-07-13. Source: "Skill Issue: Andrej Karpathy on Code Agents, AutoResearch, and the Loopy Era of AI (No Priors)",
 * https://youtu.be/kwSVtQ7dziU (excerpt 00:01:11-00:02:03). ~52.0s fair-use commentary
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
import words from "../public/audio/clip-lane/karpathy-no-code-words.json";

export const FPS = 30;
export const DURATION = Math.round(52.0 * FPS);
const f = (s: number) => Math.round(s * FPS);

const LINES = [
  "I have to code for 16",
  "hours a day or code's not",
  "even the right verb anymore, right?",
  "But I have to um express",
  "my will to my agents for",
  "16 hours a day. Manifest um",
  "because like there's been a jump",
  "in capability. Uh what's happening? Tell",
  "me about your experience. Yeah, I",
  "kind of feel like I was",
  "just in this perpetual I still",
  "am often in this state of",
  "AI psychosis just like all the",
  "time um because there was a",
  "huge unlock in what you can",
  "achieve as a person as an",
  "individual, right? Because you were bottlenecked",
  "by, you know, your typing speed",
  "and so on. But now with",
  "these agents it really, I would",
  "say in December is when it",
  "really just something flipped where I",
  "kind of went from 80/20 of",
  "like, you know, uh to like",
  "20/80 of writing code by myself",
  "versus just delegating to agents. And",
  "I don't even think it's 20/80",
  "by now. I think it's a",
  "lot more than that. I don't",
  "think I've typed like a line",
  "of code probably since December basically.",
  "Um which is like an extremely",
  "large",
];

export const ClipKarpathyNoCode: React.FC = () => (
  <ClipLaneVideoWithOutro
    videoSrc={staticFile("video/clip-lane/karpathy-no-code.mp4")}
    headline={
      <>
        KARPATHY HASN'T TYPED A <span style={{ color: "#ff5a1f" }}>SINGLE LINE OF CODE</span> SINCE DECEMBER
      </>
    }
    lines={LINES}
    wordTimings={words}
    durationInFrames={DURATION}
    fps={FPS}
    definitionCard={{
      term: "AI PSYCHOSIS",
      def: "His words - the state of permanent disbelief at what agents can now do",
      startSeconds: 16,
      durationSeconds: 8,
    }}
    speakers={[
      { name: "Sarah Guo", role: "Host · Founder, Conviction", company: "No Priors", showAtSeconds: 0.4 },
      { name: "Andrej Karpathy", role: "Founder, Eureka Labs · ex-OpenAI, Tesla", company: "No Priors", showAtSeconds: 15.5 },
    ]}
    sourceLabel="SOURCE: NO PRIORS PODCAST · YOUTUBE"
    overlays={
      <>
        <TornLabel text={"80/20 → 20/80 → ZERO"} position={{ x: 540, y: 1555 }} delay={f(44.0)} color={PAPER_THEME.primary} fontSize={44} rotate={-2} seed="k1-chip" />
      </>
    }
  />
);
