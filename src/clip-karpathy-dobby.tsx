/**
 * Clip-lane batch, 2026-07-13. Source: "Skill Issue: Andrej Karpathy on Code Agents, AutoResearch, and the Loopy Era of AI (No Priors)",
 * https://youtu.be/kwSVtQ7dziU (excerpt 00:09:17-00:10:23). ~66.0s fair-use commentary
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
import words from "../public/audio/clip-lane/karpathy-dobby-words.json";

export const FPS = 30;
export const DURATION = Math.round(66.0 * FPS);
const f = (s: number) => Math.round(s * FPS);

const LINES = [
  "Yeah. Is there something that you",
  "have done personally with your claws",
  "beyond software engineering that you think",
  "is fun or interesting? Yeah, so",
  "in January I had a claw",
  "I went through a period of",
  "claw psychosis. So I built um",
  "I have a claw basically that",
  "takes care of my home and",
  "I call him Dobby the elf",
  "uh claw. Um and uh basically",
  "I used uh the agents to",
  "find all of the smart home",
  "subsystems of my home on the",
  "local area network which I was",
  "kind of surprised that it worked",
  "out of the box. Like I",
  "just told it that I think",
  "I have Sonos at home. Like",
  "can you try to find it?",
  "And it goes and it did",
  "like IP scan of all of",
  "the um basically um computers on",
  "the local area network and and",
  "found the Sonos thing uh the",
  "Sonos uh, system and it turned",
  "out that there's no password protection",
  "or anything like that. It just",
  "logged in and it's like, \"Oh,",
  "yeah, you have these Sonos systems",
  "installed. I Let me try to",
  "reverse engineer how it's working.\" It",
  "does some web searches and it",
  "finds like, \"Okay, these are the",
  "API endpoints.\" And then it's like,",
  "\"Do you want to try it?\"",
  "And I'm like, \"Whoa, like you",
  "just did that.\" And I'm like,",
  "\"Yeah, can you try to play",
  "something in the study?\" And, uh,",
  "it does and music comes out",
  "and I'm like, \"I can't believe",
  "I just That's crazy. That's like",
  "three prompts. Yeah. I can't believe I",
  "just typed in like, \"Can you",
  "find my Sonos?\" and then suddenly",
  "it's playing music.",
];

export const ClipKarpathyDobby: React.FC = () => (
  <ClipLaneVideoWithOutro
    videoSrc={staticFile("video/clip-lane/karpathy-dobby.mp4")}
    headline={
      <>
        KARPATHY'S AI FOUND HIS SONOS, HACKED IT, AND PLAYED MUSIC — <span style={{ color: "#ff5a1f" }}>3 PROMPTS</span>
      </>
    }
    lines={LINES}
    wordTimings={words}
    durationInFrames={DURATION}
    fps={FPS}
    definitionCard={{
      term: "CLAW PSYCHOSIS",
      def: "His January: an agent named Dobby now runs his entire smart home",
      startSeconds: 8,
      durationSeconds: 8,
    }}
    speakers={[
      { name: "Sarah Guo", role: "Host · Founder, Conviction", company: "No Priors", showAtSeconds: 0.4 },
      { name: "Andrej Karpathy", role: "Founder, Eureka Labs · ex-OpenAI, Tesla", company: "No Priors", showAtSeconds: 8.0 },
    ]}
    sourceLabel="SOURCE: NO PRIORS PODCAST · YOUTUBE"
    overlays={
      <>
        <TornLabel text={"\"NO PASSWORD PROTECTION OR ANYTHING\""} position={{ x: 540, y: 1555 }} delay={f(43.0)} color={PAPER_THEME.primary} fontSize={36} rotate={-2} seed="k3-chip" />
      </>
    }
  />
);
