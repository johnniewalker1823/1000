// Le regole, uguali per le due parti e senza niente di casuale: squadre, edifici, ferro, tiro, vista, movimento.
// q = 0 chi gioca, 1 l'altro comando. Misure in caselle e secondi. Lo stato è tutto JSON tranne s._ (si ricalcola).
import { LX, LY, N, BOSCO, ALTURA, ACQUA, ROCCIA, COMANDO, genera, griglia, strada, dritto, libero, vicinoLibero, vistaDa, siVede, casella, ix, dentro } from './mappa.js';
const { hypot, atan2, min, max, abs, floor, cos, sin, PI, exp } = Math;
export const DT = .1, TREGUA = 720, SCORTA = .5, TETTO = 14, CODA = 5;
// classe: uomini, pezzo (cannone con serventi), leggero, carro, edificio. d = danno al secondo contro ogni classe
export const U = {
  fanteria: { n: 'Fanteria', c: 50, t: 10, hp: 100, v: .8, r: .36, por: 3.2, vista: 5, cl: 'uomini', da: 'caserma', ogni: 1, d: { uomini: 8, pezzo: 11, leggero: 5, carro: 2, edificio: 5 } },
  controcarro: { n: 'Controcarro', c: 80, t: 14, hp: 80, v: .62, r: .38, por: 5, vista: 5, cl: 'pezzo', da: 'caserma', ogni: 2.6, monta: 1.6, d: { uomini: 2.5, pezzo: 3, leggero: 20, carro: 22, edificio: 5 } },
  autoblindo: { n: 'Autoblindo', c: 80, t: 14, hp: 115, v: 1.5, r: .4, por: 3.6, vista: 7, cl: 'leggero', da: 'officina', ogni: .7, corre: 1, d: { uomini: 11, pezzo: 11, leggero: 8, carro: 2, edificio: 3 } },
  carro: { n: 'Carro', c: 170, t: 24, hp: 260, v: .8, r: .46, por: 4, vista: 4.5, cl: 'carro', da: 'officina', ogni: 2.4, corre: 1, d: { uomini: 12, pezzo: 12, leggero: 16, carro: 12, edificio: 13 } },
  obice: { n: 'Obice', c: 150, t: 22, hp: 80, v: .55, r: .42, por: 9, mini: 3, vista: 4, cl: 'pezzo', da: 'officina', ogni: 5, monta: 2.2, volo: 1.6, area: 1.15, d: { uomini: 8, pezzo: 11, leggero: 6, carro: 5, edificio: 17 } },
  camion: { n: 'Camion', c: 0, t: 0, hp: 60, v: 1.25, r: .36, por: 0, vista: 3, cl: 'leggero', veic: 1 },
};
for (const k of ['autoblindo', 'carro', 'obice']) U[k].veic = 1; U.controcarro.veic = 0;
export const E = {
  comando: { n: 'Comando', c: 0, t: 0, hp: 1500, w: 2, h: 1, vista: 7, por: 4.5, ogni: .8, d: { uomini: 9, pezzo: 9, leggero: 8, carro: 4, edificio: 0 } },
  miniera: { n: 'Miniera', c: 110, t: 18, hp: 340, w: 1, h: 1, vista: 4 },
  caserma: { n: 'Caserma', c: 100, t: 18, hp: 480, w: 1, h: 1, vista: 5 },
  officina: { n: 'Officina', c: 170, t: 26, hp: 560, w: 1, h: 1, vista: 5 },
  postazione: { n: 'Postazione', c: 110, t: 16, hp: 380, w: 1, h: 1, vista: 6.5, por: 5, ogni: .5, d: { uomini: 13, pezzo: 13, leggero: 11, carro: 7, edificio: 0 } },
};
export const SQUADRE = ['fanteria', 'controcarro', 'autoblindo', 'carro', 'obice'], FERRO = [0, 700, 900, 1200], CARICO = [0, 20, 30, 40];
const BOSCO_RIPARA = .5, NASCOSTO = 2.4;
export const def = e => U[e.k] || E[e.k], cl = e => U[e.k]?.cl || 'edificio', dist = (a, b) => hypot(a.x - b.x, a.y - b.y), diff = (a, b) => { let d = (a - b) % (2 * PI); if (d > PI) d -= 2 * PI; if (d < -PI) d += 2 * PI; return d; };
// distanza dal bordo di un edificio
export const distB = (a, b) => b.w ? hypot(max(0, abs(a.x - b.x) - b.w), max(0, abs(a.y - b.y) - b.h)) : dist(a, b);
export const terr = (s, e) => s.m.T[casella(e.x, e.y)];

