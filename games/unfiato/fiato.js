// Ritmi con l'aria dentro. Un giro è di 16 sedicesimi (o 32). Colpi: { t, k, in: 1 se si fa prendendo aria }. Solo numeri: si prova con node.
const { max, min, abs, round, floor } = Math;
export const NOMI = { cassa: 'P', secco: 'Pf', piatto: 'Ts', kappa: 'K', aperto: 'Tss' };
// quanta aria se ne va o torna con ogni colpo: serve al disegno, non è una misura
export const ARIA = { cassa: -.05, secco: -.12, piatto: -.045, aperto: -.16 };
// L 1-40, r: caso(). Prima si respira a ogni rullante, poi uno sì e uno no, poi una volta ogni due battute
export function ritmo(L, r) {
  const b2 = L > 16, n16 = b2 ? 32 : 16, bpm = round(min(122, 66 + L * 1.3 + r() * 6)), G = [], ogni = L < 7 ? 1 : L < 17 ? 2 : 4, dens = min(.62, .02 + L * .017); let ri = 0;
  for (let t = 0; t < n16; t++) { const u = t % 16; if (u % 8 === 4) { ri++; const dentro = ri % ogni === 0; G.push({ t, k: dentro ? 'kappa' : 'secco', in: dentro ? 1 : 0 }); continue; } if (u === 0 || u === 8) { G.push({ t, k: u && r() < .3 && L > 4 ? 'piatto' : 'cassa' }); continue; } if (t % 2 === 0) { if (L > 2 && r() < .35 + L * .03) G.push({ t, k: r() < .24 ? 'cassa' : L > 12 && r() < .12 ? 'aperto' : 'piatto' }); } else if (L > 9 && r() < dens * .7) G.push({ t, k: r() < .3 ? 'cassa' : 'piatto' }); }
  // dopo aver preso aria ci vuole un momento: niente colpo subito dopo il «K», finché non si è più in alto
  const H = G.filter(q => !(L < 22 && G.some(k => k.in && q.t === k.t + 1))); return { bpm, n16, G: H, passo: 60 / bpm / 4, meta: min(24, (L < 4 ? 4 : L < 10 ? 6 : 8) + floor(L / 3)) * (b2 ? .5 : 1) | 0 || 4 };
}
export const secondi = f => f.meta * f.n16 * f.passo;
// l'aria che resta, giro dopo giro (0-1), se si respira solo dove è segnato
export function scorta(f, giri) { const fuori = f.G.reduce((a, q) => a + (q.in ? 0 : -ARIA[q.k]), 0), dentro = f.G.filter(q => q.in).length || 1, k = min(1, .8 * dentro / fuori); let a = 1; const O = []; for (let g = 0; g < giri; g++) for (const q of f.G) { a = min(1, max(0, a + (q.in ? fuori * k / dentro : ARIA[q.k] * k))); O.push({ t: (g * f.n16 + q.t) * f.passo, a }); } return O; }
// Colpi in diretta, un pezzetto alla volta (circa 16 ms): un attacco è un salto di forza, nel tutto o nella parte acuta
export class Attacchi {
  constructor() { this.E = []; this.ult = -9; this.fo = .004; this.fa = .002; this.n = 0; }
  metti({ t, e, a = 0 }) { this.n++; const L = this.E, p = L.slice(-4), me = p.length ? min(...p.map(q => q.e)) : e, ma = p.length ? min(...p.map(q => q.a)) : a; L.push({ e, a }); if (L.length > 8) L.shift(); if (this.n < 14) { this.fo = this.fo * .7 + e * .3; this.fa = this.fa * .7 + a * .3; return null; } this.fo = e < this.fo ? this.fo * .9 + e * .1 : min(.05, this.fo * 1.002); this.fa = a < this.fa ? this.fa * .9 + a * .1 : min(.05, this.fa * 1.002); const su = max(this.fo * 4, .007), sa = max(this.fa * 4, .003); if (t - this.ult < .085) return null; if (e > su && e > me * 1.9 || a > sa && a > ma * 2.6) { this.ult = t; return t; } return null; }
}
// Segue una persona che va avanti: si aggancia al suo tempo e conta le battute piene. da: quando comincia il primo giro
export class Seguace {
  constructor(f, da) { this.f = f; this.da = da; this.C = []; this.i = 0; this.giri = []; this.off = null; this.buchi = 0; this.ultimo = da; this.presi = 0; this.dt = []; this.att = f.G.map(q => q.t * f.passo); const A = this.att; this.D = f.n16 * f.passo; this.passoMedio = this.D / A.length; this.salto = max(...A.map((t, i) => (A[i + 1] ?? A[0] + this.D) - t)); }
  atteso(i) { const n = this.att.length; return this.da + floor(i / n) * this.D + this.att[i % n]; }
  colpo(t) { this.C.push({ t, u: 0 }); this.ultimo = max(this.ultimo, t); if (this.off == null) this.off = max(-.3, min(.45, t - this.atteso(0))); }
  // fino al tempo t: decide i colpi ormai passati. Rende gli avvenimenti: { giro, piena, presi, di } o { buco: 1 }
  avanza(t) {
    const O = [], n = this.att.length, tol = min(.1, this.f.passo * .62); while (t > this.atteso(this.i) + (this.off || 0) + tol + .05) { const v = this.atteso(this.i) + (this.off || 0); let b = null; for (const c of this.C) if (!c.u && abs(c.t - v) < tol && (!b || abs(c.t - v) < abs(b.t - v))) b = c; if (b) { b.u = 1; this.presi++; this.dt.push(b.t - v); if (this.off != null) { this.off += (b.t - v) * .32; this.vel = max(-.06, min(.06, (this.vel || 0) + (b.t - v) * .12 / this.passoMedio)); } } this.R = (this.R || 0) + (b ? 1 : 0); this.i++; if (this.off != null) this.off += (this.vel || 0) * (this.atteso(this.i) - this.atteso(this.i - 1)); if (this.i % n === 0) { const g = { giro: this.i / n, presi: this.R, di: n, piena: this.R >= n * .75 }; this.giri.push(g); O.push(g); this.R = 0; } this.C = this.C.filter(c => c.t > v - .5); }
    if (t - this.ultimo > this.salto + .42) { this.ultimo = t + .5; this.buchi++; O.push({ buco: 1 }); } return O;
  }
  get piene() { return this.giri.filter(g => g.piena).length; }
}
// Un soffio tenuto: da quando parte a quando cade. V: pezzetti { t, e }. Rende { durata, fermo } (fermo: 0-1, quanto resta uguale)
export function soffio(V, su) { let i = V.findIndex(v => v.e > su); if (i < 0) return null; let z = 0, j = i; for (let k = i; k < V.length; k++) { if (V[k].e > su * .5) { j = k; z = 0; } else if (++z > 8) break; } const L = V.slice(i + 12, j - 5).map(v => Math.log2(max(1e-5, v.e))), n = L.length; if (n < 10) return { durata: V[j].t - V[i].t, fermo: 0, da: V[i].t }; const S = L.map((_, k) => { const q = L.slice(max(0, k - 6), k + 7); return q.reduce((a, b) => a + b, 0) / q.length; }), m = S.reduce((a, b) => a + b, 0) / n, d = Math.sqrt(S.reduce((a, b) => a + (b - m) ** 2, 0) / n); return { durata: V[j].t - V[i].t, fermo: max(0, min(1, 1 - (d - .08) / .9)), da: V[i].t }; }
