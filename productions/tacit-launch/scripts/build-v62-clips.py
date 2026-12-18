#!/usr/bin/env python3
"""Builds clips-v62/ and sfx-v62/ for the Feynest v6.2 film. Safe to re-run; only writes those two folders.

Sources are read-only. Overload, slump, Michael Scott and the ident come straight from the v5
master, because the clips-v6 copies were second-generation and some were mis-cut.
All times are on a 24 fps grid. Audio is cut to exactly frames * 2000 samples at 48 kHz.
"""
import json, os, re, shutil, subprocess, sys, tempfile
import numpy as np, soundfile as sf
from scipy import signal

HERE = os.path.dirname(os.path.abspath(__file__)); PROD = os.path.dirname(HERE); REPO = os.path.dirname(os.path.dirname(PROD))
L = f"{PROD}/public/launch"; C6 = f"{L}/clips-v6"; OUT = f"{L}/clips-v62"; SFX = f"{L}/sfx-v62"; V5 = f"{REPO}/out/tacit/tacit-launch-film-v5.mp4"
FPS, SR, SPF, W, H = 24, 48000, 2000, 1920, 1080
TARGET, TP = -16.0, -2.0
os.makedirs(OUT, exist_ok=True); os.makedirs(SFX, exist_ok=True)

# name: (source, in frame, frames, input matrix, input range, speech?)
CLIPS = {
    "01_ironman":         (f"{C6}/04_ironman.mp4",         156,  96, "bt709", "tv", False),
    "02_collison":        (f"{C6}/05_john_collison.mp4",    92, 145, "bt709", "tv", True),
    "03_overload":        (V5,                             792, 288, "bt601", "pc", False),
    "04_michael_scott":   (V5,                            1131, 121, "bt601", "pc", True),
    "05_slump":           (V5,                            1081,  35, "bt601", "pc", False),
    "06_jony_ive_order":  (f"{C6}/07_jony_ive_order.mp4",   10,  68, "bt709", "tv", False),
    "07_handoff":         (f"{L}/handoff.mp4",               0,  72, "bt601", "tv", False),
    "08_jobs":            (f"{C6}/02_jobs.mp4",             28,  72, "bt709", "tv", True),
    "09_boris":           (f"{C6}/08_boris_cherny.mp4",     52,  49, "bt709", "tv", True),
    "10_karpathy":        (f"{C6}/09_karpathy.mp4",          0, 164, "bt709", "tv", True),
    "11_feynman_miracle": (f"{C6}/11_feynman_miracle.mp4",   0, 110, "bt601", "tv", True),
    "12_blender_ident_full": (V5,                            0, 240, "bt601", "pc", False),
}
# The Boris source video starts 1 frame after its audio, so picture frame 52 is sound time 53/24.
# Voice tracks: name -> (source, in seconds, frames, fade in ms, fade out ms)
VOICE = {
    "02_collison":            (CLIPS["02_collison"][0], 92 / FPS + .015, 145, 8, 8),
    "04_michael_scott":       (V5,                            1131 / FPS, 121, 8, 30),
    "06_jony_ive_order_audio":(CLIPS["06_jony_ive_order"][0],   10 / FPS, 142, 20, 60),
    "08_jobs":                (CLIPS["08_jobs"][0],             28 / FPS,  72, 20, 250),
    "09_boris":               (CLIPS["09_boris"][0],            53 / FPS,  49, 6, 40),
    "10_karpathy":            (CLIPS["10_karpathy"][0],                0, 164, 3, 80),
    "11_feynman_miracle":     (CLIPS["11_feynman_miracle"][0],         0, 110, 60, 250),
}
LOCK = 212  # ident frame where the two halves are locked and the mark is whole, before the push-in starts cropping it

def run(*a, inp=None):
    r = subprocess.run(a, input=inp, capture_output=True)
    if r.returncode: sys.exit(f"{' '.join(map(str, a[:8]))}…\n{r.stderr.decode()[-1500:]}")
    return r

