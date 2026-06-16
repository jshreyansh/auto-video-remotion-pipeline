#!/bin/bash
# Download image from URL
# Usage: ./pexels-download.sh <url> <filename>

URL="$1"
FILENAME="$2"

if [ -z "$URL" ] || [ -z "$FILENAME" ]; then
  echo "Usage: pexels-download.sh <url> <filename>"
  exit 1
fi

curl -s -L -o "$FILENAME" "$URL"
echo "Downloaded: $FILENAME"