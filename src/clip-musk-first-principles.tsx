/**
 * Clip-lane batch, 2026-08-01. Source: "The First Principles Method
 * Explained by Elon Musk" (Innomind),
 * https://www.youtube.com/watch?v=NV3sBlRgzTI (full ~168.6s clip — the
 * source video IS the self-contained excerpt, building from the concept
 * straight through the battery-cost example, so no further trimming).
 * Fair-use commentary excerpt with definition-card commentary layer.
 * Per current batch convention this skips the standard outro CTA
 * narration/chips (endCardOnly) — just the gradient + end-card text, no
 * voiceover.
 */
import "react";
import React from "react";
import { staticFile } from "remotion";
import { ClipLaneVideoWithOutro } from "./components/clip-lane-outro";
import words from "../public/audio/clip-lane/musk-first_principles-words.json";

export const FPS = 30;
export const DURATION = 5059;

const LINES = [
  "and then uh I think it's also important",
  "to reason from first principles rather than by",
  "analogy so the normal way that we conduct",
  "Our Lives is we we we we Reason",
  "by analogy um it's we're doing this because",
  "it's like something else that was done or",
  "it's like what um other people are doing",
  "me too type ideas yeah SL yeah slight",
  "iterations on on on a theme um and",
  "and uh and it's because it's it's kind",
  "of mentally easier to Reason by analogy rather",
  "than from first principles but by first principles",
  "is kind of a physics way of looking",
  "at the world and what that really means",
  "is you kind of boil things down to",
  "the most fundamental truths and and say okay",
  "what do we sure as true or or",
  "as sure as possible is true and then",
  "reason up from there uh that takes a",
  "lot more mental energy um give me an",
  "example of that like what's one thing that",
  "you've you've done that on that you feels",
  "work for you sure so um somebody could",
  "say um in fact people do uh that",
  "battery packs are really expensive and that's just",
  "the way they will always be cuz that's",
  "the way they've been in the past um",
  "you're like well no that's that's pretty dumb",
  "you know because if if uh if you",
  "applied that reasoning to anything new that then",
  "you wouldn't be able to to ever get",
  "to that new thing right um so um",
  "you know it's like you can't say oh",
  "you know horses nobody wants a car because",
  "horses are great and we're used to them",
  "and they can eat grass and there's lots",
  "of grass all over the place and you",
  "know there's not like a there's no gasoline",
  "that people can buy so people are never",
  "going to never get never going to get",
  "cars right um people did say that you",
  "know um and and for Batteries they would",
  "say oh it's going to cost you know",
  "historically it's cost six $600 per $600 um",
  "uh per kilowatt hour and so it's not",
  "going to be much better than that in",
  "the future and you say no okay what",
  "what what are the batteries made of so",
  "so first principles would be say okay what",
  "are the material constituents of the batteries what",
  "is the spot market value of the material",
  "constituents so you can say okay it's got",
  "Cobalt nickel aluminum carbon um and some polymers",
  "for separation and a steel can so break",
  "that down in on a material basis and",
  "say okay what if we bought that in",
  "London Metal Exchange what would each of those",
  "things cost like oh jeez uh it's like",
  "$80 uh per kilow hour mhm so clearly",
  "you just need to think of clever ways",
  "to take those materials and combine them into",
  "the shape of a battery cell and you",
  "can have batteries that are much much cheaper",
  "than anyone realizes",
];

export const ClipMuskFirstPrinciples: React.FC = () => (
  <ClipLaneVideoWithOutro
    videoSrc={staticFile("video/clip-lane/musk-first-principles.mp4")}
    headline={
      <>
        ELON MUSK ON <span style={{ color: "#ff5a1f" }}>FIRST PRINCIPLES THINKING</span>: THE MENTAL MODEL BEHIND SPACEX AND TESLA
      </>
    }
    lines={LINES}
    wordTimings={words}
    durationInFrames={DURATION}
    fps={FPS}
    speakers={[
      { name: "Elon Musk", role: "CEO", company: "Tesla & SpaceX", showAtSeconds: 0.4 },
    ]}
    definitionCard={{ term: "FIRST PRINCIPLES", def: "Boiling a problem down to its rawest physical/material facts and reasoning up from there — instead of copying what everyone else already does", startSeconds: 2, durationSeconds: 12 }}
    sourceLabel='SOURCE: INNOMIND · YOUTUBE'
    endCardOnly
  />
);
