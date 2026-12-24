#!/usr/bin/env python3
"""Prepara un brano registrato: trova tempo e battere, taglia, comprime e ne ricava le note da suonare.
Uso: brano.py <file audio> <id> <titolo> <autore> <bpm indicativo> [--prova]   (servono ffmpeg e numpy)"""
import json, subprocess, sys
from pathlib import Path
import numpy as np
SR, HOP, N = 22050, 128, 1024
OUT = Path(__file__).resolve().parent.parent / 'music'

def load(f):
    raw = subprocess.run(['ffmpeg', '-v', 'error', '-i', str(f), '-ac', '1', '-ar', str(SR), '-f', 'f32le', '-'], capture_output=True, check=True).stdout
    return np.frombuffer(raw, np.float32)

def spec(x):
    x = np.pad(x, (N // 2, N)); w = np.hanning(N); k = (len(x) - N) // HOP
    out = np.empty((k, N // 2 + 1), np.float32)
    for i in range(0, k, 4000):
        idx = np.arange(i, min(i + 4000, k))[:, None] * HOP + np.arange(N); out[i:i + 4000] = np.abs(np.fft.rfft(x[idx] * w, axis=1))
    return out

def flux(S, lo, hi, d=3):
    a, b = int(lo * N / SR), int(hi * N / SR) + 1; L = np.log1p(30 * S[:, a:b]); f = np.zeros(len(L)); f[d:] = np.maximum(0, L[d:] - L[:-d]).mean(1); return f

FPS = SR / HOP
def bias():  # di quanto l'analisi anticipa un colpo secco
    x = np.random.default_rng(1).normal(0, 1e-4, SR * 2).astype(np.float32); x[SR:SR + 800] += np.random.default_rng(2).normal(0, .5, 800) * np.exp(-np.arange(800) / 200)
    return np.argmax(flux(spec(x), 40, 9000)) / FPS - 1
BIAS = bias()

def tempo(o, bpm):
    o = o - o.mean(); t = np.arange(len(o)) / FPS; cand = np.arange(bpm * .98, bpm * 1.02, .01)
    def power(c): return sum(abs(np.dot(o, np.exp(-2j * np.pi * t * c / 60 * h))) * w for h, w in ((1, 1), (2, 1), (4, .5)))
    p = [power(c) for c in cand[::5]]; c0 = cand[::5][int(np.argmax(p))]; fine = np.arange(c0 - .06, c0 + .06, .004); return float(fine[int(np.argmax([power(c) for c in fine]))])

def at(o, times, w=.03):
    k = int(w * FPS); i = np.clip(np.round((np.asarray(times) + BIAS) * FPS).astype(int), k, len(o) - k - 1); return np.max([o[i + j] for j in range(-k, k + 1)], axis=0)

def analyse(x, bpm):
    S = spec(x); low, mid, high, full = flux(S, 40, 150), flux(S, 1200, 5000), flux(S, 6500, 10500), flux(S, 40, 9000); norm = lambda v: v / (np.percentile(v, 98) + 1e-9)
    low, mid, high, full = map(norm, (low, mid, high, full)); o = low + mid + full; bpm = tempo(o, bpm); spb = 60 / bpm; T = len(x) / SR
    def comb(ph, w=.004): b = np.arange(ph, T - 1, spb); return at(low, b, w).mean() * 1.3 + at(o, b, w).mean() + .35 * at(o, b + spb / 2, w).mean()
    phs = np.arange(0, spb, .003); ph = float(phs[int(np.argmax([comb(p) for p in phs]))])
    # il tempo resta fermo per tutto il brano?
    drift = []
    for a in np.arange(0, T - 15, 15):
        b = ph + spb * np.arange(np.ceil((a - ph) / spb), np.floor((a + 15 - ph) / spb)); d = np.arange(-.07, .071, .004); drift.append(float(d[int(np.argmax([at(o, b + q, .004).mean() for q in d]))]))
    return S, low, mid, high, full, bpm, spb, ph, drift, T

def main():
    a = [v for v in sys.argv[1:] if not v.startswith('--')]; src, id_, title, by, bpm = a; x = load(src); S, low, mid, high, full, bpm, spb, ph, drift, T = analyse(x, float(bpm))
    inner = np.array(drift[1:-1] or drift); beats = np.arange(ph, T - 2, spb); on, off = at(full, beats).mean(), at(full, beats + spb * .3).mean()
    print(f'{id_:14} {bpm:7.2f} deriva {1000 * np.median(inner):4.0f} ms, max {1000 * np.abs(inner - np.median(inner)).max():3.0f} | contrasto {on / off:.2f} | {T:.0f}s')
    if '--prova' in sys.argv: return
    ph += float(np.median(inner)); cs = np.cumsum(np.pad(x.astype(float) ** 2, (SR // 4 + 1, SR // 4))); E = np.sqrt((cs[SR // 2:] - cs[:-(SR // 2)]) / (SR // 2)); nb = int((T - ph) / spb)
    # battere: dove cassa e cambi di armonia cadono più spesso
    C = np.log1p(30 * S[:, 8:180]); chg = np.array([np.abs(C[int((ph + (b + .1) * spb) * FPS):int((ph + (b + .9) * spb) * FPS)].mean(0) - C[int(max(0, ph + (b - .9) * spb) * FPS):int(max(.05, ph + (b - .1) * spb) * FPS)].mean(0)).mean() if b else 0 for b in range(nb - 1)]); lb = at(low, ph + np.arange(nb - 1) * spb)
    chg /= chg.mean(); down = int(np.argmax([chg[k::4].mean() + .6 * lb[k::4].mean() for k in range(4)])); loud = np.percentile(E, 80); start = down
    while E[int((ph + (start + 2) * spb) * SR)] < loud * .25: start += 4
    want = 4 * round(105 / spb / 4); n = min(want, (nb - start - 2) // 4 * 4); t0 = ph + start * spb; pre = .05 if t0 > .05 else 0.; dur = n * spb + pre + 2.2
    OUT.mkdir(exist_ok=True); f = OUT / f'{id_}.ogg'
    subprocess.run(['ffmpeg', '-v', 'error', '-y', '-ss', f'{t0 - pre:.4f}', '-i', src, '-t', f'{dur:.3f}', '-af', f'afade=t=in:d=0.02,loudnorm=I=-15:TP=-1.5,afade=t=out:st={dur - 2.2:.2f}:d=2.2', '-ar', '48000', '-c:a', 'libopus', '-b:a', '80k', '-map_metadata', '-1', str(f)], check=True)
    # si riparte dal file finito, così le note valgono per quello che si sente davvero
    x = load(f); S = spec(x); norm = lambda v: v / (np.percentile(v, 98) + 1e-9); low, mid, high, full, mel = (norm(flux(S, *b)) for b in ((40, 150), (1200, 5000), (6500, 10500), (40, 9000), (250, 3500)))
    d = np.arange(-.05, .051, .002); g = pre + spb * np.arange(n); pre += float(d[int(np.argmax([at(low + mid + full, g + q, .004).mean() for q in d]))])
    pre = max(0., pre); slots = np.arange(n * 4) / 4; ts = pre + slots * spb; val = {k: at(v, ts) for k, v in (('low', low), ('mid', mid), ('high', high), ('mel', mel), ('full', full))}
    freqs = np.arange(N // 2 + 1) * SR / N; F = 440 * 2 ** ((np.arange(52, 89) - 69) / 12)
    def pitch(t): m = S[int((t + .03) * FPS):int((t + .12) * FPS) + 1].mean(0); return 52 + int(np.argmax([sum(np.interp(h * q, freqs, m) / h ** .7 for h in (1, 2, 3)) for q in F]))
    def pickups(v, thr): return [i for i in range(len(v)) if v[i] > thr * max(.35, np.median(v[max(0, i - 32):i + 32]) + v[max(0, i - 32):i + 32].std())]
    lead = set(pickups(val['mel'] * .6 + val['full'] * .4, .8))
    for bar in range(n // 4):  # mai una battuta vuota
        q = [bar * 16 + k for k in range(0, 16, 2)]; have = [i for i in q if i in lead]; lead |= set(sorted((i for i in q if i not in lead), key=lambda i: -(val['full'][i] + (.25 if i % 4 == 0 else 0)))[:max(0, 3 - len(have))])
    lead = sorted(lead); L = []; rms = np.sqrt((S[:, 8:180] ** 2).mean(1))
    for i, s in enumerate(lead):
        gap = ((lead[i + 1] if i + 1 < len(lead) else n * 4) - s) / 4; t = ts[s]; hold = gap >= 1.5 and rms[int((t + gap * spb * .7) * FPS)] > .5 * rms[int((t + .05) * FPS)]; L.append([s / 4, round(min(gap, 4) if hold else min(gap, 1) * .9, 2), pitch(t), .8])
    B = 32; el = [float(np.sqrt((x[int((pre + b * spb) * SR):int((pre + (b + B) * spb) * SR)] ** 2).mean())) for b in range(0, n, B)]; r = np.argsort(np.argsort(el)) / max(1, len(el) - 1); sec = [{'beat': b * B, 'energy': 1 if r[b] < .34 else 2 if r[b] < .7 else 3, 'name': 'B' if r[b] >= .6 else 'A'} for b in range(len(el))]
    if len(sec) > 4: sec[len(sec) // 2].update(energy=0, name='A')
    dr = lambda k, th, step: [[i / 4, .2, 0, .8] for i in pickups(val[k], th) if i % step == 0]; kick = dr('low', .85, 2); chords = [[b + q, .5, 60, .7] for b in range(0, n, 4) for q in (0, 2.5)]
    json.dump({'title': title, 'by': by, 'bpm': round(bpm, 3), 'bar': 4, 'beats': n, 'offset': round(pre, 4), 'audio': f'music/{id_}.ogg', 'sections': sec, 'tracks': {'kick': {'notes': kick}, 'snare': {'notes': [q for q in dr('mid', .95, 2) if q[0] % 2 >= .9]}, 'hat': {'notes': dr('high', .8, 2)}, 'bass': {'notes': [[b, .5, 36, .8] for b, *_ in kick if b % 1]}, 'chords': {'notes': chords}, 'lead': {'notes': L}}}, open(OUT / f'{id_}.json', 'w'), separators=(',', ':'), ensure_ascii=False)
    print(f'   {n} battiti, {dur:.0f}s, {f.stat().st_size // 1024} KB, offset {pre * 1000:.0f} ms, note {len(L)} ({len(L) / dur:.1f}/s), cassa {len(kick)}')
main()
