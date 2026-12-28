// Chi gioca da solo nelle prove (e nella dimostrazione). Ogni pilota restituisce { rotta, fuoco } come farebbe un dito.
import { PEZZI, NAVI } from './dati.js';
import { giro } from './mare.js';
import { rng, clamp } from '../../js/util.js';
import { COLPI } from './duello.js';
const { sin, cos, PI, hypot, abs, atan2, min, max } = Math, TAU = PI * 2;
const vicino = M => { let b, m = 1e9; for (const e of M.E) { const d = hypot(e.x - M.p.x, e.y - M.p.y) - (e.cede ? 60 : 0) + (NAVI[e.k].fa === 'fugge' ? 120 : 0); if (d < m && (M.vede(M.p, e) || M.E.length < 2)) { m = d; b = e; } } return b || M.E[0]; };
function manovra(M, o) { // ragiona come le navi nemiche, più l’infilata e l’abbordaggio
  const p = M.p, q = vicino(M); if (!q) return p.rotta; const C = PEZZI[p.monta.cannoni], T = 1.65, qx = q.x + q.vx * T, qy = q.y + q.vy * T, prendi = q.cede && o.abborda, fa = NAVI[q.k].fa, car = l => p.ric[l] < 1.3; let best = -1e9, H = p.rotta;
  for (let i = 0; i < 24; i++) {
    const h = i / 24 * TAU, S = M.strada(p, h), [x, y, a] = S.P[2], X = qx - x, Y = qy - y, D = hypot(X, Y) || 1, b = giro(atan2(Y, X) - a), lq = giro(atan2(-Y, -X) - q.a), l = sin(b) > 0 ? 0 : 1, qc = q.can > 0 ? abs(sin(lq)) ** 2 : 0; let u = -S.male * o.occhio - abs(giro(h - p.rotta)) * .12 + .5 * M.andatura(p, h) / p.vel;
    if (prendi) u += -D / 60; else if (o.fianco) { const id = min(C.gitta * .58, 170), g = D < C.gitta * 1.3; u += (car(l) ? 2.6 : car(1 - l) ? .3 : .6) * (g ? sin(b) ** 2 : 0) - abs(D - id) / id + (g ? 0 : cos(b) * 1.8); if (o.infila) u += abs(cos(lq)) * (D < C.gitta ? .8 : 0) - (car(l) ? .3 : .9) * .8 * qc * (D < 260 ? 1 : 0); if (fa === 'sperone' || fa === 'brucia') u -= max(0, 1 - D / 95) * 2.5; } else u += -D / 100;
    for (const B of M.bombe) if (o.infila && hypot(B.x - x, B.y - y) < B.r + 30) u -= 1.5; if (u > best) { best = u; H = h; }
  } return H;
}
const mira = (M, tol) => { const p = M.p; for (const e of M.E) if (!e.resa && !(e.cede && tol.abborda)) for (const l of [0, 1]) if (!p.ric[l]) { const z = M.tiro(p, e, l, tol.rit); if (z && z.sb < tol.t && (!tol.centro || z.centro)) return true; } for (const o of M.O) if (o.k === 'forte' && o.hp > 0) for (const l of [0, 1]) if (!p.ric[l]) { const z = M.tiro(p, { ...o, vx: 0, vy: 0, a: 0, w: 0, L: 50, W: 50 }, l); if (z && z.sb < 1) return true; } if (p.monta.prua === 'caccia' && !p.pruaT) for (const e of M.E) { const z = M.tiro(p, e, 2, tol.rit); if (z && z.sb < tol.t) return true; } if (p.monta.ponte === 'pece' && !p.pontT) for (const e of M.E) if (hypot(e.x - p.x, e.y - p.y) < 130 && abs(giro(atan2(e.y - p.y, e.x - p.x) - p.a)) > 2.6) return true; return false; };
export const PILOTI = {
  fermo: () => () => ({}),
  caso: s => { const r = rng(s); let t = 0, a = 0; return M => { if (M.t > t) { t = M.t + .4 + r() * 1.6; a = r() * TAU; } return { rotta: a, fuoco: r() < .02 }; }; },
  dritto: s => { let n = 0; return M => ({ rotta: M.p.rotta, fuoco: n++ % 12 === 0 }); },
  tondo: s => { let n = 0; return M => ({ rotta: giro(M.p.a + 1.2), fuoco: n++ % 12 === 0 }); },
  insegue: s => { let n = 0; return M => { const q = vicino(M); return { rotta: q ? atan2(q.y - M.p.y, q.x - M.p.x) : 0, fuoco: n++ % 12 === 0 }; }; }, // punta sempre il nemico e picchia sul tasto
  discreto: s => { const r = rng(s); let t = 0, h = 0, f = 0; return M => { if (M.t > t) { t = M.t + .7 + r() * .5; h = manovra(M, { occhio: .7, fianco: 1, abborda: 1 }) + (r() - .5) * .8; } let fuoco = false; if (M.t > f && mira(M, { t: 20, rit: -.25, abborda: 1 })) { f = M.t + .5 + r() * .6; fuoco = r() < .7; } return { rotta: h, fuoco }; }; },
  bravo: s => { const r = rng(s); let t = 0, h = 0, f = 0; return M => { if (M.t > t) { t = M.t + .28 + r() * .1; h = manovra(M, { occhio: 1.5, fianco: 1, infila: 1, abborda: 1 }) + (r() - .5) * .1; } let fuoco = false; if (M.t > f && mira(M, { t: 3, rit: .05, abborda: 1, centro: 1 })) { f = M.t + .25; fuoco = true; } return { rotta: h, fuoco }; }; },
};
// duellanti: riflessi e sbagli come quelli di una mano
export const SPADE = {
  fermo: () => () => ({}),
  caso: s => { const r = rng(s); let t = .4; return D => D.tempo > t ? (t = D.tempo + .3 + r() * .5, r() < .4 ? { tocco: 1 } : { para: COLPI[Math.floor(r() * 3)] }) : {}; },
  tocca: s => { let t = 0; return D => D.tempo > t ? (t = D.tempo + .15, { tocco: 1 }) : {}; },
  discreto: s => mano(rng(s), .5, .14, .1), bravo: s => mano(rng(s), .34, .07, .03),
};
function mano(r, rit, sc, err) { let k = '', q = 0, c; return D => { const z = D.st + D.colpo + D.n + D.miei + D.suoi; if (z !== k) { k = z; q = D.tempo + rit + (r() - .3) * sc * 2; c = r() < err ? COLPI[Math.floor(r() * 3)] : D.colpo; } if (D.tempo < q) return {}; q = 1e9; return D.st === 'avviso' ? { para: c } : D.st === 'scoperto' ? { tocco: 1 } : {}; }; }
export const duella = (D, chi, seme) => { const P = SPADE[chi](seme); while (!D.fine && D.tempo < 90) { D.passo(1 / 60, P(D)); D.ev.length = 0; } return D; };
