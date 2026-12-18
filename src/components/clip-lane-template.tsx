/**
 * Clip Lane — shared template for repurposed-footage clips (see
 * docs/CLIP_LANE_WORKFLOW.md). Extracted after the first hand-built clip
 * (src/clip-spacex-moondriver.tsx) so the letterbox geometry, headline
 * style, definition-card pattern, and source-attribution treatment don't
 * get hand-copied and drift across every new clip - one component, one
 * place to fix a layout bug.
 *
 * Deliberately NOT cropping the source: earlier feedback on the first
 * clip was that a tight crop lost framing/context. This always scales
 * the landscape source to fit width 1080 and letterboxes (black bars)
 * rather than cropping, regardless of caller.
 */

import React from "react";
import { Audio, Sequence, staticFile, AbsoluteFill, OffthreadVideo, Img, interpolate, useCurrentFrame } from "remotion";
import { KineticCaption } from "./kinetic-captions";
import { CINEMATIC_THEME } from "./cinematic";
import { BRAND_ASSET_1 } from "../brands";
import { SpeakerTag, type SpeakerTagSpec } from "./speaker-tag";

const T = CINEMATIC_THEME;

// Flattens a headline ReactNode (always a plain string plus at most one
// colored <span> for emphasis, per every clip file's own convention) down
// to its raw text, so the definitionCard positioning below can estimate
// how many lines the headline will actually wrap to - see that comment
// for why this matters.
const extractText = (node: React.ReactNode): string => {
  if (typeof node === "string") return node;
  if (typeof node === "number") return String(node);
  if (Array.isArray(node)) return node.map(extractText).join("");
  if (React.isValidElement(node)) {
    const props = node.props as { children?: React.ReactNode };
    return extractText(props.children);
  }
  return "";
};

export const VIDEO_H = 608; // 1080 * 9/16, letterboxed into the 1920-tall canvas
export const VIDEO_TOP = (1920 - VIDEO_H) / 2;
export const VIDEO_BOTTOM = VIDEO_TOP + VIDEO_H;

export interface WordTiming {
  word: string;
  start: number;
  end: number;
}

export interface DefinitionCardSpec {
  term: string;
  def: string;
  startSeconds: number;
  durationSeconds: number;
  /** Size of the explanation line. Default 22. */
  defFontSize?: number;
}

