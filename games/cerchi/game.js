import { Player } from '../../js/audio.js';
import { getSong, chartOf } from '../../js/music.js';
import { text, judge, clamp, rng, TAU, lerp } from '../../js/util.js';

const COL = ['#ff5a3c', '#ffc233', '#5fe0b0', '#6cc4ff', '#ff8fb8'];
const LV = { facile: { gap: 1, pre: 1.15, r: 1.1 }, medio: { gap: .5, pre: .9, r: 1 }, difficile: { gap: .25, pre: .7, r: .88 } };

export default class {
  constructor(api) {
    this.api = api; this.lv = LV[api.opt.livello]; this.song = getSong(api.opt.brano);
    this.pl = new Player(this.song, { delay: 2.6 }); this.pl.countIn(this.song.bar); this.build();
    this.score = 0; this.combo = 0; this.maxCombo = 0; this.got = 0; this.max = 0; this.perf = 0; this.ptr = new Map();
    this.objs.forEach(o => { this.max += o.kind === 'c' ? 300 : 600; });
  }
  // Coordinate 0..1 nel campo, così la rotazione dello schermo non rompe nulla
  build() {
    const r = rng(Math.random() * 1e9), spb = this.pl.spb, ch = chartOf(this.song, this.lv.gap), last = [];
    this.objs = []; let x = .5, y = .5, ang = r() * TAU, count = 0, col = 0; const asp = 1.45;
    const place = dist => {
      let best = null;
      for (let i = 0; i < 24; i++) {
        const a = ang + (r() - .5) * (i < 8 ? 1.6 : TAU), nx = x + Math.cos(a) * dist, ny = y + Math.sin(a) * dist / asp;
        if (nx < 0 || nx > 1 || ny < 0 || ny > 1) continue;
        const d = Math.min(9, ...last.map(l => Math.hypot(l[0] - nx, (l[1] - ny) * asp))) + (i < 8 ? .04 : 0);
        if (!best || d > best.d) best = { d, nx, ny, a };
        if (d > .3) break;
      }
      if (!best) best = { nx: r(), ny: r(), a: ang };
      ang = best.a; x = best.nx; y = best.ny; last.push([x, y]); if (last.length > 4) last.shift();
      return [x, y];
    };
    let end = 0;
    const spin = (from, to) => { if (to - from >= 5) this.objs.push({ kind: 's', t: (from + 1) * spb, end: (from + 1 + Math.min(4, to - from - 2)) * spb, turn: 0, st: 0 }); };
    let prevGap = 1;
    for (const n of ch) {
      if (n.b - end >= 5) spin(end, n.b);
      if (count >= 6 || n.b - end > 2) { count = 0; col = (col + 1) % COL.length; }
      count++;
      const a = place(clamp(prevGap * spb * .75, .24, .55)), o = { kind: 'c', t: n.b * spb, a, n: count, col: COL[col], st: 0 };
      if (n.gap >= 1.5 && n.d >= 1.4) {
        const dur = Math.min(n.gap - .5, 2), b = place(clamp(dur * spb * .55, .3, .5));
        o.kind = 'l'; o.b = b; o.end = o.t + dur * spb; o.on = 0; o.off = 0;
        const mx = (a[0] + b[0]) / 2, my = (a[1] + b[1]) / 2, k = (r() - .5) * .7;
        o.c = [clamp(mx + (b[1] - a[1]) * k * asp, 0, 1), clamp(my - (b[0] - a[0]) * k / asp, 0, 1)]; end = n.b + dur; prevGap = n.gap - dur;
      } else { end = n.b; prevGap = n.gap; }
      this.objs.push(o);
    }
    this.first = 0;
  }
  xy(p) { const { W, H } = this.api, m = this.R * 1.25, fw = Math.min(W, H * 1.1), x0 = (W - fw) / 2; return [x0 + m + p[0] * (fw - 2 * m), 84 + m + p[1] * (H - 84 - 24 - 2 * m)]; }
  get R() { return clamp(Math.min(this.api.W, this.api.H) * .098, 32, 62) * this.lv.r; }
  ball(o, t) { const k = clamp((t - o.t) / (o.end - o.t), 0, 1), q = (a, b, c) => lerp(lerp(a, b, k), lerp(b, c, k), k); return this.xy([q(o.a[0], o.c[0], o.b[0]), q(o.a[1], o.c[1], o.b[1])]); }
  award(pts, max, x, y, col) {
    this.combo++; this.maxCombo = Math.max(this.maxCombo, this.combo); this.got += pts; this.score += pts * (1 + Math.min(this.combo, 100) / 25); this.api.fx.burst(x, y, col, 12); this.api.buzz(12);
  }
  miss(o) { o.st = 3; if (this.combo > 9) this.api.buzz(40); this.combo = 0; this.pl.level('lead', .25); if (o.a) { const [x, y] = this.xy(o.a); this.api.fx.say('MANCATO', x, y, '#a9c0b6', 20); } }
  down(p) {
    this.ptr.set(p.id, p); const t = this.pl.pos(p.t);
    for (const o of this.objs) {
      if (o.t > t + .2) break; if (o.st !== 0 || o.kind === 's') continue;
      const [x, y] = this.xy(o.a); if (Math.hypot(p.x - x, p.y - y) > this.R * 1.4) continue;
      const j = judge(t - o.t); if (!j) continue;
      this.pl.level('lead', 1); if (j.pts === 300) this.perf++;
      this.award(j.pts, 300, x, y, o.col); this.api.fx.say(j.name, x, y - this.R, j.color, 22);
      o.st = o.kind === 'l' ? 1 : 2; return;
    }
  }
  move(p) {
    const old = this.ptr.get(p.id); if (!old) return; this.ptr.set(p.id, p);
    const t = this.pl.pos(p.t), s = this.objs.find(o => o.kind === 's' && t >= o.t && t <= o.end); if (!s) return;
    const [cx, cy] = this.xy([.5, .5]); let d = Math.atan2(p.y - cy, p.x - cx) - Math.atan2(old.y - cy, old.x - cx);
    d = ((d + Math.PI) % TAU + TAU) % TAU - Math.PI; s.turn += Math.abs(d); s.ang = (s.ang || 0) + d; this.score += Math.abs(d) * 20;
  }
  up(p) { this.ptr.delete(p.id); }
  cancel() { this.ptr.clear(); }
  frame(now) {
    const { g, W, H, fx } = this.api, t = this.pl.pos(now), R = this.R, pre = this.lv.pre, dt = clamp(now - (this.last ?? now), 0, .1); this.last = now;
    g.fillStyle = '#0d2526'; g.fillRect(0, 0, W, H);
    const beat = t / this.pl.spb, pulse = 1 - (((beat % 1) + 1) % 1);
    g.strokeStyle = '#163a3b'; g.lineWidth = 2 + pulse * 5; for (let i = 1; i < 5; i++) { g.beginPath(); g.arc(W / 2, H / 2, i * W * .2 + pulse * 6, 0, TAU); g.stroke(); }
    const vis = [];
    while (this.first < this.objs.length && this.objs[this.first].st > 1) this.first++;
    for (let i = this.first; i < this.objs.length; i++) {
      const o = this.objs[i]; if (o.t > t + pre) break; if (o.st > 1) continue;
      if (o.kind === 's') {
        if (t > o.end) { o.st = 2; const need = (o.end - o.t) * TAU * 1.3, k = clamp(o.turn / need, 0, 1); if (k > .35) { const [x, y] = this.xy([.5, .5]); this.award(600 * k, 600, x, y, '#ffc233'); fx.say(k === 1 ? 'PERFETTO' : 'BENE', x, y, '#ffc233', 34); } else this.miss(o); continue; }
      } else if (o.st === 0 && t > o.t + .14) { this.miss(o); continue; }
      else if (o.st === 1) {
        const [bx, by] = this.ball(o, t), on = [...this.ptr.values()].some(p => Math.hypot(p.x - bx, p.y - by) < R * 2.3); o.touch = on; on ? o.on += dt : o.off += dt;
        if (t >= o.end) { const k = o.on / (o.on + o.off || 1); o.st = 2; if (k > .4) { this.award(300 * k, 300, bx, by, o.col); if (k > .9) fx.say('LISCIO', bx, by - R, '#5fe0b0', 22); } else this.miss(o); continue; }
      }
      vis.push(o);
    }
    for (const o of vis.reverse()) {
      const a = clamp((t - (o.t - pre)) / (pre * .4), 0, 1), k = clamp((o.t - t) / pre, 0, 1);
      if (o.kind === 's') {
        const [x, y] = this.xy([.5, .5]), r = Math.min(W, H) * .33; g.globalAlpha = a; g.strokeStyle = '#ffc233'; g.lineWidth = 10; g.beginPath(); g.arc(x, y, r, -Math.PI / 2, -Math.PI / 2 + TAU * clamp(o.turn / ((o.end - o.t) * TAU * 1.3), 0, 1)); g.stroke();
        g.save(); g.translate(x, y); g.rotate(o.ang || 0); g.fillStyle = '#f6ecd6'; for (let i = 0; i < 3; i++) { g.rotate(TAU / 3); g.fillRect(r * .2, -7, r * .62, 14); } g.restore();
        text(g, 'GIRA', x, y, 40, '#ffc233'); g.globalAlpha = 1; continue;
      }
      const [x, y] = this.xy(o.a); g.globalAlpha = a;
      if (o.kind === 'l') {
        const c = this.xy(o.c), b = this.xy(o.b), path = () => { g.beginPath(); g.moveTo(x, y); g.quadraticCurveTo(c[0], c[1], b[0], b[1]); g.stroke(); };
        g.lineCap = 'round'; g.strokeStyle = o.col; g.lineWidth = R * 1.85; path(); g.strokeStyle = '#143435'; g.lineWidth = R * 1.6; path(); g.lineCap = 'butt';
        g.strokeStyle = o.col; g.lineWidth = 3; g.beginPath(); g.arc(b[0], b[1], R * .3, 0, TAU); g.stroke();
      }
      if (o.st === 1) { const [bx, by] = this.ball(o, t); g.fillStyle = o.col; g.beginPath(); g.arc(bx, by, R * .72, 0, TAU); g.fill(); g.strokeStyle = o.touch ? '#f6ecd6' : '#ff5a3c'; g.lineWidth = 4; g.beginPath(); g.arc(bx, by, R * (1.35 + pulse * .15), 0, TAU); g.stroke(); }
      else {
        g.fillStyle = o.col; g.beginPath(); g.arc(x, y, R, 0, TAU); g.fill(); g.strokeStyle = '#f6ecd6'; g.lineWidth = 4; g.beginPath(); g.arc(x, y, R - 2, 0, TAU); g.stroke();
        text(g, o.n, x, y + 2, R * .95, '#0d2526'); g.strokeStyle = o.col; g.lineWidth = 4; g.beginPath(); g.arc(x, y, R * (1 + k * 2.2), 0, TAU); g.stroke();
      }
      g.globalAlpha = 1;
    }
    text(g, Math.round(this.score).toLocaleString('it-IT'), 18, 30, 34, '#f6ecd6', 'left'); if (this.combo > 2) text(g, this.combo + ' di fila', 18, 62, 24, '#ffc233', 'left');
    if (t < 0 && t > -2.6) { text(g, this.song.title, W / 2, H * .5 - 14, 32, '#f6ecd6'); text(g, this.song.by, W / 2, H * .5 + 18, 16, '#a9c0b6', 'center', 400); }
    fx.draw(g, now);
    if (t > this.pl.length + 1.5) {
      const acc = this.got / this.max; this.api.finish({ score: this.score, title: this.song.title, stars: acc >= .88 ? 3 : acc >= .7 ? 2 : acc >= .45 ? 1 : 0, stats: [['Precisione', Math.round(acc * 100) + '%'], ['Perfetti', this.perf], ['Serie migliore', this.maxCombo]] });
    }
  }
  stop() { this.pl.stop(); }
}
