#!/bin/bash
# LinkedIn Auto-Post with Image Pipeline
# 1. Fetch Google News RSS
# 2. Extract article + images
# 3. Generate contrarian post
# 4. Post to LinkedIn with image

OUTPUT_DIR="./linkedin-images"
RSS_URL="https://news.google.com/rss/topics/CAAqJggKIiBDQkFTRWdvSUwyMHZNRGRqTVhZU0FtVnVHZ0pWVXlnQVAB?hl=en-US&gl=US&ceid=US%3Aen"

mkdir -p "$OUTPUT_DIR"

echo "📡 Fetching Google News RSS..."
curl -s "$RSS_URL" > /tmp/news_rss.xml

# Parse top 5 articles (need xml2js or simple grep)
echo "📰 Parsing articles..."
ARTICLES=$(grep -oP '<title>[^<]+</title>' /tmp/news_rss.xml | head -6 | sed 's/<title>//;s/<\/title>//')

# For each article, extract image
echo "🖼️  Extracting images..."

# We'll use the Node script with real articles
cd ~/.openclaw/workspace/skills/linkedin-manager

# Create articles.json from RSS
node -e "
const fs = require('fs');
const xml = fs.readFileSync('/tmp/news_rss.xml', 'utf8');
const items = xml.match(/<item>[\\s\\S]*?<link>([^<]+)<\\/link>/g) || [];
const articles = items.slice(0, 5).map((item, i) => {
    const titleMatch = item.match(/<title>([^<]+)<\\/title>/);
    const linkMatch = item.match(/<link>([^<]+)<\\/link>/);
    return {
        title: titleMatch ? titleMatch[1] : \`Article \${i+1}\`,
        url: linkMatch ? linkMatch[1] : ''
    };
});
fs.writeFileSync('./articles.json', JSON.stringify(articles, null, 2));
console.log('Found', articles.length, 'articles');
"

# Now process articles to get images
node extract_images.js "$OUTPUT_DIR" ./articles.json 2>&1

echo ""
echo "✅ Image extraction complete!"
ls -la "$OUTPUT_DIR"