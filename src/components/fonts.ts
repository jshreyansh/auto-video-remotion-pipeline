/**
 * ContentForge v4 — Font Loading
 *
 * Loads Google Fonts for premium typography in rendered frames.
 * Safe to import from multiple modules — runs once on first import.
 */

let injected = false;

export function ensureFontsLoaded(): void {
  if (injected || typeof document === "undefined") return;
  injected = true;

  const links = [
    "https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800;900&display=swap",
    "https://fonts.googleapis.com/css2?family=JetBrains+Mono:wght@400;500;600;700&display=swap",
  ];

  for (const href of links) {
    const link = document.createElement("link");
    link.rel = "stylesheet";
    link.href = href;
    document.head.appendChild(link);
  }
}

ensureFontsLoaded();
