#!/bin/bash
# Image Downloader Tool - Robust version
# Usage: ./download_images.sh "search query" [count] [output_dir]
# Example: ./download_images.sh "boring rental kitchen" 6 ./slides

QUERY="${1:-room}"
COUNT="${2:-1}"
OUTPUT_DIR="${3:-./images}"

mkdir -p "$OUTPUT_DIR"

echo "🔍 Searching for: $QUERY"
echo "📁 Output: $OUTPUT_DIR"
echo "📥 Downloading $COUNT image(s)..."

# Method 1: Try DuckDuckGo HTML search
ddg_download() {
    local query="$1"
    local output="$2"
    local num="$3"
    
    local encoded=$(echo "$query" | sed 's/ /+/g')
    local search_url="https://html.duckduckgo.com/html/?q=$encoded&ia=images"
    
    local html=$(curl -s "$search_url")
    
    # Extract image URLs - various patterns
    local urls=$(echo "$html" | grep -oE 'img src="[^"]+' | grep -v "icon\|logo\|avatar" | head -$num)
    
    local i=1
    echo "$urls" | while read -r line; do
        [ -z "$line" ] && continue
        local url=$(echo "$line" | sed 's/img src="//')
        
        # Skip data URLs
        [[ "$url" == data:* ]] && continue
        
        # Handle relative URLs
        if [[ "$url" == //* ]]; then
            url="https:$url"
        fi
        
        local filename="$output/image_$i.jpg"
        
        if curl -sL --max-time 15 "$url" -o "$filename" 2>/dev/null; then
            if [ -s "$filename" ] && file "$filename" | grep -q "JPEG\|PNG"; then
                echo "   ✅ $filename"
            else
                echo "   ❌ Invalid image, trying fallback..."
                rm -f "$filename"
                ((i--))
            fi
        else
            echo "   ❌ Failed: $url"
        fi
        ((i++))
    done
}

# Method 2: loremflickr (free, no API key)
flickr_download() {
    local query="$1"
    local output="$2"
    local num="$3"
    
    local encoded=$(echo "$query" | tr ' ' ',')
    
    for i in $(seq 1 $num); do
        local filename="$output/image_$i.jpg"
        local url="https://loremflickr.com/1080/1920/$encoded?random=$((RANDOM * i))"
        
        if curl -sL --max-time 20 "$url" -o "$filename" 2>/dev/null; then
            if [ -s "$filename" ]; then
                echo "   ✅ $filename"
            fi
        else
            echo "   ❌ Failed: $url"
        fi
    done
}

# Try DDG first, then fallback
ddg_download "$QUERY" "$OUTPUT_DIR" "$COUNT"

# If no images, try flickr
downloaded=$(ls -1 "$OUTPUT_DIR"/*.jpg 2>/dev/null | wc -l | tr -d ' ')
if [ "$downloaded" -lt "$COUNT" ]; then
    echo "⚠️ Only $downloaded images downloaded, trying fallback..."
    flickr_download "$QUERY" "$OUTPUT_DIR" "$COUNT"
fi

echo ""
echo "📊 Complete! Downloaded $(ls -1 "$OUTPUT_DIR"/*.jpg 2>/dev/null | wc -l | tr -d ' ') images"