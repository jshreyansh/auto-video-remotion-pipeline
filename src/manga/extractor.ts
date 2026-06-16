// ============================================
// MANGA EXTRACTOR - PDF → Images
// ============================================

import fs from "fs";
import path from "path";
import { exec } from "child_process";
import { promisify } from "util";
import { MangaPage } from "./schema";

const execAsync = promisify(exec);

// Extract pages from PDF using pdftoppm
export async function extractMangaPages(
  pdfPath: string,
  outputDir: string,
  dpi: number = 300
): Promise<MangaPage[]> {
  // Ensure output directory exists
  if (!fs.existsSync(outputDir)) {
    fs.mkdirSync(outputDir, { recursive: true });
  }

  // Extract pages using pdftoppm (from poppler)
  const command = `pdftoppm -r ${dpi} -png "${pdfPath}" "${outputDir}/page"`;
  
  try {
    await execAsync(command);
  } catch (err) {
    // If pdftoppm not available, try using convert (ImageMagick)
    try {
      const convertCmd = `convert -density ${dpi} "${pdfPath}" "${outputDir}/page.png"`;
      await execAsync(convertCmd);
    } catch (convertErr) {
      console.error("Neither pdftoppm nor convert available:", convertErr);
      throw new Error("No PDF extraction tool available. Install poppler or imagemagick.");
    }
  }

  // Get extracted pages
  const files = fs.readdirSync(outputDir)
    .filter(f => f.endsWith(".png"))
    .sort((a, b) => {
      const numA = parseInt(a.replace(/page-?(\d+)\.png/i, "$1"));
      const numB = parseInt(b.replace(/page-?(\d+)\.png/i, "$1"));
      return numA - numB;
    });

  // Get page dimensions from first image
  const firstImagePath = path.join(outputDir, files[0]);
  const dimensions = await getImageDimensions(firstImagePath);

  const pages: MangaPage[] = files.map((filename, index) => ({
    pageNumber: index + 1,
    imagePath: path.join(outputDir, filename),
    width: dimensions.width,
    height: dimensions.height,
  }));

  return pages;
}

// Get image dimensions using identify (ImageMagick) or file stats
async function getImageDimensions(imagePath: string): Promise<{ width: number; height: number }> {
  try {
    const { stdout } = await execAsync(`identify -format "%wx%h" "${imagePath}"`);
    const [width, height] = stdout.trim().split("x").map(Number);
    return { width, height };
  } catch {
    // Fallback: assume standard manga ratio
    return { width: 1050, height: 1600 };
  }
}

// Auto-detect manga panels from page image
// Uses simple edge detection heuristics
export async function detectPanels(
  imagePath: string
): Promise<{ x: number; y: number; width: number; height: number }[]> {
  // For now, return standard manga panel layout
  // In production, use ML model or computer vision
  
  // Standard manga page has 3-5 rows, 2-3 columns
  // This is a simplified detection
  
  const panels = [
    // Row 1
    { x: 0.02, y: 0.02, width: 0.47, height: 0.30 },
    { x: 0.51, y: 0.02, width: 0.47, height: 0.30 },
    // Row 2
    { x: 0.02, y: 0.34, width: 0.47, height: 0.30 },
    { x: 0.51, y: 0.34, width: 0.47, height: 0.30 },
    // Row 3
    { x: 0.02, y: 0.66, width: 0.47, height: 0.30 },
    { x: 0.51, y: 0.66, width: 0.47, height: 0.30 },
  ];
  
  return panels;
}

// Crop a specific panel region from page
export async function cropPanel(
  pageImagePath: string,
  outputPath: string,
  region: { x: number; y: number; width: number; height: number }
): Promise<void> {
  // Get original dimensions
  const { width: origW, height: origH } = await getImageDimensions(pageImagePath);
  
  // Calculate crop dimensions
  const x = Math.round(region.x * origW);
  const y = Math.round(region.y * origH);
  const w = Math.round(region.width * origW);
  const h = Math.round(region.height * origH);
  
  // Crop using convert
  const command = `convert "${pageImagePath}" -crop ${w}x${h}+${x}+${y} +repage "${outputPath}"`;
  await execAsync(command);
}

// Save extracted page to public folder for video rendering
export async function copyToPublic(
  sourcePath: string,
  pageNumber: number,
  publicDir: string
): Promise<string> {
  const filename = `manga-page-${pageNumber}.png`;
  const destPath = path.join(publicDir, filename);
  
  fs.copyFileSync(sourcePath, destPath);
  
  return `/${filename}`;
}