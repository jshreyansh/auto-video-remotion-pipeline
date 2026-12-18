#!/usr/bin/env python3
"""Cartesia TTS with word timestamps.
Usage: tts_ts.py <in.txt> <out.wav> [voice_id]
Writes out.wav and out.words.json ([{w, s, e}] in seconds). Env: CARTESIA_API_KEY, CARTESIA_MODEL."""
import base64, json, os, subprocess, sys

src, out = sys.argv[1], sys.argv[2]
voice = sys.argv[3] if len(sys.argv) > 3 else os.environ["TACIT_VO_VOICE"]
text = open(src).read().strip()
body = {
    "model_id": os.environ.get("CARTESIA_MODEL", "sonic-2"),
    "transcript": text,
    "voice": {"mode": "id", "id": voice},
    "language": "en",
    "output_format": {"container": "raw", "encoding": "pcm_f32le", "sample_rate": 44100},
    "add_timestamps": True,
}
key = os.environ["CARTESIA_API_KEY"]
res = subprocess.run(
    ["curl", "-sS", "-N", "https://api.cartesia.ai/tts/sse", "-H", "Content-Type: application/json",
     "-H", "Cartesia-Version: 2025-04-16", "-H", "X-API-Key: " + key, "--data-binary", "@-"],
    input=json.dumps(body).encode(), capture_output=True, check=True,
)
pcm = bytearray(); words = []
for raw in res.stdout.splitlines():
    line = raw.decode().strip()
    if not line.startswith("data:"):
        if line.startswith("{") and "error" in line: sys.exit("Cartesia error: " + line)
        continue
    ev = json.loads(line[5:].strip())
    if ev.get("type") == "chunk" and ev.get("data"): pcm += base64.b64decode(ev["data"])
    elif ev.get("type") == "timestamps":
        wt = ev.get("word_timestamps") or {}
        for w, st, e in zip(wt.get("words", []), wt.get("start", []), wt.get("end", [])): words.append({"w": w, "s": round(st, 3), "e": round(e, 3)})
    elif ev.get("type") == "error": sys.exit("Cartesia error: " + json.dumps(ev))
if not pcm: sys.exit("no audio returned: " + res.stdout[:300].decode(errors="replace"))
rawf = out + ".f32"
open(rawf, "wb").write(pcm)
subprocess.run(["ffmpeg", "-v", "error", "-y", "-f", "f32le", "-ar", "44100", "-ac", "1", "-i", rawf, out], check=True)
os.remove(rawf)
json.dump(words, open(out.rsplit(".", 1)[0] + ".words.json", "w"))
print(f"{os.path.basename(out)} {len(pcm) / 4 / 44100:.2f}s {len(words)} words")
