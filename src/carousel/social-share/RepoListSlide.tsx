import React from "react";
import { interpolate } from "remotion";
import { SocialShareFrame, useSocialSpring, WIDTH } from "./SocialShareFrame";
import { SOCIAL_SHARE_THEME } from "./theme";
import { RepoCard, RepoCardItem, estimateCardHeight } from "./RepoCard";
import { FolderIcon } from "../../components/paper-icons";
import { estimateLines } from "../CarouselFrame";

const t = SOCIAL_SHARE_THEME;
const LEFT = (WIDTH - 968) / 2;

export interface RepoListSlideProps {
  headline: string;
  /** e.g. "01" — matches the reference deck's "// 01" section numbering, distinct from slideIndex (which is this deck's page number). */
  sectionIndex: string;
  color: string;
  /** Two-part subtitle: a regular-weight lead line, then a bold-weight line — matches the reference's "Kill the generic AI look." / "Palettes, polish and real motion..." pattern. Either half can be omitted. */
  subtitleLead?: string;
  subtitleBold?: string;
  items: RepoCardItem[];
  slideIndex: number;
  totalSlides: number;
}

export const RepoListSlide: React.FC<RepoListSlideProps> = ({
  headline,
  sectionIndex,
  color,
  subtitleLead,
  subtitleBold,
  items,
  slideIndex,
  totalSlides,
}) => {
  const iconP = useSocialSpring(2);
  const headlineP = useSocialSpring(6);
  const countP = useSocialSpring(10);

  // Vertical stack, top to bottom: icon+section-number row, headline,
  // optional subtitle, then cards — each offset computed from the block
  // above it rather than fixed guesses, so a present/absent subtitle
  // doesn't collide with the headline above or leave a gap before cards.
  // TOP_MARGIN matches the identity chip's own top:56 offset (SocialShareFrame)
  // — the icon row previously started flush at y:0, reading as cut off
  // against the canvas edge (caught 2026-08-02 on a real render).
  const TOP_MARGIN = 56;
  const ICON_ROW_H = 56;
  const HEADLINE_TOP = TOP_MARGIN + ICON_ROW_H + 8;
  const HEADLINE_H = 84;
  const SUBTITLE_TOP = HEADLINE_TOP + HEADLINE_H;
  const hasSubtitle = Boolean(subtitleLead || subtitleBold);
  const SUBTITLE_WIDTH = 760;
  const subtitleLines = hasSubtitle
    ? estimateLines(`${subtitleLead ?? ""} ${subtitleBold ?? ""}`.trim(), 26, SUBTITLE_WIDTH, 0.52)
    : 0;
  const SUBTITLE_H = hasSubtitle ? subtitleLines * 26 * 1.4 + 24 : 16;
  const TOP = SUBTITLE_TOP + SUBTITLE_H;
  // Tighter gap for denser lists (5+ items) — a 6-card Build/Design/
  // Research slide overflowed the 1350-tall canvas at the original fixed
  // 24px gap (caught 2026-08-01 on a real render); a 4-item slide has
  // plenty of room either way so only the dense case needs to shrink.
  const cardGap = items.length >= 5 ? 14 : 22;
  const cardHeights = items.map(estimateCardHeight);
  let cursor = TOP;
  const cardTops = cardHeights.map((h) => {
    const top = cursor;
    cursor += h + cardGap;
    return top;
  });

  return (
    <SocialShareFrame slideIndex={slideIndex} totalSlides={totalSlides}>
      <div
        style={{
          position: "absolute",
          left: LEFT,
          top: TOP_MARGIN,
          display: "flex",
          alignItems: "center",
          gap: 18,
          opacity: iconP,
          transform: `translateX(${interpolate(iconP, [0, 1], [-16, 0])}px)`,
        }}
      >
        <FolderIcon color={color} size={56} />
        <div>
          <div style={{ fontFamily: t.mono, fontSize: 22, color: t.muted, letterSpacing: "0.04em" }}>// {sectionIndex}</div>
        </div>
      </div>

      <div
        style={{
          position: "absolute",
          left: LEFT,
          top: HEADLINE_TOP,
          fontFamily: t.font,
          fontWeight: 900,
          fontSize: 74,
          color: t.text,
          opacity: headlineP,
        }}
      >
        {headline}
      </div>

      {/* Below the identity chip (SocialShareFrame renders that at
          right:56/top:56, spanning to ~y112) — the only free slot in this
          corner: the frame's own index pill occupies y≈-6..30 above it,
          leaving no room for a third pill stacked between them. An
          earlier version at top:8 collided with that index pill
          (caught 2026-08-01); subtitle width narrowed below to keep clear
          of this pill horizontally too. */}
      <div
        style={{
          position: "absolute",
          right: LEFT,
          top: 120,
          background: "rgba(255,255,255,0.06)",
          border: `1px solid ${color}55`,
          color,
          borderRadius: 999,
          padding: "10px 22px",
          fontFamily: t.mono,
          fontWeight: 700,
          fontSize: 20,
          opacity: countP,
        }}
      >
        {items.length} REPOS
      </div>

      {hasSubtitle && (
        <div
          style={{
            position: "absolute",
            left: LEFT,
            top: SUBTITLE_TOP,
            width: SUBTITLE_WIDTH,
            fontFamily: t.font,
            fontSize: 26,
            lineHeight: 1.4,
            color: t.muted,
            opacity: headlineP,
          }}
        >
          {subtitleLead && <span>{subtitleLead} </span>}
          {subtitleBold && <span style={{ fontWeight: 800, color: t.text }}>{subtitleBold}</span>}
        </div>
      )}

      {items.map((item, i) => (
        <RepoCard key={i} item={item} x={LEFT} y={cardTops[i]} height={cardHeights[i]} color={color} delay={16 + i * 5} />
      ))}
    </SocialShareFrame>
  );
};
