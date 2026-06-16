#!/usr/bin/env node

/**
 * Asset Discovery & Image Fetcher
 * Phase 3.5 - Automated Asset Scraper
 * 
 * Searches for images based on extracted entities and downloads them
 * 
 * Usage: node scripts/fetchAssets.js "Elon Musk" xAI
 */

import fs from "fs";
import path from "path";
import https from "https";
import http from "http";

const ASSETS_DIR = path.join(process.cwd(), "public", "assets", "entities");

// Ensure assets directory exists
if (!fs.existsSync(ASSETS_DIR)) {
  fs.mkdirSync(ASSETS_DIR, { recursive: true });
}

// Known entity patterns
const ENTITY_PATTERNS = {
  person: ["elon musk", "bill gates", "sundar pichai", "sam altman", "jeff bezos", "mark zuckerberg"],
  company: ["xai", "openai", "google", "microsoft", "meta", "tesla", "spacex", "twitter"],
  product: ["chatgpt", "grok", "gemini", "copilot", "sora"],
};

// Download image from URL
function downloadImage(url: string, filepath: string): Promise<boolean> {
  return new Promise((resolve) => {
    const protocol = url.startsWith("https") ? https : http;
    
    const file = fs.createWriteStream(filepath);
    
    protocol.get(url, (response) => {
      if (response.statusCode === 301 || response.statusCode === 302) {
        // Handle redirect
        const redirectUrl = response.headers.location;
        if (redirectUrl) {
          downloadImage(redirectUrl, filepath).then(resolve);
          return;
        }
      }
      
      if (response.statusCode !== 200) {
        console.log(`❌ Failed to download: ${response.statusCode}`);
        file.close();
        resolve(false);
        return;
      }
      
      response.pipe(file);
      
      file.on("finish", () => {
        file.close();
        console.log(`✅ Downloaded: ${filepath}`);
        resolve(true);
      });
    }).on("error", (err) => {
      console.log(`❌ Error: ${err.message}`);
      file.close();
      resolve(false);
    });
  });
}

// Search for entity image (simplified - uses placeholder URLs)
// In production, this would use actual image search APIs
async function searchEntityImage(entity: string, type: string): Promise<string | null> {
  const cleanEntity = entity.toLowerCase().replace(/\s+/g, "-");
  
  // Common image search patterns (for demo - in production use actual APIs)
  const searchPatterns = {
    person: [
      `https://upload.wikimedia.org/wikipedia/commons/thumb/3/34/Elon_Musk_Royal_Society_%28crop2%29.jpg/440px-Elon_Musk_Royal_Society_%28crop2%29.jpg`,
    ],
    company: [
      `https://upload.wikimedia.org/wikipedia/commons/thumb/6/6e/Gmail_%28Google%29_Logo.svg/440px-Gmail_%28Google%29_Logo.svg.png`,
    ],
    logo: [
      `https://upload.wikimedia.org/wikipedia/commons/thumb/5/57/X_logo_2023.svg/440px-X_logo_2023.svg.png`,
    ],
    product: [],
  };
  
  const patterns = searchPatterns[type as keyof typeof searchPatterns] || searchPatterns.company;
  return patterns[0] || null;
}

// Main function to fetch assets for entities
async function fetchAssets(entities: { entity: string; type: string }[]): Promise<Record<string, string>> {
  const results: Record<string, string> = {};
  
  console.log(`\n🎨 Fetching assets for ${entities.length} entities...\n`);
  
  for (const { entity, type } of entities) {
    const filename = `${entity.toLowerCase().replace(/\s+/g, "_")}_${type}.png`;
    const filepath = path.join(ASSETS_DIR, filename);
    
    console.log(`📥 Searching for: ${entity} (${type})`);
    
    try {
      const imageUrl = await searchEntityImage(entity, type);
      
      if (imageUrl) {
        const success = await downloadImage(imageUrl, filepath);
        if (success) {
          results[entity] = `/assets/entities/${filename}`;
        }
      }
    } catch (err) {
      console.log(`❌ Error fetching ${entity}: ${err}`);
    }
  }
  
  return results;
}

// CLI execution
const args = process.argv.slice(2);
if (args.length > 0) {
  const entities = args.map((entity, index) => ({
    entity,
    type: index === 0 ? "person" : "company",
  }));
  
  fetchAssets(entities).then(results => {
    console.log(`\n✅ Asset fetch complete!`);
    console.log(`📁 Assets saved to: ${ASSETS_DIR}`);
    console.log(`\nAvailable assets:`);
    Object.entries(results).forEach(([entity, path]) => {
      console.log(`  - ${entity}: ${path}`);
    });
  });
} else {
  console.log(`
🎨 Asset Discovery Tool

Usage: node scripts/fetchAssets.js <entity1> <entity2> ...

Example: node scripts/fetchAssets.js "Elon Musk" xAI

Output: Saves images to public/assets/entities/
  `);
}

export { fetchAssets, searchEntityImage };