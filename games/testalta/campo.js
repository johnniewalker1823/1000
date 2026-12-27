// Il campo: ventidue persone che giocano davvero, viste dall’alto. Solo logica, senza disegno: si prova con node.
// Metri e secondi. x di traverso, y per il lungo. La squadra 0 (chi gioca) attacca verso y positivo.
const { hypot, min, max, abs, sqrt, exp, atan2, cos, sin, PI, sign, round, log } = Math;
export const cl = (v, a = 0, b = 1) => max(a, min(b, v));
export const semi = s => { let a = s >>> 0 || 1; return () => { a = a + 0x6D2B79F5 >>> 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; };
const giroA = (a, b) => { let d = (b - a) % (2 * PI); if (d > PI) d -= 2 * PI; if (d < -PI) d += 2 * PI; return d; };
// ---- regole per età (fonte in ELENCO.md): giocatori, campo, porta, area, fuorigioco (0 no, 1 dall’area di rigore, 2 dalla metà campo), tempi
export function regole(eta) {
  if (eta <= 10) return { n: 7, L: 60, W: 40, gw: 5, gh: 1.9, al: 11, aw: 22, fg: 0, tempi: 3, min: 15, dist: 6 };
  if (eta <= 12) return { n: 9, L: 72, W: 48, gw: 6, gh: 2, al: 16.5, aw: 33, fg: 1, tempi: 3, min: 20, dist: 7 };
  return { n: 11, L: 104, W: 66, gw: 7.32, gh: 2.44, al: 16.5, aw: 40.3, fg: 2, tempi: 2, min: eta <= 14 ? 35 : 45, dist: 9.15 };
}
// ---- il corpo a ogni età: velocità, calcio, lancio, altezza
export function corpo(eta) { const k = cl((eta - 9) / 9); return { vm: 5.2 + 2.7 * k, calcio: 16 + 11 * k, lancio: 19 + 28 * k, alt: 1.34 + .44 * k }; }
export const MODULI = {
  7: [['P', 0, 0], ['D', -.42, .1], ['D', .42, .1], ['M', -.68, .5], ['M', 0, .4], ['M', .68, .5], ['A', 0, .92]],
  9: [['P', 0, 0], ['D', -.62, .13], ['D', 0, .05], ['D', .62, .13], ['M', -.7, .52], ['M', 0, .42], ['M', .7, .52], ['A', -.26, .92], ['A', .26, .92]],
  11: [['P', 0, 0], ['D', -.74, .16], ['D', -.25, .05], ['D', .25, .05], ['D', .74, .16], ['M', -.42, .5], ['M', 0, .36], ['M', .42, .5], ['A', -.76, .86], ['A', 0, .95], ['A', .76, .86]],
};
// posto in campo per ruolo: difesa, mezzo, fascia, punta (lato -1 o 1)
export function posto(n, ruolo, lato = 1) { const M = MODULI[n]; const q = { difesa: ['D', n === 7 ? .42 : n === 9 ? 0 : .25], mezzo: ['M', n === 11 ? .42 : 0], fascia: [n === 11 ? 'A' : 'M', .8], punta: ['A', n === 9 ? .26 : 0] }[ruolo]; let b = 1, m = 9; M.forEach((x, i) => { if (x[0] !== q[0]) return; const d = abs(x[1] - q[1] * lato); if (d < m) { m = d; b = i; } }); return b; }
const AT = 3.2, G = 9.8; // attrito della palla sull’erba, gravità
// ---- quanto vale un punto del campo per chi attacca verso s
export function vale(F, x, y, s) { const D = hypot(x, F.L / 2 - y * s), a = abs(x) / max(1, D); return .012 + .055 * cl((y * s + F.L / 2) / F.L) ** 2 + .48 * exp(-max(0, D - 5) / 9.5) * (1 - .55 * a * a); }
export function golDa(S, p, x = S.b.x, y = S.b.y) {
  const F = S.F, s = p.s, D = hypot(x, F.L / 2 - y * s), a = (F.L / 2 - y * s) / max(.5, D), po = S.g.find(q => q.t !== p.t && q.r === 'P' && !q.fuori); let k = .95 * exp(-max(0, D - 5) / (p.calcio * .31)) * cl(a * 1.15) ** 1.4 * F.gw / 7.32;
  for (const q of S.g) { if (q.t === p.t || q.r === 'P' || q.fuori || q.giu > 0) continue; const u = ((q.x - x) * (0 - x) + (q.y - y) * (F.L / 2 * s - y)) / D / D; if (u < .02 || u > .95) continue; const l = abs((q.x - x) * (F.L / 2 * s - y) - (q.y - y) * (0 - x)) / D, w = .7 + F.gw / 2 * u * .5; if (l < w) k *= .52; }
  if (!po || abs(po.y - F.L / 2 * s) > 9 || po.giu > 0) k = min(.95, k * 1.9 + .1); else k *= 1 + min(.6, abs(po.x - x * (1 - .9)) * .12); return cl(k, 0, .95);
}
// ---- la palla: un passo; serve anche per prevedere
export function vola(b, dt) {
  if (b.cr) { const w = min(abs(b.cr), abs(b.cu) * dt) * sign(b.cr), c = cos(w), s = sin(w), vx = b.vx * c - b.vy * s; b.vy = b.vx * s + b.vy * c; b.vx = vx; b.cr -= w; if (abs(b.cr) < 1e-4) b.cr = 0; }
  if (b.z > .02 || b.vz > 0) { b.vz -= G * dt; b.z += b.vz * dt; if (b.z <= 0) { b.z = 0; if (b.vz < -1.6) { b.vz *= -.42; b.vx *= .68; b.vy *= .68; } else b.vz = 0; } }
  else { const v = hypot(b.vx, b.vy); if (v > 0) { const n = max(0, v - AT * dt); b.vx *= n / v; b.vy *= n / v; } }
  b.x += b.vx * dt; b.y += b.vy * dt;
}
// ---- un calcio: { tipo: 'terra' | 'alta' | 'tiro', x, y, h (curva -.25…25), pot } → come parte la palla
export function calcola(S, p, o) {
  const b = S.b, F = S.F; let dx = o.x - b.x, dy = o.y - b.y, d = max(.6, hypot(dx, dy)), an = atan2(dy, dx), v, vz = 0, T, corto = false;
  if (o.tipo === 'alta') { const L = min(d, p.lancio); corto = L < d; d = L; T = .72 + .034 * d; vz = G * T / 2; v = d / T; }
  else if (o.tipo === 'tiro') { const pot = cl(o.pot ?? .5); v = p.calcio * (.62 + .38 * pot); T = d / v; vz = (.22 + pot * .56 * F.gh) / T + G * T / 2; }
  else { const ve = 2.6 + p.calcio * .1; v = sqrt(ve * ve + 2 * AT * d); const m = p.calcio * .86; if (v > m) { v = m; corto = v * v / 2 / AT < d; } T = (v - max(0, sqrt(max(0, v * v - 2 * AT * d)))) / AT; }
  const th = 8 * cl(o.h || 0, -.24, .24) * (o.tipo === 'terra' ? .8 : 1); an += -th / 2; return { x: b.x, y: b.y, z: .05, vx: cos(an) * v, vy: sin(an) * v, vz, cu: th / T, cr: th, T, d, an, corto };
}
// quanto può sbagliare: chi è sotto pressione, chi calcia girato, chi tira fortissimo
export function sbaglio(S, p, k, o) { const pr = cl(1 - (pressa(S, p) - .7) / 1.6), g = abs(giroA(p.f, atan2(k.vy, k.vx))) / PI; return (.010 + pr * .034 + g * .034 + (o.tipo === 'alta' ? .012 : 0) + (o.tipo === 'tiro' ? .012 + (o.pot ?? .5) ** 2 * .034 : 0) + abs(k.cr || 0) * .012) * p.imp; }
export function pressa(S, p) { let m = 99; for (const q of S.g) if (q.t !== p.t && !q.fuori && q.giu <= 0) m = min(m, hypot(q.x - S.b.x, q.y - S.b.y)); return m; }
const corsa = (v, q) => { const t = v / 10; return q < t ? 5 * q * q : 5 * t * t + v * (q - t); };
// ---- chi arriva per primo su una palla? Per ogni squadra: { i, t, x, y }
export function chiArriva(S, k, chi, tmax = 3) {
  const b = { ...k }, R = [null, null], F = S.F, dt = .08, V = S.g, t0 = V[chi]?.t; for (let t = dt; t < tmax; t += dt) {
    vola(b, dt); if (abs(b.x) > F.W / 2 || abs(b.y) > F.L / 2) break; if (b.z > 1.75) continue;
    for (let i = 0; i < V.length; i++) { const p = V[i]; if (i === chi || R[p.t] || p.fuori) continue; const l = p.rea + max(0, p.giu), e = min(t, l), q = max(0, t - l), D = hypot(p.x + p.vx * e * .8 - b.x, p.y + p.vy * e * .8 - b.y); if (D < (p.t === t0 ? .42 : q ? .74 : .5) + corsa(p.vm * .95, q)) R[p.t] = { i, t, x: b.x, y: b.y }; }
    if (R[0] && R[1]) break;
  } return R;
}
// ---- fuorigioco: la linea per chi attacca con la squadra t. In avanti di quella, al momento del passaggio, non si può ricevere
export function linea(S, t) { const F = S.F, s = t ? -1 : 1; if (!F.fg) return 1e9; let a = -1e9, c = -1e9; for (const q of S.g) if (q.t !== t && !q.fuori) { const y = q.y * s; if (y > a) { c = a; a = y; } else if (y > c) c = y; } return max(c, S.b.y * s, F.fg === 1 ? F.L / 2 - F.al : 0); }
export const oltre = (S, p, l = linea(S, p.t)) => p.y * p.s > l + .12;
// ---- tutte le scelte di chi ha palla, dalla migliore. ev = quanto conviene
export function opzioni(S, p, { corri = true } = {}) {
  const F = S.F, O = [], b = S.b, l = linea(S, p.t), i = S.g.indexOf(p), s = p.s, D = hypot(b.x, F.L / 2 * s - b.y);
  if (D < p.calcio * 1.15) { const po = S.g.find(q => q.t !== p.t && q.r === 'P' && !q.fuori), gx = F.gw * .37 * ((po ? po.x : 0) - b.x * .04 > 0 ? -1 : 1), g = golDa(S, p); O.push({ tipo: 'tiro', x: gx, y: F.L / 2 * s, pot: .5, p: g, ev: g }); }
  const su = (q, x, y, tipo, gi) => { if (abs(x) > F.W / 2 - .8 || abs(y) > F.L / 2 - 1) return; const o = { tipo, x, y, a: gi }, k = calcola(S, p, o); if (k.corto && k.d < hypot(x - b.x, y - b.y) * .8) return; const R = chiArriva(S, k, i), M = R[p.t], A = R[1 - p.t]; if (!M) return; const m = (A ? A.t : 3.2) - M.t; let pr = 1 / (1 + exp(-(m - .1) * 6.5)); const r = S.g[M.i]; if (oltre(S, r, l)) pr *= r.io && r.y * r.s < l + 3.5 ? .85 : 0; /* chi parte un po’ prima viene servito lo stesso, e il fischio arriva: da qui si impara */ if (tipo === 'alta') pr *= .7; let sp = 9; for (const e of S.g) if (e.t !== p.t && !e.fuori) sp = min(sp, hypot(e.x - M.x, e.y - M.y)); const v = vale(F, M.x, M.y, s) * (.62 + .38 * cl(sp / 5)), pe = .02 + .22 * vale(F, M.x, M.y, -s) + .55 * vale(F, b.x, b.y, -s); O.push({ tipo, x, y, a: M.i, p: pr, ev: pr * v - (1 - pr) * pe }); };
  for (let j = 0; j < S.g.length; j++) { const q = S.g[j]; if (q.t !== p.t || q === p || q.fuori) continue; const d = hypot(q.x - b.x, q.y - b.y); if (d < 2.5 || d > 46 || q.r === 'P' && d > 22) continue; const T = .3 + d / 13; su(q, q.x + q.vx * T * .8, q.y + q.vy * T * .8, 'terra', j); if (q.r !== 'P' && q.r !== 'D' || q.vy * s > 2) { const a = d < 14 ? 5 : 8, vx = q.vx * T * .8; su(q, q.x + vx - sign(q.x) * 1.2, q.y + s * (a + max(0, q.vy * s) * T * .6), 'terra', j); if (S.alta && d > 9) su(q, q.x + vx - sign(q.x), q.y + s * (a + max(0, q.vy * s) * .8), 'alta', j); } if (S.alta && d > 14) su(q, q.x + q.vx, q.y + q.vy + s, 'alta', j); }
  if (corri) for (const a of [0, .6, -.6, 1.2, -1.2, 1.9, -1.9]) { const x = b.x + sin(a) * 5, y = b.y + cos(a) * 5 * s; if (abs(x) > F.W / 2 - 1 || abs(y) > F.L / 2 - 1.5) continue; let c = 9; for (const e of S.g) { if (e.t === p.t || e.fuori || e.giu > 0) continue; for (const u of [.4, .75, 1]) c = min(c, hypot(e.x + e.vx * u * .5 - b.x - (x - b.x) * u, e.y + e.vy * u * .5 - b.y - (y - b.y) * u) - u * .5); } const pr = cl((c - .5) / 2.6); O.push({ tipo: 'porta', x, y, p: pr, ev: pr * vale(F, x, y, s) * .97 - (1 - pr) * (.03 + .5 * vale(F, b.x, b.y, -s)) }); }
  return O.sort((a, c) => c.ev - a.ev);
}
// quanto è aperta la strada fra due punti (metri dal difensore più vicino, contando il tempo che ha)
export function strada(S, ax, ay, bx, by, t) { const dx = bx - ax, dy = by - ay, l = hypot(dx, dy) || 1; let m = 9; for (const e of S.g) { if (e.t === t || e.fuori) continue; const u = cl(((e.x - ax) * dx + (e.y - ay) * dy) / l / l, .1, 1.04); m = min(m, hypot(e.x - ax - dx * u, e.y - ay - dy * u) / (.55 + u * l * .055)); } return m; }
// ---- preparare la gente in campo
export function persona(S, t, k, eta, o = {}) { const c = corpo(eta), m = MODULI[S.F.n][k] || MODULI[S.F.n][1], j = (S.r() - .5) * .08; return { t, k, s: t ? -1 : 1, r: m[0], fx: m[1], fy: m[2], x: 0, y: 0, vx: 0, vy: 0, f: t ? -PI / 2 : PI / 2, vm: c.vm * (1 + j), calcio: c.calcio * (1 + j), lancio: c.lancio, alt: c.alt * (1 + (S.r() - .5) * .07), forza: 1, rea: .3, imp: 1.3, giu: 0, freno: 0, pt: S.r() * .3, ps: 0, am: 0, ...o }; }
export function campo(eta, seme, { liv = 1, forza = 0, alta = eta >= 11 } = {}) {
  const S = { F: regole(eta), eta, r: semi(seme), t: 0, g: [], b: { x: 0, y: 0, z: 0, vx: 0, vy: 0, vz: 0, cu: 0, cr: 0 }, own: null, ult: null, poss: 0, alta, me: null, cerca: 1, ev: null, dec: [], tac: 0, tocca: 0 };
  // gli altri: più sono grandi e forti, prima reagiscono, meno sbagliano, più stringono
  const m = cl((eta - 9) / 9), q = [-1, -.45, .15][liv] + forza; S.par = [0, 1].map(t => { const z = t ? q : .55; return { rea: cl(.5 - .16 * m - z * .10, .16, .75), imp: cl(1.9 - .55 * m - z * .35, .9, 2.6), pensa: cl(.62 - .2 * m - z * .12, .2, .9), agg: cl(.9 + .7 * m + z * .7, .3, 2.6), stretto: cl(.55 + .2 * m + z * .18, .25, 1), vel: 1 + z * .045 }; }); return S;
}
export function squadre(S, mio, opz = {}) { const F = S.F; for (const t of [0, 1]) for (let k = 0; k < F.n; k++) { const P = S.par[t], p = persona(S, t, k, S.eta); p.vm *= P.vel; p.rea = P.rea * (p.r === 'P' ? .72 : 1); p.imp = P.imp; S.g.push(p); } if (mio !== undefined && mio !== null) { S.me = mio; const p = S.g[mio]; p.io = 1; p.imp = 1; p.rea = .16; Object.assign(p, opz); } return S; }
// ---- il posto di ognuno nella squadra: dipende da dove sta la palla e da chi ce l’ha
export function casa(S, p) {
  const F = S.F, s = p.s, b = S.b, by = b.y * s, ha = S.poss === p.t; if (p.r === 'P') { const dx = b.x, dy = b.y + F.L / 2 * s, d = hypot(dx, dy) || 1, o = min(d * .32, cl(3.9 - d * .11, .6, 3)); return [cl(dx / d * o, -F.gw * .52, F.gw * .52), -F.L / 2 * s + max(.45 * s * s, dy * s / d * o) * s]; }
  const len = F.L * (ha ? .4 : .31), yb = cl(by * .74 - F.L * (ha ? .13 : .17), -F.L / 2 + F.al * .55, F.L * .12); return [cl(p.fx * F.W / 2 * (ha ? .95 : .68) + b.x * (ha ? .1 : .36), -F.W / 2 + 1.5, F.W / 2 - 1.5), cl(yb + p.fy * len, -F.L / 2 + 3, F.L / 2 - 4) * s];
}
export function disponi(S, bx, by, poss, { sparsi = 1.5 } = {}) { S.poss = poss; S.b.x = bx; S.b.y = by; for (const p of S.g) { const [x, y] = casa(S, p), j = p.r === 'P' ? 0 : sparsi; p.x = cl(x + (S.r() - .5) * 2 * j, -S.F.W / 2 + 1, S.F.W / 2 - 1); p.y = y + (S.r() - .5) * 2 * j; p.vx = p.vy = 0; p.f = atan2(by - p.y, bx - p.x); } const l = linea(S, poss); for (const p of S.g) if (p.t === poss && p.r !== 'P' && p.y * p.s > l - .8) p.y = (l - .8 - S.r() * 1.5) * p.s; separa(S, 1); }
export function separa(S, n = 2) { const V = S.g; while (n--) for (let i = 0; i < V.length; i++) { const p = V[i]; if (p.fuori) continue; for (let j = i + 1; j < V.length; j++) { const q = V[j]; if (q.fuori) continue; const dx = q.x - p.x, dy = q.y - p.y, d = hypot(dx, dy); if (d >= 1.12) continue; const e = (1.12 - d) / 2, k = d || 1, ux = d ? dx / k : 1, uy = d ? dy / k : 0, w = p.forza / (p.forza + q.forza); p.x -= ux * e * 2 * (1 - w); p.y -= uy * e * 2 * (1 - w); q.x += ux * e * 2 * w; q.y += uy * e * 2 * w; } } }
export function daPalla(S, i) { S.own = i; S.ult = i; S.poss = S.g[i].t; const p = S.g[i]; S.b.z = S.b.vz = 0; S.b.cr = 0; p.pt = S.t + S.par[p.t].pensa * (.7 + S.r() * .6); p.presa = S.t; S.volo = null; }
// ---- calciare
const gauss = r => sqrt(-2 * log(r() + 1e-9)) * cos(2 * PI * r());
export function calcia(S, i, o) {
  const p = S.g[i], k = calcola(S, p, o), e = sbaglio(S, p, k, o), a = gauss(S.r) * e * (S.esatto ? 0 : 1), m = 1 + gauss(S.r) * e * 1.3 * (S.esatto ? 0 : 1), c = cos(a), s = sin(a), b = S.b, l = linea(S, p.t);
  Object.assign(b, { z: .05, vx: (k.vx * c - k.vy * s) * m, vy: (k.vx * s + k.vy * c) * m, vz: o.tipo === 'tiro' ? k.vz + gauss(S.r) * (o.pot ?? .5) ** 2 * 1.5 * p.imp * (S.esatto ? 0 : 1) : k.vz * (o.tipo === 'alta' ? 1 + (m - 1) * .5 : 1), cu: k.cu, cr: k.cr });
  if (o.tipo === 'tiro') S.tiroD = hypot(b.x, S.F.L / 2 * p.s - b.y); S.volo = { da: i, t: S.t, tipo: o.tipo, x: b.x, y: b.y, tx: o.x, ty: o.y, a: o.a, l, fg: new Set(S.g.filter(q => q.t === p.t && q !== p && !q.fuori && oltre(S, q, l)).map(q => S.g.indexOf(q))) }; S.own = null; S.fermo = 0; S.ult = i; S.td = 0; p.freno = S.t + .45; p.calc = S.t; p.f = atan2(b.vy, b.vx); S.suona?.('calcio', hypot(b.vx, b.vy) / 26); S.log?.({ k: 'calcio', i, o });
  if (o.tipo === 'terra' || o.tipo === 'alta') { const R = chiArriva(S, { ...b }, i)[p.t]; if (R) { S.volo.a = R.i; S.volo.px = R.x; S.volo.py = R.y; } } return k;
}
// ---- ordini di chi gioca
export function ordine(S, o) {
  const p = S.g[S.me]; if (!p || S.ev) return false; const ho = S.own === S.me; if (o.k === 'corsa') { p.pi = o.pts.map(q => [cl(q[0], -S.F.W / 2 - 1, S.F.W / 2 + 1), cl(q[1], -S.F.L / 2 - 1, S.F.L / 2 + 1)]); p.scatto = !!o.scatto; p.scudo = 0; p.ora = 1; return true; }
  if (o.k === 'ferma') { p.pi = null; p.ora = 1; return true; } if (o.k === 'proteggi') { p.scudo = o.on && ho ? 1 : 0; if (p.scudo) p.pi = null; return true; }
  if (o.k === 'contrasto') { if (ho || p.giu > 0 || p.aff > 0) return false; affonda(S, S.me); return true; }
  if (o.k === 'calcio') { if (!ho) return false; if (!S.r2) giudica(S, o); p.scudo = 0; p.pi = null; calcia(S, S.me, o); return true; } return false;
}
// la scelta fatta, confrontata con le altre possibili in quel momento
export function giudica(S, o) {
  const p = S.g[S.me], O = opzioni(S, p, { corri: false }), top = O[0]; if (!top) return; let mia; const l = linea(S, p.t);
  if (o.tipo === 'tiro') mia = { tipo: 'tiro', ev: golDa(S, p), p: golDa(S, p) }; else { const k = calcola(S, p, o), R = chiArriva(S, k, S.me), M = R[p.t], A = R[1 - p.t]; if (!M) mia = { tipo: o.tipo, ev: -.03, p: 0, perche: A ? 'linea' : k.corto ? 'corta' : 'lunga', chi: A?.i, ax: A?.x, ay: A?.y }; else { const m = (A ? A.t : 3.2) - M.t, f = oltre(S, S.g[M.i], l), pr = f ? 0 : 1 / (1 + exp(-(m - .1) * 6.5)), v = vale(S.F, M.x, M.y, p.s); mia = { tipo: o.tipo, a: M.i, p: pr, ev: pr * v - (1 - pr) * (.02 + .5 * vale(S.F, p.x, p.y, -p.s)), perche: f ? 'fgm' : m < .1 ? 'linea' : '', chi: A?.i, ax: A?.x, ay: A?.y }; } }
  const q = cl(top.ev <= .004 ? mia.p : .12 + .88 * (mia.ev + .03) / (top.ev + .03)); S.dec.push({ t: S.t, q, mia, top, l }); return q;
}
// ---- affondare il contrasto: riesce se la palla è scoperta, è fallo se c’è il corpo in mezzo
export function scoperta(S, i, j) { // quanto è scoperta la palla di j per chi arriva da i: 0 coperta, 1 davanti a lui
  const p = S.g[i], q = S.g[j], b = S.b, ax = p.x - q.x, ay = p.y - q.y, bx = b.x - q.x, by = b.y - q.y, c = (ax * bx + ay * by) / ((hypot(ax, ay) || 1) * (hypot(bx, by) || 1)); return cl((c + .35) / 1.1) * (.55 + .45 * cl((hypot(bx, by) - .45) / .5)); }
export function affonda(S, i) { const p = S.g[i], b = S.b, d = hypot(b.x - p.x, b.y - p.y) || 1; p.aff = .22; p.f = atan2(b.y - p.y, b.x - p.x); const v = min(p.vm * 1.05, (d + .1) / .22); p.vx = (b.x - p.x) / d * v; p.vy = (b.y - p.y) / d * v; }
function esitoAff(S, i) {
  const p = S.g[i], b = S.b, j = S.own, d = hypot(b.x - p.x, b.y - p.y); p.freno = S.t + .3; if (j === null) { if (d < 1 && b.z < .8) daPalla(S, i); return; } const q = S.g[j]; if (q.t === p.t) return;
  const sc = scoperta(S, i, j), f = p.forza * p.alt / (q.forza * q.alt), pr = cl((sc - .30) * 1.6 * f * (q.scudo ? .5 : 1) * (p.io ? 1.25 : 1)); if (d > 1.35) { p.giu = .7; p.manca = S.t; if (p.io) S.nota = 'presto'; return; }
  if (S.r() < pr) { S.suona?.('contrasto', .6); if (S.r() < .62) { daPalla(S, i); q.freno = S.t + .6; q.giu = .25; } else { S.own = null; S.ult = i; const a = atan2(p.vy, p.vx) + (S.r() - .5) * 1.6; b.vx = cos(a) * 6; b.vy = sin(a) * 6; b.vz = 0; b.z = 0; b.cr = 0; S.volo = null; q.freno = S.t + .45; } if (j === S.me) S.presa = { i, sc }; p.vinto = S.t; return; }
  if (sc < .3 && S.r() < (p.io ? .75 : .3)) { fischia(S, 'fallo', { da: i, su: j }); return; } p.giu = p.io ? .75 : .55; p.manca = S.t; if (p.io) S.nota = 'saltato'; }
export function fischia(S, k, o = {}) { if (S.ev) return; S.ev = { k, t: S.t, ...o }; S.suona?.(k === 'gol' ? 'gol' : 'fischio', 1); }
// ---- muovere: accelerazione vera, strada attorno agli altri
function vai(S, p, x, y, v, dt, fermati = 1) {
  let dx = x - p.x, dy = y - p.y, d = hypot(dx, dy); let vv = fermati ? min(v, d * 3.2) : v; if (d < .18) vv = 0; let ux = d ? dx / d : 0, uy = d ? dy / d : 0;
  if (vv > 1) for (const q of S.g) { if (q === p || q.fuori) continue; const ex = q.x - p.x, ey = q.y - p.y, e = hypot(ex, ey); if (e > 2.4 || e < .01 || e > d) continue; const c = (ex * ux + ey * uy) / e; if (c < .55) continue; const l = ux * ey - uy * ex >= 0 ? 1 : -1, k = (1 - e / 2.4) * 1.1; ux += uy * l * k; uy += -ux * l * k; const n = hypot(ux, uy) || 1; ux /= n; uy /= n; }
  const tx = ux * vv, ty = uy * vv, a = (S.eta < 12 ? 9 : 11) * dt, ex = tx - p.vx, ey = ty - p.vy, e = hypot(ex, ey), k = e > a ? a / e : 1; p.vx += ex * k; p.vy += ey * k;
}
const girati = (p, a, dt, v = 7) => { p.f += cl(giroA(p.f, a), -v * dt, v * dt); };
const s_ = p => p.s;
// ---- chi ha palla, guidato dal gioco
function guida(S, i, dt) {
  const p = S.g[i], P = S.par[p.t], F = S.F, b = S.b; if (p.r === 'P') { if (S.t - p.presa > 1.2 && !S.libera) S.finito = 'portiere'; vai(S, p, p.x, p.y, 0, dt); return; }
  const io = S.me !== null && p.t === S.g[S.me].t ? S.g[S.me] : null, parte = io && !S.bot && io.vy * s_(p) > .5 * io.vm; if (S.t >= p.pt || parte && S.attende && S.t > .8 && S.t > (S.oc || 0)) { S.oc = S.t + .12; p.pt = S.t + P.pensa * (.7 + S.r() * .6); const O = opzioni(S, p); let best = null, bv = -9; for (const o of O) { let e = o.ev + gauss(S.r) * .012 * p.imp; if (o.a === S.me && S.me !== null && p.t === S.g[S.me].t) { e = o.p > .25 ? e + (S.cerca - 1) * .09 * o.p + (S.vuole ? .05 * o.p : 0) : e; } if (S.attende && o.tipo !== 'porta' && S.t < S.attende && (o.a !== S.me ? pressa(S, p) > 1.3 : o.p < (parte && o.y * p.s > io.y * p.s + 2 ? .5 : .74) || S.t < .8)) e -= .4; else if (parte && o.a === S.me) e += .06; if (o.tipo === 'porta' && S.attende && S.t < S.attende) e -= .02; if (e > bv) { bv = e; best = o; } } if (best && best.tipo !== 'porta') { if (best.tipo !== 'tiro') best.x += gauss(S.r) * .35 * p.imp; else best.pot = .35 + S.r() * .5; calcia(S, i, best); return; } p.pi2 = best ? [best.x, best.y] : null; }
  let m = p.pi2 || [p.x, p.y + p.s]; const at = S.attende && S.t < S.attende, lento = at ? .4 : .8; if (at) { let e = null, d = 4.5; for (const q of S.g) if (q.t !== p.t && !q.fuori) { const l = hypot(q.x - p.x, q.y - p.y); if (l < d) { d = l; e = q; } } p.scudo = e && d < 2.6 ? 1 : 0; m = e ? [p.x + (p.x - e.x), p.y + (p.y - e.y)] : [p.x, p.y + p.s]; } else p.scudo = 0; if (p.ferma) vai(S, p, p.x, p.y, 0, dt); else vai(S, p, ...m, p.vm * lento, dt, 0); }
// ---- senza palla, chi attacca: trova un punto libero e visibile vicino al suo posto; chi sta davanti prova ad andare dietro la linea
function appoggia(S, i, dt) {
  const p = S.g[i], F = S.F, s = p.s, l = linea(S, p.t), b = S.b; if (S.t >= (p.ta || 0)) {
    p.ta = S.t + .45 + S.r() * .3; const [hx, hy] = casa(S, p); let bx = p.x, by = p.y, bs = -9; const c0 = S.own !== null ? S.g[S.own] : null, prof = p.r === 'A' && c0 && c0 !== p && pressa(S, c0) > 2.2 && abs(c0.y - p.y) < 34 && S.r() < .4;
    for (let n = 0; n < 9; n++) { const a = n * 2.4 + i, r = n ? 2 + (n % 4) * 1.7 : 0, x = cl(hx + cos(a) * r, -F.W / 2 + 1.2, F.W / 2 - 1.2); let y = hy + sin(a) * r; if (y * s > l - .5) y = (l - .5) * s; let o = 9, c = 9; for (const e of S.g) { if (e === p || e.fuori) continue; const d = hypot(e.x - x, e.y - y); if (e.t !== p.t) o = min(o, d); else c = min(c, d); } const via = strada(S, b.x, b.y, x, y, p.t); const v = min(via, 3) * .75 + min(o, 6) * .32 + y * s * .035 - max(0, 5 - c) * .5 - hypot(x - p.x, y - p.y) * .05; if (v > bs) { bs = v; bx = x; by = y; } }
    p.tx = bx; p.ty = by; p.taglio = prof ? S.t + 1.1 : 0; if (prof) { p.tx = cl(p.x + (p.x > 0 ? -2.5 : 2.5), -F.W / 2 + 2, F.W / 2 - 2); p.ty = (l - .35) * s; } }
  const y = p.ty * s > l - .3 ? (l - .3) * s : p.ty; vai(S, p, p.tx ?? p.x, y ?? p.y, p.vm * (p.taglio > S.t ? .95 : .68), dt); }
// ---- senza palla, chi difende: uno va sulla palla, uno copre, gli altri prendono un uomo restando fra lui e la porta
function difendi(S, t) {
  const V = S.g, F = S.F, P = S.par[t], s = t ? -1 : 1, b = S.b, D = V.filter(p => p.t === t && p.r !== 'P' && !p.fuori && !p.io), A = V.filter(p => p.t !== t && p.r !== 'P' && !p.fuori && p !== V[S.own]); for (const p of D) p.uo = null; const io = S.me !== null && V[S.me].t === t ? V[S.me] : null;
  const vic = [...D].sort((p, q) => hypot(p.x - b.x, p.y + s * 1.5 - b.y) + (p.giu > 0 ? 9 : 0) - hypot(q.x - b.x, q.y + s * 1.5 - b.y) - (q.giu > 0 ? 9 : 0)); const mio = io && hypot(io.x - b.x, io.y - b.y) < hypot(vic[0]?.x - b.x, vic[0]?.y - b.y) + 1.5; if (vic[0]) vic[0].comp = mio ? 'copri' : 'pressa'; if (vic[1]) vic[1].comp = 'copri2'; const R = vic.slice(2); for (const p of R) p.comp = 'uomo';
  for (const a of A.sort((p, q) => vale(F, q.x, q.y, -s) - vale(F, p.x, p.y, -s))) { let m = 11, w = null; for (const p of R) { if (p.uo) continue; const [hx, hy] = casa(S, p), d = hypot(p.x - a.x, p.y - a.y) * .6 + hypot(hx - a.x, hy - a.y) * .5; if (d < m) { m = d; w = p; } } if (w) w.uo = a; }
}
function copri(S, p, dt) {
  const F = S.F, P = S.par[p.t], b = S.b, s = p.s, gy = -F.L / 2 * s, c = S.own !== null ? S.g[S.own] : null; let x, y, v = p.vm * .8;
  if (p.comp === 'pressa') { const dg = hypot(b.x, gy - b.y) || 1, d = hypot(b.x - p.x, b.y - p.y), st = d < 2.2 ? .75 : 1.3; x = b.x + (c ? c.vx * .25 : 0) + (0 - b.x) / dg * st; y = b.y + (c ? c.vy * .25 : 0) + (gy - b.y) / dg * st; v = p.vm * (d > 3 ? .97 : .86); }
  else if (p.comp === 'copri' || p.comp === 'copri2') { const dg = hypot(b.x, gy - b.y) || 1, st = p.comp === 'copri' ? 4.2 : 5.5; x = b.x + (0 - b.x) / dg * st + (p.x > b.x ? .9 : -.9); y = b.y + (gy - b.y) / dg * st; v = p.vm * .88; }
  else { const [hx, hy] = casa(S, p); x = hx; y = hy; if (p.uo) { const a = p.uo, dg = hypot(a.x, gy - a.y) || 1, z = P.stretto * cl(1.25 - hypot(a.x - hx, a.y - hy) / 16, .15, 1), st = 2.6 - P.stretto * 1.3, ub = hypot(b.x - a.x, b.y - a.y) || 1, mx = a.x + a.vx * .3 + (0 - a.x) / dg * st + (b.x - a.x) / ub * .9, my = a.y + a.vy * .3 + (gy - a.y) / dg * st + (b.y - a.y) / ub * .5; x += (mx - x) * z; y += (my - y) * z; } if (p.r === 'D') { const y0 = S.ld?.[p.t]; if (y0 !== undefined && (y - y0) * s < -1.5) y += (y0 - 1.5 * s - y) * .5; } v = p.vm * (hypot(x - p.x, y - p.y) > 5 ? .95 : .74); }
  vai(S, p, cl(x, -F.W / 2 + .8, F.W / 2 - .8), cl(y, -F.L / 2 + 1, F.L / 2 - 1), v, dt);
}
function portiere(S, p, dt) {
  const F = S.F, b = S.b, s = p.s, gy = -F.L / 2 * s, vg = -b.vy * s, d = abs(b.y - gy), k = p.vm / 7.9; if (S.own === null && vg > 3 && S.volo && S.g[S.volo.da].t !== p.t) {
    const T = d / vg, c = { ...b }; let xa = b.x + b.vx * T; if (b.cr) { let n = 0; while (abs(c.y - gy) > .4 && n++ < 60) vola(c, .04); xa = c.x; } if (S.t - S.volo.t > p.rea * .9 && abs(xa) < F.gw / 2 + 1.2 && T < 1.6) { const g = xa - p.x, vd = 5 * k; if (T < .46 && abs(g) > .5 && p.giu <= 0 && !p.tuffo) { p.tuffo = S.t; p.tv = sign(g) * min(vd, abs(g) / max(.12, T)); } if (p.tuffo) { p.vx = abs(g) < .12 ? 0 : sign(g) * abs(p.tv); p.vy = 0; } else vai(S, p, xa, gy + .7 * s, 3.4 * k, dt); return; } }
  if (p.tuffo) { p.vx *= exp(-dt * 6); p.vy *= exp(-dt * 6); if (S.t - p.tuffo > 1) p.tuffo = 0; return; }
  // esce su una palla libera che raggiunge per primo, o contro chi arriva da solo
  if (S.own === null && d < F.al && abs(b.x) < F.aw / 2 && b.z < 2.2 && hypot(b.vx, b.vy) < 11 && S.volo?.tipo !== 'tiro') { const R = S.pre?.[1 - p.t], M = hypot(b.x + b.vx * .4 - p.x, b.y + b.vy * .4 - p.y) / p.vm; if (!R || M + .15 < R.t) return vai(S, p, b.x + b.vx * .35, b.y + b.vy * .35, p.vm, dt, 0); }
  if (S.own !== null && S.g[S.own].t !== p.t && d < F.al * .95 && abs(b.x) < 9) { let solo = 1; for (const q of S.g) if (q.t === p.t && q !== p && !q.fuori && hypot(q.x - b.x, q.y - b.y) < 2.6 && (q.y - b.y) * s < .5) solo = 0; if (solo) { const g = hypot(b.x, gy - b.y) || 1, st = min(g * .5, 3.4); return vai(S, p, b.x * (1 - st / g) * .96, b.y + (gy - b.y) / g * st, p.vm * .8, dt); } }
  const [x, y] = casa(S, p); vai(S, p, x, y, p.vm * .62, dt);
}
// ---- un passo di gioco
export function passo(S, dt) {
  const F = S.F, V = S.g, b = S.b; S.t += dt; for (const p of V) { p.giu = max(0, p.giu - dt); if (p.aff > 0) { p.aff -= dt; if (p.aff <= 0) { p.aff = 0; if (!S.ev) esitoAff(S, V.indexOf(p)); } } }
  if (S.fermo && S.own !== null && !S.ev) { muoviIo(S, dt); for (const p of V) if (!p.io) { p.vx *= .8; p.vy *= .8; girati(p, atan2(b.y - p.y, b.x - p.x), dt); } muoviTutti(S, dt); return; }
  const own = S.own === null ? null : V[S.own]; if (own) S.poss = own.t;
  if (S.t >= (S.td || 0)) { S.td = S.t + .2; for (const t of [0, 1]) if (S.poss !== t || S.own === null) difendi(S, t); // la linea dei difensori sale e scende insieme
    S.ld = [0, 1].map(t => { const s = t ? -1 : 1, D = V.filter(p => p.t === t && p.r === 'D' && !p.fuori); return D.length ? D.reduce((a, p) => a + p.y, 0) / D.length : undefined; }); if (S.own === null) S.preT = S.t, S.pre = chiArriva(S, { ...b }, S.volo && S.t - S.volo.t < .4 ? S.volo.da : -1); }
  for (let i = 0; i < V.length; i++) { const p = V[i]; if (p.fuori || p.giu > 0 || p.aff > 0) { if (p.giu > 0) { p.vx *= exp(-dt * 7); p.vy *= exp(-dt * 7); } continue; }
    if (S.ev) { vai(S, p, p.x, p.y, 0, dt); continue; } if (p.io && !S.bot) { muoviIo(S, dt); continue; } if (p.ferma && S.own !== i) { vai(S, p, p.x, p.y, 0, dt); continue; } if (p.seg && S.own === i) p.seg = null; if (p.seg && !(S.own === null && S.pre?.[p.t]?.i === i && S.volo && S.t - S.volo.t > p.rea * .5)) { segui(S, p, dt); continue; }
    if (S.own === i) { guida(S, i, dt); continue; } if (p.r === 'P') { portiere(S, p, dt); continue; }
    if (S.own === null && S.volo && S.t - S.volo.t < p.rea * (S.g[S.volo.da].t === p.t ? .25 : 1)) { muta(S, p, dt); continue; } if (S.own === null && S.pre?.[p.t]?.i === i && !(S.volo?.fg.has(i))) { incontro(S, p, dt); continue; } if (S.poss === p.t) appoggia(S, i, dt); else copri(S, p, dt); }
  muoviTutti(S, dt); if (S.ev) { palla(S, dt); return; } contrasti(S, dt); palla(S, dt);
}
// finché non ha capito il passaggio, uno continua come stava facendo
function incontro(S, p, dt) { const q = S.pre[p.t], b = S.b, d = hypot(q.x - p.x, q.y - p.y), T = q.t - (S.t - S.preT), l = hypot(b.x - p.x, b.y - p.y); if (l < 1.7 && b.z < 1.2) return vai(S, p, b.x + b.vx * .08, b.y + b.vy * .08, p.vm, dt, 0); if (T < .05) return vai(S, p, b.x + b.vx * .3, b.y + b.vy * .3, p.vm, dt, 0); vai(S, p, q.x, q.y, min(p.vm, max(1.5, d / max(.08, T - .12) * 1.25)), dt, 1); }
function muta(S, p, dt) { const v = hypot(p.vx, p.vy); if (v > .3) vai(S, p, p.x + p.vx, p.y + p.vy, v, dt, 0); }
function segui(S, p, dt) { const q = p.seg[0]; if (!q) { p.seg = null; return; } if (q.t && S.t < q.t) { vai(S, p, p.x, p.y, 0, dt); return; } vai(S, p, q[0], q[1], p.vm * (q[2] || .7), dt, p.seg.length < 2); if (hypot(q[0] - p.x, q[1] - p.y) < .6) p.seg.shift(); if (!p.seg.length) p.seg = null; }
function muoviTutti(S, dt) {
  const F = S.F, b = S.b; for (const p of S.g) { if (p.fuori) continue; p.x += p.vx * dt; p.y += p.vy * dt; const v = hypot(p.vx, p.vy); if (p.guarda !== undefined && S.b && S.g[S.own] === p) girati(p, p.guarda, dt, 9); else if (p.scudo) girati(p, atan2(b.y - p.y, b.x - p.x), dt, 9); else if (v > .7) girati(p, atan2(p.vy, p.vx), dt, 9); else if (!(p.tuffo)) girati(p, atan2(b.y - p.y, b.x - p.x), dt, 6); p.x = cl(p.x, -F.W / 2 - 2, F.W / 2 + 2); p.y = cl(p.y, -F.L / 2 - 1.5, F.L / 2 + 1.5); } separa(S, 2);
}
// chi gioca: segue la linea tracciata; se la palla arriva a lui le va incontro da solo
function muoviIo(S, dt) {
  const p = S.g[S.me], ho = S.own === S.me; if (p.giu > 0) return; const fi = p.fiato ??= 1; const corre = p.scatto && fi > .02; p.fiato = cl(fi + (corre && hypot(p.vx, p.vy) > p.vm * .8 ? -dt / 4.2 : dt / 14)); let v = p.vm * (corre ? 1 : .76) * (ho ? .9 : 1); if (p.scudo) { let m = 9, e = null; for (const q of S.g) if (q.t !== p.t && !q.fuori) { const d = hypot(q.x - p.x, q.y - p.y); if (d < m) { m = d; e = q; } } if (e && m < 5) vai(S, p, p.x + (p.x - e.x) / m, p.y + (p.y - e.y) / m, p.vm * .22, dt, 0); else vai(S, p, p.x, p.y, 0, dt); return; }
  if (p.pi?.length) { while (p.pi.length > 1 && hypot(p.pi[0][0] - p.x, p.pi[0][1] - p.y) < 1.1) p.pi.shift(); const [x, y] = p.pi[0], ul = p.pi.length === 1; vai(S, p, x, y, v, dt, ul); if (ul && hypot(x - p.x, y - p.y) < .5) p.pi = null; return; }
  if (!ho && S.own === null && S.pre?.[p.t]?.i === S.me && !S.volo?.fg.has(S.me) && !(S.volo && S.volo.da === S.me && S.t - S.volo.t < .5)) return incontro(S, p, dt); vai(S, p, p.x, p.y, 0, dt);
}
function contrasti(S, dt) {
  if (S.own === null) return; const j = S.own, q = S.g[j], b = S.b; if (q.r === 'P' || S.t - (q.presa || 0) < .25) return; for (let i = 0; i < S.g.length; i++) { const p = S.g[i]; if (p.t === q.t || p.fuori || p.io || p.giu > 0 || p.aff > 0 || S.t < p.freno || p.r === 'P' && hypot(b.x - p.x, b.y - p.y) > 1.3 || p.buono) continue; if (S.attende && !q.io && S.t < S.attende && S.r() > .2) continue; const d = hypot(b.x - p.x, b.y - p.y); if (d > 1.7) continue; const sc = scoperta(S, i, j), a = S.par[p.t].agg * (.25 + 1.6 * sc) * (q.io ? S.duro ?? 1 : 1); if (S.r() < a * dt * (p.t ? 1 : 1.3)) { affonda(S, i); if (j === S.me) S.allarme = S.t; } } }
function palla(S, dt) {
  const b = S.b, F = S.F, V = S.g; if (S.own !== null) {
    const p = V[S.own], v = hypot(p.vx, p.vy), k = v / p.vm; p.toc = ((p.toc || 0) + dt * (1.1 + k * 1.7)) % 1; let a = p.f, r = .5 + (p.r === 'P' ? 0 : k * k * .75 * sin(p.toc * PI)); if (p.scudo) { let m = 9, e = null; for (const q of V) if (q.t !== p.t && !q.fuori) { const d = hypot(q.x - p.x, q.y - p.y); if (d < m) { m = d; e = q; } } if (e) a = atan2(p.y - e.y, p.x - e.x); r = .62; }
    const tx = p.x + cos(a) * r, ty = p.y + sin(a) * r, h = 1 - exp(-dt * 16); b.vx = p.vx; b.vy = p.vy; b.x += (tx - b.x) * h + p.vx * dt * (1 - h) * .5; b.y += (ty - b.y) * h + p.vy * dt * (1 - h) * .5; b.z = 0; if (p.r !== 'P' && !S.ev && (abs(b.x) > F.W / 2 + .2 || abs(b.y) > F.L / 2 + .2)) fischia(S, 'fuori', { da: S.own, porta: 1 }); return; }
  const py = b.y, px = b.x, n = max(1, Math.ceil(hypot(b.vx, b.vy) * dt / .45)); for (let z = 0; z < n; z++) {
    vola(b, dt / n); if (S.ev) { if (S.ev.k === 'gol' && abs(b.y) > F.L / 2 + 1.7) { b.vx *= .2; b.vy *= .02; } continue; }
    // dentro o fuori
    if (abs(b.y) > F.L / 2 + .11) { const t = b.y > 0 ? 0 : 1; if (abs(b.x) < F.gw / 2 && b.z < F.gh) { const chi = S.ult; fischia(S, 'gol', { sq: t, chi, da: S.volo?.da }); return; } fischia(S, 'fuori', { da: S.ult, tiro: S.volo?.tipo === 'tiro', alto: abs(b.x) < F.gw / 2 }); return; } if (abs(b.x) > F.W / 2 + .11) { fischia(S, 'fuori', { da: S.ult }); return; }
    // chi la tocca: il più vicino fra quelli che ci arrivano
    let best = null, bd = 9; for (let i = 0; i < V.length; i++) { const p = V[i]; if (p.fuori || p.giu > 0 || S.t < p.freno) continue; const po = p.r === 'P', d = hypot(b.x - p.x, b.y - p.y), R = po ? (p.tuffo ? .98 : .78) * (.32 + .68 * p.vm / 7.9) : S.volo && V[S.volo.da].t !== p.t && S.t - S.volo.t < p.rea ? .42 : .72, zz = po ? p.alt * 1.38 : b.z < 1.15 ? 9 : p.alt * 1.24; if (d > R || b.z > zz || po && S.volo && V[S.volo.da].t === p.t && S.volo.tipo !== 'tiro' && 0) continue; const w = b.z > 1.15 && !po ? d - (p.alt - 1.5) * 1.6 - S.r() * .5 : d; if (w < bd) { bd = w; best = i; } }
    if (best === null) continue; const p = V[best], v = hypot(b.vx, b.vy); if (S.volo?.fg.has(best)) { fischia(S, 'fuorigioco', { chi: best, da: S.volo.da, l: S.volo.l }); return; }
    if (p.r === 'P') { const ti = S.volo?.tipo === 'tiro'; if (p.tuffo && v > p.calcio * .72 && S.r() < .5 || v > p.calcio * .9 && S.r() < .35) { b.vx = sign(b.x - p.x || S.r() - .5) * (4 + S.r() * 4); b.vy *= -.25; b.vz = 1.5; S.ult = best; p.freno = S.t + .5; S.resp = S.t; if (ti) S.parata = best; S.volo = null; S.suona?.('parata', .7); continue; } if (ti) S.parata = best; daPalla(S, best); S.suona?.('parata', .5); return; }
    if (b.z > 1.15) { // di testa: verso la porta se è vicina, se no al compagno
      const s = p.s, D = hypot(b.x, F.L / 2 * s - b.y); let ax, ay, vv = 9; S.testa = best; if (D < 12 && b.y * s > 0) { ax = (S.r() - .5) * F.gw * 1.25; ay = F.L / 2 * s; vv = p.calcio * .52; S.volo = { da: best, t: S.t, tipo: 'tiro', x: b.x, y: b.y, fg: new Set() }; } else { let m = 99, q = null; for (const e of V) if (e.t === p.t && e !== p && !e.fuori) { const d = hypot(e.x - b.x, e.y - b.y) - (e.y - b.y) * s * .3; if (d < m && d > 2) { m = d; q = e; } } ax = q ? q.x : b.x; ay = q ? q.y : b.y + s * 8; S.volo = { da: best, t: S.t, tipo: 'terra', x: b.x, y: b.y, fg: new Set() }; } const d = hypot(ax - b.x, ay - b.y) || 1; b.vx = (ax - b.x) / d * vv; b.vy = (ay - b.y) / d * vv; b.vz = .5; b.cr = 0; S.ult = best; S.poss = p.t; p.freno = S.t + .4; p.salto = S.t; S.suona?.('testa', .5); continue; }
    if (v > 15 && S.volo && V[S.volo.da].t !== p.t && S.r() < .55) { S.mura = best; b.vx = -b.vx * .2 + (S.r() - .5) * 6; b.vy = -b.vy * .22; b.vz = 1; S.ult = best; p.freno = S.t + .35; b.cr = 0; S.volo = null; S.suona?.('contrasto', .5); continue; }
    if (S.volo && V[S.volo.da].t !== p.t) { S.taglia = { i: best, da: S.volo.da, x: b.x, y: b.y }; } if (S.volo && V[S.volo.da].t === p.t) S.riusciti = (S.riusciti || 0) + 1; if (S.volo) S.ricevuta = { i: best, da: S.volo.da, t: S.t }; daPalla(S, best); S.suona?.('stop', .3); return; }
}
// ---- quanto corre il tempo mentre si decide
export const PENSA = [.06, .1, .17];
