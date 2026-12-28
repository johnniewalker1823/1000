// Giocatori simulati. Danno l'intenzione { d, ala, tieni }; chi tocca «due lati» può volere solo sinistra o destra: lo garantisce LATI (vedi prova.mjs)
import { rng } from '../../js/util.js';
import { dx, giro, GRAV, PIEDI } from './volo.js';
import { CAV, FONDO } from './dati.js';
const { abs, sign, hypot, min, max } = Math;
// rit = ogni quanto riguarda la scena, err = errore di quota, cauto = quanto teme chi sta sopra, raccoglie = se cura i caduti
// chi ha dita ha anche occhi: gli altri si vedono com'erano 0,1 s prima, e si immagina che abbiano tirato dritto
const OCCHI = 6; const vista = () => { const H = new Map(); let n = 0; return K => { n++; const o = K.map(e => { let h = H.get(e); if (!h) H.set(e, h = []); h.push({ x: e.x, y: e.y, vx: e.vx, vy: e.vy, n }); if (h.length > OCCHI + 1) h.shift(); const a = h[0], t = (h.length - 1) / 60; return { gr: e.gr, st: e.st, st2: e.st2, carica: e.carica, x: giro(a.x + a.vx * t), y: a.y + a.vy * t, vx: a.vx, vy: a.vy }; }); if (H.size > 40) H.clear(); return o; }; };
export function pilota(o, seme = 1, chi = 0) {
  const r = rng(seme), m = { t: 0, tx: 0, ty: 200, d: 1, ferma: 0 }, occhi = vista();
  return (M, dt = 1 / 60, ant = 0) => {
    const p = M.P[chi]; if (!p || p.st !== 'vola') return { d: 0, ala: false, tieni: false }; if (p.preso) { m.t2 = (m.t2 || 0) - dt; if (m.t2 <= 0) { m.t2 = o.batte; return { d: 1, ala: true, tieni: true }; } return { d: 1, tieni: true }; }
    const visti = ant ? occhi(M.K) : M.K;
    m.t -= dt; if (m.t <= 0) {
      m.t = o.rit * (.75 + r() * .5); let voto = -1e9, tx = p.x, ty = 200; const q = () => (r() - .5) * 2 * o.err;
      const K = visti.filter(e => e.st === 'vola').concat(M.modo === 'contro' ? M.P.filter(e => e !== p && e.st === 'vola') : []);
      for (const e of K) { const D = abs(dx(p.x, e.x)), su = e.y - p.y, v = -D - (su < 10 ? (10 - su) * 1.2 : 0) - (e.gr === 'novizio' ? 0 : 60); if (v > voto) { voto = v; tx = giro(e.x + e.vx * .25); ty = e.y - (D < 60 && su > 16 ? 8 : o.sopra + (ant ? 24 : 0)) + q(); if (su < (ant ? 18 : 4) && D < 110) { tx = giro(p.x - sign(dx(p.x, e.x) || 1) * 160); ty = e.y - (ant ? 100 : 80); } } }
      if (o.raccoglie) for (const c of M.C) { if (c.chi === chi) continue; const D = hypot(dx(p.x, c.x), c.y - p.y), v = -D * .75 + 40 + (c.t < 4 ? 160 : 0); if (v > voto) { voto = v; tx = c.x; ty = c.y - 8 + q() * .4; } }
      for (const e of K) { const X = dx(p.x, e.x), Y = e.y - p.y, D = abs(X); if (D < o.cauto && Y < (ant ? 14 : 4) && Y > -150 && (e.gr !== 'novizio' || Y > -50)) { tx = giro(p.x - sign(X || 1) * 190); ty = max(60, e.y - 60 + q()); break; } if (e.st2 === 'sbuffa' || e.carica > 0) if (D < 330 && abs(Y) < 40 && o.cauto) { ty = e.y - 60; tx = giro(p.x - sign(X || 1) * 40); } }
      const v = M.V; if (v && v.st === 'caccia' && o.cauto) { const X = dx(v.x, p.x), Y = p.y - v.y; if (abs(X) < 230 && abs(Y) < 90) { ty = v.y - (v.y < 160 ? -130 : 110); tx = giro(p.x + sign(X || 1) * 90); } }
      for (const z of M.Z) if (z.c > -.3 && r() < o.vede && abs(dx(z.x, p.x)) < z.w / 2 + (z.w < 100 ? 90 : 40)) { if (z.w < 100) tx = giro(z.x + sign(dx(z.x, p.x) || 1) * 140); /* non si torna dentro la colonna segnata */ else ty = z.y + (p.y < z.y + 20 ? -50 : 95); }
      if (M.D.serpente && ty > 360 && r() < o.vede && !M.sotto({ x: tx })) ty = 350;
      if (!K.length && !M.C.length) { const a = M.R.filter(e => !e.via && !e.brucia).sort((a, b) => abs(dx(p.x, a.x)) + a.y - abs(dx(p.x, b.x)) - b.y)[0]; tx = a.x; ty = a.y - PIEDI - 20; } m.tx = tx; m.ty = ty;
    }
    const [x, y] = M.verso(p, m.tx, m.ty), i = M.guida(p, x, y, 1, ant); i.d0 = i.d; if (i.d) m.d = i.d; else i.d = m.d; if (p.y > FONDO - 60 && !M.sotto(p) && p.vy > -40 && p.car > .15) { i.ala = i.tieni = true; } return i;
  };
}
const BASE = { raccoglie: 1, sopra: 24, batte: .15 };
export const PILOTI = {
  fermo: () => () => ({ d: 0, ala: false, tieni: false }),
  tieni: () => () => ({ d: 1, ala: false, tieni: true }),
  caso: s => { const r = rng(s); let t = 0, d = 1, g = false; return () => { t -= 1 / 60; if (t > 0) return { d, ala: false, tieni: g }; g = r() < .7; t = .08 + r() * .45; if (g) d = r() < .5 ? -1 : 1; return { d, ala: g, tieni: g }; }; },
  martello: s => { const r = rng(s); let t = 0, d = 1; return () => { t -= 1 / 60; if (t <= 0) { t = .13; if (r() < .03) d = -d; return { d, ala: true, tieni: true }; } return { d, ala: false, tieni: t > .06 }; }; }, // batte più in fretta che può
  soffitto: s => { const r = rng(s); return M => { const p = M.P[0]; return { d: r() < .5 ? 1 : -1, ala: p.y > 74 && p.car > .24, tieni: true }; }; }, // resta attaccato al cielo e aspetta
  discreto: (s, c) => pilota({ ...BASE, rit: .3, err: 20, cauto: 95, vede: .5 }, s, c),
  bravo: (s, c) => pilota({ ...BASE, rit: .12, err: 6, cauto: 150, vede: .95, batte: .11 }, s, c),
};
