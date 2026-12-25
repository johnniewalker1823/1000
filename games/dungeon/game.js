import { Player } from '../../js/audio.js';
import { traccia } from '../../js/music.js';
import { text, clamp, rng, lerp, TAU } from '../../js/util.js';

const LV = { facile: { bpm: 88, win: .2 }, medio: { bpm: 108, win: .165 }, difficile: { bpm: 132, win: .14 } };
const N = 23, WALL = 1, FLOOR = 0, ROCK = 2;
// every: ogni quanti battiti si muove
const MOB = {
  gelatina: { hp: 1, dmg: 1, gold: 4, every: 2, col: '#5fe0b0', from: 1 },
  pipistrello: { hp: 1, dmg: 1, gold: 6, every: 2, col: '#ff8fb8', from: 1 },
  scheletro: { hp: 1, dmg: 1, gold: 9, every: 2, col: '#f6ecd6', from: 1 },
  spettro: { hp: 1, dmg: 1, gold: 14, every: 1, col: '#6cc4ff', from: 3 },
  golem: { hp: 4, dmg: 2, gold: 30, every: 3, col: '#c98a5a', from: 2 },
};
const DIRS = [[1, 0], [-1, 0], [0, 1], [0, -1]];
const PERKS = [
  ['Cuore in più', 'Una vita massima in più, già piena.', s => { s.max += 2; s.hp += 2; }],
  ['Pozione', 'Recuperi tutta la salute.', s => { s.hp = s.max; }],
  ['Lama affilata', 'Un danno in più a ogni colpo.', s => { s.dmg++; }],
  ['Lancia', 'Colpisci anche a due caselle di distanza.', s => { s.spear = true; }, s => !s.spear],
  ['Scudo', 'Annulla il primo colpo di ogni piano.', s => { s.shieldMax++; }, s => s.shieldMax < 2],
  ['Torcia', 'Vedi più lontano.', s => { s.view += 2; }, s => s.view < 8],
  ['Orecchio assoluto', 'Finestra del battito più larga.', s => { s.win += .025; }, s => s.win < .22],
  ['Calamita d’oro', 'Metà oro in più dai mostri.', s => { s.greed += .5; }],
];

