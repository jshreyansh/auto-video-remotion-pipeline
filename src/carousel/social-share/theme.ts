/**
 * Theme for the "social-carousel-huge-content-share-v1" template family
 * (2026-08-01) — a second carousel archetype set, parallel to the
 * paper-collage "Vox" theme (src/components/paper.tsx + src/carousel/*
 * archetypes registered as HeadlineSlide/ListSlide/etc.). Vox is right for
 * narrative/explainer decks; this template is for dense reference/listicle
 * content (e.g. "N repos you should know") where a bordered dark card grid
 * reads faster than a paper-collage bullet list — modeled structurally on
 * a reference dark-card deck the user shared, rebuilt in this repo's own
 * real brand identity rather than that reference's exact palette.
 *
 * Built directly on BRAND_ASSET_1 ("The Missing Context") — our own
 * established dark theme (bg #1A1A1A, accent #FF5A1F) — not a new palette
 * invented from scratch. "Our feel and taste of colors," not a copy.
 */
import { BRAND_ASSET_1 } from "../../brands/brand-asset-1";

export const SOCIAL_SHARE_THEME = {
  ...BRAND_ASSET_1.theme,
  cardBg: "rgba(255,255,255,0.035)",
  cardBorder: "rgba(255,255,255,0.10)",
  pillBg: "rgba(255,255,255,0.07)",
  pillBorder: "rgba(255,255,255,0.14)",
};

// One accent color per category slide — distinct from PAPER_THEME's warm
// ink palette (this theme is a dark card grid, needs colors that read on
// near-black, not on cream paper). Four is the practical ceiling before
// two colors get hard to tell apart at thumbnail scale.
export const CATEGORY_COLORS = {
  blue: "#5b8def",
  purple: "#a78bfa",
  green: "#34d399",
  gold: "#fbbf24",
} as const;

export type CategoryColorName = keyof typeof CATEGORY_COLORS;
