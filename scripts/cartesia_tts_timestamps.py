#!/usr/bin/env python3
"""
Cartesia TTS over WebSocket with real word-level timestamps.

Two modes:

  Single-segment (legacy, kept for one-off lines):
    cartesia_tts_timestamps.py <text> <output.wav> <output.json>

  Whole-script (the default path via generate-voiceover.sh):
    cartesia_tts_timestamps.py --file <script.txt> <output-dir>

Whole-script mode generates the ENTIRE script as ONE Cartesia generation
(single context, single performance) and then slices per-line
segmentNN.wav + segmentNN.json using the returned word timestamps. This
replaced per-line independent requests (each was a prosodic cold start —
the model reset its intonation arc at every segment, which is exactly the
"joined batches sound inconsistent" artifact heard in review, 2026-07-13).
The output contract (segmentNN.wav + segmentNN.json, per-segment-relative
times) is unchanged, so blueprints and captions don't know or care.

Transcripts are sanitized before sending (see sanitize_line): Cartesia's
prosody is driven by plain punctuation, and em-dashes / curly quotes /
markdown symbols audibly degrade pronunciation and pacing. Inline SSML
tags like <break time="400ms"/> are preserved.

Required env: CARTESIA_API_KEY, CARTESIA_VOICE_ID
Optional env: CARTESIA_MODEL (default sonic-3.5), CARTESIA_LANGUAGE (en)
"""
import asyncio
import base64
import json
import os
import re
import sys
import wave

import websockets

SAMPLE_RATE = 44100
BYTES_PER_SAMPLE = 2  # pcm_s16le mono


# ─── transcript hygiene ─────────────────────────────────────────────────

def sanitize_line(line: str) -> str:
    """Normalize a narration line to Cartesia's happy path: plain
    punctuation, straight quotes, no markdown/symbol noise. Content inside
    <...> SSML tags is left untouched."""
    parts = re.split(r"(<[^>]+>)", line)
    out = []
    for part in parts:
        if part.startswith("<") and part.endswith(">"):
            out.append(part)
            continue
        s = part
        s = s.replace("—", ", ").replace("–", ", ")  # em/en dash -> comma-pause
        s = re.sub(r",\s*,", ",", s)                            # collapse ", ," artifacts
        s = s.replace("“", '"').replace("”", '"')
        s = s.replace("‘", "'").replace("’", "'")
        s = s.replace("…", "...")
        s = re.sub(r"[*_#`~\[\]\|]", "", s)                     # markdown/symbol noise
        s = re.sub(r"\s{2,}", " ", s)
        out.append(s)
    result = "".join(out).strip()
    if result and result[-1] not in ".?!\"'":
        result += "."
    leftovers = sorted(set(re.findall(r"[^\x00-\x7F]", result)))
    if leftovers:
        print(f"  lint: non-ascii chars survive sanitization: {leftovers} in: {result[:60]}",
              file=sys.stderr)
    return result


def visible_words(line: str) -> list:
    """The whitespace tokens Cartesia will report timestamps for — SSML
    tags are not spoken, so they're excluded."""
    no_tags = re.sub(r"<[^>]+>", " ", line)
    return [w for w in no_tags.split() if w]


# ─── cartesia call ──────────────────────────────────────────────────────

async def generate(transcript: str, api_key: str, voice_id: str, model: str, language: str):
    url = "wss://api.cartesia.ai/tts/websocket?cartesia_version=2026-03-01"
    request = {
        "model_id": model,
        "transcript": transcript,
        "voice": {"mode": "id", "id": voice_id},
        "language": language,
        "output_format": {"container": "raw", "encoding": "pcm_s16le", "sample_rate": SAMPLE_RATE},
        "context_id": "vo-" + re.sub(r"[^a-zA-Z0-9-]", "-", transcript[:24]),
        "add_timestamps": True,
    }
    audio = bytearray()
    words, starts, ends = [], [], []
    async with websockets.connect(url, additional_headers={"X-API-Key": api_key}) as ws:
        await ws.send(json.dumps(request))
        async for raw in ws:
            msg = json.loads(raw)
            mtype = msg.get("type")
            if mtype == "chunk":
                audio.extend(base64.b64decode(msg["data"]))
                if msg.get("done"):
                    break
            elif mtype == "timestamps":
                wt = msg.get("word_timestamps", {})
                words.extend(wt.get("words", []))
                starts.extend(wt.get("start", []))
                ends.extend(wt.get("end", []))
            elif mtype == "done":
                break
            elif mtype == "error":
                print(f"Error: Cartesia returned an error: {msg}", file=sys.stderr)
                sys.exit(1)
    return bytes(audio), list(zip(words, starts, ends))


def write_wav(path: str, pcm: bytes):
    with wave.open(path, "wb") as w:
        w.setnchannels(1)
        w.setsampwidth(BYTES_PER_SAMPLE)
        w.setframerate(SAMPLE_RATE)
        w.writeframes(pcm)


def slice_pcm(pcm: bytes, t0: float, t1):
    a = int(t0 * SAMPLE_RATE) * BYTES_PER_SAMPLE
    b = len(pcm) if t1 is None else int(t1 * SAMPLE_RATE) * BYTES_PER_SAMPLE
    a -= a % BYTES_PER_SAMPLE
    b -= b % BYTES_PER_SAMPLE
    return pcm[a:b]


# ─── whole-script mode ──────────────────────────────────────────────────

