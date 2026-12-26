// L'altro comando. Usa solo ciò che vede (s._.L, e.vis) e ciò che ricorda di avere visto (s.mem), e gli stessi ordini di chi gioca:
// niente ferro in più, niente squadre più forti, niente nebbia tolta. I livelli cambiano quanto pensa, non quanto ha.
import { LX, LY, N, BOSCO, casella, COMANDO } from './mappa.js';
import { U, E, SQUADRE, TETTO, cl, dist, distB, chi, produci, perche, costruisci, percheNo, ordina, attacca, ferma, terr, quante, forza, valore, passo, prepara, TREGUA } from './regole.js';
const { hypot, min, max, abs, floor } = Math;
export const LIV = {
  facile: { ogni: 3, miniere: 2, contro: 0, onda: 4, prudenza: 0, ritira: 0, difende: 5, caserme: 1, incursioni: 0, ripara: 0, mira: 0, postazioni: 0, prima: 120, ozio: .45 },
  medio: { ogni: 2, miniere: 3, contro: 1, onda: 6, prudenza: 1.1, ritira: .8, difende: 7, caserme: 1, incursioni: 0, ripara: 0, mira: 0, postazioni: 1, prima: 150, ozio: .2 },
  difficile: { ogni: 1.2, miniere: 3, contro: 1, onda: 6, prudenza: 1.5, ritira: .8, difende: 8, caserme: 1, incursioni: 1, ripara: 1, mira: 1, postazioni: 1, prima: 110, ozio: 0, prova: 1, soglia: 60, piu: 2 },
};
// ---------- come finirebbe uno scontro: A va contro B che aspetta ----------
// restituisce quanto valore resta alle due parti. Chi tira più lontano comincia prima, chi deve montare il pezzo comincia dopo
export function stima(A, B, secondi = 45) {
  const P = [A, B].map((L, q) => L.map(e => { const d = U[e.k] || E[e.k]; return { k: e.k, c: cl(e), hp: e.hp, m: d.hp, v: d.c || 500, d: d.d, por: d.por || 0, in: (q ? 0 : d.monta || 0), cop: e.cop ? .5 : 1, vol: d.volo ? .55 : 1 }; })); const D0 = 5;
  for (let t = 0; t < secondi; t++) { const dd = max(1, D0 - t * .8), C = [[], []]; for (const q of [0, 1]) for (const e of P[q]) if (e.hp > 0 && e.d && e.por >= dd && t >= e.in + (e.por < D0 ? 0 : 0)) { let b = null, bv = 0; for (const o of P[1 - q]) { if (o.hp <= 0) continue; const v = (e.d[o.c] || 0) / (40 + o.hp) * (o.c === 'edificio' && o.k !== 'postazione' ? .1 : 1); if (v > bv) { bv = v; b = o; } } if (b) C[q].push([b, e.d[b.c] * e.vol * b.cop]); } if (!C[0].length && !C[1].length && t > 6) break; for (const L of C) for (const [o, d] of L) o.hp -= d; if (!P[0].some(e => e.hp > 0) || !P[1].some(e => e.hp > 0)) break; }
  return P.map(L => L.reduce((a, e) => a + (e.hp > 0 ? e.v * e.hp / e.m : 0), 0));
}
const val = L => L.reduce((a, e) => a + (U[e.k] || E[e.k]).c * e.hp / (U[e.k] || E[e.k]).hp, 0), centro = L => [L.reduce((a, e) => a + e.x, 0) / L.length, L.reduce((a, e) => a + e.y, 0) / L.length], vicino = (L, x, y, r) => L.filter(e => hypot(e.x - x, e.y - y) < r);

