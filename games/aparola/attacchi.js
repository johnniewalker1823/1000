// Quando parte ogni sillaba. Si guarda il suono, non le parole: l'istante in cui la bocca si apre sulla vocale.
// 1. si tiene solo la banda della voce, sotto i 4300 Hz: il colpo della base senza cuffie sta a 7000 Hz e qui sparisce;
// 2. il suono si divide in fasce, e da ognuna si toglie il rumore di fondo che c'è in quella stessa registrazione;
// 3. un attacco è un punto in cui le fasce delle vocali crescono insieme, oppure cambiano forma senza un silenzio (due vocali attaccate).
// Nessuna pagina e nessun microfono: si prova con node (prova.mjs).
const { min, max, abs, floor, ceil, round, log, log10, sqrt, PI, sin, cos, exp } = Math;
export const FS = 12000, PASSO = .005, COLPO = 7000;
export const P = { fin: 256, a: 4, su: .3, forma: .55, soglia: .2, dopo: .2, vicini: .07, apre: .3, meta: .65, oltre: 24, cala: .75, uniti: .045, bocca: .16 };
// solo la banda che serve, a circa 12000 campioni al secondo
export function riduci(x, sr) {
  const D = max(1, round(sr / FS)), fs = sr / D, n = 2 * round(sr / 48000 * 60) + 1, fc = 4350 / sr, h = new Float32Array(n); let s = 0;
  for (let i = 0; i < n; i++) { const k = i - (n - 1) / 2, w = .42 - .5 * cos(2 * PI * i / (n - 1)) + .08 * cos(4 * PI * i / (n - 1)); s += h[i] = (k ? sin(2 * PI * fc * k) / (PI * k) : 2 * fc) * w; } for (let i = 0; i < n; i++) h[i] /= s;
  const N = floor(x.length / D), y = new Float32Array(N), m = (n - 1) / 2; for (let i = 0; i < N; i++) { let v = 0; const c = i * D - m; for (let j = max(0, -c), z = min(n, x.length - c); j < z; j++) v += h[j] * x[c + j]; y[i] = v; } return { y, fs };
}
function fft(re, im) { const n = re.length; for (let i = 1, j = 0; i < n; i++) { let b = n >> 1; for (; j & b; b >>= 1) j ^= b; j ^= b; if (i < j) { [re[i], re[j]] = [re[j], re[i]]; [im[i], im[j]] = [im[j], im[i]]; } } for (let l = 2; l <= n; l <<= 1) { const a = -2 * PI / l; for (let k = 0; k < l / 2; k++) { const c = cos(a * k), s = sin(a * k); for (let i = k; i < n; i += l) { const j = i + l / 2, r = re[j] * c - im[j] * s, q = re[j] * s + im[j] * c; re[j] = re[i] - r; im[j] = im[i] - q; re[i] += r; im[i] += q; } } } }
const LIM = [200, 300, 400, 510, 630, 770, 920, 1100, 1300, 1550, 1850, 2200, 2600, 3100, 3650, 4250], PESO = [.7, 1, 1, 1, 1, 1, 1, 1, 1, 1, .9, .8, .6, .35, .2], NB = PESO.length;
// fasce: [fotogramma][fascia] in decibel sopra il fondo, da 0 in su
export function fasce(x, sr, p = P, quiete = null) {
  const { y, fs } = riduci(x, sr), H = fs * PASSO, W = round(fs * .02), n = p.fin, T = max(0, floor((y.length - W) / H)), E = []; const win = Array.from({ length: W }, (_, i) => .5 - .5 * cos(2 * PI * (i + .5) / W)); let a = 0; const pre = new Float32Array(y.length); for (let i = 0; i < y.length; i++) { pre[i] = y[i] - .6 * a; a = y[i]; }
  for (let t = 0; t < T; t++) { const re = new Float64Array(n), im = new Float64Array(n), o = round(t * H); for (let i = 0; i < W; i++) re[i] = pre[o + i] * win[i]; fft(re, im); const e = new Float32Array(NB); for (let b = 0; b < NB; b++) { const u = max(1, round(LIM[b] / fs * n)), v = max(u + 1, round(LIM[b + 1] / fs * n)); let s = 0; for (let k = u; k < v; k++) s += re[k] * re[k] + im[k] * im[k]; e[b] = s / (v - u); } E.push(e); }
  if (!T) return { L: [], v: [], t0: W / 2 / fs };
  // fondo di ogni fascia: se si sa quando si sta zitti (il conto prima di cominciare) si misura lì; altrimenti è il pezzo più quieto. E niente sotto un seicentesimo della cima di quella fascia
  const fondo = new Float32Array(NB), ta = (S, q) => S[min(S.length - 1, floor(S.length * q))] || 0; let cima = 0, zitto = 0, voce = 0; { const S = E.map(e => e.reduce((q, w) => q + w, 0) / NB).sort((q, w) => q - w); cima = ta(S, .96); }
  const Z = quiete ? E.filter((_, t) => { const q = (t * H + W / 2) / fs; return q > quiete[0] && q < quiete[1]; }) : [], sa = Z.length > 40; for (let b = 0; b < NB; b++) { const S = E.map(e => e[b]).sort((q, w) => q - w), alto = ta(S, .96), basso = sa ? max(ta(Z.map(e => e[b]).sort((q, w) => q - w), .6) * 3, ta(S, .02) * 2) : ta(S, .07) * 4; fondo[b] = max(min(basso, alto * (sa ? .7 : .25)), alto * .0016, cima * 1e-5, 1e-9); if (b && b < 12) { zitto += basso; voce += alto; } }
  const G = E.map(e => { const l = new Float32Array(NB); for (let b = 0; b < NB; b++) l[b] = 10 * log10(1 + e[b] / fondo[b]); return l; });
  const L = G.map((_, t) => { const l = new Float32Array(NB), q = G[max(0, t - 1)], w = G[t], z = G[min(T - 1, t + 1)]; for (let b = 0; b < NB; b++) l[b] = (q[b] + 2 * w[b] + z[b]) / 4; return l; });
  // forza delle vocali: le fasce fra 300 e 2600
  const v = L.map(l => { let s = 0; for (let b = 1; b < 12; b++) s += l[b]; return s / 11; }); // quanto è aperta la bocca: ampiezza vera, non in decibel, delle stesse fasce
  const ap = E.map(e => { let s = 0; for (let b = 1; b < 12; b++) s += sqrt(max(0, e[b] - fondo[b] * .5)); return s; }), am = ap.map((_, t) => (ap[max(0, t - 1)] + 2 * ap[t] + ap[min(T - 1, t + 1)]) / 4); return { L, v, ap: am, t0: W / 2 / fs, cima, fondo, c: voce / max(1e-12, zitto) };
}
// curva della novità: quanto crescono le fasce, più quanto cambiano forma
export function curva(F, p = P) {
  const { L, v } = F, T = L.length, N = new Float32Array(T); if (!T) return N; const top = [...v].sort((a, b) => a - b)[floor(T * .95)] || 1, u = max(p.cu || 4.5, top);
  for (let t = 0; t < T; t++) { const a = L[max(0, t - p.a)], b = L[min(T - 1, t + p.a)], a2 = L[max(0, t - p.a - 2)], b2 = L[min(T - 1, t + p.a + 2)]; let s = 0, f = 0, m = 0, w = 0; for (let k = 0; k < NB; k++) { const d = (b[k] + b2[k] - a[k] - a2[k]) / 2; s += PESO[k] * max(0, d); m += PESO[k] * d; w += PESO[k]; } s /= w; m /= w; for (let k = 0; k < NB; k++) f += PESO[k] * abs((b[k] + b2[k] - a[k] - a2[k]) / 2 - m); f /= w;
    N[t] = (max(0, m) * (1 - p.su) + s * p.su + p.forma * p.su * max(0, f) * (m > -2 ? 1 : max(0, 1 + (m + 2) / 4))) / u; }
  return N;
}
// quiete: [da, a] in secondi, dove si sa che nessuno parla
export function attacchi(x, sr, p = P, quiete = null) {
  const F = fasce(x, sr, p, quiete), { v, ap, t0 } = F, T = v.length; if (!T) return []; const N = curva(F, p), top = [...v].sort((a, b) => a - b)[floor(T * .95)]; if (top < 3.4 || F.c < 1.6) return []; const aTop = [...ap].sort((a, b) => a - b)[floor(T * .95)]; const D = round(p.vicini / PASSO), C = [];
  for (let t = 1; t < T - 1; t++) { if (N[t] < p.soglia || N[t] < N[t - 1] || N[t] < N[t + 1]) continue; let piu = 1; for (let k = max(0, t - 3); k <= min(T - 1, t + 3); k++) if (N[k] > N[t]) piu = 0; if (!piu) continue;
    // dopo l'attacco la vocale deve esserci davvero e durare: un soffio, uno schiocco o un colpo no
    let q = 0, n = 0; for (let k = t + 3; k <= min(T - 1, t + 13); k++) { q += v[k]; n++; } q /= max(1, n); if (q < top * p.dopo + min(2, top * .25)) continue; C.push({ t, f: N[t], q }); }
  // due picchi troppo vicini sono la stessa sillaba (la consonante e la sua vocale): resta quello più forte
  C.sort((a, b) => b.f - a.f); const O = []; for (const c of C) if (O.every(o => abs(o.t - c.t) >= D)) O.push(c); O.sort((a, b) => a.t - b.t);
  // l'istante: non dove comincia la consonante, ma dove la bocca è aperta a metà verso la vocale (è lì che l'orecchio sente il colpo)
  const R = O.map((o, i) => { const da = max(0, o.t - 9, i ? O[i - 1].t + 3 : 0); let hi = 0, lo = 1e9, c = o.t, fi = o.t, kl = o.t; for (let k = o.t; k <= min(T - 1, o.t + p.oltre); k++) { if (ap[k] < hi * p.cala) break; hi = max(hi, ap[k]); fi = k; } for (let k = da; k <= o.t; k++) if (ap[k] <= lo) { lo = ap[k]; kl = k; } if (hi - lo > hi * p.apre) { const so = lo + (hi - lo) * p.meta; for (let k = kl; k <= fi; k++) if (ap[k] >= so) { c = k - (k > kl && ap[k] > ap[k - 1] ? (ap[k] - so) / (ap[k] - ap[k - 1]) : 0); break; } } return { t: t0 + c * PASSO, f: o.f, q: o.q / top, hi: hi / aTop }; });
  // la consonante e la sua vocale portano allo stesso istante: un attacco solo. E la bocca deve essersi aperta davvero: una esse no
  const Z = []; for (const r of R.sort((a, b) => a.t - b.t)) { if (r.hi < p.bocca) continue; const u = Z.at(-1); if (u && r.t - u.t < p.uniti) { if (r.f > u.f) u.f = r.f; continue; } Z.push(r); } return Z;
}
