// Dentro o fuori: il mercato, senza disegno. Il prezzo è la somma di cause, ognuna con il suo segno visibile e il suo ritardo: niente si muove davvero senza un motivo.
// Tutta la giornata è scritta prima di cominciare (copione). Chi gioca e i rivali comprano e vendono con le stesse regole; le loro somme sono troppo piccole per spostare il prezzo.
import { rng, clamp } from '../../js/util.js';
export const DT = 1 / 30, DUR = 120, PRE = 4, BARRA = .5; // secondi: passo, giornata, attesa prima dell'apertura, larghezza di una colonna dei volumi
const N = Math.round((DUR + PRE) / DT) + 90, idx = t => clamp(Math.round((t + PRE) / DT), 0, N - 1), { exp, min, max, abs, floor, round } = Math;
// quanto un livello cambia: rit = secondi fra il segno e l'effetto, comm = commissione a ogni operazione, k = parte del guadagno di chi legge bene che serve per l'obiettivo, vuoto = respiro fra una causa e l'altra
export const LIV = [{ rit: 2.6, comm: .002, k: .36, vuoto: 1.6 }, { rit: 2.1, comm: .0028, k: .47, vuoto: 1 }, { rit: 1.7, comm: .0035, k: .56, vuoto: .6 }];
export const RICHIAMO = .12, INTERESSE = .0002, FERMO = 3; // perdita (sul proprio) che fa scattare il richiamo, costo del debito al secondo, secondi fermi dopo

