/**
 * Brand registry — lookup any configured brand by id. To add another
 * brand: drop its assets in public/brands/<id>/ (+ reference sheets in
 * LIBRARY/brands/<id>/), create src/brands/<id>.ts modeled on
 * brand-asset-1.ts, then register it below.
 */

export type { Brand, BrandLogo } from "./types";
export { BRAND_ASSET_1 } from "./brand-asset-1";

import { BRAND_ASSET_1 } from "./brand-asset-1";

export const BRANDS = {
  "brand-asset-1": BRAND_ASSET_1,
} as const;

export type BrandId = keyof typeof BRANDS;
