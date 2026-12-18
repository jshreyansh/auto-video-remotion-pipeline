import React from "react";
import { PaperPanel, TapeStrip, Pin, RankingList, PAPER_THEME } from "../components/paper";
import { CarouselFrame, WIDTH, estimateLines } from "./CarouselFrame";

/**
 * RankingSlide — "Top N by Y" ordered-comparison beats. Distinct from
 * ListSlide (plain enumerable points, no inherent order-by-magnitude) and
 * from a video pipeline's RaceTrack (implies motion/competition — wrong
 * connotation for a static ranked fact). Wraps paper.tsx's RankingList
 * (component-library extension, 2026-07-25), added as a real carousel
 * archetype 2026-08-07.
 */
export interface RankingSlideProps {
  headline: string;
  rows: { label: string; value: number }[];
  caption?: string;
  eyebrow?: string;
  slideIndex: number;
  totalSlides: number;
  accent?: "primary" | "secondary";
}

const headlineFontSize = (headline: string) => (headline.length > 65 ? 42 : headline.length > 40 ? 54 : 66);
const CAPTION_FONT_SIZE = 34;
const PANEL_CENTER_Y = 695;
const ROW_HEIGHT = 68;

export const RankingSlide: React.FC<RankingSlideProps> = ({ headline, rows, caption, eyebrow, slideIndex, totalSlides, accent = "primary" }) => {
  const color = accent === "primary" ? PAPER_THEME.primary : PAPER_THEME.secondary;
  const fontSize = headlineFontSize(headline);
  const headlineLines = estimateLines(headline, fontSize, 760, 0.5);
  const headlineBlockHeight = headlineLines * fontSize * 1.15;
  const listBlockHeight = rows.length * ROW_HEIGHT;
  const captionLines = caption ? estimateLines(caption, CAPTION_FONT_SIZE, 760, 0.52) : 0;
  const captionBlockHeight = caption ? captionLines * CAPTION_FONT_SIZE * 1.35 : 0;
  const stackHeight = headlineBlockHeight + 40 + listBlockHeight + (caption ? 30 + captionBlockHeight : 0);
  const panelHeight = Math.max(480, stackHeight + 180);
  const panelTop = PANEL_CENTER_Y - panelHeight / 2;
  const stackTop = PANEL_CENTER_Y - stackHeight / 2;
  const headlineCenterY = stackTop + headlineBlockHeight / 2;
  const listCenterY = stackTop + headlineBlockHeight + 40 + listBlockHeight / 2;
  const captionCenterY = stackTop + headlineBlockHeight + 40 + listBlockHeight + 30 + captionBlockHeight / 2;
  const watermarkTop = 172;
  const watermarkRoom = panelTop - watermarkTop - 24;
  const watermarkFontSize = eyebrow ? Math.max(0, Math.min(96, watermarkRoom, 940 / (eyebrow.length * 0.56))) : 0;
  return (
    <CarouselFrame eyebrow={eyebrow} slideIndex={slideIndex} totalSlides={totalSlides} accentColor={color}>
      {watermarkFontSize >= 40 && (
        <div
          style={{
            position: "absolute",
            left: WIDTH / 2,
            top: watermarkTop + watermarkRoom / 2 + 24,
            transform: "translate(-50%, -50%)",
            width: 980,
            textAlign: "center",
            fontFamily: PAPER_THEME.mono,
            fontWeight: 800,
            letterSpacing: 2,
            fontSize: watermarkFontSize,
            lineHeight: 1,
            color,
            opacity: 0.14,
            whiteSpace: "nowrap",
          }}
        >
          {eyebrow}
        </div>
      )}
      <PaperPanel position={{ x: WIDTH / 2, y: PANEL_CENTER_Y }} width={940} height={panelHeight} delay={12} seed="ranking-panel" />
      <TapeStrip position={{ x: WIDTH / 2 + 250, y: panelTop + 8 }} width={120} rotate={12} delay={16} />
      <Pin position={{ x: WIDTH / 2 - 250, y: panelTop + 4 }} size={26} delay={22} />
      <div
        style={{
          position: "absolute",
          left: WIDTH / 2,
          top: headlineCenterY,
          transform: "translate(-50%, -50%)",
          width: 800,
          textAlign: "center",
          fontFamily: PAPER_THEME.mono,
          fontWeight: 800,
          fontSize,
          lineHeight: 1.15,
          color: PAPER_THEME.text,
        }}
      >
        {headline}
      </div>
      <RankingList rows={rows} position={{ x: WIDTH / 2, y: listCenterY }} width={760} rowHeight={ROW_HEIGHT} delay={20} stagger={8} barColor={color} />
      {caption && (
        <div
          style={{
            position: "absolute",
            left: WIDTH / 2,
            top: captionCenterY,
            transform: "translate(-50%, -50%)",
            width: 760,
            textAlign: "center",
            fontFamily: PAPER_THEME.mono,
            fontSize: CAPTION_FONT_SIZE,
            lineHeight: 1.35,
            color: PAPER_THEME.text,
          }}
        >
          {caption}
        </div>
      )}
    </CarouselFrame>
  );
};
