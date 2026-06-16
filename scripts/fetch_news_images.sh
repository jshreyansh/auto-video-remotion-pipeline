#!/bin/bash
# Google News Image Extractor
# Usage: ./fetch_news_images.sh [topic] [count]
# Example: ./fetch_news_images.sh technology 5

TOPIC="${1:-technology}"
COUNT="${2:-3}"
OUTPUT_DIR="./linkedin-images"

mkdir -p "$OUTPUT_DIR"

echo "🔍 Fetching Google News: $TOPIC"
echo "📥 Downloading $COUNT article images..."

# Get Google News RSS/Atom feed
NEWS_URL="https://news.google.com/rss/topics/${TOPIC}?hl=en-US&gl=US&ceid=US%3Aen"

# Use web_fetch to get the news page and extract article links
# Then visit each article to get the image

# For now, let's use a simpler approach - scrape the Google News page directly
# and extract article data

fetch_articles() {
    local topic="$1"
    local count="$2"
    
    # Google News Technology section URL
    local url="https://news.google.com/topics/${topic}?hl=en-US&gl=US&ceid=US%3Aen"
    
    # Use curl to get the page
    local html=$(curl -s "$url")
    
    echo "📄 Fetched $(echo "$html" | wc -c) bytes"
    
    # Extract article titles and links
    echo "$html" | grep -oP 'article[^>]*>[^<]*<a[^>]*href="[^"]*"[^>]*>[^<]+' | head -$count
}

# Alternative: Use a simple approach with the Google News RSS
# Let's try fetching via RSS first

fetch_via_rss() {
    local count="$1"
    
    # Try different topic RSS feeds
    local rss_urls=(
        "https://news.google.com/rss/topics/CAAqJggKIiBDQkFTRWdvSUwyMHZNRGRqTVhZU0FtVnVHZ0pWVXlnQVAB?hl=en-US&gl=US&ceid=US%3Aen"  # Technology
        "https://news.google.com/rss/topics/CAAqJggKIiBDQkFTRWdvSUwyMHZNRGx1YlY4U0FtVnVHZ0pWVXlnQVAB?hl=en-US&gl=US&ceid=US%3Aen"  # World
        "https://news.google.com/rss/topics/CAAqJggKIiBDQkFTRWdvSUwyMHZNRGx6TVdZU0FtVnVHZ0pWVXlnQVAB?hl=en-US&gl=US&ceid=US%3Aen"  # Business
    )
    
    for rss_url in "${rss_urls[@]}"; do
        echo "📡 Fetching RSS feed..."
        local xml=$(curl -s "$rss_url")
        
        if [ -n "$xml" ]; then
            echo "✅ Got RSS feed, extracting items..."
            # Extract article URLs from RSS
            echo "$xml" | grep -oP '<link>([^<]+)</link>' | head -$count
            break
        fi
    done
}

# Main approach: Use Node.js with Playwright-like functionality via Puppeteer-like approach
# Since we have Playwright in linkedin-manager, let's use that

create_fetcher_js() {
cat > "$OUTPUT_DIR/fetch_images.js" << 'JSEOF'
const { chromium } = require('playwright');
const fs = require('fs');
const path = require('path');

const OUTPUT_DIR = process.argv[2] || './linkedin-images';
const COUNT = parseInt(process.argv[3]) || 3;

async function fetchGoogleNewsImages() {
    const browser = await chromium.launch({ headless: true });
    const context = await browser.newContext({
        userAgent: 'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36'
    });
    const page = await context.newPage();
    
    // Fetch Technology section
    await page.goto('https://news.google.com/topics/CAAqJggKIiBDQkFTRWdvSUwyMHZNRGRqTVhZU0FtVnVHZ0pWVXlnQVAB?hl=en-US&gl=US&ceid=US%3Aen', { waitUntil: 'networkidle' });
    
    // Wait for articles to load
    await page.waitForTimeout(2000);
    
    // Get all article cards with images
    const articles = await page.evaluate(() => {
        const results = [];
        
        // Look for article elements in Top Stories
        const cards = document.querySelectorAll('article, div[jsname="qNvpwc"]');
        
        cards.forEach((card, i) => {
            if (i >= 10) return;
            
            // Try to get title
            let title = '';
            const titleEl = card.querySelector('h3, [role="heading"], a[href*="/read/"]');
            if (titleEl) title = titleEl.textContent?.trim() || '';
            
            // Try to get image
            let imageUrl = '';
            const imgEl = card.querySelector('img');
            if (imgEl && imgEl.src) imageUrl = imgEl.src;
            
            // Try to get article link
            let link = '';
            const linkEl = card.querySelector('a[href*="/read/"]');
            if (linkEl) link = linkEl.href;
            
            if (title && imageUrl) {
                results.push({ title, imageUrl, link });
            }
        });
        
        return results.slice(0, COUNT);
    });
    
    console.log(`📰 Found ${articles.length} articles with images`);
    
    // Download images
    for (let i = 0; i < articles.length; i++) {
        const article = articles[i];
        console.log(`⬇️  Downloading: ${article.title.substring(0, 50)}...`);
        
        try {
            const imgPage = await context.newPage();
            await imgPage.goto(article.link, { waitUntil: 'networkidle', timeout: 10000 });
            
            // Try to get OG:image or main article image
            const ogImage = await imgPage.evaluate(() => {
                const ogImg = document.querySelector('meta[property="og:image"]');
                return ogImg ? ogImg.content : null;
            });
            
            await imgPage.close();
            
            const imageUrl = ogImage || article.imageUrl;
            const filename = path.join(OUTPUT_DIR, `article_${i+1}.jpg`);
            
            // Download image
            const imgResponse = await context.request.get(imageUrl);
            if (imgResponse.ok()) {
                fs.writeFileSync(filename, await imgResponse.body());
                console.log(`   ✅ Saved: ${filename}`);
            }
        } catch (e) {
            console.log(`   ⚠️  Failed: ${e.message}`);
        }
    }
    
    await browser.close();
    console.log('📥 Done!');
}

fetchGoogleNewsImages().catch(console.error);
JSEOF
}

# Create the fetcher
create_fetcher_js

# Run it
cd ~/my-video
node "$OUTPUT_DIR/fetch_images.js" "$OUTPUT_DIR" "$COUNT"