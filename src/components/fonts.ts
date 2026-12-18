/**
 * Shared Font Loading — Figtree
 *
 * Figtree is the pipeline-wide default typeface (2026-08-06 unification —
 * paper.tsx, brand.tsx, and engine.tsx previously each loaded their own
 * separate families — Anton/Playfair Display/Caveat, Geist Sans/Mono,
 * Inter/JetBrains Mono — which produced visibly inconsistent type across
 * sibling components rendering the same role, e.g. StatSlide's big number
 * read the condensed-label font while BigStatSlide/ComparisonSlide's big
 * numbers read a serif). One family, weight/style/size carry hierarchy
 * instead. Loads the full weight range (300-900) plus italic so every
 * existing fontWeight/fontStyle usage across the theme files keeps working.
 *
 * Safe to import from multiple modules — runs once on first import.
 */

let injected = false;

export function ensureFontsLoaded(): void {
  if (injected || typeof document === "undefined") return;
  injected = true;

  const link = document.createElement("link");
  link.rel = "stylesheet";
  link.href = "https://fonts.googleapis.com/css2?family=Figtree:ital,wght@0,300;0,400;0,500;0,600;0,700;0,800;0,900;1,400;1,500;1,600;1,700&display=swap";
  document.head.appendChild(link);
}

ensureFontsLoaded();
