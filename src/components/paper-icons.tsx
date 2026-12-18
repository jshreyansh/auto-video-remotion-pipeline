import React from "react";

// Small shared icon set (2026-07-25) — plain inline SVG, `currentColor`
// fill, same convention as src/carousel/icons.tsx's BuildingIcon (kept
// there, carousel-only-referenced today, not migrated). These live under
// src/components/ (not src/carousel/) specifically so both the carousel
// pipeline and the video-clip pipeline can import from one shared place —
// no FontAwesome/icon-library dependency, every icon is a real inline SVG
// path so Remotion stills render it identically to any other component.

export const GlobeIcon: React.FC = () => (
  <svg width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.6}>
    <circle cx="12" cy="12" r="9.5" />
    <ellipse cx="12" cy="12" rx="4.2" ry="9.5" />
    <path d="M2.8 9.5h18.4M2.8 14.5h18.4" />
  </svg>
);

export const InstitutionIcon: React.FC = () => (
  <svg width="30" height="30" viewBox="0 0 24 24" fill="currentColor">
    <path d="M12 2 L22 8 L2 8 Z" />
    <rect x="4" y="9.5" width="2" height="9.5" />
    <rect x="8.4" y="9.5" width="2" height="9.5" />
    <rect x="13.6" y="9.5" width="2" height="9.5" />
    <rect x="18" y="9.5" width="2" height="9.5" />
    <rect x="2.5" y="20" width="19" height="2" />
  </svg>
);

export const DocumentIcon: React.FC = () => (
  <svg width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.6}>
    <path d="M6 2.5h9l4 4v14.5a1 1 0 0 1-1 1H6a1 1 0 0 1-1-1v-17.5a1 1 0 0 1 1-1Z" />
    <path d="M15 2.5v4h4" />
    <path d="M7.5 12h9M7.5 15.5h9M7.5 19h6" />
  </svg>
);

export const SearchIcon: React.FC = () => (
  <svg width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2}>
    <circle cx="10.5" cy="10.5" r="7" />
    <path d="M20.5 20.5 15.6 15.6" strokeLinecap="round" />
  </svg>
);

export const FactoryIcon: React.FC = () => (
  <svg width="30" height="30" viewBox="0 0 24 24" fill="currentColor">
    <path d="M2.5 21V11l5.5 3.2V11l5.5 3.2V11l7.5 4.4V21Z" />
    <rect x="2.5" y="21" width="18.5" height="1.6" />
    <path d="M17 7 15.8 9.4h1L15.5 12l2.7-3H17l1.2-2Z" />
  </svg>
);

// Solid filled folder-with-tab glyph — used by ListSlide's optional
// `icon` prop (folder-per-category accent, e.g. a curated-repo-list
// carousel where each category slide gets its own colored folder mark).
// `color` is a real fill prop (not currentColor-via-wrapper) since each
// category typically needs a distinct accent color set directly by the
// caller, not inherited from surrounding text color.
export const FolderIcon: React.FC<{ color?: string; size?: number }> = ({ color = "#3b3530", size = 44 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill={color}>
    <path d="M2 5.8A1.8 1.8 0 0 1 3.8 4h4.9l2 2.2h11.5A1.8 1.8 0 0 1 24 8v10.2A1.8 1.8 0 0 1 22.2 20H3.8A1.8 1.8 0 0 1 2 18.2Z" />
  </svg>
);
