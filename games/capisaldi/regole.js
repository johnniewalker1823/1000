// Regole: carta, movimento, rifornimenti, combattimento, tempo. Nessun disegno: tutto si prova con node.
import { BATTAGLIE } from './battaglie.js';
const { max, min, round, floor, abs } = Math;
export const LX = 8, LY = 11, N = LX * LY, SCO = 3;
export const PX = [], PY = [], VIC = [];
for (let i = 0; i < N; i++) { const y = floor(i / LX), x = i % LX; PX.push(x + .5 + (y & 1) * .5); PY.push(y * .866); }
for (let i = 0; i < N; i++) { const y = floor(i / LX), x = i % LX, o = y & 1; VIC.push([[x + 1, y], [x - 1, y], [x + o, y - 1], [x - 1 + o, y - 1], [x + o, y + 1], [x - 1 + o, y + 1]].filter(([a, b]) => a >= 0 && a < LX && b >= 0 && b < LY).map(([a, b]) => b * LX + a)); }
export const ix = (x, y) => y * LX + x;
const cubo = i => { const y = floor(i / LX), x = i % LX - (y - (y & 1)) / 2; return [x, y, -x - y]; };
export const dist = (a, b) => { const A = cubo(a), B = cubo(b); return max(abs(A[0] - B[0]), abs(A[1] - B[1]), abs(A[2] - B[2])); };
// come si chiamano, passo, forza contro persone e contro carri, resistenza agli attacchi, portata
export const TIPI = {
  fan: { n: 'Fanteria', mv: 12, a: 3.2, c: 1.3, ga: 1, val: 1, d: 'Tiene il terreno. Se sta ferma scava, fino a tre volte.' },
  sci: { n: 'Sciatori', mv: 16, a: 3.3, c: 1.4, ga: 1, val: 1.1, d: 'Passano veloci nel bosco e nella neve.' },
  cav: { n: 'Cavalleria', mv: 24, a: 2.9, c: .7, ga: 1, val: 1.1, d: 'Va lontano. Forte all’aperto, debole contro le trincee.' },
  car: { n: 'Carri', mv: 18, a: 4.3, c: 3.4, ga: 1, val: 1.5, d: 'Le trincee li fermano meno. In bosco, in altura e fra le case valgono poco.' },
  art: { n: 'Artiglieria', mv: 8, a: 2.7, c: 1.4, ga: 3, val: 1.3, d: 'Colpisce a tre caselle e rovina le trincee. O si sposta o spara.' },
};
export const TERRA = { '.': ['Terreno aperto', 1], b: ['Bosco', 1.4], c: ['Altura', 1.35], v: ['Case', 1.5], g: ['Lago gelato', .8], m: ['Mine', .8], f: ['Fiume', .7], a: ['Acqua', 1] };
export const METEO = {
  sereno: ['Sereno', 'Nessun impaccio.'], coperto: ['Coperto', 'Niente aerei, nessun impaccio.'], nebbia: ['Nebbia', 'Cannoni a metà, carri meno efficaci, niente aerei.'], pioggia: ['Pioggia', 'Con il fango, fuori strada si va più piano.'], neve: ['Neve', 'Fuori strada si va più piano.'], gelo: ['Gelo', 'Chi è senza pane perde forza più in fretta. Fuori strada si va più piano, tranne sugli sci.'], piena: ['Piena', 'Il fiume non si passa e i ponti non ci sono più.'], notte: ['Notte', 'Attacchi meno efficaci. Muoversi stanca di più.'],
};
// carta di ogni battaglia, una volta sola
export const CARTE = Object.fromEntries(BATTAGLIE.map(b => {
  const T = b.carta.join('').split(''), S = new Set(), RS = new Uint8Array(N), P = new Uint8Array(N), O = new Uint8Array(N), F = new Uint8Array(N); if (T.length !== N) throw new Error('carta ' + b.id + ' ' + T.length);
  for (const r of b.strade) r.forEach(([x, y], k) => { const i = ix(x, y); RS[i] = 1; if (k) { const j = ix(...r[k - 1]); if (dist(i, j) !== 1) throw new Error(`strada ${b.id} ${r[k - 1]} ${r[k]}`); S.add(i * N + j); S.add(j * N + i); } });
  for (const [x, y] of b.ponti || []) P[ix(x, y)] = 1; for (const [x, y] of b.opere || []) O[ix(x, y)] = 1; for (const [x, y] of b.fragili || []) F[ix(x, y)] = 1;
  const L = {}; for (const [n, x, y] of b.luoghi) L[ix(x, y)] = n;
  return [b.id, { b, T, S, RS, P, O, F, L, obj: b.obj.map(([x, y, v, q]) => ({ i: ix(x, y), v, q })), fonti: [b.fonti0.map(p => ix(...p)), b.fonti1.map(p => ix(...p))], dep: (b.deposito || []).map(p => ix(...p)), usc: b.fuga ? b.fuga.i.map(p => ix(...p)) : [], sco: b.scorte || SCO }];
}));
export const carta = s => CARTE[s.b], meteo = s => carta(s).b.meteo[s.t - 1];
export const luogo = (s, i) => carta(s).L[i] || TERRA[carta(s).T[i]][0].toLowerCase();
// numeri a caso dentro lo stato: la partita ripresa continua uguale
const caso = s => { s.r = (s.r + 0x6D2B79F5) | 0; let t = Math.imul(s.r ^ s.r >>> 15, 1 | s.r); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
export const su = (s, i) => { for (const u of s.U) if (u.i === i) return u; return null; };
const nem = (s, q, i) => { for (const j of VIC[i]) { const u = su(s, j); if (u && u.q !== q && u.t !== 'art') return true; } return false; }; // zona controllata dall'altro
export const intatto = (s, i) => carta(s).P[i] && !(s.rotti[i] >= s.t) && meteo(s) !== 'piena';
export function nuova(id, seme) {
  const c = CARTE[id], b = c.b, s = { b: id, r: seme | 0, seme, t: 1, q: 0, U: [], O: [], rotti: {}, minato: c.T.map(x => x === 'm' ? 1 : 0), persi: [0, 0], usciti: [0, 0], giorni: 0, n: 0, esito: null, orig: [0, 0] };
  for (const q of [0, 1]) for (const [t, n, x, y, o] of q ? b.sue : b.mie) if (!o.t || o.t <= 1) entra(s, q, t, n, ix(x, y), o); s.O = c.T.map((_, i) => { let a = 99, z = 99; for (const u of s.U) { const d = dist(u.i, i); if (u.q) z = min(z, d); else a = min(a, d); } return a < z ? 0 : 1; }); for (const o of c.obj) s.O[o.i] = o.q; for (const u of s.U) s.O[u.i] = u.q;
  const D = arriva(s, 1); s.sup = [{}, {}]; for (const u of s.U) if (u.q && D[u.i] >= 0) s.sup[1][u.id] = 1; apri(s, []); return s;
}
function entra(s, q, t, n, i, o) {
  const T = carta(s).T, viste = new Set([i]), F = [i]; let k = -1; while (F.length) { const j = F.shift(); if (!su(s, j) && T[j] !== 'a' && T[j] !== 'f' && T[j] !== 'm') { k = j; break; } for (const v of VIC[j]) if (!viste.has(v) && T[v] !== 'a') { viste.add(v); F.push(v); } } if (k < 0) return null;
  const u = { id: ++s.n, q, t, n, i: k, h: o.hp || 10, st: o.st || 0, tr: o.tr || 0, r: carta(s).sco, m: 0, f: 0, fermo: 0 }; if (o.moto) u.moto = 1; if (o.via) u.via = o.via; s.U.push(u); s.orig[q]++; s.O[k] = q; return u;
}
// ---------- movimento ----------
export function costo(s, u, a, b) { // da a a b; 0 = non si passa
  const c = carta(s), T = c.T[b], w = meteo(s); if (T === 'a') return 0; const st = c.S.has(a * N + b), B = c.b;
  if (T === 'f' && !intatto(s, b)) return c.P[b] && c.F[b] ? 0 : w === 'piena' || u.t === 'car' || u.t === 'art' || !B.ponti || B.fragili ? 0 : 99;
  if (T === 'f') return st ? 4 : 6; if (st && !(c.T[a] === 'f' && !intatto(s, a))) return 3;
  if (T === 'm' && s.minato[b] && u.q !== (B.mineMie ?? -1)) return 99;
  if (B.legati === u.q) return 99; let k = u.t === 'sci' ? (T === 'b' || T === 'c' ? 5 : 4) : T === 'b' ? (u.t === 'car' ? 13 : u.t === 'art' ? 8 : 6) : T === 'c' ? (u.t === 'car' ? 9 : u.t === 'art' ? 8 : u.t === 'cav' ? 7 : 6) : 4;
  if ((w === 'neve' || w === 'gelo' || w === 'pioggia') && u.t !== 'sci') k += 2; return k;
}
export const passo = u => (u.moto ? 18 : TIPI[u.t].mv) - (u.st >= 70 ? TIPI[u.t].mv * .33 : 0);
// caselle raggiungibili: Map casella → { c, da }. Si passa fra i propri, ci si ferma vicino agli avversari
export function mosse(s, u) {
  const M = new Map([[u.i, { c: 0, da: -1 }]]); if (u.m) return M; const pv = passo(u), Q = [u.i], occ = new Map(s.U.map(e => [e.i, e.q])), zoc = new Map(), z = i => { let v = zoc.get(i); if (v === undefined) zoc.set(i, v = nem(s, u.q, i)); return v; };
  while (Q.length) { let k = 0; for (let j = 1; j < Q.length; j++) if (M.get(Q[j]).c < M.get(Q[k]).c) k = j; const a = Q.splice(k, 1)[0], ca = M.get(a).c; if (a !== u.i && z(a)) continue; for (const b of VIC[a]) { const o = occ.get(b); if (o !== undefined && o !== u.q) continue; const k = costo(s, u, a, b); if (!k) continue; let n = ca + k; if (n > pv) { if (a === u.i) n = pv; else continue; } const v = M.get(b); if (!v || v.c > n) { M.set(b, { c: n, da: a }); if (!v) Q.push(b); else if (!Q.includes(b)) Q.push(b); } } }
  for (const [i] of [...M]) if (i !== u.i && occ.has(i)) M.get(i).no = 1; return M;
}
export function strada(M, i) { const P = [i]; let k = i; while (M.get(k)?.da >= 0) { k = M.get(k).da; P.unshift(k); } return P; }
// ---------- rifornimenti ----------
export function arriva(s, q) { // caselle dove arrivano pane e colpi
  const c = carta(s), B = c.b, R = B.raggio[q], D = new Int16Array(N).fill(-1), Q = [], occ = new Map(s.U.map(e => [e.i, e.q])), ok = i => { const o = occ.get(i); if (o !== undefined) return o === q; return !nem(s, q, i); };
  for (const i of [...c.fonti[q], ...c.dep.filter(i => s.O[i] === q && occ.get(i) === q)]) if (occ.get(i) === undefined || occ.get(i) === q) { D[i] = 0; Q.push(i); }
  while (Q.length) { let k = 0; for (let j = 1; j < Q.length; j++) if (D[Q[j]] < D[Q[k]]) k = j; const a = Q.splice(k, 1)[0]; for (const b of VIC[a]) { const T = c.T[b]; if (T === 'a' || T === 'f' && !intatto(s, b) || T === 'm' && s.minato[b] && q === 1 && 0) continue; const st = c.S.has(a * N + b); if (!st && B.soloStrada === q && dist(b, a) && D[a] > 900) continue; const n = D[a] + (B.soloStrada === q ? (st ? 1 : 1000) : st ? 1 : T === 'b' || T === 'c' ? 4 : 3); if (n > (B.soloStrada === q ? 1040 : R) || D[b] >= 0 && D[b] <= n) continue; if (!ok(b)) continue; D[b] = n; Q.push(b); } }
  return D;
}
// ---------- combattimento ----------
const eff = u => (1 - .5 * u.st / 100) * (u.r <= 0 ? .5 : 1) * u.h / 10;
export const riparo = (s, i, u) => TERRA[carta(s).T[i]][1] * (carta(s).O[i] ? 1.15 : 1);
export const portata = u => TIPI[u.t].ga;
export const puo = (s, u, e, da = u.i) => { const d = dist(da, e.i); if (u.f || u.q === e.q || d > portata(u) || d < 1) return false; return !(u.t === 'art' && (u.m || da !== u.i)); };
// esito previsto: numeri con la virgola. L'esito vero arrotonda in su o in giù, niente di più
export function prevedi(s, u, e, da = u.i) {
  const c = carta(s), w = meteo(s), V = [], art = u.t === 'art', duro = e.t === 'car', T = c.T[e.i], fatt = (k, n, v) => { if (abs(k - 1) > .01) V.push([n, k, v]); return k; };
  let a = TIPI[u.t][duro ? 'c' : 'a'] * eff(u); if (u.h < 10) V.push(['In pochi', u.h / 10, 'io']); if (u.st >= 15) V.push(['Stanchezza', 1 - .5 * u.st / 100, 'io']); if (u.r <= 0) V.push(['Senza colpi', .5, 'io']);
  const ch = T === 'b' || T === 'v' || T === 'c'; if (u.t === 'car') a *= fatt(ch ? .6 : 1, 'Carri nel chiuso', 'lui'); if (u.t === 'cav') a *= e.tr ? fatt(.55, 'Cavalli contro trincee', 'lui') : fatt(ch ? 1 : 1.3, 'Carica all’aperto', 'io');
  if (u.t !== 'art' && c.T[da] === 'f') a *= fatt(.6, 'Dal fiume', 'io'); if (u.t !== 'art' && c.T[da] === 'm' && s.minato[da] && u.q === 1) a *= fatt(.65, 'Fra le mine', 'io');
  const mw = w === 'nebbia' ? (art ? .5 : u.t === 'car' ? .75 : 1) : w === 'notte' ? .8 : 1; a *= fatt(mw, METEO[w][0], 'io');
  let ap = 0; for (const j of VIC[e.i]) { const x = su(s, j); if (x && x.q === u.q && x !== u && j !== da) ap++; } if (!art) a *= fatt(1 + min(3, ap) * .14, `Appoggio di ${ap === 1 ? 'uno' : ap === 2 ? 'due' : 'tre'}`, 'io');
  const pr = fatt(riparo(s, e.i, e), c.O[e.i] ? 'Opere e terreno' : TERRA[T][0], 'lui'), pt = fatt(1 + e.tr * (u.t === 'car' ? .15 : .3), 'Trincea', 'lui'); let x = min(e.h, a / pr / pt);
  // risposta di chi si difende, e dei cannoni che lo coprono
  let y = 0, cop = null; if (!art || dist(da, e.i) === 1) { y = TIPI[e.t][u.t === 'car' ? 'c' : 'a'] * eff(e) * (e.t === 'art' ? .5 : .85) * (1 + e.tr * .12) / (u.t === 'car' ? 1 : (TERRA[c.T[da]][1] + 1) / 2) * (w === 'notte' ? .85 : 1); if (u.t === 'car' && ch) y *= 1.4; for (const k of s.U) if (k !== e && k.q === e.q && k.t === 'art' && dist(k.i, da) <= 2 && k.r > 0 && w !== 'nebbia') { cop = k; break; } if (cop) y += .8 * eff(cop); }
  y = min(u.h, y); const st = e.st + 5 + 8 * x, via = x >= .9 && st >= 58 + 13 * e.tr && e.h - x > .5 ? 1 : 0, dove = via ? rifugio(s, e, da) : -1; if (via && dove < 0) x = min(e.h, x + 2);
  return { x, y, V, via, dove, cop, muore: x >= e.h - .02, muoio: y >= u.h - .02 };
}
export function rifugio(s, e, da) { let b = -1, bv = -1e9; const S = null; for (const j of VIC[e.i]) { if (su(s, j) || !costo(s, e, e.i, j) || carta(s).T[j] === 'f' && !intatto(s, j) || carta(s).T[j] === 'm' && s.minato[j]) continue; const d = dist(j, da); if (d < 2) continue; let v = d * 2 - (nem(s, e.q, j) ? 3 : 0) + riparo(s, j, e) + (carta(s).RS[j] ? .5 : 0); let vic = 99; for (const f of carta(s).fonti[e.q]) vic = min(vic, dist(j, f)); v -= vic * .3; if (v > bv) { bv = v; b = j; } } return b; }
export const forbice = x => [floor(x + .02), Math.ceil(x - .02)];
const tira = (s, x) => { const a = floor(x + .02), k = x - a; return k > .02 && caso(s) < k ? a + 1 : a; };
const toglie = (s, u, ev, k) => { s.U = s.U.filter(x => x !== u); if (k === 'esce') s.usciti[u.q]++; else if (k !== 'parte') s.persi[u.q]++; ev.push({ k, id: u.id, i: u.i, q: u.q, t: u.t, n: u.n }); };
const possesso = (s, u) => { s.O[u.i] = u.q; };
// ---------- ordini ----------
export function muovi(s, u, i, ev = [], M = mosse(s, u)) {
  const P = strada(M, i), c = carta(s); if (P.length < 2) return ev; ev.push({ k: 'muove', id: u.id, P, q: u.q, t: u.t }); const lungo = M.get(i).c > passo(u) * .6; u.m = 1; u.tr = 0; u.st = min(100, u.st + (lungo ? 8 : 3) + (u.t === 'cav' && lungo ? 3 : 0) + (meteo(s) === 'notte' ? 4 : 0));
  for (let k = 1; k < P.length; k++) { const j = P[k]; u.i = j; possesso(s, u); if (c.F[j] && u.t === 'car') { s.rotti[j] = 99; ev.push({ k: 'crolla', i: j }); for (const v of VIC[j]) if (!su(s, v) && c.T[v] !== 'f' && c.T[v] !== 'a') { u.i = v; break; } break; } if (c.T[j] === 'm' && s.minato[j] && u.q === 1 && u.t === 'car') { u.h -= 1; ev.push({ k: 'mina', i: j, id: u.id }); } }
  if (c.O[u.i]) u.tr = 1; if (u.h <= 0) { toglie(s, u, ev, 'cade'); return ev; } if (esce(s, u)) toglie(s, u, ev, 'esce'); return ev;
}
const esce = (s, u) => { const f = carta(s).b.fuga; return f && f.q === u.q && s.t >= f.da && carta(s).usc.includes(u.i); };
export const uscite = (s, q) => { const f = carta(s).b.fuga; return f && f.q === q && s.t >= f.da ? carta(s).usc : []; };
export function attacca(s, u, e, ev = []) {
  const p = prevedi(s, u, e), x = min(e.h, tira(s, p.x)), y = min(u.h, tira(s, p.y)); u.f = 1; e.h -= x; u.h -= y; u.st = min(100, u.st + 9 + 5 * p.y); e.st = min(100, e.st + 5 + 8 * p.x); if (s.sup && !s.sup[u.q][u.id]) u.r = max(0, u.r - 1);
  if (e.tr && (u.t === 'art' || p.x > .5)) e.tr--; ev.push({ k: 'attacca', id: u.id, su: e.id, da: u.i, a: e.i, x, y, t: u.t, te: e.t, q: u.q, cop: p.cop?.id });
  if (e.h <= 0) toglie(s, e, ev, 'cade'); else if (p.via && p.dove >= 0) { ev.push({ k: 'ripiega', id: e.id, P: [e.i, p.dove], q: e.q, t: e.t }); e.i = p.dove; e.tr = 0; possesso(s, e); } if (u.h <= 0) toglie(s, u, ev, 'cade'); return ev;
}
// i cannoni contro un ponte: rotto per oggi e per il prossimo turno dell'altra parte
export const puoPonte = (s, u, i) => u.t === 'art' && !u.f && !u.m && !carta(s).F[i] && intatto(s, i) && dist(u.i, i) <= 3 && !!carta(s).b.ponti && meteo(s) !== 'nebbia';
export function rompi(s, u, i, ev = []) { u.f = 1; u.st = min(100, u.st + 6); s.rotti[i] = s.t + 1; ev.push({ k: 'ponte', id: u.id, da: u.i, i, q: u.q }); return ev; }
// ---------- turno ----------
function apri(s, ev) { // comincia il turno di s.q
  const c = carta(s), B = c.b, q = s.q, sc = c.sco;
  if (q === 0) { const w = meteo(s); if (w === 'piena' && B.meteo[s.t - 2] !== 'piena') { ev.push({ k: 'piena' }); for (const u of [...s.U]) if (c.T[u.i] === 'f') { u.h -= 4; if (u.h <= 0) { toglie(s, u, ev, 'cade'); continue; } let b = -1, m = 99; for (let i = 0; i < N; i++) if (c.T[i] !== 'f' && c.T[i] !== 'a' && !su(s, i)) { const d = dist(i, u.i) + (s.O[i] === u.q ? 0 : .5); if (d < m) { m = d; b = i; } } ev.push({ k: 'ripiega', id: u.id, P: [u.i, b], q: u.q, t: u.t, h: 4 }); u.i = b; u.tr = 0; } } }
  for (const [t, n, x, y, o] of q ? B.sue : B.mie) if (o.t === s.t && s.t > 1) { const u = entra(s, q, t, n, ix(x, y), o); if (u) ev.push({ k: 'arriva', id: u.id, i: u.i, q, n }); } for (const u of [...s.U]) if (u.q === q && u.via === s.t) toglie(s, u, ev, 'parte');
  for (const e of B.eventi || []) if (e.t === s.t && (e.q ?? 0) === q) { if (e.k === 'scorte') for (const u of s.U) if (u.q === e.q) u.r = min(sc, u.r + e.n); ev.push({ k: 'nota', s: e.s, che: e.k, q: e.q }); }
  if (q === 0 && B.aerei && s.t >= B.aerei.da && s.t <= B.aerei.a && ['sereno'].includes(meteo(s))) { const mir = B.fuga?.q === 1 ? c.usc[0] : c.obj[0].i, E = s.U.filter(u => u.q === 1).sort((a, b) => dist(a.i, mir) - dist(b.i, mir) || a.id - b.id).slice(0, B.aerei.n); for (const u of E) { u.h -= 1; u.st = min(100, u.st + 12); ev.push({ k: 'aerei', i: u.i, id: u.id }); if (u.h <= 0) toglie(s, u, ev, 'cade'); } }
  const D = arriva(s, q); s.sup ||= [{}, {}]; s.sup[q] = {}; for (const u of [...s.U]) if (u.q === q) { u.m = 0; u.f = 0; const ok = D[u.i] >= 0; if (ok) { s.sup[q][u.id] = 1; u.r = min(sc, u.r + 2); } else { if (!B.lento || !(s.t & 1)) u.r = max(0, u.r - 1); if (!u.r) { const g = meteo(s) === 'gelo' && u.t !== 'sci' ? 2 : 1; u.h -= g; u.st = min(100, u.st + 8); ev.push({ k: 'fame', id: u.id, i: u.i, h: g }); if (u.h <= 0) toglie(s, u, ev, 'cade'); } } }
  return ev;
}
export function chiudi(s, ev = []) { // finisce il turno di s.q e comincia l'altro
  const c = carta(s), B = c.b, q = s.q; for (const u of [...s.U]) { if (u.q !== q) continue; if (!u.m && !u.f) { const ok = s.sup[q][u.id]; u.st = max(0, u.st - (ok ? 28 : u.r > 0 ? 16 : 0)); u.tr = min(u.t === 'fan' || u.t === 'sci' ? 3 : 1, u.tr + 1); } if (u.moto && u.f) delete u.moto; if (c.T[u.i] === 'm' && s.minato[u.i] && q === 1) { s.minato[u.i] = 0; ev.push({ k: 'sminato', i: u.i }); } if (B.guasti && u.t === 'car' && (u.m || u.f)) { u.h -= 1; ev.push({ k: 'guasto', id: u.id, i: u.i }); if (u.h <= 0) toglie(s, u, ev, 'cade'); } }
  if (q === 1) { if (B.giornata && s.t <= B.giornata.a) { const u = su(s, ix(...B.giornata.i)); if (s.O[ix(...B.giornata.i)] === 0 && !(u && u.q)) s.giorni++; } if (s.t >= B.turni) { finisci(s); return ev; } s.t++; } s.q = 1 - q; if (!s.U.some(u => u.q === 0) && s.t < 99) { finisci(s); return ev; } apri(s, ev); if (!s.U.some(u => u.q === 0)) finisci(s); return ev;
}
export const corridoio = s => { const B = carta(s).b; return !!B.corridoio && arriva(s, 0)[ix(...B.corridoio.a)] >= 0 && s.O[ix(...B.corridoio.a)] === 0; };
// conteggio: [voce, punti, spiegazione]
export function conto(s) {
  const c = carta(s), B = c.b, L = []; let ob = 0; for (const o of c.obj) if (s.O[o.i] === 0) ob += o.v; if (c.obj.length) L.push(['Luoghi in mano tua', ob]); if (B.giornata) L.push([`Turni di resistenza: ${s.giorni}`, s.giorni * B.giornata.v]); if (B.corridoio) L.push(['Strada di Bastogne aperta', corridoio(s) ? B.corridoio.v : 0]); if (B.fuga?.q === 0) L.push([`Reparti usciti: ${s.usciti[0]}`, s.usciti[0] * B.fuga.punti]); L.push([`Reparti avversari fuori combattimento: ${s.persi[1]}`, s.persi[1] * B.colpo]); if (B.fuga?.q === 1) L.push([`Reparti avversari sfuggiti: ${s.usciti[1]}`, s.usciti[1] * B.fuga.punti]); L.push([`Reparti tuoi perduti: ${s.persi[0]}`, s.persi[0] * B.persa]); return L;
}
export const punti = s => conto(s).reduce((a, x) => a + x[1], 0);
export const stelle = s => carta(s).b.soglie.filter(x => punti(s) >= x).length;
export function finisci(s) { s.esito = stelle(s); }
export const copia = s => ({ ...s, U: s.U.map(u => ({ ...u })), O: s.O.slice(), rotti: { ...s.rotti }, minato: s.minato.slice(), persi: s.persi.slice(), usciti: s.usciti.slice(), orig: s.orig.slice(), sup: [{ ...s.sup[0] }, { ...s.sup[1] }] });
