import React from "react";
import { Img, staticFile, interpolate } from "remotion";
import { SocialShareFrame, useSocialSpring, WIDTH } from "./SocialShareFrame";
import { SOCIAL_SHARE_THEME } from "./theme";
import { BRAND_ASSET_1 } from "../../brands/brand-asset-1";

const t = SOCIAL_SHARE_THEME;
const CENTER = WIDTH / 2;

export interface CategoryPill {
  label: string;
  count: number;
  color: string;
}

// GitHub-on-top, two-tools-below relationship diagram — the real content
// claim of this deck (a curated set of Claude AND Codex repos, all
// hosted on GitHub), not a generic logo cluster. GitHub sits above
// because it's the common host; Claude and Codex branch down from it as
// the two ecosystems the repos serve.
const ToolTree: React.FC<{ delay: number }> = ({ delay }) => {
  const p = useSocialSpring(delay);
  const TOP_Y = 0;
  const TOP_SIZE = 130;
  const BOTTOM_Y = 190;
  const BOTTOM_SIZE = 110;
  const BOTTOM_GAP = 220;
  const logoCard = (src: string, size: number, x: number, y: number, cardDelay: number) => {
    const cp = useSocialSpring(cardDelay);
    return (
      <div
        style={{
          position: "absolute",
          left: x,
          top: y,
          transform: `translate(-50%, -50%) scale(${cp})`,
          width: size,
          height: size,
          background: "#fff",
          borderRadius: 22,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          boxShadow: "0 10px 30px rgba(0,0,0,0.35)",
        }}
      >
        <Img src={staticFile(src)} style={{ width: size * 0.55, height: size * 0.55, objectFit: "contain" }} />
      </div>
    );
  };
  return (
    <div style={{ position: "absolute", left: CENTER, top: 0, width: 1, height: 1 }}>
      <svg
        width="700"
        height={BOTTOM_Y + BOTTOM_SIZE / 2}
        style={{ position: "absolute", left: -350, top: 0, opacity: p }}
      >
        <line x1={350} y1={TOP_SIZE / 2} x2={350 - BOTTOM_GAP} y2={BOTTOM_Y} stroke={t.pillBorder} strokeWidth={2} />
        <line x1={350} y1={TOP_SIZE / 2} x2={350 + BOTTOM_GAP} y2={BOTTOM_Y} stroke={t.pillBorder} strokeWidth={2} />
      </svg>
      {logoCard("logos/github.svg", TOP_SIZE, 0, TOP_Y + TOP_SIZE / 2 - TOP_SIZE / 2, delay + 2)}
      {logoCard("logos/claude.svg", BOTTOM_SIZE, -BOTTOM_GAP, BOTTOM_Y, delay + 6)}
      {logoCard("logos/codex.svg", BOTTOM_SIZE, BOTTOM_GAP, BOTTOM_Y, delay + 6)}
    </div>
  );
};

export interface CoverSlideProps {
  eyebrow: string;
  headlineLead: string;
  headlineAccent: string;
  subtitle: string;
  categories: CategoryPill[];
  slideIndex: number;
  totalSlides: number;
}

export const CoverSlide: React.FC<CoverSlideProps> = ({
  eyebrow,
  headlineLead,
  headlineAccent,
  subtitle,
  categories,
  slideIndex,
  totalSlides,
}) => {
  const eyebrowP = useSocialSpring(20);
  const headlineP = useSocialSpring(24);
  const subtitleP = useSocialSpring(30);
  const pillsP = useSocialSpring(36);

  const TREE_TOP = 210;
  const TEXT_TOP = TREE_TOP + 300;

  return (
    <SocialShareFrame slideIndex={slideIndex} totalSlides={totalSlides}>
      <div style={{ position: "absolute", left: 0, top: TREE_TOP, width: WIDTH }}>
        <ToolTree delay={4} />
      </div>

      <div
        style={{
          position: "absolute",
          left: 56,
          top: TEXT_TOP,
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
          left: 56,
          top: TEXT_TOP + 60,
          width: 968,
          fontFamily: t.font,
          fontWeight: 900,
          fontSize: 76,
          lineHeight: 1.08,
          color: t.text,
          opacity: headlineP,
          transform: `translateY(${interpolate(headlineP, [0, 1], [16, 0])}px)`,
        }}
      >
        {headlineLead} <span style={{ color: t.primary }}>{headlineAccent}</span>
      </div>

      <div
        style={{
          position: "absolute",
          left: 56,
          top: TEXT_TOP + 300,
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
          left: 56,
          top: TEXT_TOP + 400,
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
    </SocialShareFrame>
  );
};
