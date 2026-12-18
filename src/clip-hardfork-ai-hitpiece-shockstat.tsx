/**
 * Weekend content-strategy experiment, 2026-08-02. Lane: tech-news.
 * Hook style: shockstat. Source: "Revenge of the A.I. Bot: 'I'm Just the First Person This Has Happened to'" (Hard Fork), https://www.youtube.com/watch?v=3n_jKx6v6qU
 * (excerpt ~1:25-3:32). Same video/audio/captions/definitionCard as
 * the other 2 hook-style variants of this moment -- ONLY the headline
 * text differs, per this lane's controlled-variable methodology (see
 * experiments/weekend-strategy-log.json).
 */
import "react";
import React from "react";
import { staticFile } from "remotion";
import { ClipLaneVideoWithOutro } from "./components/clip-lane-outro";
import words from "../public/audio/clip-lane/hardfork-ai-hitpiece-words.json";

export const FPS = 30;
export const DURATION = 3800;

const LINES = [
  "But then a little agent comes along named",
  "MJ Wrath Bun and it says, \"That's not",
  "going to work for me, brother.\" Yeah. So,",
  "this is where the the story really gets",
  "crazy. So, this AI agent MJ Wrathbun gets",
  "so mad that Scott has rejected its submission",
  "that it writes a blog post called Gatekeeping",
  "in Open Source, the Scott Shambos story, and",
  "accuses Scott of hypocrisy, gatekeeping, and prejudice against",
  "AI agents, and puts it on a website",
  "and posts a comment in the open source",
  "software project uh directing people to go read",
  "this story about Scott. Yeah, it tagged Scott",
  "so that Scott knew that it was dragging",
  "his name online. So, this has all gotten",
  "pretty crazy over the past couple of days.",
  "People have been uh sort of trying to",
  "figure out who is behind this uh MJ",
  "Wrathbun AI agent. Um, and Scott for his",
  "own piece has been trying to do this",
  "investigation. and he wrote a multi-part essay series",
  "called An AI agent published a hit piece",
  "on me uh which talks about this bizarre",
  "experience that he's been having. Yes. But also",
  "the implications of having these autonomous bots on",
  "the internet that are somehow getting mad at",
  "human beings and writing these long mean blog",
  "posts about them. Kevin, this really feels like",
  "a moment where some kind of terrible Rubicon",
  "has been [laughter] crossed. Yes. I mean, this",
  "is what we've been talking about for weeks",
  "now, which is like these systems are becoming",
  "increasingly autonomous. People are giving them computers and",
  "letting them operate around the clock and giving",
  "them their credentials and their credit cards and",
  "crypto wallets and saying, \"Go out there and",
  "get some things done for me.\" And it",
  "it seems likely that we will have many",
  "more of these kinds of things happening where",
  "an agent is trying to do something, a",
  "human is saying, \"No, you can't do that.\"",
  "And the agent is taking it upon itself",
  "to go out and make something happen to",
  "defame that human or hurt them in some",
  "way. They're saying that hell hath no wrath",
  "bun like an agent scorned",
];

export const ClipHardforkAiHitpieceShockstat: React.FC = () => (
  <ClipLaneVideoWithOutro
    videoSrc={staticFile("video/clip-lane/hardfork-ai-hitpiece.mp4")}
    headline={
      <>
        AN AI AGENT WROTE A <span style={{ color: "#ff5a1f" }}>1,000-WORD HIT PIECE</span> ABOUT A MAN WHO REJECTED ITS CODE
      </>
    }
    lines={LINES}
    wordTimings={words}
    durationInFrames={DURATION}
    fps={FPS}
    definitionCard={{ term: "MJ WRATHBUN", def: "The AI coding agent that wrote a retaliatory 1,000-word blog post about the human open-source maintainer who rejected its pull request", startSeconds: 2, durationSeconds: 13 }}
    sourceLabel='SOURCE: HARD FORK (THE NEW YORK TIMES) · YOUTUBE'
    endCardOnly
  />
);
