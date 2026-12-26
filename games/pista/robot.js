// Chi guida da solo: prepara a mente la velocità giusta in ogni punto (dalla stessa fisica) e poi regola il gas guardando la pista con il ritardo di una persona.
import { rng } from '../../js/util.js';
import { motore, resiste } from './fisica.js';
const { sqrt, abs, min, max, floor, sin, sign } = Math, G = 9.81, st = (x, a, b) => x < a ? a : x > b ? b : x;
// velocità limite in ogni punto di ogni filo per un'auto: tenuta in curva, gobbe
export function limiti(p, q) {
  p.pronta(); const k = q.a / q.L; return p.F.map(f => { const V = new Float64Array(f.n); for (let i = 0; i < f.n; i++) { const kg = f.kg[i], v1 = sign(kg) || 1, gB = -G * f.bz[i] * v1, gN = G * f.nz[i], g = abs(kg), mg = q.mag * G, den = g * k - q.mu * f.kn[i] * k; let v2 = den > 1e-4 ? (q.mu * (gN * k + mg) + gB * k) / den : 1e3; if (f.kn[i] < -.02) v2 = min(v2, (gN + mg * .9) / -f.kn[i] * .86); V[i] = min(9, sqrt(max(.04, v2))); } return V; });
}
const frena = (q, v, D) => min(D, -motore(q, v, 0)) + resiste(q, v);
// profilo: limite × ardire, con frenate possibili. chiede = quota della frenata piena che si usa
export function profilo(p, q, ardire = 1, chiede = .9, lim = limiti(p, q)) {
  const F = p.F, V = lim.map(l => l.map(x => x * ardire)); for (let g = 0; g < 2; g++) for (const k0 of [0, 1, 2, 3]) { let k = k0; for (let c = 0; c < 4; c++) { const f = F[k], n = p.perm[k]; let v = V[n][0]; for (let i = f.n - 1; i >= 0; i--) { const D = q.mu * (G * max(0, f.nz[i]) * q.a / q.L + q.mag * G) * .8, b = max(.05, frena(q, v, D) * chiede + G * f.tz[i]); v = min(V[k][i], sqrt(v * v + 2 * b * f.ds)); V[k][i] = v; } k = p.perm.indexOf(k); } }
  // il giro della morte vuole gas pieno dall'imbocco fino in cima
  F.forEach((f, k) => { for (let i = 0; i < f.n; i++) if (f.zona[i] === 4 && f.kn[i] > 1 && f.nz[i] < .2 && f.tz[i] > -.5) V[k][i] = 9; let via = 0; for (let j = 2 * f.n - 1; j >= 0; j--) { const i = j % f.n, u = p.P[f.pz[i]].k; if (V[k][i] === 9 && f.zona[i] === 4) via = 95; else if (via > 0 && (u === 'giro' || u === 'dritto')) { V[k][i] = 9; via--; } else via = 0; } });
  return V;
}
// i caratteri. ardire: quanto si avvicina al limite; chiede: quanto tardi stacca; mano: imprecisione del gas; nervi: quanto pesa avere qualcuno vicino; cresce: impara la pista
export const CARATTERI = {
  stacca: { che: 'stacca tardi', ardire: 1.005, chiede: 1.03, mano: .024, nervi: .2, prudente: .15, occhio: .55 },
  regolare: { che: 'sempre regolare', ardire: .955, chiede: .84, mano: .012, nervi: .1, prudente: .8, occhio: .3 },
  pressione: { che: 'sotto pressione sbaglia', ardire: .985, chiede: .9, mano: .014, nervi: .9, prudente: .5, occhio: .4 },
  impara: { che: 'parte piano e impara', ardire: .93, chiede: .84, mano: .018, nervi: .3, prudente: .6, occhio: .35, cresce: .011 },
  sfacciato: { che: 'non molla mai il fianco', ardire: .99, chiede: .97, mano: .022, nervi: .05, prudente: 0, occhio: .5 } };
