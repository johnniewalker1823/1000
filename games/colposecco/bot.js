// Chi gioca da solo nelle prove. corre: dritto sul più vicino colpendo. fuoco: tiene premuto e avanza. prudente: prima di muoversi prova a mente alcune mosse e sceglie la più sicura.
import { ARMI, giro } from './regole.js';
const { atan2, hypot, cos, sin, abs, min, max, floor, PI } = Math;
const su = e => e.st !== 'fuori' && e.st !== 'ko';
const verso = (w, x, y, v = 1) => { const p = w.tappa(w.x, w.y, x, y) || [x, y], dx = p[0] - w.x, dy = p[1] - w.y, l = hypot(dx, dy) || 1, k = l < .15 ? 0 : v; return { mx: dx / l * k, my: dy / l * k }; };
const meta = w => { const T = w.L.T; if (T && !w.preso && (T.k !== 'capo' || !w.vivi)) return [T.x, T.y]; return w.L.u; };
export function vicini(w) { const D = w.campo(w.vicina(w.cel(w.x, w.y))); return w.E.filter(e => e.st !== 'fuori').map(e => ({ e, d: D[w.vicina(w.cel(e.x, e.y))] })).sort((a, b) => a.d - b.d); }
// il riflesso comune: ammanetta chi è a terra, colpisce chi è a tiro
function riflesso(w, I, { spara = 1, preciso = .16 } = {}) {
  if (w.fin || w.pa > 0) return I; const A = ARMI[w.arma.k]; let b = null, bd = 99; for (const e of w.E) { if (!su(e)) continue; const d = hypot(e.x - w.x, e.y - w.y); if (d < bd && w.libera(w.x, w.y, e.x, e.y)) { bd = d; b = e; } }
  if (b && A.mano && bd < A.por + (b.st === 'vede' ? .12 : -.05)) { I.aa = I.colpo = atan2(b.y - w.y, b.x - w.x); return I; } if (b && !A.mano && spara && bd < (A.lon || 11) * .8) { I.aa = I.colpo = atan2(b.y - w.y, b.x - w.x); return I; }
  if (w.aTerra(1.05) && (!b || bd > 2.2)) I.colpo = w.a; return I;
}
export class Corre { // riflessi umani: 0,15 s fra vedere il momento giusto e colpire
  constructor() { this.r = 0; } muovi(w) { const v = vicini(w)[0]; if (!v) return verso(w, ...meta(w)); const I = verso(w, v.e.x, v.e.y), q = riflesso(w, { ...I }); if (q.colpo !== undefined) { this.r += 1 / 60; if (this.r > .15) return q; } else this.r = 0; return I; } }
