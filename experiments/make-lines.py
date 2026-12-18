"""Chunk a clip's word timings into KineticCaption `lines` of ~9 words.

The template's caption contract is that `lines` concatenated word-for-word must
equal `wordTimings`, so deriving the lines mechanically from the timings file is
the only way to guarantee they stay in sync. Prints a ready-to-paste TS array.
"""
import json
import sys

name = sys.argv[1]
per = int(sys.argv[2]) if len(sys.argv) > 2 else 9
words = [w["word"] for w in json.load(open("public/audio/clip-lane/%s-words.json" % name))]
lines = [" ".join(words[i:i + per]) for i in range(0, len(words), per)]
print("// %s - %d words -> %d lines" % (name, len(words), len(lines)))
for line in lines:
    print('  "%s",' % line.replace('"', '\\"'))