// ---------- le cause: ognuna dice come si muove il prezzo (P), i volumi (V), che cosa si vede (campi) e le mosse che si potevano prevedere (M: vista a t, dura da→a, verso s, quanto A in %)
const CAUSE = {
  notizia(r, s, tm, o) { const A = 3.4 + r() * 1.8; return { t0: tm - o.rit, tm, fine: tm + 2.4, P: [[tm, tm + 2.2, s * A, 1], [tm + 2.4, tm + 4.6, -s * A * .28]], V: [[tm, tm + 2.2, 1, .4, s]], M: [{ t: tm - o.rit, da: tm, a: tm + 2, s, A }], prima: o.rit }; },
  conti(r, s, tm, o) { const att = r.int(3, 8) * 10, d = r.int(1, 3), usc = att + s * d * 10, A = 2.6 + d * .9; return { t0: tm - o.rit, tm, fine: tm + 2.4, att, usc, P: [[tm, tm + 2.2, s * A, 1], [tm + 2.4, tm + 4.6, -s * A * .25]], V: [[tm, tm + 2.2, 1, .4, s]], M: [{ t: tm - o.rit, da: tm, a: tm + 2, s, A }], prima: o.rit }; },
  vuota(r, s, tm, o) { const A = 1.5 + r() * .5; return { t0: tm - o.rit, tm, fine: tm + 2.2, P: [[tm, tm + .5, s * A, 1], [tm + .7, tm + 2.2, -s * A]], V: [], M: [], prima: o.rit }; },
  strappo(r, s, tm) { const A = 1.7 + r() * .7; return { t0: tm, tm, fine: tm + 2.2, P: [[tm, tm + .5, s * A, 1], [tm + .7, tm + 2.1, -s * A]], V: [], M: [], prima: 0 }; },
  volume(r, s, tm, o) { const A = 3.1 + r() * 1.5; return { t0: tm - o.rit, tm, fine: tm + 2.2, P: [[tm, tm + 2, s * A, 1], [tm + 2.2, tm + 4.2, -s * A * .25]], V: [[tm - o.rit, tm, .45, 1, s], [tm, tm + 1.6, 1, .4, s]], M: [{ t: tm - o.rit, da: tm, a: tm + 1.9, s, A }], prima: o.rit }; },
  muro(r, s, tm, o) { // s = da che parte va il prezzo alla fine. Il muro sta sotto (d = -1, chi compra) o sopra (d = 1, chi vende)
    const tipo = r.pick(o.muri || ['saldo', 'saldo', 'sottile']), d = tipo === 'saldo' ? -s : s, A = 3.1 + r() * 1.3, tocco = tm + 2.4, to = tocco + .9, ta = tm - o.rit * .7; return { t0: ta, tm, fine: to + 2.1, tipo, d, tocco, to, via: tocco - .5, P: [[tm, tocco, d * 2.1], [to, to + 2, s * A, 1], [to + 2.2, to + 4, -s * A * .22]], V: [[tm, tocco, .3, .5, d], [tocco, to, .7, .7, d], [to, to + 1.8, 1, .4, s]], M: [{ t: ta, da: tm, a: tocco, s: d, A: 2.1 }, { t: ta, da: to, a: to + 1.9, s, A }], prima: o.rit * .7 }; },
  onda(r, s, tm, o) { const l = 5 + r() * 2.5, st = tm + l, g = st + 2.4, A = 5 + r() * 1.5, B = 4 + r(); return { t0: tm - o.rit, tm, fine: g + 2, st, P: [[tm, st, s * A], [st, g, s * .8], [g, g + 1.9, -s * B, 1]], V: [[tm - o.rit, tm, .4, .8, s], [tm, st, .8, .95, s], [st, g, .75, .12, s], [g, g + 1.6, 1, .5, -s]], M: [{ t: tm - o.rit, da: tm, a: g - .1, s, A: A + .8 }, { t: st + 1, da: g, a: g + 1.8, s: -s, A: B }], prima: o.rit }; },
  legato(r, s, tm, o) { const A = 3.4 + r() * 1.4, t0 = tm - o.rit * 1.1; return { t0, tm, fine: tm + 2.3, P: [[tm, tm + 2.1, s * A, 1], [tm + 2.3, tm + 4.3, -s * A * .22]], G: [[t0, t0 + 1.1, s * o.segno * A * 1.1, 1]], V: [[tm, tm + 1.8, .9, .4, s]], M: [{ t: t0 + .2, da: tm, a: tm + 2, s, A }], prima: o.rit * 1.1 }; },
  apertura(r, s) { const A = 3.6 + r() * 1.2; return { t0: -PRE + .4, tm: 0, fine: 5, quota: s > 0 ? r.int(68, 82) : r.int(18, 32), P: [[0, 1.8, s * A, 1], [2.1, 5, -s * A * .6]], V: [[0, 1.8, 1, .5, s], [2.1, 5, .5, .3, -s]], M: [{ t: -PRE + .4, da: 0, a: 1.8, s, A }, { t: -PRE + .4, da: 2.1, a: 4.8, s: -s, A: A * .6 }], prima: 0 }; },
  chiusura(r, s) { const A = 4.4 + r() * 1.4, tm = DUR - 8.5; return { t0: tm - 4.5, tm, fine: DUR, quota: s > 0 ? r.int(68, 84) : r.int(16, 32), P: [[tm, DUR - .6, s * A]], V: [[tm, DUR, .4, 1, s]], M: [{ t: tm - 4.5, da: tm, a: DUR - .5, s, A }], prima: 0 }; },
  voce(r, s, tm, o) { const A = 3 + r(), B = 4.2 + r() * .8, ap = tm + 4.1, te = ap + o.rit; return { t0: tm - o.rit * .8, tm, fine: te + 2.2, ap, te, P: [[tm, tm + 3.8, s * A], [te, te + 2, -s * B, 1], [te + 2.2, te + 4, s * B * .2]], V: [[tm, tm + 3.8, .35, .5, s], [te, te + 1.8, 1, .4, -s]], M: [{ t: tm - o.rit * .8, da: tm, a: tm + 3.8, s, A }, { t: ap, da: te, a: te + 1.9, s: -s, A: B }], prima: o.rit * .8 }; },
  fondo(r, s, tm, o) { const n = r.int(4, 6), P = [], V = [], ord = []; let t = tm; for (let i = 0; i < n; i++, t += 1.6) { ord.push(t); P.push([t, t + .5, s * 1.35, 1], [t + .6, t + 1.4, -s * .25]); V.push([t, t + .5, .9, .7, s]); } const u = ord[n - 1], g = u + 2.2, B = 4 + r() * .8; P.push([g, g + 1.9, -s * B, 1]); V.push([g, g + 1.6, .9, .4, -s]); return { t0: tm - o.rit, tm, fine: g + 2, n, ord, P, V, M: [{ t: tm - o.rit, da: tm, a: u + .6, s, A: n * 1.1 }, { t: u + .2, da: g, a: g + 1.8, s: -s, A: B }], prima: o.rit }; },
  ricopri(r, s, tm, o) { // sopra (d = 1) c'è chi ha venduto allo scoperto e lì deve ricomprare; sotto (d = -1) chi ha comprato a debito e lì deve vendere
    const arriva = r() < .6, d = arriva ? s : -s, tocco = tm + 2.6, A = 4.8 + r(), B = 3 + r() * .6; return { t0: tm - .8, tm, d, arriva, tocco, fine: tocco + 2, P: arriva ? [[tm, tocco, d * 2.3], [tocco, tocco + 1.7, d * A, 1], [tocco + 1.9, tocco + 3.8, -d * A * .25]] : [[tm, tocco, d * 1.6], [tocco + .1, tocco + 2, -d * B, 1]], V: arriva ? [[tm, tocco, .3, 1, d], [tocco, tocco + 1.6, 1, .6, d]] : [[tm, tocco, .5, .1, d], [tocco, tocco + 1.6, .7, .3, -d]], M: arriva ? [{ t: tm + 1, da: tm + 1, a: tocco + 1.6, s: d, A: A + 1.4 }] : [{ t: tm + 1.4, da: tocco + .1, a: tocco + 1.9, s: -d, A: B }], prima: .8 };
  },
};
const sfuma = (p, f) => p <= 0 ? 0 : p >= 1 ? 1 : f ? (1 - exp(-3.2 * p)) / (1 - exp(-3.2)) : p * p * (3 - 2 * p);
function somma(L, x) { for (const [a, b, v, f] of L) { const i0 = idx(a), i1 = idx(b); for (let i = i0; i < i1; i++) x[i] += v * sfuma((i - i0 + 1) / (i1 - i0), f) / 100; for (let i = i1; i < N; i++) x[i] += v / 100; } }

