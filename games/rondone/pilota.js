// Chi pilota da solo, per le prove e la dimostrazione: vede quello che vede chi gioca e muove gli stessi comandi.
import { Volo, RN, TERRA, NEM } from './volo.js';
import { rng, clamp } from '../../js/util.js';
const { hypot, abs, sin, cos, PI, min, max, sign } = Math;
export const PILOTI = {
  fermo: () => () => ({ dx: 0, dy: 0, gas: 0, fuoco: false, missili: false }),
  fuoco: () => () => ({ dx: 0, dy: 0, gas: 0, fuoco: true, missili: true }), // tiene premuto tutto e non guida
  spinta: () => () => ({ dx: 0, dy: 0, gas: 1, fuoco: 'auto', missili: true }),
  medio: s => pilota(s, { att: .3, err: 9, vista: .62, mano: 130, gasF: .45, gasD: 0, schiva: .3, quanti: 2 }),
  bravo: s => pilota(s, { att: .11, err: 2.5, vista: 1.15, mano: 300, gasF: 1, gasD: .45, schiva: 1, quanti: 3 }),
};
function pilota(seme, o) {
  const r = rng(seme); let t = -1, bx = 0, by = 0, gas = 0, mis = false, att = 0;
  return (V, dt = 1 / 60) => {
    if (V.t >= t) {
      t = V.t + o.att * (.7 + r() * .6); const d = V.dentro, i = clamp(Math.floor(V.s / 4), 0, V.R.hw.length - 1), W = V.R.hw[i] - RN, H1 = d ? V.R.hh[i] - RN : 40, H0 = d ? -H1 : TERRA + RN; let mx = 0, my = d ? 0 : 6; gas = d ? o.gasD : o.gasF;
      // bersaglio
      let e, bm = 1e9; for (const x of V.E) { if (x.d < 60 || x.d > 700 || x.k === 'sasso' || !V.bersaglio(x)) continue; const q = hypot(x.x - V.x, x.y - V.y) + x.d * .05 - (x.k === 'canno' || x.k === 'nodo' ? 8 : 0); if (q < bm) { bm = q; e = x; } } if (e) { mx = clamp(e.x, -W, W); my = clamp(e.y, H0, H1); if (d || V.tr.tipo === 'nucleo') gas = V.tr.tipo === 'nucleo' ? 0 : gas; }
      // curve: ci si mette dalla parte interna
      const c = V.curvaVicina(); if (c && c.tra < o.vista) { const f = .72 * W, g = .72 * H1; if (c.k === '>') { mx = f; my *= .4; } if (c.k === '<') { mx = -f; my *= .4; } if (c.k === '^') { my = g; mx *= .4; } if (c.k === 'v') { my = -g; mx *= .4; } }
      // ostacoli: si prova una griglia di punti e si prende il più libero vicino a dove si vuole andare
      const T = V.v * o.vista * 1.15, osta = V.ost.filter(q => q.s - V.s > -6 && q.s - V.s < T), st = V.E.filter(q => (q.fermo || q.k === 'missile') && q.k !== 'nucleo' && q.k !== 'nodo' && q.d > -8 && q.d < T * .8), col = V.colpi.filter(q => q.d < q.v * .55 && q.d > 0);
      const costo = (x, y) => { let k = hypot(x - mx, y - my) * .05 + hypot(x - V.x, y - V.y) * .02;
        for (const q of osta) { const tt = (q.s - V.s) / V.v, u = 1.4 - tt * .5; if (q.k === 'colonna' || q.k === 'turbine') k += max(0, q.r + 11 - abs(x - q.x)) * .5 * u; else if (q.k === 'fiamma') { const g = q.g; q.g = 1; for (const p of Volo.arco(q, V.t, 10)) k += max(0, 13 - hypot(p[0] - x, p[1] - y)) * .4 * u; q.g = g; } else if (q.v === 'r') { const g = Volo.pala(q, V.t + tt); k += max(0, 10.5 - abs(-x * sin(g) + y * cos(g))) * .6 * u; } else for (const [a, b, c2, e2] of Volo.porta(q, V.t + tt)) { const dx = min(x - a, c2 - x), dy = min(y - b, e2 - y), m = min(dx, dy); if (m > -6) k += (m + 6) * .5 * u; } }
        for (const q of st) { if (q.k === 'liana') { const f = min(1, q.cresce + .5), n = 6; for (let j = 0; j <= n; j++) k += max(0, 9 - hypot(q.x0 + (q.x1 - q.x0) * f * j / n - x, q.y0 + (q.y1 - q.y0) * f * j / n - y)) * .3; } else k += max(0, q.r + 9 - hypot(q.x - x, q.y - y)) * .4; }
        for (const q of col) k += max(0, 9 - hypot(q.bx - x, q.by - y)) * .5 * o.schiva; return k; };
      let bc = 1e9, gx = mx, gy = my; for (let a = 0; a < 9; a++) for (let b = 0; b < 7; b++) { const x = -W + 2 * W * a / 8, y = H0 + (H1 - H0) * b / 6, k = costo(x, y); if (k < bc) { bc = k; gx = x; gy = y; } } const k0 = costo(mx, my); if (k0 <= bc) { gx = mx; gy = my; }
      bx = gx + (r() - .5) * o.err * 2; by = gy + (r() - .5) * o.err * 1.6; const n = V.mire.filter(m => m.t > .12).length; if (n) att += o.att; else att = 0; mis = V.ric <= 0 && (n >= o.quanti || n && (att > .9 || V.tr.tipo === 'nucleo')); if (mis) att = 0;
    }
    const q = o.mano * dt, m = mis; mis = false; return { dx: clamp(bx - V.tx, -q, q), dy: clamp(by - V.ty, -q, q), gas, fuoco: 'auto', missili: m };
  };
}
