// Chi muove da solo sulla scacchiera: prova le mosse, pesa gli scontri con le forze misurate nell'arena (forze.js) e guarda che cosa può rispondere l'altra parte. Stesse regole e stessi incantesimi di chi gioca.
import { TIPI, ELEM, PUNTI, CASA, INC, VANT, SUOLO, ePunto, cx, cy, chi, capo, copia, luce, vantaggio, mosse, bersagli, puo, gioca, esito, sfidanti, cella } from './regole.js';
import { FORZE } from './forze.js';
const { min, max, abs, exp, log, round, random, floor } = Math;
export const VAL = { cavaliere: 1, arciera: 1.7, valchiria: 3, golem: 3.6, unicorno: 4.2, genio: 4.8, fenice: 4.2, mago: 7, goblin: 1, manticora: 2, banshee: 2.6, troll: 3.6, basilisco: 3.8, mutaforma: 4.2, drago: 6, strega: 7 };
const pieno = f => f.k === 'mutaforma' ? 1 : f.v / TIPI[f.k].vita, val = f => VAL[f.k] * (.35 + .65 * pieno(f));
// probabilità che vinca la Luce fra i due sfidanti [Luce, Buio] su una casella di tono l
export function forza([a, b], l) { const p = min(.97, max(.03, FORZE[a.k][b.k][l] / 100)), piena = (x, i) => (x.v + x.b) / ((x.k === 'mutaforma' ? x.v : TIPI[x.k].vita) + (x.el ? 0 : VANT[i][l])); return 1 / (1 + exp(-(log(p / (1 - p)) + 3.4 * log(piena(a, 0) / piena(b, 1))))); }
// chance di chi attacca, contro la figura d nella sua casella, con la luce t
export function chance(S, a, d, t = S.t) { const c = (f, p) => ({ k: f.k, v: f.k === 'mutaforma' ? TIPI[p === d.p ? a.k : d.k].vita : f.v, b: f.el ? 0 : vantaggio(S, d.q, p, t), el: f.el }), pa = 1 - d.p, R = []; R[pa] = c(a, pa); R[d.p] = c(d, d.p); const w = forza(R, luce(S, d.q, t)); return pa === 0 ? w : 1 - w; }
const PT = [0, .7, 1.8, 3.8, 8, 200];
export function pregio(S, p) {
  if (S.fine) return S.fine.v < 0 ? 0 : S.fine.v === p ? 900 : -900; let s = 0; const n = [0, 0], tieni = [0, 0]; for (const q of PUNTI) { const f = chi(S, q); if (f) tieni[f.p]++; }
  for (const f of S.F) { const k = f.p === p ? 1 : -1; let v = val(f); n[f.p]++; if (f.pr) v *= .8; v += .05 * VANT[f.p][luce(S, f.q)]; if (TIPI[f.k].capo) { if (f.q !== CASA[f.p]) v -= 1.2; } else if (VAL[f.k] > 1.5 && !ePunto(f.q)) { let d = 9; for (const q of PUNTI) { const g = chi(S, q); if (g?.p !== f.p) d = min(d, max(abs(cx(q) - cx(f.q)), abs(cy(q) - cy(f.q)))); } v -= d < 9 ? d * .07 : 0; } s += k * v; }
  s += PT[tieni[p]] - PT[tieni[1 - p]]; for (const q of [0, 1]) if (capo(S, q)) s += (q === p ? 1 : -1) * .55 * S.inc[q].length; if (S.quiete > 14 || S.mosse > 90) { let d = 0; for (const f of S.F) if (f.p === p) { let e = 9; for (const g of S.F) if (g.p !== p) e = min(e, max(abs(cx(g.q) - cx(f.q)), abs(cy(g.q) - cy(f.q)))); d += e; } s -= d * min(.5, S.quiete * .02); } return s;
}
// il meglio che l'altra parte può prendersi attaccando subito dopo
function risposta(S, liv) {
  const p = S.tocca; if (S.fine) return 0; let b = 0; const mio = PUNTI.filter(q => chi(S, q)?.p === p).length, suo = PUNTI.filter(q => chi(S, q)?.p === 1 - p).length;
  for (const f of S.F) if (f.p === p) for (const [q] of mosse(S, f)) { const d = chi(S, q); if (d) { const w = chance(S, f, d), g = w * val(d) - (1 - w) * val(f) * .9 + (ePunto(q) ? w * (PT[mio + 1] - PT[mio] + PT[suo] - PT[suo - 1]) * .8 : 0) + (S.F.filter(x => x.p === d.p).length === 1 ? 300 * w : 0); if (g > b) b = g; } else if (ePunto(q) && !ePunto(f.q)) { const g = PT[mio + 1] - PT[mio]; if (g > b) b = g; } }
  if (liv > 1 && puo(S, p, 'elementale')) for (const q of bersagli(S, p, 'elementale')) { const d = chi(S, q); let w = 0; for (const k of ELEM) w += chance(S, { k, v: TIPI[k].vita, el: 1 }, d) / 4; const g = w * val(d) - 1.6; if (g > b) b = g; } return b;
}
function* prove(S, p, liv) {
  for (const f of S.F) if (f.p === p) for (const [q] of mosse(S, f)) yield { da: f.q, a: q };
  const M = capo(S, p); if (!M || M.pr) return; const nem = S.F.filter(f => f.p !== p), mie = S.F.filter(f => f.p === p && !f.pr && !ePunto(f.q));
  if (puo(S, p, 'guarigione')) for (const f of mie) if (f.k !== 'mutaforma' && pieno(f) < .55 && VAL[f.k] > 2) yield { inc: 'guarigione', a: f.q };
  if (puo(S, p, 'resurrezione') && (liv || S.morti[p].length > 3)) { const k = [...S.morti[p]].sort((a, b) => VAL[b] - VAL[a])[0]; if (VAL[k] > 2.5) for (const q of bersagli(S, p, 'resurrezione')) yield { inc: 'resurrezione', a: q, k }; }
  if (!liv) return; if (puo(S, p, 'elementale')) for (const q of bersagli(S, p, 'elementale')) yield { inc: 'elementale', a: q };
  if (puo(S, p, 'teletrasporto')) for (const f of mie) if (VAL[f.k] > 2.5 && !TIPI[f.k].capo) for (const d of nem) if (!ePunto(d.q)) yield { inc: 'teletrasporto', a: f.q, b: d.q };
  if (puo(S, p, 'prigionia')) for (const q of bersagli(S, p, 'prigionia')) if (VAL[chi(S, q).k] > 3.4) yield { inc: 'prigionia', a: q };
  if (liv > 1) { if (puo(S, p, 'inversione')) yield { inc: 'inversione' }; if (puo(S, p, 'scambio')) for (const d of nem) if (VAL[d.k] > 3.4 && !d.pr && !ePunto(d.q) && S.F.some(f => f.p === p && max(abs(cx(f.q) - cx(d.q)), abs(cy(f.q) - cy(d.q))) < 3)) for (const g of nem) if (VAL[g.k] < 1.5 && !g.pr && !ePunto(g.q) && max(abs(cx(g.q) - CASA[p] % 9), 0) > 4) yield { inc: 'scambio', a: d.q, b: g.q }; }
}
// quanto vale una mossa: gli scontri si pesano con la loro probabilità
function stima(S, m, p, liv) {
  const dopo = X => pregio(X, p) - (X.fine ? 0 : liv ? risposta(X, liv) * (liv > 1 ? .85 : .6) * max(0, 1 - max(0, S.quiete - 10) / 16) : 0), foga = min(8, max(0, S.quiete - 12) * .3);
  if (m.inc === 'elementale') { let s = 0; for (const k of ELEM) { const X = copia(S), d = chi(X, m.a), w = chance(S, { k, v: TIPI[k].vita, el: 1 }, d); gioca(X, { ...m, k }); const Y = copia(X), r = [0, 0]; r[1 - d.p] = 1; esito(X, r); r[1 - d.p] = 0; r[d.p] = max(1, round(d.v * .7)); esito(Y, r); s += (w * dopo(X) + (1 - w) * dopo(Y)) / 4; } return s; }
  const X = copia(S); if (m.inc === 'teletrasporto' || !m.inc) { const f = chi(X, m.a !== undefined && m.inc ? m.a : m.da), d = chi(X, m.inc ? m.b : m.a); if (d) { const w = chance(S, f, d); gioca(X, m); const Y = copia(X), r = [0, 0]; r[p] = max(1, round((f.k === 'mutaforma' ? 9 : f.v) * (.45 + .5 * w))); esito(X, r); r[p] = 0; r[1 - p] = max(1, round((d.k === 'mutaforma' ? 9 : d.v) * (.95 - .5 * w))); esito(Y, r); return w * dopo(X) + (1 - w) * dopo(Y) + foga - .1; } }
  gioca(X, m); let v = dopo(X); if (m.inc === 'prigionia') { const d = chi(X, m.a); v += val(d) * .28 * (abs((d.p ? 0 : 5) - S.t) / 5) - .3; if (S.F.some(f => f.p === p && mosse(S, f).has(m.a) && chance(S, f, d) > .6)) v += val(d) * .25; } if (m.inc === 'inversione') { let g = 0; const via = p === 0 ? S.d < 0 : S.d > 0, cima = S.t === (p === 0 ? 0 : 5); for (const f of S.F) if (SUOLO[f.q] === 'L') g += .09; v += (cima ? 2 : via ? 1 : -2) * g; } return v;
}
export function* pensa(S, liv) { const p = S.tocca, L = [], rum = [2.6, .7, .12][liv]; let n = 0; for (const m of prove(S, p, liv)) { L.push([m, stima(S, m, p, liv) + random() * rum]); if (++n % 6 === 0) yield; } let b = null; for (const x of L) if (!b || x[1] > b[1]) b = x; return b ? b[0] : {}; }
export function scegli(S, liv) { const g = pensa(S, liv); for (;;) { const x = g.next(); if (x.done) return x.value; } }
