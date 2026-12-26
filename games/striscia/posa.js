// Il corpo di chi tira, in metri: ossa, lama e bersaglio. La stessa figura serve a disegnare e a decidere se la punta è arrivata. File puro.
// x in avanti (verso l’avversario), y in alto; la posa è una riga di numeri, così si può andare da una all’altra senza salti
export const LAMA = .98, COSCIA = .455, GAMBA = .455, TRONCO = .5, BR = .33;
const { sin, cos, hypot, max, min, sqrt, PI } = Math, rad = PI / 180;
export const cl = (v, a, b) => max(a, min(b, v)), dolce = t => { t = cl(t, 0, 1); return t * t * (3 - 2 * t); };
//          0 bacino x  1 bacino y  2 busto°  3 mano x  4 mano y  5 lama°  6-7 piede davanti  8-9 piede dietro  10 braccio dietro  11 di lato  12 testa°
const P = {
  guardia: [0, .84, -5, .50, 1.13, 9, .34, 0, -.36, 0, .15, 0, 0],
  invitoA: [-.03, .83, -8, .40, .92, -38, .34, 0, -.37, 0, .5, 0, 0], // scopre in alto
  invitoB: [-.03, .84, -9, .36, 1.44, 46, .34, 0, -.37, 0, .5, 0, 0], // scopre in basso
  caricaA: [-.10, .79, -12, .30, 1.38, 3, .36, .01, -.36, 0, .8, 0, -4],
  caricaB: [-.10, .77, -4, .26, .98, 4, .36, .01, -.36, 0, .8, 0, 4],
  puntaA: [.56, .66, 13, 1.29, 1.32, 2, .98, 0, -.24, 0, 1, 0, 0],
  puntaB: [.55, .64, 18, 1.33, 1.06, -13, .98, 0, -.24, 0, 1, 0, 6],
  lineaA: [-.02, .85, -3, .62, 1.38, 1, .34, 0, -.36, 0, .4, 0, 0],
  lineaB: [-.02, .84, 2, .61, 1.12, -14, .34, 0, -.36, 0, .4, 0, 0],
  parataA: [-.07, .82, -9, .43, 1.17, 76, .33, 0, -.37, 0, .3, 0, 0],
  parataB: [-.07, .81, -5, .43, 1.16, -62, .33, 0, -.37, 0, .3, 0, 3],
  deviato: [.24, .74, 9, .72, 1.42, 58, .62, 0, -.38, 0, .9, 0, 0],
  legato: [.02, .82, 4, .48, .90, -52, .36, 0, -.36, 0, .3, 0, 5],
  colpito: [-.14, .82, -14, .34, .98, -30, .28, 0, -.42, 0, .7, 0, -10],
  presa: [.10, .80, 4, .60, 1.27, 26, .46, 0, -.36, 0, .6, 0, 0],
  quarta: [-.02, .83, -13, .60, 1.40, -2, .30, 0, -.10, 0, .9, .42, -6],
  sotto: [.06, .45, 46, .93, .98, 12, .50, 0, -.68, 0, -1, 0, -30],
  fermo: [0, .90, 0, .20, .88, -70, .07, 0, -.07, 0, 0, 0, 0], // in piedi, spada bassa
  saluto: [0, .90, 0, .22, 1.40, 84, .07, 0, -.07, 0, 0, 0, 0]
};
export const POSE = P, copia = p => p.slice();
export const tra = (a, b, k) => a.map((v, i) => v + (b[i] - v) * k);
// il gomito o il ginocchio: due ossa lunghe l1 e l2, piega da che parte (1 o -1)
export const piega = (x0, y0, x1, y1, l1, l2, s) => { const dx = x1 - x0, dy = y1 - y0, d = cl(hypot(dx, dy), .01, l1 + l2 - .002), a = (l1 * l1 - l2 * l2 + d * d) / (2 * d), h = sqrt(max(0, l1 * l1 - a * a)), q = hypot(dx, dy) || 1; return [x0 + dx / q * a - dy / q * h * s, y0 + dy / q * a + dx / q * h * s]; };
// dalle misure alle ossa, sul campo: x = dove sta chi tira, d = verso (1 a destra, -1 a sinistra), lu = quanto la spada è più lunga
export function ossa(p, x, d, lu = 0) {
  const X = q => x + q * d, le = p[2] * rad, bx = p[0], by = p[1], sx = bx + sin(le) * TRONCO, sy = by + cos(le) * TRONCO, t = (p[2] * .55 + p[12]) * rad, hx = sx + sin(t) * .25 + .015, hy = sy + cos(t) * .25; let mx = p[3], my = p[4]; const dm = hypot(mx - sx, my - sy), M = 2 * BR - .01; if (dm > M) { mx = sx + (mx - sx) / dm * M; my = sy + (my - sy) / dm * M; }
  const a = p[5] * rad, L = LAMA + lu, G = piega(sx, sy, mx, my, BR, BR, -1), K1 = piega(bx + .04, by, p[6], p[7] + .07, COSCIA, GAMBA, 1), K2 = piega(bx - .04, by, p[8], p[9] + .07, COSCIA, GAMBA, 1), q = p[10], e = [sx - .02 - .13 - .14 * q, sy - .27 + .20 * q], w = [e[0] - .10 * q + .05, e[1] - .27 + .42 * max(0, q) ];
  if (q < 0) { e[0] += (sx + .06 - e[0]) * -q; e[1] += (sy - .30 - e[1]) * -q; w[0] += (sx + .10 - w[0]) * -q; w[1] += (.05 - w[1]) * -q; }
  const pt = (u, v) => [X(u), v]; return { d, z: p[11], anca: pt(bx, by), spalla: pt(sx, sy), testa: pt(hx, hy), mano: pt(mx, my), gomito: pt(...G), punta: pt(mx + cos(a) * L, my + sin(a) * L), gA: pt(...K1), gD: pt(...K2), pA: pt(p[6], p[7]), pD: pt(p[8], p[9]), gomitoD: pt(...e), manoD: pt(...w), lama: p[5], busto: p[2] };
}
const dist = (px, py, a, b) => { const dx = b[0] - a[0], dy = b[1] - a[1], t = cl(((px - a[0]) * dx + (py - a[1]) * dy) / (dx * dx + dy * dy || 1), 0, 1); return hypot(px - a[0] - dx * t, py - a[1] - dy * t); };
// dove arriva la punta: testa, busto, coscia. Si guarda l’ultimo pezzo di lama, che è quello che passa la guardia
export function tocca(o, b) { for (const k of [0, .04, .08, .12, .16]) { const x = o.punta[0] + (o.mano[0] - o.punta[0]) * k, y = o.punta[1] + (o.mano[1] - o.punta[1]) * k; if (hypot(x - b.testa[0], y - b.testa[1]) < .115) return { x, y, dove: 'testa' }; if (dist(x, y, b.anca, b.spalla) < .15) return { x, y, dove: y > b.anca[1] + .30 ? 'petto' : 'fianco' }; if (dist(x, y, b.anca, b.gA) < .085) return { x, y, dove: 'coscia' }; } return null; }
// due lame si incrociano?
export function incrocio(a, b) { const [x1, y1] = a.mano, [x2, y2] = a.punta, [x3, y3] = b.mano, [x4, y4] = b.punta, D = (x2 - x1) * (y4 - y3) - (y2 - y1) * (x4 - x3); if (Math.abs(D) < 1e-9) return null; const t = ((x3 - x1) * (y4 - y3) - (y3 - y1) * (x4 - x3)) / D, u = ((x3 - x1) * (y2 - y1) - (y3 - y1) * (x2 - x1)) / D; return t >= 0 && t <= 1 && u >= 0 && u <= 1 ? { x: x1 + (x2 - x1) * t, y: y1 + (y2 - y1) * t, a: t, b: u } : null; }
export const lontano = (o, b) => { let m = 9; for (let i = 0; i <= 10; i++) { const k = i / 10; m = min(m, dist(o.mano[0] + (o.punta[0] - o.mano[0]) * k, o.mano[1] + (o.punta[1] - o.mano[1]) * k, b.mano, b.punta)); } return m; };
