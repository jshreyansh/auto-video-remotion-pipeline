/**
 * Avatar layout templates - the reusable ways this pipeline composites a
 * HeyGen talking-head clip with graphics, so every avatar video picks from
 * the same shapes instead of hand-placing it per shot.
 *
 *  - AvatarSplitLayout (primary/default): top zone = graphics/animation,
 *    bottom zone = avatar, cropped from the HeyGen render. Gives the avatar
 *    real presence and gives graphics their own dedicated zone instead of
 *    both competing for the same center.
 *  - AvatarPipLayout (situational): full-bleed graphics behind, avatar as
 *    a small circular picture-in-picture bubble. Use for reaction/aside
 *    beats - the bubble is too small to carry a sustained explaining shot.
 *  - AvatarFullBleed (situational): the avatar IS the whole frame - no
 *    reserved graphics zone at all. Use for punchline/emphasis beats where
 *    the presenter should be the entire subject, with text composited
 *    directly over them rather than in a separate zone.
 *
 * Source footage note: generation uses `heygen-generate.sh --fit contain`,
 * which asks HeyGen for its own natural, well-composed framing (full
 * headroom, hands visible, avatar not filling the frame edge-to-edge)
 * instead of the tighter default crop. HeyGen pads that framing with flat
 * near-white letterbox bars to hit the requested aspect ratio; the script
 * strips those bars automatically, leaving a clean 1080x1660 source (not
 * 1080x1920 - the avatar zone math below is tuned against that). This
 * replaced an earlier approach that CSS-shrank the tighter default crop and
 * filled the margin with a blurred copy — worked, but wasted vertical
 * space on manufactured padding instead of getting a better source in the
 * first place. Prefer fixing framing at generation time over compositing
 * tricks when the API actually supports it.
 */
import React from "react";
import { AbsoluteFill, OffthreadVideo } from "remotion";
import type { Theme, Point } from "./modcontv2";
import { CANVAS, SAFE_BOTTOM } from "./layout";

export interface AvatarSplitLayoutProps {
  avatarSrc: string;
  /** 0-1, how much of the canvas height the graphics zone gets. */
  splitRatio?: number;
  /** object-position Y (0-100) into the avatar source video - tune this
   * against a real render to keep the face/hands centered in the cropped
   * bottom zone; don't guess it twice, it's per-avatar-framing.
   * Known recipes (verified on real renders):
   * - "street yapping" look, splitRatio 0.32-0.5: default 51 works.
   * - "recording desk close up" look (fit:cover), splitRatio 0.5:
   *   focusY 22 - the default 51 crops the head off. Note captions must
   *   also move to the lower third (CAPTION_POS) with this, since the
   *   face lands where avatarSplitCaptionPos(0.5) would put text.
   * - "bookshelf" look (avatar_id a078fbed7b494acfa24cc504eae89e64,
   *   motion-trained, fit:contain -> 1080x1660 source), splitRatio 0.5:
   *   default 51 works, same as "street yapping" - no override needed.
   *   Verified 2026-07-07 across all three layouts (split/pip/full-bleed)
   *   with their own defaults, used in fable5-ban-blueprint.tsx. */
  focusY?: number;
  children?: React.ReactNode;
  theme?: Partial<Theme>;
}

/** Where captions should sit in split mode - comfortably below the chin and
 * above where the hands enter frame, verified against a real render rather
 * than assumed. Scales with splitRatio so it stays correct if that changes. */
export const avatarSplitCaptionPos = (splitRatio = 0.32): Point => {
  const splitY = CANVAS.height * splitRatio;
  const avatarZoneHeight = CANVAS.height - splitY;
  return { x: CANVAS.width / 2, y: splitY + avatarZoneHeight * 0.42 };
};

export const AvatarSplitLayout: React.FC<AvatarSplitLayoutProps> = ({
  avatarSrc,
  splitRatio = 0.32,
  focusY = 51,
  children,
}) => {
  const splitY = CANVAS.height * splitRatio;
  const avatarHeight = CANVAS.height - splitY;

  return (
    <AbsoluteFill>
      <div style={{ position: "absolute", top: 0, left: 0, width: CANVAS.width, height: splitY, overflow: "hidden" }}>
        {children}
      </div>
      {/* No seam divider - a visible border line reads as a bordered box
          cut in half. A flush, borderless cut between two real images reads
          as an intentional edit, not a template seam. */}
      <div style={{ position: "absolute", top: splitY, left: 0, width: CANVAS.width, height: avatarHeight, overflow: "hidden" }}>
        <OffthreadVideo
          src={avatarSrc}
          muted
          style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: `50% ${focusY}%` }}
        />
      </div>
    </AbsoluteFill>
  );
};

export interface AvatarPipLayoutProps {
  avatarSrc: string;
  /** Bubble diameter in px - big enough to read expression, small enough to stay "picture in picture". */
  diameter?: number;
  position?: Point;
  focusY?: number;
  children?: React.ReactNode;
  theme?: Partial<Theme>;
}

export const AvatarPipLayout: React.FC<AvatarPipLayoutProps> = ({
  avatarSrc,
  diameter = 360,
  position = { x: CANVAS.width - 220, y: SAFE_BOTTOM - 240 },
  focusY = 20,
  children,
  theme: tp,
}) => {
  const t = { primary: "#ff4000", ...tp };
  return (
    <AbsoluteFill>
      <div style={{ position: "absolute", top: 0, left: 0, width: CANVAS.width, height: CANVAS.height, overflow: "hidden" }}>
        {children}
      </div>
      <div
        style={{
          position: "absolute",
          left: position.x,
          top: position.y,
          width: diameter,
          height: diameter,
          borderRadius: "50%",
          overflow: "hidden",
          transform: "translate(-50%, -50%)",
          border: `3px solid ${t.primary}`,
          boxShadow: "0 10px 30px rgba(0,0,0,0.5)",
        }}
      >
        <OffthreadVideo
          src={avatarSrc}
          muted
          style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: `50% ${focusY}%` }}
        />
      </div>
    </AbsoluteFill>
  );
};

export interface AvatarFullBleedProps {
  avatarSrc: string;
  /** object-position Y (0-100) into the avatar source video. */
  focusY?: number;
  /** Optional background footage/graphic behind the avatar (rare - the
   * avatar is usually shown against its own real background, not a
   * composited one). Dimmed automatically if provided. */
  background?: React.ReactNode;
  children?: React.ReactNode;
  theme?: Partial<Theme>;
}

export const AvatarFullBleed: React.FC<AvatarFullBleedProps> = ({
  avatarSrc,
  focusY = 35,
  background,
  children,
}) => {
  return (
    <AbsoluteFill>
      {background && <AbsoluteFill style={{ filter: "brightness(0.5)" }}>{background}</AbsoluteFill>}
      <OffthreadVideo
        src={avatarSrc}
        muted
        style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: `50% ${focusY}%` }}
      />
      {/* Text/emphasis composited directly over the presenter, not in a
          reserved zone - this is the point of full-bleed mode. */}
      {children}
    </AbsoluteFill>
  );
};