def frames(src, a, n, mtx, rng):
    """Decoded RGB frames [a, a+n) on a 24 fps grid."""
    vf = f"fps={FPS},select='between(n,{a},{a+n-1})',scale={W}:{H}:in_color_matrix={mtx}:in_range={rng}:flags=lanczos+accurate_rnd+full_chroma_int,format=rgb24"
    p = subprocess.Popen(["ffmpeg", "-v", "error", "-i", src, "-vf", vf, "-fps_mode", "passthrough", "-frames:v", str(n), "-f", "rawvideo", "-"], stdout=subprocess.PIPE)
    got = 0
    while True:
        b = p.stdout.read(W * H * 3)
        if len(b) < W * H * 3: break
        got += 1; yield np.frombuffer(b, np.uint8).reshape(H, W, 3)
    p.wait(); assert got == n, f"{src}: wanted {n} frames, got {got}"

def loud(path):
    e = run("ffmpeg", "-hide_banner", "-nostats", "-i", path, "-vn", "-af", "ebur128=peak=true", "-f", "null", "-").stderr.decode().split("Summary:")[-1]
    return float(re.search(r"I:\s+(-?[\d.]+)", e)[1]), float(re.search(r"Peak:\s+(-?[\d.]+)", e)[1])

def voice(name, tmp):
    src, t0, nf, fi, fo = VOICE[name]; n = nf * SPF
    raw = f"{tmp}/{name}.raw.wav"
    run("ffmpeg", "-v", "error", "-y", "-i", src, "-vn", "-af", f"aresample={SR},atrim=start={t0:.6f},asetpts=PTS-STARTPTS,highpass=f=70", "-ac", "2", "-c:a", "pcm_f32le", raw)
    y, _ = sf.read(raw, always_2d=True); y = y[:n]
    if len(y) < n: y = np.vstack([y, np.zeros((n - len(y), 2))])
    a, b = int(fi * SR / 1000), int(fo * SR / 1000)
    y[:a] *= np.sin(np.linspace(0, np.pi / 2, a))[:, None] ** 2; y[-b:] *= np.cos(np.linspace(0, np.pi / 2, b))[:, None] ** 2
    sf.write(raw, y, SR, subtype="FLOAT"); out = f"{OUT}/{name}.wav"; g = TARGET - loud(raw)[0]
    for _ in range(6):  # settle on the loudness target with a true-peak-safe limiter in the loop
        run("ffmpeg", "-v", "error", "-y", "-i", raw, "-af", f"volume={g}dB,aresample=192000,alimiter=limit={10**((TP-1.0)/20):.5f}:attack=3:release=60:level=disabled:latency=true,aresample={SR},atrim=end_sample={n}", "-c:a", "pcm_s24le", out)
        i, tp = loud(out)
        if abs(i - TARGET) < 0.06: break
        g += TARGET - i
    assert sf.info(out).frames == n, (name, sf.info(out).frames, n)
    return out

def boris_crop(fs):
    """The podcast burned a caption in from x=979. Nothing is painted out: his shot is a plain crop to the left of it, on black."""
    out = list(fs[:25])  # the /agents terminal graphic, full frame
    for f in fs[25:]:
        c = np.zeros_like(f); c[:1072, 528:1392] = f[:1072, 100:964]; out.append(c)  # 1072: the source has a black hairline at the bottom
    return out

def encode(name, fs, wav):
    dst = f"{OUT}/{name}.mp4"
    cmd = ["ffmpeg", "-v", "error", "-y", "-f", "rawvideo", "-pix_fmt", "rgb24", "-s", f"{W}x{H}", "-r", str(FPS), "-i", "-"]
    if wav: cmd += ["-i", wav]
    cmd += ["-vf", "scale=out_color_matrix=bt709:out_range=tv:flags=lanczos+accurate_rnd+full_chroma_int,format=yuv420p", "-map", "0:v"]
    cmd += (["-map", "1:a", "-c:a", "aac", "-b:a", "320k", "-ar", str(SR)] if wav else ["-an"])
    cmd += ["-c:v", "libx264", "-preset", "slow", "-crf", "16", "-pix_fmt", "yuv420p", "-r", str(FPS), "-g", "12", "-bf", "0", "-video_track_timescale", "24000",
            "-colorspace", "bt709", "-color_primaries", "bt709", "-color_trc", "bt709", "-color_range", "tv", "-movflags", "+faststart", dst]
    p = subprocess.Popen(cmd, stdin=subprocess.PIPE)
    for f in fs: p.stdin.write(f.tobytes())
    p.stdin.close(); assert p.wait() == 0, name

