#!/usr/bin/env python3
"""Synthesize the premium SFX kit (royalty-free, made from scratch, 48 kHz stereo WAV).
usage: python3 sfxgen.py OUT_DIR
Sounds: click pop tick ding whoosh whoosh2 swoosh swoosh2 drop boom riser flash pen stream snap glitch typing"""
import numpy as np, sys, os, wave
SR = 48000
rng = np.random.default_rng(7)
OUT = sys.argv[1] if len(sys.argv) > 1 else 'sfx'
os.makedirs(OUT, exist_ok=True)

def t(d): return np.arange(int(d * SR)) / SR
def noise(d): return rng.standard_normal(int(d * SR))
def onepole_lp(x, fc):
    fc = np.broadcast_to(np.asarray(fc, float), x.shape)
    a = np.exp(-2 * np.pi * fc / SR); y = np.zeros_like(x); s = 0.0
    for i in range(len(x)):
        s = (1 - a[i]) * x[i] + a[i] * s; y[i] = s
    return y
def svf_bp(x, fc, q=2.0):
    """state-variable band-pass with time-varying cutoff"""
    fc = np.broadcast_to(np.asarray(fc, float), x.shape)
    low = band = 0.0; y = np.zeros_like(x); damp = 1.0 / q
    for i in range(len(x)):
        f = 2 * np.sin(np.pi * min(fc[i], SR / 6) / SR)
        high = x[i] - low - damp * band
        band += f * high; low += f * band; y[i] = band
    return y
def env_ad(n, a, d, curve=4):
    e = np.ones(n); na = max(1, int(a * SR)); e[:na] = np.linspace(0, 1, na) ** 2
    nd = n - na; e[na:] = np.exp(-curve * np.linspace(0, 1, nd)) if nd > 0 else 1
    return e
def norm(x, peak=0.9): return x / (np.abs(x).max() + 1e-9) * peak
def stereo(x, pan=None, width=0.0):
    if pan is None: pan = np.zeros_like(x)
    pan = np.broadcast_to(pan, x.shape)
    l = x * np.cos((pan + 1) * np.pi / 4); r = x * np.sin((pan + 1) * np.pi / 4)
    if width:
        dl = int(width * SR); r = np.concatenate([np.zeros(dl), r[:-dl]]) if dl else r
    return np.stack([l, r], 1) * 1.414
def fade(x, fo=0.02):
    n = int(fo * SR); x[-n:] *= np.linspace(1, 0, n)[:, None] if x.ndim == 2 else np.linspace(1, 0, n); return x
def save(name, x):
    if x.ndim == 1: x = stereo(x)
    x = fade(norm(x, 0.89))
    with wave.open(os.path.join(OUT, name + '.wav'), 'wb') as w:
        w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR)
        w.writeframes((x * 32767).astype(np.int16).tobytes())
    print('made', name, round(len(x) / SR, 2), 's')

# ---- UI taps ----
d = 0.12; n = noise(d) * env_ad(int(d*SR), 0.0008, d, 40)
save('click', svf_bp(n, 3200, 3) + 0.4 * np.sin(2*np.pi*900*t(d)) * env_ad(int(d*SR), 0.0005, d, 50))
d = 0.22; tt = t(d); f = 520 * np.exp(-tt * 18) + 380
ph = 2 * np.pi * np.cumsum(f) / SR
save('pop', np.sin(ph) * env_ad(len(tt), 0.002, d, 14) + 0.25 * svf_bp(noise(d), 2500, 4) * env_ad(len(tt), 0.0005, d, 60))
d = 0.09; save('tick', svf_bp(noise(d), 2400, 12) * env_ad(int(d*SR), 0.0004, d, 35))
# ---- bell ----
d = 1.6; tt = t(d); x = np.zeros_like(tt)
for r, a, dec in [(1, 1, 3.2), (2.756, .45, 5), (5.404, .25, 8), (8.93, .1, 12)]:
    x += a * np.sin(2 * np.pi * 1320 * r * tt) * np.exp(-dec * tt)
