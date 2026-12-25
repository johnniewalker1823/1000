// Corpo a bastoncini con muscoli nelle giunture, e allenamento per tentativi. Unità: 100 = un metro.
const { hypot, sin, cos, max, min, PI, floor, atan2, random } = Math;
export const PISTE = [
  { n: 'Prato', d: 'Piano e morbido.', h: () => 0, mu: .9, c: ['#8ac8e8', '#5aa05a'] },
  { n: 'Dune', d: 'Su e giù, dolcemente.', h: x => x < 60 ? 0 : -(1 - cos((x - 60) * .012)) * 26, mu: .85, c: ['#f0d090', '#d0a050'] },
  { n: 'Ghiaccio', d: 'I piedi scappano.', h: () => 0, mu: .16, c: ['#b8d0e8', '#e8f4ff'] },
  { n: 'Gradini', d: 'Bassi, ma tanti.', h: x => x < 80 ? 0 : -floor((x - 80) / 90 + 1) * 11, mu: .95, c: ['#a898b8', '#6a5a78'] },
  { n: 'Fossi', d: 'Buche strette, una dopo l’altra.', h: x => x < 80 ? 0 : ((x - 80) % 150) < 34 ? 34 : 0, mu: .9, c: ['#8ab0a8', '#4a6a4a'] },
  { n: 'Salita', d: 'Sempre più ripida.', h: x => x < 40 ? 0 : -((x - 40) ** 2) * .00022 - (x - 40) * .1, mu: .95, c: ['#d8b0a0', '#8a5a4a'] }
];
export const RIV = [
  { n: 'Lupo', c: '#8a8a9a', N: [[0, 0], [70, 0], [8, 34], [0, 66], [78, 34], [70, 66], [100, -22]], B: [[0, 1], [0, 2], [2, 3], [1, 4], [4, 5], [1, 6]] },
  { n: 'Bruco', c: '#8ab04a', N: [[0, 60], [26, 48], [52, 60], [78, 48], [104, 60], [130, 48]], B: [[0, 1], [1, 2], [2, 3], [3, 4], [4, 5]] },
  { n: 'Struzzo', c: '#c87a9a', N: [[40, 0], [20, 34], [34, 70], [58, 34], [48, 70], [70, -34], [8, -12]], B: [[0, 1], [1, 2], [0, 3], [3, 4], [0, 5], [0, 6]] },
  { n: 'Ragno', c: '#6a5a9a', N: [[50, 30], [20, 14], [0, 60], [80, 14], [100, 60], [40, 6], [28, 60], [62, 6], [74, 60]], B: [[0, 1], [1, 2], [0, 3], [3, 4], [0, 5], [5, 6], [0, 7], [7, 8]] },
  { n: 'Rana', c: '#4aa07a', N: [[0, 20], [60, 0], [30, 48], [-10, 62], [70, 40], [60, 62]], B: [[0, 1], [0, 2], [2, 3], [1, 4], [4, 5]] }
];
const nor = a => { while (a > PI) a -= 2 * PI; while (a < -PI) a += 2 * PI; return a; };
// d {N:[[x,y]],B:[[a,b]],R:[giunture rigide]} -> modello con i muscoli
export function modello(d) { const V = d.N.map(() => []); d.B.forEach(([a, b]) => { V[a].push(b); V[b].push(a); }); const M = []; d.N.forEach((p, j) => { const L = V[j].map(k => [atan2(d.N[k][1] - p[1], d.N[k][0] - p[0]), k]).sort((a, b) => a[0] - b[0]); for (let i = 0; i + 1 < L.length; i++) M.push({ j, a: L[i][1], b: L[i + 1][1], t: nor(L[i + 1][0] - L[i][0]), r: (d.R || []).includes(j), k: 0 }); }); const x0 = max(...d.N.map(p => p[0])), y0 = max(...d.N.map(p => p[1])); return { N: d.N.map(p => [p[0] - x0, p[1] - y0]), B: d.B.map(([a, b]) => [a, b, hypot(d.N[a][0] - d.N[b][0], d.N[a][1] - d.N[b][1])]), M, V }; }
export const geni = m => ({ f: .7 + random() * 1.3, G: m.M.map(() => [random() * .7, random() * 2 * PI, (random() - .5) * .3]) });
export function muta(g, s) { const k = random() < .3 ? 1 : .35; return { f: random() < .35 ? min(2.6, max(.3, g.f + (random() - .5) * s)) : g.f, G: g.G.map(q => random() < k ? [min(1.15, max(0, q[0] + (random() - .5) * s)), q[1] + (random() - .5) * s * 3, min(.8, max(-.8, q[2] + (random() - .5) * s * .7))] : q) }; }
export const incrocia = (a, b) => ({ f: random() < .5 ? a.f : b.f, G: a.G.map((q, i) => random() < .5 ? q : b.G[i]) });
export class Corsa {
  constructor(m, g, p) { this.m = m; this.g = g; this.p = p; this.t = 0; this.P = m.N.map(q => [q[0], q[1] - 1, q[0], q[1] - 1]); }
  passo() { const { m, g, p, P } = this, dt = 1 / 60; this.t += dt; const w = 2 * PI * g.f * this.t, S = min(1, this.t * 2); for (const q of P) { const vx = (q[0] - q[2]) * .995, vy = (q[1] - q[3]) * .995; q[2] = q[0]; q[3] = q[1]; q[0] += max(-14, min(14, vx)); q[1] += max(-16, min(16, vy)) + 980 * dt * dt * .8; }
    for (let it = 0; it < 5; it++) { for (let i = 0; i < m.M.length; i++) { const M = m.M[i], G = g.G[i], J = P[M.j], A = P[M.a], B = P[M.b], ax = A[0] - J[0], ay = A[1] - J[1], bx = B[0] - J[0], by = B[1] - J[1], la = ax * ax + ay * ay, lb = bx * bx + by * by; if (la < 1 || lb < 1) continue; const tg = M.t + (M.r ? 0 : (G[0] * sin(w + G[1]) + G[2]) * S); let e = nor(tg - atan2(ax * by - ay * bx, ax * bx + ay * by)); e = max(-.35, min(.35, e)) * (M.r ? .3 : .16); const c = e * min(la, lb) * .5, da = -c / la, db = c / lb; A[0] -= ay * da; A[1] += ax * da; B[0] -= by * db; B[1] += bx * db; J[0] += ay * da + by * db; J[1] -= ax * da + bx * db; }
      for (const [a, b, l] of m.B) { const A = P[a], B = P[b], dx = B[0] - A[0], dy = B[1] - A[1], D = hypot(dx, dy) || 1, k = (D - l) / D * .5; A[0] += dx * k; A[1] += dy * k; B[0] -= dx * k; B[1] -= dy * k; }
      for (const q of P) { const h = p.h(q[0]); if (q[1] > h) { const s = (p.h(q[0] + 3) - p.h(q[0] - 3)) / 6; if (q[1] - h > 9 && Math.abs(s) > .8) { q[0] = q[2]; if (q[1] > p.h(q[0])) q[1] = p.h(q[0]); } else q[1] = h; q[0] -= (q[0] - q[2]) * p.mu * .55; } } }
  }
  get x() { let t = 0; for (const q of this.P) t += q[0]; return t / this.P.length; }
}
export const prova = (m, g, p, T = 10) => { const c = new Corsa(m, g, p), x0 = c.x; for (let i = 0; i < T * 60; i++) { c.passo(); if (i === 150 && c.x - x0 < 4) return c.x - x0; } const d = c.x - x0; return Number.isFinite(d) ? d : -99; };
export class Allena {
  constructor(m, p, T = 10, semi) { this.m = m; this.p = p; this.T = T; this.L = []; this.n = 0; this.best = null; this.st = []; this.semi = semi; } // ogni tanto riparte da capo, per non restare fermo su un'andatura mediocre
  uno() { const { m, p } = this; let g; const k = this.n++; if (this.semi?.length) g = this.semi.pop(); else if (this.L.length < 14 || random() < .06) g = geni(m); else { const a = this.L[floor(random() ** 2 * this.L.length)].g; g = random() < .25 ? muta(incrocia(a, this.L[floor(random() * this.L.length)].g), .3) : muta(a, [.15, .5, 1.1][floor(random() * 3)]); } const v = prova(m, g, p, this.T); if (this.L.length < 14 || v > this.L.at(-1).v) { this.L.push({ g, v }); this.L.sort((a, b) => b.v - a.v); this.L.length = min(14, this.L.length); if (this.L[0].g === g) { this.best = { g, v }; this.st.push([k, v]); return true; } } return false; }
}
