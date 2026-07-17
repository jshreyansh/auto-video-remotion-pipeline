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
}> = ({
  videoSrc,
  musicSrc = "audio/music/storytelling/echo-sax-remake.mp3",
  musicVolumeDb = -14,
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

  return (
  <AbsoluteFill style={{ backgroundColor: "#000", opacity: contentOpacity }}>
    {includeMusic && <Audio src={staticFile(musicSrc)} volume={fadeVolume(10 ** (musicVolumeDb / 20))} />}

    <div style={{ position: "absolute", top: VIDEO_TOP, left: 0, width: 1080, height: VIDEO_H, overflow: "hidden" }}>
      <OffthreadVideo src={videoSrc} volume={fadeVolume(1)} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
    </div>

    <div style={{ position: "absolute", top: 140, left: 36, zIndex: 999, opacity: 0.9 }}>
      <Img src={staticFile("brands/brand-asset-1/logo-mark.png")} style={{ height: 44, objectFit: "contain" }} />
    </div>

    <div style={{ position: "absolute", left: 540, top: VIDEO_TOP - 24, transform: "translate(-50%, -100%)", textAlign: "center", width: 940 }}>
      <div style={{ fontFamily: T.font, fontWeight: 900, fontSize: 48, lineHeight: 1.15, color: "#fff", textTransform: "uppercase" }}>{headline}</div>
    </div>

    {definitionCard && (
      <Sequence from={Math.round(definitionCard.startSeconds * fps)} durationInFrames={Math.round(definitionCard.durationSeconds * fps)}>
        <div
          style={{
            position: "absolute",
            left: 540,
            // Anchored ABOVE the headline in the top black zone (user
            // direction 2026-07-14) - previously sat at the top of the
            // video band; before that it collided with SpeakerTag at the
            // bottom. Headline top edge is ~VIDEO_TOP-175 for 3 lines, so
            // the card centers at 410 and stays clear of both headline
            // and the brand logo (top:140).
            top: 410,
            transform: "translate(-50%, -50%)",
            padding: "20px 34px",
            borderRadius: 20,
            background: "rgba(10,10,10,0.85)",
            backdropFilter: "blur(10px)",
            border: `1.5px solid ${T.primary}88`,
            boxShadow: `0 0 20px ${T.primary}40, 0 10px 26px rgba(0,0,0,0.5)`,
            textAlign: "center",
            whiteSpace: "nowrap",
          }}
        >
          <div style={{ color: T.primary, fontFamily: T.font, fontWeight: 900, fontSize: 36, textTransform: "uppercase", letterSpacing: "0.03em" }}>{definitionCard.term}</div>
          <div style={{ color: "rgba(255,255,255,0.8)", fontFamily: T.mono, fontSize: 22, marginTop: 6 }}>{definitionCard.def}</div>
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
    />

    {overlays}
  </AbsoluteFill>
  );
};
