// Affari e dispetti: le regole, senza disegno. Lo stato G è tutto JSON; chi gioca e il telefono passano dalle stesse funzioni.
// passo(G, r) fa avanzare di un gradino ciò che avviene da solo; azione(G, a, v, r) esegue una scelta di chi ha il turno. Quello che succede finisce in G.ev.
import { MAPPE } from './mappe.js';
export const mappa = G => MAPPE[G.m];
const { max, min, round, floor, ceil } = Math, tondo = v => round(v / 10) * 10;
export const AFF = [.15, .45, .95, 1.6, 2.4, 3.3], MAXL = 5, MAXG = 3, RESA = .6, AZIONI = 100, SCATTO = .02, PAGA = 400, INT = .05, MANO = 6, CICLO = 10;
// carte: costo in punti, che cosa si sceglie (x), quando serve
export const CARTE = {
  pilota: { n: 'Dado pilotato', c: 30, x: 'num', t: 'Scegli tu il numero, da 1 a 6, al posto del lancio.' },
  transenna: { n: 'Transenna', c: 25, x: 'nodo', t: 'Chiude una casella vicina: chi ci arriva si ferma lì, anche a metà della corsa.' },
  tombino: { n: 'Tombino aperto', c: 35, x: 'nodo', t: 'Chi ci passa cade: due giorni in ospedale e addio veicolo.' },
  petardo: { n: 'Petardo a tempo', c: 35, x: 'nodo', t: 'Si attacca a chi ci passa e scoppia dopo 18 passi. Si può passare a chi si incontra per strada.' },
  scopa: { n: 'Spazzino', c: 15, x: '', t: 'Toglie transenne, tombini e petardi entro 8 caselle da te, anche il petardo che porti addosso.' },
  lumaca: { n: 'Passo di lumaca', c: 40, x: 'altri', t: 'Per tre giorni chi scegli fa un passo solo al giorno.' },
  sosta: { n: 'Divieto di ripartire', c: 30, x: 'tutti', t: 'Chi scegli il prossimo turno resta dov’è, e quella casella vale di nuovo. Vale anche per te: subito, al posto del lancio.' },
  dietro: { n: 'Dietrofront', c: 20, x: 'tutti', t: 'Chi scegli riparte dalla parte opposta.' },
  offerta: { n: 'Vendita forzata', c: 75, x: 'qui', t: 'Compri il lotto altrui su cui ti trovi, case comprese, al suo prezzo pieno.' },
  scambio: { n: 'Scambio di chiavi', c: 60, x: 'mio', t: 'Dai uno dei tuoi lotti in cambio di quello altrui su cui ti trovi, case comprese.' },
  ruspa: { n: 'Ruspa', c: 35, x: 'casa', t: 'Butta giù un piano di una casa altrui, dovunque sia.' },
  cantiere: { n: 'Cantiere lampo', c: 60, x: 'miacasa', t: 'Un piano in più, gratis, su un tuo lotto dovunque sia.' },
  sigilli: { n: 'Sigilli', c: 45, x: 'via', t: 'Per quattro giorni una via non fa pagare affitti a nessuno.' },
  rincaro: { n: 'Rincaro', c: 45, x: 'miavia', t: 'Per quattro giorni i tuoi affitti in una via raddoppiano.' },
  invito: { n: 'Invito', c: 40, x: 'spirito', t: 'Uno degli spiriti in giro per la città viene da te.' },
  congedo: { n: 'Congedo', c: 20, x: 'spiritato', t: 'Manda via lo spirito che segue chi scegli, te compreso.' },
  rialzo: { n: 'Voci di rialzo', c: 45, x: 'az', t: 'Il prezzo di un’azienda sale subito del 10%.' },
  ribasso: { n: 'Voci di ribasso', c: 40, x: 'az', t: 'Il prezzo di un’azienda scende subito del 10%.' },
  fisco: { n: 'Controllo fiscale', c: 45, x: 'altri', t: 'Chi scegli paga il 15% di quello che ha in tasca e sul conto.' },
  pareggio: { n: 'Cassa comune', c: 65, x: 'altri', t: 'Tu e chi scegli mettete insieme i contanti in tasca e fate a metà.' },
  mano: { n: 'Mano lesta', c: 35, x: 'altri', t: 'Prendi una carta a caso a chi scegli.' },
  salva: { n: 'Salva\u00adcondotto', c: 50, x: 'mai', t: 'Quando ti fermi da qualcuno puoi non pagare. Si usa in quel momento, non prima.' },
};
export const IDC = Object.keys(CARTE);
export const VEI = [{ n: 'A piedi', c: 0, t: 'Un dado.' }, { n: 'Motorino', c: 70, t: 'Fino a due dadi, scegli tu quanti.' }, { n: 'Automobile', c: 140, t: 'Fino a tre dadi, scegli tu quanti.' }];
export const costoVei = (p, k) => VEI[k].c - VEI[p.vei].c / 2;
export const SPIRITI = {
  abbondia: { n: 'Abbondia', b: 1, t: 'Porta 150 ƒ e dimezza gli affitti che paghi.' },
  calce: { n: 'Mastro Calce', b: 1, t: 'Lotti e piani a metà prezzo; ogni tua casa su cui ti fermi cresce gratis di un piano.' },
  radice: { n: 'Nonna Radice', b: 1, t: 'I lotti liberi su cui ti fermi sono gratis.' },
  miseria: { n: 'Miseria', b: 0, t: 'Porta via 150 ƒ e aumenta della metà gli affitti che paghi.' },
  iella: { n: 'Iella', b: 0, t: 'Ti fa perdere una carta; finché resta non puoi comprare né costruire.' },
  sfascio: { n: 'Sfascio', b: 0, t: 'Ogni casa su cui ti fermi perde un piano: le altrui, ma anche le tue.' },
};
export const GRANDI = {
  albergo: { n: 'Albergo', t: 'Affitto alto, e chi si ferma dorme qui: salta il giorno dopo.' },
  mercato: { n: 'Mercato coperto', t: 'Chi si ferma paga per ogni passo fatto in quel turno.' },
  benzina: { n: 'Distributore', t: 'A piedi non si paga niente, in motorino sì, in automobile il doppio.' },
  officina: { n: 'Laboratorio', t: 'Nessun affitto: ti dà una carta ogni 5 giorni, poi ogni 4, poi ogni 3.' },
};
export const DURA = 5, GR = { albergo: [0, .5, 1, 1.6], mercato: [0, .1, .19, .3], benzina: [0, .45, .9, 1.4] };
export function nuova(r, m, chi, liv, fin) {
  const M = MAPPE[m], n = chi.length, part = r.shuffle(M.N.filter(x => ['lotto', 'punti', 'edicola', 'luna'].includes(x.k)).map(x => x.i));
  const G = { m, liv, fin, gior: 1, t: r.int(0, n - 1), fase: 'inizio', usata: 0, passi: 0, via: [], dadi: [], own: Array(M.N.length).fill(-1), piani: Array(M.N.length).fill(0), tipo: {}, tr: {}, sig: {}, rin: {}, half: 0, spi: [], ev: [], vet: [],
    P: chi.map((c, i) => ({ ch: c, s: 1500, c: 1500, b: 0, sc: 0, pos: part[i], da: null, gira: 0, vei: 0, pt: 60, car: [], sp: null, bo: 0, osp: 0, notte: 0, fermo: 0, len: 0, az: [0, 0, 0, 0], out: 0 })),
    az: M.az.map((_, i) => { const p = [32, 44, 56, 38][i] + r.int(-4, 4); return { p, st: [p, p], lib: AZIONI, cau: [], nov: null, cassa: 0, cl: 0, pas: 0 }; }) };
  G.pri = G.t; for (const p of G.P) for (let k = 0; k < 2; k++) p.car.push(pesca(r)); for (const k of ['abbondia', 'miseria', r.pick(['calce', 'radice', 'iella', 'sfascio'])]) metti(G, k, r); notizia(G, r); return G;
}
export const pesca = r => { const L = IDC.filter(k => k !== 'offerta' && k !== 'scambio' && k !== 'pareggio'); return r.pick(L); };
export const ind = G => 1 + .25 * floor((G.gior - 1) / CICLO);
// nelle partite senza fine, dal giorno 41 niente più paga e affitti che crescono di un terzo ogni dieci giorni: così si arriva a una fine
export const stretta = G => G.fin ? 1 : 1.33 ** max(0, floor((G.gior - 31) / CICLO));
export const vivi = G => G.P.map((_, i) => i).filter(i => !G.P[i].out);
const ev = (G, k, o) => { G.ev.push({ k, ...o }); };
function metti(G, k, r) { const M = mappa(G), oc = new Set([...G.spi.map(s => s.pos), ...G.P.map(p => p.pos), ...Object.keys(G.tr).map(Number)]), L = M.N.filter(n => !oc.has(n.i) && !['banca', 'emporio', 'ospedale'].includes(n.k)); G.spi.push({ k, pos: r.pick(L).i }); }
// ---------- valori
export const prezzo = (G, i) => tondo(mappa(G).N[i].p * ind(G)), costoP = (G, i) => tondo(mappa(G).N[i].p * .5 * ind(G));
export const pago = (G, g, i, c) => { const s = G.P[g].sp?.k; return s === 'calce' ? tondo(c / 2) : s === 'radice' && G.own[i] < 0 ? 0 : c; };
export const valore = (G, i) => mappa(G).N[i].p * (1 + .5 * (mappa(G).N[i].k === 'grande' ? G.piani[i] : G.piani[i])) * ind(G);
export const mie = (G, g) => mappa(G).terre.filter(i => G.own[i] === g);
export const immobili = (G, g) => mie(G, g).reduce((a, i) => a + valore(G, i) * RESA, 0), titoli = (G, g) => G.P[g].az.reduce((a, n, i) => a + n * G.az[i].p, 0);
export const patrimonio = (G, g) => { const p = G.P[g]; return p.out ? 0 : round(p.s + p.c - p.b + immobili(G, g) + titoli(G, g)); };
export const fido = (G, g) => G.P[g].b ? 0 : floor((600 + immobili(G, g) * .6) / 100) * 100;
export const presidente = (G, a) => { let b = -1, m = 29; G.P.forEach((p, i) => { if (!p.out && p.az[a] > m) { m = p.az[a]; b = i; } }); return b; };
export const massimo = (G, i) => mappa(G).N[i].k === 'grande' ? MAXG : MAXL;
// affitto di una casella per chi ci si ferma: nelle vie si sommano tutti i lotti di quella via che sono della stessa persona
export function affitto(G, i, g = null, passi = 4) {
  const M = mappa(G), n = M.N[i], o = G.own[i]; if (o < 0 || o === g || G.P[o].out) return 0; let v;
  if (n.k === 'grande') { const q = n.p, l = G.piani[i], k = G.tipo[i]; v = k === 'albergo' ? q * GR.albergo[l] : k === 'mercato' ? q * GR.mercato[l] * passi : k === 'benzina' ? q * GR.benzina[l] * (g === null ? 1 : G.P[g].vei) : 0; }
  else { v = M.vie[n.v].L.reduce((a, j) => a + (G.own[j] === o ? M.N[j].p * AFF[G.piani[j]] : 0), 0); if (G.rin[n.v]?.g === o) v *= 2; if (G.sig[n.v]) v = 0; }
  if (g !== null) { if (G.P[o].osp) v = 0; const s = G.P[g].sp?.k; if (s === 'abbondia') v /= 2; if (s === 'miseria') v *= 1.5; } return tondo(v * ind(G) * stretta(G));
}
export const pedaggio = G => tondo(120 * ind(G));
// gli altri lotti della stessa via su cui, fermandosi qui, si può costruire insieme; e il costo di un piano dappertutto
export const altriLotti = (G, g, i) => { const n = mappa(G).N[i]; return n.k === 'lotto' && G.own[i] === g ? mappa(G).vie[n.v].L.filter(j => j !== i && G.own[j] === g && G.piani[j] < MAXL) : []; };
export const costoVia = (G, g, i) => [i, ...altriLotti(G, g, i)].reduce((a, j) => a + pago(G, g, j, costoP(G, j)), 0);
// ---------- strada
const avanti = (G, g, pos, da, primo) => { const p = G.P[g], V = mappa(G).N[pos].vic; if (primo && da !== null) return p.gira ? [da] : V.filter(j => j !== da); return da === null ? V : V.filter(j => j !== da); };
// tutte le strade di n passi: una transenna le accorcia
export function strade(G, g, n, pos = G.P[g].pos, da = G.P[g].da) {
  const R = []; const giu = (q, d, k, via) => { if (!k || (via.length && G.tr[q] === 'transenna')) { R.push(via); return; } for (const j of avanti(G, g, q, d, !via.length)) giu(j, q, k - 1, [...via, j]); }; giu(pos, da, n, []); return R;
}
const brutta = (G, g, via) => { let v = 0; for (const j of via) { const t = G.tr[j], s = G.spi.find(x => x.pos === j), n = mappa(G).N[j].k; if (t === 'tombino') v -= 50; if (t === 'petardo') v -= 40; if (s) v += SPIRITI[s.k].b ? 10 : -10; if (n === 'banca' || n === 'emporio') v += 1; } return v; };
// arrivi possibili: per ogni casella d'arrivo la strada migliore
export function arrivi(G, g, n) { const D = new Map(); for (const via of strade(G, g, n)) { const d = via.at(-1) ?? G.P[g].pos, b = brutta(G, g, via), v = D.get(d); if (!v || b > v.b) D.set(d, { d, via, b }); } return [...D.values()]; }
export const dadi = p => p.len ? 1 : p.vei + 1;
// distanza dalle altre caselle
export function distanze(G, da) { const N = mappa(G).N, D = Array(N.length).fill(99), Q = [da]; D[da] = 0; while (Q.length) { const i = Q.shift(); for (const j of N[i].vic) if (D[j] > D[i] + 1) { D[j] = D[i] + 1; Q.push(j); } } return D; }
// ---------- denaro
export function paga(G, g, a, n, per, r) {
  const p = G.P[g]; n = round(n); if (n <= 0) return true; let m = n; const via = q => { m -= q; };
  { const q = min(p.s, m); p.s -= q; via(q); } if (m) { const q = min(p.c, m); p.c -= q; via(q); }
  while (m > 0) { const L = p.az.map((k, i) => [i, k * G.az[i].p]).filter(x => x[1] > 0).sort((x, y) => y[1] - x[1]); if (!L.length) break; const i = L[0][0], q = min(p.az[i], ceil(m / (G.az[i].p * .9) / 10) * 10), inc = vendita(G, i, q); muoviAz(G, g, i, -q); ev(G, 'liquida', { g, az: i, n: q, s: inc }); const u = min(inc, m); via(u); p.c += inc - u; }
  while (m > 0) { const L = mie(G, g).sort((x, y) => resta(G, x) - resta(G, y)); if (!L.length) break; const i = L.find(j => valore(G, j) * RESA >= m) ?? L[0], inc = round(valore(G, i) * RESA); libera(G, i); ev(G, 'liquida', { g, i, s: inc }); const u = min(inc, m); via(u); p.s += inc - u; }
  const dato = n - m; if (a >= 0) G.P[a].s += dato; if (dato) ev(G, 'soldi', { da: g, a, n: dato, per }); if (m > 0) { fallisce(G, g); return false; } return true;
}
const resta = (G, i) => affitto(G, i);
const libera = (G, i) => { G.own[i] = -1; G.piani[i] = 0; delete G.tipo[i]; };
const da = (G, g, n, per, a = -1) => { G.P[g].s += round(n); ev(G, 'soldi', { da: a, a: g, n: round(n), per }); };
function fallisce(G, g) { const p = G.P[g]; p.out = G.gior; p.s = p.c = p.b = 0; for (const i of mie(G, g)) libera(G, i); p.az.forEach((n, i) => { G.az[i].lib += n; p.az[i] = 0; }); if (p.sp) p.sp = null; ev(G, 'fallisce', { g }); }
// ---------- borsa: chi compra fa salire, chi vende fa scendere, e si paga il prezzo già mosso
export const costoAz = (G, i, n) => ceil(n * G.az[i].p * (1 + SCATTO) ** (n / 10) * 1.01), vendita = (G, i, n) => floor(n * G.az[i].p / (1 + SCATTO) ** (n / 10) * .99);
const causa = (a, t, d) => { const c = a.cau.find(x => x.t === t && x.oggi); if (c) c.d += d; else { a.cau.push({ t, d, oggi: 1 }); if (a.cau.length > 6) a.cau.shift(); } };
function muoviAz(G, g, i, n) { const a = G.az[i], f = (1 + SCATTO) ** (n / 10); a.p = max(4, a.p * f); G.P[g].az[i] += n; a.lib -= n; causa(a, (n > 0 ? 'c' : 'v') + g, f - 1); a.st[a.st.length - 1] = a.p; }
export function notizia(G, r, solo) { const L = G.az.map((_, i) => i).filter(i => !G.az[i].nov); if (!L.length) return; const i = r.pick(L), su = r() < .55, k = r.int(0, 1); G.az[i].nov = { su, k, g: 3 }; ev(G, 'notizia', { az: i, su, x: k, solo }); }
function notte(G, r) {
  for (const a of G.az) {
    a.cau = a.cau.filter(c => c.oggi).map(c => ({ ...c, oggi: 0 })); let d = 0; const c = (t, v) => { if (Math.abs(v) > .0005) { causa(a, t, v); d += v; } };
    if (a.nov) { c('n', (a.nov.su ? 1 : -1) * .05); if (!--a.nov.g) a.nov = null; } c('p', a.pas * .005 + a.cl * .03); c('u', (r() - .5) * .04); a.pas = a.cl = 0; a.p = min(400, max(4, a.p * (1 + max(-.12, min(.12, d))))); a.st.push(a.p); if (a.st.length > 24) a.st.shift(); }
  for (const k of ['sig', 'rin']) for (const v in G[k]) if (!--G[k][v].d) delete G[k][v]; if (G.half) G.half--;
  while (G.spi.length + G.P.filter(p => p.sp).length < 3 + (G.P.length > 3 ? 1 : 0)) { const L = Object.keys(SPIRITI).filter(k => !G.spi.some(s => s.k === k) && !G.P.some(p => p.sp?.k === k)), b = G.spi.filter(s => SPIRITI[s.k].b).length + G.P.filter(p => p.sp && SPIRITI[p.sp.k].b).length, U = L.filter(k => SPIRITI[k].b === (b < 2 ? 1 : 0)); metti(G, r.pick(U.length ? U : L), r); }
  G.gior++;
  if (G.gior % CICLO === 1) { const x = stretta(G) > 1 ? 0 : round(PAGA * ind(G)); ev(G, 'paga', { n: x, ind: ind(G), str: stretta(G) }); for (const g of vivi(G)) { const p = G.P[g]; p.s += x; const it = p.b ? 0 : round(p.c * INT), dv = round(p.az.reduce((a, n, i) => a + n * (G.az[i].p * .04 + G.az[i].cassa / AZIONI), 0)); p.c += it + dv; ev(G, 'mese', { g, paga: x, it, dv }); } for (const a of G.az) a.cassa = 0; }
  for (const i of mappa(G).terre) if (G.tipo[i] === 'officina' && G.gior % [9, 5, 4, 3][G.piani[i]] === 0) { const g = G.own[i]; if (g >= 0 && G.P[g].car.length < MANO) { const k = pesca(r); G.P[g].car.push(k); ev(G, 'regalo', { g, c: k, i }); } }
  for (const g of vivi(G)) { const p = G.P[g]; p.pt += 5; if (p.b && G.gior >= p.sc) { const n = p.b; p.b = 0; paga(G, g, -1, n, 'prestito', r); } }
  if (G.gior % 3 === 1) notizia(G, r); ev(G, 'giorno', { n: G.gior });
}
// ---------- effetti
export function ferito(G, g, i, k) { const p = G.P[g], v = p.vei; p.vei = 0; p.bo = 0; p.osp = 2; p.pos = mappa(G).osp; p.da = null; p.gira = 0; ev(G, 'ospedale', { g, da: i, per: k, vei: v }); G.via = []; }
function attacca(G, g, k, r) { const p = G.P[g], n = tondo(150 * ind(G)); if (p.sp) { const v = p.sp.k; p.sp = null; if (v !== k) ev(G, 'lascia', { g, s: v }); } p.sp = { k, g: DURA }; ev(G, 'spirito', { g, s: k }); if (k === 'abbondia') da(G, g, n, 'abbondia'); if (k === 'miseria') { const q = min(n, p.s); p.s -= q; if (q) ev(G, 'soldi', { da: g, a: -1, n: q, per: 'miseria' }); } if (k === 'iella' && p.car.length) { const c = p.car.splice(r.int(0, p.car.length - 1), 1)[0]; ev(G, 'persa', { g, c }); } }
const scambia = (p, id) => { const j = p.car.indexOf(id); if (j < 0) return false; p.car.splice(j, 1); return true; };
// che cosa si può scegliere per una carta: elenco vuoto = ora non serve
export function bersagli(G, g, id) {
  const M = mappa(G), p = G.P[g], q = p.pos, o = G.own[q], altri = vivi(G).filter(i => i !== g), D = () => distanze(G, q), via = v => M.vie[v].L;
  switch (CARTE[id].x) {
    case 'num': return p.len ? [] : [1, 2, 3, 4, 5, 6]; case 'nodo': { const d = D(), oc = new Set([...vivi(G).map(i => G.P[i].pos), ...G.spi.map(s => s.pos)]); return M.N.filter(n => d[n.i] <= 7 && d[n.i] && !G.tr[n.i] && !oc.has(n.i) && n.k !== 'ospedale').map(n => n.i); }
    case '': { const d = D(); return p.bo || Object.keys(G.tr).some(i => d[i] <= 8) ? [0] : []; } case 'altri': return altri.filter(i => id === 'mano' ? G.P[i].car.length : id === 'lumaca' ? !G.P[i].len : id === 'pareggio' ? G.P[i].s > p.s : true);
    case 'tutti': return id === 'dietro' ? vivi(G).filter(i => G.P[i].da !== null && !G.P[i].gira) : vivi(G).filter(i => !G.P[i].osp && !G.P[i].fermo); case 'qui': return M.N[q].k === 'lotto' && o >= 0 && o !== g && p.s >= round(valore(G, q)) ? [q] : [];
    case 'mio': return M.N[q].k === 'lotto' && o >= 0 && o !== g ? mie(G, g).filter(i => M.N[i].k === 'lotto') : []; case 'casa': return M.terre.filter(i => G.own[i] >= 0 && G.own[i] !== g && G.piani[i] > (M.N[i].k === 'grande' ? 1 : 0)); case 'miacasa': return mie(G, g).filter(i => G.piani[i] < massimo(G, i));
    case 'via': return M.vie.map((_, v) => v).filter(v => !G.sig[v] && via(v).some(i => G.own[i] >= 0 && G.own[i] !== g)); case 'miavia': return M.vie.map((_, v) => v).filter(v => !G.rin[v] && !G.sig[v] && via(v).some(i => G.own[i] === g));
    case 'spirito': return G.spi.map((_, i) => i); case 'spiritato': return vivi(G).filter(i => G.P[i].sp); case 'az': return G.az.map((_, i) => i); default: return [];
  }
}
function usa(G, g, id, x, r) {
  const p = G.P[g]; if (G.usata || !bersagli(G, g, id).includes(x) || !scambia(p, id)) return false; G.usata = 1; ev(G, 'carta', { g, c: id, x }); const M = mappa(G);
  if (id === 'pilota') { G.dadi = [x]; G.fisso = 1; lancio(G, x); } else if (id === 'transenna' || id === 'tombino' || id === 'petardo') G.tr[x] = id;
  else if (id === 'scopa') { const d = distanze(G, p.pos); for (const i in G.tr) if (d[i] <= 8) delete G.tr[i]; p.bo = 0; } else if (id === 'lumaca') G.P[x].len = 3;
  else if (id === 'sosta') { if (x === g) { G.passi = 0; G.via = []; G.fase = 'arrivo'; } else G.P[x].fermo = 1; } else if (id === 'dietro') G.P[x].gira = 1;
  else if (id === 'offerta') { const o = G.own[x], n = round(valore(G, x)); p.s -= n; G.P[o].s += n; ev(G, 'soldi', { da: g, a: o, n, per: 'offerta' }); G.own[x] = g; } else if (id === 'scambio') { const q = p.pos, o = G.own[q]; G.own[q] = g; G.own[x] = o; }
  else if (id === 'ruspa') G.piani[x]--; else if (id === 'cantiere') G.piani[x]++; else if (id === 'sigilli') { G.sig[x] = { d: 4, g }; delete G.rin[x]; } else if (id === 'rincaro') G.rin[x] = { d: 4, g };
  else if (id === 'invito') { const s = G.spi.splice(x, 1)[0]; attacca(G, g, s.k, r); } else if (id === 'congedo') { const s = G.P[x].sp.k; G.P[x].sp = null; ev(G, 'lascia', { g: x, s }); }
  else if (id === 'rialzo' || id === 'ribasso') { const a = G.az[x], f = id === 'rialzo' ? 1.1 : 1 / 1.1; a.p = max(4, a.p * f); a.st[a.st.length - 1] = a.p; causa(a, 'k' + g, f - 1); }
  else if (id === 'fisco') paga(G, x, -1, (G.P[x].s + G.P[x].c) * .15, 'fisco', r); else if (id === 'pareggio') { const t = p.s + G.P[x].s, m = floor(t / 2), n = G.P[x].s - m; G.P[x].s = m; p.s = t - m; ev(G, 'soldi', { da: x, a: g, n, per: 'pareggio' }); }
  else if (id === 'mano') { const q = G.P[x].car, c = q.splice(r.int(0, q.length - 1), 1)[0]; if (p.car.length < MANO) p.car.push(c); ev(G, 'rubata', { g, a: x, c }); } return true;
}
function lancio(G, n) { const A = arrivi(G, G.t, n); G.passi = n; if (A.length === 1) { G.via = [...A[0].via]; G.fase = 'muovi'; } else { G.fase = 'dove'; G.n = n; } }
// ---------- ciò che avviene da solo. Restituisce false se tocca scegliere
export const AUTO = ['inizio', 'muovi', 'arrivo', 'fine', 'notte'];
export function passo(G, r) {
  const g = G.t, p = G.P[g];
  if (G.fase === 'inizio') {
    G.usata = 0; G.fisso = 0; G.dadi = []; G.passi = 0; G.via = []; if (p.out) { G.fase = 'fine'; return true; } ev(G, 'turno', { g }); if (p.osp) { p.osp--; ev(G, 'salta', { g, per: 'osp' }); G.fase = 'fine'; return true; } if (p.notte) { p.notte = 0; ev(G, 'salta', { g, per: 'notte' }); G.fase = 'fine'; return true; }
    if (p.fermo) { p.fermo = 0; ev(G, 'salta', { g, per: 'fermo' }); G.fase = 'arrivo'; return true; } G.fase = 'turno'; return true;
  }
  if (G.fase === 'muovi') {
    if (!G.via.length) { G.fase = 'arrivo'; return true; } const j = G.via.shift(), n = mappa(G).N[j]; p.da = p.pos; p.pos = j; p.gira = 0; ev(G, 'passo', { g, i: j });
    if (p.bo) { const o = vivi(G).find(i => i !== g && G.P[i].pos === j && !G.P[i].osp && !G.P[i].bo); if (o !== undefined) { G.P[o].bo = p.bo; p.bo = 0; ev(G, 'passata', { g, a: o }); } else if (!--p.bo) { ev(G, 'scoppio', { g, i: j }); if (n.k === 'lotto' && G.piani[j]) G.piani[j]--; ferito(G, g, j, 'petardo'); G.fase = 'fine'; return true; } }
    const si = G.spi.findIndex(s => s.pos === j); if (si >= 0) { const s = G.spi.splice(si, 1)[0]; attacca(G, g, s.k, r); }
    const t = G.tr[j]; if (t) { delete G.tr[j]; ev(G, 'trappola', { g, i: j, c: t }); if (t === 'transenna') { G.passi -= G.via.length; G.via = []; } else if (t === 'petardo') p.bo = 18; else { ferito(G, g, j, 'tombino'); G.fase = 'fine'; return true; } }
    if (n.k === 'azienda' && G.via.length) G.az[n.a].pas++; if (n.k === 'banca') { G.fase = 'banca'; return true; } if (n.k === 'emporio') { G.fase = 'emporio'; const L = IDC.slice(); G.vet = r.shuffle(L).slice(0, 5); return true; } return true;
  }
  if (G.fase === 'arrivo') { arrivo(G, r); return true; }
  if (G.fase === 'fine') {
    if (!p.out) { if (p.len) p.len--; if (p.sp && !--p.sp.g) { ev(G, 'lascia', { g, s: p.sp.k }); p.sp = null; } }
    if (vivi(G).length < 2 || G.P[0].out) { G.fase = 'finita'; return true; } G.t = (g + 1) % G.P.length; if (G.t === G.pri) { G.fase = 'notte'; return true; } G.fase = 'inizio'; return true;
  }
  if (G.fase === 'notte') { if (G.fin && G.gior >= G.fin) { G.fase = 'finita'; return true; } notte(G, r); G.fase = vivi(G).length < 2 || G.P[0].out ? 'finita' : 'inizio'; return true; }
  return false;
}
function arrivo(G, r) {
  const g = G.t, p = G.P[g], i = p.pos, n = mappa(G).N[i], o = G.own[i], sp = p.sp?.k; G.fase = 'fine'; ev(G, 'arriva', { g, i });
  if (n.p) {
    if (sp === 'sfascio' && G.piani[i] > (n.k === 'grande' ? 1 : 0)) { G.piani[i]--; ev(G, 'crolla', { g, i }); } if (sp === 'calce' && o === g && G.piani[i] < massimo(G, i)) { G.piani[i]++; ev(G, 'cresce', { g, i, gratis: 1 }); }
    if (o < 0 || o === g) { const c = pago(G, g, i, o < 0 ? prezzo(G, i) : costoP(G, i)); if (o === g && G.piani[i] >= massimo(G, i)) return; if (sp === 'iella') { ev(G, 'iella', { g, i }); return; } if (p.s < c) { ev(G, 'corto', { g, i, n: c }); return; } G.fase = 'lotto'; G.costo = c; return; }
    const a = affitto(G, i, g, G.passi); if (!a) { ev(G, 'gratis', { g, i, a: o }); return; } G.due = a; if (p.car.includes('salva')) { G.fase = 'affitto'; return; } riscuote(G, r); return;
  }
  if (n.k === 'azienda') { const a = G.az[n.a], pr = presidente(G, n.a), c = pedaggio(G); a.cl++; if (pr === g) { ev(G, 'cliente', { g, az: n.a, pr }); return; } if (paga(G, g, -1, c, 'azienda', r)) { const q = pr >= 0 ? c / 2 : 0; if (q) da(G, pr, q, 'presidente'); a.cassa += c - q; ev(G, 'cliente', { g, az: n.a, pr }); } }
  else if (n.k === 'punti') { p.pt += 40; ev(G, 'punti', { g, n: 40 }); } else if (n.k === 'luna') G.fase = 'gioco'; else if (n.k === 'emporio') { if (p.car.length < MANO) { const c = pesca(r); p.car.push(c); ev(G, 'regalo', { g, c, i }); } else { p.pt += 20; ev(G, 'punti', { g, n: 20 }); } }
  else if (n.k === 'edicola') edicola(G, g, r);
}
function riscuote(G, r) { const g = G.t, i = G.P[g].pos, o = G.own[i]; if (paga(G, g, o, G.due, 'affitto', r) && G.tipo[i] === 'albergo') { G.P[g].notte = 1; ev(G, 'dorme', { g, i }); } G.fase = 'fine'; }
export const FATTI = ['notizia', 'notizia', 'festa', 'bonus', 'bufera', 'concorso', 'multa'];
function edicola(G, g, r) {
  const k = r.pick(FATTI), M = mappa(G); if (k === 'notizia' && G.az.some(a => !a.nov)) return notizia(G, r, g);
  if (k === 'festa') { const L = M.vie.map((_, v) => v).filter(v => !G.sig[v] && !G.rin[v] && M.vie[v].L.some(i => G.own[i] >= 0)); if (L.length) { const v = r.pick(L), c = {}; M.vie[v].L.forEach(i => { if (G.own[i] >= 0) c[G.own[i]] = (c[G.own[i]] || 0) + 1; }); const o = +Object.keys(c).sort((a, b) => c[b] - c[a])[0]; G.rin[v] = { d: 4, g: o }; ev(G, 'fatto', { g, f: 'festa', v, a: o }); return; } }
  if (k === 'bufera') { const L = M.terre.filter(i => G.own[i] >= 0 && M.N[i].k === 'lotto' && G.piani[i]).sort((a, b) => G.piani[b] - G.piani[a]); if (L.length) { G.piani[L[0]]--; ev(G, 'fatto', { g, f: 'bufera', i: L[0] }); return; } }
  if (k === 'multa' && G.P[g].vei) { ev(G, 'fatto', { g, f: 'multa' }); paga(G, g, -1, 80 * ind(G) * G.P[g].vei, 'multa', r); return; } if (k === 'concorso') { G.P[g].pt += 30; ev(G, 'fatto', { g, f: 'concorso' }); return; }
  ev(G, 'fatto', { g, f: 'bonus' }); da(G, g, 100 * ind(G), 'bonus');
}
// ---------- scelte
export function azione(G, a, v, r) {
  const g = G.t, p = G.P[g], f = G.fase;
  if (f === 'turno') {
    if (a === 'carta') return usa(G, g, v[0], v[1], r); if (a === 'compra') { const [i, n] = v, c = costoAz(G, i, n); if (n < 10 || n > G.az[i].lib || c > p.c) return false; p.c -= c; muoviAz(G, g, i, n); ev(G, 'borsa', { g, az: i, n, s: c }); return true; }
    if (a === 'vendi') { const [i, n] = v; if (n < 10 || n > p.az[i]) return false; const c = vendita(G, i, n); p.c += c; muoviAz(G, g, i, -n); ev(G, 'borsa', { g, az: i, n: -n, s: c }); return true; }
    if (a === 'tira') { const n = max(1, min(dadi(p), v)); if (p.len) { G.dadi = []; lancio(G, 1); } else { G.dadi = Array.from({ length: n }, () => r.int(1, 6)); ev(G, 'dadi', { g, d: [...G.dadi] }); lancio(G, G.dadi.reduce((x, y) => x + y, 0)); } return true; } return false;
  }
  if (f === 'dove' && a === 'vai') { const x = arrivi(G, g, G.n).find(q => q.d === v); if (!x) return false; G.via = [...x.via]; G.fase = 'muovi'; return true; }
  if (f === 'banca') { if (a === 'conto') { const t = p.s + p.c; v = max(0, min(t, round(v))); if (v !== p.c) ev(G, 'conto', { g, n: v - p.c }); p.c = v; p.s = t - v; return true; } if (a === 'presta') { v = min(v, fido(G, g)); if (v < 100) return false; p.b = round(v * 1.1); p.sc = G.gior + 15; p.s += v; ev(G, 'prestito', { g, n: v }); return true; } if (a === 'rendi') { if (!p.b || p.s + p.c < p.b) return false; const n = p.b; p.b = 0; paga(G, g, -1, n, 'prestito', r); return true; } if (a === 'ok') { G.fase = 'muovi'; return true; } return false; }
  if (f === 'emporio') { if (a === 'prendi') { const c = CARTE[v].c; if (!G.vet.includes(v) || p.pt < c || p.car.length >= MANO) return false; p.pt -= c; p.car.push(v); G.vet = G.vet.filter(x => x !== v); ev(G, 'presa', { g, c: v }); return true; } if (a === 'veicolo') { if (v <= p.vei || p.pt < costoVei(p, v)) return false; p.pt -= costoVei(p, v); p.vei = v; ev(G, 'veicolo', { g, v }); return true; } if (a === 'butta') { return scambia(p, v); } if (a === 'ok') { G.fase = 'muovi'; return true; } return false; }
  if (f === 'lotto') {
    const i = p.pos, n = mappa(G).N[i]; if (a === 'no') { G.fase = 'fine'; ev(G, 'lascia_', { g, i }); return true; } if (a === 'via') { const L = altriLotti(G, g, i), c = costoVia(G, g, i); if (!L.length || p.s < c) return false; p.s -= c; if (c) ev(G, 'soldi', { da: g, a: -1, n: c, per: 'piano' }); for (const j of [i, ...L]) { G.piani[j]++; ev(G, 'cresce', { g, i: j }); } G.fase = 'fine'; return true; }
    if (a !== 'si') return false; if (G.own[i] === g) { p.s -= G.costo; if (G.costo) ev(G, 'soldi', { da: g, a: -1, n: G.costo, per: 'piano' }); G.piani[i]++; ev(G, 'cresce', { g, i }); G.fase = 'fine'; return true; }
    p.s -= G.costo; if (G.costo) ev(G, 'soldi', { da: g, a: -1, n: G.costo, per: 'lotto' }); G.own[i] = g; ev(G, 'compra', { g, i, n: G.costo }); G.fase = n.k === 'grande' ? 'grande' : 'fine'; return true;
  }
  if (f === 'grande' && a === 'tipo' && GRANDI[v]) { const i = p.pos; G.tipo[i] = v; G.piani[i] = 1; ev(G, 'cresce', { g, i, tipo: v }); G.fase = 'fine'; return true; }
  if (f === 'affitto') { if (a === 'salva' && scambia(p, 'salva')) { ev(G, 'carta', { g, c: 'salva' }); G.fase = 'fine'; return true; } if (a === 'paga') { riscuote(G, r); return true; } return false; }
  if (f === 'gioco' && a === 'punti') { v = max(0, min(100, round(v))); p.pt += v; ev(G, 'punti', { g, n: v, gioco: 1 }); G.fase = 'fine'; return true; }
  return false;
}