export function nuovaMente(q, liv) { return { q, liv, t: 1 + q * .3, st: 'raduno', ber: 0, onda: 0, inc: 0, tot: {}, caduti: 0, ult: 0 }; }
export function pensa(s, I, dt) {
  const J = lavori.get(I); if (J && !J.fatto) avanza(J, 40); if ((I.t -= dt) > 0 || s.esito !== null) return; const K = LIV[I.liv]; I.t = K.ogni; const C = occhi(s, I, K); economia(s, I, K, C); esercito(s, I, K, C);
}
// ---------- provare prima di fare ----------
// Il calcolatore si gioca in testa lo scontro, con le stesse regole, partendo solo da ciò che ha visto: un pezzetto alla volta, per non fermare il telefono
const lavori = new WeakMap(), copia = o => JSON.parse(JSON.stringify(o));
function scena(s, I, C, extra) { // il campo come lo conosce lui
  const q = C.q, S = C.mie.map(copia), B = C.casa.map(b => ({ ...copia(b), coda: [], att: 1e6, cam: 0 })), agg = (e, k) => S.push({ id: e.id, q: 1 - q, k, x: e.x, y: e.y, a: 0, ta: 0, hp: e.hp, via: [], corsa: 0, vm: 0, mira: 0, bers: 0, ric: 0, fer: 3, vel: 0, col: -99, sv: -99, px: e.x, py: e.y });
  for (const e of C.ne) agg(e, e.k); for (const b of C.ed) if (b.w) B.push({ id: b.id, q: 1 - q, k: b.k, x: b.x, y: b.y, w: b.w, h: b.h, hp: b.hp, pr: 1, coda: [], pt: 0, ric: 0, a: 0, col: -99, att: 1e6, g: s.m.D.findIndex(d => d.x === b.x && d.y === b.y) }); let n = 1e6; for (const k of extra) { const i = n - 1e6; agg({ id: ++n, x: C.altro[0] + ((i % 5) - 2) * 1.1, y: C.altro[1] + (q ? -1 : 1) * (3 + floor(i / 5) * 1.1), hp: U[k].hp }, k); }
  for (const p of [0, 1]) if (!B.some(b => b.q === p && b.k === 'comando')) B.push({ id: ++n, q: p, k: 'comando', x: COMANDO[p][0], y: COMANDO[p][1], w: 2, h: 1, hp: 1500, pr: 1, coda: [], pt: 0, ric: 0, a: 0, col: -99 });
  const z = { t: s.t, n: n + 1, m: s.m, F: [0, 0], S, B, G: [], mem: [{}, {}], esito: null, conto: copia(s.conto), storia: [], R: s.R }; prepara(z); return z;
}
const bene = (z, q) => { const v = p => z.S.reduce((a, e) => a + (e.q === p ? U[e.k].c * (.35 + .65 * e.hp / U[e.k].hp) : 0), 0) + z.B.reduce((a, b) => a + (b.q === p ? (b.k === 'comando' ? 1500 : E[b.k].c * 1.5) * b.hp / E[b.k].hp : 0), 0); return v(q) - v(1 - q); };
function avanza(J, n) { while (n > 0 && J.i < J.V.length) { const v = J.V[J.i], z = v.z ||= v.fai(); if (v.p === undefined) { v.p = 0; v.b0 = bene(z, J.q); } const k = min(n, v.max - v.p); for (let i = 0; i < k && z.esito === null; i++) { passo(z); if (v.ogni) v.ogni(z, v.p + i); } n -= k; v.p += k; if (v.p >= v.max || z.esito !== null) { v.voto = bene(z, J.q) - v.b0 + (z.esito === J.q ? 3000 : z.esito === 1 - J.q ? -3000 : 0); v.z = null; J.i++; } } if (J.i >= J.V.length) J.fatto = 1; }
// chi difende accorre: gli altri vanno verso il punto attaccato
function contro(z, q, x, y) { const L = z.S.filter(e => e.q !== q).map(e => e.id); if (L.length) ordina(z, 1 - q, L, [[x, y]]); }
// quello che sa in questo momento
function occhi(s, I, K) {
  const q = I.q, mie = s.S.filter(e => e.q === q && e.k !== 'camion'), M = s.mem[q], ne = [], ed = [];
  for (const id in M) { const o = M[id], v = chi(s, +id), viva = v && v.vis && o.t > s.t - 1; const e = { ...o, id: +id, ora: !!viva, hp: o.hp }; if (o.w) ed.push(e); else if (o.k !== 'camion') { if (o.t > s.t - 45) ne.push(e); } else if (o.t > s.t - 12) ed.push(e); }
  for (const e of ne) e.cop = s.m.T[casella(e.x, e.y)] === BOSCO; for (const e of ne) if (!I.tot[e.id]) I.tot[e.id] = [e.k, 0]; for (const e of ne) I.tot[e.id][1] = s.t;
  const casa = s.B.filter(b => b.q === q), com = COMANDO[q], altro = COMANDO[1 - q]; return { q, mie, ne, ed, casa, com, altro };
}
// ---------- ferro, edifici, squadre ----------
function economia(s, I, K, C) {
  const { q, casa, ne, com } = C, F = () => s.F[q], ha = k => casa.filter(b => b.k === k), attive = ha('miniera').filter(b => s.m.D[b.g].resta > 60), min_ = s.t / 60; if (K.ozio && ((s.t * 7.3 + q * 3) % 10) / 10 < K.ozio) return;
  let serba = 0; const pericolo = ne.some(e => e.ora && casa.some(b => distB(e, b) < 7));
  const libere = s.m.P.filter(p => p.q === q && !s.B.some(b => abs(b.x - p.x) < 2 && abs(b.y - p.y) < 2)), base = libere.filter(p => abs(p.y - com[1]) < 6).sort((a, b) => abs(b.y - 13) - abs(a.y - 13));
  const vuole = (k, L) => { for (const p of L) { const w = percheNo(s, q, k, p.x, p.y); if (!w) return costruisci(s, q, k, p.x, p.y); if (w.startsWith('Il ferro')) { serba = max(serba, E[k].c); return false; } } return false; };
  if (!ha('caserma').length) vuole('caserma', base);
  // miniere: la più vicina a casa e meno esposta; quante, dipende dal livello e dal tempo
  const voglio = min(K.miniere, 2 + floor(min_ / (K.miniere > 3 ? 2 : 2.5))); if (attive.length < voglio && !pericolo) { const D = s.m.D.filter(d => d.resta > 60 && !s.B.some(b => b.x === d.x && b.y === d.y)).map(d => { const dc = hypot(d.x - com[0], d.y - com[1]), g = ne.concat(C.ed.filter(b => b.k === 'postazione')).filter(e => hypot(e.x - d.x, e.y - d.y) < 6).length; return [dc + g * 6 - d.c * 1.5, d]; }).filter(d => d[0] < 17).sort((a, b) => a[0] - b[0]).map(d => d[1]); const primaOff = !ha('officina').length && attive.length >= 2; if (attive.length < 2 && min_ > 2) serba = E.miniera.c; if (!primaOff || min_ > 4) { vuole('miniera', D); const m = D[0]; I.apri = m && percheNo(s, q, 'miniera', m.x, m.y).startsWith('Troppo') ? [m.x, m.y] : null; } } else I.apri = null;
  if (attive.length >= 2 || min_ > 2.5) { if (!ha('officina').length) vuole('officina', base); else if (K.caserme > 1 && F() > 260 && min_ > 4 && ha('caserma').length + ha('officina').length < 3) vuole(ha('caserma').length < 2 && min_ < 8 ? 'caserma' : 'officina', base); }
  if (K.postazioni && min_ > 3.5 && ha('postazione').length < (K.postazioni + (min_ > 7 ? 1 : 0)) && ha('officina').length && F() > 200) { const esp = libere.filter(p => abs(p.y - com[1]) >= 6); vuole('postazione', [...esp, ...base.filter(p => abs(p.y - 13) < 7)]); }
  // squadre: quelle che rendono di più contro ciò che ha visto, senza fare tutto di un tipo
  const S0 = {}; for (const k of SQUADRE) S0[k] = 0; for (const e of C.mie) S0[e.k]++; for (const b of casa) for (const k of b.coda) S0[k]++;
  if (F() - serba < 50) return; const V = {}; let tv = 0; for (const id in I.tot) { const [k, t] = I.tot[id]; if (!chi(s, +id) && s.t - t > 5 && !s.mem[q][id]) { if (s.t - t > 60) { delete I.tot[id]; continue; } } const w = 1 / (1 + (s.t - t) / 60); V[k] = (V[k] || 0) + w; tv += w; }
  const base_ = K.mix || { fanteria: 1.15, controcarro: .8, autoblindo: .55, carro: 1.25, obice: .75 }, tot = SQUADRE.reduce((a, k) => a + S0[k], 0) || 1; let L = SQUADRE.map(k => { let v = base_[k]; if (K.contro && tv > .5) { let u = 0; for (const o in V) { const mio = U[k].d[U[o].cl] / U[o].hp * U[o].c, suo = U[o].d[U[k].cl] / U[k].hp * U[k].c; u += V[o] / tv * Math.log((mio + .4) / (suo + .4)); } v *= Math.exp(u * .45 * K.contro * (k === 'obice' ? .5 : 1)); } if (K.contro && k === 'obice') v *= C.ed.some(b => b.k === 'postazione') ? 1.8 : S0.obice ? .6 : 1; v *= 1.6 / (1 + S0[k] / tot * 4); if (k === 'autoblindo' && S0[k] >= 3) v *= .3; if (k === 'obice' && (S0[k] >= 3 || tot < 4)) v *= .2; return [v, k]; }).sort((a, b) => b[0] - a[0]);
  if (!K.contro) L = [[1, ['fanteria', 'carro', 'fanteria', 'controcarro', 'autoblindo'][quante(s, q) % 5]], [0, 'fanteria']];
  for (const [v, k] of L) { const w = perche(s, q, k); if (!w) { if (F() - serba >= U[k].c) { const P = s.B.filter(b => b.q === q && b.k === U[k].da && b.pr >= 1).sort((a, b) => a.coda.length - b.coda.length)[0]; if (P.coda.length < 2) { produci(s, q, k); break; } } } else if (w.startsWith('Il ferro') && v > L[0][0] * .75 && K.contro) return; }
}
// ---------- esercito ----------
function pericoli(s, C) { const X = new Float64Array(N); let n = 0; for (const e of [...C.ne.filter(e => e.k !== 'autoblindo'), ...C.ed.filter(b => b.k === 'postazione')]) { n++; const r = (U[e.k] || E[e.k]).por > 6 ? 3 : 5; for (let i = 0; i < N; i++) { const d = hypot(i % LX + .5 - e.x, floor(i / LX) + .5 - e.y); if (d < r) X[i] += (1 - d / r) * (e.w ? 5 : 2.5); } } return n ? X : null; }
function esercito(s, I, K, C) {
  const { q, mie, ne, ed, casa, com, altro } = C; if (!mie.length) { I.st = 'raduno'; return; } const v = q ? 1 : -1; let L = mie;
  // chi è malconcio torna a rimettersi in sesto
  if (K.ripara) { const via = mie.filter(e => e.hp < U[e.k].hp * .32 && U[e.k].c >= 90 && s.t - e.col < 6 && !e.casa && dist(e, { x: com[0], y: com[1] }) > 6); for (const e of via) { e.casa = 1; ordina(s, q, [e.id], [[com[0] + (e.id % 2 ? 2 : -2), com[1] - v * -3]], { corsa: 1 }); } for (const e of mie) if (e.casa && (e.hp > U[e.k].hp * .85)) e.casa = 0; L = L.filter(e => !e.casa); }
  if (I.apri) { let e = chi(s, I.pion); if (!e || e.q !== q) { e = L.filter(e => e.k === 'fanteria' || e.k === 'autoblindo').sort((a, b) => hypot(a.x - I.apri[0], a.y - I.apri[1]) - hypot(b.x - I.apri[0], b.y - I.apri[1]))[0] || L[0]; I.pion = e?.id; } if (e && hypot(e.x - I.apri[0], e.y - I.apri[1]) > 3.2) { if (!e.via.length || I.pd !== I.apri.join()) { ordina(s, q, [e.id], [[I.apri[0] + (I.apri[0] < 9 ? 2 : -2), I.apri[1]]]); I.pd = I.apri.join(); } } L = L.filter(o => o !== e); } else I.pion = 0;
  // incursioni: gli autoblindo cercano camion e miniere lasciate sole
  if (K.incursioni && s.t > 100) { const A = L.filter(e => e.k === 'autoblindo'); if (A.length) { incursione(s, I, C, A); if (I.inc) L = L.filter(e => !A.includes(e)); } }
  if (!L.length) return;
  // 1. difendere: chi minaccia quello che è nostro?
  const min_ = ne.filter(e => (e.ora || s.mem[q][e.id].t > s.t - 6) && casa.some(b => distB(e, b) < (K.difende + (e.k === 'obice' ? 3 : 0)) && (K.prudenza || b.k === 'comando' || distB(e, b) < 4))); const [mx, my] = centro(L);
  if (min_.length) { const g = min_.sort((a, b) => hypot(a.x - com[0], a.y - com[1]) - hypot(b.x - com[0], b.y - com[1]))[0], Z = vicino(ne, g.x, g.y, 6), casaV = hypot(g.x - com[0], g.y - com[1]), lont = hypot(mx - g.x, my - g.y); const pos = casa.filter(b => b.k === 'postazione' && hypot(b.x - g.x, b.y - g.y) < 6), [r, w] = stima([...L, ...pos], Z);
    const torna = I.st !== 'attacca' || (val(Z) > val(L) * .25 && lont < 24 && !(ed.some(b => b.id === I.ber && b.k === 'comando' && b.hp < 500)));
    if (torna) { const basta = K.mira && lont < 9 ? quanti(L, Z, g) : L; if (r > 0 && (w <= 0 || r > w * .7) || casaV < 9) { if (I.st !== 'difendi' || I.og !== g.id || s.t - I.ult > 4) { I.st = 'difendi'; I.og = g.id; I.ult = s.t; muovi(s, q, basta, [g.x, g.y], K, C, 0); } micro(s, I, K, C, L); return; } if (I.st !== 'raccolta' || s.t - I.ult > 6) { I.st = 'raccolta'; I.ult = s.t; muovi(s, q, L, [com[0], com[1] - v * -3.6], K, C, 1); } return; } }
  else if (I.st === 'difendi' || I.st === 'raccolta') I.st = 'raduno';
  // 2. in attacco: conviene andare avanti?
  if (I.st === 'attacca') {
    const G = L.filter(e => e.on), t = chi(s, I.ber) && s.mem[q][I.ber] || s.mem[q][I.ber]; if (!G.length) { I.st = 'raduno'; I.fine = s.t; I.dopo = s.t + 15; return; } const [gx, gy] = centro(G);
    if (K.ritira) { const Z = [...vicino(ne, gx, gy, 7.5), ...vicino(ed, gx, gy, 6).filter(b => b.k === 'postazione' || b.k === 'comando')]; if (Z.length) { const [a, b] = stima(G, Z); if (a <= 0 && b > val(Z) * (1 - K.ritira) && val(G) < 1e4) { I.male = (I.male || 0) + 1; if (I.male >= 2) { I.st = 'raduno'; I.fine = s.t; I.dopo = s.t + 20; I.male = 0; for (const e of G) e.on = 0; muovi(s, q, G, punto(s, I, C), K, C, 1); return; } } else I.male = 0; } }
    if (!t) { const n = bersaglio(s, I, K, C, G); if (!n) { I.st = 'raduno'; I.dopo = s.t + 5; return; } I.ber = n.id; I.ult = s.t; attacca(s, q, G.map(e => e.id), n.id); return; }
    // rinforzi e chi è rimasto indietro
    if (s.t - I.ult > 5) { I.ult = s.t; const fermi = G.filter(e => !e.via.length && !e.bers); if (fermi.length) attacca(s, q, fermi.map(e => e.id), I.ber); const nuovi = L.filter(e => !e.on); if (nuovi.length >= (K.mira ? 2 : 3)) { nuovi.forEach(e => { e.on = 1; }); attacca(s, q, nuovi.map(e => e.id), I.ber); } } micro(s, I, K, C, G); return;
  }
  // 3. raduno, e poi attacco se i conti tornano
  const p = punto(s, I, C), pr = L.filter(e => hypot(e.x - p[0], e.y - p[1]) < 5), lontani = L.filter(e => hypot(e.x - p[0], e.y - p[1]) > 3.4 && (!e.via.length || (e.meta && hypot(e.meta[0] - p[0], e.meta[1] - p[1]) > 3.6))); if (lontani.length && s.t - (I.ur || 0) > 3) { I.ur = s.t; muovi(s, q, lontani, p, K, C, 0); }
  if (K.prova) {
    const n = pr.length, J = lavori.get(I); if (J && J.fatto) { lavori.delete(I); if (J.k === 'via' && s.t - J.t < 25) { const b = [...J.V].sort((a, b) => b.voto - a.voto)[0], t = C.ed.find(o => o.id === b.t.id); I.voto = Math.round(b.voto); if (t && b.voto > (s.t > TREGUA - 150 ? 0 : K.soglia) && n >= J.n - 1) parti(s, I, K, C, L, pr, t); else I.dopo = s.t + 4; return; } }
    if (lavori.has(I) || s.t < K.prima || s.t < (I.dopo || 0) || n < 3) return; const T = scelte(s, I, K, C, pr).slice(0, 3); if (!T.length) return; const G = pr.map(e => e.id); lavori.set(I, { k: 'via', q, n, t: s.t, i: 0, V: T.map(t => ({ t, max: 420, fai: () => { const z = scena(s, I, C, mancano(s, C, K.piu)); attacca(z, q, G, t.id); return z; }, ogni: (z, i) => { if (i === 60) contro(z, q, t.x, t.y); } })) }); return;
  }
  const n = pr.length; if (s.t < K.prima || s.t < (I.dopo || 0)) return; const t = bersaglio(s, I, K, C, pr); if (!t) return;
  let va; if (!K.prudenza) va = n >= K.onda; else { const att = attesi(s, I, C, t), [a, b] = stima(pr, att), mio = val(pr), pieno = quante(s, q) >= TETTO - 1 || s.t > TREGUA - 150; va = n >= K.onda - (t.k === 'miniera' ? 2 : 0) && (b <= 0 && a > mio * (.42 * K.prudenza) || (pieno && a > 0 && b <= val(att) * .5)); }
  if (va) parti(s, I, K, C, L, pr, t);
}
function parti(s, I, K, C, L, pr, t) {
  const q = C.q; { I.st = 'attacca'; I.ber = t.id; I.ult = s.t; I.onda++; I.male = 0; pr.forEach(e => { e.on = 1; }); L.filter(e => !pr.includes(e)).forEach(e => { e.on = 0; }); attacca(s, q, pr.map(e => e.id), t.id); }
}
// quanti ne servono davvero: gli altri restano dove sono
function quanti(L, Z, g) { const O = [...L].sort((a, b) => hypot(a.x - g.x, a.y - g.y) - hypot(b.x - g.x, b.y - g.y)); for (let n = 2; n < O.length; n++) { const [a, b] = stima(O.slice(0, n), Z); if (b <= 0 && a > val(O.slice(0, n)) * .85) return O.slice(0, n); } return O; }
const muovi = (s, q, L, p, K, C, corsa) => ordina(s, q, L.map(e => e.id), [p], { corsa });
// dove tenere l'esercito: davanti a ciò che è più esposto
function punto(s, I, C) { const v = C.q ? 1 : -1, M = C.casa.filter(b => b.k === 'miniera' && abs(b.y - C.com[1]) > 4), p = M.sort((a, b) => abs(a.y - 13) - abs(b.y - 13))[0]; if (!p) return [9, C.com[1] + v * 5]; return [p.x + (9 - p.x) * .45, p.y - v * .5]; }
// quante forze troverà: quelle viste, più quelle che probabilmente ci sono e non ha visto
function attesi(s, I, C, t) { const Z = [...C.ne.filter(e => hypot(e.x - t.x, e.y - t.y) < 11), ...C.ed.filter(b => (b.k === 'postazione' || b.k === 'comando') && hypot(b.x - t.x, b.y - t.y) < 6.5)]; const io = s.conto[C.q], credo = max(0, (io.fatte * 1.0 + 2 - I_presi(s, C)) * 85 * .55); let v = val(Z.filter(e => !e.w)); const mix = ['fanteria', 'carro', 'controcarro']; for (let i = 0; v < credo && i < 10; i++) { const k = mix[i % 3]; Z.push({ k, hp: U[k].hp }); v += U[k].c; } return Z; }
// squadre che probabilmente esistono e non si vedono
function mancano(s, C, piu = 0) { const v0 = val(C.ne), io = s.conto[C.q], credo = max(0, (io.fatte + 2 - io.prese)) * 85 * .5, R = []; let v = v0; for (let i = 0; v < credo && i < 10; i++) { const k = ['fanteria', 'carro', 'controcarro'][i % 3]; R.push(k); v += U[k].c; } for (let i = 0; i < piu; i++) R.push(['fanteria', 'carro'][i % 2]); return R; }
const K_ini = 150, I_presi = (s, C) => s.conto[C.q].prese;
const bersaglio = (s, I, K, C, L) => scelte(s, I, K, C, L)[0];
function scelte(s, I, K, C, L) {
  const [cx, cy] = L.length ? centro(L) : C.com, B = C.ed.filter(b => b.w && b.k !== 'comando'); const com = { id: s.B.find(b => b.q !== C.q && b.k === 'comando')?.id, k: 'comando', x: C.altro[0], y: C.altro[1], w: 2, h: 1, hp: 1500 }; if (com.id && !s.mem[C.q][com.id]) s.mem[C.q][com.id] = { ...com, t: 0, pr: 1 };
  if (!C.ed.some(e => e.id === com.id) && com.id) C.ed.push({ ...com, t: 0, pr: 1 }); if (!K.prudenza) return [com]; const R = []; const nemici = val(C.ne); for (const o of [...B, C.ed.find(e => e.id === com.id) || com]) { const d = hypot(o.x - cx, o.y - cy), dif = val(C.ne.filter(e => hypot(e.x - o.x, e.y - o.y) < 6)) + B.filter(p => p !== o && p.k === 'postazione' && hypot(p.x - o.x, p.y - o.y) < 5.5).length * 130; let v = { miniera: 190, caserma: 160, officina: 210, postazione: 90, comando: 230 }[o.k] - d * 7 - dif * (K.mira ? .45 : .3); if (o.k === 'comando') { const f = val(L); if (f > 700 && f > nemici * 1.8) v += 260; if (s.t > TREGUA - 200) v += 60; } R.push([v, o]); } return R.sort((a, b) => b[0] - a[0]).map(r => r[1]);
}
function incursione(s, I, C, A) {
  const { q, ne, ed } = C, [x, y] = centro(A), Z = vicino(ne, x, y, 6).filter(e => e.k !== 'fanteria' || e.hp > 60), P = vicino(ed, x, y, 5.6).filter(b => b.k === 'postazione'); const forti = Z.filter(e => ['controcarro', 'carro'].includes(e.k)).length + P.length;
  if (I.st === 'difendi' || A.length > 2) { I.inc = 0; return; } if (forti || val(Z) > val(A) * 1.4) { if (I.inc !== 2 || s.t - (I.ti || 0) > 5) { I.inc = 2; I.ti = s.t; muovi(s, q, A, punto(s, I, C), LIV.difficile, C, 1); } return; } if (I.inc === 2 && s.t - I.ti < 14) return;
  const cam = s.S.filter(e => e.q !== q && e.k === 'camion' && e.vis).sort((a, b) => hypot(a.x - x, a.y - y) - hypot(b.x - x, b.y - y))[0]; if (cam) { I.inc = 1; if (A.some(e => e.mira !== cam.id)) attacca(s, q, A.map(e => e.id), cam.id, { extra: pericoli(s, C) }); return; }
  // niente in vista: si va a guardare i giacimenti dall'altra parte, a turno
  if (I.inc !== 1 || A.every(e => !e.via.length)) { I.inc = 1; const D = s.m.D.filter(d => d.q !== q && d.c > 1); I.gd = ((I.gd || 0) + 1) % D.length; const d = D[I.gd]; ordina(s, q, A.map(e => e.id), [[d.x + (d.x < 9 ? 2.4 : -2.4), d.y]], { extra: pericoli(s, C) }); }
}
// nello scontro: tutti sullo stesso bersaglio quando si può, i pezzi si tirano indietro se qualcuno arriva addosso
function micro(s, I, K, C, L) {
  if (!K.mira) return; const { q, ne } = C, V = s.S.filter(e => e.q !== q && e.vis && e.k !== 'camion'); for (const e of L) {
    if (e.k === 'obice') { const o = V.filter(o => dist(o, e) < 3.4)[0]; if (o && !(e.fug > s.t)) { e.fug = s.t + 4; const d = dist(o, e) || 1; ordina(s, q, [e.id], [[e.x + (e.x - o.x) / d * 3.5, e.y + (e.y - o.y) / d * 3.5]], { corsa: 1 }); } continue; }
    let b = null, bv = 0; for (const o of V) { const d = dist(o, e); if (d > U[e.k].por) continue; const r = U[e.k].d[cl(o)]; if (r < 3) continue; const al = L.filter(a => a !== e && dist(a, o) < U[a.k].por).length, v = r * (1 + al * .12) / (25 + o.hp) * U[o.k].d[cl(e)] ** .3; if (v > bv) { bv = v; b = o; } } if (b) e.bers = b.id; }
}
