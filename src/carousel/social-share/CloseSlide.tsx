import React from "react";
import { Img, staticFile, interpolate } from "remotion";
import { SocialShareFrame, useSocialSpring, WIDTH } from "./SocialShareFrame";
import { SOCIAL_SHARE_THEME } from "./theme";
import { BRAND_ASSET_1 } from "../../brands/brand-asset-1";
import { CategoryPill } from "./CoverSlide";

const t = SOCIAL_SHARE_THEME;

export interface CloseSlideProps {
  eyebrow: string;
  headline: string;
  commentWord: string;
  subtitle: string;
  categories: CategoryPill[];
  slideIndex: number;
  totalSlides: number;
}

export const CloseSlide: React.FC<CloseSlideProps> = ({
  eyebrow,
  headline,
  commentWord,
  subtitle,
  categories,
  slideIndex,
  totalSlides,
}) => {
  const eyebrowP = useSocialSpring(10);
  const headlineP = useSocialSpring(16);
  const subtitleP = useSocialSpring(22);
  const pillsP = useSocialSpring(28);
  const ctaP = useSocialSpring(34);
  const followP = useSocialSpring(40);

  const LEFT = (WIDTH - 968) / 2;

  return (
    <SocialShareFrame slideIndex={slideIndex} totalSlides={totalSlides} showSwipeCta={false}>
      <div
        style={{
          position: "absolute",
          left: LEFT,
          top: 140,
          background: t.pillBg,
          border: `1px solid ${t.pillBorder}`,
          borderRadius: 999,
          padding: "8px 20px",
          fontFamily: t.mono,
          fontWeight: 700,
          fontSize: 18,
          letterSpacing: "0.03em",
          color: t.primary,
          opacity: eyebrowP,
        }}
      >
        {eyebrow.toUpperCase()}
      </div>

      <div
        style={{
          position: "absolute",
          left: LEFT,
          top: 210,
          width: 968,
          fontFamily: t.font,
          fontWeight: 900,
          fontSize: 66,
          lineHeight: 1.15,
          color: t.text,
          opacity: headlineP,
          transform: `translateY(${interpolate(headlineP, [0, 1], [16, 0])}px)`,
        }}
      >
        {headline}{" "}
        <span
          style={{
            display: "inline-block",
            background: t.primary,
            color: t.bg,
            padding: "4px 20px",
            borderRadius: 10,
          }}
        >
          {commentWord.toUpperCase()}
        </span>
      </div>

      <div
        style={{
          position: "absolute",
          left: LEFT,
          top: 460,
          width: 900,
          fontFamily: t.font,
          fontSize: 28,
          lineHeight: 1.4,
          color: t.muted,
          opacity: subtitleP,
        }}
      >
        {subtitle}
      </div>

      <div
        style={{
          position: "absolute",
          left: LEFT,
          top: 580,
          display: "flex",
          flexWrap: "wrap",
          gap: 14,
          width: 968,
          opacity: pillsP,
        }}
      >
        {categories.map((c) => (
          <div
            key={c.label}
            style={{
              display: "flex",
              alignItems: "center",
              gap: 10,
              background: "rgba(255,255,255,0.05)",
              border: `1px solid ${c.color}55`,
              borderRadius: 999,
              padding: "10px 20px",
              fontFamily: t.mono,
              fontSize: 20,
              color: t.text,
            }}
          >
            <div style={{ width: 10, height: 10, borderRadius: "50%", background: c.color }} />
            {c.label} · {c.count}
          </div>
        ))}
      </div>

      {/* Comment-input-styled CTA — a real UI metaphor for "type this
          exact word in the comments," not just a text stamp. */}
      <div
        style={{
          position: "absolute",
          left: LEFT,
          top: 740,
          display: "flex",
          alignItems: "center",
          gap: 14,
          background: "rgba(255,255,255,0.05)",
          border: `1px solid ${t.pillBorder}`,
          borderRadius: 999,
          padding: "14px 26px",
          opacity: ctaP,
          transform: `scale(${ctaP})`,
        }}
      >
        <Img
          src={staticFile("brands/brand-asset-1/profile-photo.jpg")}
          style={{ width: 40, height: 40, borderRadius: "50%", objectFit: "cover" }}
        />
        <span style={{ fontFamily: t.mono, fontSize: 24, fontWeight: 700, color: t.primary }}>{commentWord}</span>
        <div style={{ width: 2, height: 24, background: t.text, opacity: 0.6 }} />
      </div>

      <div
        style={{
          position: "absolute",
          left: LEFT,
          top: 860,
          display: "flex",
          alignItems: "center",
          gap: 12,
          background: "#fff",
          borderRadius: 999,
          padding: "10px 24px 10px 10px",
          opacity: followP,
        }}
      >
        <Img
          src={staticFile("brands/brand-asset-1/profile-photo.jpg")}
          style={{ width: 36, height: 36, borderRadius: "50%", objectFit: "cover" }}
        />
        <span style={{ fontFamily: t.font, fontWeight: 800, fontSize: 20, color: "#111" }}>Follow {BRAND_ASSET_1.name}</span>
      </div>
    </SocialShareFrame>
  );
};
