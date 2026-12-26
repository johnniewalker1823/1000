// Chi gioca da solo: serve alle prove e alla dimostrazione. Guarda avanti con una copia del tavolo, ma preme con l'errore di una mano vera (sig, in secondi).
const { hypot, abs, max, min } = Math, fam = t => (t || '').replace(/\d+$/, '');
export const MANI = { caso: { caso: 1 }, medio: { sig: .036, culla: .45, mira: .55, scossa: 0 }, bravo: { sig: .011, culla: 1, mira: 1, scossa: 1 } };
export class Robot {
  constructor(p, tipo, r = Math.random) { this.p = p; this.o = MANI[tipo]; this.r = r; this.piano = []; this.dopo = 0; this.t = 0; this.memo = new Map(); this.su = [false, false]; }
  gauss() { let s = 0; for (let i = 0; i < 6; i++) s += this.r(); return (s - 3) / .707; }
  premi(l, on) { if (this.su[l] !== on) { this.su[l] = on; this.p.premi(l, on); } }
  passo(dt) {
    const p = this.p, s = p.s, w = p.w; this.t += dt; if (s.fase === 'scelta') { this.att = (this.att || 0) + dt; if (this.att > .5) { this.att = 0; p.scegli(p.libere[this.r() * p.libere.length | 0]); } return; }
    if (w.pronta() && s.fase !== 'conto') { this.piano = []; this.premi(0, false); this.premi(1, false); this.att = (this.att || 0) + dt; if (this.att > .4) { this.att = 0; p.lancia(this.o.caso ? this.r() : .35 + this.r() * .6); } return; }
    if (this.o.caso) { for (const l of [0, 1]) if (this.r() < dt * 3.2) this.premi(l, !this.su[l]); return; }
    this.piano = this.piano.filter(a => { if (a[0] <= this.t) { this.premi(a[1], a[2]); return false; } return true; }); if (this.piano.length || this.t < this.dopo) return;
    const P = w.T.P, B = w.palle.filter(b => !b.prig && b.buca < 0 && b.via < 0 && !w.inCorsia(b) && b.y > 440 && b.y < 660).sort((a, b) => b.y - a.y), b = B[0];
    if (!b) { const c = w.palle.find(b => !b.prig && b.via < 0 && b.buca < 0 && b.x > 280 && b.y > 270 && b.y < 340 && P[2] && b.vy > 0); if (c && this.o.mira) { this.piano.push([this.t + .02 + abs(this.gauss()) * this.o.sig, 1, true], [this.t + .2, 1, false]); return; } this.premi(0, false); this.premi(1, false); this.dopo = this.t + .03; return; }
    const v = hypot(b.vx, b.vy), lato = b.x < 184 ? 0 : 1, q = P[lato], inCulla = this.su[lato] && abs(b.x - q.x) < 34 && b.y > 560 && b.y < 612 && v < 5;
    if (inCulla) return this.tira(lato, b); if (b.vy < -60 && !this.su[0] && !this.su[1]) { this.dopo = this.t + .05; return; } if (this.su[lato] && v < 220 && b.y > 540 && b.y < 625) { this.dopo = this.t + .05; return; }
    if (b.y < 500 && b.vy > 0) { this.dopo = this.t + .02; return; }
    // palla in arrivo: fra tenere la paletta alta, aspettare e colpire, si prova quale finisce meglio
    const prove = []; const cul = this.r() < this.o.culla; for (const l of [0, 1]) { if (cul) prove.push([[0, l, true]]); for (let t = 0; t < .34; t += this.o.sig > .02 ? .03 : .02) prove.push([[t, l, true], [t + .16, l, false]]); } prove.push([]);
    const mira = this.r() < this.o.mira ? p.mira() : []; let ott = -1e9, sc = null; for (const a of prove) { const val = this.guarda(a, mira, 1.5, b.id); if (val > ott) { ott = val; sc = a; } }
    this.esegui(sc); this.dopo = this.t + (sc.length === 1 ? .22 : .07);
    if (this.o.scossa && ott < -50 && w.pendolo < .4 && this.t > (this.us || 0)) { this.us = this.t + 2; p.scossa(b.x < 184 ? 1 : -1, -.5); }
  }
  esegui(a) { const e = this.gauss() * this.o.sig; this.piano = a.map(([t, l, on]) => [this.t + max(0, t + (t > 0 || !on ? e : abs(e) * .5)), l, on]); }
  guarda(a, mira, dur, id) {
    const w = this.p.w.copia(); let i = 0, val = 0, t = 0; const L = [...a].sort((x, y) => x[0] - y[0]); for (let l = 0; l < 2; l++) if (this.su[l] && !a.some(x => x[1] === l && x[0] === 0 && x[2])) w.premi(l, false);
    for (; t < dur; t += .01) { while (i < L.length && L[i][0] <= t) { w.premi(L[i][1], L[i][2]); i++; } w.avanza(.01); for (const e of w.ev) { if (e.k === 'persa') return -100 + t * 10; if (['cade', 'fisso', 'buca', 'via', 'giro'].includes(e.k)) val += mira.some(m => m === e.tag || m === fam(e.tag)) ? 60 : 4; else if (e.k === 'fungo' && mira.includes(e.tag)) val += 22; } w.ev = []; }
    const b = w.palle.find(b => b.id === id); if (b && b.via < 0) { const v = hypot(b.vx, b.vy); if (w.P.some((q, j) => q.on && hypot(w.T.P[j].x - b.x, w.T.P[j].y - b.y) < 50) && v < 60) val += 30; if ((b.x < 40 || b.x > 328) && b.y > 480) val -= 40; val -= b.y / 60; } return val;
  }
  // dalla culla: quanto aspettare fra lasciare e ricolpire. Si cerca il centro della finestra più larga che prende il bersaglio
  tira(l, b) {
    const p = this.p, mira = p.mira(), giu = p.w.giu, ch = l + '|' + (b.x / 1.5 | 0) + '|' + mira.join() + '|' + p.w.T.F.filter(f => f.k === 'cade' && giu[f.i]).map(f => f.i).join() + '|' + p.w.g; let R = this.memo.get(ch);
    if (!R) { const V = []; for (let d = .32; d < .87; d += .012) { const w = p.w; const val = this.guarda([[0, l, false], [d, l, true], [d + .16, l, false]], mira, d + 1.5, b.id); V.push([d, val]); } let best = [0, 0, 0]; for (let i = 0; i < V.length; i++) if (V[i][1] > 40) { let j = i; while (j + 1 < V.length && V[j + 1][1] > 40) j++; if (j - i + 1 > best[0]) best = [j - i + 1, V[i][0], V[j][0]]; i = j; } if (best[0]) R = { d: (best[1] + best[2]) / 2, larga: best[0] * .012 }; else { const s = V.filter(x => x[1] > -40); R = { d: (s.length ? s : V)[this.r() * (s.length || V.length) | 0][0], larga: 0, passa: 1 }; } if (this.memo.size > 400) this.memo.clear(); this.memo.set(ch, R); }
    let d = R.d; if (!R.larga && this.r() < .5) d = .4 + this.r() * .4; if (this.r() > this.o.mira) d = .4 + this.r() * .45; this.esegui([[0, l, false], [d, l, true], [d + .16, l, false]]); this.dopo = this.t + d + .3;
  }
}
