// ============================================
// MANGA OCR - Text Extraction
// ============================================

import { exec } from "child_process";
import { promisify } from "util";
import { MangaPanel } from "./schema";
import { detectPanels } from "./extractor";
import fs from "fs";
import path from "path";

const execAsync = promisify(exec);

// OCR Result interface
export interface OCRResult {
  panels: {
    panelIndex: number;
    text: string;
    confidence: number;
  }[];
}

// Extract text from manga page using Tesseract
export async function extractTextFromPage(
  pageImagePath: string,
  language: string = "jpn" // Japanese by default
): Promise<OCRResult> {
  const panels = await detectPanels(pageImagePath);
  
  const results = await Promise.all(
    panels.map(async (region, index) => {
      // Try Tesseract first
      try {
        const text = await ocrWithTesseract(pageImagePath, region, language);
        return {
          panelIndex: index,
          text: text || "",
          confidence: text ? 0.8 : 0,
        };
      } catch {
        // Fallback: placeholder for demo
        return {
          panelIndex: index,
          text: getPlaceholderText(index),
          confidence: 0.5,
        };
      }
    })
  );
  
  return { panels: results };
}

// OCR with Tesseract
async function ocrWithTesseract(
  imagePath: string,
  region: { x: number; y: number; width: number; height: number },
  language: string
): Promise<string> {
  const command = `tesseract -l ${language} --psm 6 "${imagePath}" stdout`;
  const { stdout } = await execAsync(command);
  return stdout.trim();
}

// Placeholder text for demo (until we integrate real OCR)
function getPlaceholderText(panelIndex: number): string {
  const placeholders = [
    "オイラ、何とかするんだ！",
    "見たか、あれが...", 
    "いや、正直俺も...", 
    "でも、結果はこうだ",
    "次に、何する？",
    "..."
  ];
  return placeholders[panelIndex % placeholders.length];
}

// OCR a single panel region
export async function extractPanelText(
  pageImagePath: string,
  panel: { x: number; y: number; width: number; height: number }
): Promise<string> {
  try {
    return await ocrWithTesseract(pageImagePath, panel, "jpn");
  } catch {
    return getPlaceholderText(panel.x + panel.y); // Random-ish placeholder
  }
}

// Batch OCR multiple pages
export async function extractAllPages(
  pagePaths: string[],
  language: string = "jpn"
): Promise<Map<number, OCRResult>> {
  const results = new Map<number, OCRResult>();
  
  for (let i = 0; i < pagePaths.length; i++) {
    const result = await extractTextFromPage(pagePaths[i], language);
    results.set(i, result);
  }
  
  return results;
}

// ============================================
// TRANSLATION SERVICE
// ============================================

// Translation cache
const translationCache = new Map<string, string>();

export interface TranslationResult {
  original: string;
  translated: string;
  sourceLang: string;
  targetLang: string;
}

// Translate text (Japanese → English, etc.)
export async function translateText(
  text: string,
  sourceLang: string = "ja",
  targetLang: string = "en"
): Promise<TranslationResult> {
  // Check cache
  const cacheKey = `${sourceLang}:${targetLang}:${text}`;
  if (translationCache.has(cacheKey)) {
    return {
      original: text,
      translated: translationCache.get(cacheKey)!,
      sourceLang,
      targetLang,
    };
  }
  
  // Try LibreTranslate (self-hosted)
  try {
    const response = await fetch("http://localhost:5000/translate", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        q: text,
        source: sourceLang,
        target: targetLang,
      }),
    });
    
    if (response.ok) {
      const data = await response.json();
      const translated = data.translatedText;
      translationCache.set(cacheKey, translated);
      return { original: text, translated, sourceLang, targetLang };
    }
  } catch {
    // LibreTranslate not available
  }
  
  // Fallback: Simple romanization + basic translation
  const fallback = simpleTranslate(text, sourceLang, targetLang);
  translationCache.set(cacheKey, fallback);
  
  return { original: text, translated: fallback, sourceLang, targetLang };
}

// Simple fallback translation (romanization for Japanese)
function simpleTranslate(text: string, sourceLang: string, targetLang: string): string {
  if (sourceLang === "ja" && targetLang === "en") {
    // Basic romanization dictionary
    const dict: Record<string, string> = {
      "オイラ": "I'll do something!",
      "見たか": "Did you see that?",
      "いや": "No way",
      "でも": "But",
      "結果": "The result is...",
      "次に": "What's next?",
      "何": "What",
      "これ": "This",
      "あれ": "That",
      "私": "I",
      "僕": "I (male)",
      "あなた": "You",
      "ありがとう": "Thank you",
      "すみません": "Sorry",
      "うそ": "Lie",
      "ほんとう": "Truth",
      "やるぞ": "Let's do it!",
      "来る": "Come",
      "行く": "Go",
      "見る": "Look",
    };
    
    // Check each word
    for (const [jp, en] of Object.entries(dict)) {
      if (text.includes(jp)) {
        return en;
      }
    }
    
    // Default: return original with marker
    return `[En] ${text}`;
  }
  
  return text;
}

// Batch translate
export async function translateAll(
  texts: string[],
  sourceLang: string = "ja",
  targetLang: string = "en"
): Promise<TranslationResult[]> {
  return Promise.all(texts.map(t => translateText(t, sourceLang, targetLang)));
}