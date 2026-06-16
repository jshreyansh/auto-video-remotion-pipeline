const { chromium } = require('playwright');
const fs = require('fs');
const path = require('path');

const OUTPUT_DIR = process.argv[2] || './linkedin-images';
const COUNT = parseInt(process.argv[3]) || 3;

async function fetchGoogleNewsImages() {
    // Ensure output dir exists
    if (!fs.existsSync(OUTPUT_DIR)) {
        fs.mkdirSync(OUTPUT_DIR, { recursive: true });
    }
    
    console.log(`🔍 Fetching Google News Technology images...`);
    console.log(`📥 Target: ${COUNT} images`);
    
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
        
        // Look for article elements in Top Stories - Google News structure
        const cards = document.querySelectorAll('article');
        
        cards.forEach((card, i) => {
            if (i >= 15) return;
            
            // Try to get title
            let title = '';
            const titleEl = card.querySelector('h3');
            if (titleEl) title = titleEl.textContent?.trim() || '';
            
            // Try to get image from figure or img
            let imageUrl = '';
            const imgEl = card.querySelector('figure img, img[src*="news"]');
            if (imgEl && imgEl.src) imageUrl = imgEl.src;
            
            // Get article link
            let link = '';
            const linkEl = card.querySelector('a[href*="/read/"]');
            if (linkEl) link = linkEl.href;
            
            if (title && (imageUrl || link)) {
                results.push({ title, imageUrl, link });
            }
        });
        
        return results.slice(0, COUNT);
    });
    
    console.log(`📰 Found ${articles.length} articles`);
    
    // Download images
    const downloaded = [];
    for (let i = 0; i < articles.length; i++) {
        const article = articles[i];
        const safeTitle = article.title.substring(0, 40).replace(/[^a-zA-Z0-9]/g, '_');
        console.log(`⬇️  [${i+1}] ${article.title.substring(0, 50)}...`);
        
        let imageUrl = article.imageUrl;
        
        // If no direct image, try to get from the article page
        if (!imageUrl || imageUrl.includes('data:')) {
            try {
                const imgPage = await context.newPage();
                await imgPage.goto(article.link, { waitUntil: 'networkidle', timeout: 10000 });
                
                // Try to get OG:image or main article image
                const ogImage = await imgPage.evaluate(() => {
                    const ogImg = document.querySelector('meta[property="og:image"]');
                    const twitterImg = document.querySelector('meta[name="twitter:image"]');
                    const mainImg = document.querySelector('article img, main img');
                    return ogImg?.content || twitterImg?.content || mainImg?.src || null;
                });
                
                await imgPage.close();
                imageUrl = ogImage;
            } catch (e) {
                console.log(`   ⚠️  Could not fetch article page: ${e.message.substring(0, 50)}`);
            }
        }
        
        if (imageUrl && !imageUrl.includes('data:')) {
            try {
                const filename = path.join(OUTPUT_DIR, `news_${i+1}_${safeTitle}.jpg`);
                const imgResponse = await context.request.get(imageUrl);
                if (imgResponse.ok()) {
                    fs.writeFileSync(filename, await imgResponse.body());
                    downloaded.push({ index: i+1, filename, title: article.title });
                    console.log(`   ✅ ${filename}`);
                }
            } catch (e) {
                console.log(`   ⚠️  Download failed: ${e.message.substring(0, 50)}`);
            }
        }
    }
    
    await browser.close();
    
    console.log(`\n📥 Downloaded ${downloaded.length} images`);
    console.log(JSON.stringify(downloaded.map(d => ({ index: d.index, filename: d.filename })), null, 2));
    
    return downloaded;
}

fetchGoogleNewsImages()
    .then(downloaded => {
        process.exit(0);
    })
    .catch(e => {
        console.error('Error:', e);
        process.exit(1);
    });