// Che cosa si vede da un punto: il poligono della vista e della luce, con porte aperte e mobili alti.
import { STANZE } from './pianta.js';
import { OPACHE } from './mondo.js';
const { min, max, abs, atan2, cos, sin, hypot, PI } = Math;
// segmenti che fermano la luce entro R da (x, y). Dei mobili alti contano solo i lati lontani: così il mobile stesso resta illuminato
export function ostacoli(m, x, y, R, mobili = 1) {
  const G = m.G, L = [], vic = (a, b, c, d) => max(min(a, c) - x, x - max(a, c), 0) < R && max(min(b, d) - y, y - max(b, d), 0) < R; for (const s of G.muri) if (vic(s[0], s[1], s[2], s[3])) L.push(s);
  for (const p of G.D) if (OPACHE[p.k] && !m.aperta(p)) { const s = p.v ? [p.x, p.y - p.l / 2, p.x, p.y + p.l / 2] : [p.x - p.l / 2, p.y, p.x + p.l / 2, p.y]; if (vic(...s)) L.push(s); } else if (OPACHE[p.k] && p.v) { /* anta aperta: sottile, non copre */ }
  if (mobili) for (const o of G.sol) { if (o.t !== 2 || !vic(o.x0, o.y0, o.x1, o.y1)) continue; const al = min(1, o.m.h * .7), y0 = y > o.y1 ? o.y0 - al : o.y0; if (x > o.x0 && x < o.x1 && y > y0 && y < o.y1) continue; if (y < y0) L.push([o.x0, o.y1, o.x1, o.y1]); if (y > o.y1) L.push([o.x0, y0, o.x1, y0]); if (x < o.x0) L.push([o.x1, y0, o.x1, o.y1]); if (x > o.x1) L.push([o.x0, y0, o.x0, o.y1]); }
  return L;
}
export function poligono(m, x, y, R, mobili = 1) {
  const S = ostacoli(m, x, y, R, mobili), A = []; for (let i = 0; i < 40; i++) A.push(-PI + i * PI / 20); for (const s of S) for (let i = 0; i < 4; i += 2) { const dx = s[i] - x, dy = s[i + 1] - y; if (abs(dx) > R + .1 || abs(dy) > R + .1) continue; const a = atan2(dy, dx); A.push(a - .0008, a, a + .0008); } A.sort((a, b) => a - b);
  const n = S.length, P = []; let pa = 9; for (const a of A) { if (a - pa < .0002 && a !== pa && P.length) continue; pa = a; const c = cos(a), d = sin(a); let t = R; for (let i = 0; i < n; i++) { const s = S[i], ex = s[2] - s[0], ey = s[3] - s[1], q = c * ey - d * ex; if (q < 1e-9 && q > -1e-9) continue; const wx = s[0] - x, wy = s[1] - y, u = (wx * ey - wy * ex) / q; if (u <= .001 || u >= t) continue; const v = (wx * d - wy * c) / q; if (v >= -.0005 && v <= 1.0005) t = u; } P.push(x + c * t, y + d * t); }
  return P;
}
export function traccia(g, P) { g.moveTo(P[0], P[1]); for (let i = 2; i < P.length; i += 2) g.lineTo(P[i], P[i + 1]); g.closePath(); }
// le luci accese di una stanza: [x, y, raggio, colore, forza, trema]
export function lampade(m, st) {
  const R = STANZE[st], L = [], acc = m.accesa(st), S = m.S; if (st === 'scolo') L.push([R.x + R.w - .7, R.y + 2.2, 7, '#cfe2ee', .95, 0]); if (R.buia) return L;
  for (const q of R.mob) { const x = q.x + q.w / 2, y = q.y + q.d / 2; if (q.k === 'neon') L.push([x, y + .3, 5.6, '#cfe6e6', .66, 0]); else if (q.k === 'neonr') L.push([x, y + .3, 4.8, '#bcd6d2', .5, 1]); else if (q.k === 'lampadario' && acc) L.push([x, y, 6.5, '#ffcf8e', .74, 0]); else if (q.k === 'lume' && (acc || R.sic || st === 'casa')) L.push([x, y - .4, 4.2, '#ffc072', .7, 0]); else if (q.k === 'radio' && R.sic) L.push([x, y - .2, 6.2, '#ffc982', .92, .3]); else if (q.k === 'camino' && (st === 'casa' || st === 'salotto')) L.push([x, y + .5, 4, '#ff9a4a', .6, .6]); }
  if (acc && !R.sic && !R.lab && !R.mob.some(q => q.k === 'lampadario') && !R.cielo) L.push([R.x + R.w / 2, R.y + R.h / 2 + .3, max(4.5, min(7.5, R.w * .8)), R.p === 'linoleum' || R.p === 'piastrelle' ? '#dfe9dc' : '#ffd49a', .62, 0]); if (R.cielo && acc) for (const f of [.2, .8]) L.push([R.x + R.w * f, R.y + 1.4, 5.5, '#ffd7a0', .6, 0]); if (st === 'viale' && S.f.lampada) L.push([42.1, 11.2, 5.5, '#ffd9a0', .95, .2]); return L;
}
// luce di fondo di ogni stanza: quanto poco si vede senza torcia
export function fondo(m, st) { const R = STANZE[st]; if (R.buia) return [9, 13, 17]; if (R.sic) return [86, 70, 50]; if (R.cielo) return m.S.f.gen && m.accesa(st) ? [48, 52, 62] : [42, 51, 70]; if (R.freddo) return [44, 56, 66]; if (R.lab) return [38, 46, 50]; return m.accesa(st) ? [52, 43, 34] : [27, 31, 43]; }