export class Fuoco { muovi(w) { const v = vicini(w)[0], I = v ? verso(w, v.e.x, v.e.y) : verso(w, ...meta(w)); I.aa = I.colpo = atan2(I.my, I.mx); return I; } }
export class Prudente {
  constructor({ ogni = .3, sguardo = 2.4, prove = 2, stile = '' } = {}) { this.o = { ogni, sguardo, prove, stile }; this.t = 0; this.p = null; }
  esegui(w, p, t) { // una mossa a mente, un passo alla volta
    const e = p.e >= 0 ? w.E[p.e] : null, S = this.o.stile;
    if (p.k === 'esce') return riflesso(w, verso(w, ...meta(w)));
    if (p.k === 'attende') { const I = { mx: 0, my: 0 }; let b = null, bd = 99; for (const q of w.E) if (su(q)) { const d = hypot(q.x - w.x, q.y - w.y); if (d < bd) { bd = d; b = q; } } if (b) I.aa = atan2(b.y - w.y, b.x - w.x); return riflesso(w, I, { spara: S !== 'zitto' || w.arma.k === 'muta' }); }
    if (p.k === 'va') return riflesso(w, verso(w, p.x, p.y, p.v || 1), { spara: S !== 'zitto' || w.arma.k === 'muta' });
    if (p.k === 'lancia') { if (t < .02 || !p.fatto) { p.fatto = 1; const a = atan2(e.y + e.vy * .25 - w.y, e.x + e.vx * .25 - w.x); return { aa: a, lancia: a }; } return riflesso(w, verso(w, e.x, e.y), {}); }
    if (p.k === 'prende') { const s = w.sotto(); if (s && hypot(s.x - p.x, s.y - p.y) < .1) return { prendi: 1 }; return riflesso(w, verso(w, p.x, p.y, .6), { spara: 0 }); }
    if (!e || e.st === 'fuori') return riflesso(w, { mx: 0, my: 0 }); const d = hypot(e.x - w.x, e.y - w.y); let v = p.k === 'piano' && d > 1.5 ? .62 : 1, x = e.x, y = e.y; if (e.scudo && e.st !== 'ko' && !(e.stor > 0)) { x -= cos(e.a) * .9; y -= sin(e.a) * .9; } return riflesso(w, verso(w, x, y, v), { spara: S !== 'zitto' || w.arma.k === 'muta' });
  }
  mosse(w) {
    const V = vicini(w), M = []; if (!V.length) return [{ k: 'esce' }]; M.push({ k: 'attende' }); for (const { e } of V.slice(0, 4)) { M.push({ k: 'corre', e: e.id }, { k: 'piano', e: e.id }); if (w.arma.k !== 'pugni' && su(e) && w.libera(w.x, w.y, e.x, e.y) && hypot(e.x - w.x, e.y - w.y) < 6.5) M.push({ k: 'lancia', e: e.id }); }
    const D = w.campo(w.vicina(w.cel(w.x, w.y)), { tetto: 7 }), C = []; for (let c = 0; c < D.length; c++) if (D[c] >= 1 && D[c] <= 6) { const x = c % w.w + .5, y = floor(c / w.w) + .5; let vis = 0; for (const { e } of V) if (su(e) && hypot(e.x - x, e.y - y) < 14 && w.libera(e.x, e.y, x, y)) vis++; C.push([vis * 5 + D[c] * .35 + w.rnd2() * 2.5, x, y]); } C.sort((a, b) => a[0] - b[0]); for (const c of C.slice(0, 5)) M.push({ k: 'va', x: c[1], y: c[2] }); if (C.length > 6) for (let i = 0; i < 2; i++) { const c = C[floor(w.rnd2() * C.length)]; M.push({ k: 'va', x: c[1], y: c[2], v: .62 }); }
    const S = this.o.stile, val = k => k === 'pugni' ? 0 : ARMI[k].mano ? 2 : S === 'zitto' && k !== 'muta' ? 0 : 3; const buo = w.arma.k === 'pugni' || (ARMI[w.arma.k].c && !w.arma.c) ? 0 : val(w.arma.k); for (const a of w.A.filter(a => val(a.k) > buo && !(ARMI[a.k].c && !a.c)).map(a => [hypot(a.x - w.x, a.y - w.y), a]).sort((a, b) => a[0] - b[0]).slice(0, 2)) M.push({ k: 'prende', x: a[1].x, y: a[1].y }); if (this.p && this.p.k !== 'lancia') M.push(this.p); return M;
  }
  valuta(w0, p) { let tot = 0; const v0 = w0.vivi, ko0 = w0.E.filter(e => e.st === 'ko').length, N = this.o.prove; for (let k = 0; k < N; k++) { const w = w0.copia((w0.sm ^ (0x9E37 * (k + 1))) >>> 0), q = { ...p }; const n = Math.round(this.o.sguardo * 30); let i = 0; for (; i < n && !w.morto && !w.finito; i++) { w.passo(1 / 30, this.esegui(w, q, i / 30)); w.ev.length = 0; } let s = 0; if (w.morto) s -= 900 - (w.morto.t - w0.t) * 90; if (w.finito) s += 500; s += (v0 - w.vivi) * 130 + (w.E.filter(e => e.st === 'ko').length - ko0) * 45; if (w.preso && !w0.preso) s += 100; if (!w.vivi) { const m = meta(w), D = w.campo(w.vicina(w.cel(...m))); s -= D[w.vicina(w.cel(w.x, w.y))] * 4; } else { const V = vicini(w); s -= (V[0]?.d || 0) * this.fretta; } if (ARMI[w.arma.k].c && w.arma.c) s += this.o.stile === 'zitto' && w.arma.k !== 'muta' ? 0 : 14; else if (w.arma.k !== 'pugni' && !ARMI[w.arma.k].c) s += 12; for (const e of w.E) if (e.st === 'vede') s -= 9; tot += s; } return tot / N; }
  muovi(w, dt = 1 / 60) { this.t -= dt; w.rnd2 ||= (() => { let a = 12345; return () => (a = (a * 1103515245 + 12345) % 2147483648) / 2147483648; })(); this.mt = (this.mt || 0) + dt; if (w.vivi !== this.nv) { this.nv = w.vivi; this.mt = 0; } this.fretta = 2.2 + min(9, this.mt * .25); if (this.t <= 0 || !this.p) { this.t = this.o.ogni; let b = null, bs = -1e9; for (const m of this.mosse(w)) { const s = this.valuta(w, m) + (this.p && m.k === this.p.k && m.e === this.p.e && m.x === this.p.x ? 6 : 0); if (s > bs) { bs = s; b = m; } } this.p = { ...b }; this.eta = 0; } this.eta += dt; return this.esegui(w, this.p, this.eta); }
}
export function partita(w, bot, limite = 180, attesa = 0) { while (w.t < attesa) { w.passo(1 / 60, {}); w.ev.length = 0; } while (!w.morto && !w.finito && w.t < limite) { w.passo(1 / 60, bot.muovi(w, 1 / 60)); w.ev.length = 0; } return w.finito ? 1 : 0; }