async def run_script(script_path: str, out_dir: str, api_key: str, voice_id: str,
                     model: str, language: str):
    raw_lines = [ln.strip() for ln in open(script_path) if ln.strip()]
    lines = [sanitize_line(ln) for ln in raw_lines]
    for i, (a, b) in enumerate(zip(raw_lines, lines)):
        if a != b:
            print(f"  sanitized segment{i:02d}: {b}", file=sys.stderr)

    transcript = "\n".join(lines)
    pcm, timing = await generate(transcript, api_key, voice_id, model, language)
    if not timing:
        print("Error: no word timestamps returned — cannot slice segments "
              f"(model {model} may not support add_timestamps)", file=sys.stderr)
        sys.exit(1)

    # Attribute the flat word-timestamp stream back to lines by token
    # count. Cartesia reports transcript-form tokens (whitespace split,
    # punctuation attached), so counts normally match exactly; tolerate
    # small drift by re-syncing on the first token of the next line.
    os.makedirs(out_dir, exist_ok=True)
    expected = [visible_words(ln) for ln in lines]
    total_expected = sum(len(e) for e in expected)
    if abs(total_expected - len(timing)) > max(3, total_expected // 20):
        print(f"Error: token mismatch — script has {total_expected} words, "
              f"Cartesia returned {len(timing)}. Refusing to slice blindly.", file=sys.stderr)
        sys.exit(1)

    idx = 0
    bounds = []  # (start_word_idx, end_word_idx) per line
    for li, exp in enumerate(expected):
        start = idx
        idx += len(exp)
        # re-sync: if the next line's first token appears within +/-2 of
        # the predicted boundary, snap to it
        if li + 1 < len(expected) and expected[li + 1]:
            nxt = expected[li + 1][0].lower().strip('.,!?";:')
            for probe in range(max(start + 1, idx - 2), min(len(timing), idx + 3)):
                if timing[probe][0].lower().strip('.,!?";:') == nxt:
                    idx = probe
                    break
        bounds.append((start, min(idx, len(timing))))
    bounds[-1] = (bounds[-1][0], len(timing))

    # Cut points are shared between adjacent segments: segment i's start
    # equals segment i-1's end (the midpoint of the inter-sentence gap).
    # Previously each segment started at its own first word's exact onset
    # with zero lead-in, while the PREVIOUS segment only kept half the
    # natural pause as trailing silence — the other half was silently
    # dropped between slices, so every new beat's voice "snapped in" with
    # no natural pickup (the "patchy"/abrupt-restart review finding,
    # 2026-07-14). Sharing the same midpoint gives every non-first
    # segment a proper symmetric lead-in matching how it actually
    # sounded in the one-take master.
    cuts: list[float | None] = [0.0]
    for i, (a, b) in enumerate(bounds):
        if b < len(timing):
            cuts.append((timing[b - 1][2] + timing[b][1]) / 2)
        else:
            cuts.append(None)

    for i, (a, b) in enumerate(bounds):
        seg_words = timing[a:b]
        if not seg_words:
            print(f"Error: segment{i:02d} matched no words", file=sys.stderr)
            sys.exit(1)
        seg_start = cuts[i] if cuts[i] is not None else seg_words[0][1]
        cut = cuts[i + 1]
        pcm_slice = slice_pcm(pcm, seg_start, cut)
        write_wav(os.path.join(out_dir, f"segment{i:02d}.wav"), pcm_slice)
        seg_json = [{"word": w, "start": round(s - seg_start, 3), "end": round(e - seg_start, 3)}
                    for w, s, e in seg_words]
        with open(os.path.join(out_dir, f"segment{i:02d}.json"), "w") as f:
            json.dump(seg_json, f, indent=2)
        dur = len(pcm_slice) / BYTES_PER_SAMPLE / SAMPLE_RATE
        print(f"Wrote segment{i:02d}.wav ({dur:.2f}s, {len(seg_words)} words)")
    print(f"One-take generation: {len(pcm) / BYTES_PER_SAMPLE / SAMPLE_RATE:.2f}s total, "
          f"{len(bounds)} segments")


async def run_single(text: str, out_wav: str, out_json: str, api_key: str,
                     voice_id: str, model: str, language: str):
    pcm, timing = await generate(sanitize_line(text), api_key, voice_id, model, language)
    write_wav(out_wav, pcm)
    with open(out_json, "w") as f:
        json.dump([{"word": w, "start": s, "end": e} for w, s, e in timing], f, indent=2)
    print(f"Wrote {out_wav} ({len(pcm)} bytes) and {out_json} ({len(timing)} words)")


def main():
    api_key = os.environ.get("CARTESIA_API_KEY")
    voice_id = os.environ.get("CARTESIA_VOICE_ID")
    model = os.environ.get("CARTESIA_MODEL", "sonic-3.5")
    language = os.environ.get("CARTESIA_LANGUAGE", "en")
    if not api_key or not voice_id:
        print("Error: CARTESIA_API_KEY and CARTESIA_VOICE_ID must be set", file=sys.stderr)
        sys.exit(1)

    if len(sys.argv) == 4 and sys.argv[1] == "--file":
        asyncio.run(run_script(sys.argv[2], sys.argv[3], api_key, voice_id, model, language))
    elif len(sys.argv) == 4:
        asyncio.run(run_single(sys.argv[1], sys.argv[2], sys.argv[3], api_key, voice_id, model, language))
    else:
        print("Usage:\n  cartesia_tts_timestamps.py <text> <output.wav> <output.json>\n"
              "  cartesia_tts_timestamps.py --file <script.txt> <output-dir>", file=sys.stderr)
        sys.exit(1)


if __name__ == "__main__":
    main()
