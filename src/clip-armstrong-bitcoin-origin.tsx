/**
 * Clip-lane batch, 2026-07-16. Source: "The Crypto Skeptic vs The Coinbase
 * CEO | Brian Armstrong x Nikhil Kamath | People by WTF",
 * https://youtu.be/p8O6SFwXqok (excerpt 00:38:17-00:39:07). ~50.1s
 * fair-use commentary excerpt with definition-card commentary layer.
 * Speaker IDs confirmed via extracted frames (not inferred from audio
 * alone, per docs/CLIP_LANE_WORKFLOW.md step 6): Nikhil Kamath (dark
 * hair, clipboard) narrates the origin story with the show's own
 * on-screen explainer graphic; Brian Armstrong (bald, glasses) gives the
 * textbook peer-to-peer-cash definition partway through.
 */
import "react";
import React from "react";
import { staticFile } from "remotion";
import { ClipLaneVideoWithOutro } from "./components/clip-lane-outro";
import words from "../public/audio/clip-lane/armstrong-bitcoin-origin-words.json";

export const FPS = 30;
export const DURATION = Math.round(50.1 * FPS);
const f = (s: number) => Math.round(s * FPS);

const LINES = [
  "What was Bitcoin? I read the white",
  "paper. Mhm. It it kind of was",
  "a protest around the banking crisis of",
  "2008, right when it came out. Well,",
  "that was mentioned. Yeah. In the first",
  "Bitcoin block, uh this chancellor on the",
  "brink of bailout was the quote that",
  "was kind of enshrined in the first",
  "Bitcoin block. So, that certainly spoke to",
  "um the motivation of the people or",
  "people or person who created Bitcoin. um",
  "is a very simplistic way to define",
  "Bitcoin when it began at least a",
  "paper. It was trying to solve one",
  "core problem. How do people send money",
  "over the internet without needing a bank,",
  "government or company in the middle? That's",
  "right. Yeah. Peer-to-peer cash was what was",
  "described in the abstract. And yeah, they",
  "were trying to eliminate intermediaries.",
];

export const ClipArmstrongBitcoinOrigin: React.FC = () => (
  <ClipLaneVideoWithOutro
    videoSrc={staticFile("video/clip-lane/armstrong-bitcoin-origin.mp4")}
    headline={
      <>
        WHAT WAS BITCOIN ACTUALLY <span style={{ color: "#ff5a1f" }}>BUILT TO DESTROY?</span>
      </>
    }
    lines={LINES}
    wordTimings={words}
    durationInFrames={DURATION}
    fps={FPS}
    speakers={[
      { name: "Nikhil Kamath", role: "Co-founder, Zerodha", company: "Host, People by WTF", showAtSeconds: 0.3 },
    ]}
    definitionCard={{ term: "PEER-TO-PEER CASH", def: "Money that moves with no bank or company in the middle", startSeconds: 42.6, durationSeconds: 7.3 }}
    sourceLabel="SOURCE: PEOPLE BY WTF · YOUTUBE"
  />
);
