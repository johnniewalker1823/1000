// Com'è fatto un suono fatto con la bocca: attacco, coda, nota, chiaro o scuro, aria, ruvidità, vibrato, wah.
// Misure assolute: nessun esempio da insegnare prima. Nessuna pagina e nessun microfono: si prova con node (tests/bocca.mjs).
const { min, max, abs, floor, round, ceil, log2, log10, sqrt, PI, sin, cos, exp, hypot } = Math;
export const nota = f => 69 + 12 * log2(f / 440), freq = m => 440 * 2 ** ((m - 69) / 12), clamp = (x, a, b) => x < a ? a : x > b ? b : x;
export const mediana = L => { if (!L.length) return null; const S = [...L].sort((a, b) => a - b), n = S.length >> 1; return S.length % 2 ? S[n] : (S[n - 1] + S[n]) / 2; };
const quantile = (L, q) => { const S = [...L].sort((a, b) => a - b); return S[min(S.length - 1, floor(q * S.length))]; };
// ---- trasformata, 2^k punti, parte reale in ingresso
const TW = {}, tav = n => TW[n] ||= (() => { const c = new Float64Array(n / 2), s = new Float64Array(n / 2), w = new Float64Array(n); for (let i = 0; i < n / 2; i++) { c[i] = cos(2 * PI * i / n); s[i] = -sin(2 * PI * i / n); } for (let i = 0; i < n; i++) w[i] = .5 - .5 * cos(2 * PI * (i + .5) / n); return { c, s, w }; })();
function fft(re, im) { const n = re.length, { c, s } = tav(n); for (let i = 1, j = 0; i < n; i++) { let b = n >> 1; for (; j & b; b >>= 1) j ^= b; j ^= b; if (i < j) { let t = re[i]; re[i] = re[j]; re[j] = t; t = im[i]; im[i] = im[j]; im[j] = t; } } for (let l = 2; l <= n; l <<= 1) { const h = l >> 1, k = n / l; for (let i = 0; i < n; i += l) for (let j = 0; j < h; j++) { const p = i + j, q = p + h, a = c[j * k], b = s[j * k], x = re[q] * a - im[q] * b, y = re[q] * b + im[q] * a; re[q] = re[p] - x; im[q] = im[p] - y; re[p] += x; im[p] += y; } } }
// potenza per riga di frequenza, n punti a partire da i
export function spettro(x, i, n) { const re = new Float64Array(n), im = new Float64Array(n), w = tav(n).w, P = new Float64Array(n / 2 + 1); for (let k = 0; k < n; k++) re[k] = (x[i + k] || 0) * w[k]; fft(re, im); for (let k = 0; k <= n / 2; k++) P[k] = re[k] * re[k] + im[k] * im[k]; return P; }
const filtro1 = (x, sr, f, alto) => { const a = exp(-2 * PI * f / sr), y = new Float32Array(x.length); let b = 0; for (let i = 0; i < x.length; i++) { b = a * b + (1 - a) * x[i]; y[i] = alto ? x[i] - b : b; } return y; };
export const HOP = .002;
// il massimo attorno a ogni punto (raggio k): toglie le onde dei suoni gravi, dove la forza sale e scende a ogni giro
const cresta = (E, k) => { const O = new Float32Array(E.length); for (let i = 0; i < E.length; i++) { let m = 0; for (let j = max(0, i - k); j <= min(E.length - 1, i + k); j++) if (E[j] > m) m = E[j]; O[i] = m; } return O; };
// forza ogni 2 millesimi (finestra di 4)
export function profilo(x, sr) { const h = max(1, round(sr * HOP)), n = ceil(x.length / h), E = new Float32Array(n); for (let i = 0; i < n; i++) { let s = 0, c = 0; for (let j = max(0, i * h - (h >> 1)); j < min(x.length, i * h + h + (h >> 1)); j++) { s += x[j] * x[j]; c++; } E[i] = sqrt(s / max(1, c)); } return E; }
// ---- dove comincia e finisce ogni suono. fondo: rumore della stanza (forza media)
export function taglia(x, sr, o = {}) {
  const E0 = profilo(x, sr), E = cresta(E0, 5), n = E.length, fondo = o.fondo ?? max(1e-5, quantile(E0, .1)), su = max(fondo * 4.5, o.minimo ?? .006), giu = max(fondo * 2.2, su * .3), T = []; const vuoto = round((o.vuoto ?? .05) / HOP); let i = 0;
  while (i < n) {
    if (E[i] < su) { i++; continue; } let a = i; while (a > 0 && E[a - 1] > giu && E[a - 1] < E[a] * 1.02 && i - a < 60) a--; let b = i, sotto = 0, picco = E[i], j = i + 1;
    // un colpo nuovo sopra la coda del precedente: la forza risale di colpo di almeno 9 decibel
    for (; j < n; j++) { picco = max(picco, E[j]); if (E[j] > max(giu, picco * .02)) { b = j; sotto = 0; } else if (++sotto > vuoto) break; if (o.spezza !== false && j - i > 25) { let v = Infinity; for (let k = j - 14; k < j - 1; k++) v = min(v, E[k]); if (E[j] > v * 3 && E[j] > picco * .25 && E[j] > su * 1.5) { const f = j - 5; b = f; break; } } }
    if (b - a >= 4) T.push({ a: a * HOP, b: (b + 1) * HOP, picco }); i = max(j, b + 1); if (i < n && sotto <= vuoto && j < n) i = b + 1;
  }
  return { T, E: E0, fondo };
}
// ---- altezza a ogni fotogramma: somiglianza dell'onda con sé stessa spostata (McLeod)
function altezza(x, sr, i, lung, fmin, fmax) {
  const L = lung, T = min(floor(sr / fmin) + 1, floor(L * .72)), t = max(2, floor(sr / fmax)); let e = 0; const Q = new Float64Array(L + 1); for (let k = 0; k < L; k++) { const v = x[i + k] || 0; e += v * v; Q[k + 1] = e; } if (e < 1e-9) return null;
  const R = new Float64Array(T + 1); for (let l = 0; l <= T; l++) { let s = 0; const n = L - l; for (let k = 0; k < n; k++) s += (x[i + k] || 0) * (x[i + k + l] || 0); const p = Q[n] + e - Q[l]; R[l] = p > 1e-12 ? 2 * s / p : 0; }
  let l = 1, b = 0; const C = []; while (l < T && R[l] > 0) l++; for (; l < T; l++) { if (R[l] > 0) { if (R[l] > R[l - 1] && R[l] >= R[l + 1] && (!b || R[l] > R[b])) b = l; } else if (b) { C.push(b); b = 0; } } if (b) C.push(b); const K = C.filter(q => q >= t); let m = 0; for (const q of K) m = max(m, R[q]); if (!K.length) return { c: 0 };
  const g = K.find(q => R[q] >= m * .9), a = R[g - 1], v = R[g], c = R[g + 1], d = a - 2 * v + c; return { f: sr / (g + (d < 0 ? .5 * (a - c) / d : 0)), c: R[g] };
}
const riduci = (x, sr, meta) => { const D = max(1, floor(sr / meta)); if (D === 1) return [x, sr]; const n = 12 * D + 1, h = new Float64Array(n), fc = .42 / D; let s = 0; for (let i = 0; i < n; i++) { const k = i - (n - 1) / 2; s += h[i] = (k ? sin(2 * PI * fc * k) / (PI * k) : 2 * fc) * (.54 + .46 * cos(2 * PI * k / (n - 1))); } const y = new Float32Array(floor(x.length / D)); for (let i = 0; i < y.length; i++) { let v = 0; const c = i * D - (n - 1) / 2; for (let j = 0; j < n; j++) { const q = c + j; if (q >= 0 && q < x.length) v += h[j] * x[q]; } y[i] = v / s; } return [y, sr / D]; };
// oscillazione regolare di una serie (passo dt) fra fa e fb al secondo: quanto è ampia e quanto è veloce
function oscilla(S, dt, fa, fb) {
  const n = S.length; if (n * dt < 1.6 / fa) return { amp: 0, hz: 0, netta: 0 }; let sx = 0, sy = 0, sxx = 0, sxy = 0; for (let i = 0; i < n; i++) { sx += i; sy += S[i]; sxx += i * i; sxy += i * S[i]; } const m = (n * sxy - sx * sy) / max(1e-9, n * sxx - sx * sx), q = (sy - m * sx) / n, D = S.map((v, i) => v - q - m * i); let tot = 0; for (const v of D) tot += v * v; tot /= n; let best = 0, hz = 0;
  for (let f = fa; f <= fb; f *= 1.035) { let a = 0, b = 0, w = 0; for (let i = 0; i < n; i++) { const z = .5 - .5 * cos(2 * PI * (i + .5) / n); a += z * D[i] * cos(2 * PI * f * i * dt); b += z * D[i] * sin(2 * PI * f * i * dt); w += z; } const p = 2 * hypot(a, b) / w; if (p > best) { best = p; hz = f; } } return { amp: best, hz, netta: tot > 1e-12 ? clamp(best * best / 2 / tot, 0, 1) : 0 };
}
// ---- tutto di un suono solo. x: campioni, a e b: inizio e fine in secondi
export function analizza(x, sr, a = 0, b = x.length / sr, o = {}) {
  const i0 = max(0, round((a - .006) * sr)), i1 = min(x.length, round((b + .03) * sr)), y0 = x.subarray ? x.subarray(i0, i1) : x.slice(i0, i1), y = filtro1(y0, sr, 35, true), E = profilo(y, sr), n = E.length; let ip = 0; for (let i = 0; i < n; i++) if (E[i] > E[ip]) ip = i; const pk = E[ip]; if (!(pk > 1e-5)) return null;
  const fondo = min(o.fondo ?? 0, pk * .3), netto = v => sqrt(max(0, v * v - fondo * fondo)), forza = E.map(netto);
  // il giro dell'onda, per non scambiare le onde di un suono grave per la sua forma
  const [z, zs] = riduci(y, sr, 8000); let giro = 0; { const c = altezza(z, zs, clamp(round(ip * HOP * zs) - round(zs * .01), 0, max(0, z.length - round(zs * .045))), min(z.length, round(zs * .045)), 40, 1500); if (c?.c > .7) giro = 1 / c.f; }
  const kr = clamp(round(giro / 2 / HOP), 1, 6), C = cresta(forza, kr);
  // attacco: dal 10 al 90 per cento della prima cima che regge, non del punto più forte di un suono tenuto
  let q1 = 0; while (q1 < n && C[q1] < pk * .1) q1++; let i9 = q1; for (let i = q1; i < n; i++) { let m = 0; for (let k = i; k < min(n, i + 22); k++) m = max(m, C[k]); if (C[i] >= m * .95 && C[i] > pk * .3) { i9 = i; break; } }
  let u = q1; while (u > 0 && C[u - 1] >= C[i9] * .1) u--; while (u < i9 && C[u] < C[i9] * .1) u++; let w = u; while (w < i9 && C[w] < C[i9] * .9) w++;
  const lin = (i, s) => i > 0 && C[i] > C[i - 1] ? i - 1 + clamp((s - C[i - 1]) / (C[i] - C[i - 1]), 0, 1) : i, ini = lin(u, C[i9] * .1) + kr * (u > 0 ? 1 : 0), att = max(.5, (lin(w, C[i9] * .9) + kr - ini) * HOP * 1000);
  // durata: finché resta entro 26 decibel dal massimo. coda: dall'ultimo momento forte (−3) a −20
  let fi = n - 1; while (fi > ip && forza[fi] < pk * .05) fi--; let f3 = n - 1; while (f3 > ip && forza[f3] < pk * .707) f3--; let f20 = f3; { let s = 0; const R = new Float64Array(n); for (let i = n - 1; i >= f3; i--) R[i] = s += forza[i] * forza[i]; while (f20 < n - 1 && R[f20] > R[f3] * .01) f20++; } // quanto ci mette a perdere 20 decibel, contando tutto ciò che resta da sentire
  const durata = (fi - ini) * HOP * 1000, coda = max(1, (f20 - f3) * HOP * 1000), t0 = ini * HOP, t1 = (fi + 1) * HOP, D = { t0: a + 0, att, durata, coda, picco: 20 * log10(pk), E: forza, da: t0, fa: t1, hop: HOP, fondo };
  // ---- spettro ogni 5 millesimi
  const N = 2 ** round(log2(sr * .0215)), passo = .005, FR = [], df = sr / N, tetto = min(12000, sr * .45), Fr = o.stanza; let pt = 0; const lungo = new Float64Array(N / 2 + 1);
  for (let t = t0; t < t1; t += passo) { const P = spettro(y, round(t * sr) - (N >> 1) + round(.002 * sr), N); let s = 0, c = 0, cw = 0, alto = 0, basso = 0, mp = 0; for (let k = max(1, floor(60 / df)); k * df < tetto; k++) mp = max(mp, P[k]); mp *= 1e-5; for (let k = max(1, floor(60 / df)); k * df < tetto; k++) { const p = Fr ? max(0, P[k] - Fr[k] * 1.5) : P[k], f = max(k * df, 60); s += p; if (p > mp) { const q = sqrt(p); cw += q; c += q * log2(f); } lungo[k] += p; if (f > 2000) alto += p; if (f < 400) basso += p; } FR.push({ t, p: s, c: cw > 0 ? c / cw : 0, alto: alto / max(1e-15, s), basso: basso / max(1e-15, s) }); pt = max(pt, s); }
  let sc = 0, sp = 0; for (const f of FR) { sc += f.c * f.p; sp += f.p; } D.chiaro = 2 ** (sc / max(1e-15, sp)); const V = FR.filter(f => f.p > pt * .012), CC = V.map(f => f.c); D.chiari = FR.map(f => f.p > pt * .004 ? 2 ** f.c : null);
  // schiocco: quanta energia sopra i 2000 nei primi 25 millesimi, rispetto a tutto il suono (in decibel rispetto a metà e metà)
  { let al = 0, ba = 0; for (const f of FR) if (f.t < t0 + .025) { al += f.alto * f.p; ba += (1 - f.alto) * f.p; } D.schiocco = al + ba > 0 ? 100 * al / (al + ba) : 0; }
  { let al = 0, ba = 0; const da = floor(max(1, FR.length * .1)); for (const f of FR) { ba += f.basso * f.p; al += f.p; } D.corpo = 100 * ba / max(1e-15, al); void da; }
  // ---- altezza: due finestre, corta per i colpi e lunga per i suoni gravi tenuti
  const FA = [], tenuto = durata > 120; const L1 = round(zs * (tenuto ? .056 : .034)), g0 = tenuto ? 34 : 52; for (let t = t0; t < t1; t += passo) { const c = round(t * zs), i = clamp(c - (L1 >> 1), 0, max(0, z.length - L1)), h = altezza(z, zs, i, min(L1, z.length), g0, 1500), e = forza[min(n - 1, round(t / HOP))]; FA.push({ t, f: h?.f || null, c: h?.c || 0, e }); }
  // il pezzo intonato più lungo e continuo
  const ok = f => f.f && f.c > .78 && f.e > pk * .06; let best = null, cur = null; for (let i = 0; i < FA.length; i++) { const f = FA[i]; if (ok(f) && (!cur || abs(nota(f.f) - nota(FA[i - 1]?.f || f.f)) < 3)) { cur ||= { da: i, a: i }; cur.a = i; } else cur = ok(f) ? { da: i, a: i } : null; if (cur && (!best || cur.a - cur.da > best.a - best.da)) best = { ...cur }; }
  const voce = best ? (best.a - best.da + 1) * passo : 0, quota = FA.length ? FA.filter(ok).length / FA.length : 0; let S = []; if (best && (voce >= .05 || voce >= .03 && quota > .5)) { S = FA.slice(best.da, best.a + 1); const sf = mediana(S.map(f => f.f)); D.nota = nota(sf); const N3 = S.map((_, i) => mediana(S.slice(max(0, i - 2), i + 3).map(f => nota(f.f)))), k = max(1, round(N3.length * .15)), m0 = mediana(N3.slice(0, k)), m1 = mediana(N3.slice(-k)); D.scivola = m1 - m0; D.voce = voce * 1000;
    const cen = N3.slice(floor(N3.length * .12), ceil(N3.length * .9)); if (cen.length * passo > .3) { const vb = oscilla(cen, passo, 3, 11); if (vb.amp > .12 && vb.netta > .3) { D.vibra = vb.amp * 100; D.vibraHz = vb.hz; } else D.vibra = 0; const lis = cen.map((_, i) => { const w = cen.slice(max(0, i - 20), i + 21); return w.reduce((p, q) => p + q, 0) / w.length; }), md = lis.reduce((p, q) => p + q, 0) / lis.length; D.ferma = 100 * sqrt(lis.reduce((p, q) => p + (q - md) ** 2, 0) / lis.length); } }
  D.note = FA.map(f => ok(f) ? nota(f.f) : null); D.passo = passo;
  // ---- aria: quanta parte del suono non si ripete da un giro all'altro. Nella parte forte
  { let s = 0, e = 0; for (const f of FA) if (f.e > pk * .15) { const r = clamp(f.c, 0, 1); s += (1 - r) * f.e * f.e; e += f.e * f.e; } D.aria = e ? clamp(100 * s / e, 0, 100) : 100; }
  // ---- ruvidità: quanto la forza pulsa da 18 a 160 volte al secondo senza contare i giri della nota stessa, che nei suoni gravi pulsano per natura
  if (durata >= 90) { const q = filtro1(filtro1(y, sr, 250, true), sr, 250, true), r = new Float32Array(q.length); for (let i = 0; i < q.length; i++) r[i] = abs(q[i]); const ff = filtro1(filtro1(r, sr, 260), sr, 260), dt = .001, Z = []; for (let t = t0 + .015; t < t1 - .015; t += dt) Z.push(ff[round(t * sr)] || 0); const lis = [], W = 45; let s = 0; for (let i = 0; i < Z.length + W; i++) { s += Z[i] || 0; if (i >= 2 * W + 1) s -= Z[i - 2 * W - 1]; if (i >= W) lis.push(s / min(2 * W + 1, i + 1, Z.length - max(0, i - 2 * W))); } let sm = 0, mm = 0; const X = Z.map((v, i) => v - lis[i]); for (let i = 0; i < Z.length; i++) { sm += lis[i]; } sm /= Z.length; const w = min(512, 2 ** floor(log2(Z.length))), acc = [], tet = D.nota != null ? min(160, freq(D.nota) * .78) : 160; for (let i = 0; i + w <= X.length; i += w >> 1) { const P = spettro(X, i, w); let p = 0; for (let k = 1; k <= w / 2; k++) { const f = k * 1000 / w; if (f >= 18 && f <= tet) p += P[k] * (f > 110 ? (160 - f) / 50 : 1); } acc.push(p); } const nw = .375 * w * w / 2; mm = sqrt(acc.reduce((p, q) => p + q, 0) / max(1, acc.length) / nw); D.ruvido = clamp(100 * mm / max(1e-9, sm) * 1.0, 0, 100); }
  // ---- il timbro che si muove: wah
  if (CC.length * passo > .15) { const md = CC.map((_, i) => mediana(CC.slice(max(0, i - 2), i + 3))); D.muove = quantile(md, .92) - quantile(md, .08); const wa = oscilla(md, passo, 1.5, 10); D.wahHz = wa.amp > .12 && wa.netta > .25 ? wa.hz : 0; D.wah = wa.amp > .12 && wa.netta > .25 ? wa.amp * 2 : 0; }
  // ---- la forza che pulsa piano, a tempo
  if (durata > 350) { const s = []; for (let i = round(ini) + 10; i < fi - 10; i += 5) { let v = 0; for (let k = 0; k < 5; k++) v += forza[i + k]; s.push(20 * log10(max(pk * .02, v / 5))); } const pu = oscilla(s, HOP * 5, 1.5, 12); D.pulsa = pu.amp > 1 && pu.netta > .3 ? pu.amp * 2 : 0; D.pulsaHz = D.pulsa ? pu.hz : 0; }
  D.colori = (() => { const O = [], K = 24; for (let i = 0; i < K; i++) { const f0 = 80 * (tetto / 80) ** (i / K), f1 = 80 * (tetto / 80) ** ((i + 1) / K); let s = 0; for (let k = ceil(f0 / df); k < f1 / df; k++) s += lungo[k]; O.push(s / max(1e-15, sp)); } return O; })();
  return D;
}