x *= env_ad(len(tt), 0.002, d, 0.01)
save('ding', stereo(x, width=0.006))
# ---- whooshes (swept band-pass noise with moving pan) ----
def whoosh(d, f0, f1, peak=0.55, q=1.6, pan=(-0.7, 0.7), lowmix=0.0):
    n = int(d * SR); u = np.linspace(0, 1, n)
    e = np.where(u < peak, (u / peak) ** 2.2, np.exp(-5 * (u - peak) / (1 - peak)))
    fc = f0 * (f1 / f0) ** u
    x = svf_bp(noise(d), fc, q) * e
    if lowmix: x += lowmix * onepole_lp(noise(d), 180) * e * 6
    return stereo(x, np.linspace(pan[0], pan[1], n), 0.004)
save('whoosh', whoosh(0.9, 350, 4200, 0.6))
save('whoosh2', whoosh(0.45, 600, 6000, 0.55, 2.2))
save('swoosh', whoosh(0.6, 900, 2400, 0.45, 1.2, (0.5, -0.5)))
save('swoosh2', whoosh(1.0, 180, 2600, 0.62, 1.4, (-0.4, 0.4), lowmix=0.6))
save('stream', whoosh(1.3, 2600, 500, 0.5, 2.5, (-1, 1)))   # pass-by doppler for light streams
# ---- impacts ----
d = 1.4; tt = t(d); f = 95 * np.exp(-tt * 5) + 38
x = np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-tt * 3.2) + 0.5 * onepole_lp(noise(d), 400) * np.exp(-tt * 18)
save('drop', np.tanh(x * 1.6))
d = 2.4; tt = t(d); f = 70 * np.exp(-tt * 3) + 32
x = np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-tt * 1.8) + 0.35 * svf_bp(noise(d), 900, 0.7) * np.exp(-tt * 6)
save('boom', stereo(np.tanh(x * 1.4), width=0.01))
d = 0.25; tt = t(d)
save('snap', svf_bp(noise(d), 5000, 1) * np.exp(-tt * 40) + 0.6 * np.sin(2*np.pi*160*tt) * np.exp(-tt * 30))
# ---- riser ----
d = 2.6; tt = t(d); u = tt / d
x = svf_bp(noise(d), 300 * (14 ** u), 3) * u ** 2.5 + 0.35 * np.sin(2 * np.pi * np.cumsum(120 * 4 ** u) / SR) * u ** 3
save('riser', stereo(x, np.sin(tt * 6) * 0.3 * u, 0.005))
# ---- shimmer flash ----
d = 0.9; tt = t(d); x = np.zeros_like(tt)
for k in range(14):
    fr = rng.uniform(3000, 9000); st = rng.uniform(0, 0.25)
    x += np.sin(2 * np.pi * fr * tt) * np.exp(-np.clip(tt - st, 0, None) * 9) * (tt > st)
save('flash', stereo(x * env_ad(len(tt), 0.01, d, 2), np.sin(tt * 20) * 0.5))
# ---- pen scratch ----
d = 1.0; tt = t(d); g = (np.sin(2 * np.pi * 7 * tt) > -0.3).astype(float)
save('pen', svf_bp(noise(d), 3800 + 800 * np.sin(2 * np.pi * 3 * tt), 2) * onepole_lp(g, 40) * env_ad(len(tt), 0.02, d, 1))
# ---- glitch ----
d = 0.3; x = np.zeros(int(d * SR))
for k in range(6):
    s = int(rng.uniform(0, d - 0.04) * SR); L = int(rng.uniform(0.01, 0.04) * SR)
    x[s:s+L] += np.sign(np.sin(2 * np.pi * rng.uniform(200, 1500) * np.arange(L) / SR)) * 0.5
save('glitch', svf_bp(x, 2000, 0.8) + x * 0.3)
# ---- typing (for text type-on) ----
d = 0.8; x = np.zeros(int(d * SR))
for s in np.arange(0, d - 0.06, 0.075):
    i = int(s * SR); L = int(0.03 * SR); x[i:i+L] += svf_bp(rng.standard_normal(L), rng.uniform(1800, 3200), 6) * np.exp(-np.linspace(0, 8, L))
save('typing', x)
