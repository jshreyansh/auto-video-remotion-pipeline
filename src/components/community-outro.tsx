/**
 * CommunityOutro — the pipeline's standard closing CTA card: profile
 * photo, brand identity, and a row of community join buttons (real
 * platform logos, any count). Modeled on the common creator-CTA layout
 * (photo card + colored pill buttons) rather than a plain text outro -
 * this is the new default closer for every video going forward, not a
 * one-off for a single video.
 *
 * v2: generalized from hardcoded WhatsApp/Discord props to a `communities`
 * list (any count/platform), and reworked the visual per direct feedback
 * ("make this look like a true designer, beautiful aesthetic one") —
 * corner bracket accents pulled from the brand mark's own motif, a
 * layered photo ring instead of a single flat border, more generous
 * spacing, and evenly-sized buttons regardless of count.
 */

import React from "react";
import { AbsoluteFill, Img, useCurrentFrame, useVideoConfig, spring, interpolate } from "remotion";
import type { Point, Theme } from "./modcontv2";
import { CINEMATIC_THEME } from "./cinematic";

const linear = (frame: number, delay: number, durationFrames: number) =>
  interpolate(frame - delay, [0, durationFrames], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });

export interface CommunityLink {
  label: string;
  iconSrc: string;
  background: string;
  textColor?: string;
}

interface CommunityButtonProps extends CommunityLink {
  width: number;
  delay: number;
  theme: Theme;
}

// Stacked (top to bottom), not a row of differently-colored pills - each
// row shares the SAME neutral bar background, with the platform's real
// brand color living only in the small icon badge circle on the left.
// Redesigned directly off a "Like / Comment / Share / Subscribe" stacked
// reminder-card reference the user supplied: uniform bars, colored circle
// badge, bigger icon + label than the old side-by-side pills ever had.
const CommunityButton: React.FC<CommunityButtonProps> = ({ label, iconSrc, background, width, delay, theme: t }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const p = spring({ frame: frame - delay, fps, config: { damping: 14, stiffness: 140 } });
  const opacity = interpolate(p, [0, 1], [0, 1], { extrapolateLeft: "clamp" });
  const translateX = interpolate(p, [0, 1], [-28, 0], { extrapolateLeft: "clamp" });

  return (
    <div
      style={{
        width,
        boxSizing: "border-box",
        display: "flex",
        alignItems: "center",
        gap: 26,
        padding: "16px 36px 16px 16px",
        borderRadius: 100,
        background: "rgba(255,255,255,0.08)",
        border: "1px solid rgba(255,255,255,0.12)",
        opacity,
        transform: `translateX(${translateX}px)`,
        boxShadow: ["inset 0 1px 0 rgba(255,255,255,0.1)", "0 10px 24px rgba(0,0,0,0.35)"].join(", "),
      }}
    >
      <div
        style={{
          width: 78,
          height: 78,
          borderRadius: "50%",
          background,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          flexShrink: 0,
          boxShadow: "inset 0 1px 0 rgba(255,255,255,0.4), inset 0 -6px 10px rgba(0,0,0,0.15)",
        }}
      >
        <Img src={iconSrc} style={{ width: 42, height: 42, objectFit: "contain" }} />
      </div>
      <span style={{ fontFamily: t.font, fontWeight: 700, fontSize: 38, color: t.text }}>{label}</span>
    </div>
  );
};

// Corner bracket accents, lifted directly from the brand mark's own
// [ ] motif (see LIBRARY/brands/brand-asset-1) instead of a generic
// rounded-rectangle card border — ties the card back to the logo.
const CornerBracket: React.FC<{ corner: "tl" | "tr" | "bl" | "br"; color: string; size?: number }> = ({ corner, color, size = 28 }) => {
  const vertical = corner === "tl" || corner === "tr" ? "top" : "bottom";
  const horizontal = corner === "tl" || corner === "bl" ? "left" : "right";
  const borderProps: React.CSSProperties = {
    position: "absolute",
    [vertical]: -1,
    [horizontal]: -1,
    width: size,
    height: size,
    borderTop: vertical === "top" ? `3px solid ${color}` : undefined,
    borderBottom: vertical === "bottom" ? `3px solid ${color}` : undefined,
    borderLeft: horizontal === "left" ? `3px solid ${color}` : undefined,
    borderRight: horizontal === "right" ? `3px solid ${color}` : undefined,
    borderRadius:
      corner === "tl" ? "10px 0 0 0" : corner === "tr" ? "0 10px 0 0" : corner === "bl" ? "0 0 0 10px" : "0 0 10px 0",
  };
  return <div style={borderProps} />;
};

