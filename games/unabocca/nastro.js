// Il registratore a strati: ritardo del telefono, giro circolare, colpi a tempo, tono, effetti, pezzo intero, file. Solo numeri: si prova con node.
import { senti } from '../rifallo/giudizio.js'; import { c } from '../beatbox/misure.js';
const { max, min, abs, round, floor, sin, PI, tanh, sqrt } = Math, med = L => { const S = [...L].sort((a, b) => a - b), n = S.length >> 1; return S.length ? S.length % 2 ? S[n] : (S[n - 1] + S[n]) / 2 : 0; };
// il battito del metronomo
export function click(sr, forte) { const n = round(sr * .028), y = new Float32Array(n), f = forte ? 2100 : 1500; for (let i = 0; i < n; i++) y[i] = sin(2 * PI * f * i / sr) * (1 - i / n) ** 3 * min(1, i / 20) * (forte ? .9 : .6); return y; }
// Quanto tempo passa fra quando il telefono suona e quando si risente: i battiti d'attacco, sommati uno sull'altro, si cercano nella registrazione. T: quando sono partiti, in secondi da x[0].
// Rende { l: secondi, sicuro } (sicuro: di quanto il punto migliore supera il resto)
export function ritardo(x, sr, T) {
  const N = floor(sr * .42), s = new Float32Array(N); let n = 0; for (const t of T) { const i0 = round(t * sr); if (i0 < 0 || i0 + N > x.length) continue; n++; for (let i = 0; i < N; i++) s[i] += x[i0 + i]; } if (!n) return { l: 0, sicuro: 0 };
  const p = 2, M = floor(sr * .028), C = (f, F) => { const o = new Float32Array(floor((N - M) / 16)); for (let k = 0; k < o.length; k++) { let a = 0, b = 0; for (let i = 0; i < M; i += p) { const v = s[k * 16 + i] * F[i], u = 2 * PI * f * i / sr; a += v * sin(u); b += v * Math.cos(u); } o[k] = sqrt(a * a + b * b); } return o; }, F = Float32Array.from({ length: M }, (_, i) => (1 - i / M) ** 3), A = C(1500, F); let m = 0, j = 0; A.forEach((v, i) => { if (v > m) { m = v; j = i; } }); const base = med(Array.from(A)) || 1e-9; return { l: j * 16 / sr, sicuro: m / base };
}
// dalla registrazione al giro: x comincia da secondi prima dell'inizio del giro (già corretto del ritardo). Rende { x, da, hits }
export function taglia(x, sr, da, dur, { fondo = .002, note } = {}) {
  const O = senti(x, sr, { fondo, note }).filter(h => h.a - da > -.09 && h.a - da < dur - .05); return O.map(h => ({ t: h.a - da, a: h.a, b: h.b, d: h.d }));
}
// lo scarto comune dalla griglia (chi suona sempre un po' dopo, o un ritardo rimasto): in secondi. g: passo della griglia
export function scarto(H, g) { if (!H.length) return 0; const S = H.map(h => h.t - round(h.t / g) * g); return med(S); }
// quando il ritardo non si è potuto misurare: di quanto va spostato tutto perché i colpi cadano dove la parte li vuole (al massimo due decimi)
export function allinea(G, H, dur, tol = .05) { let best = { n: 0, k: 0 }; for (let k = -.2; k <= .2001; k += .01) { let n = 0; for (const t of G) if (H.some(h => { const e = ((h.t + k - t) % dur + dur * 1.5) % dur - dur / 2; return abs(e) < tol; })) n++; n -= abs(k) * .5; if (n > best.n) best = { n, k }; } return best.n >= G.length * .7 && G.length > 1 ? { k: best.k, bene: 1 } : { k: 0, bene: 0 }; }
const ricampiona = (y, k) => { const n = floor(y.length / k), o = new Float32Array(n); for (let i = 0; i < n; i++) { const q = i * k, j = floor(q); o[i] = y[j] + ((y[j + 1] || 0) - y[j]) * (q - j); } return o; };
export const EFFETTI = { niente: 'Pulito', eco: 'Eco', stanza: 'Stanza', radio: 'Radio', sporco: 'Sporco' };
// Un giro pronto da ripetere: ogni colpo al suo posto, girando in tondo oltre la fine. p: { tempo 0-1, tono semitoni, fx, sposta secondi }
export function giro(x, sr, H, dur, g, p = {}) {
  const N = round(dur * sr), y = new Float32Array(N); for (const h of H) { const a = max(0, round((h.a - .008) * sr)), b = min(x.length, round((h.b + .03) * sr)); if (b <= a) continue; let s = x.slice(a, b); if (p.tono) s = ricampiona(s, 2 ** (p.tono / 12)); const n = s.length, fi = min(n >> 1, round(sr * .004)), fo = min(n >> 1, round(sr * .025)); for (let i = 0; i < fi; i++) s[i] *= i / fi; for (let i = 0; i < fo; i++) s[n - 1 - i] *= i / fo; const t0 = h.t + (p.sposta || 0), q = round(t0 / g) * g, t = t0 + (q - t0) * (p.tempo || 0), i0 = round((t - .008) * sr); for (let i = 0; i < n; i++) y[(((i0 + i) % N) + N) % N] += s[i]; }
  return effetto(y, sr, g, p.fx);
}
export function effetto(y, sr, g, fx) {
  const N = y.length; let o = y; if (!N || !fx || fx === 'niente') return liv(o); if (fx === 'eco') { const d = round(g * 3 * sr); o = Float32Array.from(y, (v, i) => v + .42 * y[(i - d % N + N) % N] + .2 * y[(i - 2 * d % N + 2 * N) % N] + .09 * y[(i - 3 * d % N + 2 * N) % N]); }
  if (fx === 'stanza') { o = Float32Array.from(y); let r = 7; for (let k = 0; k < 26; k++) { r = (r * 16807) % 2147483647; const u = r / 2147483647, d = round((.011 + (k / 26) ** 1.4 * .5 + u * .014) * sr) % N, v = .2 * (1 - k / 26) ** 1.6 * (k % 2 ? -1 : 1); for (let i = 0; i < N; i++) o[i] += y[i >= d ? i - d : i - d + N] * v; } }
  if (fx === 'radio') { o = new Float32Array(N); let a = 0, b = 0, h = 0, hp = 0; const kl = 1 - Math.exp(-2 * PI * 2600 / sr), kh = 1 - Math.exp(-2 * PI * 500 / sr); for (let g2 = 0; g2 < 2; g2++) for (let i = 0; i < N; i++) { a += (y[i] - a) * kl; b += (a - b) * kl; h += (b - h) * kh; hp = b - h; o[i] = tanh(hp * 5) * .5; } }
  if (fx === 'sporco') { let m = 0; for (const v of y) m = max(m, abs(v)); o = Float32Array.from(y, v => tanh(v / (m || 1) * 7) * .5); } return liv(o);
}
// il volume si pareggia guardando la parte più forte, non un solo picco
function liv(y) { let m = 0, s = 0, n = 0; for (const v of y) m = max(m, abs(v)); if (!m) return y; for (const v of y) if (abs(v) > m * .12) { s += v * v; n++; } const k = min(.92 / m, .26 / sqrt(s / max(1, n))); return Float32Array.from(y, v => v * k); }
// il pezzo intero. S: [{ y, vol, passi: [1,0,…] }], n: quanti giri
export function pezzo(S, n, sr) { const N = max(...S.map(s => s.y.length)), o = new Float32Array(N * n + round(sr * .02)); for (const s of S) for (let q = 0; q < n; q++) { if (!s.passi[q]) continue; const su = !s.passi[q - 1], giu = !s.passi[q + 1], f = round(sr * .012); for (let i = 0; i < N; i++) o[q * N + i] += s.y[i] * s.vol * (su && i < f ? i / f : giu && N - i < f ? (N - i) / f : 1); } let m = 0; for (const v of o) m = max(m, abs(v)); if (m > .97) for (let i = 0; i < o.length; i++) o[i] = o[i] / m * .97; return o; }
export function wav(x, sr) { const B = new DataView(new ArrayBuffer(44 + x.length * 2)), S = (i, t) => [...t].forEach((q, k) => B.setUint8(i + k, q.charCodeAt(0))); S(0, 'RIFF'); B.setUint32(4, 36 + x.length * 2, true); S(8, 'WAVEfmt '); B.setUint32(16, 16, true); B.setUint16(20, 1, true); B.setUint16(22, 1, true); B.setUint32(24, sr, true); B.setUint32(28, sr * 2, true); B.setUint16(32, 2, true); B.setUint16(34, 16, true); S(36, 'data'); B.setUint32(40, x.length * 2, true); for (let i = 0; i < x.length; i++) B.setInt16(44 + i * 2, max(-1, min(1, x[i])) * 32767, true); return new Blob([B], { type: 'audio/wav' }); }
// ---------- le parti dei brani: che cosa si guarda di ogni colpo
export const GENERE = { scuro: ['scuro', d => (d.testa || d.chiaro) < 1100], chiaro: ['chiaro', d => (d.testa || d.chiaro) > 2300], secco: ['secco', d => d.durata < 330 && (d.testa || d.chiaro) > 700], corto: ['corto', d => d.durata < 330], nota: ['con una nota', d => c(d, 'nota')], grave: ['con una nota grave', d => c(d, 'nota') && d.nota < 58] };
// G: tempi attesi in secondi; H: colpi fatti. La regola è quella detta nella parte: tutti i colpi al loro posto e del genere giusto.
export function verifica(G, H, dur, genere, { tol = .11 } = {}) {
  const usati = new Set(), E = G.map(t => { let best = null; H.forEach((h, j) => { if (usati.has(j)) return; let e = h.t - t; if (e > dur / 2) e -= dur; if (e < -dur / 2) e += dur; if (abs(e) < tol && (!best || abs(e) < abs(best.e))) best = { j, e }; }); if (best) usati.add(best.j); return best; }), P = E.filter(Boolean), piu = H.length - P.length, e = med(P.map(q => q.e)), giro_ = P.length ? P.reduce((a, q) => a + abs(q.e - e), 0) / P.length : 0, gen = P.length ? P.filter(q => GENERE[genere][1](H[q.j].d)).length / P.length : 0;
  const presi = P.length / G.length, ok = presi >= .75 && piu <= max(1, G.length * .25) && gen >= .6, s = []; if (!H.length) return { ok: false, presi: 0, di: G.length, s: ['Non ho sentito niente.'] };
  if (presi < 1) s.push(`${G.length - P.length === 1 ? 'Manca un colpo' : `Mancano ${G.length - P.length} colpi`} su ${G.length}.`); if (piu > 0) s.push(piu === 1 ? 'C’è un colpo in più.' : `Ci sono ${piu} colpi in più.`); if (gen < .6) s.push(`Qui serve un suono ${GENERE[genere][0]}.`); s.push(`Scarto medio dal tempo: ${round(giro_ * 1000)} ms.`); return { ok, presi: P.length, di: G.length, e, giro: giro_, gen, piu, s };
}
