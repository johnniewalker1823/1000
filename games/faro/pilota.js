// Chi gioca da solo: cerca una strada provando le mosse in copie del mondo. Serve alle prove (la tappa si può finire senza farsi male?) e alla dimostrazione.
import { Mondo, T, PIENI } from './mondo.js';
const { floor, min, abs } = Math;
export function copia(m) { const n = Object.create(Mondo.prototype); Object.assign(n, m); n.h_ = { ...m.h_ }; n.G = m.G.slice(); n.cr = { ...m.cr }; n.rotte = { ...m.rotte }; for (const k of ['B', 'C', 'O', 'onde', 'fi']) n[k] = m[k].map(q => ({ ...q })); n.presi = new Set(m.presi); n.eq = { ...m.eq }; n.ev = []; return n; }
// distanza di ogni casella dalla meta, girando attorno ai muri (le casse costano di più: vanno rotte)
export function campo(m, meta) {
  const D = m.G.map(r => r.map(() => 1e9)), g = [floor(meta.x / T), floor((meta.y - 1) / T)], F = [[...g, 0]]; D[g[1]][g[0]] = 0; const S = [[], [], [], [], [], [], []]; let d = 0, Q = F; const B = new Map([[0, F]]);
  while (B.size) { while (!B.has(d)) d++; Q = B.get(d); B.delete(d); for (const [x, y] of Q) { if (D[y][x] < d) continue; for (const [a, b] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) { const X = x + a, Y = y + b, c = m.G[Y]?.[X]; if (c === undefined || PIENI.has(c) && !'*#x'.includes(c) || 'wW'.includes(c)) continue; const k = d + ('*#x'.includes(c) ? 4 : 1); if (k < D[Y][X]) { D[Y][X] = k; if (!B.has(k)) B.set(k, []); B.get(k).push([X, Y]); } } } } void S;
  return (x, y) => { const X = floor(x / T), Y = floor((y - 2) / T), v = D[Y]?.[X]; return (v ?? 1e9) >= 1e9 ? 1e9 : v * T; };
}
const M = [[1, 0, 0], [1, 1, 0], [0, 0, 0], [0, 1, 0], [-1, 0, 0], [-1, 1, 0], [1, 0, 1], [-1, 0, -1], [0, 0, 1]];
export function cerca(m0, meta, { largo = 70, quanti = 700, fr = 8, fine = m => ['esce', 'fatta'].includes(m.stato) } = {}) {
  const C = campo(m0, meta), H = m => C(m.h_.x, m.h_.y) + abs(m.h_.x - meta.x) * .02; let F = [{ m: copia(m0), p: null, a: null, s: 0 }], best = 1e9, visti = new Map();
  for (let n = 0; n < quanti; n++) {
    const N = new Map(); for (const f of F) for (const a of M) { if (a[2] && f.m.h_.ric > 0) continue; const m = copia(f.m), prima = f.a?.[1]; for (let i = 0; i < fr; i++) m.passo_(1 / 60, { x: a[0], salto: !!a[1], su: !i && a[1] && (!prima || m.h_.terra), pugno: i ? 0 : a[2] }); const q = { m, p: f, a }; if (fine(m)) { const R = []; for (let z = q; z.a; z = z.p) R.unshift(z.a); return { ok: true, R, m, passi: n }; } if (m.stato !== 'va') continue; const h = H(m); if (h > 1e8) continue; const k = `${floor(m.h_.x / 5)},${floor(m.h_.y / 7)},${floor(m.h_.vy / 90)},${m.presi.size}`; q.s = h - (m.h_.terra ? 3 : 0) - (m.presi.size - m0.presi.size) * 10 + (visti.get(k) || 0) * .6; const v = N.get(k); if (!v || q.s < v.s) N.set(k, q); }
    F = [...N.values()].sort((a, b) => a.s - b.s); const S = F.slice(0, largo * .7 | 0); for (let i = S.length; i < F.length && S.length < largo; i += 1 + (F.length / largo | 0)) S.push(F[i]); F = S; for (const f of F) { const k = `${floor(f.m.h_.x / 5)},${floor(f.m.h_.y / 7)},${floor(f.m.h_.vy / 90)},${f.m.presi.size}`; visti.set(k, min(400, (visti.get(k) || 0) + 1)); best = min(best, H(f.m)); } if (!F.length) break;
  }
  const f = F[0]; return { ok: false, best, x: f && floor(f.m.h_.x / T), y: f && floor(f.m.h_.y / T), n: F.length };
}
