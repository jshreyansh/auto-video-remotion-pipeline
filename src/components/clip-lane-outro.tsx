/**
 * ClipLaneOutro — the shared closing beat appended to every clip-lane
 * video going forward (per user request, 2026-07-11): a voiceover saying
 * "comment 'link' for the full video, and follow for more" over the
 * brand's own animated gradient, with two timed animated callout chips
 * (a comment bubble + a heart "like" pop, then a follow chip) synced to
 * the actual words being spoken - not generic captions layered on top.
 *
 * The HeyGen avatar clip that used to play under this beat was removed
 * permanently 2026-07-20 (user direction - "doesn't look that good") -
 * the gradient + chips + narration carry the beat on their own now.
 *
 * Source audio: scripts/clip-lane-outro-narration.txt ->
 * output/clip-lane-outro/segment00.wav (Cartesia, cloned voice). Word
 * timings hardcoded below from segment00.json rather than imported,
 * since this is one fixed, reused asset (not a new script per video).
 */
import React from "react";
import { AbsoluteFill, Audio, Sequence, staticFile, useCurrentFrame, useVideoConfig, spring, interpolate } from "remotion";
import { CINEMATIC_THEME } from "./cinematic";
import type { Theme, Point } from "./modcontv2";
import { ClipLaneVideo } from "./clip-lane-template";
import type { WordTiming, DefinitionCardSpec } from "./clip-lane-template";

/** The narration/chips beat - "comment 'link'... follow for more." */
export const CLIP_LANE_OUTRO_DURATION_SECONDS = 6.5;
/** Brand end card appended after the core outro beat: the CTA chips clear
 * and the channel tagline fades up over the same gradient, while the
 * music (added once, continuously, in ClipLaneVideoWithOutro) keeps playing
 * underneath. */
export const CLIP_LANE_END_CARD_SECONDS = 3;