def build_clips(only=None):
    with tempfile.TemporaryDirectory() as tmp:
        wavs = {n: voice(n, tmp) for n in VOICE if not only or n.startswith(tuple(only))}
        for name, (src, a, n, mtx, rng, speech) in CLIPS.items():
            if only and not name.startswith(tuple(only)): continue
            fs = frames(src, a, n, mtx, rng)
            if name == "09_boris":
                fs = boris_crop(list(fs))
            if name == "12_blender_ident_full":
                fs = list(frames(src, 0, LOCK + 1, mtx, rng)); lock = fs[-1].copy(); fs += [lock] * (n - len(fs))
                import PIL.Image as I
                still = lock.copy(); still[still.max(-1) < 4] = 0; I.fromarray(still).save(f"{OUT}/12_blender_mark_locked.png")
            encode(name, fs, wavs.get(name) if speech else None); print("built", name, flush=True)

def build_sfx():
    for f in ("pop.mp3", "click.mp3", "whoosh-short.mp3"): shutil.copyfile(f"{L}/sfx/{f}", f"{SFX}/{f}")
    rng = np.random.default_rng(7); t = lambda d: np.arange(int(d * SR)) / SR
    bp = lambda x, lo, hi, o=2: signal.sosfilt(signal.butter(o, [lo, hi], "bandpass", fs=SR, output="sos"), x)
    def save(name, x, peak):
        x = x / np.abs(x).max() * 10 ** (peak / 20); e = int(.004 * SR); x[-e:] *= np.linspace(1, 0, e); x[:24] *= np.linspace(0, 1, 24)
        sf.write(f"{SFX}/{name}.wav", np.stack([x, x], 1), SR, subtype="PCM_24")
    # One laptop key: a dry contact, a small plastic body, and a quieter release.
    u = t(.13); k = lambda d, g, f: np.where(u >= d, g * np.exp(-np.maximum(u - d, 0) / .0035), 0) * bp(rng.normal(0, 1, len(u)), 1400, 5200) + np.where(u >= d, .30 * g * np.exp(-np.maximum(u - d, 0) / .010) * np.sin(2 * np.pi * f * (u - d)), 0)
    save("key-tick", k(.001, 1, 310) + k(.072, .28, 390), -12)
    # Forearms and head on a wooden desk: low, short, no boom.
    u = t(.42); f = 58 + 46 * np.exp(-u / .030); body = np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-u / .075)
    cloth = signal.sosfilt(signal.butter(2, 420, fs=SR, output="sos"), rng.normal(0, 1, len(u))) * np.exp(-u / .045)
    wood = bp(rng.normal(0, 1, len(u)), 160, 340) * np.exp(-u / .06)
    save("soft-thud", (body + cloth / np.abs(cloth).max() * .35 + wood / np.abs(wood).max() * .25) * np.minimum(u / .004, 1), -10)
    # Three unhurried pencil strokes; brightness follows hand speed.
    u = t(1.35); x = np.zeros(len(u)); grain = rng.normal(0, 1, len(u)); lo, hi = bp(grain, 900, 2600), bp(grain, 2600, 6500)
    tooth = .72 + .28 * np.clip(signal.sosfilt(signal.butter(1, [18, 70], "bandpass", fs=SR, output="sos"), rng.normal(0, 1, len(u))) * 14, -1, 1)
    for a, d, g in ((.02, .34, .8), (.46, .30, 1), (.86, .42, .75)):
        p = np.clip((u - a) / d, 0, 1); v = np.sin(np.pi * p) ** .7 * g; x += v * (lo / lo.std() + v * .55 * hi / hi.std()) * tooth
    save("pen-scratch", x, -14)

if __name__ == "__main__":
    a = sys.argv[1:]
    if not a or "sfx" in a: build_sfx()
    if a != ["sfx"]: build_clips([x for x in a if x != "sfx"] or None)
