#!/usr/bin/env python3
"""Voice untouched + SFX from cues.json (+ optional ducked music bed).
usage: python3 mix_sfx.py VOICE_MEDIA SFX_DIR CUES.json OUT.wav [--music bed.mp3] [--sfx-gain -8]
cues.json rows: [name, time_s, db, align]  align = start | peak | end
SFX_DIR holds <name>.wav or <name>.mp3 (kit/sfx). Voice is never processed; SFX are soft-limited
into the headroom left by the voice so nothing clips."""
import numpy as np, subprocess, json, sys, os, argparse
ap = argparse.ArgumentParser(); ap.add_argument('voice'); ap.add_argument('sfx'); ap.add_argument('cues'); ap.add_argument('out')
ap.add_argument('--music'); ap.add_argument('--sfx-gain', type=float, default=-8.0)
a = ap.parse_args(); SR = 48000
def load(p, ss=None):
    c = ['ffmpeg', '-v', 'error'] + (['-ss', str(ss)] if ss else []) + ['-i', p, '-f', 'f32le', '-ac', '2', '-ar', str(SR), '-']
    return np.frombuffer(subprocess.run(c, capture_output=True).stdout, np.float32).reshape(-1, 2).copy()
def env(x, w): return np.convolve(np.abs(x).mean(1), np.ones(w) / w, 'same')
vo = load(a.voice); N = len(vo); mix = np.zeros_like(vo); cache = {}
def get(n):
    if n in cache: return cache[n]
    for ext in ('.wav', '.mp3'):
        p = os.path.join(a.sfx, n + ext)
        if os.path.exists(p):
            x = load(p)
            if not n.startswith('bed'):
                e = env(x, int(.004 * SR)); nz = np.where(e > e.max() * 0.03)[0]
                if len(nz): x = x[nz[0]:]
            f = int(.03 * SR); x[-f:] *= np.linspace(1, 0, f)[:, None]
            if not n.startswith('bed'): x /= (np.abs(x).max() + 1e-9)
            cache[n] = x; return x
    print('missing sfx', n); cache[n] = None; return None
last = {}
for n, t, db, al in json.load(open(a.cues)):
    if n in last and t - last[n] < 0.12: continue      # de-dupe machine-gun repeats
    last[n] = t; x = get(n)
    if x is None: continue
    x = x * 10 ** ((db + a.sfx_gain) / 20)
    off = int(np.argmax(env(x, int(.01 * SR)))) if al == 'peak' else (int(np.argmax(env(x, int(.01 * SR)))) if al == 'end' else 0)
    i = int(t * SR) - off
    if i < 0: x = x[-i:]; i = 0
    x = x[:max(0, N - i)]; mix[i:i + len(x)] += x
if a.music:
    m = load(a.music)
    while len(m) < N: m = np.concatenate([m, m])
    m = m[:N]; act = (env(vo, int(.03 * SR)) > 0.02).astype(float)
    duck = np.convolve(act, np.ones(int(.3 * SR)) / int(.3 * SR), 'same')
    rms = np.sqrt(np.mean(m ** 2)) + 1e-9
    g = (10 ** (-24 / 20) + (10 ** (-30 / 20) - 10 ** (-24 / 20)) * duck) / rms; g[-SR:] *= np.linspace(1, 0, SR)
    mix += m * g[:, None]
room = np.clip(0.995 - np.abs(vo), 0, None); out = vo + np.tanh(mix / (room + 1e-6)) * room
subprocess.run(['ffmpeg', '-v', 'error', '-y', '-f', 'f32le', '-ac', '2', '-ar', str(SR), '-i', '-', '-c:a', 'pcm_s16le', a.out], input=out.astype(np.float32).tobytes())
print('mixed', round(N / SR, 2), 's,', len(cache), 'sfx types')