// g: { cause: { nome: peso }, segno (del titolo legato), giu: tendenza in % (negativa = giornata in discesa), scop: si può vendere allo scoperto, passo: quanto è fitta }
function scrivi(g, L, seme) {
  const r = rng(seme), o = { rit: L.rit * (g.svelta || 1), segno: g.segno || 1, muri: g.muri }, E = [], fisse = Object.keys(g.cause).filter(k => k === 'apertura' || k === 'chiusura'), pesi = Object.entries(g.cause).filter(([k]) => !fisse.includes(k)), sacchi = {}, fino = fisse.includes('chiusura') ? DUR - 14 : DUR - 4;
  // i versi si pescano da un sacco con tanti su quanti giù (o un po' più giù, se la giornata scende)
  const verso = k => { const S = sacchi[k] ||= []; if (!S.length) S.push(...r.shuffle(g.giu < -6 ? [1, -1, -1, 1, -1] : [1, -1, 1, -1])); return S.pop(); }, tot = pesi.reduce((a, [, p]) => a + p, 0); let borsa = [];
  const quale = () => { if (!borsa.length) { for (const [k, p] of pesi) for (let i = 0; i < p; i++) borsa.push(k); r.shuffle(borsa); } return borsa.pop(); };
  let c = 2.4, apre = fisse.includes('apertura'); if (apre) { const e = CAUSE.apertura(r, verso('apertura'), 0, o); e.k = 'apertura'; e.s = e.P[0][2] > 0 ? 1 : -1; E.push(e); c = 5.6; }
  const primo = g.prima; let prec = '';
  while (tot) { let k = E.length === (apre ? 1 : 0) && primo ? primo : quale(); if (k === prec && r() < .5) k = quale(); const s = verso(k), prova = CAUSE[k](rng(1), s, 0, o), tm = c + max(prova.prima * (g.fitta || .75), L.vuoto * .6) + r() * L.vuoto; const e = CAUSE[k](r, s, tm, o); e.k = k; e.s = s; if (e.fine > fino) { if (c > fino - 14) break; c += 1; continue; } E.push(e); c = e.fine; prec = k; }
  if (fisse.includes('chiusura')) { const s = verso('chiusura'), e = CAUSE.chiusura(r, s, 0, o); e.k = 'chiusura'; e.s = s; E.push(e); }
  const x = new Float32Array(N), y = new Float32Array(N); for (const e of E) { somma(e.P, x); if (e.G) somma(e.G, y); }
  return { E, x, y, r, o };
}
export function copione(g, liv, seme, provaBravo) {
  const L = typeof liv === 'object' ? liv : LIV[liv]; let S, seg, meglio = 1e9, cal; const bers = g.giu ?? -3;
  for (let i = 0; i < 24; i++) { const q = scrivi(g, L, seme + i * 7919), d = abs((q.x[idx(DUR)] - q.x[idx(0)]) * 100 - bers); if (d < meglio) { meglio = d; S = q; seg = seme + i * 7919; } if (d < 4) break; }
  // quello che manca alla tendenza del giorno si spalma su tutta la seduta: pochi centesimi al secondo, non si nota
  const { E, x, y, r } = S, d = bers / 100 - (x[idx(DUR)] - x[idx(0)]), i0 = idx(0), i1 = idx(DUR); for (let i = i0; i < N; i++) x[i] += d * min(1, (i - i0) / (i1 - i0));
  // tremolio: piccolo, torna sempre dov'era, costa più di quanto rende
  let n = 0, m = 0, v = 0; for (let i = i0; i < N; i++) { n += (-n * 3.2 + (r() - .5) * 2 * .034) * DT * 3; v += (r() - .5) * .0011 - v * .25; m += (-m * .4) * DT + v * .5; x[i] += n * .8 + m * .5; y[i] += m * .6 + n * .3; }
  for (const e of E) { if (e.k === 'muro') e.liv = x[idx(e.tocco)] + e.d * .0012; if (e.k === 'ricopri') e.liv = x[idx(e.tocco)] + (e.arriva ? 0 : e.d * .009); }
  const nb = Math.ceil((DUR + PRE) / BARRA), vol = Array.from({ length: nb }, () => ({ h: .1 + r() * .13, s: r() < .5 ? 1 : -1, c: 0 })); for (const e of E) for (const [a, b, h0, h1, s] of e.V) for (let j = floor((a + PRE) / BARRA); j <= (b + PRE - .05) / BARRA; j++) { const q = vol[j]; if (!q) continue; const h = (h0 + (h1 - h0) * clamp((j * BARRA + BARRA / 2 - PRE - a) / (b - a), 0, 1)) * (.93 + r() * .14); if (h > q.h) { q.h = h; q.s = s; q.c = 1; } }
  E.forEach((e, i) => { e.i = i; }); const G = { E, x, y, vol, seme: seg, chiesto: seme, L, g, M: E.flatMap(e => e.M.map(m => ({ ...m, e: e.i, k: e.k }))).sort((a, b) => a.da - b.da) }; return G;
}
// Una causa sola, per farla vedere prima di giocarla: stesso motore, stesso disegno
export function esempio(k, s, op = {}) {
  const r = rng(5), o = { rit: 2.4, segno: op.segno || 1, muri: [op.tipo || 'saldo'] }, q = CAUSE[k], tm = k === 'apertura' ? 0 : k === 'chiusura' ? 0 : max(2.2, q(rng(1), s, 0, o).prima + 1.4); let e = q(r, s, tm, o); if (k === 'ricopri') for (let i = 1; i < 40 && e.arriva !== (op.arriva ?? true); i++) e = q(rng(i), s, tm, o);
  e.k = k; e.s = s; e.i = 0; const x = new Float32Array(N), y = new Float32Array(N), nb = Math.ceil((DUR + PRE) / BARRA), vol = Array.from({ length: nb }, () => ({ h: .1 + r() * .13, s: r() < .5 ? 1 : -1, c: 0 })); somma(e.P, x); if (e.G) somma(e.G, y); let n = 0; for (let i = 0; i < N; i++) { n += (-n * 3.2 + (r() - .5) * .068) * DT * 3; x[i] += n * .6; y[i] += n * .3; }
  if (k === 'muro') e.liv = x[idx(e.tocco)] + e.d * .0012; if (k === 'ricopri') e.liv = x[idx(e.tocco)] + (e.arriva ? 0 : e.d * .009); for (const [a, b, h0, h1, s] of e.V) for (let j = floor((a + PRE) / BARRA); j <= (b + PRE - .05) / BARRA; j++) if (vol[j]) { const h = h0 + (h1 - h0) * clamp((j * BARRA + BARRA / 2 - PRE - a) / (b - a), 0, 1); if (h > vol[j].h) vol[j] = { h, s, c: 1 }; }
  return { E: [e], x, y, vol, L: LIV[0], g: { scop: s < 0 }, M: e.M.map(m => ({ ...m, e: 0, k })), da: k === 'apertura' ? -3.6 : max(0, e.t0 - 1.6), a: min(DUR, k === 'chiusura' ? DUR : e.fine + 1.2) };
}
export const prezzo = (G, t) => { const p = clamp((t + PRE) / DT, 0, N - 1.001), i = floor(p); return G.x[i] + (G.x[i + 1] - G.x[i]) * (p - i); };
export const guida = (G, t) => { const p = clamp((t + PRE) / DT, 0, N - 1.001), i = floor(p); return G.y[i] + (G.y[i + 1] - G.y[i]) * (p - i); };

