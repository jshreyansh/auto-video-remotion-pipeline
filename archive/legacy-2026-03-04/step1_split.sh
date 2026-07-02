#!/bin/bash
# Step 1: Auto-split quote into segments

QUOTE="$1"

# Split by common delimiters - each segment becomes a "scene"
echo "$QUOTE" | sed 's/\. /\n/g' | sed 's/, /\n/g' | sed 's/ and /\n/g' | tr -d '"' | while read line; do
  [ -n "$line" ] && echo "$line"
done