const HeartIcon: React.FC<{ size?: number; color: string }> = ({ size = 40, color }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill={color} stroke={color} strokeWidth={1}>
    <path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1-1.1a5.5 5.5 0 0 0-7.8 7.8l1 1L12 21l7.8-7.6 1-1a5.5 5.5 0 0 0 0-7.8z" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

const CommentIcon: React.FC<{ size?: number; color?: string }> = ({ size = 36, color = "#fff" }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth={2}>
    <path d="M21 11.5a8.4 8.4 0 0 1-9 8.4 8.6 8.6 0 0 1-3.5-.7L3 21l1.8-5.4a8.4 8.4 0 1 1 16.2-4z" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

const PlusIcon: React.FC<{ size?: number; color?: string }> = ({ size = 34, color = "#000" }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth={3}>
    <line x1={12} y1={5} x2={12} y2={19} strokeLinecap="round" /><line x1={5} y1={12} x2={19} y2={12} strokeLinecap="round" />
  </svg>
);

/** Pop-in/hold/pop-out pill, same spring shape as FollowReminder, plus a
 * looping pulse ring while held - shared timing rhythm for both chips. */
const CalloutChip: React.FC<{
  icon: React.ReactNode;
  text: string;
  position: Point;
  delay: number;
  holdFrames: number;
  accent: string;
  theme: Theme;
}> = ({ icon, text, position, delay, holdFrames, accent, theme: t }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const inP = spring({ frame: frame - delay, fps, config: { damping: 14, stiffness: 170 } });
  const localFrame = frame - delay;
  const outP = interpolate(localFrame - holdFrames, [0, 10], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const scale = interpolate(inP, [0, 1], [0.5, 1], { extrapolateLeft: "clamp" }) * (1 - outP * 0.15);
  const opacity = interpolate(inP, [0, 1], [0, 1], { extrapolateLeft: "clamp" }) * (1 - outP);

  const pulseActive = localFrame >= 6 && localFrame < holdFrames;
  const pulseFrame = pulseActive ? (localFrame - 6) % 40 : 0;
  const pulseP = pulseActive ? pulseFrame / 40 : 0;
  const pulseScale = interpolate(pulseP, [0, 1], [1, 1.5]);
  const pulseOpacity = pulseActive ? interpolate(pulseP, [0, 1], [0.55, 0]) : 0;

  return (
    <div style={{ position: "absolute", left: position.x, top: position.y, transform: `translate(-50%, -50%) scale(${scale})`, opacity }}>
      <div style={{ position: "absolute", inset: 0, borderRadius: 100, border: `2px solid ${accent}`, transform: `scale(${pulseScale})`, opacity: pulseOpacity }} />
      <div
        style={{
          position: "relative",
          display: "flex",
          alignItems: "center",
          gap: 16,
          background: "rgba(12,12,12,0.9)",
          backdropFilter: "blur(10px)",
          border: `1.5px solid ${accent}88`,
          borderRadius: 100,
          padding: "14px 34px 14px 14px",
          boxShadow: `0 10px 28px rgba(0,0,0,0.5), 0 0 20px ${accent}30`,
        }}
      >
        <div style={{ width: 54, height: 54, borderRadius: "50%", background: accent, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
          {icon}
        </div>
        <span style={{ fontFamily: t.font, fontWeight: 800, fontSize: 32, color: "#fff", whiteSpace: "nowrap" }}>{text}</span>
      </div>
    </div>
  );
};

/** Small heart that pops/scales once, like a double-tap "like" - purely
 * decorative accent riding alongside the comment chip, not a real button. */
const LikePop: React.FC<{ position: Point; delay: number; theme: Theme }> = ({ position, delay, theme: t }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const p = spring({ frame: frame - delay, fps, config: { damping: 10, stiffness: 200 } });
  const scale = interpolate(p, [0, 0.5, 1], [0, 1.3, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const opacity = interpolate(p, [0, 1], [0, 1], { extrapolateLeft: "clamp" });
  return (
    <div style={{ position: "absolute", left: position.x, top: position.y, transform: `translate(-50%, -50%) scale(${scale})`, opacity }}>
      <HeartIcon size={64} color={t.primary} />
    </div>
  );
};

/** Soft moving mesh gradient for the end card - three large blurred radial
 * blobs in the brand's own warm orange/amber/black family, slowly drifting
 * position via sine/cosine offsets so it reads as alive rather than a
 * static background, the way an Apple keynote closing slide's gradient
 * moves. Always mounted (cheap - CSS only) so it's already settled from
 * frame 0 rather than popping in. */
const EndCardGradient: React.FC<{ theme: Theme }> = ({ theme: t }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const s = frame / fps;
  return (
    <AbsoluteFill
      style={{
        background: `
          radial-gradient(circle at ${50 + Math.sin(s * 0.6) * 18}% ${35 + Math.cos(s * 0.5) * 14}%, ${t.primary}cc 0%, transparent 55%),
          radial-gradient(circle at ${70 + Math.cos(s * 0.4) * 16}% ${70 + Math.sin(s * 0.7) * 12}%, #ffb64dbb 0%, transparent 50%),
          radial-gradient(circle at ${25 + Math.sin(s * 0.8) * 14}% ${75 + Math.cos(s * 0.6) * 10}%, #7a1d00cc 0%, transparent 55%),
          #000
        `,
      }}
    />
  );
};

export const ClipLaneOutro: React.FC<{
  fps?: number;
  theme?: Partial<Theme>;
  /** Frames (from this component's own local frame 0) over which the
   * picture, narration, and music bed all ramp in together - the other
   * half of the crossfade ClipLaneVideoWithOutro sets up by fading the
   * preceding clip's audio out over the same span and overlapping the two
   * Sequences. 0 (default) is an instant hard-in, for any standalone use. */
  fadeInFrames?: number;
  musicSrc?: string;
  musicVolumeDb?: number;
  /** Set false when a caller (ClipLaneVideoWithOutro) is layering ONE
   * continuous music bed over the whole main+outro timeline itself - see
   * the matching flag on ClipLaneVideo. True (default) for standalone use. */
  includeMusic?: boolean;
  /** When true, skips the "comment 'link'... follow for more" narration
   * and CTA chip beat entirely - just the gradient + end-card text, no
   * voiceover (per-video request, 2026-07-21: some clips shouldn't carry
   * the standard like/follow CTA). Default false preserves the normal
   * beat for every other caller. */
  endCardOnly?: boolean;
}> = ({
  fps = 30,
  theme: tp,
  fadeInFrames = 0,
  musicSrc = "audio/music/storytelling/echo-sax-remake.mp3",
  // Lowered from -14 (2026-07-27, user direction) - matches the same fix
  // in clip-lane-template.tsx so the music bed stays consistent across the
  // main clip and the outro beat.
  musicVolumeDb = -20,
  includeMusic = true,
  endCardOnly = false,
}) => {
  const t = { ...CINEMATIC_THEME, ...tp };
  const frame = useCurrentFrame();
  const fadeInVolume = (baseVolume: number) =>
    fadeInFrames ? interpolate(frame, [0, fadeInFrames], [0, baseVolume], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }) : baseVolume;
  const opacity = fadeInFrames ? interpolate(frame, [0, fadeInFrames], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }) : 1;

  const coreFrames = endCardOnly ? 0 : Math.round(CLIP_LANE_OUTRO_DURATION_SECONDS * fps);
  const textDelay = endCardOnly ? Math.round(0.3 * fps) : coreFrames + Math.round(0.5 * fps);
  const textFadeFrames = Math.round(0.7 * fps);
  const endCardTextOpacity = interpolate(frame, [textDelay, textDelay + textFadeFrames], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const endCardTextY = interpolate(frame, [textDelay, textDelay + textFadeFrames], [16, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill style={{ backgroundColor: "#000", opacity }}>
      {/* Narration is deliberately NOT faded in - it should be fully
          audible from its very first word, even while the picture is still
          fading up visually. A quiet opening line landed as mushy/hard to
          parse; the visual fade-in alone is enough of a transition. */}
      {!endCardOnly && <Audio src={staticFile("audio/clip-lane/outro-narration.wav")} volume={1} />}
      {includeMusic && <Audio src={staticFile(musicSrc)} volume={fadeInVolume(10 ** (musicVolumeDb / 20))} />}

      {/* Soft moving brand-color mesh gradient, "Apple end-card" style -
          sits behind the whole beat, chips and CTA text both float over
          it. Kept in the brand's own warm orange/amber/black family
          rather than introducing off-brand hues. drift is in seconds so
          the blobs read as slowly alive, not static. */}
      <EndCardGradient theme={t} />

      {/* "Stay ahead of the curve with The Missing Context" - fades up as
          the CTA chips clear, holds through the end of the video. */}
      <AbsoluteFill style={{ alignItems: "center", justifyContent: "center", opacity: endCardTextOpacity, transform: `translateY(${endCardTextY}px)` }}>
        <div style={{ textAlign: "center", padding: "0 90px" }}>
          <div style={{ fontFamily: t.font, fontWeight: 900, fontSize: 46, color: "#fff", textTransform: "uppercase", lineHeight: 1.25, textWrap: "balance" as const }}>
            Stay ahead of the curve
          </div>
          <div style={{ fontFamily: t.font, fontWeight: 600, fontSize: 24, color: "rgba(255,255,255,0.65)", textTransform: "uppercase", letterSpacing: "0.08em", margin: "16px 0" }}>
            with
          </div>
          <div style={{ fontFamily: t.font, fontWeight: 900, fontSize: 54, color: "#fff", textTransform: "uppercase" }}>
            The Missing Context
          </div>
        </div>
      </AbsoluteFill>

      {!endCardOnly && (
        <>
          {/* "COMMENT 'LINK'" chip, synced to "Comment 'link' below and I'll
              send you the full video," (0.0s-2.79s). */}
          <Sequence from={0} durationInFrames={Math.round(2.95 * fps)}>
            <CalloutChip
              icon={<CommentIcon />}
              text={"COMMENT “LINK”"}
              position={{ x: 540, y: 1500 }}
              delay={0}
              holdFrames={Math.round(2.75 * fps)}
              accent={t.primary}
              theme={t}
            />
          </Sequence>
          <Sequence from={Math.round(0.3 * fps)} durationInFrames={Math.round(1.6 * fps)}>
            <LikePop position={{ x: 860, y: 1420 }} delay={0} theme={t} />
          </Sequence>

          {/* "FOLLOW" chip, synced to "and make sure you're following,"
              (3.02s) through the end. */}
          <Sequence from={Math.round(3.0 * fps)} durationInFrames={Math.round((CLIP_LANE_OUTRO_DURATION_SECONDS - 3.0) * fps)}>
            <CalloutChip
              icon={<PlusIcon />}
              text="FOLLOW FOR MORE"
              position={{ x: 540, y: 1500 }}
              delay={0}
              holdFrames={Math.round((CLIP_LANE_OUTRO_DURATION_SECONDS - 3.0 - 0.4) * fps)}
              accent="#fff"
              theme={t}
            />
          </Sequence>
        </>
      )}
    </AbsoluteFill>
  );
};

/**
 * ClipLaneVideoWithOutro — drop-in replacement for ClipLaneVideo used by
 * every clip-lane file going forward: renders the clip exactly as before,
 * then appends the shared ClipLaneOutro (now core beat + brand end card)
 * after it. Callers should set their composition's durationInFrames to
 * mainContentDurationInFrames + clipLaneOutroDurationInFrames(fps) via the
 * exported helper, not just the main content's own length - every existing
 * caller already does this via index.tsx, so growing what this returns
 * (to fit the end card) grows every clip's total length automatically.
 */
export const clipLaneOutroDurationInFrames = (fps = 30, endCardOnly = false) =>
  Math.round(((endCardOnly ? 0 : CLIP_LANE_OUTRO_DURATION_SECONDS) + CLIP_LANE_END_CARD_SECONDS) * fps);

/** Length of the main clip's fade-to-black (picture + its own speaker
 * audio) before the outro starts, AND the length of the outro's own
 * picture fade-up on the other side - not an overlap, the two never play
 * simultaneously (a straight crossfade double-exposed both faces at once).
 * The outro's NARRATION audio deliberately does NOT use this - it's fully
 * audible from its first word even while the picture is still fading up
 * visually (see the note in ClipLaneOutro); a quiet opening line was hard
 * to parse. 1.5s reads as a real transition on the picture side. Tune here
 * if a specific clip needs different pacing rather than passing it down
 * from every call site. The music bed does NOT fade either - see the note
 * on the Audio element below for why. */
export const CLIP_LANE_OUTRO_TRANSITION_SECONDS = 1.5;

/** Soft radial glow in the brand accent color, peaking exactly at the cut
 * between the main clip and the outro - fills the dip-to-black moment with
 * a designed beat instead of a blank hold. Mounted symmetrically across the
 * join (see the Sequence `from`/duration below), so this component's own
 * local frame 0..spanFrames peaks at the midpoint, which lands exactly on
 * the join. */
const TransitionGlow: React.FC<{ spanFrames: number; theme: Theme }> = ({ spanFrames, theme: t }) => {
  const frame = useCurrentFrame();
  const opacity = interpolate(frame, [0, spanFrames / 2, spanFrames], [0, 0.4, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  return (
    <AbsoluteFill
      style={{
        opacity,
        background: `radial-gradient(circle at 50% 50%, ${t.primary}88 0%, ${t.primary}22 35%, transparent 70%)`,
      }}
    />
  );
};

export const ClipLaneVideoWithOutro: React.FC<{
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
  speakers?: (import("./speaker-tag").SpeakerTagSpec & { showAtSeconds?: number })[];
  transitionSeconds?: number;
  /** Passed through to ClipLaneVideo — see its overlays doc. */
  overlays?: React.ReactNode;
  /** Passed through to ClipLaneOutro — see its doc. Skips the CTA
   * narration/chips beat, leaving just the gradient + end-card text. */
  endCardOnly?: boolean;
  /** Passed through to ClipLaneVideo. Default 48. */
  headlineFontSize?: number;
  /** Passed through to ClipLaneVideo. */
  headlineLineCount?: number;
}> = ({
  durationInFrames,
  fps = 30,
  transitionSeconds = CLIP_LANE_OUTRO_TRANSITION_SECONDS,
  musicSrc = "audio/music/storytelling/echo-sax-remake.mp3",
  // Lowered from -14 (2026-07-27, user direction) - matches the same fix
  // in clip-lane-template.tsx so the music bed stays consistent across the
  // main clip and the outro beat.
  musicVolumeDb = -20,
  endCardOnly = false,
  ...rest
}) => {
  const transitionFrames = Math.round(transitionSeconds * fps);
  const totalDuration = durationInFrames + clipLaneOutroDurationInFrames(fps, endCardOnly);
  const t = { ...CINEMATIC_THEME };
  return (
    <>
      {/* Permanent black canvas so the dip-to-black always reveals true
          black regardless of the root composition's own default. */}
      <AbsoluteFill style={{ backgroundColor: "#000" }} />
      <Sequence from={0} durationInFrames={durationInFrames}>
        <ClipLaneVideo durationInFrames={durationInFrames} fps={fps} fadeOutFrames={transitionFrames} includeMusic={false} {...rest} />
      </Sequence>
      <Sequence from={durationInFrames} durationInFrames={clipLaneOutroDurationInFrames(fps, endCardOnly)}>
        <ClipLaneOutro fps={fps} fadeInFrames={transitionFrames} includeMusic={false} endCardOnly={endCardOnly} />
      </Sequence>
      <Sequence from={durationInFrames - transitionFrames} durationInFrames={transitionFrames * 2}>
        <TransitionGlow spanFrames={transitionFrames * 2} theme={t} />
      </Sequence>
      {/* One continuous music bed over the WHOLE main+outro+end-card
          timeline, added last/outermost - not separate beds that fade out
          and back in at the join (the video ends, the music doesn't).
          Only fades right at the very last moment so the whole video
          doesn't stop on a hard audio chop. */}
      <Sequence from={0} durationInFrames={totalDuration}>
        <Audio
          src={staticFile(musicSrc)}
          volume={(f: number) => {
            const base = 10 ** (musicVolumeDb / 20);
            const finalFadeFrames = Math.round(0.6 * fps);
            return interpolate(f, [totalDuration - finalFadeFrames, totalDuration], [base, 0], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
            });
          }}
        />
      </Sequence>
    </>
  );
};
