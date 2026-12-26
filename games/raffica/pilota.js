// Chi pilota da solo: serve alle prove e alla dimostrazione. Vede quello che vede chi gioca e muove gli stessi tre comandi.
import { dx, giro, CIMA, NEMICI } from './volo.js';
import { rng, clamp } from '../../js/util.js';
const { atan2, hypot, cos, sin, PI, abs, min, max } = Math;
export const PILOTI = {
  fermo: () => () => ({ mira: null, gas: false, fuoco: false }),
  tutto: () => () => ({ mira: 0, gas: true, fuoco: true }), // tiene premuto tutto e va dritto
  gira: () => M => ({ mira: M.p.a + 1, gas: true, fuoco: true }), // tiene premuto tutto e gira in tondo
  punta: () => M => { const e = vicino(M); return { mira: e ? atan2(e.y - M.p.y, dx(M.p.x, e.x)) : 0, gas: true, fuoco: true }; }, // tutto premuto, muso sempre sul più vicino
  caso: seme => { const r = rng(seme); let t = 0, i = {}; return M => { if (M.t > t) { t = M.t + .2 + r() * .6; i = { mira: r() * PI * 2 - PI, gas: r() < .6, fuoco: r() < .5 }; } return i; }; },
  medio: seme => pilota(seme, { att: .24, err: .13, anticipo: .55, schiva: .0, paura: .34, largo: .22 }),
  bravo: seme => pilota(seme, { att: .1, err: .03, anticipo: 1, schiva: 1, paura: .5, largo: .14 }),
};
function vicino(M) { let b, m = 1e9; for (const e of M.E) { if (e.k === 'sommergibile' && e.su < .5) continue; const d = hypot(dx(M.p.x, e.x), e.y - M.p.y); if (d < m) { m = d; b = e; } } return b; }
function pilota(seme, o) {
  const r = rng(seme); let t = 0, i = { mira: 0, gas: true, fuoco: false }, ripara = false, bers = 0, orbita = 1, scoppio = 0;
  return M => {
    if (M.t < t) return i; t = M.t + o.att * (.7 + r() * .6); const p = M.p, A = M.arma, q = p.vita / p.max; let mira, gas = true, fuoco = false;
    if (q < o.paura) ripara = true; else if (q > .85) ripara = false;
    // bersaglio: vicino, davanti al muso, e le navi solo se si è in salute
    let e, bm = 1e9; for (const x of M.E) { if (x.k === 'sommergibile' && x.su < .7) continue; const X = dx(p.x, x.x), Y = x.y - p.y, d = hypot(X, Y); let v = d + abs(giro(atan2(Y, X) - p.a)) * 110; if (NEMICI[x.k].nave) v += 160; if (x.k === 'dirigibile') v += 80; if (x.id === bers) v -= 130; if (v < bm) { bm = v; e = x; } } bers = e?.id;
    const v = hypot(p.vx, p.vy), av = atan2(p.vy, p.vx);
    if (e) {
      const ax = dx(p.x, e.x), ay = e.y - p.y + (e.k === 'corazzata' ? -30 : e.k === 'dirigibile' ? 0 : NEMICI[e.k].nave ? -8 : 0), d = hypot(ax, ay), vt = A.insegue ? 480 : A.vel, tt = min(1, d / vt) * o.anticipo, X = ax + (e.vx - p.vx * .45) * tt, Y = ay + ((NEMICI[e.k].nave ? 0 : e.vy) - p.vy * .45) * tt; mira = atan2(Y, X); let g = abs(giro(mira - p.a)); if (A.dietro && g > PI - .7) { g = PI - g; mira = giro(mira + PI); }
      const lungo = NEMICI[e.k].lung || 0, gitt = A.vel * A.vita * (A.insegue ? 0 : .95) + (A.insegue ? 620 : 0) + lungo * .3, tol = o.largo + A.apre * .5 + (lungo ? lungo * .35 / max(120, d) : 14 / max(60, d)); fuoco = d < gitt && g < tol; gas = d > (lungo ? 330 : 170) || p.y > -150;
      if (M.corpo.urto && !lungo) gas = true; else if (d < (lungo ? 200 + lungo * .3 : 95)) { mira = giro(atan2(-ay, -ax) + orbita * .9); gas = true; if (r() < .1) orbita = -orbita; }
      if (M.corpo.bombe && lungo && NEMICI[e.k].nave && abs(ax) < 260) { if (p.y > -330) { mira = atan2(-300 - p.y, ax * 3); } else mira = ax > 0 ? 0 : PI; const tc = (-p.vy + Math.sqrt(p.vy * p.vy + 2 * 520 * max(1, -p.y))) / 520; if (abs(ax + e.vx * tc - p.vx * .8 * tc) < lungo * .45) gas = false; }
    } else { mira = av; gas = p.y > -400; if (M.motore.nuota ? 0 : p.y > -300) mira = cos(p.a) > 0 ? -.5 : PI + .5; }
    if (ripara) { // via dai nemici, senza sparare: curve larghe in quota
      let fx = 0, fy = 0; for (const x of M.E) { const X = dx(x.x, p.x), Y = p.y - x.y, d = max(60, hypot(X, Y)); if (d < 700) { fx += X / d / d; fy += Y / d / d; } } fuoco = fuoco && !!M.motore.plana; mira = fx || fy ? atan2(fy, fx) : av; if (p.y > -260) mira = atan2(-1, cos(mira) * 1.4); if (p.y < CIMA + 200) mira = atan2(.4, cos(mira)); gas = true; if (M.motore.plana && p.y < -600) gas = false; if (!o.schiva && r() < .12) fuoco = true;
    }
    if (o.schiva) { let px = 0, py = 0; for (const c of M.colpi) { const X = dx(c.x, p.x), Y = p.y - c.y, rx = c.vx - p.vx, ry = c.vy - p.vy, vv = rx * rx + ry * ry, k = (X * rx + Y * ry) / vv; if (k < 0 || k > .5) continue; const qx = X - rx * k, qy = Y - ry * k, d = hypot(qx, qy), R = c.granata ? 78 : 27; if (d < R) { const n = d || 1, w = (R - d) / R / (k + .15); px += qx / n * w; py += qy / n * w; } } for (const c of M.E) { if (M.corpo.urto && !NEMICI[c.k].lung || c.k === 'sommergibile' && c.su < .3) continue; const X = dx(c.x, p.x), Y = p.y - c.y, rx = c.vx - p.vx, ry = c.vy - p.vy, vv = rx * rx + ry * ry, k = (X * rx + Y * ry) / vv; if (k < 0 || k > .42) continue; const qx = X - rx * k, qy = Y - ry * k, R = NEMICI[c.k].lung ? NEMICI[c.k].lung * .4 : 52, d = hypot(qx, qy); if (d < R) { const n = d || 1, w = 1.4 * (R - d) / R / (k + .15) + .5; px += qx / n * w; py += qy / n * w; } } const f = hypot(px, py); if (f > .9 && !(fuoco && f < 2 && q > .6)) { mira = atan2(py + sin(av) * .6, px + cos(av) * .6); gas = true; fuoco = fuoco && f < 2; } }
    if (M.corpo.bombe && gas && r() < .03) gas = false; if (M.motore.strappo && gas) { scoppio = 1 - scoppio; if (p.strappo <= 0 && M.gasPrima) gas = false; }
    // il mare: si tira su in tempo
    if (!M.motore.nuota || q < .3) { const fondo = p.y + p.vy * (.55 / M.m.gira); if (fondo > -45) { mira = cos(p.a) > 0 ? -1.1 : -PI + 1.1; gas = true; } }
    if (p.y > 0) { mira = -PI / 2 + cos(p.a) * .4; gas = true; } if (p.y < CIMA - 20) { mira = cos(p.a) > 0 ? .5 : PI - .5; }
    i = { mira: mira + (r() - .5) * 2 * o.err, gas, fuoco }; return i;
  };
}
