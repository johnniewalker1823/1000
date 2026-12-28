// Quarant'anni: le regole, senza disegno. Tutto avanza di un mese per volta sui dati veri di storico.js.
// I costi e i guadagni sono in «mesi di vita»: quanto costa vivere un mese, ai prezzi di quel momento. All'inizio un mese costa 100 monete.
import { STORICO, borsaTotale, statoTotale, data, posto } from './storico.js';
import { VITA, GUAI, PROPOSTE } from './eventi.js';
export const BT = borsaTotale(), ST = statoTotale(), PZ = STORICO.prezzi.v, TS = STORICO.tasso.v, MESI = 480, ETA0 = 25, PRIMO = posto(STORICO.borsa, '1926-01'), ULTIMO = BT.length - 1 - MESI;
const { min, max, round } = Math, r2 = x => round(x * 100) / 100;
export const LIV = {
  facile: { pens: .25, guai: 5, ric: 23, truffe: 2, paghe: 1.03 }, medio: { pens: .25, guai: 7, ric: 25, truffe: 3, paghe: 1 }, difficile: { pens: .25, guai: 8, ric: 26, truffe: 4, paghe: 1 } };
// chi vive questa storia: paga di partenza e di arrivo, quanto è sicuro il posto
export const CHI = [
  { id: 'infermiera', n: 'Livia', f: 1, lav: 'infermiera', da: 1.12, a: 1.36, per: .8, d: 'Paga regolare, che cresce piano.' },
  { id: 'falegname', n: 'Saverio', f: 0, lav: 'falegname, in proprio', da: 1.11, a: 1.46, per: 1.7, d: 'Può guadagnare di più, ma ci sono mesi senza lavoro.' },
  { id: 'maestra', n: 'Teresa', f: 1, lav: 'maestra', da: 1.14, a: 1.31, per: .3, d: 'Il posto è sicurissimo, la paga cresce poco.' },
  { id: 'cuoco', n: 'Ruben', f: 0, lav: 'cuoco', da: 1.07, a: 1.45, per: 1.2, d: 'Si comincia con poco, poi va meglio.' }];
