/**
 * SpeakerTag — clip-lane's answer to "who is this person" (user request,
 * 2026-07-11): a brief name/title/company identification card shown once,
 * at the start of a clip, for whoever is speaking - podcast/documentary
 * convention rather than showing it every time someone talks. Wraps the
 * existing LowerThird (src/components/gallery-media.tsx) - reused as-is
 * for the visual design, this just adds the show-once-then-fade-out
 * timing contract clip-lane needs.
 *
 * Only ever shows ONE tag per clip, for the person the clip is actually
 * about/featuring - clip-lane clips are short single-topic excerpts, so
 * there's no real need to re-tag every speaker change within one clip
 * (unlike a full-length episode). If a clip's excerpt is a back-and-forth
 * between two people, pick whichever one the clip is really "by".
 */
import React from "react";
import { AbsoluteFill, useCurrentFrame, useVideoConfig, interpolate } from "remotion";
import { LowerThird } from "./gallery-media";
import type { Point, Theme } from "./modcontv2";

export interface SpeakerTagSpec {
  name: string;
  role: string;
  company: string;
}

export const SpeakerTag: React.FC<{
  speaker: SpeakerTagSpec;
  position: Point;
  /** frame the tag starts sliding in - default 0 (right at clip start) */
  delay?: number;
  /** how long it stays fully visible before fading out, in frames */
  holdFrames?: number;
  theme?: Partial<Theme>;
}> = ({ speaker, position, delay = 0, holdFrames = 110, theme }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const localFrame = frame - delay;
  const fadeOutFrames = Math.round(0.6 * fps);
  const outOpacity = interpolate(localFrame - holdFrames, [0, fadeOutFrames], [1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  if (localFrame < 0 || localFrame > holdFrames + fadeOutFrames) return null;

  return (
    <AbsoluteFill style={{ opacity: outOpacity, pointerEvents: "none" }}>
      <LowerThird title={speaker.name} subtitle={`${speaker.role}, ${speaker.company}`} position={position} delay={delay} theme={theme} />
    </AbsoluteFill>
  );
};
