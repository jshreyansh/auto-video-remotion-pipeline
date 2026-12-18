import React from "react";
import { Img, staticFile, spring, useCurrentFrame, useVideoConfig, interpolate } from "remotion";
import { WIDTH, HEIGHT } from "../CarouselFrame";
import { SOCIAL_SHARE_THEME } from "./theme";
import { BRAND_ASSET_1 } from "../../brands/brand-asset-1";

const t = SOCIAL_SHARE_THEME;

export const useSocialSpring = (delay: number) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  return spring({ frame: frame - delay, fps, config: { damping: 15, stiffness: 170, mass: 0.8 } });
};

// Top-right identity chip: brand photo + name — the "who posted this"
// anchor every slide of the reference deck carried. Real asset
// (public/brands/brand-asset-1/profile-photo.jpg), not a placeholder
// avatar.
const IdentityChip: React.FC = () => {
  const p = useSocialSpring(2);
  return (
    <div
      style={{
        position: "absolute",
        right: 56,
        top: 56,
        display: "flex",
        alignItems: "center",
        gap: 12,
        background: t.pillBg,
        border: `1px solid ${t.pillBorder}`,
        borderRadius: 999,
        padding: "8px 18px 8px 8px",
        opacity: p,
        transform: `translateY(${interpolate(p, [0, 1], [-10, 0])}px)`,
      }}
    >
      <Img
        src={staticFile("brands/brand-asset-1/profile-photo.jpg")}
        style={{ width: 40, height: 40, borderRadius: "50%", objectFit: "cover" }}
      />
      <div style={{ display: "flex", flexDirection: "column", lineHeight: 1.15 }}>
        <span style={{ fontFamily: t.font, fontWeight: 700, fontSize: 17, color: t.text }}>{BRAND_ASSET_1.name.toUpperCase()}</span>
      </div>
    </div>
  );
};

export const SocialShareFrame: React.FC<{
  slideIndex: number;
  totalSlides: number;
  showSwipeCta?: boolean;
  children?: React.ReactNode;
}> = ({ slideIndex, totalSlides, showSwipeCta = true, children }) => {
  const swipeP = useSocialSpring(30);
  return (
    <div style={{ position: "absolute", inset: 0, background: t.bg, overflow: "hidden" }}>
      {/* faint grid texture — cheap real-feeling background, no external asset */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          backgroundImage:
            "linear-gradient(rgba(255,255,255,0.025) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.025) 1px, transparent 1px)",
          backgroundSize: "54px 54px",
        }}
      />
      <IdentityChip />

      {children}

      <div
        style={{
          position: "absolute",
          left: 56,
          bottom: 44,
          fontFamily: t.mono,
          fontSize: 20,
          color: t.muted,
        }}
      >
        {String(slideIndex).padStart(2, "0")} / {String(totalSlides).padStart(2, "0")}
      </div>

      {showSwipeCta && slideIndex < totalSlides && (
        <div
          style={{
            position: "absolute",
            right: 56,
            bottom: 44,
            fontFamily: t.font,
            fontWeight: 700,
            fontSize: 20,
            letterSpacing: "0.04em",
            color: t.text,
            opacity: swipeP,
          }}
        >
          SWIPE →
        </div>
      )}
    </div>
  );
};

export { WIDTH, HEIGHT };
