// Chi pilota da solo: serve alle prove e alla dimostrazione. Vede quello che vede chi gioca e muove gli stessi comandi.
import { dx, giro, L } from './mare.js';
import { PREDE } from './dati.js';
import { rng, clamp } from '../../js/util.js';
const { atan2, hypot, cos, sin, PI, abs, min, max } = Math;
export const PILOTI = {
  fermo: () => () => ({ x: 0, y: 0, scatto: false }),
  caso: seme => { const r = rng(seme); let t = 0, i = { x: 1, y: 0 }; return M => { if (M.t > t) { t = M.t + .3 + r() * .9; const a = r() * PI * 2; i = { x: cos(a), y: sin(a), scatto: r() < .4 }; } return i; }; },
  diritto: () => () => ({ x: 1, y: .05, scatto: true }), // tiene premuto in fondo e non fa altro
  vicino: () => M => { const p = M.p; let b, m = 1e9; for (const e of [...M.F, ...M.P]) { const d = hypot(dx(p.x, e.x), e.y - p.y); if (d < m) { m = d; b = e; } } const a = b ? atan2(b.y - p.y, dx(p.x, b.x)) : 0; return { x: cos(a), y: sin(a), scatto: true }; }, // sempre dietro al più vicino, qualunque cosa sia
  discreto: seme => pilota(seme, { att: .26, err: .22, schiva: .55, anticipo: .1, frena: .45, salta: .2, barche: .35 }),
  bravo: seme => pilota(seme, { att: .11, err: .06, schiva: 1, anticipo: .22, frena: .25, salta: .5, barche: .8 }),
};
export function pilota(seme, o) {
  const r = rng(seme); let t = 0, i = { x: 1, y: 0, scatto: false }, bers = null, fase = null, tf = 0;
  return M => {
    if (M.t < t) return i; t = M.t + o.att * (.7 + r() * .6); const p = M.p, dir = (x, y, sc) => { const a = atan2(y, x) + (r() - .5) * 2 * o.err; return i = { x: cos(a), y: sin(a), scatto: !!sc && (p.fiato > o.frena * .4 || i.scatto && p.fiato > .05) }; };
    if (p.imm < .35) return dir(p.vx, p.vy, false); // in volo: muso dove si cade
    // pericoli che si vedono arrivare
    if (r() < o.schiva) {
      const via = (x, y, s = true) => { const X = dx(x, p.x), Y = p.y - y; return dir(X || 1, Y, s); }, lato = (a, x, y) => { const X = dx(x, p.x), Y = p.y - y, c = cos(a) * Y - sin(a) * X > 0 ? 1 : -1; return dir(-sin(a) * c + cos(a) * .2, cos(a) * c + sin(a) * .2, true); };
      for (const c of M.K) { const d = hypot(dx(c.x, p.x), c.y - p.y); if (c.t >= 0 && d < 210 || c.k === 'mina' && c.t < 0 && d < 95) return via(c.x, c.y); if (c.k === 'carica' && c.t < 0 && hypot(dx(c.x, p.x), c.fine - p.y) < 190) return via(c.x, c.fine); }
      for (const e of [...M.P, ...(M.capo && !M.capo.giu && !M.capo.D.barca && !M.capo.D.braccia ? [M.capo] : [])]) if ((e.st === 'punta' || e.st === 'carica') && hypot(dx(e.x, p.x), e.y - p.y) < 520) { if (e.k === 'murena') return via(e.x, e.y); if (e.st === 'carica' || e.c < .5) return lato(e.a, e.x, e.y); }
      for (const u of [...M.U, ...M.N]) if (u.st === 'mira' && u.mira !== undefined && u.c < .5 && (u.arma || 'arpione') === 'arpione' && hypot(dx(u.x, p.x), u.y - p.y) < 560) return lato(u.mira, u.x, u.y); for (const q of M.T) if (hypot(dx(q.x, p.x), q.y - p.y) < 330) return lato(q.a, q.x, q.y);
      for (const n of M.R) if (abs(dx(n.x, p.x)) < 130 && p.y > n.y - 20 && p.y - n.y < 190) return dir(dx(n.x, p.x) || 1, -.1, true); for (const b of M.N) if (b.st === 'mira' && b.arma === 'rete' && abs(dx(b.x, p.x)) < 110) return dir(dx(b.x, p.x) || 1, .3, true);
      if (M.capo?.braccia && !M.capo.giu) for (const b of M.capo.braccia) if (b.st === 'punta' && b.c < .45 || b.st === 'colpo') { const a = atan2(b.ty, b.tx); return lato(a, b.rx ?? M.capo.x, b.ry ?? M.capo.y); }
      for (const e of M.P) if (PREDE[e.k].male) { const X = dx(p.x, e.x), Y = e.y - p.y, d = hypot(X, Y); if (d < 75 + 45 * p.s && abs(giro(atan2(Y, X) - atan2(p.vy, p.vx))) < .8) { const a = atan2(Y, X), c = giro(p.a - a) > 0 ? 1 : -1; return dir(cos(a + 1.35 * c), sin(a + 1.35 * c), false); } }
    }
    // la grande creatura
    const c = M.capo; if (c && !c.giu && p.vita > 38) {
      if (c.D.barca) { const b = c.barca, l = b.lamiere.find(q => !q.rotta), x = b.x + (l ? l.x * (b.lato < 0 ? -1 : 1) : 0), X = dx(p.x, x); if (fase === 'su' && M.t < tf) return dir(X * 3, -p.y, true); if (abs(X) < 60 && p.y > 190) { fase = 'su'; tf = M.t + 1.6; return dir(X, -p.y, true); } fase = 'giu'; return dir(X, 230 - p.y, false); }
      if (c.D.braccia) { const b = c.braccia.filter(q => q.vita > 0 && q.st === 'teso')[0]; if (b) return dir(dx(p.x, b.ex), b.ey - p.y, true); if (c.nudo) return dir(dx(p.x, c.x), c.y - 20 - p.y, true); }
      else if (c.st === 'stanco') { const l = c.D.lung * .3; return dir(dx(p.x, c.x - cos(c.a) * l), c.y - sin(c.a) * l - p.y, true); }
    }
    // rovesciare una barca: si scende e poi si sale di corsa
    if (p.vita > 45 && p.tg >= 2 && r() < .9) { const b = M.N.find(q => !q.giu && !q.lamiere && abs(dx(p.x, q.x)) < 420); if (fase === 'su' && b && M.t < tf) return dir(dx(p.x, b.x) + b.vx * .3, -p.y, true); if (b && p.fiato > .5 && r() < o.barche * (o.att < .2 ? .5 : .3)) fase = 'giu'; if (fase === 'giu' && b) { const X = dx(p.x, b.x); if (p.y > 200 && abs(X) < 90) { fase = 'su'; tf = M.t + 1.6; return dir(X, -p.y, true); } if (p.fiato > .3) return dir(X, 250 - p.y, false); fase = null; } } else fase = null;
    // la preda che rende di più per la strada che costa
    let b, bm = 0; const av = atan2(p.vy, p.vx), val = (e, cibo) => { const X = dx(p.x, e.x), Y = e.y - p.y, d = hypot(X, Y); if (d > 900) return; let v = cibo / (d + 90 + abs(giro(atan2(Y, X) - av)) * 70); if (e === bers) v *= 1.6; if (v > bm) { bm = v; b = e; } };
    for (const f of M.F) val(f, f.B.n > 4 ? 8 : 4); for (const e of M.P) if (M.puo(e.k, e) && e.st !== 'sopra' && !(e.k === 'razza' && e.st === 'nascosta' && hypot(dx(p.x, e.x), e.y - p.y) > 420)) { if (e.k === 'gabbiano') { if (r() < o.salta) val(e, 11); } else val(e, PREDE[e.k].cibo * (e.k === 'tonno' || e.k === 'calamaro' ? .5 : .9)); } for (const q of M.Q) val(q, 9); for (const u of M.U) val(u, 9);
    bers = b; if (!b) return dir(p.vx || 1, 260 - p.y, false); const X = dx(p.x, b.x) + (b.vx || 0) * o.anticipo, Y = b.y + (b.vy || 0) * o.anticipo - p.y, d = hypot(X, Y); return dir(X, Y, d < 260 && p.fiato > o.frena || b.y < 0);
  };
}