export const ClipLaneVideo: React.FC<{
  videoSrc: string;
  musicSrc?: string;
  musicVolumeDb?: number;
  headline: React.ReactNode;
  lines: string[];
  wordTimings: WordTiming[];
  durationInFrames: number;
  fps?: number;
  definitionCard?: DefinitionCardSpec;
  sourceLabel: string;
  /** Optional name/title/company tags, one per speaker who appears in this
   * clip - see src/components/speaker-tag.tsx. Each shows once, timed to
   * when the camera actually cuts to that person (showAtSeconds), not a
   * flat clip-start delay - so it doesn't fire during a wide group shot
   * before they're on screen. Omit showAtSeconds to fall back to showing
   * at clip start (use this when the clip never gives that speaker a
   * clean solo cutaway). */
  speakers?: (SpeakerTagSpec & { showAtSeconds?: number })[];
  /** How many frames before the clip's natural end to fade BOTH the
   * picture (to black - there's no outro playing underneath to dissolve
   * into, this is a sequential dip-to-black, not a crossfade) and the
   * source's native audio down to silence - used by ClipLaneVideoWithOutro.
   * 0 (default) keeps full opacity/volume right up to the last frame,
   * matching every existing caller that doesn't use the outro. */
  fadeOutFrames?: number;
  /** Set false when a caller (ClipLaneVideoWithOutro) is layering ONE
   * continuous music bed over the whole main+outro timeline itself - the
   * music should never be duplicated/faded per-section, only the source's
   * own speaker audio fades at the join. True (default) for every standalone
   * caller, which still wants this component to own its own music. */
  includeMusic?: boolean;
  /** Extra graphic layer rendered above the captions — paper stat chips
   * (TornLabel etc.) timed to a spoken number, the Vox-collage vocabulary
   * applied sparingly over footage. Caller positions in canvas coords;
   * the free zone below the captions (~y 1530-1680; hug the captions, don't sink to the bottom) is the safe area —
   * the video band, SpeakerTag corner, and definitionCard top are taken. */
  overlays?: React.ReactNode;
  /** Caption presentation, passed straight through to KineticCaption. Both
   * default to the karaoke look every clip has rendered to date (per-word
   * pop-in, spoken word tinted brand-orange); they exist so the cycle-3
   * caption-style hook test can vary presentation while holding footage,
   * cut, headline and captions text byte-identical. See
   * experiments/hook-test-log.json. */
  captionRevealMode?: "word" | "line";
  captionHighlightActiveWord?: boolean;
  /** Default 48. */
  headlineFontSize?: number;
  /** Real line count when the headline uses explicit <br/>s; replaces the
   * estimate that positions definitionCard. */
  headlineLineCount?: number;
}> = ({
  videoSrc,
  musicSrc = "audio/music/storytelling/echo-sax-remake.mp3",
  // Lowered from -14 (2026-07-27, user direction) - speaker was getting
  // drowned out by the music bed in some clips. -20 is a real, audible cut
  // (~6dB, roughly half the perceived loudness), not a token nudge.
  musicVolumeDb = -20,
  headline,
  lines,
  wordTimings,
  durationInFrames,
  fps = 30,
  definitionCard,
  sourceLabel,
  speakers,
  fadeOutFrames = 0,
  includeMusic = true,
  overlays,
  captionRevealMode = "word",
  captionHighlightActiveWord = true,
  headlineFontSize = 48,
  headlineLineCount,
}) => {
  const frame = useCurrentFrame();
  const fadeStart = durationInFrames - fadeOutFrames;
  const fadeVolume = (baseVolume: number) => (f: number) =>
    fadeOutFrames
      ? interpolate(f, [fadeStart, durationInFrames], [baseVolume, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" })
      : baseVolume;
  const contentOpacity = fadeOutFrames
    ? interpolate(frame, [fadeStart, durationInFrames], [1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" })
    : 1;

  // Real dynamic headline height, not a fixed 3-line guess — the
  // guess-based definitionCard position (a hardcoded top:410) had only
  // ~1px of margin against an ASSUMED 3-line headline, and broke for
  // real the moment headlines got longer (2026-07-29: switching every
  // clip's headline convention to always lead with "NAME: ..." made
  // headlines longer on average, wrapping to 4 lines on some clips,
  // pushing the headline's top edge up into the definitionCard's fixed
  // slot - the card visibly overlapped/blocked the headline text on a
  // real posted clip). HEADLINE_CHAR_WIDTH_EM is a rough estimate for
  // this bold uppercase sans at 48px (same estimation technique as the
  // carousel pipeline's estimateLines helper) - not pixel-exact, but
  // paired with a real gap below it's enough to never collide again.
  const HEADLINE_FONT_SIZE = headlineFontSize;
  const HEADLINE_LINE_HEIGHT = HEADLINE_FONT_SIZE * 1.15;
  const HEADLINE_WIDTH = 940;
  const HEADLINE_CHAR_WIDTH_EM = 0.56;
  const headlineText = extractText(headline);
  const headlineLines = headlineLineCount ?? Math.max(
    1,
    Math.ceil((headlineText.length * HEADLINE_FONT_SIZE * HEADLINE_CHAR_WIDTH_EM) / HEADLINE_WIDTH)
  );
  const HEADLINE_BOTTOM = VIDEO_TOP - 24;
  const headlineTopEdge = HEADLINE_BOTTOM - headlineLines * HEADLINE_LINE_HEIGHT;
  // Real gap + a floor so the card can never climb high enough to crowd
  // the brand logo (top:140, ~44px tall) even for an unusually long
  // headline that wraps to 5+ lines.
  const DEFINITION_CARD_GAP = 36;
  const DEFINITION_CARD_BOTTOM_FLOOR = 240;
  const definitionCardBottom = Math.max(DEFINITION_CARD_BOTTOM_FLOOR, headlineTopEdge - DEFINITION_CARD_GAP);

  return (
  <AbsoluteFill style={{ backgroundColor: "#000", opacity: contentOpacity }}>
    {includeMusic && <Audio src={staticFile(musicSrc)} volume={fadeVolume(10 ** (musicVolumeDb / 20))} />}

    <div style={{ position: "absolute", top: VIDEO_TOP, left: 0, width: 1080, height: VIDEO_H, overflow: "hidden" }}>
      <OffthreadVideo src={videoSrc} volume={fadeVolume(1)} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
    </div>

    <div style={{ position: "absolute", top: 140, left: 36, zIndex: 999, opacity: 0.9 }}>
      <Img src={staticFile("brands/brand-asset-1/logo-mark.png")} style={{ height: 44, objectFit: "contain" }} />
    </div>

    <div style={{ position: "absolute", left: 540, top: HEADLINE_BOTTOM, transform: "translate(-50%, -100%)", textAlign: "center", width: HEADLINE_WIDTH }}>
      <div style={{ fontFamily: T.font, fontWeight: 900, fontSize: HEADLINE_FONT_SIZE, lineHeight: 1.15, color: "#fff", textTransform: "uppercase" }}>{headline}</div>
    </div>

    {definitionCard && (
      <Sequence from={Math.round(definitionCard.startSeconds * fps)} durationInFrames={Math.round(definitionCard.durationSeconds * fps)}>
        <div
          style={{
            position: "absolute",
            left: 540,
            // Bottom-anchored (grows upward), computed from the ACTUAL
            // headline's estimated height above, not a hardcoded guess -
            // see the real-collision comment above this component's
            // return statement for what broke and why.
            top: definitionCardBottom,
            transform: "translate(-50%, -100%)",
            // maxWidth + wrapping (fixed 2026-07-27 - a long `def` sentence
            // with the old nowrap+no-maxWidth combo rendered as one
            // unbroken line that ran off both edges of the 1080-wide
            // canvas instead of wrapping inside the card).
            maxWidth: 900,
            width: "max-content",
            padding: "20px 34px",
            borderRadius: 20,
            background: "rgba(10,10,10,0.85)",
            backdropFilter: "blur(10px)",
            border: `1.5px solid ${T.primary}88`,
            boxShadow: `0 0 20px ${T.primary}40, 0 10px 26px rgba(0,0,0,0.5)`,
            textAlign: "center",
          }}
        >
          <div style={{ color: T.primary, fontFamily: T.font, fontWeight: 900, fontSize: 36, textTransform: "uppercase", letterSpacing: "0.03em", whiteSpace: "nowrap" }}>{definitionCard.term}</div>
          <div style={{ color: "rgba(255,255,255,0.8)", fontFamily: T.mono, fontSize: definitionCard.defFontSize ?? 22, marginTop: 6, lineHeight: 1.35 }}>{definitionCard.def}</div>
        </div>
      </Sequence>
    )}

    <Sequence from={0} durationInFrames={fps * 4}>
      <div style={{ position: "absolute", left: 540, top: 1840, transform: "translate(-50%, -50%)", fontFamily: T.mono, fontSize: 14, color: "rgba(255,255,255,0.5)", textAlign: "center" }}>
        {sourceLabel}
      </div>
    </Sequence>

    {speakers?.map((speaker) => (
      <SpeakerTag
        key={speaker.name}
        speaker={speaker}
        position={{ x: 48, y: VIDEO_BOTTOM - 64 }}
        delay={Math.round((speaker.showAtSeconds ?? 0.4) * fps)}
        holdFrames={Math.round(3.4 * fps)}
        theme={T}
      />
    ))}

    <KineticCaption
      lines={lines}
      startFrame={0}
      totalDuration={durationInFrames}
      wordTimings={wordTimings}
      position={{ x: 540, y: VIDEO_BOTTOM + 66 }}
      fontSize={56}
      maxWidth={980}
      theme={T}
      revealMode={captionRevealMode}
      highlightActiveWord={captionHighlightActiveWord}
    />

    {overlays}
  </AbsoluteFill>
  );
};
