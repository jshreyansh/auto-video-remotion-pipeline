import React from "react";
import { PaperPanel, DualBarChart, TapeStrip, Pin, PAPER_THEME } from "../components/paper";
import { CarouselFrame, WIDTH } from "./CarouselFrame";

export interface ComparisonSlideProps {
  headline: string;
  rowLabel: string;
  baselineValue: number;
  baselineLabel: string;
  aiValue: number;
  aiLabel: string;
  unit?: string;
  /** draws one hand-drawn arrow from the baseline bar's end to the ai bar's end — the visual "look at the jump" cue, see paper.tsx's DualBarChart */
  showJumpArrow?: boolean;
  eyebrow?: string;
  slideIndex: number;
  totalSlides: number;
}

// Canvas grew 1080->1350 tall (2026-07-25) — PANEL_CENTER_Y replaces the
// old hardcoded 560 (+135, half the added 270px, preserving this panel's
// existing offset-from-center).
const PANEL_CENTER_Y = 695;
// A fixed 580 (this archetype's content never varies — one row, one
// headline) left a large bare canvas margin above and below the panel on
// the actual 1350-tall canvas ("so much empty space" — caught 2026-07-25
// on a real post, same root cause as every other archetype's undersized
// fixed/floor height). Raised alongside a bigger headline and a watermark
// accent filling the headroom above, same treatment as the other
// archetypes, rather than tuned in isolation.
const PANEL_HEIGHT = 820;
const HEADLINE_FONT_SIZE = 62;

export const ComparisonSlide: React.FC<ComparisonSlideProps> = ({
  headline,
  rowLabel,
  baselineValue,
  baselineLabel,
  aiValue,
  aiLabel,
  unit,
  showJumpArrow,
  eyebrow,
  slideIndex,
  totalSlides,
}) => {
  const panelTop = PANEL_CENTER_Y - PANEL_HEIGHT / 2;
  const watermarkTop = 172;
  const watermarkRoom = panelTop - watermarkTop - 24;
  const watermarkFontSize = eyebrow ? Math.max(0, Math.min(96, watermarkRoom, 940 / (eyebrow.length * 0.56))) : 0;
  return (
    <CarouselFrame eyebrow={eyebrow} slideIndex={slideIndex} totalSlides={totalSlides} accentColor={PAPER_THEME.secondary}>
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
            color: PAPER_THEME.secondary,
            opacity: 0.14,
            whiteSpace: "nowrap",
          }}
        >
          {eyebrow}
        </div>
      )}
      <PaperPanel position={{ x: WIDTH / 2, y: PANEL_CENTER_Y }} width={920} height={PANEL_HEIGHT} delay={12} seed="comparison-panel" />
      <TapeStrip position={{ x: WIDTH / 2 - 260, y: panelTop + 8 }} width={120} rotate={-11} delay={16} />
      <Pin position={{ x: WIDTH / 2 + 260, y: panelTop + 4 }} size={26} delay={22} />
      <div
        style={{
          position: "absolute",
          left: WIDTH / 2,
          top: panelTop + 130,
          transform: "translate(-50%, -50%)",
          width: 760,
          textAlign: "center",
          fontFamily: PAPER_THEME.mono,
          fontWeight: 800,
          fontSize: HEADLINE_FONT_SIZE,
          lineHeight: 1.15,
          color: PAPER_THEME.text,
        }}
      >
        {headline}
      </div>
      <DualBarChart
        rows={[{ label: rowLabel, baseline: baselineValue, ai: aiValue, unit }]}
        baselineLabel={baselineLabel}
        aiLabel={aiLabel}
        position={{ x: WIDTH / 2, y: PANEL_CENTER_Y + 100 }}
        width={780}
        rowHeight={190}
        delay={22}
        aiColor={PAPER_THEME.secondary}
        showJumpArrow={showJumpArrow}
      />
    </CarouselFrame>
  );
};