// ---------- inizio ----------
export function nuova(seme, tipo) {
  const m = genera(seme, tipo), s = { t: 0, n: 1, m, F: [150, 150], S: [], B: [], G: [], mem: [{}, {}], esito: null, conto: [0, 1].map(() => ({ ferro: 0, fatte: 0, perse: 0, prese: 0, valPrese: 0, valPerse: 0, miniere: 0 })), storia: [], R: [null, null] };
  m.D.forEach(d => { d.resta = FERRO[d.c]; }); for (const q of [0, 1]) { posa(s, q, 'comando', COMANDO[q][0], COMANDO[q][1], 1); const d = m.D.filter(d => d.q === q)[0]; const b = posa(s, q, 'miniera', d.x, d.y, 1); b.g = m.D.indexOf(d); posa(s, q, 'caserma', ...Object.values(m.P.filter(p => p.q === q)[2]).slice(0, 2), 1); s.R[q] = q ? [9, 6.6] : [9, 19.4]; }
  // dove sta il comando dell'altra parte lo sanno tutti e due
  for (const q of [0, 1]) { const b = s.B.find(b => b.q !== q && b.k === 'comando'); s.mem[q][b.id] = { id: b.id, k: b.k, x: b.x, y: b.y, hp: b.hp, t: 0, pr: 1, w: b.w, h: b.h }; }
  prepara(s); for (const q of [0, 1]) { for (const b of s.B.filter(b => b.q === q && b.k === 'miniera')) camion(s, b); for (const dx of [-.6, .6]) nasce(s, q, 'fanteria', 9 + dx, q ? 5.4 : 20.6); } vista(s); return s;
}
function posa(s, q, k, x, y, pr) { const d = E[k], b = { id: s.n++, q, k, x, y, w: d.w, h: d.h, hp: pr ? d.hp : d.hp * .15, pr: pr || 0, coda: [], pt: 0, ric: 0, a: q ? PI / 2 : -PI / 2, col: -99 }; s.B.push(b); if (s._) occupa(s); return b; }
function nasce(s, q, k, x, y) { const e = { id: s.n++, q, k, x, y, a: q ? PI / 2 : -PI / 2, ta: 0, hp: U[k].hp, via: [], corsa: 0, vm: 0, mira: 0, bers: 0, ric: 0, fer: 0, vel: 0, col: -99, sv: -99, px: x, py: y, sosta: 0 }; e.ta = e.a; s.S.push(e); return e; }
function camion(s, b) { const h = s.B.find(e => e.q === b.q && e.k === 'comando'); if (!h) return; const [x, y] = vicinoLibero(s._.G[1], h.x + (b.x < h.x ? -2.5 : 2.5), h.y); const c = nasce(s, b.q, 'camion', x, y); c.min = b.id; c.st = 'va'; b.cam = c.id; return c; }
export function prepara(s) { Object.defineProperty(s, '_', { value: { L: [new Uint8Array(N), new Uint8Array(N)], ev: [], tv: 0 }, enumerable: false, configurable: true, writable: true }); occupa(s); s.S.forEach(e => { e.px = e.x; e.py = e.y; }); vista(s); }
// i passaggi cambiano quando si costruisce o crolla qualcosa
function occupa(s) { const O = s._.O = new Uint8Array(N); for (const b of s.B) for (let x = b.x - b.w; x < b.x + b.w; x++) for (let y = b.y - b.h; y < b.y + b.h; y++) O[ix(x, y)] = 1; s._.G = [griglia(s.m.T, O, false), griglia(s.m.T, O, true)]; s._.ver = (s._.ver || 0) + 1; s._.id = null; }
export const chi = (s, id) => { if (!id) return null; let M = s._.id; if (!M || s._.idn !== s.S.length + s.B.length * 1000 + s.n * 1e6) { M = s._.id = new Map(); for (const e of s.S) M.set(e.id, e); for (const b of s.B) M.set(b.id, b); s._.idn = s.S.length + s.B.length * 1000 + s.n * 1e6; } return M.get(id) || null; };
const G = (s, e) => s._.G[U[e.k].veic ? 1 : 0];

