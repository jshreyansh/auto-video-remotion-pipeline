/**
 * KineticCaption — per-word animated caption line
 *
 * Two timing modes:
 *  - `wordTimings` (preferred): real per-word start/end seconds from
 *    Cartesia's WebSocket TTS API (scripts/cartesia_tts_timestamps.py,
 *    generation-time alignment — not a post-hoc estimate). Both which line
 *    is showing AND each word's pop-in frame come directly from when that
 *    word is actually spoken. Requires `lines` to be a verbatim, in-order
 *    breakdown of the narration text (same word count/order), since words
 *    are matched to timings positionally.
 *  - Fallback (`wordTimings` absent, e.g. the local macOS `say` provider,
 *    which has no timestamp API): word-count-proportional split of
 *    `totalDuration` — approximate, not exact.
 */

import React from "react";
import { useCurrentFrame, useVideoConfig, spring, interpolate } from "remotion";
import { GLASS_THEME, type Point, type Theme } from "./modcontv2";

export interface WordTiming {
  word: string;
  start: number; // seconds, relative to this caption's startFrame
  end: number;
}

export interface KineticCaptionProps {
  lines: string[];
  startFrame: number;
  totalDuration: number;
  /** Override automatic word-count-proportional timing — use when lines
   * must instead line up with fixed-width visual events (e.g. a diagram
   * that advances in equal steps regardless of how long each line is to say). */
  lineDurations?: number[];
  /** Real per-word timestamps (seconds) — see file header. When present and
   * word count matches `lines`, this drives both line and word timing. */
  wordTimings?: WordTiming[];
  position?: Point;
  fontSize?: number;
  maxWidth?: number;
  /** Defaults to GLASS_THEME (matches every caption rendered before this
   * prop existed) — pass a theme to make captions match e.g. TERMINAL_THEME. */
  theme?: Partial<Theme>;
  /** Terminal-style: sharp corners, no blur/glow, left-aligned "> " prompt. */
  flat?: boolean;
  /** How each line arrives in the standard (non-flat) style.
   *  - "word" (default): words pop in one at a time, each on the frame it's
   *    actually spoken — the karaoke look every existing clip renders today.
   *  - "line": the whole phrase arrives as one block on the line's first
   *    spoken word. Same typography and position; only the reveal differs.
   * Added for the cycle-3 caption-style hook test (experiments/hook-test-log.json). */
  revealMode?: "word" | "line";
  /** Whether the word currently being spoken is tinted with the theme's
   * primary color while the rest of the line sits in `theme.text`. True
   * (default) matches every clip rendered before this prop existed. */
  highlightActiveWord?: boolean;
}

const WORD_STAGGER = 4; // frames between each word's animation start (non-flat mode only)
const SPRING_CONFIG = { damping: 12, stiffness: 180, mass: 0.6 };
const LINE_SPRING_CONFIG = { damping: 16, stiffness: 160, mass: 0.7 };

// Word-count-proportional line durations, rounded to whole frames while
// keeping the total exactly equal to totalDuration (remainder goes to the
// last line so cumulative boundaries never drift). Fallback only.
function proportionalLineDurations(lines: string[], totalDuration: number): number[] {
  const wordCounts = lines.map((l) => l.trim().split(/\s+/).length);
  const totalWords = wordCounts.reduce((a, b) => a + b, 0);
  const durations = wordCounts.map((wc) => Math.round((wc / totalWords) * totalDuration));
  const drift = totalDuration - durations.reduce((a, b) => a + b, 0);
  durations[durations.length - 1] += drift;
  return durations;
}

interface ResolvedLine {
  words: string[];
  startFrame: number; // relative to caption startFrame
  endFrame: number;
  wordRevealFrames: number[]; // relative to this line's startFrame
}

