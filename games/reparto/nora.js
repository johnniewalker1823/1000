// Nora: come si muove (senza disegno, per le prove) e come si disegna. Alta 56 punti; i piedi sono in (x, y).
import { andatura, gambe, volta } from '../../js/passo.js';
const { min, max, abs, sin, cos, floor, round, PI, exp } = Math;
export const CORSA = 64, SALTO = 232, PESO = 620;
export const nuova = (x, y, d = 1) => ({ x, y, vx: 0, vy: 0, d, terra: true, giu: 0, posa: '', aria: 0, pre: 0, vp: 0, t: 0, mano: 0 });
// muove Nora. P = piani d'appoggio [x, y, larghezza]; o: vel, spinta (vento, rulli), lento (pavimento), planare
export function muovi(n, i, dt, P, o = {}) {
  n.t += dt; const x = i.x || 0, giu = !!i.giu && n.terra, v = x * CORSA * (o.vel ?? 1) * (giu ? .45 : 1); if (x) n.d = x; n.giu += ((giu ? 1 : 0) - n.giu) * (1 - exp(-dt * 22)); n.chino = giu;
  if (n.terra) { andatura(n, v, dt, .56, 11); n.vx = n.vp; } else { n.vx += (v - n.vx) * (1 - exp(-dt * 7)); n.x += n.vx * dt; n.vp = n.vx; } n.x += (o.spinta || 0) * dt;
  n.pre = i.sp ? .13 : max(0, n.pre - dt); n.coy = n.terra ? .08 : max(0, (n.coy || 0) - dt); let salta = false;
  if (n.pre > 0 && n.coy > 0 && !o.nosalto) { n.vy = -SALTO; n.terra = false; n.coy = n.pre = 0; n.molla = true; salta = true; } if (n.molla && !i.s && n.vy < -80) { n.vy = -80; n.molla = false; } if (n.vy >= 0) n.molla = false;
  n.fer = x || !n.terra || giu ? 0 : (n.fer || 0) + dt; n.barc = max(0, (n.barc || 0) - dt); n.sus = 0; n.fren = x && n.terra && n.vx * x < -22 ? 1 : max(0, (n.fren || 0) - dt * 7);
  const y0 = n.y; let cade = false; if (!n.terra) { n.vy += PESO * dt; if (o.planare && i.s && n.vy > 26) n.vy = 26; n.y += n.vy * dt; } const era = n.terra; let su = null;
  if (n.vy >= 0) for (const p of P) if (n.x > p[0] - 3 && n.x < p[0] + p[2] + 3 && y0 <= p[1] + 1.5 && n.y >= p[1] - (era ? 2.5 : 0) && (!su || p[1] < su[1])) su = p;
  if (su) { if (!era) { cade = true; if (n.vy > 262) n.barc = .5; } n.terra = true; n.y = su[1]; n.vy = 0; if (cade) n.botta = .16; } else if (era && !salta) { n.terra = false; n.vy = 20; } n.su = su; n.botta = max(0, (n.botta || 0) - dt); n.aria = n.terra ? 0 : n.aria + dt; volta(n, n.d, dt); return { salta, cade };
}
// il corpo come cerchi [x, y, raggio], gli stessi della figura disegnata: con questi si decide se qualcosa tocca Nora
export function corpo(n) {
  const { x, y, d } = n; if (n.posa === 'nuota') return [[x + d * 13, y - 30, 5.5], [x + d * 3, y - 27, 5], [x - d * 8, y - 24, 4], [x - d * 17, y - 21, 2.5]]; const g = n.giu;
  if (!n.terra) return [[x + d * 2, y - 49, 5.5], [x, y - 36, 5], [x - d, y - 26, 5], [x + d * 4, y - 15, 3]];
  return [[x + d * (2 + 5 * g), y - 49 + 23 * g, 5.5], [x + d * 2 * g, y - 36 + 19 * g, 5], [x - d * 3 * g, y - 25 + 14 * g, 5], [x + d * 3 * g, y - 13 + 5 * g, 3], [x, y - 4, 3]];
}
// c'è contatto? forme: ['c', x, y, r] tondo · ['r', x, y, w, h] rettangolo · ['k', x1, y1, x2, y2, r] bastone
export function tocca(C, f) {
  for (const [x, y, r] of C) { let dx, dy, R = r; if (f[0] === 'c') { dx = x - f[1]; dy = y - f[2]; R += f[3]; } else if (f[0] === 'r') { dx = x - max(f[1], min(f[1] + f[3], x)); dy = y - max(f[2], min(f[2] + f[4], y)); } else { const a = f[3] - f[1], b = f[4] - f[2], t = max(0, min(1, ((x - f[1]) * a + (y - f[2]) * b) / (a * a + b * b || 1))); dx = x - f[1] - a * t; dy = y - f[2] - b * t; R += f[5]; } if (dx * dx + dy * dy < (R - 1) ** 2) return true; }
  return false;
}
// ---------- il disegno. Teste a punti: c capelli, C capelli in luce, k contorno, p-q-s pelle, o occhio, w bianco dell'occhio, b bocca
export const TESTE = {
  calma: ['...kkkkkk....', '..kccCCcckk..', '.kccCCcccccck', '.kcCCccccccck', 'kccCccccqsssk', 'kccccccqsssk.', 'kcccccpqkssk.', 'kccccpqqosssk', 'kcccqpqqssssk', 'kcccqpqqqssk.', 'kccccpqqqbsk.', '.kcckppqqqk..', '..kk.kppkk...', '.....kpqk....'],
  paura: ['...kkkkkk....', '..kccCCcckk..', '.kccCCcccccck', '.kcCCccccccck', 'kccCccccqsssk', 'kccccccqksk..', 'kcccccpqwwsk.', 'kccccpqqwosk.', 'kcccqpqqssssk', 'kcccqpqqqssk.', 'kccccpqqkksk.', '.kcckppqkkk..', '..kk.kppkk...', '.....kpqk....'],
  chiusa: ['...kkkkkk....', '..kccCCcckk..', '.kccCCcccccck', '.kcCCccccccck', 'kccCccccqsssk', 'kccccccqsssk.', 'kcccccpqsssk.', 'kccccpqqkkssk', 'kcccqpqqssssk', 'kcccqpqqqssk.', 'kccccpqqqbsk.', '.kcckppqqqk..', '..kk.kppkk...', '.....kpqk....'],
  dietro: ['...kkkkkk....', '..kccCCcckk..', '.kccCCcccccck', '.kcCCcccccccck', 'kccCCccccccck', 'kccCcccccccck', 'kccCcccccccck', 'kccccccccccck', 'kccccccccccck', 'kccccccccccck', '.kcccccccccck', '.kckcckcckck.', '..k.kppk.k...', '.....kqpk....'].map(r => r.slice(0, 13)),
};
export const TM = { k: 1, c: 8, C: 9, p: 2, q: 3, s: 4, o: 1, w: 12, b: 10 };
const inter = (a, b, t) => a.map((v, i) => Array.isArray(v) ? inter(v, b[i], t) : v + (b[i] - v) * t);
const gin = (hx, hy, fx, fy, l, d) => { const dx = fx - hx, dy = fy - hy, D = max(1, min(2 * l - .05, Math.hypot(dx, dy))), h = Math.sqrt(max(0, l * l - D * D / 4)); return [hx + dx / 2 + dy / D * h * d, hy + dy / 2 - dx / D * h * d]; };
// posa in punti, guardando a destra, rispetto ai piedi: { A: anche, S: spalle, H: testa, G: [[ginocchio, piede, punta]×2], M: [mano dietro, mano davanti], f: faccia }
export function posa(n) {
  const sus = n.posa === 'nuota' ? 0 : n.sus || 0, g = max(n.giu, sus > .22 ? 1 : sus * 4), t = n.t; let q = gambe(n, { alt: 25, fermo: [3, -3] }), hy = -25 + q.giu, resp = sin(t * 2.1) * .5 * (1 - (n.am || 0)), len = (n.am || 0) * 2.2, A = [0, hy], S = [len, hy - 16 + resp * .6], H = [len + 1.5, hy - 24 + resp], G = q.G, b = q.br * 9, M = [[len - b - 1, hy + .5 - abs(b) * .25], [len + b + 1, hy + .5 - abs(b) * .25]], f = n.faccia || (sus > .3 ? 'chiusa' : sus > 0 || n.ans > .72 ? 'paura' : 'calma'), gira = false; const quieta = n.terra && !n.posa && (n.am || 0) < .25 && g < .1;
  if (quieta) { const a = max(0, ((n.ans || 0) - .45) * 1.8), fe = n.fer || 0; if (a > 0) { S[0] -= 2.4 * a; H[0] -= 2 * a; const tr = a > .6 ? sin(t * 34) * .5 : 0; M = inter(M, [[5 + tr, S[1] + 8], [7 + tr, S[1] + 4]], min(1, a)); } else if (fe > 2.2) { const u = (fe - 2.2) % 5; gira = u < 1.1; if (gira) S[0] -= .8; else if (u > 3 && u < 3.8) { M[1] = [H[0] + 5, H[1] + 4]; } } }
  if (n.fren > 0 && n.terra) { S[0] -= 3.4 * n.fren; H[0] -= 4 * n.fren; M[0][0] -= 4 * n.fren; M[1][0] += 3 * n.fren; M[1][1] -= 5 * n.fren; }
  if (n.barc > 0 && n.terra) { const k = sin(n.barc * 25) * n.barc * 8; S[0] += k; H[0] += k * 1.4; M[0] = [S[0] - 11, S[1] + 5 - k]; M[1] = [S[0] + 12, S[1] + 4 + k]; }
  if (g > .02) { const c = { A: [-4, -11], S: [3, -22], H: [6, -28], G: [[[6, -14], [2, -2], [6, -1]], [[4, -12], [-5, -2], [-1, -1]]], M: [[7, -7], [9, -9]] }; A = inter(A, c.A, g); S = inter(S, c.S, g); H = inter(H, c.H, g); G = inter(G, c.G, g); M = inter(M, c.M, g); }
  if (n.botta > 0 && n.terra) { const k = sin(n.botta / .16 * PI) * 4; A[1] += k; S[1] += k; H[1] += k; M[0][1] += k; M[1][1] += k; G.forEach(z => { z[0][0] += k * .6; z[0][1] += k * .4; }); }
  if (!n.terra && n.posa !== 'nuota') { const u = max(-1, min(1, n.vy / 200)), su = max(0, -u), gi = max(0, u); A = [-1, -25]; S = [1 + su * 2, -41]; H = [3 + su, -49]; G = [[[7, -20 - su * 3], [6 - gi * 3, -10 + gi * 4], [10 - gi * 3, -8 + gi * 5]], [[1 - su * 2, -15], [-6 - su * 3, -6 + gi * 2], [-3 - su * 4, -2 + gi * 2]]]; M = [[-9 - gi * 2, -34 - gi * 10], [11, -38 - gi * 8 - su * 6]]; }
  if (n.posa === 'nuota') { const k = sin(t * 5), s = n.colpo > 0 ? sin(n.colpo * PI / .4) : 0; A = [-6, -25]; S = [6, -28]; H = [13, -33]; G = [[[-13, -26 + k * 3], [-20, -22 + k * 5], [-24, -21 + k * 6]], [[-12, -21 - k * 3], [-20, -18 - k * 5], [-24, -17 - k * 6]]]; M = [[17 - s * 22, -22 + s * 6], [21 - s * 22, -30 + s * 12]]; }
  if (n.posa === 'tira') { const k = sin(t * 9) * 3; M = [[9, S[1] - 6 + k], [10, S[1] - 11 - k]]; H = [H[0], H[1] - .5]; }
  if (n.posa === 'afferra') { M = [[8, S[1] - 1], [9, S[1] + 6]]; S = [S[0] + 2, S[1]]; }
  if (n.posa === 'porta') M[1] = [S[0] + 9, S[1] + 5]; if (n.posa === 'ombrello') M = [[S[0] + 6, S[1] - 5], [S[0] + 7, S[1] - 9]]; if (n.posa === 'usa') M[1] = [S[0] + 12, S[1] + 1];
  return { A, S, H, G, M, f, gira };
}
// ox: dove sta il centro. c(x) porta dal disegno allo schermo; gi (fra -1 e 1) stringe la figura mentre si gira
export function disegna(T, P, n, o = {}) {
  const q = posa(n), gi = n.gi ?? n.d, X = v => n.x + v * gi, Y = v => n.y + v, d = (gi > 0 ? 1 : -1) * (q.gira ? -1 : 1), E = o.solo, W = Math.max(.6, abs(gi)), nora = P.nora, cap = (a, r, b, s, c) => T.caps(X(a[0]), Y(a[1]), r, X(b[0]), Y(b[1]), s, c), { A, S, H, G, M } = q;
  const gom = (m, l) => gin(S[0], S[1] + 1.5, m[0], m[1], l, -1), scu = [P.nora[0], P.nora[0], P.nora[1]], pezzi = [];
  const gamba = (i, c) => { const [k, p, u] = G[i]; pezzi.push([A, 4.2 * W + .3, k, 3.3, c], [k, 3.3, [p[0], p[1] - 3], 2.6, c], [[p[0], p[1] - 2.2], 1.8, [p[0], p[1] - .8], 1.9, P.rosso], [[p[0] - .5, p[1] - .3], 1.9, u, 1.4, P.rosso]); }, braccio = (i, c) => { const m = M[i], g = gom(m, 8.6), z = [S[0], S[1] + 1.5]; pezzi.push([z, 3, g, 2.7, c], [g, 2.6, [g[0] + (m[0] - g[0]) * .75, g[1] + (m[1] - g[1]) * .75], 2.5, c], [[g[0] + (m[0] - g[0]) * .85, g[1] + (m[1] - g[1]) * .85], 1.5, m, 1.9, P.pelle]); };
  const strato = f => { pezzi.length = 0; f(); for (const [a, r, b, s] of pezzi) cap(a, r + 1, b, s + 1, E ?? 1); if (E === undefined) for (const [a, r, b, s, c] of pezzi) cap(a, r, b, s, c); };
  strato(() => braccio(0, scu)); strato(() => gamba(1, scu)); strato(() => { gamba(0, nora); pezzi.push([[A[0] - .2, A[1] - .5], 5 * W + .2, [S[0], S[1] + 1.5], 5.3 * W + .2, nora]); });
  if (E === undefined) { const mx = A[0] + 2.6, sx = S[0] + 3; T.linea(X(sx), Y(S[1] + 3), X(mx), Y(A[1] - 1), P.nora[0]); for (let i = 0; i < 3; i++) { const u = .15 + i * .3; T.metti(X(sx + (mx - sx) * u + 1), Y(S[1] + 3 + (A[1] - S[1] - 4) * u), 12); } T.caps(X(S[0] + 1), Y(S[1] - 1), 1.6, X(S[0] + 2), Y(S[1] - 2.4), 1.2, P.pelle); }
  const R = TESTE[q.f] || TESTE.calma, hx = round(X(H[0])) - 6, hy = round(Y(H[1])) - 8; if (E !== undefined) T.punti(R, hx, hy, Object.fromEntries(Object.keys(TM).map(k => [k, E])), d); else T.punti(R, hx, hy, TM, d); strato(() => braccio(1, nora));
  return { mano: [X(M[1][0]), Y(M[1][1])], mano0: [X(M[0][0]), Y(M[0][1])], testa: [X(H[0]), Y(H[1])] };
}
