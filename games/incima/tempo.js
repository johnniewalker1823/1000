// La griglia: a quale secondo cade ogni battito, e viceversa. Il battito 0 è sempre l'inizio di una battuta. File puro.
const { max, min, floor, round, abs } = Math;
// bt: istanti dei battiti trovati; giu: quale di loro è un «uno»; si allunga avanti e indietro fino a coprire tutto il brano
export function stendi(bt, giu, bar, dur) { const B = [...bt], n = B.length, w = min(8, n - 1), d0 = (B[w] - B[0]) / w, d1 = (B[n - 1] - B[n - 1 - w]) / w; while (B.at(-1) < dur) B.push(B.at(-1) + d1); let g = giu; while (B[0] > 0) { B.unshift(B[0] - d0); g++; } const k = ((g % bar) + bar) % bar; if (k) for (let i = 0; i < bar - k; i++) B.unshift(B[0] - d0); if (B[bar] <= .05) B.splice(0, bar); while ((B.length - 1) % bar) B.push(B.at(-1) + d1); return B; }
export const regolare = (bpm, t0, dur) => { const s = 60 / bpm, B = []; for (let t = t0 - floor(t0 / s) * s; t < dur + s; t += s) B.push(t); return B; };
export class Griglia {
  constructor(B) { this.B = B; this.n = B.length - 1; }
  t(b) { const B = this.B, i = max(0, min(this.n - 1, floor(b))); return B[i] + (b - i) * (B[i + 1] - B[i]); }
  b(t) { const B = this.B; let a = 0, z = this.n; if (t <= B[0]) return (t - B[0]) / (B[1] - B[0]); while (z - a > 1) { const m = a + z >> 1; B[m] <= t ? a = m : z = m; } return a + (t - B[a]) / (B[a + 1] - B[a]); }
  get bpm() { return 60 * this.n / (this.B[this.n] - this.B[0]); }
}
// dal lavoro dell'analisi alla griglia. T: { m: 1 | 2 | .5 (contare al doppio o a metà), bar, giu, s: spostamento in secondi, mano: { bpm, t0 } }
export function griglia(D, T, dur) {
  let B = T.mano ? regolare(T.mano.bpm, T.mano.t0, dur) : D.bt?.length > 4 ? [...D.bt] : regolare(100, 0, dur); if (T.m === 2) B = B.flatMap((t, i) => i + 1 < B.length ? [t, (t + B[i + 1]) / 2] : [t]); if (T.m === .5) B = B.filter((_, i) => (i + (T.pari || 0)) % 2 === 0); if (T.s) B = B.map(t => t + T.s); return new Griglia(stendi(B, T.giu || 0, T.bar || 4, dur));
}
// battito dato col dito: dagli istanti dei tocchi (secondi del brano) a tempo e primo colpo
export function daTocchi(L) { if (L.length < 4) return null; const d = L.slice(1).map((t, i) => t - L[i]).sort((a, b) => a - b), md = d[d.length >> 1]; let k = 0; const I = [0]; for (let i = 1; i < L.length; i++) { k += max(1, round((L[i] - L[i - 1]) / md)); I.push(k); } const n = L.length, mx = I.reduce((a, b) => a + b, 0) / n, mt = L.reduce((a, b) => a + b, 0) / n; let c = 0, v = 0; for (let i = 0; i < n; i++) { c += (I[i] - mx) * (L[i] - mt); v += (I[i] - mx) ** 2; } const s = c / v; const t0 = mt - mx * s, er = L.reduce((a, t, i) => a + abs(t - t0 - I[i] * s), 0) / n; return { bpm: 60 / s, t0, er }; }
