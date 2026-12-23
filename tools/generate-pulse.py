"""Generate lightweight, timeline-synced spectral data for HANT SOUND.
Requires Python 3, NumPy and FFmpeg. Run from any location.
Each file: HPS1 + [fps, bands, 0, 0] + uint8 frames (bands, bass, energy).
The original MP3 files are untouched.
"""
from pathlib import Path
import subprocess
import numpy as np

ROOT = Path(__file__).resolve().parent.parent
RATE, FPS, N, BANDS = 22050, 20, 2048, 24
OUT = ROOT / "pulse"
OUT.mkdir(exist_ok=True)
WINDOW = np.hanning(N).astype(np.float32)
FREQ = np.fft.rfftfreq(N, 1 / RATE)
EDGES = np.geomspace(43, 10500, BANDS + 1)
MASKS = [np.flatnonzero((FREQ >= a) & (FREQ < b)) for a, b in zip(EDGES[:-1], EDGES[1:])]
MASKS = [m if len(m) else np.array([np.argmin(abs(FREQ - np.sqrt(a * b)))]) for m, a, b in zip(MASKS, EDGES[:-1], EDGES[1:])]
BASS = (FREQ >= 43) & (FREQ <= 155)

for src in sorted((ROOT / "audio").glob("*.mp3")):
    raw = subprocess.check_output(["ffmpeg", "-hide_banner", "-loglevel", "error", "-i", str(src), "-vn", "-ac", "2", "-ar", str(RATE), "-f", "f32le", "-"])
    pcm = np.frombuffer(raw, dtype="<f4").reshape(-1, 2)
    total = int(np.ceil(len(pcm) * FPS / RATE)) + 1
    padded = np.pad(pcm, ((N // 2, N), (0, 0)))
    values = np.empty((total, BANDS), dtype=np.float32)
    rms = np.empty(total, dtype=np.float32)
    bass = np.empty(total, dtype=np.float32)
    for start in range(0, total, 128):
        stop = min(total, start + 128)
        indices = np.rint(np.arange(start, stop) * RATE / FPS).astype(int)
        frame = padded[indices[:, None] + np.arange(N)]
        rms[start:stop] = np.sqrt(np.mean(frame * frame, axis=(1, 2)))
        power = np.mean(abs(np.fft.rfft(frame * WINDOW[None, :, None], axis=1)) ** 2, axis=2)
        values[start:stop] = np.stack([np.sqrt(np.mean(power[:, m], axis=1)) for m in MASKS], axis=1)
        bass[start:stop] = np.sqrt(np.mean(power[:, BASS], axis=1))
    def levels(v, floor_db):
        ref = np.maximum(np.percentile(v, 96, axis=0), 1e-6)
        db = 20 * np.log10(np.maximum(v, 1e-9) / ref)
        return np.clip((db - floor_db) / (3 - floor_db), 0, 1)
    energy = levels(rms, -32)
    spectrum = levels(values, -31) * np.minimum(1, energy[:, None] * 1.4)
    low = levels(bass, -26)
    previous = np.concatenate(([low[0]], low[:-1]))
    accent = np.clip(low * .54 + np.maximum(0, low - previous) * 1.9, 0, 1) * energy
    data = np.rint(np.column_stack((spectrum, accent, energy)) * 255).astype(np.uint8)
    target = OUT / (src.stem + ".bin")
    target.write_bytes(b"HPS1" + bytes((FPS, BANDS, 0, 0)) + data.tobytes())
    print(f"{src.stem}: {total} frames, {target.stat().st_size:,} bytes, {len(pcm)/RATE:.2f}s")