// ---------- vista ----------
export function vista(s) {
  const m = s.m, _ = s._; for (const q of [0, 1]) { const L = _.L[q]; L.fill(0); for (const A of [s.S, s.B]) for (const e of A) if (e.q === q) { const r = def(e).vista * (e.pr !== undefined && e.pr < 1 ? .5 : 1) + (terr(s, e) === ALTURA ? 1.5 : 0); for (const c of vistaDa(m, casella(min(LX - .1, e.x), min(LY - .1, e.y)), r)) L[c] = 1; } }
  for (const e of s.S) { const L = _.L[1 - e.q]; let v = L[casella(e.x, e.y)]; if (v && m.T[casella(e.x, e.y)] === BOSCO && s.t - e.sv > 2) { v = 0; for (const o of s.S) if (o.q !== e.q && dist(o, e) < NASCOSTO) { v = 1; break; } } e.vis = v; }
  for (const b of s.B) { const L = _.L[1 - b.q]; let v = 0; for (let x = b.x - b.w; x < b.x + b.w && !v; x++) for (let y = b.y - b.h; y < b.y + b.h; y++) if (L[ix(x, y)]) { v = 1; break; } b.vis = v; }
  for (const q of [0, 1]) { const M = s.mem[q]; for (const A of [s.S, s.B]) for (const e of A) if (e.q !== q && e.vis) M[e.id] = { id: e.id, k: e.k, x: +e.x.toFixed(1), y: +e.y.toFixed(1), hp: e.hp | 0, t: +s.t.toFixed(1), pr: e.pr, w: e.w, h: e.h }; for (const id in M) { const o = M[id]; if (o.t < s.t - .5 && (!chi(s, +id) && _.L[q][casella(o.x, o.y)] || (U[o.k] && (_.L[q][casella(o.x, o.y)] || s.t - o.t > 90)))) delete M[id]; } }
}
export const visto = (s, q, e) => e.q === q || !!e.vis;

// ---------- ordini (gli stessi per chi gioca e per l'avversario) ----------
export const quante = (s, q) => s.S.filter(e => e.q === q && e.k !== 'camion').length + s.B.reduce((a, b) => a + (b.q === q ? b.coda.length : 0), 0);
export function perche(s, q, k) { // perché non si può fare questa squadra adesso
  const d = U[k], P = s.B.filter(b => b.q === q && b.k === d.da && b.pr >= 1); if (!P.length) return `Serve ${d.da === 'caserma' ? 'una caserma' : 'un’officina'}.`; if (quante(s, q) >= TETTO) return `Più di ${TETTO} squadre non si possono tenere.`; if (P.every(b => b.coda.length >= CODA)) return 'La fila è piena.'; if (s.F[q] < d.c) return 'Il ferro non basta ancora.'; return '';
}
export function produci(s, q, k, id) { if (perche(s, q, k)) return false; const P = s.B.filter(b => b.q === q && b.k === U[k].da && b.pr >= 1 && b.coda.length < CODA && (!id || b.id === id)).sort((a, b) => a.coda.length - b.coda.length); if (!P.length) return false; s.F[q] -= U[k].c; P[0].coda.push(k); return true; }
export function annulla(s, q, id) { const b = chi(s, id); if (!b || b.q !== q || !b.coda.length) return false; const k = b.coda.pop(); s.F[q] += U[k].c; if (!b.coda.length) b.pt = 0; return true; }
// si costruisce dove si arriva: ci vuole qualcosa di proprio entro 5 caselle, e nessun nemico in vista vicino
export function percheNo(s, q, k, x, y) {
  if (s.B.some(b => abs(b.x - x) < 2 && abs(b.y - y) < 2)) return 'Qui c’è già un edificio.'; if (![...s.S, ...s.B].some(e => e.q === q && e.k !== 'camion' && (e.pr === undefined || e.pr >= 1) && hypot(e.x - x, e.y - y) < (e.k === 'comando' ? 7.6 : 5.5))) return 'Troppo lontano: porta prima una squadra qui vicino.'; if (s.S.some(e => e.q !== q && e.vis && e.k !== 'camion' && hypot(e.x - x, e.y - y) < 4)) return 'Ci sono nemici qui vicino.'; if (s.F[q] < E[k].c) return 'Il ferro non basta ancora.'; return '';
}
export function costruisci(s, q, k, x, y) { const g = s.m.D.findIndex(d => d.x === x && d.y === y); if ((k === 'miniera') !== (g >= 0) || (g < 0 && !s.m.P.some(p => p.x === x && p.y === y)) || k === 'comando') return false; if (percheNo(s, q, k, x, y)) return false; s.F[q] -= E[k].c; const b = posa(s, q, k, x, y, 0); if (g >= 0) b.g = g; for (const e of s.S) if (e.via.length) e.rif = 1; s._.ev.push({ k: 'posa', q, x, y }); return b; }
// posti d'arrivo di un gruppo: caselle libere attorno al punto, chi regge i colpi davanti e i pezzi dietro
const FILA = { carro: 0, fanteria: 1, autoblindo: 1.5, controcarro: 2, obice: 3 };
export function posti(s, L, x, y, da) {
  const R = {}, pre = []; const dx = x - da[0], dy = y - da[1], d = hypot(dx, dy) || 1, ux = dx / d, uy = dy / d; const O = [...L].sort((a, b) => FILA[a.k] - FILA[b.k] || a.id - b.id), n = L.length;
  // griglia di posti girata verso dove si va, tenuti solo quelli raggiungibili in vista dal centro
  for (const e of O) { const g = G(s, e), c = vicinoLibero(g, x, y); let b = null, bd = 1e9; const f = FILA[e.k]; for (let i = -4; i <= 4; i++) for (let j = -4; j <= 4; j++) { const px = c[0] - ux * j * .98 - uy * i * .98, py = c[1] - uy * j * .98 + ux * i * .98; if (!libero(g, px, py) || !dritto(g, px, py, px + .01, py, .4) || !dritto(g, c[0], c[1], px, py, .1) || pre.some(p => hypot(p[0] - px, p[1] - py) < .93)) continue; const v = hypot(i, j) * 1.0 + (n > 3 ? abs(j - (f - 1) * .8) * .7 : 0); if (v < bd) { bd = v; b = [px, py]; } } b ||= c; pre.push(b); R[e.id] = b; } return R;
}
// punti = strada tracciata (almeno un punto). corsa = non si ferma a combattere. mira = bersaglio da prendere
export function ordina(s, q, ids, punti, { corsa = 0, mira = 0, extra } = {}) {
  const L = ids.map(i => chi(s, i)).filter(e => e && e.q === q && U[e.k] && e.k !== 'camion'); if (!L.length || !punti.length) return []; const fine = punti.at(-1), cx = L.reduce((a, e) => a + e.x, 0) / L.length, cy = L.reduce((a, e) => a + e.y, 0) / L.length, pr = punti.length > 1 ? punti.at(-2) : [cx, cy], P = posti(s, L, fine[0], fine[1], hypot(pr[0] - fine[0], pr[1] - fine[1]) > .3 ? pr : [cx, cy]);
  const vm = min(...L.map(e => U[e.k].v)); for (const e of L) { const g = G(s, e); let a = [e.x, e.y], V = []; const tappe = [...punti.slice(0, -1), P[e.id]]; for (const p of tappe) { if (p !== P[e.id] && !libero(g, p[0], p[1])) continue; const v = strada(g, s.m.T, a[0], a[1], p[0], p[1], extra); if (!v) continue; V.push(...v); a = v.at(-1); } e.via = V.map(p => [+p[0].toFixed(2), +p[1].toFixed(2)]); e.corsa = corsa; e.vm = corsa ? 0 : vm; e.mira = mira; e.posto = null; e.lento = 0; e.sosta = 0; e.meta = e.via.at(-1) || null; } return L;
}
export function attacca(s, q, ids, id, o = {}) { const b = chi(s, id) || s.mem[q][id]; if (!b) return []; const L = ids.map(i => chi(s, i)).filter(Boolean); if (!L.length) return []; const c = [L.reduce((a, e) => a + e.x, 0) / L.length, L.reduce((a, e) => a + e.y, 0) / L.length], d = hypot(c[0] - b.x, c[1] - b.y) || 1, st = (b.w || 0) + 1.6; return ordina(s, q, ids, [...(o.punti || []), [b.x + (c[0] - b.x) / d * st, b.y + (c[1] - b.y) / d * st]], { mira: id, corsa: o.corsa, extra: o.extra }); }
export function ferma(s, q, ids) { for (const i of ids) { const e = chi(s, i); if (e && e.q === q) { e.via = []; e.mira = 0; e.corsa = 0; e.posto = null; e.meta = null; } } }
// tratto disegnato col dito → tappe pulite
export function tappe(L, passo = 2.2) { const R = []; let a = L[0]; for (const p of L.slice(1, -1)) if (hypot(p[0] - a[0], p[1] - a[1]) >= passo) { R.push(p); a = p; } const z = L.at(-1); if (R.length && hypot(R.at(-1)[0] - z[0], R.at(-1)[1] - z[1]) < 1) R.pop(); R.push(z); return R; }

