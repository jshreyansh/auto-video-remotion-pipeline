/**
 * Clip-lane batch, 2026-07-13. Source: "Skill Issue: Andrej Karpathy on Code Agents, AutoResearch, and the Loopy Era of AI (No Priors)",
 * https://youtu.be/kwSVtQ7dziU (excerpt 00:43:51-00:44:35). ~44.0s fair-use commentary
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
import words from "../public/audio/clip-lane/karpathy-out-of-job-words.json";

export const FPS = 30;
export const DURATION = Math.round(44.0 * FPS);
const f = (s: number) => Math.round(s * FPS);

const LINES = [
  "like a thousand something researchers, right?",
  "Mhm. These researchers are basically like",
  "glorified auto like you know. They're",
  "like automating themselves away like actively",
  "and this is like the thing",
  "they're all trying to do. Yeah.",
  "I like I went around um",
  "Some of those researchers also fear",
  "that feel the psychosis, right? Because",
  "they can it's working, right? And",
  "and so they're like it's over",
  "for me, too. I did spend",
  "a bunch of time going around",
  "OpenAI and I was like, you",
  "guys realize if we're successful like",
  "we're all out of job like",
  "like this is just going to",
  "we're just building automation for Sam",
  "or something like that. Like I",
  "or the board or I'm not",
  "sure, but like uh they're just",
  "building all this automation for yeah,",
  "the board or the CEO or",
  "something like that. And we're all",
  "out of our job and maybe",
  "contributing on the side. And so",
  "yeah, it's kind of like unnerving",
  "from that perspective.",
];

export const ClipKarpathyOutOfJob: React.FC = () => (
  <ClipLaneVideoWithOutro
    videoSrc={staticFile("video/clip-lane/karpathy-out-of-job.mp4")}
    headline={
      <>
        KARPATHY TOLD OPENAI: "IF WE SUCCEED, <span style={{ color: "#ff5a1f" }}>WE'RE ALL OUT OF A JOB</span>"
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
        <TornLabel text={"AUTOMATING THEMSELVES AWAY"} position={{ x: 540, y: 1555 }} delay={f(8.0)} color={PAPER_THEME.primary} fontSize={40} rotate={-2} seed="k4-chip" />
      </>
    }
  />
);
