"""Rebase per-word timings for cycle-4 short (payoff-only tail) cuts.

Cycle 4 of the clip-lane hook test varies clip duration. The short arm is a
contiguous tail trim of the same source footage, so its captions need the same
word timings shifted back by the trim offset and clipped to the kept window.
See experiments/hook-test-log.json cycle 4.
"""
import json
import subprocess

SPECS = [("lovable-dog-portraits", 29.68), ("lovable-xreality-2m-saved", 18.00)]

for name, off in SPECS:
    words = json.load(open("public/audio/clip-lane/%s-words.json" % name))
    kept = [
        {"word": w["word"], "start": round(w["start"] - off, 3), "end": round(w["end"] - off, 3)}
        for w in words
        if w["end"] > off + 0.02
    ]
    if kept and kept[0]["start"] < 0:
        kept[0]["start"] = 0.0
    out = "public/audio/clip-lane/%s-short-words.json" % name
    json.dump(kept, open(out, "w"), indent=1)
    dur = subprocess.run(
        ["ffprobe", "-v", "error", "-show_entries", "format=duration", "-of", "csv=p=0",
         "public/video/clip-lane/%s-short.mp4" % name],
        capture_output=True, text=True,
    ).stdout.strip()
    print("%s | video %ss | %d words | span %.2f-%.2f" % (name, dur, len(kept), kept[0]["start"], kept[-1]["end"]))
    print("  TEXT: " + " ".join(w["word"] for w in kept))
