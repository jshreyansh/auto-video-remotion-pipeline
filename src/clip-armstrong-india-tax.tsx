/**
 * Clip-lane batch, 2026-07-16. Source: "The Crypto Skeptic vs The Coinbase
 * CEO | Brian Armstrong x Nikhil Kamath | People by WTF",
 * https://youtu.be/p8O6SFwXqok (excerpt 02:00:49-02:01:23). ~33.8s
 * fair-use commentary excerpt. Speaker IDs confirmed via extracted
 * frames: Nikhil Kamath asks the India-specific question, Brian
 * Armstrong (on screen, bald/glasses) answers as Coinbase CEO.
 */
import "react";
import React from "react";
import { staticFile } from "remotion";
import { ClipLaneVideoWithOutro } from "./components/clip-lane-outro";
import { TornLabel, PAPER_THEME } from "./components/paper";
import words from "../public/audio/clip-lane/armstrong-india-tax-words.json";

export const FPS = 30;
export const DURATION = Math.round(33.8 * FPS);
const f = (s: number) => Math.round(s * FPS);

const LINES = [
  "Can I can I ask you a",
  "selfish question from the India lens? Yeah.",
  "You know the tax policy. Yeah. You",
  "know the 30%, you know the TDS.",
  "What does a 25-year-old in India build",
  "around this world that has a use",
  "case? Well, I I think that's mostly",
  "a policy issue for the government. I",
  "and I will say yeah the 30%",
  "tax um on trading in India is",
  "quite punitive. I think that's actually one",
  "of the most punitive regimes any anywhere in",
  "the world that we operate. So I",
  "hope that the Indian government relooks at",
  "that again.",
];

export const ClipArmstrongIndiaTax: React.FC = () => (
  <ClipLaneVideoWithOutro
    videoSrc={staticFile("video/clip-lane/armstrong-india-tax.mp4")}
    headline={
      <>
        COINBASE CEO: INDIA'S CRYPTO TAX IS <span style={{ color: "#ff5a1f" }}>ONE OF THE WORST IN THE WORLD</span>
      </>
    }
    lines={LINES}
    wordTimings={words}
    durationInFrames={DURATION}
    fps={FPS}
    speakers={[
      { name: "Brian Armstrong", role: "Co-founder & CEO", company: "Coinbase", showAtSeconds: 18.5 },
    ]}
    sourceLabel="SOURCE: PEOPLE BY WTF · YOUTUBE"
    overlays={
      <>
        <TornLabel text={"30% TAX + 1% TDS"} position={{ x: 540, y: 1555 }} delay={f(19.0)} color={PAPER_THEME.primary} fontSize={38} rotate={-2} seed="india-tax-chip" />
      </>
    }
  />
);
