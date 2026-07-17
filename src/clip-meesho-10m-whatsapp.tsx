/**
 * Y Combinator clip-lane batch #2 (Meesho). Source: "How Meesho Became
 * India's Biggest Shopping App" (Y Combinator, Vidit Aatrey),
 * https://youtu.be/49L8lVe_PVo. ~33s fair-use commentary excerpt.
 *
 * Note: fixed one whisper mis-hear at display-text level only (word
 * count/timing untouched): "Miso" -> "Meesho" (both instances).
 */
import "react";
import React from "react";
import { staticFile } from "remotion";
import { ClipLaneVideo } from "./components/clip-lane-template";
import words from "../public/audio/clip-lane/meesho-10m-whatsapp-words.json";

export const FPS = 30;
export const DURATION = Math.round(33.1 * FPS);

const LINES = [
  "big on this. So we got",
  "to this product in 2016. And",
  "the next five years we have",
  "committed on this. In 2020, peak",
  "2020, we had 10 million WhatsApp",
  "groups in India running for the",
  "sole purpose of buying products from",
  "Meesho. So that's not just 10,",
  "that's not 10 million buyers, that's",
  "10 million sellers. There are 10",
  "million sellers. Absolutely. There are 10",
  "million Meesho entrepreneurs. And then they",
  "must be selling to 100 million",
  "people or more. And by the",
  "way, we believe that number is",
  "100 million, because then what happened",
  "in 2020?",
];

export const ClipMeesho10mWhatsapp: React.FC = () => (
  <ClipLaneVideo
    videoSrc={staticFile("video/clip-lane/meesho-10m-whatsapp.mp4")}
    headline={
      <>
        <span style={{ color: "#ff5a1f" }}>10 MILLION WHATSAPP GROUPS</span> EXISTED FOR ONE REASON: BUYING FROM MEESHO
      </>
    }
    lines={LINES}
    wordTimings={words}
    durationInFrames={DURATION}
    fps={FPS}
    sourceLabel="SOURCE: Y COMBINATOR · YOUTUBE"
  />
);
