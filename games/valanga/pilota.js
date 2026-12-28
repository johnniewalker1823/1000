// Chi scende da solo, per le prove. Ognuno restituisce lo sterzo da -1 a 1.
import { rng, clamp } from '../../js/util.js';
import { forma, passoDi } from './monte.js';
const { abs, max, min, sign, sin, PI } = Math;
// guarda avanti, prova alcune traiettorie e prende la migliore. ogni: ogni quanto decide; errore: quanto sbaglia le misure; vista: secondi
function guarda(seme, { ogni = .12, vista = 1.7, errore = 0, buono = 1, male = 1, terra = 1, distratto = 0, mano = 1, cerca = {} }) {
  const r = rng(seme); let t = -1, xt = 0, dis = 0; return M => {
    if (M.t > t + ogni) { t = M.t; if (r() < distratto) dis = M.t + .5 + r() * .5; if (M.t > dis) { const R = M.R, m = M.M, vl = passoDi(M.D) * .7 * mano, V = max(M.v, passoDi(M.D) * .5), max_ = V * vista, C = []; for (let i = -6; i <= 6; i++) C.push(M.x + i * R * 1.05); const c0 = m.centro(M.s); let bm = -1e9, bx = M.x; const O = []; for (let i = M.io; i < M.O.length; i++) { const o = M.O[i]; if (o.s > M.s + max_ + o.p) break; if (!o.via && !o.urt && o.s > M.s - R * .3) O.push(o); } for (const o of M.V) if (!o.via && o.s > M.s && o.s < M.s + max_) O.push(o);
      const err = errore ? O.map(() => (r() - .5) * errore) : null, sal = M.aria; for (const x of C) { let v = -abs(x - M.x) / R * .012; const X = q => { const tt = q / V, d = x - M.x; return M.x + sign(d) * min(abs(d), vl * tt); }; for (let j = 0; j < O.length; j++) { const o = O[j], q = o.s - M.s, xx = X(max(0, q - R * .4)), d = abs(o.x + (o.vv ? o.d * o.vv * q / V : 0) - xx) - o.w * .45, n = o.n * (1 + (err ? err[j] : 0)), f = 1 - .45 * q / max_; if (n <= M.forza) { if (d < R * .75) v += buono * f * (.12 + (min(1, n / M.D)) ** 2) + (cerca[o.k] || 0) * f + (n > M.D ? (cerca.slanci || 0) * f : 0); } else if (d < R * 1.12) v -= male * f * (d < R * .8 ? 3.4 : 1.6); }
        if (terra) for (let i = 1; i <= 6; i++) { const q = max_ * i / 6, s = M.s + q, xx = X(q), e = abs(xx - m.centro(s)) + R * .75 - m.mezza(s); if (e > 0) v -= 1 + e / R; for (const z of m.I) if (s > z.s0 - R && s < z.s1 && abs(xx - m.centro(s) - z.x) < forma(z, clamp((s - z.s0) / (z.s1 - z.s0), .1, 1)) + R) v -= 2; for (const z of m.Z) { if (z.s0 > s) break; if (z.s1 < s) continue; const u = (s - z.s0) / (z.s1 - z.s0); if (abs(xx - m.centro(s) - z.x) > forma(z, u)) continue; v += z.k === 'fresca' ? .1 : z.k === 'acqua' ? abs(xx - m.centro(s) - z.ponte) < z.lp * .9 || m.RA.some(a => a.s1 <= z.s1 && a.s1 > z.s0 - R * 3 && abs(a.x - xx) < a.w * .8) ? .8 : -1.6 : z.k === 'sole' ? -.16 : z.k === 'prato' ? -.35 : z.k === 'roccia' ? -.45 : 0; } }
        if (terra) for (const a of m.RA) if (a.s1 > M.s && a.s0 < M.s + max_ && abs(X(max(0, a.s0 - M.s)) - a.x) < a.w * .8 && abs(X(a.s1 - M.s) - a.x) < a.w * .8) v += .7 + (cerca.salti || 0); if (cerca.strette) { const S = m.tr(M.s + V * vista * .6); if (S.isola && M.s < S.isola.s0 && sign(x - c0 - S.isola.x) === S.stretta && abs(x - c0) > abs(S.isola.x)) v += cerca.strette; } if (cerca.gente) for (const p of M.P) if (p.s > M.s && p.s < M.s + max_ && abs(p.x - X(p.s - M.s)) < R * 2.2) v -= cerca.gente; if (v > bm) { bm = v; bx = x; } } xt = bx; } }
    return clamp((xt - M.x) / M.R * 1.6, -mano, mano); }; }
export const PILOTI = {
  fermo: () => () => 0,
  lato: seme => { const e = seme % 2 ? 1 : -1; return () => e; },
  dondola: () => M => sin(M.t * 2.2),
  caso: seme => { const r = rng(seme); let t = 0, c = 0; return M => { if (M.t > t) { t = M.t + .25 + r() * .6; c = r() * 2 - 1; } return c; }; },
  evita: seme => guarda(seme, { buono: -1.2, male: 1.2, errore: .1, ogni: .16 }),
  tutto: seme => { const r = rng(seme); let o = null; return M => { if (!o || o.via || o.urt || o.s < M.s) { o = null; let b = 1e9; for (let i = M.io; i < M.O.length; i++) { const q = M.O[i], ds = q.s - M.s; if (ds > M.R * 22) break; if (q.via || q.urt || ds < M.R * 1.5) continue; const d = ds + abs(q.x - M.x) * 1.6; if (d < b) { b = d; o = q; } } } return o ? clamp((o.x - M.x) / M.R * 1.6, -1, 1) : 0; }; },
  discreto: seme => guarda(seme, { ogni: .3, vista: 1.15, errore: .3, distratto: .1, mano: .8 }),
  salti: seme => guarda(seme, { ogni: .1, vista: 2.4, errore: .06, cerca: { salti: 5 } }),
  bandiere: seme => guarda(seme, { ogni: .1, vista: 1.9, errore: .06, cerca: { bandiera: 6 } }),
  slanci: seme => guarda(seme, { ogni: .1, vista: 1.75, errore: .06, cerca: { slanci: 3, salti: 1 } }),
  strette: seme => guarda(seme, { ogni: .1, vista: 1.75, errore: .06, cerca: { strette: 6 } }),
  gentile: seme => guarda(seme, { ogni: .1, vista: 1.75, errore: .06, cerca: { gente: 2 } }),
  bravo: seme => guarda(seme, { ogni: .1, vista: 1.75, errore: .06 }),
};
