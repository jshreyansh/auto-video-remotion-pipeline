/**
 * Clip-lane batch, 2026-07-13. Source: "Skill Issue: Andrej Karpathy on Code Agents, AutoResearch, and the Loopy Era of AI (No Priors)",
 * https://youtu.be/kwSVtQ7dziU (excerpt 00:02:58-00:04:00). ~62.0s fair-use commentary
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
import words from "../public/audio/clip-lane/karpathy-whisper-teams-words.json";

export const FPS = 30;
export const DURATION = Math.round(62.0 * FPS);
const f = (s: number) => Math.round(s * FPS);

const LINES = [
  "possible like because it's unexplored fundamentally.",
  "Well, if you're nervous, the rest",
  "of us are are nervous. We",
  "have a we have a team",
  "that we work with at Conviction",
  "that their setup is everybody is",
  "like, you know, none of the",
  "engineers write code by hand and",
  "they they're all microphoned and they",
  "just like whisper to their agents",
  "all the time. It's the strangest",
  "work setting ever. Uh and I",
  "thought they were crazy and now",
  "I like I fully accept I",
  "was like, oh this was the",
  "way. Like you're just ahead of",
  "it. Um what uh how do",
  "you think about your own capacity",
  "now to like explore or to",
  "do projects? Like what is it",
  "limited by? Yeah, what is it",
  "limited by? Uh just I think",
  "everything like so many things even",
  "if they don't work, I think",
  "to a large extent you feel",
  "like it's a skill issue. It's",
  "not that the capability is not",
  "there. It's that you just haven't",
  "found a way to string it",
  "together of what's available. Like I",
  "just don't I didn't give good",
  "enough instructions in the agents from",
  "the file or whatever it may",
  "be. I don't have a nice",
  "enough memory tool that I put",
  "in there or something like that.",
  "So it all kind of feels",
  "like skill issue when it doesn't",
  "work to some extent. You want",
  "to see how you can parallelize",
  "them etc. and you want to",
];

export const ClipKarpathyWhisperTeams: React.FC = () => (
  <ClipLaneVideoWithOutro
    videoSrc={staticFile("video/clip-lane/karpathy-whisper-teams.mp4")}
    headline={
      <>
        ENGINEERS DON'T TYPE ANYMORE, THEY <span style={{ color: "#ff5a1f" }}>WHISPER TO THEIR AGENTS</span>
      </>
    }
    lines={LINES}
    wordTimings={words}
    durationInFrames={DURATION}
    fps={FPS}
    speakers={[
      { name: "Sarah Guo", role: "Host · Founder, Conviction", company: "No Priors", showAtSeconds: 0.4 },
      { name: "Andrej Karpathy", role: "Founder, Eureka Labs · ex-OpenAI, Tesla", company: "No Priors", showAtSeconds: 34.5 },
    ]}
    sourceLabel="SOURCE: NO PRIORS PODCAST · YOUTUBE"
    overlays={
      <>
        <TornLabel text={"\"EVERYTHING IS A SKILL ISSUE\""} position={{ x: 540, y: 1555 }} delay={f(41.0)} color={PAPER_THEME.primary} fontSize={40} rotate={-2} seed="k2-chip" />
      </>
    }
  />
);
