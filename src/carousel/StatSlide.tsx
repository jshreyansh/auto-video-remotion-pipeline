import React from "react";
import { PaperPanel, CountUp, IconGrid, PAPER_THEME } from "../components/paper";
import { CarouselFrame, WIDTH } from "./CarouselFrame";
import { BuildingIcon } from "./icons";

export interface StatSlideProps {
  value: number;
  total: number;
  label: string;
  eyebrow?: string;
  slideIndex: number;
  totalSlides: number;
}

const GRID_ROWS = 5;
// Canvas grew 1080->1350 tall (2026-07-25) — PANEL_CENTER_Y replaces the
// old hardcoded 560, shifted +135 (half the added 270px) to preserve this
// panel's existing offset-from-center. CountUp/IconGrid were themselves
// offsets from that old 560 center (-180 and +100 respectively) — same
// +135 shift applied, plus a little extra room in the panel/grid height.
const PANEL_CENTER_Y = 695;

// Height was a flat 720 regardless of content until 2026-08-07 — unlike
// every sibling archetype (HeadlineSlide, BigStatSlide, ListSlide),
// which size the panel off their actual content, this one never got the
// 2026-07-25 content-aware pass at all. The number+label block and the
// icon grid are both fixed-size (STAT/GRID constants below don't vary
// with props), so unlike the others there's no per-post estimate needed
// — just replacing the flat 720 guess with the real sum of what's
// actually drawn inside the panel, plus a modest fixed margin.
const NUMBER_BLOCK_HEIGHT = 150 + 8 + 150 * 0.2; // fontSize + gap + label line, matches CountUp below
const GRID_HEIGHT = 300;
const STACK_GAP = 40;

export const StatSlide: React.FC<StatSlideProps> = ({ value, total, label, eyebrow, slideIndex, totalSlides }) => {
  const cols = Math.ceil(total / GRID_ROWS);
  const highlightIndices = Array.from({ length: value }, (_, i) => i);
  const stackHeight = NUMBER_BLOCK_HEIGHT + STACK_GAP + GRID_HEIGHT;
  const panelHeight = Math.max(480, stackHeight + 160);
  const stackTop = PANEL_CENTER_Y - stackHeight / 2;
  const numberCenterY = stackTop + NUMBER_BLOCK_HEIGHT / 2;
  const gridCenterY = stackTop + NUMBER_BLOCK_HEIGHT + STACK_GAP + GRID_HEIGHT / 2;
  return (
    <CarouselFrame eyebrow={eyebrow} slideIndex={slideIndex} totalSlides={totalSlides} accentColor={PAPER_THEME.primary}>
      <PaperPanel position={{ x: WIDTH / 2, y: PANEL_CENTER_Y }} width={920} height={panelHeight} delay={12} seed="stat-panel" />
      <CountUp to={value} position={{ x: WIDTH / 2, y: numberCenterY }} fontSize={150} delay={16} label={label} />
      <IconGrid
        icon={<BuildingIcon />}
        rows={GRID_ROWS}
        cols={cols}
        position={{ x: WIDTH / 2, y: gridCenterY }}
        width={Math.min(780, cols * 62)}
        height={GRID_HEIGHT}
        delay={24}
        stagger={1}
        highlightIndices={highlightIndices}
        highlightColor={PAPER_THEME.primary}
      />
    </CarouselFrame>
  );
};