function resolveLines(
  lines: string[],
  totalDuration: number,
  fps: number,
  lineDurationsOverride?: number[],
  wordTimings?: WordTiming[],
): ResolvedLine[] {
  const lineWordCounts = lines.map((l) => l.trim().split(/\s+/).length);

  if (wordTimings && wordTimings.length === lineWordCounts.reduce((a, b) => a + b, 0)) {
    const result: ResolvedLine[] = [];
    let wordCursor = 0;
    for (let i = 0; i < lines.length; i++) {
      const wc = lineWordCounts[i];
      const lineWords = wordTimings.slice(wordCursor, wordCursor + wc);
      const startSec = lineWords[0].start;
      const endSec = lineWords[lineWords.length - 1].end;
      result.push({
        words: lines[i].trim().split(/\s+/),
        startFrame: Math.round(startSec * fps),
        endFrame: Math.round(endSec * fps),
        wordRevealFrames: lineWords.map((w) => Math.round((w.start - startSec) * fps)),
      });
      wordCursor += wc;
    }
    return result;
  }

  // Fallback: proportional split, fixed per-word stagger.
  const durations = lineDurationsOverride ?? proportionalLineDurations(lines, totalDuration);
  let cursor = 0;
  return lines.map((line, i) => {
    const words = line.trim().split(/\s+/);
    const startFrame = cursor;
    cursor += durations[i];
    return {
      words,
      startFrame,
      endFrame: cursor,
      wordRevealFrames: words.map((_, wi) => wi * WORD_STAGGER),
    };
  });
}

