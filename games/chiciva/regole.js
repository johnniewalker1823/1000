// Le regole della valle: premi, giudizi, viaggi, scontri, razzie, paese che cresce. Niente disegno: si prova con node.
import { genera, LUOGHI, PIAZZA, BACHECA, OPERE, CASE, LX, LY, cella, centro, strada, dritto, vicina, campoDa, pieno } from './mappa.js';
import { GENTE, ORDINE, NEMICI } from './gente.js';
const { hypot, min, max, sqrt, floor, abs, exp, atan2, cos, sin, PI, round } = Math;
export const DT = .1, PAESE = 9, PASSO = .66, LIV = { facile: { cassa: 260, neve: 840, raz: 165, cre: 270, lira: 1.35, duri: .72 }, medio: { cassa: 220, neve: 780, raz: 140, cre: 200, lira: 1.1, duri: .84 }, difficile: { cassa: 200, neve: 720, raz: 118, cre: 160, lira: 1.05, duri: .92 } };
export const GUARDIA = 75, MAXP = 900;
export function nuova(seme, liv = 'medio') {
  const s = { ver: 1, seme, liv, t: 0, rs: seme % 2147483647 || 7, cassa: LIV[liv].cassa, fid: .6, tR: LIV[liv].raz * .75, fam: 4, case: [1, 1, 1, 1], op: {}, L: [], E: [], F: [], A: [], n: 1, parla: 3, giro: 0, tFam: 40, difesa: 100, esito: null, come: '', conto: { pagati: 0, morti: 0, liberi: 0, respinte: 0, persi: 0, entrate: 0, premi: 0 }, storia: [] };
  prepara(s); s.L = s.m.L.map((l, i) => ({ k: l.k, x: l.x, y: l.y, st: LUOGHI[l.k].liv === 1 || l.k === 'rocca' ? 'noto' : 'ignoto', premio: 0, vita: 60, tC: LIV[liv].cre * (.7 + caso(s) * .8), piu: 0 })); s.L.push({ k: 'paese', x: PIAZZA[0], y: PIAZZA[1], st: 'libero', premio: 0, vita: 100 });
  s.L.forEach((l, i) => { if (i < PAESE) for (const f of LUOGHI[l.k].f) nemico(s, f, i); });
  // si comincia in tre, sempre diversi, ma almeno una persona robusta e almeno una che non teme le bestie
  let T; do T = mescola(s, ORDINE).slice(0, 3); while (T.includes('agnese') || !T.some(k => ['corrado', 'ruben'].includes(k)) || (T.includes('corrado') && T.includes('elio'))); s.coda = mescola(s, ORDINE.filter(k => !T.includes(k))); T.forEach((k, i) => entra(s, k, 5.9 + i * .7, 12.4)); return s;
}
const mescola = (s, A) => { A = [...A]; for (let i = A.length - 1; i > 0; i--) { const j = floor(caso(s) * (i + 1)); [A[i], A[j]] = [A[j], A[i]]; } return A; };
export function caso(s) { s.rs = s.rs * 48271 % 2147483647; return (s.rs - 1) / 2147483646; }
export function prepara(s) { Object.defineProperty(s, 'm', { value: genera(s.seme), enumerable: false, configurable: true }); Object.defineProperty(s, '_', { value: { ev: [], D: s.m.L.map(l => campoDa(s.m.G, l.x, l.y)) }, enumerable: false, configurable: true }); s._.piaz = campoDa(s.m.G, ...PIAZZA); }
const ev = (s, k, o = {}) => s._.ev.push({ k, ...o });
function nemico(s, k, casa, o = {}) { const l = s.L[casa] || s.m.L[casa], q = NEMICI[k], a = caso(s) * 6.28, R = .25 + caso(s) * .6, [x, y] = libera(s, l.x + cos(a) * R * (l.k === 'rocca' ? 1.9 : 1.15), l.y + .3 + sin(a) * R * .6), d = LIV[s.liv].duri, f = { id: s.n++, k, casa, x, y, px: x, py: y, hx: x, hy: y, hp: q.v * d, v: q.v * d, f: q.f * d, st: 'casa', cd: caso(s), via: [], a: PI / 2, fer: 0, vel: 0, ...o }; s.F.push(f); return f; }
function entra(s, k, x, y) { const q = GENTE[k], e = { id: s.n++, k, x, y, px: x, py: y, hp: q.v, v: q.v, st: 'libero', L: -1, fat: 0, m: 10, exp: 0, arma: 0, cd: 0, via: [], a: PI / 2, vel: 0, fer: 0, deve: 0, t: caso(s) * 3, noi: {}, visti: {}, posto: null, dentro: '' }; s.E.push(e); return e; }
export const libera = (s, x, y) => pieno(s.m, x, y, 1) || !s.m.G[cella(x, y)] ? centro(vicina(s.m.G, x, y)) : [x, y];
export const vivi = s => s.E.filter(e => e.st !== 'morto');
export const nido = (s, i) => s.F.filter(f => f.casa === i && f.hp > 0 && f.st === 'casa');
const dist = (a, b) => hypot(a.x - b.x, a.y - b.y);
// ---------- forza ----------
// quanto vale davvero una persona in quel posto: chi ama quel lavoro rende di più, chi ne ha paura di meno
export const colpo = (e, tag = []) => { const q = GENTE[e.k]; return q.f * (1 + .22 * e.arma) * (1 + e.exp) * (tag.includes(q.ama) ? 1.3 : 1) * (tag.includes(q.teme) ? .85 : 1); };
export const forzaDi = (G, tag) => { let v = 0, f = 0; for (const e of G) { v += e.hp + (GENTE[e.k].cura && G.length > 1 ? 25 : 0); f += colpo(e, tag) * (GENTE[e.k].g ? 1.1 : 1); } return sqrt(v * f); };
export const forzaF = F => { let v = 0, f = 0; for (const e of F) { v += e.hp; f += e.f * (NEMICI[e.k].g ? 1.2 : 1); } return 1.3 * sqrt(v * f); };
export const tipo = l => l.st === 'ignoto' ? 'vedere' : l.st === 'noto' ? 'liberare' : 'guardia';
const occupati = ['attesa', 'va', 'lotta', 'guarda', 'aposta'];
export const con = (s, i, no) => s.E.filter(e => e.L === i && occupati.includes(e.st) && e !== no);
export const lontano = (s, e, i) => i === PAESE ? s._.piaz[cella(...libera(s, e.x, e.y))] : s._.D[i][cella(...libera(s, e.x, e.y))];
// ---------- il giudizio: che cosa tira e che cosa trattiene, tutto in monete ----------
function conta(s, e, i, R, comp) {
  const q = GENTE[e.k], l = s.L[i], T = tipo(l), tag = i === PAESE ? [] : LUOGHI[l.k].tag, G = [...comp, e], M = [], su = (k, v, x) => { if (abs(v) >= 1) M.push({ k, v, x }); };
  su('soldi', R / G.length * q.avid * (.72 + .5 * s.fid)); if (T !== 'guardia') { if (tag.includes(q.ama)) su(q.ama, 20); if (q.ama === 'fama') su('fama', 9 + 7 * LUOGHI[l.k].liv); } if (T === 'vedere' && q.curioso) su('curioso', 24); if (T === 'guardia' && q.ama === 'casa') su('casa', 26); if (q.ama === 'cura' && comp.length) su('cura', 34);
  const am = comp.find(o => o.k === q.amico); if (am) su('amico', 18, am.k); const ri = comp.find(o => o.k === q.rivale); if (ri) su('rivale', -75, ri.k);
  if (tag.includes(q.teme) && T !== 'guardia') su('teme', -(am ? 18 : 46) * (T === 'vedere' ? .6 : 1), q.teme); su('lontano', -(6 + lontano(s, e, i) * 1.5)); if (e.fat > .3) su('stanco', -(e.fat - .3) * 80); if (e.hp < e.v * .9) su('ferito', -(1 - e.hp / e.v) * 90);
  let r = 0; if (T === 'liberare') { r = forzaF(nido(s, i)) * (q.cieco || 1) / max(1, forzaDi(G, tag)); su('forte', -q.prud * 58 * r ** 1.6); } else su('forte', -q.prud * (T === 'vedere' ? 13 : 11)); return { u: M.reduce((a, m) => a + m.v, 0), M, r, n: G.length };
}
const senza = (c, k) => c.u - (c.M.find(m => m.k === k)?.v || 0);
export function perche(c) { if (senza(c, 'rivale') > 0 && c.M.some(m => m.k === 'rivale')) return 'rivale'; if (c.M.some(m => m.k === 'teme') && senza(c, 'teme') > 0) return 'teme'; for (const k of ['ferito', 'stanco']) if (c.M.some(m => m.k === k && m.v < -12) && senza(c, k) > 0) return k; return 'poco'; }
// esito: si, compagnia (ci andrebbe, ma non con così pochi), no. pk = il motivo che decide
export function giudizio(s, e, i, R, comp = con(s, i, e)) {
  const q = GENTE[e.k], l = s.L[i], T = tipo(l); let c = conta(s, e, i, R, comp); const via = (esito, pk) => ({ ...c, esito, pk });
  if (e.hp < e.v * .55) return via('no', 'ferito'); if (e.fat > .82) return via('no', 'stanco'); if (R <= 0) return via('no', 'poco'); if (T !== 'liberare' && comp.length) return via('no', 'pieno'); if (T === 'guardia' && l.guardia) return via('no', 'pieno');
  const sola = q.ama === 'cura' && !comp.length && T === 'liberare';
  if (T === 'liberare' && (c.r > q.lim || sola)) { // quanta gente servirebbe, e quanto resterebbe a testa
    const altri = s.E.filter(o => o !== e && !comp.includes(o) && o.k !== q.rivale && ['libero', 'riposa', 'cura', 'compra', 'torna'].includes(o.st) && o.hp > o.v * .55).sort((a, b) => forzaDi([b], []) - forzaDi([a], [])), K = [...comp]; let d = c; while ((d.r > q.lim || K.length < 1) && altri.length) { K.push(altri.shift()); d = conta(s, e, i, R, K); }
    c = d; if (d.r > q.lim) return via('no', 'forte'); if (d.u <= 0) return via('no', perche(d)); return via('compagnia', 'compagnia');
  }
  if (c.u <= 0) return via('no', perche(c)); return via('si', c.M.filter(m => m.v > 0).sort((a, b) => b.v - a.v)[0].k);
}
// ---------- quello che può fare chi gioca ----------
export function affiggi(s, i, R) { const l = s.L[i]; if (!l || s.esito !== null) return false; R = max(0, min(MAXP, round(R))); const d = R - l.premio; if (d > s.cassa) return false; if (d < 0 && l.premio && con(s, i).some(e => e.st !== 'attesa')) return false; s.cassa -= d; if (!l.premio && R) { ev(s, 'premio', { i }); s.conto.premi++; for (const e of s.E) delete e.visti[i]; } l.premio = R; if (!R) for (const e of con(s, i)) { libero(e); e.t = 1; } s.parla = min(s.parla, .8); return true; }
export const impegnato = (s, i) => con(s, i).some(e => e.st !== 'attesa');
export function costruisci(s, k) { if (s.op[k] !== undefined || s.cassa < OPERE[k].c) return false; s.cassa -= OPERE[k].c; s.op[k] = .02; ev(s, 'lavori', { o: k }); return true; }
export const fatta = (s, k) => s.op[k] >= 1;
export function entrate(s) { return LIV[s.liv].lira * (s.fam * .15 + s.L.reduce((a, l, i) => a + (i < PAESE && l.st === 'libero' ? LUOGHI[l.k].rende : 0), 0)); }
export const posti = s => min(CASE.length, 4 + 2 * s.L.filter((l, i) => i < PAESE && l.st === 'libero').length);
// ---------- un passo di tempo ----------
export function passo(s) {
  if (s.esito !== null) return; const dt = DT; s.t += dt; for (const e of s.E) { e.px = e.x; e.py = e.y; } for (const f of s.F) { f.px = f.x; f.py = f.y; } for (const c of s.A) { c.px = c.x; c.py = c.y; }
  const en = entrate(s) * dt; s.cassa += en; s.conto.entrate += en; paese(s, dt); nidi(s, dt); parlano(s, dt); gruppi(s, dt); for (const e of s.E) vive(s, e, dt); for (const f of s.F) bestia(s, f, dt); spinte(s, dt); s.F = s.F.filter(f => f.hp > 0);
  s.E = s.E.filter(e => e.st !== 'morto' || (e.t += dt) < 4); if (floor(s.t / 15) > s.storia.length - 1) s.storia.push([s.fam, round(s.cassa)]);
  if (s.fine) { if ((s.fine -= dt) <= 0) { s.esito = 1; s.come = 'passo'; } } else if (s.fam <= 0) { s.esito = 0; s.come = 'vuoto'; } else if (!vivi(s).length && s.t > 5) { s.esito = 0; s.come = 'soli'; } else if (s.t >= LIV[s.liv].neve) { s.esito = 0; s.come = 'neve'; }
}
function paese(s, dt) {
  for (const k in s.op) if (s.op[k] < 1) { s.op[k] += dt / 16; if (s.op[k] >= 1) { s.op[k] = 1; ev(s, 'pronta', { o: k }); } } for (let i = 0; i < s.case.length; i++) if (s.case[i] < 1) s.case[i] = min(1, s.case[i] + dt / 14);
  const sotto = s.F.some(f => f.st === 'razzia' && f.meta === PAESE && hypot(f.x - 6.5, f.y - 12.3) < 5); if (!sotto) s.L[PAESE].vita = min(100, s.L[PAESE].vita + dt * 2);
  if (s.fam + s.A.length < posti(s) && s.fid > .3 && !sotto && (s.tFam -= dt) <= 0) { s.tFam = 46 - 20 * s.fid; s.A.push({ id: s.n++, x: 6.5, y: 17.9, px: 6.5, py: 17.9, via: [], k: 'carro', c: s.fam + s.A.length, a: -PI / 2, vel: 0, fer: 0 }); ev(s, 'arrivano'); }
  for (const c of s.A) { const p = CASE[min(CASE.length - 1, c.c)]; if (!c.d) { c.d = libera(s, p[0] + (p[0] < 6.5 ? .8 : -.8), p[1] + .25); } if (va(s, c, c.d[0], c.d[1], .75, dt, .35)) { c.fatto = 1; s.fam++; while (s.case.length < s.fam) s.case.push(.05); ev(s, 'famiglia', { x: p[0], y: p[1] }); } } s.A = s.A.filter(c => !c.fatto);
  const lib = s.L.filter((l, i) => i < PAESE && l.st === 'libero').length, pt = s.fam * .6 + lib + (fatta(s, 'locanda') ? 1.6 : 0), so = [3.9, 5.2, 6.6, 8.2]; const na = s.arrivi || 0; if (na < so.length && pt >= so[na] && s.coda.length) { s.arrivi = na + 1; const k = s.coda.shift(), e = entra(s, k, 6.5, 17.8); e.nuovo = 1; ev(s, 'gente', { id: e.id, c: k }); }
  if (fatta(s, 'guardia')) { s.tg = (s.tg || 0) - dt; if (s.tg <= 0) { const T = OPERE.guardia, f = s.F.filter(f => f.hp > 0 && f.st !== 'casa' && hypot(f.x - T.x, f.y - T.y) < 3.8).sort((a, b) => hypot(a.x - T.x, a.y - T.y) - hypot(b.x - T.x, b.y - T.y))[0]; if (f) { s.tg = 1.7; danno(s, f, 6.5, null); ev(s, 'freccia', { x: T.x, y: T.y - 1.2, X: f.x, Y: f.y }); } } }
}
function nidi(s, dt) {
  const Q = LIV[s.liv]; for (let i = 0; i < PAESE; i++) { const l = s.L[i], d = LUOGHI[l.k]; if (l.st === 'libero') { if (!s.F.some(f => f.meta === i && f.st === 'razzia')) l.vita = min(60, l.vita + dt); continue; }
    if (con(s, i).some(e => ['lotta', 'aposta'].includes(e.st))) continue; if (l.k !== 'rocca' && (l.tC -= dt) <= 0) { l.tC = Q.cre; if (l.piu < (l.k === 'grotta' ? 1 : 3)) { l.piu++; nemico(s, d.piu, i); ev(s, 'cresce', { i }); } }
  }
  // una razzia alla volta per tutta la valle: più nidi ci sono, più spesso arriva; parte più facilmente da vicino
  const N = [...s.L.keys()].filter(i => i < PAESE && s.L[i].st !== 'libero' && (s.L[i].k !== 'rocca' || s.t > 300) && !con(s, i).some(e => ['lotta', 'aposta'].includes(e.st))); if (!N.length || (s.tR -= dt) > 0) return;
  s.tR = Q.raz * (.8 + caso(s) * .4) / sqrt(1 + N.length * .55); const P = N.map(i => 1 / (4 + lon(s, i, PAESE))), tot = P.reduce((a, b) => a + b, 0); let u = caso(s) * tot, k = 0; while (k < N.length - 1 && (u -= P[k]) > 0) k++; const i = N[k], d = LUOGHI[s.L[i].k], M = [...s.L.keys()].filter(j => j === PAESE || s.L[j].st === 'libero').sort((a, b) => lon(s, i, a) - lon(s, i, b)), meta = M[caso(s) < .7 ? 0 : min(1, M.length - 1)], n = min(4, 1 + floor(s.t / 240) + (s.L[i].k === 'rocca' ? 1 : 0)); s.banda = (s.banda || 0) + 1; for (let k = 0; k < n; k++) nemico(s, d.piu, i, { st: 'razzia', meta, banda: s.banda }); ev(s, 'razzia', { i, meta, n });
}
const lon = (s, i, j) => { const p = s.L[j]; return s._.D[i][cella(...libera(s, p.x, p.y))]; };
// ---------- uno alla volta, davanti alla bacheca ----------
function parlano(s, dt) {
  for (const e of s.E) if (e.pensa && (e.pensa.t -= dt) <= 0) { const p = e.pensa; e.pensa = null; if (['libero', 'riposa', 'cura'].includes(e.st)) decide(s, e, p.i); }
  if ((s.parla -= dt) > 0 || s.E.some(e => e.pensa)) return; const P = [...s.L.keys()].filter(i => s.L[i].premio > 0); if (!P.length) { s.parla = .6; return; }
  for (let n = 0; n < s.E.length; n++) { const e = s.E[s.giro++ % s.E.length]; if (!['libero', 'riposa', 'cura'].includes(e.st) || e.nuovo || (e.st !== 'libero' && (e.hp < e.v * .7 || e.fat > .45))) continue; let b = null; for (const i of P) { if ((e.noi[i] || 0) > s.t) continue; const c = con(s, i, e); if (c.some(o => o.st === 'lotta')) continue; const f = [s.L[i].premio, s.L[i].st, ...c.map(o => o.k)].join(), v = e.visti[i]; if (v && v.f === f && v.t > s.t) continue; const g = giudizio(s, e, i, s.L[i].premio, c); if (g.pk === 'pieno') continue; const p = { si: 1000, compagnia: 500, no: 0 }[g.esito] + g.u; if (!b || p > b.p) b = { i, g, p, f }; } if (!b) continue; e.visti[b.i] = { f: b.f, t: s.t + 24 }; e.pensa = { i: b.i, esito: b.g.esito, pk: b.g.pk, M: b.g.M, u: b.g.u, t: 1.9 }; ev(s, 'pensa', { id: e.id }); s.parla = .5; return; }
  s.parla = .5;
}
function decide(s, e, i) { const l = s.L[i]; if (!l.premio) return; const g = giudizio(s, e, i, l.premio); if (g.esito === 'no') return; e.dentro = ''; e.L = i; e.t = 0; e.posto = null; e.via = []; e.st = g.esito === 'compagnia' ? 'attesa' : 'va'; ev(s, e.st === 'va' ? 'parte' : 'aspetta', { id: e.id, i }); if (e.st === 'va') chiama(s, i); }
// chi aspettava parte con gli altri, se adesso gli conviene
function chiama(s, i) { for (const e of con(s, i)) if (e.st === 'attesa') { const g = giudizio(s, e, i, s.L[i].premio); if (g.esito === 'si') { e.st = 'va'; e.t = 0; e.via = []; e.posto = null; ev(s, 'parte', { id: e.id, i }); } } }
function gruppi(s, dt) {
  if ((s.tg2 = (s.tg2 || 0) - dt) > 0) return; s.tg2 = .8; for (let i = 0; i < PAESE; i++) { const C = con(s, i), W = C.filter(e => e.st === 'attesa'); if (!W.length) continue; const l = s.L[i]; if (tipo(l) !== 'liberare' || !l.premio) { W.forEach(libero); continue; }
    if (W.every(e => giudizio(s, e, i, l.premio, C.filter(o => o !== e)).esito === 'si')) { W.forEach(e => { e.st = 'va'; e.t = 0; e.via = []; e.posto = null; ev(s, 'parte', { id: e.id, i }); }); continue; }
    for (const e of W) { const g = giudizio(s, e, i, l.premio, C.filter(o => o !== e)); if (g.esito === 'no' || e.t > 38) { libero(e); e.noi[i] = s.t + (g.esito === 'no' ? 6 : 22); e.sfoga = { pk: g.esito === 'no' ? g.pk : 'compagnia', t: 2.4 }; break; } } }
}
const libero = e => { e.st = 'libero'; e.L = -1; e.posto = null; e.via = []; e.t = 1; e.dentro = ''; e.bers = 0; };
const PORTE = { locanda: [6.5, 10.62], erbe: [5.05, 13.62], fucina: [7.95, 13.62] };
// ---------- la vita di ognuno ----------
function vive(s, e, dt) {
  const q = GENTE[e.k]; if (e.sfoga && (e.sfoga.t -= dt) <= 0) e.sfoga = null; if (e.st === 'morto') return; e.t += dt; e.cd = max(0, e.cd - dt); if (e.st === 'terra') return aTerra(s, e, dt);
  const cam = ['va', 'torna', 'fuga', 'aposta'].includes(e.st); e.fat = max(0, min(1, e.fat + dt * (e.st === 'lotta' || e.st === 'difende' ? .013 : cam ? .0035 : e.dentro === 'locanda' ? -.045 : ['libero', 'attesa', 'riposa', 'cura'].includes(e.st) ? -.011 : 0))); if (['libero', 'attesa', 'riposa', 'cura', 'compra'].includes(e.st)) e.hp = min(e.v, e.hp + dt * (e.dentro === 'erbe' ? 5 : 1)); if (e.pensa) { e.vel = 0; return; }
  if (['libero', 'attesa', 'riposa', 'cura', 'compra', 'torna'].includes(e.st) && e.t > .3 && difende(s, e)) return;
  if (e.st === 'libero') {
    if (e.nuovo) { if (va(s, e, 6.5, 12.6, q.vel, dt, .3)) { e.nuovo = 0; e.t = 0; } return; }
    if (e.hp < e.v * .8 && fatta(s, 'erbe')) { e.st = 'cura'; e.via = []; return; } if (e.fat > .32 && fatta(s, 'locanda')) { e.st = 'riposa'; e.via = []; return; } if (!e.arma && e.m >= 45 && fatta(s, 'fucina')) { e.st = 'compra'; e.via = []; return; }
    if (!e.posto || e.t > e.pausa) { e.t = 0; e.pausa = 5 + caso(s) * 6; const a = caso(s) * 6.28; e.posto = libera(s, 6.5 + cos(a) * 1.15, 12.75 + sin(a) * .75); } va(s, e, ...e.posto, q.vel * .55, dt, .12); return;
  }
  if (e.st === 'cura' || e.st === 'riposa' || e.st === 'compra') { const o = { cura: 'erbe', riposa: 'locanda', compra: 'fucina' }[e.st]; if (!e.dentro) { if (va(s, e, ...PORTE[o], q.vel, dt, .22)) { e.dentro = o; e.t = 0; } return; } e.vel = 0; const spendi = (c, r) => { const v = min(c, e.m); if (v <= 0) return; e.m -= v; s.cassa += v * r; ev(s, 'spende', { o, n: round(v * r) }); }; if (o === 'erbe' && e.hp >= e.v) { spendi(12, .6); libero(e); } if (o === 'locanda' && e.fat <= .02) { spendi(16, .6); libero(e); } if (o === 'fucina' && e.t > 4) { spendi(45, .6); e.arma = 1; ev(s, 'lama', { id: e.id }); libero(e); } return; }
  if (e.st === 'attesa') { if (!e.posto) { const u = new Set(s.E.filter(o => o !== e && o.st === 'attesa').map(o => o.np)); let n = 0; while (u.has(n)) n++; e.np = n; e.posto = libera(s, 5.75 + (n % 4) * .5, 11.72 + floor(n / 4) * .4); } if (va(s, e, ...e.posto, q.vel, dt, .12)) e.a = -PI / 2; return; }
  if (e.st === 'torna' || e.st === 'fuga') { if (va(s, e, 6.5, 12.0, q.vel * (e.st === 'fuga' ? 1.35 : 1), dt, .8)) { if (e.deve) { e.m += e.deve; s.conto.pagati += e.deve; s.fid = min(1, s.fid + .035); ev(s, 'paga', { id: e.id, n: round(e.deve) }); e.deve = 0; } libero(e); } return; }
  if (e.st === 'difende') { const F = razziatori(s, e); if (!F.length) { libero(e); return; } if (scappa(s, e, F)) return; return lotta(s, e, F, dt); }
  const l = s.L[e.L]; if (!l || !l.premio) { e.st = 'torna'; e.L = -1; return; } const T = tipo(l);
  if (e.st === 'va') {
    const bis = s.F.filter(f => f.st !== 'casa' && f.hp > 0 && dist(f, e) < 1.3); if (bis.length && T !== 'vedere') { lotta(s, e, bis, dt); return; }
    if (T === 'vedere') { if (e.t > 1 && hypot(l.x - e.x, l.y - e.y) < 3 || va(s, e, l.x, l.y, q.vel, dt, 2.7)) { l.st = 'noto'; e.deve = l.premio; l.premio = 0; e.st = 'torna'; e.L = -1; e.via = []; s.conto.visti = (s.conto.visti || 0) + 1; e.fatto = 1; ev(s, 'visto', { i: s.L.indexOf(l), id: e.id }); } return; }
    if (T === 'guardia') { const [gx, gy] = e.L === PAESE ? [6.5, 13.0] : [l.x, l.y + .5]; if (va(s, e, ...libera(s, gx, gy), q.vel, dt, .5)) { e.st = 'guarda'; e.t = 0; l.guardia = GUARDIA; } return; }
    // ci si ritrova poco prima del posto, poi si va insieme
    if (!e.posto) e.posto = ritrovo(s, e.L, con(s, e.L).indexOf(e)); if (va(s, e, ...e.posto, q.vel, dt, .3)) { e.st = 'aposta'; e.t = 0; } return;
  }
  if (e.st === 'aposta') { e.vel = 0; e.a = atan2(l.y - e.y, l.x - e.x); const C = con(s, e.L); if (e.t > 1.2 && (C.every(o => o.st !== 'va') || e.t > 26 || C.some(o => o.st === 'lotta'))) { if (giudizio(s, e, e.L, l.premio, C.filter(o => o !== e && o.st !== 'va' && o.st !== 'attesa')).r <= q.lim * 1.15) { const F = nido(s, e.L); for (const o of C) if (o.st === 'aposta') { o.st = 'lotta'; o.t = 0; o.via = []; } ev(s, 'assalto', { i: e.L, n: F.length }); } else if (e.t > 26) { e.noi[e.L] = s.t + 30; e.sfoga = { pk: 'forte', t: 2.4 }; e.st = 'torna'; e.L = -1; } } return; }
  if (e.st === 'lotta') { const F = nido(s, e.L); if (!F.length) return libera_(s, e.L); if (scappa(s, e, F)) return; return lotta(s, e, F, dt); }
  if (e.st === 'guarda') { l.guardia -= dt; const F = s.F.filter(f => f.hp > 0 && f.st === 'razzia' && hypot(f.x - l.x, f.y - l.y) < 4); if (F.length) { if (scappa(s, e, F)) { l.guardia = 0; return; } lotta(s, e, F, dt); } else { const [gx, gy] = e.L === PAESE ? [6.5, 13.0] : [l.x, l.y + .5], a = floor(e.t / 7) * 1.9; va(s, e, ...libera(s, gx + cos(a) * .6, gy + sin(a) * .4), q.vel * .5, dt, .15); } if (l.guardia <= 0 && !F.length) { e.deve = l.premio; l.premio = 0; l.guardia = 0; e.st = 'torna'; e.L = -1; ev(s, 'guardiafatta', { id: e.id }); } }
}
function ritrovo(s, i, n) { const l = s.L[i], P = strada(s.m, l.x, l.y, 6.5, 12.3, pericoli(s, i)), D = 3.1; let d = 0, a = [l.x, l.y], p = P.at(-1) || a; for (const b of P) { const k = hypot(b[0] - a[0], b[1] - a[1]); if (d + k >= D) { const u = (D - d) / k; p = [a[0] + (b[0] - a[0]) * u, a[1] + (b[1] - a[1]) * u]; break; } d += k; a = b; } const g = n * 2.4, R = n ? .34 + n * .07 : 0; return libera(s, p[0] + cos(g) * R, p[1] + sin(g) * R); }
function libera_(s, i) { const l = s.L[i], C = s.E.filter(e => e.L === i && ['lotta', 'aposta', 'va', 'terra'].includes(e.st)), q = l.premio / max(1, C.length); for (const e of C) { e.deve = q; if (e.st !== 'terra') { e.st = 'torna'; e.L = -1; e.via = []; e.t = 0; e.gioia = 2.5; } else e.salvo = 1; e.exp = min(.3, e.exp + .05); } l.premio = 0; l.st = 'libero'; l.vita = 60; s.fid = min(1, s.fid + .04); s.conto.liberi++; ev(s, 'liberato', { i, n: C.length }); for (const o of s.E) if (o.L === i && o.st === 'attesa') libero(o); if (l.k === 'rocca') s.fine = 4; }
const razziatori = (s, e) => s.F.filter(f => f.hp > 0 && f.st === 'razzia' && hypot(f.x - 6.5, f.y - 12.6) < (e.st === 'difende' ? 6.4 : 4.4));
function difende(s, e) { const F = razziatori(s, e); if (!F.length || (e.noi.d || 0) > s.t) return false; const q = GENTE[e.k]; if (hypot(e.x - 6.5, e.y - 12.6) > 5 || e.hp < e.v * .5) return false; if (q.avid > 1.2 && s.fid < .75 && s.L[PAESE].vita > 60) return false; const G = s.E.filter(o => o === e || o.st === 'difende' || (o.st === 'guarda' && o.L === PAESE)), r = forzaF(F) * (q.cieco || 1) / max(1, forzaDi(G, [])); if (r > q.lim * (q.ama === 'casa' ? 1.8 : 1.25) && G.length < 3) return false; e.st = 'difende'; e.dentro = ''; e.via = []; e.L = -1; e.t = 0; e.pensa = null; ev(s, 'difende', { id: e.id }); return true; }
function scappa(s, e, F) { const q = GENTE[e.k], G = s.E.filter(o => o === e || (['lotta', 'difende', 'guarda'].includes(o.st) && dist(o, e) < 3.5)), V = F.filter(f => dist(f, e) < 4), r = forzaF(V) / max(1, forzaDi(G, [])); if (!(e.hp < e.v * q.resta && r > .72) && !(r > (q.cieco ? 2.6 : 1.4))) return false; const i = e.L; e.st = 'fuga'; e.L = -1; e.via = []; e.bers = 0; e.noi[i >= 0 ? i : 'd'] = s.t + (i >= 0 ? 45 : 25); e.fat = min(1, e.fat + .1); ev(s, 'fugge', { id: e.id, r }); return true; }
function aTerra(s, e, dt) { const v = s.F.some(f => f.hp > 0 && dist(f, e) < 2.6), am = s.E.some(o => ['lotta', 'difende', 'guarda'].includes(o.st) && dist(o, e) < 4.5); if (e.t > 1.6 && s.E.some(o => e.con?.includes(o.id) && o.st === 'fuga')) { e.hp = e.v * .08; e.st = 'fuga'; e.L = -1; e.via = []; e.t = 0; ev(s, 'rialza', { id: e.id }); return; } const casa = hypot(e.x - 6.5, e.y - 12.6) < 4; if (casa && e.t > 5) e.salvo = 1; if (e.salvo || (!v && e.t > 3)) { e.hp = e.v * .2; e.st = 'torna'; e.L = -1; e.via = []; e.salvo = 0; e.t = 0; ev(s, 'rialza', { id: e.id }); return; } if (am) e.t = min(e.t, 2); if (v && e.t > 7) { e.st = 'morto'; e.t = 0; s.fid = max(0, s.fid - .16); s.conto.morti++; (s.croci ||= []).push([e.k]); ev(s, 'muore', { id: e.id, c: e.k, x: e.x, y: e.y }); } }
// ---------- scontri ----------
function danno(s, t, d, da) { t.hp -= d; t.col = s.t; if (t.hp <= 0) { t.hp = 0; if (GENTE[t.k]) { t.con = s.E.filter(o => o !== t && ((t.L >= 0 && o.L === t.L && o.st !== 'attesa') || dist(o, t) < 3)).map(o => o.id); t.st = 'terra'; t.t = 0; t.pensa = null; ev(s, 'cade', { id: t.id, x: t.x, y: t.y }); } else ev(s, 'vinto', { c: t.k, x: t.x, y: t.y, a: t.a }); } }
function lotta(s, e, F, dt) {
  const q = GENTE[e.k] || NEMICI[e.k], eroe = !!GENTE[e.k]; if (eroe && q.cura) { const C = s.E.filter(o => o !== e && ['lotta', 'difende', 'guarda'].includes(o.st) && dist(o, e) < 5).sort((a, b) => a.hp / a.v - b.hp / b.v)[0]; if (C && C.hp < C.v * .95) { if (dist(C, e) > .95) va(s, e, C.x, C.y + .35, q.vel, dt, .7); else { C.hp = min(C.v, C.hp + q.cura * dt); if ((e.tc = (e.tc || 0) - dt) <= 0) { e.tc = 1.2; ev(s, 'cura', { x: C.x, y: C.y, id: e.id }); } e.vel = 0; e.a = atan2(C.y - e.y, C.x - e.x); } return; } }
  let b = F.find(f => f.id === e.bers && f.hp > 0), bd = b ? dist(b, e) - .5 : 1e9; for (const f of F) { const d = dist(f, e) + (s.E.concat(s.F).filter(o => o !== e && o.bers === f.id).length) * .22; if (f.hp > 0 && d < bd) { bd = d; b = f; } } if (!b) return; e.bers = b.id; const d = dist(b, e), g = q.g || .66; if (d > g || (q.g && !libVista(s, e, b))) { va(s, e, b.x, b.y, q.vel, dt, g * .92); return; }
  if (q.g && d < 1.1 && !eroe === false && e.cd > .25) { const a = atan2(e.y - b.y, e.x - b.x), [x, y] = libera(s, e.x + cos(a) * .8, e.y + sin(a) * .8); va(s, e, x, y, q.vel * .75, dt, .1); return; }
  e.vel = 0; e.a = atan2(b.y - e.y, b.x - e.x); if (e.cd > 0) return; e.cd = q.g ? 1.5 : 1; const f = (eroe ? colpo(e, tagDi(b)) : e.f) * (q.g ? 1.5 : 1) * (.85 + caso(s) * .3); ev(s, q.g ? 'freccia' : 'colpo', { id: e.id, x: e.x, y: e.y - (q.g ? .6 : 0), X: b.x, Y: b.y - (q.g ? .3 : 0), a: e.a, n: f }); e.mena = s.t; danno(s, b, f, e);
}
const tagDi = b => NEMICI[b.k]?.bestia ? ['bestie'] : ['uomini'];
const libVista = (s, a, b) => !s.m.rocce.some(o => { const dx = b.x - a.x, dy = b.y - a.y, L = dx * dx + dy * dy || 1, u = max(0, min(1, ((o.x - a.x) * dx + (o.y - a.y) * dy) / L)); return hypot(a.x + dx * u - o.x, a.y + dy * u - o.y) < o.r * .8; });
function bestia(s, f, dt) {
  if (f.hp <= 0) return; f.cd = max(0, f.cd - dt); const q = NEMICI[f.k], E = s.E.filter(e => ['lotta', 'difende', 'guarda', 'fuga', 'aposta', 'va', 'torna'].includes(e.st) && e.hp > 0 && !e.dentro), l = s.L[f.casa];
  if (f.st === 'casa') { const vic = E.filter(e => hypot(e.x - l.x, e.y - l.y) < (e.st === 'lotta' ? 4.4 : e.st === 'fuga' ? 1.3 : e.st === 'torna' ? .9 : e.L === f.casa ? 1.9 : 1.2)); if (vic.length) return lotta(s, f, vic, dt); if (hypot(f.x - f.hx, f.y - f.hy) > .3) va(s, f, f.hx, f.hy, q.vel * .6, dt, .15); else { f.vel = 0; f.bers = 0; if (caso(s) < .003) { const a = caso(s) * 6.28;[f.hx, f.hy] = libera(s, l.x + cos(a) * (l.k === 'rocca' ? 1.4 : .8), l.y + .35 + sin(a) * .4); } if (f.hp < f.v) f.hp = min(f.v, f.hp + dt * .8); } return; }
  if (f.st === 'ritorno') { if (va(s, f, l.x, l.y + .3, q.vel, dt, .6)) { if (l.st === 'libero') f.hp = 0; else if (nido(s, f.casa).length < LUOGHI[l.k].f.length + 3) { f.st = 'casa'; f.hx = f.x; f.hy = f.y; } else f.hp = 0; } return; }
  const vic = E.filter(e => (e.st !== 'fuga' && e.st !== 'torna' && dist(e, f) < 1.7) || ((e.st === 'difende' || e.st === 'guarda') && dist(e, f) < 2.6)); if (vic.length) return lotta(s, f, vic, dt);
  const M = s.L[f.meta]; if (M.st !== 'libero') { f.st = 'ritorno'; f.via = []; return; } const [tx, ty] = f.meta === PAESE ? bersCasa(s, f) : [M.x, M.y]; if (!va(s, f, ...libera(s, tx, ty), q.vel * .82, dt, .45)) return; f.vel = 0; if (f.cd <= 0) { f.cd = 1; f.mena = s.t; M.vita -= f.f * .62; ev(s, 'danneggia', { x: f.x, y: f.y, i: f.meta }); }
  if (M.vita <= 0) { if (f.meta === PAESE) { M.vita = 70; const p = CASE[s.case.length - 1]; s.fam--; s.case.pop(); s.conto.persi++; const r = min(30, s.cassa); s.cassa -= r; s.fid = max(0, s.fid - .06); ev(s, 'persa', { x: p[0], y: p[1], n: round(r) }); for (const o of s.F) if (o.banda === f.banda) { o.st = 'ritorno'; o.via = []; } } else { M.st = 'noto'; M.vita = 60; M.tC = LIV[s.liv].cre; M.piu = 0; s.conto.liberi--; for (const e of con(s, f.meta)) { e.st = 'torna'; e.L = -1; } if (M.premio) { s.cassa += M.premio; M.premio = 0; } M.guardia = 0; const i = f.meta; for (const o of s.F) if (o.banda === f.banda) { o.st = 'casa'; o.casa = i; [o.hx, o.hy] = libera(s, M.x + (caso(s) - .5), M.y + .3); o.via = []; } ev(s, 'ripreso', { i }); } }
}
function bersCasa(s, f) { const k = CASE[f.id % max(1, s.case.length)]; return [k[0], k[1] + .3]; }
// ---------- camminare ----------
export function va(s, e, x, y, vel, dt, R = .15) {
  const G = s.m.G, d0 = hypot(x - e.x, y - e.y); if (e.qui && (hypot(e.qui[0] - x, e.qui[1] - y) > .3 || d0 > R + 1.1)) e.qui = null; if (e.osta > 0 && d0 < R + .75 && e.fi && hypot(e.fi[0] - x, e.fi[1] - y) < .3) e.qui = [x, y]; if (d0 < R || e.qui) { e.vel = 0; e.via = []; e.osta = 0; return true; }
  if (!e.via.length || !e.fi || hypot(e.fi[0] - x, e.fi[1] - y) > .5 || (e.tv = (e.tv || 0) - dt) <= 0) { const ex = GENTE[e.k] ? pericoli(s, e.L, e.osta > 1 ? fermi(s, e) : null) : e.osta > 1 ? fermi(s, e) : undefined; e.via = strada(s.m, e.x, e.y, x, y, ex); e.fi = [x, y]; e.tv = 1.6 + (e.id % 5) * .15; if (!e.via.length) { e.vel = 0; return d0 < R + .6; } }
  while (e.via.length > 1 && hypot(e.via[0][0] - e.x, e.via[0][1] - e.y) < .22) e.via.shift(); const [tx, ty] = e.via[0], d = hypot(tx - e.x, ty - e.y); if (e.via.length === 1 && d < .1) { e.vel = 0; e.via = []; return d0 < R + .45; }
  let dx = (tx - e.x) / (d || 1), dy = (ty - e.y) / (d || 1); // si scansa chi è davanti, sempre dalla stessa parte
  for (const o of tutti(s)) { if (o === e || o.hp <= 0 || o.dentro || o.st === 'terra') continue; const ox = o.x - e.x, oy = o.y - e.y, D = hypot(ox, oy); if (D > .85 || D < .01) continue; const av = (ox * dx + oy * dy) / D; if (av < .3) continue; if (o.vel > .1 && cos(o.a - atan2(dy, dx)) > .6 && o.vel >= vel * .9) continue; const la = -(ox * dy - oy * dx), lato = abs(la) < .06 ? 1 : la > 0 ? -1 : 1, k = (1 - D / .85) * 1.5 * av; dx += -dy * lato * k; dy += dx * lato * k; const n = hypot(dx, dy) || 1; dx /= n; dy /= n; }
  // chi resta impigliato fa due passi indietro o di lato, poi riprova
  if (e.osta > 1 && !(e.scan > 0)) { let m = 0; for (let k = 0; k < 8; k++) { const a = k * PI / 4 + caso(s) * .7, l = [.25, .5, .75].filter(r => !pieno(s.m, e.x + cos(a) * r, e.y + sin(a) * r, 1)).length + caso(s) * .8 - (tutti(s).some(o => o !== e && hypot(o.x - e.x - cos(a) * .5, o.y - e.y - sin(a) * .5) < .35) ? 1.5 : 0); if (l > m) { m = l; e.sa = a; } } e.scan = .7; e.osta = 0; e.tm = 0; e.mx = undefined; }
  if (e.scan > 0) { e.scan -= dt; dx = cos(e.sa); dy = sin(e.sa); if (e.scan <= 0) e.tv = 0; }
  const len = G[cella(e.x, e.y)] > 1 ? .72 : 1, V = vel * PASSO * len * (e.k === 'orso' && e.st !== 'casa' ? 1.1 : 1); e.vel += (V - e.vel) * min(1, dt * 7); const a0 = atan2(dy, dx); e.a = a0; let nx = e.x + dx * e.vel * dt, ny = e.y + dy * e.vel * dt; if (pieno(s.m, nx, ny)) { if (!pieno(s.m, nx, e.y)) ny = e.y; else if (!pieno(s.m, e.x, ny)) nx = e.x; else if (!pieno(s.m, e.x, e.y)) { const b = [.6, -.6, 1.2, -1.2, 1.9, -1.9].map(k => [e.x + cos(a0 + k) * e.vel * dt, e.y + sin(a0 + k) * e.vel * dt]).find(p => !pieno(s.m, ...p)); if (b) [nx, ny] = b; else { nx = e.x; ny = e.y; } } else { const [cx, cy] = libera(s, e.x, e.y), D = hypot(cx - e.x, cy - e.y) || 1; nx = e.x + (cx - e.x) / D * .08; ny = e.y + (cy - e.y) / D * .08; } }
  const m = hypot(nx - e.x, ny - e.y); e.fatti = (e.fatti || 0) + m; if ((e.tm = (e.tm || 0) + dt) > .8) { const g = hypot(e.x - (e.mx ?? e.x), e.y - (e.my ?? e.y)); e.osta = e.mx !== undefined && g < .13 * vel ? (e.osta || 0) + 1 : 0; if (e.osta > 1) e.tv = 0; e.mx = e.x; e.my = e.y; e.tm = 0; } s._.prova?.(e, m, vel * PASSO * dt); e.x = nx; e.y = ny; return false;
}
const tutti = s => s._.tt === s.t ? s._.T : (s._.tt = s.t, s._.T = [...s.E, ...s.F, ...s.A]);
// chi viaggia gira al largo dai posti occupati, tranne quello dove sta andando
function pericoli(s, L, X = null) { X ||= new Map(); s.m.L.forEach((l, i) => { if (i === L || s.L[i].st === 'libero') return; for (let y = l.y - 2; y <= l.y + 2; y += .5) for (let x = l.x - 2; x <= l.x + 2; x += .5) { const d = hypot(x - l.x, y - l.y); if (d < 2.05 && x > 0 && y > 0 && x < LX && y < LY) X.set(cella(x, y), (X.get(cella(x, y)) || 0) + 5 - d * 1.5); } }); return X; }
const fermi = (s, e) => { const X = new Map(); for (const o of tutti(s)) if (o !== e && !(o.vel > .1) && !o.dentro) for (const [a, b] of [[0, 0], [.3, 0], [-.3, 0], [0, .3], [0, -.3]]) X.set(cella(o.x + a, o.y + b), 3); return X; };
function spinte(s, dt) { const T = tutti(s).filter(e => (e.hp > 0 || e.c !== undefined) && !e.dentro && e.st !== 'terra' && e.st !== 'morto'); for (let i = 0; i < T.length; i++) for (let j = i + 1; j < T.length; j++) { const a = T[i], b = T[j], dx = b.x - a.x, dy = b.y - a.y, d = hypot(dx, dy); const R = .4; if (d >= R) continue; const k = (R - d) * .3, ux = d > .01 ? dx / d : .7, uy = d > .01 ? dy / d : .7, fa = b.vel > .1 && !(a.vel > .1) ? .7 : a.vel > .1 && !(b.vel > .1) ? .3 : .5; prova(s, a, -ux * k * 2 * fa, -uy * k * 2 * fa); prova(s, b, ux * k * 2 * (1 - fa), uy * k * 2 * (1 - fa)); } }
function prova(s, e, dx, dy) { if (!pieno(s.m, e.x + dx, e.y + dy)) { e.x += dx; e.y += dy; } else if (!pieno(s.m, e.x + dx, e.y)) e.x += dx; else if (!pieno(s.m, e.x, e.y + dy)) e.y += dy; }
export { LUOGHI, OPERE, PIAZZA, BACHECA, CASE, GENTE, NEMICI, LX, LY };