export const LIV = { facile: { ardire: .87, rit: .21, mano: 1.5 }, medio: { ardire: .945, rit: .17, mano: 1 }, difficile: { ardire: 1, rit: .13, mano: .7 }, perfetto: { ardire: 1, rit: 0, mano: 0 } };
export class Pilota {
  constructor(p, q, car = 'regolare', liv = 'medio', seme = 1, o = {}) { this.p = p; this.q = q; this.c = { ...(CARATTERI[car] || CARATTERI.regolare), ...o }; this.l = { ...LIV[liv], ...o.l }; this.r = rng(seme * 7919 + 13); this.lim = limiti(p, q); this.V = null; this.mem = []; this.err = 0; this.errV = 0; this.g = 0; this.gr = -9; this.rifai(0); }
  rifai(giro) { const a = this.c.ardire * this.l.ardire + (this.c.cresce || 0) * min(8, max(0, giro)); this.V = profilo(this.p, this.q, a, this.c.chiede, this.lim); this.gr = giro; }
  // chiamato 60 volte al secondo con lo stato vero: lo vede con il suo ritardo
  gas(corsa, a, dt = 1 / 60) {
    if (a.stato !== 'corsia') { this.mem.length = 0; return this.g = 0; } if (this.c.cresce && a.giro !== this.gr) this.rifai(a.giro);
    this.mem.push({ t: corsa.t, k: a.k, s: a.s, v: a.v, fi: a.fi, om: a.om, g: this.g }); while (this.mem.length > 1 && this.mem[1].t <= corsa.t - this.l.rit) this.mem.shift(); const m = this.mem[0];
    let teso = 0, cede = 0; if (corsa.A.length > 1) { const pa = corsa.progresso(a); for (const b of corsa.A) if (b !== a && b.stato !== 'mano') { const d = (corsa.progresso(b) - pa) * this.p.F[a.k].L; if (abs(d) < .5) teso = 1; } cede = this.pericolo(corsa, a); }
    this.teso = teso; const mn = this.c.mano * this.l.mano * (1 + teso * this.c.nervi * 2.2); this.errV += (-this.err * 5 - this.errV * 2.4) * dt + (this.r() - .5) * mn * 26 * Math.sqrt(dt); this.err += this.errV * dt * 6; this.err = st(this.err, -.2, .2);
    // dove penso di essere adesso: chi conosce la pista mette in conto il proprio ritardo
    let vp = m.v, sp = 0; for (let i = 0; i + 1 < this.mem.length; i++) { const f = this.p.F[m.k], h = this.mem[i + 1].t - this.mem[i].t, D = this.q.mu * G * (this.q.a / this.q.L + this.q.mag); sp += vp * h; vp = max(0, vp + (st(motore(this.q, vp, this.mem[i].g), -D, D) - resiste(this.q, vp) - G * f.tz[min(f.n - 1, floor(m.s / f.ds))]) * h); }
    const [k, s] = this.p.avanti(m.k, m.s + sp), [k2, s2] = this.p.avanti(k, s + max(.05, vp * .07)), leggi = (k, s) => { const f = this.p.F[k]; return this.V[k][min(f.n - 1, floor(s / f.ds))]; }, q = this.q, vo = min(leggi(k, s), leggi(k2, s2)) * (1 + this.err), f = this.p.F[k], sal = f.tz[min(f.n - 1, floor(s / f.ds))];
    let g = vo / q.vmax + (resiste(q, vo) + G * sal) / q.spinta + (vo - vp) * 3.2; if (cede) g = min(g, .1); // coda che scappa: si alza il gas, tanto più quanto va via in fretta
    const fuga = abs(m.fi) + max(0, m.om * sign(m.fi)) * .09, sg = this.c.occhio * q.stacco * 1.35; if (fuga > sg && a.v > .45) this.salva = 1; else if (fuga < sg * .7 || a.v < .35) this.salva = 0; if (this.salva) g = min(g, .12); if (vo > 8) g = 1;
    this.g += st(st(g, 0, 1) - this.g, -dt * 14, dt * 9); return this.g;
  }
  // strettoie, scambi e incroci: se qualcuno ci arriva insieme e io sono dietro, posso cedere (dipende dal carattere)
  pericolo(corsa, a) {
    if (this.r() < 0 || !this.c.prudente) return 0; const f = this.p.F[a.k], n = f.n; let z = 0, d = 0; for (let j = 0; j < 70; j += 3) { const [k, s] = this.p.avanti(a.k, a.s + j * .01), h = this.p.F[k]; z = h.zona[min(h.n - 1, floor(s / h.ds))]; if (z && z < 4) { d = j * .01; break; } z = 0; } if (!z || z > 3) return 0;
    const pa = corsa.progresso(a); for (const b of corsa.A) { if (b === a || b.stato === 'mano') continue; const dp = (corsa.progresso(b) % 1 - pa % 1 + 1.5) % 1 - .5, dd = dp * f.L; if (z < 3) { if (dd > -.02 && dd < .17 && a.v >= b.v - .25 && a.v > .9) return this.c.prudente > .4 ? 1 : 0; } else { const h = this.p.F[b.k], t = d / max(.3, a.v); for (const c of this.p.croci) { const db = Math.hypot(b.P[0] - c.x, b.P[1] - c.y), da = Math.hypot(a.P[0] - c.x, a.P[1] - c.y); if (da > .8 || db > 1 || abs(a.T[0] * b.T[0] + a.T[1] * b.T[1]) > .5) continue; const verso = (c.x - b.P[0]) * b.T[0] + (c.y - b.P[1]) * b.T[1], miov = (c.x - a.P[0]) * a.T[0] + (c.y - a.P[1]) * a.T[1]; if (verso < -.2 || miov < .1) continue; const ta = miov / max(.3, a.v), tb = verso / max(.3, b.v); if (abs(ta - tb) < .17 && ta >= tb) return 1; } } } void n; return 0;
  }
}
// ---------- prove: un'auto sola con un certo gas
export function giraFisso(Corsa, p, q, corsia, gas, giri = 3) { const c = new Corsa(p, [{ q, corsia }], { via: true, r: rng(5) }); const a = c.A[0]; while (c.t < 90 && a.giro < giri + 1 && !a.usc) c.passo([gas]); return a.usc || a.giro < giri + 1 ? null : a.tempi.slice(1).reduce((x, y) => x + y, 0) / (a.tempi.length - 1); }
export function giraPilota(Corsa, p, q, corsia, car, liv, giri = 4, seme = 1, o) { const c = new Corsa(p, [{ q, corsia }], { via: true, r: rng(seme) }), a = c.A[0], d = new Pilota(p, q, car, liv, seme, o); let g = 0, n = 0, fm = 0; while (c.t < 120 && a.giro < giri + 1) { if (!(n++ % 10)) g = d.gas(c, a); c.passo([g]); fm = max(fm, abs(a.fi)); } const T = a.tempi.slice(1); return { t: T.reduce((x, y) => x + y, 0) / (T.length || 1), best: a.migliore, usc: a.usc, fi: fm, tot: c.t, giro: a.giro }; }
