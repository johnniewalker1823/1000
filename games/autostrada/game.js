import { Player } from '../../js/audio.js';
import { getSong, chartOf } from '../../js/music.js';
import { text, judge, clamp } from '../../js/util.js';

const COL = ['#ff5a3c', '#ffc233', '#5fe0b0', '#6cc4ff'], N = 4;
const LV = { facile: { gap: 1, see: 2.1 }, medio: { gap: .5, see: 1.7 }, difficile: { gap: .25, see: 1.3 } };

export default class {
  constructor(api) {
    this.api = api; this.lv = LV[api.opt.livello]; this.song = getSong(api.opt.brano);
    this.pl = new Player(this.song, { delay: 2.6 }); this.pl.countIn(this.song.bar);
    const spb = this.pl.spb; let lane = 1, prev = null, dir = 1;
    this.notes = chartOf(this.song, this.lv.gap).map(n => {
      if (prev !== null && n.m !== prev) {
        dir = n.m > prev ? 1 : -1; lane += dir * (Math.abs(n.m - prev) > 4 ? 2 : 1);
        if (lane < 0) lane = lane === -1 ? 1 : 0; if (lane > N - 1) lane = lane === N ? N - 2 : N - 1;
      }
      prev = n.m;
      const hold = n.d >= 1.5 && n.gap >= 1.5 ? (Math.min(n.d, n.gap) - .5) * spb : 0;
      return { t: n.b * spb, lane, hold, st: 0 };
    });
    if (api.opt.livello === 'difficile') { // accordi doppi sugli accenti
      const extra = this.notes.filter((n, i) => i % 8 === 0).map(n => ({ ...n, lane: (n.lane + 2) % N }));
      this.notes = [...this.notes, ...extra].sort((a, b) => a.t - b.t);
    }
    this.score = 0; this.combo = 0; this.maxCombo = 0; this.hit = 0; this.perf = 0; this.held = {}; this.flash = [0, 0, 0, 0]; this.total = this.notes.length;
    this.first = 0;
  }
  // z: 0 = linea, 1 = orizzonte
  proj(z, x) {
    const { W, H } = this.api, hy = H * .16, ly = H * .82, k = 1 / (1 + Math.max(-.12, z) * 3.4), k1 = 1 / 4.4;
    const y = hy + (ly - hy) * (k - k1) / (1 - k1), w = Math.min(W * .96, 560) * k;
    return [W / 2 + (x / N - .5) * w, y, k, w / N];
  }
  laneAt(x) { const { W } = this.api, w = Math.min(W * .96, 560); return clamp(Math.floor(((x - W / 2) / w + .5) * N), 0, N - 1); }
  mult() { return Math.min(4, 1 + Math.floor(this.combo / 10)); }
  miss(n) { n.st = 3; if (this.combo > 9) this.api.buzz(40); this.combo = 0; this.pl.level('lead', .12); }
  press(lane, now, id) {
    const t = this.pl.pos(now); this.flash[lane] = 1; let best = null;
    for (const n of this.notes) { if (n.t > t + .15) break; if (n.st === 0 && n.lane === lane && Math.abs(n.t - t) < .14 && (!best || n.t < best.t)) best = n; }
    if (!best) return;
    const j = judge(t - best.t); if (!j) return;
    best.st = best.hold ? 1 : 2; best.pts = 0; if (best.hold) this.held[id] = best;
    this.combo++; this.maxCombo = Math.max(this.combo, this.maxCombo); this.hit++; if (j.pts === 300) this.perf++;
    this.score += j.pts * this.mult(); this.pl.level('lead', 1); this.api.buzz(12);
    const [x, y] = this.proj(0, lane + .5); this.api.fx.burst(x, y, COL[lane], 9); this.api.fx.say(j.name, this.api.W / 2, this.api.H * .6, j.color, 34);
  }
  down(p) { if (p.y > this.api.H * .3) this.press(this.laneAt(p.x), p.t, p.id); }
  release(id, now) {
    const n = this.held[id]; if (!n) return; delete this.held[id];
    n.st = 2; if (this.pl.pos(now) < n.t + n.hold - .16) { n.st = 3; this.pl.level('lead', .12); }
  }
  up(p) { this.release(p.id, p.t); }
  key(k, now, rep) { const i = 'dfjk'.indexOf(k); if (i >= 0 && !rep) { this.press(i, now, 'k' + i); } }
  frame(now) {
    const { g, W, H, fx } = this.api, t = this.pl.pos(now), dt = clamp(now - (this.last ?? now), 0, .1); this.last = now;
    while (this.first < this.notes.length && this.notes[this.first].st > 1 && this.notes[this.first].t + this.notes[this.first].hold < t - .5) this.first++;
    for (const n of this.notes) { if (n.t > t - .14) break; if (n.st === 0) this.miss(n); }
    for (const [id, n] of Object.entries(this.held)) { this.score += dt * 400 * this.mult(); if (t >= n.t + n.hold) { n.st = 2; delete this.held[id]; } }
    g.fillStyle = '#0d2526'; g.fillRect(0, 0, W, H);
    const beat = t / this.pl.spb, pulse = 1 - (((beat % 1) + 1) % 1);
    // sole all'orizzonte che pulsa
    g.fillStyle = '#ff5a3c'; g.beginPath(); g.arc(W / 2, H * .165, W * .16 + pulse * 8, Math.PI, 0); g.fill();
    const quad = (a, b, c, d) => { g.beginPath(); g.moveTo(a[0], a[1]); g.lineTo(b[0], b[1]); g.lineTo(c[0], c[1]); g.lineTo(d[0], d[1]); g.fill(); };
    const near = -.12;
    for (let i = 0; i < N; i++) {
      g.fillStyle = i % 2 ? '#1a4344' : '#163a3b'; quad(this.proj(1, i), this.proj(1, i + 1), this.proj(near, i + 1), this.proj(near, i));
      if (this.flash[i] > 0) { g.globalAlpha = this.flash[i] * .45; g.fillStyle = COL[i]; quad(this.proj(.5, i), this.proj(.5, i + 1), this.proj(near, i + 1), this.proj(near, i)); g.globalAlpha = 1; this.flash[i] -= dt * 5; }
    }
    // linee delle battute
    g.strokeStyle = 'rgba(246,236,214,.25)'; const see = this.lv.see, bar = this.pl.spb * this.song.bar;
    for (let b = Math.max(0, Math.ceil(t / bar)); b * bar < t + see; b++) { const z = (b * bar - t) / see, a = this.proj(z, 0), c = this.proj(z, N); g.lineWidth = 3 * a[2]; g.beginPath(); g.moveTo(a[0], a[1]); g.lineTo(c[0], c[1]); g.stroke(); }
    const L = this.proj(0, 0), R = this.proj(0, N); g.fillStyle = '#f6ecd6'; g.fillRect(L[0], L[1] - 2, R[0] - L[0], 4);
    for (let i = 0; i < N; i++) { const [x, y, , w] = this.proj(0, i + .5); g.strokeStyle = COL[i]; g.lineWidth = 4; g.beginPath(); g.ellipse(x, y, w * .4, w * .2, 0, 0, 7); g.stroke(); }
    for (let i = this.notes.length - 1; i >= this.first; i--) {
      const n = this.notes[i]; if (n.t > t + see || n.st === 2 || n.t + n.hold < t - .25) continue;
      const z = (n.t - t) / see; g.fillStyle = n.st === 3 ? '#47605e' : COL[n.lane];
      if (n.hold) { const z0 = n.st === 1 ? 0 : z, z1 = Math.min(1, (n.t + n.hold - t) / see); if (z1 > z0) { g.globalAlpha = .75; quad(this.proj(z0, n.lane + .36), this.proj(z1, n.lane + .36), this.proj(z1, n.lane + .64), this.proj(z0, n.lane + .64)); g.globalAlpha = 1; } }
      const [x, y, k, w] = this.proj(n.st === 1 ? 0 : z, n.lane + .5);
      g.beginPath(); g.ellipse(x, y, w * .38, w * .19, 0, 0, 7); g.fill();
      g.fillStyle = '#f6ecd6'; g.beginPath(); g.ellipse(x, y - 3 * k, w * .19, w * .085, 0, 0, 7); g.fill();
    }
    text(g, Math.round(this.score).toLocaleString('it-IT'), 18, 30, 34, '#f6ecd6', 'left');
    if (this.mult() > 1) text(g, '×' + this.mult(), 18, 64, 30, '#ffc233', 'left');
    if (this.combo > 4) text(g, this.combo, W / 2, H * .5, 58, 'rgba(246,236,214,.85)');
    if (t < 0) { text(g, this.song.title, W / 2, H * .38, 32, '#f6ecd6'); text(g, this.song.by, W / 2, H * .38 + 30, 16, '#a9c0b6', 'center', 400); text(g, 'Tocca qui sotto', W / 2, H * .92, 24, '#a9c0b6'); }
    fx.draw(g, now);
    if (t > this.pl.length + 1.5) {
      const acc = this.hit / this.total;
      this.api.finish({ score: this.score, title: this.song.title, stars: acc >= .95 ? 3 : acc >= .8 ? 2 : acc >= .55 ? 1 : 0, stats: [['Note prese', `${this.hit} su ${this.total}`], ['Perfette', this.perf], ['Serie migliore', this.maxCombo]] });
    }
  }
  stop() { this.pl.stop(); }
}
