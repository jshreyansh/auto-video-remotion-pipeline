// ============================================
// MANGA TTS - Voiceover Generation
// ============================================

import { exec } from "child_process";
import { promisify } from "util";
import fs from "fs";
import path from "path";

const execAsync = promisify(exec);

// Available TTS voices
export interface TTSVoice {
  id: string;
  name: string;
  language: string;
  gender: "male" | "female";
}

// Pre-configured voices for different languages
export const TTS_VOICES: Record<string, TTSVoice> = {
  // English
  en_male: { id: "en_male", name: "English Male", language: "en-US", gender: "male" },
  en_female: { id: "en_female", name: "English Female", language: "en-US", gender: "female" },
  // Japanese
  ja_male: { id: "ja_male", name: "Japanese Male", language: "ja-JP", gender: "male" },
  ja_female: { id: "ja_female", name: "Japanese Female", language: "ja-JP", gender: "female" },
  // Spanish
  es_male: { id: "es_male", name: "Spanish Male", language: "es-ES", gender: "male" },
};

// TTS Result
export interface TTSResult {
  audioPath: string;
  duration: number; // seconds
  text: string;
  voice: string;
}

// Generate TTS audio for text
export async function generateTTS(
  text: string,
  outputDir: string,
  voice: string = "en_male",
  speed: number = 1.0
): Promise<TTSResult> {
  if (!fs.existsSync(outputDir)) {
    fs.mkdirSync(outputDir, { recursive: true });
  }
  
  const outputFile = `tts-${Date.now()}.mp3`;
  const outputPath = path.join(outputDir, outputFile);
  
  // Try using espeak (available on most systems)
  try {
    await generateWithESpeak(text, outputPath, voice, speed);
    const duration = await getAudioDuration(outputPath);
    return { audioPath: outputPath, duration, text, voice };
  } catch {
    // Fallback: generate using say (macOS)
    try {
      await generateWithSay(text, outputPath, voice, speed);
      const duration = await getAudioDuration(outputPath);
      return { audioPath: outputPath, duration, text, voice };
    } catch {
      // Final fallback: create empty placeholder
      console.warn("TTS not available - creating placeholder");
      fs.writeFileSync(outputPath, Buffer.alloc(100)); // Tiny placeholder
      return { audioPath: outputPath, duration: 2, text, voice };
    }
  }
}

// TTS using espeak
async function generateWithESpeak(
  text: string,
  outputPath: string,
  voice: string,
  speed: number
): Promise<void> {
  const voiceLang = TTS_VOICES[voice]?.language || "en";
  const command = `espeak -v "${voiceLang}" -w "${outputPath}" "${text.replace(/"/g, '\\"')}"`;
  await execAsync(command);
}

// TTS using macOS say command
async function generateWithSay(
  text: string,
  outputPath: string,
  voice: string,
  speed: number
): Promise<void> {
  const voiceName = voice.includes("female") ? "Victoria" : "Alex";
  // say doesn't support speed directly, so we adjust in post
  const command = `say -v "${voiceName}" -o "${outputPath}" "${text.replace(/"/g, '\\"')}"`;
  await execAsync(command);
}

// Get audio file duration using ffprobe
async function getAudioDuration(audioPath: string): Promise<number> {
  try {
    const { stdout } = await execAsync(
      `ffprobe -v error -show_entries format=duration -of default=noprint_wrappers=1:nokey=1 "${audioPath}"`
    );
    return parseFloat(stdout.trim()) || 2;
  } catch {
    return 2; // Default duration
  }
}

// Generate narration script from manga panels
export function generateNarrationScript(
  panels: { originalText: string; translatedText: string }[]
): string {
  const lines = panels
    .filter(p => p.translatedText && p.translatedText.length > 0)
    .map(p => p.translatedText);
  
  return lines.join(" ");
}

// Split long text into chunks for sequential reading
export function chunkText(
  text: string,
  maxChars: number = 150
): string[] {
  const words = text.split(" ");
  const chunks: string[] = [];
  let current = "";
  
  for (const word of words) {
    if ((current + " " + word).length > maxChars) {
      if (current) chunks.push(current);
      current = word;
    } else {
      current = current ? current + " " + word : word;
    }
  }
  
  if (current) chunks.push(current);
  return chunks;
}

// ============================================
// WEB SPEECH API (Browser-based TTS)
// ============================================

// Generate browser-compatible TTS config for subtitle sync
export interface SpeechConfig {
  text: string;
  voice: string;
  lang: string;
  rate: number;
  pitch: number;
  volume: number;
}

// Convert TTS config to Web Speech API options
export function toWebSpeechOptions(config: SpeechConfig): SpeechSynthesisUtteranceOptions {
  return {
    text: config.text,
    lang: config.lang,
    rate: config.rate,
    pitch: config.pitch,
    volume: config.volume,
  };
}