#!/bin/bash
# Pexels Image Search Script
# Usage: ./pexels-search.sh "query" [per_page]

QUERY="$1"
PER_PAGE="${2:-5}"

if [ -z "$QUERY" ]; then
  echo "Usage: pexels-search.sh <query> [per_page]"
  exit 1
fi

curl -s -H "Authorization: $PEXELS_API_KEY" \
  "https://api.pexels.com/v1/search?query=$(echo "$QUERY" | sed 's/ /%20/g')&per_page=$PER_PAGE"