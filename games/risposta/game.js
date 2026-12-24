import { text, clamp } from '../../js/util.js';

const NAMES = ['do', 'do♯', 're', 'mi♭', 'mi', 'fa', 'fa♯', 'sol', 'la♭', 'la', 'si♭', 'si'], BLACK = [1, 3, 6, 8, 10];
const pick = a => a[Math.floor(Math.random() * a.length)];

export default class {
  constructor(api) {
    this.api = api; this.audio = api.audio; this.bus = this.audio.bus(1); this.score = 0; this.lives = 3; this.round = 0; this.right = 0; this.inTime = 0; this.lit = {}; this.down_ = new Map();
    this.next(this.audio.ctx.currentTime + .7);
  }
  next(at) {
    this.round++; const lv = this.api.opt.livello, len = Math.min(3 + Math.floor((this.round - 1) / 2), 12);
    if (lv === 'facile') { this.tonic = [0, 2, 5, 7, 9, 10][Math.floor(Math.random() * 6)]; this.min = false; this.scale = [0, 2, 4, 7, 9].map(x => (x + this.tonic) % 12); this.mode = `${NAMES[this.tonic]}, cinque note`; }
    else { const min = Math.random() < .5; this.tonic = Math.floor(Math.random() * 12); this.scale = (min ? [0, 2, 3, 5, 7, 8, 10] : [0, 2, 4, 5, 7, 9, 11]).map(x => (x + this.tonic) % 12); this.mode = `${NAMES[this.tonic]} ${min ? 'minore' : 'maggiore'}`; this.min = min; }
    const pool = [...Array(13).keys()].map(i => 60 + i).filter(m => this.scale.includes(m % 12)); let i = Math.floor(Math.random() * pool.length), dir = pick([-1, 1]);
    const ph = []; let b = 0;
    for (let k = 0; k < len; k++) {
      let m = pool[i];
      if (lv === 'difficile' && k && k < len - 1 && Math.random() < .28) m = clamp(m + pick([-1, 1]), 60, 72);
      const d = k === len - 1 ? 1 : pick(len > 4 ? [1, .5, .5, 1, 1.5] : [1, 1, .5]); ph.push({ m, b, d }); b += d;
      if (Math.random() < .3) dir = -dir; const step = Math.random() < (lv === 'facile' ? .2 : .35) ? 2 : 1;
      if (i + dir * step < 0 || i + dir * step >= pool.length) dir = -dir; i = clamp(i + dir * step, 0, pool.length - 1);
    }
    const rest = pool.filter(m => [0, this.min ? 3 : 4, 7].includes((m - this.tonic + 12) % 12)), z = ph.at(-1); z.m = rest.reduce((a, m) => Math.abs(m - z.m) < Math.abs(a - z.m) ? m : a);
    this.phrase = ph; this.spb = Math.max(.42, .62 - this.round * .012); this.replays = 0; this.tries = 0;
    this.ask(at + this.cadence(at));
  }
  // I–IV–V7–I (in minore i–iv–V7–i): fissa la tonalità prima della frase. Restituisce la durata
  cadence(at) {
    const t = 48 + (this.tonic > 6 ? this.tonic - 12 : this.tonic) + 12, k = this.min ? 3 : 4, step = .52;
    [[0, [0, k, 7]], [5, [0, 5, k + 5]], [-5, [-1, 2, 5, 7]], [0, [0, k, 7]]].forEach(([root, up], i) => {
      const d = i === 3 ? 1 : .46; this.audio.play('piano', t - 12 + root, at + i * step, d, .6, this.bus); up.forEach(x => this.audio.play('piano', t + x, at + i * step, d, .42, this.bus));
    });
    return 4 * step + .75;
  }
  ask(at) {
    this.state = 'ascolta'; this.t0 = at; this.got = []; const L = this.audio.latency;
    this.phrase.forEach(n => this.audio.play('piano', n.m, at + n.b * this.spb, n.d * this.spb, .85, this.bus));
    this.lit[this.phrase[0].m] = [at, at + this.phrase[0].d * this.spb]; this.endAsk = at + (this.phrase.at(-1).b + .7) * this.spb - L * 0;
  }
  layout() { // tastiera do–do in basso
    const { W, H } = this.api, w = Math.min(W - 12, 720), x0 = (W - w) / 2, kw = w / 8, h = clamp(H * .36, 130, 280), y = H - h - 14, keys = [];
    let wi = 0; for (let i = 0; i <= 12; i++) { const bl = BLACK.includes(i % 12); keys.push(bl ? { m: 60 + i, x: x0 + wi * kw - kw * .32, y, w: kw * .64, h: h * .6, bl } : { m: 60 + i, x: x0 + wi * kw, y, w: kw, h, bl }); if (!bl) wi++; }
    this.again = { x: W / 2 - 160, y: y - 70, w: 154, h: 50 }; this.cad = { x: W / 2 + 6, y: y - 70, w: 154, h: 50 }; return keys;
  }
  hitKey(p) { const inn = k => p.x >= k.x && p.x < k.x + k.w && p.y >= k.y && p.y < k.y + k.h, ks = this.layout().filter(inn); return ks.find(k => k.bl) || ks[0]; }
  down(p) {
    const k = this.hitKey(p), a = this.again;
    if (!k) {
      const on = b => p.x > b.x && p.x < b.x + b.w && p.y > b.y && p.y < b.y + b.h, at = this.audio.ctx.currentTime + .2; if (this.state !== 'tocca') return;
      if (on(a)) { this.replays++; this.ask(at); } else if (on(this.cad)) { this.got = []; this.state = 'cadenza'; this.endCad = at + this.cadence(at); } // gratis
      return;
    }
    if (this.state !== 'tocca') return;
    this.audio.play('piano', k.m, 0, .4, .9, this.bus); this.api.buzz(8); this.down_.set(p.id, k.m); this.press(k, p.t);
  }
  up(p) { this.down_.delete(p.id); }
  cancel() { this.down_.clear(); }
  press(k, t) {
    const want = this.phrase[this.got.length], now = this.audio.ctx.currentTime, { fx, W, H } = this.api;
    if (k.m !== want.m) {
      this.lives--; this.tries++; this.bad = { m: k.m, until: now + .6 }; this.api.buzz(90); fx.say(k.m < want.m ? 'PIÙ IN ALTO' : 'PIÙ IN BASSO', W / 2, H * .36, '#ff5a3c', 36);
      this.state = 'attesa'; this.then = [now + 1.1, () => this.lives > 0 ? this.ask(this.audio.ctx.currentTime + .2 + this.cadence(this.audio.ctx.currentTime + .2)) : this.end()]; return;
    }
    this.got.push(t);
    if (this.got.length < this.phrase.length) return;
    // ritmo: confronto le distanze fra le note, indipendentemente dalla velocità scelta
    const span = this.got.at(-1) - this.got[0], tot = this.phrase.at(-1).b, sp = span / tot;
    const err = this.got.reduce((s, x, i) => s + Math.abs((x - this.got[0]) / sp - this.phrase[i].b), 0) / this.got.length, tempo = err < .13;
    const pts = this.phrase.length * 100 / (1 + this.replays * .5 + this.tries * .5) * (tempo ? 1.5 : 1);
    this.score += pts; this.right++; if (tempo) this.inTime++; fx.say(tempo ? 'GIUSTA, E A TEMPO' : 'GIUSTA', W / 2, H * .36, '#5fe0b0', 40); fx.burst(W / 2, H * .36, '#ffc233', 26, 340);
    this.state = 'attesa'; this.then = [now + 1.2, () => this.next(this.audio.ctx.currentTime + .3)];
  }
  end() { this.api.finish({ score: this.score, stars: this.right >= 14 ? 3 : this.right >= 8 ? 2 : this.right >= 3 ? 1 : 0, stats: [['Frasi giuste', this.right], ['Anche a tempo', this.inTime], ['Frase più lunga', this.right ? Math.min(3 + Math.floor((this.right - 1) / 2), 12) + ' note' : '—']] }); }
  frame(now) {
    const { g, W, H, fx } = this.api;
    if (this.state === 'ascolta' && now > this.endAsk) this.state = 'tocca';
    if (this.state === 'cadenza' && now > this.endCad) this.state = 'tocca';
    if (this.state === 'attesa' && this.audio.ctx.currentTime > this.then[0]) { const f = this.then[1]; this.then = [Infinity]; f(); if (this.lives <= 0) return; }
    g.fillStyle = '#ffc233'; g.fillRect(0, 0, W, H); const ink = '#0d2526';
    text(g, Math.round(this.score).toLocaleString('it-IT'), 18, 30, 34, ink, 'left'); for (let i = 0; i < 3; i++) { g.fillStyle = i < this.lives ? '#d93a1e' : 'rgba(13,37,38,.2)'; g.beginPath(); g.arc(28 + i * 24, 62, 8, 0, 7); g.fill(); }
    const keys = this.layout(), mid = (84 + keys[0].y - 70) / 2;
    text(g, this.state === 'cadenza' || (this.state === 'ascolta' && now < this.t0 - .1) ? 'La tonalità' : this.state === 'ascolta' ? 'Ascolta' : this.state === 'tocca' ? 'Tocca a te' : ' ', W / 2, mid - 34, 54, ink); text(g, this.mode, W / 2, mid + 4, 17, ink, 'center', 400);
    const n = this.phrase.length, gap = Math.min(30, (W - 50) / n), x0 = W / 2 - (n - 1) * gap / 2;
    this.phrase.forEach((q, i) => { const s = this.state === 'ascolta' && now >= this.t0 + q.b * this.spb && now < this.t0 + (q.b + q.d) * this.spb, y = mid + 42; g.beginPath(); g.arc(x0 + i * gap, y - (s ? 6 : 0), s ? 11 : 8, 0, 7); if (s || i < this.got.length) { g.fillStyle = s ? '#d93a1e' : ink; g.fill(); } else { g.strokeStyle = ink; g.lineWidth = 2.5; g.stroke(); } });
    if (this.state === 'tocca') { for (const [a, l] of [[this.again, 'Riascolta'], [this.cad, 'Tonalità']]) { g.fillStyle = ink; g.beginPath(); g.roundRect(a.x, a.y, a.w, a.h, 8); g.fill(); text(g, l, a.x + a.w / 2, a.y + 26, 24, '#f6ecd6'); } }
    const first = this.phrase[0].m, held = [...this.down_.values()];
    for (const pass of [false, true]) for (const k of keys) {
      if (k.bl !== pass) continue; const off = this.api.opt.livello !== 'difficile' && !this.scale.includes(k.m % 12), hint = k.m === first && !this.got.length && (this.state === 'tocca' || (this.state === 'ascolta' && now >= this.t0));
      g.fillStyle = this.bad && this.bad.m === k.m && this.audio.ctx.currentTime < this.bad.until ? '#ff5a3c' : held.includes(k.m) ? '#6cc4ff' : hint ? '#5fe0b0' : k.bl ? (off ? '#6d6a4c' : ink) : off ? '#cdbf9b' : '#f6ecd6';
      g.fillRect(k.x + 1, k.y, k.w - 2, k.h); if (k.m % 12 === this.tonic && !off) { g.fillStyle = k.bl ? '#f6ecd6' : ink; g.beginPath(); g.arc(k.x + k.w / 2, k.y + k.h - 18, 5, 0, 7); g.fill(); }
    }
    fx.draw(g, now);
  }
  stop() { this.bus.disconnect(); }
}
