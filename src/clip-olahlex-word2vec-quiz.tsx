/**
 * Chris Olah x Lex Fridman Clip Lane #3. Source: "Mechanistic
 * Interpretability explained | Chris Olah and Lex Fridman" (Lex Clips),
 * https://youtu.be/riniamTdUSo, 22:47 total, 28K views. ~37s fair-use
 * commentary excerpt (~2.7% of source), two non-contiguous segments
 * jump-cut together (concat filter) per docs/CLIP_LANE_WORKFLOW.md.
 *
 * The direct-quiz clip of the batch - the closest match to the
 * highest-performing headline pattern found this session (see
 * [[project_cliplane_viral_formula]] memory): a literal answerable
 * question ("king minus man plus woman = ?") posed before the reveal.
 *
 * Note: fixed one whisper mis-hear at display-text level only (word
 * count/timing untouched): "Mykola" -> "Mikolov" (the word2vec paper's
 * actual author, Tomas Mikolov).
 */
import "react";
import React from "react";
import { staticFile } from "remotion";
import { ClipLaneVideo } from "./components/clip-lane-template";
import words from "../public/audio/clip-lane/olahlex-word2vec-quiz-words.json";

export const FPS = 30;
export const DURATION = Math.round(36.8 * FPS);

const LINES = [
  "So for instance, there will",
  "be some direction that seems",
  "to correspond to gender, and",
  "male words will be far",
  "in one direction, and female",
  "words will be in another",
  "direction. And the Mikolov paper",
  "sort of took that idea",
  "seriously. And one consequence of",
  "it is that you can",
  "do this game of playing",
  "sort of arithmetic with words.",
  "So you can do king,",
  "and you can subtract off",
  "the word man and add",
  "the word woman. And so",
  "you're sort of going and",
  "trying to switch the gender.",
  "And indeed, if you do",
  "that, the result will sort",
  "of be close to the",
  "word queen. And you can",
  "do other things like you",
  "can do sushi minus Japan",
  "plus Italy and get pizza,",
  "or different things like this.",
];

export const ClipOlahlexWord2vecQuiz: React.FC = () => (
  <ClipLaneVideo
    videoSrc={staticFile("video/clip-lane/olahlex-word2vec-quiz.mp4")}
    headline={
      <>
        CAN YOU GUESS WHAT <span style={{ color: "#ff5a1f" }}>KING MINUS MAN PLUS WOMAN</span> EQUALS INSIDE AN AI?
      </>
    }
    lines={LINES}
    wordTimings={words}
    durationInFrames={DURATION}
    fps={FPS}
    definitionCard={{
      term: "Word2Vec",
      def: "Turns words into vectors so meaning can be added or subtracted",
      startSeconds: 6,
      durationSeconds: 8,
    }}
    sourceLabel="SOURCE: LEX CLIPS · YOUTUBE"
  />
);
