// Chi gioca nelle prove automatiche: vede con il ritardo di una persona e preme gli stessi tasti. File puro.
import { ARRIVO } from './duello.js';
const altra = l => l === 'A' ? 'B' : 'A';
export class Vista { constructor(A, r, rit = .27) { this.A = A; this.r = r; this.rit = rit; this.m = []; } get() { const A = this.A, z = A.f[1]; this.m.push([A.tt, z.st, z.l, z.t, z.v, z.n, z.l1]); if (this.m.length > 1 && this.m.at(-1)[0] < this.m.at(-2)[0]) this.m = [this.m.at(-1)]; while (this.m.length > 1 && this.m[1][0] <= A.tt - this.rit) this.m.shift(); return this.m[0]; } }
const TUTTI = ['puntaA', 'puntaB', 'parataA', 'parataB', 'presa', 'quarta', 'sotto', 'invitoA'];
// chi ragiona: conosce le abitudini scritte nel registro (so = true) oppure usa solo le basi
const ragiona = (V, r, id, so, err = .07) => { let vis = 0, en = 0, cd = .6, pi = null, pat = 0; const k = id.replace('2', ''); const f = (A, dt) => {
  const q = V.get(), a = A.f[0], D = A.misura(), c = { mv: 0, az: null }, L = () => r() < .5 ? 'A' : 'B'; cd -= dt; pat += dt; if (pi) { if ((pi.t -= dt) <= 0) { c.az = pi.az; pi = pi.poi || null; } c.mv = pi?.mv || 0; return c; } const lib = a.st === 'guardia' || a.st === 'invito', mina = (q[1] === 'carica' && q[3] > .06 || q[1] === 'va') && D < 2.6;
  if (a.st === 'parata' && a.ok && !a.gia) { a.gia = 1; pi = { t: .10 + r() * .06, az: 'punta' + L() }; return c; } if (a.st !== 'parata') a.gia = 0;
  if ((mina || q[1] === 'finta' && D < 2.5) && vis !== q[5]) { vis = q[5]; const l = r() < err ? altra(q[2]) : q[2]; if (so && k === 'ippolito') { if (q[1] === 'finta') { c.az = 'quarta'; return c; } } else if (q[1] === 'finta') { pi = { t: .24, az: 'parata' + altra(q[2]) }; return c; } if (so && k === 'gaspare' && 0) return c; c.az = 'parata' + l; pat = 0; return c; }
  if (!lib) { en = 0; return c; } if (q[1] === 'rientro' && D < ARRIVO && q[3] < .2 && vis !== -q[5]) { vis = -q[5]; c.az = 'punta' + L(); return c; } if (['va', 'carica', 'finta'].includes(q[1])) return c;
  const mis = { berto: 2.72, corrado: 2.3, rocco: 2.5, matthias: 2.35, ippolito: 2.5, nino: 2.4 }[so ? k : ''] || 2.45; c.mv = D > mis + .14 ? 1 : D < mis - .06 ? -1 : 0; if (-A.f[0].x > 3.9 && c.mv < 0) c.mv = 0; if (cd > 0) return c;
  if (so) {
    if (k === 'elena') { if (D < ARRIVO - .04 && q[4] > .3) { c.az = 'punta' + L(); cd = 1.6; } else if (D < ARRIVO && r() < dt * .5) { const l = L(); c.az = 'punta' + l; pi = { t: .2 + r() * .06, az: 'punta' + altra(l) }; cd = 2; } return c; }
    if (k === 'corrado') { if (D < ARRIVO - .04) { const l = L(); const dop = id === 'corrado2' && r() < .5; c.az = 'punta' + l; if (dop) { cd = 1; return c; } pi = { t: .16 + r() * .09, az: 'punta' + altra(l) }; cd = .9 + r() * .8; } return c; }
    if (id === 'rocco2') { if (q[1] === 'linea' && q[3] > .1 && D < 2.55) { c.az = 'presa'; pi = { t: .30, az: 'parataB' }; cd = 1; } else if (D > 2.45) c.mv = 1; return c; }
    if (k === 'rocco') { if (q[1] === 'linea' && q[3] > .1 && D < 2.62) { c.az = 'presa'; cd = .6; } else if (q[1] === 'giu' || q[1] === 'guardia' && q[3] < .3) { if (D < ARRIVO) { c.az = 'punta' + L(); cd = .8; } else c.mv = 1; } return c; }
    if (k === 'matthias' && (id !== 'matthias2' || r() < .4)) { if (D < 2.5) { const l = L(); c.az = 'invito' + l; pi = { t: .5 + r() * .35, az: null }; cd = .8; } else c.mv = 1; return c; }
    if (k === 'gaspare') { if (D < ARRIVO - .04) { c.az = 'puntaB'; cd = .9 + r(); } return c; }
    if (k === 'berto') { if (D < 2.75 && r() < .6) { c.mv = 1; pi = { t: .14, az: null, mv: 1 }; cd = .5; } if (pat > 4 && D < ARRIVO) { c.az = 'punta' + L(); cd = 1; pat = 0; } return c; }
  }
  if (D < ARRIVO - .03 && (en || q[4] > .3 || r() < dt * 1.1)) { c.az = 'punta' + L(); cd = .8 + r() * .8; en = 0; } else if (en) c.mv = 1; else if (r() < dt * .7) en = 1; return c; }; f.reset = () => { vis = 0; pi = null; cd = .5; }; return f; };