export const CommunityOutro: React.FC<{
  brandName: string;
  brandLogoSrc: string;
  profilePhotoSrc: string;
  headline: string;
  handle?: string;
  communities: CommunityLink[];
  width?: number;
  position?: Point;
  delay?: number;
  theme?: Partial<Theme>;
}> = ({ brandName, brandLogoSrc, profilePhotoSrc, headline, handle, communities, width = 1020, position = { x: 540, y: 960 }, delay = 0, theme: tp }) => {
  const t = { ...CINEMATIC_THEME, ...tp };
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const cardP = spring({ frame: frame - delay, fps, config: { damping: 16, stiffness: 120 } });
  const cardOpacity = interpolate(cardP, [0, 1], [0, 1], { extrapolateLeft: "clamp" });
  const cardScale = interpolate(cardP, [0, 1], [0.94, 1], { extrapolateLeft: "clamp" });

  const photoP = spring({ frame: frame - delay - 6, fps, config: { damping: 12, stiffness: 160 } });
  const photoScale = interpolate(photoP, [0, 1], [0.6, 1], { extrapolateLeft: "clamp" });
  const photoOpacity = interpolate(photoP, [0, 1], [0, 1], { extrapolateLeft: "clamp" });

  const textOpacity = linear(frame, delay + 16, 14);
  const logoOpacity = linear(frame, delay + 6, 12);

  const contentWidth = width - 2 * 64;
  const buttonGap = 24;

  return (
    <AbsoluteFill>
      {/* Soft radial warmth behind the card - backdrop-blur has nothing
          to actually blur over a perfectly flat color, so the glass
          reads as just "slightly lighter gray" without this. This is a
          deliberate exception to the flat-fill/no-gradient rule used
          everywhere else: it's what makes the glass material itself
          look like glass. */}
      <div
        style={{
          position: "absolute",
          left: position.x,
          top: position.y,
          transform: "translate(-50%, -50%)",
          width: width * 1.4,
          height: width * 1.4,
          background: `radial-gradient(circle, ${t.primary}22 0%, transparent 65%)`,
        }}
      />
      <div
        style={{
          position: "absolute",
          left: position.x,
          top: position.y,
          transform: `translate(-50%, -50%) scale(${cardScale})`,
          opacity: cardOpacity,
          width,
          borderRadius: 28,
          // Liquid Glass material: the real payoff of rdev/liquid-glass-react
          // (mouse-driven elasticity, a bump-map SVG displacement filter for
          // edge refraction) doesn't apply to a static per-frame video render
          // over a plain background - so this adopts its STATIC visual
          // language instead: frosted blur+saturation, and a layered
          // highlight/shadow pair simulating light catching a curved glass
          // edge, rather than a flat single-color border.
          background: "rgba(255,255,255,0.07)",
          backdropFilter: "blur(24px) saturate(150%)",
          WebkitBackdropFilter: "blur(24px) saturate(150%)",
          border: "1px solid rgba(255,255,255,0.12)",
          boxShadow: [
            "inset 0 1px 1px rgba(255,255,255,0.35)",
            "inset 0 -1px 1px rgba(0,0,0,0.25)",
            "inset 0 0 60px rgba(255,255,255,0.03)",
            "0 24px 60px rgba(0,0,0,0.55)",
          ].join(", "),
          padding: "84px 64px 72px",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
        }}
      >
        <CornerBracket corner="tl" color={t.text} size={36} />
        <CornerBracket corner="bl" color={t.text} size={36} />
        <CornerBracket corner="tr" color={t.primary} size={36} />
        <CornerBracket corner="br" color={t.primary} size={36} />

        <div
          style={{
            position: "relative",
            width: 250,
            height: 250,
            transform: `scale(${photoScale})`,
            opacity: photoOpacity,
          }}
        >
          <div style={{ position: "absolute", inset: -14, borderRadius: "50%", border: `1px solid ${t.primary}55` }} />
          <div
            style={{
              width: "100%",
              height: "100%",
              borderRadius: "50%",
              overflow: "hidden",
              border: `5px solid ${t.primary}`,
              boxShadow: `0 12px 32px rgba(0,0,0,0.5), 0 0 0 1px rgba(255,255,255,0.06)`,
            }}
          >
            <Img src={profilePhotoSrc} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
          </div>
        </div>

        <div style={{ marginTop: 38, opacity: logoOpacity, display: "flex", alignItems: "center", gap: 14 }}>
          <Img src={brandLogoSrc} style={{ height: 42, objectFit: "contain" }} />
          <span style={{ fontFamily: t.font, fontWeight: 800, fontSize: 30, color: t.text, letterSpacing: "-0.01em" }}>{brandName}</span>
        </div>

        <div style={{ marginTop: 20, opacity: textOpacity, textAlign: "center" }}>
          <div style={{ fontFamily: t.font, fontWeight: 700, fontSize: 46, color: t.text, lineHeight: 1.25, letterSpacing: "-0.01em" }}>{headline}</div>
          {handle && <div style={{ fontFamily: t.font, fontWeight: 500, fontSize: 24, color: t.muted, marginTop: 12 }}>{handle}</div>}
        </div>

        <div style={{ width: contentWidth, height: 1, background: t.glassBorder, marginTop: 42, marginBottom: 42 }} />

        <div style={{ display: "flex", flexDirection: "column", gap: buttonGap, width: contentWidth }}>
          {communities.map((c, i) => (
            <CommunityButton key={c.label} {...c} width={contentWidth} delay={delay + 26 + i * 8} theme={t} />
          ))}
        </div>
      </div>
    </AbsoluteFill>
  );
};
