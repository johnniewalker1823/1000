import { Lanes } from '../../js/lanes.js';
import { C, NOTE, text, clamp } from '../../js/base.js';
const NERI = [1, 3, 6, 8, 10], nero = m => NERI.includes(m % 12), GR = [0, 0, 1, 1, 2, 3, 3, 4, 4, 5, 5, 6], wi = m => Math.floor(m / 12) * 7 + GR[m % 12]; // posto fra i tasti bianchi (i neri: quello a sinistra)
export default class extends Lanes {
  constructor(api) {
    super(api); this.startSong(api.opt.brano, { delay: 3 }); this.pl.level('lead', 0); this.chart(this.by(1, .5, .25), 4); this.notes.forEach(n => { n.lane = n.m; n.color = C.mint; }); const ms = this.notes.map(n => n.m); this.lo = Math.min(...ms); this.hi = Math.max(...ms); while (this.hi - this.lo < 11) this.hi++; if (nero(this.lo)) this.lo--; if (nero(this.hi)) this.hi++; this.see = this.by(2.6, 2.1, 1.7);
    this.modo = api.opt.tasti || 'larga'; this.usate = [...new Set(ms)].sort((a, b) => a - b); const tot = wi(this.hi) - wi(this.lo) + 1; this.N = this.modo === 'intera' ? tot : Math.min(tot, clamp(Math.round(this.W / 52), 7, 14)); this.piano(); this.kx = this.giri[0].x;
  }
  // divide il brano in tratti che stanno in N tasti bianchi: la tastiera si sposta solo fra un tratto e l'altro
  piano() {
    const N = this.N, G = this.giri = []; let c = null; const lim = n => [wi(n.m), wi(n.m) + (nero(n.m) ? 1 : 0)];
    for (const n of this.notes) { const [a, b] = lim(n); if (!c || Math.max(c.b, b) - Math.min(c.a, a) >= N) { c = { a, b, t0: n.t, prima: c?.fine }; G.push(c); } c.a = Math.min(c.a, a); c.b = Math.max(c.b, b); c.fine = n.t; }
    const A = wi(this.lo), B = wi(this.hi); let x = null; for (const s of G) { const min = Math.max(A, s.b - N + 1), max = Math.min(s.a, Math.max(A, B - N + 1)); x = x === null ? Math.round((min + max) / 2) : clamp(x, Math.min(min, max), Math.max(min, max)); s.x = x; }
  }
  at(n) { const [x, y, w] = this.keyRect(n.m); return [x + w / 2, y]; }
  note(m, p) {
    if (this.strike(m, p.t, p.id)) return this.play('piano', m, 0, .35, .9);
    // dito appena fuori dal tasto giusto: vale lo stesso
    const t = this.pl.pos(p.t), q = this.notes.find(n => n.st === 0 && Math.abs(n.t - t) <= .14 && (([x, , w]) => p.x > x - this.kw * .38 && p.x < x + w + this.kw * .38)(this.keyRect(n.m))); if (q && this.strike(q.m, p.t, p.id)) return this.play('piano', q.m, 0, .35, .9);
    this.play('piano', m, 0, .35, .9); if (this.notes.some(n => !n.st && Math.abs(n.t - t) < .2)) { const [x, y, w] = this.keyRect(m); this.bad(x + w / 2, y - 20, 'NOTA SBAGLIATA'); }
  }
  tastiera(fill) {
    const g = this.g, W = this.W, H = this.H, h = clamp(H * .32, 120, 250), y = H - h - 12, held = this.heldKeys ||= new Map(), solo = this.modo === 'note', w0 = Math.min(W - 6, 900), x0 = (W - w0) / 2, U = this.usate, kw = this.kw = w0 / (solo ? U.length : this.N); g.fillStyle = C.deep; g.fillRect(0, y, W, h);
    this.keyRect = m => { if (solo) { const i = U.indexOf(m); return [x0 + i * kw, y, kw, h]; } const a = x0 + (wi(m) - this.kx) * kw; return nero(m) ? [a + kw * .64, y, kw * .72, h * .6] : [a, y, kw, h]; };
    for (const bl of [false, true]) for (const m of solo ? U : Array.from({ length: this.hi - this.lo + 1 }, (_, i) => this.lo + i)) {
      if ((nero(m) && !solo) !== bl) continue; const [x, yy, ww, hh] = this.keyRect(m); if (x > W || x + ww < 0) continue; const sc = nero(m); g.fillStyle = [...held.values()].includes(m) ? C.sky : fill(m) || (sc ? '#0d2526' : C.ink); g.beginPath(); g.roundRect(x + 1, yy, ww - 2, hh, [0, 0, 7, 7]); g.fill(); if (sc) { g.strokeStyle = C.mid; g.lineWidth = 1.5; g.stroke(); }
      if (ww > 24) text(g, NOTE[m % 12], x + ww / 2, yy + hh - 18, Math.min(20, ww * .42), sc && !fill(m) ? C.ink : C.bg); this.ui.push({ x, y: yy, w: ww, h: hh, fn: p => { held.set(p.id, m); this.note(m, p); } });
    }
    return y;
  }
  frame(now) {
    this.begin(now); const t = this.step(now), g = this.g, W = this.W, next = this.notes.find(n => !n.st), G = this.giri; let k = 0; while (G[k + 1] && t > G[k + 1].prima + .12) k++; const s = G[k], pr = G[k - 1]; if (this.modo !== 'note') { const du = pr ? Math.min(.45, Math.max(.08, (s.t0 - s.prima - .12) * .7)) : 1, u = pr ? clamp((t - s.prima - .12) / du, 0, 1) : 1; this.kx = pr ? pr.x + (s.x - pr.x) * u * u * (3 - 2 * u) : s.x; }
    const ky = this.tastiera(m => next && this.lv < 2 && next.m === m && next.t - t < 1 ? C.mint : null), px = (ky - 70) / this.see; g.save(); g.beginPath(); g.rect(0, 0, W, ky); g.clip();
    if (this.modo !== 'note') for (let m = this.lo; m <= this.hi; m++) if (m % 12 === 0) { g.fillStyle = C.up; g.fillRect(this.keyRect(m)[0], 0, 2, ky); } for (let b = Math.ceil(t / this.spb / this.song.bar); b * this.song.bar * this.spb < t + this.see; b++) { g.fillStyle = C.up; g.fillRect(0, ky - (b * this.song.bar * this.spb - t) * px, W, 2); }
    // le note di un tratto successivo sono già disegnate dove cadranno, più tenui
    for (const n of this.seen(t, this.see)) { let [x, , w] = this.keyRect(n.m); if (this.modo === 'larga') { const j = G.findLastIndex(q => q.t0 <= n.t + 1e-6), f = G[Math.max(0, j)].x; if (j > k) { x += (this.kx - f) * this.kw; g.globalAlpha = .38; } } const h = Math.max(20, (n.hold || this.spb * .22) * px), y = ky - (n.t - t) * px; g.fillStyle = n.st === 3 ? '#47605e' : nero(n.m) ? C.sky : C.mint; g.beginPath(); g.roundRect(x + 2, y - h, w - 4, h, 5); g.fill(); g.globalAlpha = 1; } g.restore();
    const z = G[k + 1]; if (z && this.modo === 'larga' && z.x !== s.x && z.t0 - t < 1.6) { const d = Math.sign(z.x - s.x), x = d > 0 ? W - 26 : 26, y = ky - 34; g.fillStyle = C.yel; g.beginPath(); g.moveTo(x + d * 16, y); g.lineTo(x - d * 8, y - 17); g.lineTo(x - d * 8, y + 17); g.fill(); }
    g.fillStyle = C.red; g.fillRect(0, ky - 4, W, 4); this.hud(C.ink, this.mult > 1 ? '×' + this.mult : ''); this.combo_(); this.intro(t); this.fx.draw(g, now);
  }
  demo(now) { for (const n of this.due(now)) this.tapKey(n.m, now); }
}
