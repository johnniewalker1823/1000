// Suoni calcolati al momento, senza campioni: corda pizzicata, pianoforte, basso, voce che canta «a», tamburi. File puro: serve al gioco, al brano d'esempio e alle prove con node.
const { sin, cos, PI, max, min, floor, exp, tanh, round, abs } = Math;
export const hz = m => 440 * 2 ** ((m - 69) / 12);
export function caso(seme = 1) { let z = seme * 48271 % 2147483647 || 7; return () => (z = z * 48271 % 2147483647) / 2147483647; }
// corda pizzicata: un colpo di rumore gira in un anello lungo un periodo e perde brillantezza a ogni giro
export function corda(m, sr, dur = 2.8, { luce = .55, pos = .16, seme = 3, cassa = .5 } = {}) {
  const f = hz(m), n = floor(dur * sr), o = new Float32Array(n), r = caso(seme + m), t60 = max(1.1, 4.6 - (m - 40) * .055), s = .5 - .42 * luce, P = sr / f - s, N = max(2, floor(P - .15)), d = P - N, c = (1 - d) / (1 + d), g = 10 ** (-3 / (f * t60));
  const ecc = new Float32Array(N); let lp = 0, me = 0; const br = .28 + .5 * luce; for (let i = 0; i < N; i++) { lp += (r() * 2 - 1 - lp) * br; ecc[i] = lp; } const q = max(1, round(N * pos)), e2 = ecc.map((v, i) => v - .92 * ecc[(i - q + N) % N]); for (const v of e2) me += v; me /= N; let pk = 1e-6; for (let i = 0; i < N; i++) { e2[i] -= me; pk = max(pk, abs(e2[i])); }
  const L = new Float32Array(N); let p = 0, x1 = 0, ax = 0, ay = 0; for (let i = 0; i < N; i++) L[i] = e2[i] / pk;
  for (let i = 0; i < n; i++) { const x = L[p]; o[i] = x; const y = g * ((1 - s) * x + s * x1); x1 = x; const a = c * y + ax - c * ay; ax = y; ay = a; L[p] = a; if (++p === N) p = 0; }
  // la cassa: due risonanze larghe del legno e il colpetto del dito
  if (cassa) for (const [fr, bw, k] of [[104, 26, 1.3], [208, 40, .8], [430, 90, .35]]) { const R = exp(-PI * bw / sr), a1 = 2 * R * cos(2 * PI * fr / sr), a2 = -R * R, b = (1 - R) * k * cassa; let y1 = 0, y2 = 0; for (let i = 0; i < n; i++) { const y = b * o[i] + a1 * y1 + a2 * y2; y2 = y1; y1 = y; o[i] += y * .9; } }
  return veste(o, sr, .002, .12, .9);
}
function veste(o, sr, a, z, vol) { const n = o.length, A = floor(a * sr), Z = floor(z * sr); let pk = 1e-6; for (const v of o) pk = max(pk, abs(v)); for (let i = 0; i < n; i++) o[i] *= vol / pk * (i < A ? i / A : 1) * (i > n - Z ? (n - i) / Z : 1); return o; }
// pianoforte: parziali appena stonati fra loro, ognuno con la sua durata, e il tocco del martello
export function tasto(m, sr, dur = 3) {
  const f = hz(m), n = floor(dur * sr), o = new Float32Array(n), r = caso(m), B = .00025 * 2 ** ((m - 60) / 14), T = max(.5, 3.4 - (m - 45) * .05);
  for (let k = 1; k <= 14; k++) { const fk = f * k * Math.sqrt(1 + B * k * k); if (fk > min(9000, sr * .45)) break; const a = (k === 1 ? 1 : .85 / k ** (1.05 + max(0, m - 60) * .012)) * (abs(sin(PI * k / 8.3)) + .12), tk = T / (1 + .22 * (k - 1)); for (const [det, w] of k < 5 ? [[.9997, .55], [1.0004, .45]] : [[1, 1]]) { const w0 = 2 * PI * fk * det / sr, c2 = 2 * cos(w0); let y1 = 0, y2 = -sin(w0), e = a * w, ee = a * w * .35; const d1 = exp(-6.9 / (tk * .55 * sr)), d2 = exp(-6.9 / (tk * 1.7 * sr)); for (let i = 0; i < n; i++) { const y = c2 * y1 - y2; y2 = y1; y1 = y; o[i] += y2 * (e * .65 + ee); e *= d1; ee *= d2; } } }
  let lp = 0; for (let i = 0; i < .02 * sr; i++) { lp += (r() * 2 - 1 - lp) * .12; o[i] += lp * .9 * (1 - i / (.02 * sr)); }
  return veste(o, sr, .0025, .2, .9);
}
export function basso(m, sr, dur = 1.6) { const f = hz(m), n = floor(dur * sr), o = new Float32Array(n); for (let k = 1; k < 9; k++) { const w = 2 * PI * f * k / sr, c2 = 2 * cos(w); let y1 = 0, y2 = -sin(w), e = [0, 1, .75, .42, .26, .15, .1, .06, .04][k]; const d = exp(-6.9 * (1 + k * .5) / (2.2 * sr)); for (let i = 0; i < n; i++) { const y = c2 * y1 - y2; y2 = y1; y1 = y; o[i] += y2 * e; e *= d; } } return veste(o, sr, .004, .05, .9); }
// una voce che canta note legate: [{t, d, m}] in secondi. Vibrato, scivolate fra una nota e l'altra, fiato.
export function voce(N, tot, sr, { vib = .35, seme = 5, vocale = 0 } = {}) {
  const n = floor(tot * sr), o = new Float32Array(n), r = caso(seme), F = [[[750, 90, 1], [1180, 110, .55], [2650, 160, .22], [3500, 200, .12]], [[430, 70, 1], [820, 90, .4], [2600, 160, .15], [3400, 200, .08]], [[500, 80, 1], [1800, 120, .4], [2550, 160, .25], [3500, 200, .1]]]; let ph = 0, pv = r() * 6, cur = N[0]?.m || 60, amp = 0, j = 0, fi = 0;
  const camp = (f, V) => { let s = .06; for (const [c, b, a] of V) s += a / (1 + ((f - c) / b) ** 2 / 2.5); return s; }; let W = [], cf = 0, voc = vocale;
  for (let i = 0; i < n; i++) { const t = i / sr; while (j < N.length && t >= N[j].t + N[j].d) { j++; voc = (vocale + j) % 3; cf = 0; } const q = N[j], on = q && t >= q.t; if (on) { const h = min(1, (t - q.t) / .07), tgt = q.m - (1 - h) * (N[j - 1] && q.t - N[j - 1].t - N[j - 1].d < .03 ? 0 : .5); cur += (tgt - cur) * (1 - exp(-1 / (.018 * sr))); } amp += ((on ? 1 : 0) - amp) * (1 - exp(-1 / ((on ? .025 : .035) * sr))); if (amp < .001 && !on) continue;
    pv += 2 * PI * 5.4 / sr; const et = on ? t - q.t : 1, v = vib * min(1, max(0, et - .18) / .25) * sin(pv), f = hz(cur + v); ph += f / sr; if (cf <= 0) { W = []; for (let k = 1; k * f < min(5200, sr * .45); k++) W.push(camp(k * f, F[voc]) / k ** .55); cf = 400; } cf--; let s = 0; const x = 2 * PI * (ph - floor(ph)); for (let k = 0; k < W.length; k++) s += W[k] * sin(x * (k + 1)); fi += (r() * 2 - 1 - fi) * .5; o[i] = (s * .3 + fi * .02) * amp; if (ph > 1e4) ph -= 1e4; }
  return o;
}
export function colpo(k, sr) { const r = caso(9), D = { cassa: .3, rullo: .2, piatto: .06 }[k], n = floor(D * sr), o = new Float32Array(n); let ph = 0, l = 0, p = 0; for (let i = 0; i < n; i++) { const t = i / sr, w = r() * 2 - 1; if (k === 'cassa') { ph += (46 + 110 * exp(-t * 38)) / sr; o[i] = sin(2 * PI * ph) * exp(-t * 14) + w * .12 * exp(-t * 300); } else if (k === 'rullo') { ph += 195 / sr; l += (w - l) * .7; o[i] = (l * .8 * exp(-t * 24) + .4 * sin(2 * PI * ph) * exp(-t * 30)); } else { const h = w - p; p = w; o[i] = h * .5 * exp(-t * 85); } } return o; }
export function somma(o, x, t, sr, v = 1) { const a = round(t * sr), n = min(x.length, o.length - a); for (let i = max(0, -a); i < n; i++) o[a + i] += x[i] * v; }
