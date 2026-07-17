/**
 * Clip-lane batch, 2026-07-13. Source: "Skill Issue: Andrej Karpathy on Code Agents, AutoResearch, and the Loopy Era of AI (No Priors)",
 * https://youtu.be/kwSVtQ7dziU (excerpt 00:41:15-00:42:25). ~70.0s fair-use commentary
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
import words from "../public/audio/clip-lane/karpathy-jevons-words.json";

export const FPS = 30;
export const DURATION = Math.round(70.0 * FPS);
const f = (s: number) => Math.round(s * FPS);

const LINES = [
  "but most of it I could.",
  "Yeah. I think it's really hard",
  "to tell because again like the",
  "job market is extremely diverse. I",
  "think the answers will probably vary,",
  "but uh to a large extent",
  "like these tools are extremely new,",
  "extremely powerful. And so just being",
  "you know, just trying to keep",
  "up with it is like the",
  "first thing. Um and um yeah,",
  "because I think a lot of",
  "people kind of like dismiss it",
  "or Or they're afraid of it.",
  "Or they're afraid of it, etc.",
  "As which is totally understandable, of",
  "course. Yeah, I think like um",
  "it's fundamentally an empowering tool at",
  "the moment. Um and these jobs",
  "are bundles of tasks. And some",
  "of these tasks can go a",
  "lot faster. And so people should",
  "think of it as primarily a",
  "tool that it is right now.",
  "Um and I think the long-term",
  "future of that is uncertain. Yeah,",
  "it's kind of really hard to",
  "forecast, to be honest. And like",
  "I'm not professionally like doing that",
  "really. And I think this is",
  "a job of like economists to",
  "do properly. You are an engineer",
  "though. And like one thing I",
  "thought was interesting is that like",
  "the demand for engineering jobs is",
  "continuing to increase. Yeah. Um I",
  "I can't tell if that's like",
  "a temporary phenomenon. I'm not sure",
  "how I feel about it. Yeah,",
  "do you know? Yeah, that's like",
  "the demand elasticity almost like uh",
  "software was scarce, right? And so",
  "the reason we don't have more",
  "demand for software is just there's",
  "its scarcity and it's too expensive.",
  "So if the barrier comes down,",
  "then actually you have the Jevons",
  "paradox,",
];

export const ClipKarpathyJevons: React.FC = () => (
  <ClipLaneVideoWithOutro
    videoSrc={staticFile("video/clip-lane/karpathy-jevons.mp4")}
    headline={
      <>
        KARPATHY ON AI TAKING ENGINEERING JOBS: <span style={{ color: "#ff5a1f" }}>EVERYONE HAS IT BACKWARDS</span>
      </>
    }
    lines={LINES}
    wordTimings={words}
    durationInFrames={DURATION}
    fps={FPS}
    definitionCard={{
      term: "JEVONS PARADOX",
      def: "When something gets cheaper, demand can EXPLODE - not shrink",
      startSeconds: 61,
      durationSeconds: 9,
    }}
    speakers={[
      { name: "Andrej Karpathy", role: "Founder, Eureka Labs · ex-OpenAI, Tesla", company: "No Priors", showAtSeconds: 0.4 },
    ]}
    sourceLabel="SOURCE: NO PRIORS PODCAST · YOUTUBE"
    overlays={
      <>
        <TornLabel text={"SOFTWARE WAS SCARCE. NOT ANYMORE."} position={{ x: 540, y: 1555 }} delay={f(59.0)} color={PAPER_THEME.primary} fontSize={36} rotate={-2} seed="k5-chip" />
      </>
    }
  />
);