export const KineticCaption: React.FC<KineticCaptionProps> = ({
  lines,
  startFrame,
  totalDuration,
  lineDurations: lineDurationsOverride,
  wordTimings,
  position = { x: 540, y: 1420 },
  // Raised 44 -> 54 (2026-07-14, Meesho review round): captions are
  // watched on TV and in Reels/Shorts alike, and every prior "make it
  // bigger" review has landed on a number higher than whatever was
  // previously the default - so the component floor itself should track
  // the current best-known size, not just per-call overrides. Callers
  // that already pass an explicit fontSize are unaffected.
  fontSize = 54,
  maxWidth = 880,
  theme: tp,
  flat = false,
  revealMode = "word",
  highlightActiveWord = true,
}) => {
  const t = { ...GLASS_THEME, ...tp };
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const relativeFrame = frame - startFrame;

  if (relativeFrame < 0 || lines.length === 0) return null;

  const resolved = resolveLines(lines, totalDuration, fps, lineDurationsOverride, wordTimings);

  // Pick the last line that has actually started, not the first line whose
  // endFrame hasn't passed yet — with real word timings there can be a gap
  // (a natural speech pause) between one line's last word and the next
  // line's first word. Using endFrame alone jumps to the next line early,
  // rendering it at a negative local frame (0% opacity) and blanking the
  // caption for that gap. Holding the previous line through the gap is
  // correct: nothing new has been said yet, so nothing new should show.
  let lineIndex = 0;
  for (let i = 0; i < resolved.length; i++) {
    if (relativeFrame >= resolved[i].startFrame) lineIndex = i;
    else break;
  }
  const current = resolved[lineIndex];
  const localFrame = relativeFrame - current.startFrame;

  // Flat/terminal mode: the whole line arrives as one block (single
  // slide-up-and-fade), not staggered per word — staggering many short
  // words a few frames apart (real speech timing is often that tight)
  // read as a letter-by-letter typewriter effect rather than clean words.
  const lineProgress = flat ? spring({ frame: localFrame, fps, config: LINE_SPRING_CONFIG }) : 1;
  const lineOpacity = flat
    ? interpolate(lineProgress, [0, 1], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" })
    : 1;
  const lineTranslateY = flat ? interpolate(lineProgress, [0, 1], [28, 0], { extrapolateLeft: "clamp" }) : 0;

  if (flat) {
    return (
      <div
        style={{
          position: "absolute",
          left: position.x,
          top: position.y,
          transform: `translate(-50%, -50%) translateY(${lineTranslateY}px)`,
          opacity: lineOpacity,
          maxWidth,
          padding: "14px 20px",
          borderRadius: 4,
          background: t.bg,
          border: `1px solid ${t.primary}4d`,
          display: "flex",
          flexWrap: "wrap",
          justifyContent: "flex-start",
          gap: "0 12px",
        }}
      >
        <span style={{ fontFamily: t.mono, fontWeight: 500, fontSize, color: t.primary }}>{">"}</span>
        {current.words.map((word, i) => (
          <span
            key={`${lineIndex}-${i}`}
            style={{ display: "inline-block", fontFamily: t.mono, fontWeight: 500, fontSize, color: t.text }}
          >
            {word}
          </span>
        ))}
        <span
          style={{
            display: "inline-block",
            width: fontSize * 0.5,
            height: fontSize * 0.9,
            background: t.primary,
            opacity: Math.floor(frame / 15) % 2 === 0 ? 1 : 0,
          }}
        />
      </div>
    );
  }

  // Standard short-form-video caption style (the one most Remotion
  // caption templates converge on): bold sans-serif directly over the
  // footage, no background pill — legibility comes from a thin black
  // stroke, not a box. Words pop in as they're spoken; the most recently
  // revealed word is highlighted in the brand color while earlier words
  // in the line settle to white, drawing the eye to what's being said
  // right now instead of the whole line reading as static text.
  const strokeWidth = Math.max(2, Math.round(fontSize * 0.07));
  // Stroke color must contrast the TEXT, not just sit on the footage:
  // white text (dark themes) gets the classic black outline; dark ink text
  // (PAPER) gets a light paper-colored outline — a black stroke around
  // near-black ink renders as one muddy unreadable blob (caught in review
  // on the first paper-theme video).
  const textIsDark = (() => {
    const m = /^#([0-9a-f]{6})$/i.exec(t.text.trim());
    if (!m) return false;
    const n = parseInt(m[1], 16);
    const lum = 0.299 * ((n >> 16) & 255) + 0.587 * ((n >> 8) & 255) + 0.114 * (n & 255);
    return lum < 128;
  })();
  const strokeColor = textIsDark ? "#fdfbf6" : "#000";
  const activeWordIndex = current.wordRevealFrames.reduce(
    (acc, revealFrame, i) => (localFrame >= revealFrame ? i : acc),
    0,
  );
  // "line" mode collapses the per-word stagger to a single shared reveal at
  // the line's own start, so every word springs in together. Line switching
  // still comes from the real word timings above - only the within-line
  // stagger is removed, not the speech sync.
  const revealFrames =
    revealMode === "line" ? current.words.map(() => 0) : current.wordRevealFrames;

  return (
    <div
      style={{
        position: "absolute",
        left: position.x,
        top: position.y,
        transform: "translate(-50%, -50%)",
        maxWidth,
        display: "flex",
        flexWrap: "wrap",
        justifyContent: "center",
        gap: "0 14px",
      }}
    >
      {current.words.map((word, i) => {
        const wordFrame = localFrame - revealFrames[i];
        const progress = wordFrame < 0 ? 0 : spring({ frame: wordFrame, fps, config: SPRING_CONFIG });
        const opacity = interpolate(progress, [0, 1], [0, 1], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
        });
        const translateY = interpolate(progress, [0, 1], [24, 0], { extrapolateLeft: "clamp" });
        const isActive = i === activeWordIndex;

        return (
          <span
            key={`${lineIndex}-${i}`}
            style={{
              display: "inline-block",
              fontFamily: t.font,
              fontWeight: 800,
              fontSize,
              // t.text, not hardcoded white: every dark theme's text IS
              // white (identical output), but light themes (PAPER) need
              // ink here - white-on-cream was unreadable.
              color: isActive && highlightActiveWord ? t.primary : t.text,
              WebkitTextStroke: `${strokeWidth}px ${strokeColor}`,
              paintOrder: "stroke fill",
              opacity,
              transform: `translateY(${translateY}px)`,
            }}
          >
            {word}
          </span>
        );
      })}
    </div>
  );
};
