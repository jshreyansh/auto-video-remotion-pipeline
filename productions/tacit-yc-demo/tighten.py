#!/usr/bin/env python3
"""Shortens long pauses between words in a voice line, using its word timestamps.
Usage: tighten.py <line>   (reads vo/<line>.wav + vo/<line>.words.json; writes public/yc/<line>.wav + vo/<line>.tight.json)"""
import json, subprocess, sys, wave
line = sys.argv[1]
words = json.load(open(f"vo/{line}.words.json"))
src = f"vo/{line}.s16.wav"
subprocess.run(["ffmpeg", "-v", "error", "-y", "-i", f"vo/{line}.wav", "-ac", "1", "-ar", "44100", "-c:a", "pcm_s16le", src], check=True)
w = wave.open(src); sr = w.getframerate(); data = w.readframes(w.getnframes()); w.close()
B = 2  # bytes per sample
def cap(word):
    return 0.45 if word[-1] in ".:;?!" else 0.28 if word[-1] == "," else 0.20
out = bytearray(); shift = 0.0; tight = []
cursor = 0.0  # source time copied up to
for i, wd in enumerate(words):
    if i > 0:
        prev = words[i - 1]
        gap = wd["s"] - prev["e"]
        keep = cap(prev["w"])
        if gap > keep + 0.05:
            cut_from = prev["e"] + keep * 0.6     # keep 60% of the allowed pause after the word
            cut_to = wd["s"] - keep * 0.4         # and 40% before the next one
            out += data[int(cursor * sr) * B:int(cut_from * sr) * B]
            cursor = cut_to; shift += cut_to - cut_from
    tight.append({"w": wd["w"], "s": round(wd["s"] - shift, 3), "e": round(wd["e"] - shift, 3)})
out += data[int(cursor * sr) * B:]
o = wave.open(f"public/yc/{line}.wav", "wb"); o.setnchannels(1); o.setsampwidth(B); o.setframerate(sr); o.writeframes(bytes(out)); o.close()
json.dump(tight, open(f"vo/{line}.tight.json", "w"))
import os; os.remove(src)
print(f"{line}: {len(data) / B / sr:.2f}s -> {len(out) / B / sr:.2f}s")
