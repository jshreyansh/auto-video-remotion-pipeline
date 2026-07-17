/**
 * Brand Gallery — real rendered preview of every registered brand (logo
 * mark, wordmark, and palette swatches), generic over the BRANDS registry
 * so adding brand-asset-2 later needs no new demo code here.
 */

import React from "react";
import { AbsoluteFill, Img } from "remotion";
import { BRANDS, type Brand } from "./brands";

const Swatch: React.FC<{ hex: string; label: string }> = ({ hex, label }) => (
  <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 8 }}>
    <div style={{ width: 70, height: 70, borderRadius: 12, background: hex, border: "1px solid rgba(255,255,255,0.15)" }} />
    <div style={{ color: "#fff", fontFamily: "monospace", fontSize: 13 }}>{label}</div>
  </div>
);

const BrandPreview: React.FC<{ brand: Brand }> = ({ brand }) => (
  <AbsoluteFill style={{ backgroundColor: brand.theme.bg, alignItems: "center", justifyContent: "center" }}>
    <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 36 }}>
      <Img src={brand.logo.mark} style={{ width: 220 }} />
      <Img src={brand.logo.wordmark} style={{ width: 340 }} />
      {brand.tagline && (
        <div style={{ color: brand.theme.muted, fontFamily: brand.theme.font, fontSize: 18, letterSpacing: "0.05em" }}>
          {brand.tagline.toUpperCase()}
        </div>
      )}
      <div style={{ display: "flex", gap: 24, marginTop: 12 }}>
        <Swatch hex={brand.theme.primary} label="primary" />
        <Swatch hex={brand.theme.bg} label="bg" />
        <Swatch hex={brand.theme.text} label="text" />
      </div>
    </div>
  </AbsoluteFill>
);

export const GalleryBrandAsset1: React.FC = () => <BrandPreview brand={BRANDS["brand-asset-1"]} />;