// ---------- i soldi di chi opera: uguale per chi gioca e per i rivali
export class Conto {
  constructor(soldi, comm) { this.inizio = this.soldi = soldi; this.comm = comm; this.pos = 0; this.lev = 1; this.ops = []; this.spese = 0; }
  // valore adesso, se si vendesse senza commissione
  val(x) { if (!this.pos) return this.soldi; return this.soldi + this.n * (exp(x - this.xe) - 1) * this.pos - this.int; }
  apri(pos, x, t) { this.pos = pos; this.lev0 = this.lev; this.n = this.soldi * this.lev; const c = this.n * this.comm; this.soldi -= c; this.spese += c; this.base = this.soldi; this.xe = x; this.te = t; this.int = 0; this.ops.push([t, pos, x, this.lev]); return c; }
  chiudi(x, t, perche) { const c = this.n * exp(x - this.xe) * this.comm * (perche ? 2 : 1), v = this.val(x) - c; const g = v - this.base; this.spese += c; this.soldi = max(0, v); this.pos = 0; const o = this.ops.at(-1); o.push(t, x, g, perche || 0); return { c, g }; }
  // il prezzo a cui la banca rivuole i soldi (solo a debito)
  get soglia() { return this.pos && this.lev0 > 1 ? this.xe + Math.log(1 - this.pos * RICHIAMO / this.lev0) : null; }
  // vuole = 1 possiede, -1 allo scoperto, 0 fuori. Restituisce che cosa è successo
  passo(t, dt, x, vuole) {
    const ev = []; if (this.pos) { this.int += this.n * (this.lev0 - 1) / this.lev0 * INTERESSE * dt; if (this.lev0 > 1 && this.base - this.val(x) >= this.base * RICHIAMO) { ev.push({ t: 'richiamo', ...this.chiudi(x, t, 'richiamo') }); this.fermo = t + FERMO; this.sordo = vuole; } }
    if (this.sordo && vuole !== this.sordo) this.sordo = 0; if (this.sordo || t < (this.fermo ?? -99)) vuole = 0; if (this.pos && vuole !== this.pos) ev.push({ t: 'esce', pos: this.pos, ...this.chiudi(x, t) }); if (!this.pos && vuole && this.soldi > 1) { const c = this.apri(vuole, x, t); ev.push({ t: 'entra', pos: vuole, c }); } return ev;
  }
}
// La seduta: il tempo, chi gioca e i rivali
export class Seduta {
  constructor(G, soldi, rivali = []) { this.G = G; this.t = -PRE; this.io = new Conto(soldi, G.L.comm); this.riv = rivali.map(([p, f]) => ({ p, f, c: new Conto(soldi, G.L.comm) })); this.fine = false; }
  passo(dt, vuole) {
    if (this.fine) return []; const G = this.G; this.t = min(DUR, this.t + dt); const t = this.t, x = prezzo(G, t); if (t < 0) return []; if (t >= DUR) { this.fine = true; vuole = 0; } if (!G.g.scop && vuole < 0) vuole = 0;
    const ev = this.io.passo(t, dt, x, vuole); for (const r of this.riv) for (const e of r.c.passo(t, dt, x, this.fine ? 0 : r.f(this, r.c))) ev.push({ ...e, chi: r.p }); return ev;
  }
}