// ---------- un decimo di secondo ----------
export function passo(s) {
  if (s.esito !== null) return; const _ = s._, dt = DT; s.t = +(s.t + dt).toFixed(2); _.ev.length = 0; if ((_.tv -= dt) <= 0) { _.tv = .3; vista(s); }
  for (const b of [...s.B]) edificio(s, b, dt); for (const q of [0, 1]) { s.F[q] = +(s.F[q] + SCORTA * dt).toFixed(3); s.conto[q].ferro += SCORTA * dt; } for (const e of s.S) { e.px = e.x; e.py = e.y; e.pa = e.a; e.pt = e.ta; } for (const e of s.S) if (e.hp > 0) e.k === 'camion' ? lavora(s, e, dt) : squadra(s, e, dt); spinte(s, dt);
  for (const c of s.G) if ((c.t -= dt) <= 0) { _.ev.push({ k: 'botto', x: c.x, y: c.y }); for (const A of [s.S, s.B]) for (const o of A) if (o.q !== c.q) { const d = distB(c, o); if (d < c.r) colpisci(s, c.da, o, c.d[cl(o)] * (o.w ? 1 : 1 - .5 * d / c.r), c.q); } } s.G = s.G.filter(c => c.t > 0);
  if (s.S.some(e => e.hp <= 0)) { for (const e of s.S) if (e.hp <= 0) { const c = s.conto[e.q], o = s.conto[1 - e.q]; if (e.k !== 'camion') { c.perse++; c.valPerse += U[e.k].c; o.prese++; o.valPrese += U[e.k].c; } _.ev.push({ k: 'cade', c: e.k, q: e.q, x: e.x, y: e.y, a: e.a, vis: e.vis }); } s.S = s.S.filter(e => e.hp > 0); }
  if (s.B.some(b => b.hp <= 0)) { for (const b of s.B) if (b.hp <= 0) { _.ev.push({ k: 'crolla', c: b.k, q: b.q, x: b.x, y: b.y, vis: b.vis }); s.conto[1 - b.q].valPrese += E[b.k].c; s.conto[b.q].valPerse += E[b.k].c; for (const o of [0, 1]) delete s.mem[o][b.id]; } s.B = s.B.filter(b => b.hp > 0); occupa(s); }
  if (floor(s.t / 10) > floor((s.t - dt) / 10)) s.storia.push([forza(s, 0), forza(s, 1)]);
  const v = [0, 1].map(q => s.B.some(b => b.q === q && b.k === 'comando')); if (!v[0] || !v[1]) { s.esito = v[0] ? 0 : v[1] ? 1 : 2; s.come = 'comando'; } else if (s.t >= TREGUA) { const [a, b] = [valore(s, 0), valore(s, 1)]; s.esito = abs(a - b) < 40 ? 2 : a > b ? 0 : 1; s.come = 'tregua'; }
}
// quello che vale un esercito in piedi, e tutto quello che si possiede (per la tregua)
export const forza = (s, q) => Math.round(s.S.reduce((a, e) => a + (e.q === q && e.k !== 'camion' ? U[e.k].c * e.hp / U[e.k].hp : 0), 0));
export const valore = (s, q) => Math.round(forza(s, q) + s.B.reduce((a, b) => a + (b.q === q ? (b.k === 'comando' ? 600 : E[b.k].c) * b.hp / E[b.k].hp : 0), 0));
function edificio(s, b, dt) {
  const d = E[b.k]; if (b.pr < 1) { const k = dt / d.t; b.pr = min(1, b.pr + k); b.hp = min(d.hp, b.hp + d.hp * .85 * k); if (b.pr >= 1) { s._.ev.push({ k: 'pronto', q: b.q, c: b.k, x: b.x, y: b.y }); if (b.k === 'miniera') { camion(s, b); s.conto[b.q].miniere++; } } return; }
  if (b.coda.length) { b.pt += dt; const k = b.coda[0]; if (b.pt >= U[k].t) { const vq = b.q ? 1 : -1, p = vicinoLibero(s._.G[U[k].veic ? 1 : 0], b.x + ((s.n % 3) - 1) * .7, b.y + vq * 1.5); b.coda.shift(); b.pt = 0; const e = nasce(s, b.q, k, p[0], p[1]); s.conto[b.q].fatte++; ordina(s, b.q, [e.id], [b.rad || s.R[b.q]]); s._.ev.push({ k: 'nuova', q: b.q, c: k, x: p[0], y: p[1] }); } }
  if (b.k === 'miniera') { const g = s.m.D[b.g]; if (!chi(s, b.cam) && g.resta > 0) { b.att = (b.att ?? 15) - dt; if (b.att <= 0) { b.att = undefined; camion(s, b); } } }
  if (d.por) { b.ric -= dt; if (b.ric <= 0) { const t = cerca(s, b, d.por); if (t) { b.ta = atan2(t.y - b.y, t.x - b.x); b.ric = d.ogni; spara(s, b, t, d); } else b.ric = .3; } }
}
// ---------- camion ----------
function lavora(s, e, dt) {
  const b = chi(s, e.min), h = s.B.find(o => o.q === e.q && o.k === 'comando'); if (!h) return; const g = b && s.m.D[b.g], casa = [h.x + (b && b.x < h.x || (!b && e.x < h.x) ? -2.5 : 2.5), h.y];
  const va = (x, y) => { if (!e.via.length) { e.via = strada(s._.G[1], s.m.T, e.x, e.y, x, y) || []; e.meta = [x, y]; } };
  if (e.st === 'va') { if (!b || g.resta <= 0) { e.st = 'fine'; e.via = []; return; } const [x, y] = vicinoLibero(s._.G[1], b.x + (h.x < b.x ? -1.5 : 1.5), b.y); if (hypot(e.x - x, e.y - y) < .9 || (distB(e, b) < .75)) { e.via = []; e.st = 'carica'; e.att = 4; } else va(x, y); }
  else if (e.st === 'carica') { if (!b) { e.st = 'fine'; return; } if ((e.att -= dt) <= 0) { const n = min(CARICO[g.c], g.resta); g.resta -= n; e.car = n; e.st = 'torna'; if (g.resta <= 0) s._.ev.push({ k: 'esaurito', q: e.q, x: b.x, y: b.y }); } }
  else if (e.st === 'torna') { if (distB(e, h) < .8) { e.via = []; e.st = 'scarica'; e.att = 1.2; } else va(casa[0], casa[1]); }
  else if (e.st === 'scarica') { if ((e.att -= dt) <= 0) { s.F[e.q] += e.car; s.conto[e.q].ferro += e.car; s._.ev.push({ k: 'ferro', q: e.q, x: e.x, y: e.y, n: e.car }); e.car = 0; e.st = 'va'; } }
  else { // miniera finita o persa: si rimette vicino a casa, pronto per un'altra
    const L = s.B.filter(o => o.q === e.q && o.k === 'miniera' && o.pr >= 1 && s.m.D[o.g].resta > 0 && !chi(s, o.cam)); if (L.length) { e.min = L[0].id; L[0].cam = e.id; L[0].att = undefined; e.st = 'va'; } else if (hypot(e.x - casa[0], e.y - casa[1]) > 2.2) va(casa[0], casa[1]); }
  muovi(s, e, dt, 1);
}
// ---------- squadre ----------
export const tiene = (s, e) => { const u = U[e.k]; return u.por + (terr(s, e) === ALTURA ? 1 : 0); };
function puo(s, e, t, por, u) { const d = distB(e, t); return d <= por && !(u.mini && d < u.mini) && visto(s, e.q, t) && (u.volo || siVede(s.m.T, e.x, e.y, t.x, t.y)); }
function cerca(s, e, por) {
  const u = def(e); let b = null, bv = 0; for (const A of [s.S, s.B]) for (const o of A) { if (o.q === e.q || !o.vis || o.hp <= 0) continue; const d = distB(e, o); if (d > por || (u.mini && d < u.mini)) continue; const r = u.d[cl(o)]; if (!r) continue; let v = r / (1 + max(20, o.hp) / 120) * (o.id === e.bers ? 1.25 : 1) * (1.2 - .3 * d / por); if (o.w && o.k !== 'postazione') v *= .12; if (o.k === 'camion') v *= .7; if (u.volo && o.vel > .2) v *= .4; if (v > bv && (u.volo || siVede(s.m.T, e.x, e.y, o.x, o.y))) { bv = v; b = o; } } return b;
}
function spara(s, e, t, u) {
  const corre = u.corre || !e.vel || e.vel < .1 ? 1 : .5; e.sv = s.t; const D = {}; if (u.volo) { for (const k in u.d) D[k] = u.d[k] * u.ogni; s.G.push({ x: t.x, y: t.y, x0: e.x, y0: e.y, t: u.volo, tt: u.volo, d: D, r: u.area + (t.w ? .3 : 0), q: e.q, da: e.id }); s._.ev.push({ k: 'lancio', c: e.k, q: e.q, x: e.x, y: e.y, a: atan2(t.y - e.y, t.x - e.x), vis: e.vis }); return; }
  s._.ev.push({ k: 'sparo', c: e.k, q: e.q, id: e.id, x: e.x, y: e.y, X: t.x, Y: t.y, su: t.id, vis: e.vis || t.vis }); colpisci(s, e.id, t, u.d[cl(t)] * u.ogni * corre, e.q);
}
function colpisci(s, da, o, d, q) { if (U[o.k] && terr(s, o) === BOSCO) d *= BOSCO_RIPARA; o.hp -= d; o.col = s.t; o.colDa = da; }
function squadra(s, e, dt) {
  const u = U[e.k], por = tiene(s, e); e.ric = max(0, e.ric - dt); let t = chi(s, e.bers), m = chi(s, e.mira); if (e.mira && !m && !s.mem[e.q][e.mira]) { e.mira = 0; }
  if (m && m.hp > 0 && puo(s, e, m, por, u)) t = m; else if ((e.cer = (e.cer || 0) - dt) <= 0 || !t || t.hp <= 0) { e.cer = .4; t = cerca(s, e, por); } if (t && !puo(s, e, t, por, u)) t = null; e.bers = t ? t.id : 0;
  // fermarsi a combattere: chi avanza si ferma quando ha a tiro qualcosa che conta
  const serio = t && (!t.w || t.k === 'postazione' || t === m || (e.meta && hypot(e.meta[0] - t.x, e.meta[1] - t.y) < 4) || !e.via.length), sta = serio && !e.corsa && !(m && t !== m && t.w); let muove = e.via.length > 0 && !sta;
  if (m && t === m && !e.corsa) { muove = false; }
  // con un bersaglio dato e la strada finita ma ancora fuori tiro, si avvicina
  if (m && !t && !e.via.length && (e.rit = (e.rit || 0) - dt) <= 0) { e.rit = 1.5; const g = G(s, e); e.via = strada(g, s.m.T, e.x, e.y, m.x, m.y) || []; e.via = e.via.slice(0, 12); }
  // senza ordini: chi può va incontro a chi si avvicina, ma non si allontana e poi torna al suo posto
  if (!e.via.length && !t && !m && !u.monta) { if (e.posto && s.t - e.sv > 3 && hypot(e.x - e.posto[0], e.y - e.posto[1]) > .6) { e.via = strada(G(s, e), s.m.T, e.x, e.y, ...e.posto) || []; e.posto = null; } else if ((e.gua = (e.gua || 0) - dt) <= 0) { e.gua = .6; let b = null, bd = por + 2; for (const o of s.S) if (o.q !== e.q && o.vis && u.d[cl(o)] > 3) { const d = dist(o, e); if (d < bd && (!e.posto || hypot(o.x - e.posto[0], o.y - e.posto[1]) < por + 2)) { bd = d; b = o; } } if (b) { const V = strada(G(s, e), s.m.T, e.x, e.y, b.x, b.y); if (V && V.length < 4) { e.posto ||= [e.x, e.y]; e.via = V; e.corsa = 0; e.vm = 0; } } } }
  muovi(s, e, dt, muove);
  if (e.vel < .08) e.fer += dt; else e.fer = 0;
  // la torretta, o il pezzo, si gira verso il bersaglio
  const vuole = t ? atan2(t.y - e.y, t.x - e.x) : e.a, gira = u.cl === 'uomini' ? 12 : 3.2; e.ta += max(-gira * dt, min(gira * dt, diff(vuole, e.ta))); if (u.cl === 'pezzo' && t && !muove) e.a += max(-gira * dt, min(gira * dt, diff(vuole, e.a)));
  if (t && e.ric <= 0 && abs(diff(vuole, e.ta)) < .25 && (!u.monta || e.fer >= u.monta) && (u.corre || u.cl === 'uomini' || e.vel < .1)) { e.ric = u.ogni; spara(s, e, t, u); }
  // chi sta vicino al comando si rimette in sesto
  if (e.hp < u.hp && s.t - e.col > 5) { const h = s.B.find(b => b.q === e.q && b.k === 'comando'); if (h && dist(h, e) < 5.5) e.hp = min(u.hp, e.hp + u.hp * .03 * dt); }
}
// ---------- movimento ----------
function muovi(s, e, dt, si) {
  const u = U[e.k], T = s.m.T, g = G(s, e); if (e.rif) { e.rif = 0; if (e.via.length) { const z = e.via.at(-1); e.via = strada(g, T, e.x, e.y, z[0], z[1]) || []; } }
  let vx = 0, vy = 0, arr = 1; if (si && e.via.length) {
    // si salta una tappa quando è raggiunta, o quando la successiva è già in linea
    while (e.via.length) { const d = hypot(e.via[0][0] - e.x, e.via[0][1] - e.y); if (d < (e.via.length > 1 ? .5 : .14) || (e.via.length > 1 && d < 1.4 && dritto(g, e.x, e.y, e.via[1][0], e.via[1][1], .42))) e.via.shift(); else break; }
    if (e.via.length) { const p = e.via[0], dx = p[0] - e.x, dy = p[1] - e.y, d = hypot(dx, dy) || 1; if (e.via.length === 1) arr = min(1, .25 + d / .8); vx = dx / d; vy = dy / d;
      // si scosta da chi ha davanti: gira dalla parte dove c'è più posto
      let sx = 0, sy = 0; for (const o of s.S) { if (o === e || o.hp <= 0) continue; const ox = o.x - e.x, oy = o.y - e.y, od = hypot(ox, oy), lim = u.r + U[o.k].r + .55; if (od > lim || od < .01) continue; const dav = (ox * vx + oy * vy) / od; if (dav < .2) continue; const lat = vx * oy - vy * ox, l = lat > .02 ? 1 : lat < -.02 ? -1 : (e.id < o.id ? 1 : -1), k = (1 - od / lim) * dav * 1.7 * (o.vel > .1 && o.q === e.q && cos(o.a - atan2(vy, vx)) > .5 ? .5 : 1); const fx = vy * l, fy = -vx * l; if (libero(g, e.x + fx * .7, e.y + fy * .7)) { sx += fx * k; sy += fy * k; } else { sx -= fx * k; sy -= fy * k; } } vx += sx; vy += sy; const n = hypot(vx, vy) || 1; vx /= n; vy /= n;
      if (!libero(g, e.x + vx * (u.r + .1), e.y + vy * (u.r + .1))) { vx = dx / d; vy = dy / d; } } }
  const T0 = T[casella(e.x, e.y)], vmax = (e.vm && e.vm < u.v ? e.vm : u.v) * (T0 === ALTURA ? .8 : T0 === BOSCO ? .75 : 1); let voglio = 0; if (vx || vy) { const w = atan2(vy, vx), da = diff(w, e.a), gira = u.cl === 'uomini' ? 9 : e.k === 'autoblindo' || e.k === 'camion' ? 5 : 3.2; e.a += max(-gira * dt, min(gira * dt, da)); if (e.a > PI) e.a -= 2 * PI; if (e.a < -PI) e.a += 2 * PI; voglio = vmax * arr * max(0, cos(diff(w, e.a)) ** 2 * (abs(diff(w, e.a)) < 1.5 ? 1 : 0)); }
  e.vel += max(-3.5 * dt, min((u.cl === 'uomini' ? 3 : 1.6) * dt, voglio - e.vel)); if (e.vel < .02 && !voglio) e.vel = 0; const mx = u.cl === 'uomini' && (vx || vy) ? vx : cos(e.a), my = u.cl === 'uomini' && (vx || vy) ? vy : sin(e.a); e.x += mx * e.vel * dt; e.y += my * e.vel * dt;
}
// nessuno sta sopra a un altro: chi è fermo si sposta per chi passa; poi si resta fuori da muri, acqua ed edifici
function spinte(s, dt) {
  const S = s.S; for (let it = 0; it < 2; it++) for (let i = 0; i < S.length; i++) for (let j = i + 1; j < S.length; j++) { const a = S[i], b = S[j], dx = b.x - a.x, dy = b.y - a.y, L = U[a.k].r + U[b.k].r; if (abs(dx) > L || abs(dy) > L) continue; let d = hypot(dx, dy); if (d >= L) continue; const am = a.via.length && a.vel > .05, bm = b.via.length && b.vel > .05; let wa = am === bm ? .5 : am ? .25 : .75; if (a.q !== b.q) wa = .5; if (a.k === 'carro' && b.k !== 'carro') wa *= .6; if (b.k === 'carro' && a.k !== 'carro') wa = 1 - (1 - wa) * .6; let nx = d > .001 ? dx / d : cos(a.id), ny = d > .001 ? dy / d : sin(a.id); if (am !== bm && a.q === b.q) { const m = am ? a : b, l = am ? 1 : -1, vx = cos(m.a), vy = sin(m.a), lat = vx * ny * l - vy * nx * l > 0 ? 1 : -1; nx += -vy * lat * .6 * l; ny += vx * lat * .6 * l; const n = hypot(nx, ny); nx /= n; ny /= n; } const p = (L - d) * .5; a.x -= nx * p * wa; a.y -= ny * p * wa; b.x += nx * p * (1 - wa); b.y += ny * p * (1 - wa); }
  for (const e of S) { const g = G(s, e); fuori(g, e, U[e.k].r * .9); e.x = max(.4, min(LX - .4, e.x)); e.y = max(.4, min(LY - .4, e.y)); const f = hypot(e.x - e.px, e.y - e.py) / dt; if (e.via.length && e.vel > .15 && f < e.vel * .3) { e.lento = (e.lento || 0) + dt; } else e.lento = max(0, (e.lento || 0) - dt * 2);
    if (e.lento > 1) { e.lento = 0; e.n_ = (e.n_ || 0) + 1; const z = e.via.at(-1); if (e.via.length === 1 && hypot(z[0] - e.x, z[1] - e.y) < 1.3 && e.k !== 'camion') { e.via = []; continue; } const ex = new Float64Array(N); for (const o of S) if (o !== e && o.vel < .15) ex[casella(o.x, o.y)] += 5; e.via = strada(g, s.m.T, e.x, e.y, z[0], z[1], ex) || []; } }
}
function fuori(g, e, r) { const cx = floor(e.x), cy = floor(e.y); if (!libero(g, e.x, e.y)) { const p = vicinoLibero(g, e.x, e.y), d = hypot(p[0] - e.x, p[1] - e.y) || 1, k = min(d, .3); e.x += (p[0] - e.x) / d * k; e.y += (p[1] - e.y) / d * k; return; } for (let y = cy - 1; y <= cy + 1; y++) for (let x = cx - 1; x <= cx + 1; x++) { if (!dentro(x, y) || g[ix(x, y)]) continue; const px = max(x, min(x + 1, e.x)), py = max(y, min(y + 1, e.y)), dx = e.x - px, dy = e.y - py, d = hypot(dx, dy); if (d < r && d > .0001) { e.x += dx / d * (r - d); e.y += dy / d * (r - d); } } }
export const guadagno = (s, q) => s.B.filter(b => b.q === q && b.k === 'miniera' && b.pr >= 1 && s.m.D[b.g].resta > 0 && chi(s, b.cam)).reduce((a, b) => { const h = COMANDO[q], d = hypot(b.x - h[0], b.y - h[1]) - 3; return a + CARICO[s.m.D[b.g].c] / (5.2 + 2 * max(2, d) / 1.15) * 60; }, SCORTA * 60);
