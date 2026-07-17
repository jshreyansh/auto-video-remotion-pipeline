/**
 * Clip-lane batch, 2026-07-13. Source: "Skill Issue: Andrej Karpathy on Code Agents, AutoResearch, and the Loopy Era of AI (No Priors)",
 * https://youtu.be/kwSVtQ7dziU (excerpt 00:56:36-00:57:41). ~65.0s fair-use commentary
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
import words from "../public/audio/clip-lane/karpathy-atoms-words.json";

export const FPS = 30;
export const DURATION = Math.round(65.0 * FPS);
const f = (s: number) => Math.round(s * FPS);

const LINES = [
  "so I think what's going to",
  "happen is first there's going to",
  "be a huge amount of unhobbling",
  "and I think there's a huge",
  "amount of work there. Then actually",
  "it's going to move to like",
  "the interfaces between physical and digital.",
  "So I and that's like sensors",
  "of like seeing the world and",
  "actuators of like doing something to",
  "the world. Mhm. So I think",
  "a lot of interesting companies will",
  "actually come from that interface of",
  "like can we feed the superintelligence",
  "in a certain sense uh data",
  "and can we actually like take",
  "data out and manipulate the physical",
  "world um per its bidding if",
  "you want to like anthropomorphize the",
  "whole thing, right? And then the",
  "the physical world actually I almost",
  "feel like the the total addressable",
  "market, etc. in terms of like",
  "the amount of work and so",
  "on is is massive, possibly even",
  "much larger maybe what can happen",
  "in digital space. So actually think",
  "it's like a much bigger opportunity",
  "as well. But um I do",
  "feel like it's a huge amount",
  "of work and and in my",
  "in my mind the atoms are",
  "just like a a million times",
  "harder. So um so it will",
  "lag behind, but it's also I",
  "think a little bit of a",
  "bigger market. So it's kind of",
  "like uh yeah, I think the",
  "opportunity is kind of like follow",
  "that kind of trajectory. So right",
  "now is digital is like my",
  "main interest. Then interfaces will be",
  "like after that and then maybe",
  "like some of the physical things",
  "um like",
];

export const ClipKarpathyAtoms: React.FC = () => (
  <ClipLaneVideoWithOutro
    videoSrc={staticFile("video/clip-lane/karpathy-atoms.mp4")}
    headline={
      <>
        KARPATHY: THE NEXT HUGE COMPANIES WILL <span style={{ color: "#ff5a1f" }}>FEED THE SUPERINTELLIGENCE</span>
      </>
    }
    lines={LINES}
    wordTimings={words}
    durationInFrames={DURATION}
    fps={FPS}
    speakers={[
      { name: "Andrej Karpathy", role: "Founder, Eureka Labs · ex-OpenAI, Tesla", company: "No Priors", showAtSeconds: 0.4 },
    ]}
    sourceLabel="SOURCE: NO PRIORS PODCAST · YOUTUBE"
    overlays={
      <>
        <TornLabel text={"\"ATOMS ARE A MILLION TIMES HARDER\""} position={{ x: 540, y: 1555 }} delay={f(44.0)} color={PAPER_THEME.primary} fontSize={38} rotate={-2} seed="k6-chip" />
      </>
    }
  />
);