export default class {
  constructor(api) {
    this.api = api; const lv = LV[api.opt.livello]; this.bpm = lv.bpm; this.r = rng(Math.random() * 1e9);
    this.s = { hp: 6, max: 6, dmg: 1, spear: false, shieldMax: 0, view: 4, win: lv.win, greed: 1 }; this.shield = 0; this.gold = 0; this.kills = 0; this.mult = 1; this.streak = 0; this.floor = 0; this.ptr = new Map(); this.descend();
  }
  descend() {
    this.floor++; this.shield = this.s.shieldMax; this.pl?.stop();
    this.pl = new Player(traccia(this.api, { seed: this.r.int(1, 1e9), bpm: this.bpm + (this.floor - 1) * 4, form: [['A', 8, 2, 1], ['B', 8, 2, 1], ['A', 4, 1, 0], ['B', 8, 3, 1]] }), { loop: true, delay: 1.6 }); this.pl.level('lead', .7);
    this.turn = 0; this.gen(); this.busy = false; this.api.fx.say('PIANO ' + this.floor, this.api.W / 2, this.api.H * .4, '#ffc233', 60);
  }
  gen() {
    const r = this.r, m = this.map = Array.from({ length: N }, (_, y) => Array.from({ length: N }, (_, x) => x && y && x < N - 1 && y < N - 1 ? WALL : ROCK)), rooms = []; this.seen = Array.from({ length: N }, () => Array(N).fill(false));
    for (let i = 0; i < 160 && rooms.length < 7; i++) {
      const w = r.int(4, 6), h = r.int(4, 6), x = r.int(1, N - w - 1), y = r.int(1, N - h - 1); if (rooms.some(q => x <= q.x + q.w && q.x <= x + w && y <= q.y + q.h && q.y <= y + h)) continue;
      rooms.push({ x, y, w, h, cx: x + (w >> 1), cy: y + (h >> 1) }); for (let a = 0; a < h; a++) for (let b = 0; b < w; b++) m[y + a][x + b] = FLOOR;
    }
    for (let i = 1; i < rooms.length; i++) { let { cx: x, cy: y } = rooms[i - 1]; const q = rooms[i]; while (x !== q.cx) { m[y][x] = FLOOR; x += Math.sign(q.cx - x); } while (y !== q.cy) { m[y][x] = FLOOR; y += Math.sign(q.cy - y); } }
    const a = rooms[0], far = rooms.slice(1).reduce((p, q) => Math.hypot(q.cx - a.cx, q.cy - a.cy) > Math.hypot(p.cx - a.cx, p.cy - a.cy) ? q : p);
    this.p = { x: a.cx, y: a.cy, fx: a.cx, fy: a.cy, at: -9 }; this.stairs = [far.cx, far.cy]; this.mobs = []; this.items = [];
    const kinds = Object.keys(MOB).filter(k => MOB[k].from <= this.floor);
    rooms.slice(1).forEach(q => { const n = r.int(1, 2) + Math.min(3, this.floor >> 1) + (q === far ? 1 : 0); for (let i = 0; i < n; i++) { const x = q.x + r.int(0, q.w - 1), y = q.y + r.int(0, q.h - 1); if (this.mobAt(x, y) || (x === far.cx && y === far.cy)) continue; const k = r.pick(kinds); this.mobs.push({ k, x, y, fx: x, fy: y, at: -9, hp: MOB[k].hp + (this.floor > 5 ? 1 : 0), c: r.int(0, 3), d: r.int(0, 3), hit: 0 }); }
      if (r() < .3) this.items.push({ x: q.x, y: q.y, k: 'cibo' }); else if (r() < .6) this.items.push({ x: q.x + q.w - 1, y: q.y, k: 'oro' }); });
    this.look();
  }
  mobAt(x, y) { return this.mobs.find(m => m.x === x && m.y === y && m.hp > 0); }
  look() { const { x, y } = this.p, v = this.s.view; for (let b = -v; b <= v; b++) for (let a = -v; a <= v; a++) if (a * a + b * b <= v * v + 1 && this.map[y + b]?.[x + a] !== undefined) this.seen[y + b][x + a] = true; }
  // Un turno per battito: si chiude quando agisci, o quando la finestra scade
  act(dir, now) {
    if (this.busy || this.over) return; const b = this.pl.beat(now), n = Math.round(b), off = Math.abs(b - n) * this.pl.spb;
    if (n < 1) return;
    if (off > this.s.win || n <= this.turn) { this.streak = 0; this.mult = 1; this.slip = now; this.api.buzz(35); this.api.fx.say(n <= this.turn ? 'UNA PER BATTITO' : 'FUORI TEMPO', this.api.W / 2, this.api.H * .8, '#ff5a3c', 26); return; }
    while (this.turn < n - 1) { this.turn++; this.enemies(now); } if (this.over) return;
    this.turn = n; this.streak++; this.mult = Math.min(4, 1 + Math.floor(this.streak / 8)); this.api.buzz(10); this.player(dir, now); if (!this.busy && !this.over) this.enemies(now);
  }
  hop(o, x, y, now) { o.fx = o.x; o.fy = o.y; o.x = x; o.y = y; o.at = now; }
  bump(o, dx, dy, now) { o.bx = dx; o.by = dy; o.bat = now; }
  scr(x, y) { return [this.api.W / 2 + (x - this.cam[0]) * this.T, this.api.H * .46 + (y - this.cam[1]) * this.T]; }
  player([dx, dy], now) {
    const p = this.p, x = p.x + dx, y = p.y + dy, A = this.api.audio, target = this.mobAt(x, y) || (this.s.spear && this.map[y][x] === FLOOR ? this.mobAt(x + dx, y + dy) : null);
    if (target) {
      target.hp -= this.s.dmg; target.hit = now; this.bump(p, dx, dy, now); A.play('snare', 0, 0, .2, .7); const [sx, sy] = this.scr(target.x, target.y), info = MOB[target.k]; this.api.fx.burst(sx, sy, info.col, 12);
      if (target.hp <= 0) { const g = Math.round(info.gold * this.mult * this.s.greed); this.gold += g; this.kills++; this.api.fx.say('+' + g, sx, sy - 10, '#ffc233', 26); this.mobs = this.mobs.filter(m => m !== target); } return;
    }
    if (this.map[y][x] === ROCK) { this.bump(p, dx, dy, now); return; }
    if (this.map[y][x] === WALL) { this.map[y][x] = FLOOR; this.bump(p, dx, dy, now); A.play('kick', 0, 0, .2, .5); const [sx, sy] = this.scr(x, y); this.api.fx.burst(sx, sy, '#3c7a78', 10); return; }
    this.hop(p, x, y, now); this.look(); const it = this.items.find(i => i.x === x && i.y === y);
    if (it) { this.items = this.items.filter(i => i !== it); A.play('pluck', 84, 0, .2, .6); const [sx, sy] = this.scr(x, y); if (it.k === 'oro') { const g = 15 * this.mult; this.gold += g; this.api.fx.say('+' + g, sx, sy, '#ffc233'); } else { this.s.hp = Math.min(this.s.max, this.s.hp + 2); this.api.fx.say('SALUTE', sx, sy, '#5fe0b0'); } }
    if (x === this.stairs[0] && y === this.stairs[1]) this.up_(now);
  }
  async up_() {
    this.busy = true; this.gold += 25 * this.floor; const pool = this.r.shuffle(PERKS.filter(k => !k[3] || k[3](this.s))).slice(0, 3); this.pl.level('lead', .15);
    const i = await this.api.choose('Scegli un dono', pool.map(k => [k[0], k[1]])); if (this.over) return; pool[i][2](this.s); this.descend();
  }
  enemies(now) {
    const p = this.p; for (const m of this.mobs) {
      const info = MOB[m.k]; m.c++; const near = Math.abs(m.x - p.x) + Math.abs(m.y - p.y); if (near > 9 || m.c % info.every) continue;
      let d = null; const chase = () => { const ax = p.x - m.x, ay = p.y - m.y, o = Math.abs(ax) > Math.abs(ay) ? [[Math.sign(ax), 0], [0, Math.sign(ay)]] : [[0, Math.sign(ay)], [Math.sign(ax), 0]]; return o.find(([a, b]) => (a || b) && this.free(m.x + a, m.y + b, m)); };
      if (m.k === 'gelatina') { m.f = !m.f; const q = DIRS[m.d]; d = m.f ? q : [-q[0], -q[1]]; } else if (m.k === 'pipistrello') d = this.r.pick(DIRS); else if (near <= 7) d = chase();
      if (!d) continue; const x = m.x + d[0], y = m.y + d[1];
      if (x === p.x && y === p.y) { this.bump(m, d[0], d[1], now); this.hurt(info, now); if (this.over) return; } else if (this.free(x, y, m)) this.hop(m, x, y, now);
    }
  }
  free(x, y, me) { return (x === this.p.x && y === this.p.y) || (this.map[y]?.[x] === FLOOR && !this.mobs.some(m => m !== me && m.x === x && m.y === y)); }
  hurt(info, now) {
    if (this.shield > 0) { this.shield--; this.api.fx.say('PARATO', this.api.W / 2, this.api.H * .4, '#6cc4ff', 30); return; }
    this.s.hp -= info.dmg; this.red = now; this.mult = 1; this.streak = 0; this.api.buzz([50, 30, 70]); this.api.audio.play('bass', 34, 0, .25, 1);
    if (this.s.hp <= 0) { this.over = true; const f = this.floor; this.api.finish({ score: this.gold, title: 'Fine della corsa', stars: f >= 7 ? 3 : f >= 4 ? 2 : f >= 2 ? 1 : 0, stats: [['Piano raggiunto', f], ['Mostri sconfitti', this.kills]] }); }
  }
  down(p) { this.ptr.set(p.id, { x: p.x, y: p.y }); }
  move(p) { const o = this.ptr.get(p.id); if (!o || o.done) return; const dx = p.x - o.x, dy = p.y - o.y; if (Math.max(Math.abs(dx), Math.abs(dy)) < 18) return; o.done = true; this.act(Math.abs(dx) > Math.abs(dy) ? [Math.sign(dx), 0] : [0, Math.sign(dy)], p.t); }
  up(p) { this.ptr.delete(p.id); }
  cancel() { this.ptr.clear(); }
  key(k, t, rep) { const d = { ArrowRight: DIRS[0], ArrowLeft: DIRS[1], ArrowDown: DIRS[2], ArrowUp: DIRS[3] }[k]; if (d && !rep) this.act(d, t); }
  frame(now) {
    const { g, W, H, fx } = this.api, b = this.pl.beat(now), T = this.T = clamp(Math.min(W / 8.5, H / 12), 34, 72);
    if (!this.busy) while (this.turn < Math.floor(b - this.s.win / this.pl.spb)) { this.turn++; if (this.turn > 0) { if (this.streak && this.turn > 1) { this.streak = 0; this.mult = 1; } this.enemies(now); if (this.over) return; } }
    const at = o => { const k = clamp((now - o.at) / .11, 0, 1), e = 1 - (1 - k) ** 2; let x = lerp(o.fx, o.x, e), y = lerp(o.fy, o.y, e), z = Math.sin(k * Math.PI) * .28; if (o.bat && now - o.bat < .14) { const q = Math.sin((now - o.bat) / .14 * Math.PI) * .4; x += o.bx * q; y += o.by * q; } return [x, y, z]; };
    const pp = at(this.p); this.cam ||= [pp[0], pp[1]]; if (Math.hypot(pp[0] - this.cam[0], pp[1] - this.cam[1]) > 4) this.cam = [pp[0], pp[1]]; this.cam[0] += (pp[0] - this.cam[0]) * .16; this.cam[1] += (pp[1] - this.cam[1]) * .16;
    g.fillStyle = '#0a1c1d'; g.fillRect(0, 0, W, H); const pulse = 1 - (((b % 1) + 1) % 1), par = Math.floor(b) & 1;
    for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) {
      if (!this.seen[y][x]) continue; const [sx, sy] = this.scr(x, y); if (sx < -T || sx > W + T || sy < -T || sy > H + T) continue; const c = this.map[y][x], L = Math.floor(sx - T / 2), U = Math.floor(sy - T / 2), S = Math.ceil(T) + 1;
      if (c === FLOOR) { const lit = this.mult > 1 && ((x + y) & 1) === par; g.fillStyle = lit ? '#2b6a68' : (x + y) & 1 ? '#1a4546' : '#1f5051'; g.fillRect(L, U, S, S); }
      else { g.fillStyle = c === ROCK ? '#122c2d' : '#8a5a44'; g.fillRect(L, U, S, S); if (c === WALL) { g.fillStyle = '#6f4535'; g.fillRect(L, U + S * .72, S, S * .28); g.fillStyle = '#9d6b52'; g.fillRect(L + S * .15, U + S * .2, S * .3, S * .1); } }
    }
    const see = (x, y) => this.seen[y][x];
    if (see(...this.stairs)) { const [x, y] = this.scr(...this.stairs); g.fillStyle = '#ffc233'; for (let i = 0; i < 4; i++) g.fillRect(x - T * .36, y - T * .34 + i * T * .18, T * (.72 - i * .15), T * .12); }
    for (const i of this.items) if (see(i.x, i.y)) { const [x, y] = this.scr(i.x, i.y); if (i.k === 'oro') { g.fillStyle = '#ffc233'; for (const [a, c] of [[-.12, .1], [.13, .1], [0, -.08]]) { g.beginPath(); g.arc(x + a * T, y + c * T, T * .13, 0, TAU); g.fill(); } } else { g.fillStyle = '#ff5a3c'; g.beginPath(); g.arc(x, y + T * .04, T * .22, 0, TAU); g.fill(); g.fillStyle = '#5fe0b0'; g.fillRect(x - 2, y - T * .3, 4, T * .18); } }
    for (const m of [...this.mobs].sort((a, c) => a.y - c.y)) if (see(m.x, m.y)) this.mob(g, m, at(m), T, pulse, now);
    this.hero(g, pp, T, pulse);
    if (this.red && now - this.red < .25) { g.fillStyle = 'rgba(255,90,60,.35)'; g.fillRect(0, 0, W, H); }
    // cuori: due punti l'uno
    for (let i = 0; i < this.s.max / 2; i++) { const x = 26 + i * 27, y = 30, v = this.s.hp - i * 2, heart = () => { g.beginPath(); g.moveTo(x, y + 10); g.bezierCurveTo(x - 20, y - 4, x - 9, y - 17, x, y - 6); g.bezierCurveTo(x + 9, y - 17, x + 20, y - 4, x, y + 10); }; g.fillStyle = '#2a5051'; heart(); g.fill(); if (v > 0) { g.save(); if (v === 1) { g.beginPath(); g.rect(x - 20, y - 20, 20, 40); g.clip(); } g.fillStyle = '#ff5a3c'; heart(); g.fill(); g.restore(); } }
    if (this.shield) text(g, 'scudo ×' + this.shield, 16, 92, 16, '#6cc4ff', 'left', 700);
    text(g, `${this.gold} oro`, 16, 64, 28, '#ffc233', 'left'); text(g, `Piano ${this.floor}`, W / 2, 30, 24, '#f6ecd6'); if (this.mult > 1) text(g, '×' + this.mult, W - 28, 76, 38, '#5fe0b0');
    // battito: le barre si incontrano al centro
    const by = H - 46; g.fillStyle = 'rgba(10,28,29,.85)'; g.fillRect(0, by - 34, W, 80); const f = ((b % 1) + 1) % 1; for (let i = 0; i < 4; i++) { const d = (i + 1 - f) * W * .15; g.globalAlpha = clamp(1.2 - d / (W * .5), 0, 1); g.fillStyle = '#6cc4ff'; g.fillRect(W / 2 - d - 3, by - 17, 6, 34); g.fillRect(W / 2 + d - 3, by - 17, 6, 34); } g.globalAlpha = 1;
    const near = Math.min(f, 1 - f) * this.pl.spb < this.s.win; g.fillStyle = now - (this.slip || -9) < .2 ? '#ff5a3c' : near ? '#ffc233' : '#47605e'; g.beginPath(); g.arc(W / 2, by, 15 + pulse * 8, 0, TAU); g.fill();
    if (this.floor === 1 && b < 6) text(g, 'Scorri sul battito', W / 2, H * .74, 30, '#f6ecd6'); fx.draw(g, now);
  }
  hero(g, [x, y, z], T, pulse) {
    const [sx, sy] = this.scr(x, y), r = T * .5, q = sy - z * T; g.fillStyle = 'rgba(0,0,0,.3)'; g.beginPath(); g.ellipse(sx, sy + r * .72, r * .6, r * .2, 0, 0, TAU); g.fill();
    g.save(); g.translate(sx, q + r * .7); g.scale(1 + pulse * .06, 1 - pulse * .08); g.fillStyle = '#ffc233'; g.beginPath(); g.moveTo(-r * .55, 0); g.quadraticCurveTo(-r * .45, -r * .8, 0, -r * .85); g.quadraticCurveTo(r * .45, -r * .8, r * .55, 0); g.fill(); g.fillStyle = '#ff5a3c'; g.beginPath(); g.arc(0, -r * 1.05, r * .46, 0, TAU); g.fill(); g.fillStyle = '#f6ecd6'; g.beginPath(); g.arc(0, -r * .98, r * .32, 0, TAU); g.fill(); g.fillStyle = '#0d2526'; g.fillRect(-r * .17, -r * 1.06, r * .1, r * .17); g.fillRect(r * .08, -r * 1.06, r * .1, r * .17); g.restore();
  }
  mob(g, m, [x, y, z], T, pulse, now) {
    const i = MOB[m.k], [sx, sy0] = this.scr(x, y), r = T * .5, ready = (m.c + 1) % i.every === 0, sh = ready ? Math.sin(now * 45) * T * .03 : 0; g.fillStyle = 'rgba(0,0,0,.3)'; g.beginPath(); g.ellipse(sx, sy0 + r * .72, r * .6, r * .2, 0, 0, TAU); g.fill();
    g.save(); g.translate(sx + sh, sy0 - z * T); g.fillStyle = now - m.hit < .1 && m.hit ? '#fff' : i.col; const eye = (a, b, s = .13) => { g.fillStyle = '#0d2526'; g.beginPath(); g.arc(-a * r, b * r, s * r, 0, TAU); g.arc(a * r, b * r, s * r, 0, TAU); g.fill(); };
    if (m.k === 'gelatina') { const h = 1 - pulse * .18; g.beginPath(); g.moveTo(-r * .7, r * .7); g.bezierCurveTo(-r * .8, -r * h, r * .8, -r * h, r * .7, r * .7); g.fill(); eye(.25, .1); }
    else if (m.k === 'pipistrello') { const w = Math.sin(now * 14) * r * .35; g.beginPath(); g.moveTo(0, -r * .1); g.lineTo(-r * .9, -r * .35 + w); g.lineTo(-r * .55, r * .25); g.lineTo(0, r * .35); g.lineTo(r * .55, r * .25); g.lineTo(r * .9, -r * .35 + w); g.fill(); g.beginPath(); g.arc(0, 0, r * .4, 0, TAU); g.fill(); eye(.16, -.02, .09); }
    else if (m.k === 'scheletro') { g.fillRect(-r * .28, r * .1, r * .56, r * .5); g.beginPath(); g.arc(0, -r * .25, r * .45, 0, TAU); g.fill(); const a = ready ? -r * .55 : r * .15; g.fillRect(-r * .65, Math.min(a, r * .15), r * .16, r * .55); g.fillRect(r * .49, Math.min(a, r * .15), r * .16, r * .55); eye(.18, -.25, .13); }
    else if (m.k === 'spettro') { g.globalAlpha = .85; g.beginPath(); g.arc(0, -r * .1, r * .55, Math.PI, 0); g.lineTo(r * .55, r * .6); g.lineTo(r * .2, r * .35); g.lineTo(0, r * .65); g.lineTo(-r * .2, r * .35); g.lineTo(-r * .55, r * .6); g.fill(); eye(.2, -.12); }
    else { g.fillRect(-r * .75, -r * .6, r * 1.5, r * 1.3); g.fillStyle = '#ff5a3c'; g.fillRect(-r * .4, -r * .25, r * .25, r * .14); g.fillRect(r * .15, -r * .25, r * .25, r * .14); for (let k = 0; k < m.hp; k++) { g.fillStyle = '#ffc233'; g.fillRect(-r * .6 + k * r * .32, -r * .85, r * .22, r * .13); } }
    g.restore();
  }
  stop() { this.over = true; this.pl.stop(); }
}