// quanto rendono quarant'anni metà Stato e metà Borsa, tolti i prezzi: serve a scegliere gli anni più o meno duri
const duro = i => { let v = 0; for (let k = 0; k < MESI; k++) v += (.5 * BT[i + MESI] / BT[i + k] + .5 * ST[i + MESI] / ST[i + k]) / (PZ[i + MESI] / PZ[i + k]); return v / MESI; };
export const PARTENZE = Array.from({ length: Math.floor((ULTIMO - PRIMO) / 6) + 1 }, (_, k) => PRIMO + k * 6).map(i => [i, duro(i)]).sort((a, b) => b[1] - a[1]).map(x => x[0]);
export const partenze = l => { const n = PARTENZE.length; return l === 'facile' ? PARTENZE.slice(0, round(n * .7)) : l === 'difficile' ? PARTENZE.slice(round(n * .5)) : PARTENZE; };
export function nuova(r, liv = 'facile', chi = 0, i0) {
  const L = LIV[liv], s = { liv, chi, i0: i0 ?? r.pick(partenze(liv)), t: 0, V: [200, 0, 0], ap: 1, piano: [10, 0, 0], ten: 1, sal: 1, coppia: 0, figlio: null, casa: null, deb: 0, ric: 0, alb: [], assic: 0, risp: 0, fondo: null, crediti: [], att: null, manca: null, cal: [], log: [], anni: [], fl: [], ult: -99, pan: -99, euf: -99, pers: { tr: 0, sp: 0, int: 0 }, fatti: {}, fine: 0 };
  const m = (e, j = 10) => round((e - ETA0) * 12 + r.int(-j, j)), C = [];
  for (const [id, e] of Object.entries(VITA)) if (e.eta) C.push([m(e.eta, e.j ?? 8), 'v', id]);
  // guai: uno ogni tanto, senza ripetersi; il lavoro perso può capitare due volte
  const G = r.shuffle(Object.keys(GUAI).filter(k => k !== 'lavoro')).slice(0, L.guai - 1), n = L.guai; G.push('lavoro'); r.shuffle(G).forEach((id, i) => C.push([round(40 + (i + .15 + r() * .7) * (430 / n)), 'g', id]));
  // proposte: vere e false mescolate
  const T = r.shuffle(Object.keys(PROPOSTE).filter(k => PROPOSTE[k].falsa)).slice(0, L.truffe), B = r.shuffle(['bottega', 'isolare']); const P = r.shuffle([...T, ...B]); P.forEach((id, i) => C.push([round(80 + (i + .1 + r() * .8) * (370 / P.length)), 'p', id])); C.push([m(28.6, 4), 'p', 'fondo']);
  s.seme = r.int(1, 1e9); s.cal = C.sort((a, b) => a[0] - b[0]); return s;
}
// caso ripetibile legato alla partita, così riprendendo non cambia niente
export const dado = (s, k) => { let h = s.seme ^ (k * 2654435761); h = Math.imul(h ^ h >>> 15, 2246822519); h = Math.imul(h ^ h >>> 13, 3266489917); return ((h ^ h >>> 16) >>> 0) / 4294967296; };
export const eta = s => ETA0 + Math.floor(s.t / 12), prezzo = s => 100 * PZ[s.i0 + s.t] / PZ[s.i0], tasso = s => TS[s.i0 + s.t], mesi = (s, x) => x / prezzo(s), tutto = s => s.V[0] + s.V[1] + s.V[2];
export const costa = (s, m) => m * prezzo(s);
export const paga = s => { const c = CHI[s.chi], k = min(1, s.t / 300); return (c.da + (c.a - c.da) * k) * LIV[s.liv].paghe * s.sal + s.coppia * .05; };
export const bimbo = s => s.figlio !== null && s.t - s.figlio < 240;
export const AFF = .3;
export const spesa = s => 1 + (bimbo(s) ? .07 : 0) + s.assic * .035 - s.risp * .04 + (s.ten - 1) * .12 + (s.casa ? .05 - AFF + (s.t < s.casa.fine ? mesi(s, s.casa.rata) : 0) : 0) + (s.fondo ? .06 : 0);
export const avanza = s => paga(s) - spesa(s);
// quanto manca ogni mese in pensione, e fino a che età bastano i soldi
export const buco = s => max(.08, 1 - LIV[s.liv].pens - s.risp * .04 - (s.casa ? AFF - .05 : 0));
export const fino = (s, x = tutto(s) - s.deb + (s.fondo?.v || 0)) => 65 + max(0, mesi(s, x)) / buco(s) / 12;
export const picco = s => { let p = 0; for (let k = max(0, s.t - 36); k <= s.t; k++) p = max(p, BT[s.i0 + k]); return BT[s.i0 + s.t] / p - 1; };
export const da = (s, m, q = BT) => q[s.i0 + s.t] / q[s.i0 + max(0, s.t - m)] - 1;
export const SPOSTA = .02, FRETTA = .1; // con calma costa 2 su 100, di fretta 10 su 100
// cambia il piano: sposta i soldi e dà la stessa divisione a quelli nuovi. Vendere Stato o Borsa costa 2 su 100
export function piano(s, p) { const T = tutto(s), V = p.map(x => T * x / 10), via = max(0, s.V[1] - V[1]) + max(0, s.V[2] - V[2]), c = via * SPOSTA; s.V = V.map(x => T ? x * (1 - c / T) : 0); s.pers.sp += mesi(s, c); s.piano = [...p]; return c; }
// b monete su dieci in Borsa: le altre si dividono come prima
export const conBorsa = (p, b) => { const st = p[0] + p[1] ? round((10 - b) * p[1] / (p[0] + p[1])) : 0; return [10 - b - st, st, b]; };
const prendi = (s, i, x) => { const n = i ? 1 - FRETTA : 1, q = min(s.V[i], x / n); s.V[i] -= q; s.pers.sp += mesi(s, q * (1 - n)); return q * n; };
export function un_mese(s) {
  if (s.fine || s.att || s.manca) return; s.t++; const i = s.i0 + s.t; s.V[1] *= ST[i] / ST[i - 1]; s.V[2] *= BT[i] / BT[i - 1]; if (s.fondo) s.fondo.v = s.fondo.v * (ST[i] / ST[i - 1] + BT[i] / BT[i - 1]) / 2 + costa(s, .12);
  if (s.deb) { const q = s.deb * (tasso(s) + 8) / 1200; s.deb += q; s.pers.int += mesi(s, q); }
  let x = costa(s, avanza(s)); s.fl.push(r2(x)); if (x > 0 && s.deb) { const q = min(x, s.deb); s.deb -= q; x -= q; } if (x > 0) for (let k = 0; k < 3; k++) s.V[k] += x * s.piano[k] / 10; else esce(s, -x);
  if (s.t % 36 === 0 && s.ten !== 1) { s.ric = max(0, s.ric + s.ten - 1); s.nota = s.ten > 1 ? 'godi' : 'stretta'; }
  if (s.t % 12 === 0) s.anni.push([r2(mesi(s, tutto(s))), r2(s.V[0]), r2(s.V[1]), r2(s.V[2]), round(prezzo(s)), s.piano.join('')]);
  s.crediti = s.crediti.filter(c => { if (c.t > s.t) return 1; const v = costa(s, 0) + c.v; if (v) s.V[0] += v; s.log.push([s.t, c.id]); s.torna = c; return 0; });
  if (s.t >= MESI) { s.fine = 1; s.V[0] += 0; return; }
  if (s.t - s.ult < 5 || s.t > 473) return;
  // il mercato bussa: solo se si ha qualcosa in Borsa o se è già aperta
  if (s.ap > 2 && s.V[2] > costa(s, 1) && s.t - s.pan > 42 && picco(s) < -.2) { s.pan = s.t; if (dado(s, s.t) < .3 + .25 * CHI[s.chi].per) metti(s, s.t + 6, 'g', 'lavoro'); return apri(s, 'm', 'panico'); }
  if (s.ap > 2 && s.t - s.euf > 90 && s.t - s.pan > 24 && s.t > 70 && da(s, 36) > .75 && picco(s) > -.05) { s.euf = s.t; return apri(s, 'm', 'euforia'); }
  while (s.cal.length && s.cal[0][0] <= s.t) { const [, q, id] = s.cal.shift(), e = { v: VITA, g: GUAI, p: PROPOSTE }[q][id]; if (e.se && !e.se(s)) { if (e.poi) metti(s, s.t + e.poi, q, id); continue; } return apri(s, q, id); }
}
const metti = (s, t, q, id) => { s.cal.push([t, q, id]); s.cal.sort((a, b) => a[0] - b[0]); };
const esce = (s, x) => { for (const i of [0, 1, 2]) { if (x < .01) break; x -= prendi(s, i, x); } if (x > .01) s.deb += x; };
function apri(s, q, id) { s.ult = s.t; s.att = { q, id }; if (q === 'g' && id === 'lavoro') s.att.m = r2(4 + 2.4 * CHI[s.chi].per); if (id === 'ladri') s.att.m = r2(min(12, mesi(s, s.V[0]) * .6)); return s.att; }
export const evento = s => s.att && (s.att.q === 'm' ? { id: s.att.id } : { v: VITA, g: GUAI, p: PROPOSTE }[s.att.q][s.att.id]);
// quanto costa un guaio, in mesi: l'assicurazione copre quelli grossi
export const conto = s => { const e = GUAI[s.att.id]; return s.att.m ?? (s.assic && e.ass !== undefined ? e.ass : e.c); };
// rata della casa: prezzo 60 mesi, 12 subito, il resto in vent'anni a interesse fisso
export const CASA = { prezzo: 60, subito: 12, anni: 20 };
export const rata = s => { const q = (tasso(s) + 1.3) / 1200, n = CASA.anni * 12, D = costa(s, CASA.prezzo - CASA.subito); return D * q / (1 - (1 + q) ** -n); };
export const ha = (s, m) => mesi(s, s.V[0] + (s.V[1] + s.V[2]) * (1 - FRETTA)) >= m;
// le truffe chiedono in proporzione a quello che si ha: q = parte di tutto, c = il minimo
export const costoDi = (s, o) => o.q ? max(o.c, round(mesi(s, tutto(s)) * o.q)) : o.c;
// il primo tasto non è sempre quello che spende: l'ordine cambia da un episodio all'altro, ma resta quello per tutta la partita
const ordine = s => { const o = evento(s).o; return o.length > 1 && dado(s, s.att.id.split('').reduce((h, c) => h * 31 + c.charCodeAt(0) | 0, 7)) < .5 ? [...o].reverse() : o; };
export const scelte = s => { const a = s.att; if (!a) return []; if (a.q === 'g') return [{ k: 'paga', c: conto(s) }]; if (a.q === 'm') return a.id === 'panico' ? [{ k: 'resta' }, { k: 'vendi' }, { k: 'compra', off: s.V[0] + s.V[1] < costa(s, 1) }] : [{ k: 'resta' }, { k: 'tutto' }, { k: 'incassa', off: s.V[2] < costa(s, 1) }]; return ordine(s).map(o => ({ ...o, c: costoDi(s, o), off: !!o.c && !ha(s, costoDi(s, o)) })); };
// una scelta: se nel barattolo non c'è abbastanza, prima si decide da dove prendere (s.manca)
export function scegli(s, k) {
  const a = s.att; if (!a) return; const o = scelte(s).find(x => x.k === k); if (!o || o.off) return; const c = o.c || 0;
  if (c && s.V[0] < costa(s, c) - .01) { s.manca = { k, c, x: costa(s, c), obbl: a.q === 'g' }; return; } if (c) s.V[0] -= costa(s, c); compi(s, o);
}
export const fonti = s => { const m = s.manca, x = m.x - s.V[0], L = [1, 2].map(i => ({ k: i, off: s.V[i] * (1 - FRETTA) < 1, tutto: s.V[i] * (1 - FRETTA) >= x })); if (m.obbl) L.push({ k: 3, tutto: 1, deb: x }); else L.push({ k: 0, tutto: 1 }); return L; };
export function prendiDa(s, k) { const m = s.manca; if (!m) return; const o = scelte(s).find(x => x.k === m.k); s.manca = null; if (!k) return; let x = m.x; x -= prendi(s, 0, x); s.preso = k; if (k < 3) x -= prendi(s, k, x); if (x > .01 && !m.obbl) x -= prendi(s, 3 - k, x); if (x > .01) s.deb += x; compi(s, o); }
function compi(s, o) {
  const a = s.att; s.att = null; s.ult = s.t; s.fatti[a.id] = o.k; s.log.push([s.t, a.id, o.k]); if (o.r) { s.ric += o.r; s.alb.push([s.t, a.id, o.k, o.r]); }
  if (a.q === 'm') { const p = s.piano, inv = p[1] + p[2]; if (o.k === 'vendi' || o.k === 'incassa') piano(s, s.ap > 1 ? [p[0], inv, 0] : [10, 0, 0]); if (o.k === 'tutto') piano(s, [0, 0, 10]); if (o.k === 'compra') { const q = min(3, p[0] + p[1]), d1 = min(q, p[1]); piano(s, [p[0] - (q - d1), p[1] - d1, p[2] + q]); } return; }
  if (o.p) piano(s, o.p); if (o.b) piano(s, conBorsa(s.piano, o.b)); if (o.fa) FA[o.fa](s, o, a);
}
const FA = {
  apri2: s => { s.ap = max(s.ap, 2); }, apri3: s => { s.ap = 3; }, coppia: s => { s.coppia = 1; }, figlio: s => { s.figlio = s.t; metti(s, s.t + 216, 'v', 'studi'); }, corso: s => { s.sal *= 1.07; }, vicino: s => { s.sal *= .92; }, assic: s => { s.assic = 1; }, stretta: s => { s.ten = 0; }, giusta: s => { s.ten = 1; }, larga: s => { s.ten = 2; },
  casa: s => { const R = rata(s); s.casa = { t: s.t, rata: R, fine: s.t + CASA.anni * 12, q: tasso(s) + 1.3 }; }, dopo: (s, o, a) => { if ((s.rim = (s.rim || 0) + 1) < 4) metti(s, s.t + 44, 'v', a.id); },
  fondo: s => { s.fondo = { v: 0 }; }, isolare: s => { s.risp = 1; },
  presta: (s, o) => { const ok = dado(s, 3) < .75; s.crediti.push({ t: s.t + (ok ? 72 : 30), id: ok ? 'bottega+' : 'bottega-', v: ok ? costa(s, o.c * 2) : costa(s, o.c * .4) }); },
  amico: (s, o) => { s.crediti.push({ t: s.t + 40, id: 'amico+', v: costa(s, o.c) }); },
  truffa: (s, o, a) => { if (a.id === 'circolo' && o.k === 'si' && !s.fatti.bis) { s.crediti.push({ t: s.t + 7, id: 'circolo+', v: costa(s, .3) }); metti(s, s.t + 14, 'p', 'bis'); s.pers.tr += o.c - .3; return; } s.pers.tr += o.c; s.crediti.push({ t: s.t + 9, id: 'sparito', v: 0 }); if (a.id === 'bis') s.crediti = s.crediti.filter(c => c.id !== 'circolo+'); },
  bis: s => { s.crediti.push({ t: s.t + 6, id: 'sparito', v: 0 }); },
  messaggio: s => { const v = s.V[0]; s.V[0] = 0; s.pers.tr += mesi(s, v); s.crediti.push({ t: s.t + 5, id: 'sparito', v: 0 }); } };
export const esito = s => { const L = LIV[s.liv], f = fino(s), a = f >= 90, b = s.ric >= L.ric; return { fino: f, soldi: a, ricordi: b, stelle: a && b ? 3 : a && s.ric >= L.ric * .75 || b && f >= 82 ? 2 : (a || b || f >= 78 && s.ric >= L.ric * .5) ? 1 : 0 }; };
// gli stessi versamenti messi sempre in un posto solo
export function confronto(s) { return [null, ST, BT].map(q => { let v = 200, x = 0; for (let t = 1; t <= s.fl.length; t++) { if (q) v *= q[s.i0 + t] / q[s.i0 + t - 1]; v = max(0, v + s.fl[t - 1]); } return mesi(s, v); }); }
export const quando = s => [data(STORICO.borsa, s.i0), data(STORICO.borsa, s.i0 + min(s.t, MESI))];