export const STILI = {
  caso: (V, r) => { let t = 0, mv = 0; return (A, dt) => { if ((t -= dt) < 0) { t = .15 + r() * .35; mv = r() < .45 ? 1 : r() < .5 ? -1 : 0; return { mv, az: TUTTI[Math.floor(r() * 8)] }; } return { mv, az: null }; }; },
  avanti: (V, r) => { let t = 0; return (A, dt) => ({ mv: 1, az: (t -= dt) < 0 ? (t = .12, 'puntaA') : null }); },
  alterna: (V, r) => { let t = 0, k = 0; return (A, dt) => ({ mv: 1, az: (t -= dt) < 0 ? (t = .17, k++ % 2 ? 'puntaA' : 'puntaB') : null }); },
  para: (V, r) => { let t = 0, k = 0; return (A, dt) => ({ mv: 0, az: (t -= dt) < 0 ? (t = .3, k++, k % 3 === 2 ? 'puntaA' : k % 3 ? 'parataA' : 'parataB') : null }); },
  quarta: (V, r) => { let t = 0; return (A, dt) => ({ mv: .5, az: (t -= dt) < 0 ? (t = .9, 'quarta') : null }); },
  sotto: (V, r) => { let t = 0; return (A, dt) => ({ mv: 1, az: (t -= dt) < 0 ? (t = .8, 'sotto') : null }); },
  ingordo: (V, r) => { let t = 0; return (A, dt) => { t -= dt; const D = A.misura(), ok = D < ARRIVO - .02 && t < 0; if (ok) t = .9; return { mv: D > 2.15 ? 1 : 0, az: ok ? 'punta' + (r() < .5 ? 'A' : 'B') : null }; }; },
  basi: (V, r, id) => ragiona(V, r, id, false), ragiona: (V, r, id) => ragiona(V, r, id, true)
};

// a lezione: chi ha capito che cosa si chiede
STILI.scolaro = (V, r, id) => { const k = id.slice(1); let vis = 0, pi = null, cd = .6; const f = (A, dt) => { const q = V.get(), a = A.f[0], D = A.misura(), c = { mv: 0, az: null }, L = () => r() < .5 ? 'A' : 'B'; cd -= dt; if (pi) { if ((pi.t -= dt) <= 0) { c.az = pi.az; pi = null; } return c; } const att = ['va', 'carica', 'finta'].includes(q[1]); c.mv = D > 2.34 ? 1 : D < 2.2 ? -1 : 0;
  if (k === 'parata' || k === 'invito') { if (a.st === 'parata' && a.ok && !a.gia) { a.gia = 1; pi = { t: .1, az: 'punta' + L() }; return c; } if (a.st !== 'parata') a.gia = 0; if (att && vis !== q[5]) { vis = q[5]; c.az = 'parata' + q[2]; return c; } if (k === 'invito' && a.st === 'guardia' && D < 2.5 && cd < 0) { c.az = 'invito' + L(); cd = 1.5; } return c; }
  if (k === 'cavazione') { if (D < 2.28 && cd < 0) { const l = L(); c.az = 'punta' + l; pi = { t: .17 + r() * .08, az: 'punta' + (l === 'A' ? 'B' : 'A') }; cd = 1.4; } return c; }
  if (k === 'presa') { if (q[1] === 'linea' && q[3] > .1 && D < 2.6 && cd < 0) { c.az = 'presa'; cd = .8; } return c; }
  if (k === 'quarta') { if (q[1] === 'va' || q[1] === 'carica') { if (vis !== q[5] && q[1] === 'va' || q[1] === 'carica' && q[3] > .12 && vis !== q[5]) { vis = q[5]; c.az = 'quarta'; } } return c; }
  if (k === 'sotto') { if (q[1] === 'carica' && q[3] > .1 && vis !== q[5]) { vis = q[5]; c.az = q[2] === 'A' ? 'sotto' : 'parataB'; } return c; } return c; }; f.reset = () => { vis = 0; pi = null; cd = .5; }; return f; };
