import { Player } from '../../js/audio.js';
import { getSong } from '../../js/music.js';
import { text, clamp, TAU } from '../../js/util.js';

const LV = { facile: { v: .8, n: .6, lives: 4 }, medio: { v: 1, n: 1, lives: 3 }, difficile: { v: 1.2, n: 1.45, lives: 3 } };
const COL = { kick: '#ff5a3c', snare: '#ffc233', bass: '#6cc4ff', lead: '#ff8fb8', hat: '#5fe0b0' }, NOME = { kick: 'cassa', snare: 'rullante', bass: 'basso', lead: 'melodia', hat: 'piatti' };
const RAD = { kick: 6, snare: 5, bass: 11, lead: 5, hat: 3.5 };

// Campo logico largo 360: l'altezza segue lo schermo
export default class {
  constructor(api) {
    this.api = api; this.lv = LV[api.opt.livello]; this.song = getSong(api.opt.brano); this.pl = new Player(this.song, { delay: 3 }); this.pl.countIn(4);
    this.ev = Object.entries(this.song.tracks).filter(([k]) => COL[k]).flatMap(([k, tr]) => tr.notes.map(n => ({ t: n[0] * this.pl.spb, b: n[0], k, m: n[2] }))).sort((a, b) => a.t - b.t);
    this.resize(); this.i = 0; this.bul = []; this.shots = []; this.x = 180; this.y = this.h * .8; this.bx = 180; this.by = 90; this.lives = this.lv.lives; this.inv = 0; this.score = 0; this.graze = 0; this.charge = 0; this.spin = 0; this.ptr = new Map(); this.kick = 0; this.fire = 0; this.bomb = 0;
  }
  resize() { const { W, H } = this.api; this.s = Math.min(W / 360, H / 480); this.ox = (W - 360 * this.s) / 2; this.h = H / this.s; if (this.y > this.h - 10) this.y = this.h - 20; this.sprites = {}; }
  sprite(k) {
    if (this.sprites[k]) return this.sprites[k];
    const d = Math.min(devicePixelRatio || 1, 2) * this.s, r = RAD[k], c = document.createElement('canvas'); c.width = c.height = Math.ceil((r + 3) * 2 * d); const g = c.getContext('2d'); g.scale(d, d); g.translate(r + 3, r + 3);
    g.fillStyle = COL[k]; g.beginPath(); g.arc(0, 0, r + 1.5, 0, TAU); g.fill(); g.fillStyle = '#fff8ea'; g.beginPath(); g.arc(0, 0, r * .55, 0, TAU); g.fill(); return this.sprites[k] = c;
  }
  add(k, x, y, a, v) { if (this.bul.length < 700) this.bul.push({ k, x, y, vx: Math.cos(a) * v * this.lv.v, vy: Math.sin(a) * v * this.lv.v, r: RAD[k], g: false }); }
  spawn(e) {
    const n = this.lv.n, en = this.energy, aim = Math.atan2(this.y - this.by, this.x - this.bx), beat = Math.round(e.b);
    if (e.k === 'kick') { this.kick = 1; if (n < 1 && beat % 2) return; const c = Math.round((8 + en * 2) * n); for (let i = 0; i < c; i++) this.add('kick', this.bx, this.by, i / c * TAU + beat * .37, 88); }
    else if (e.k === 'snare') { const c = n < 1 ? 3 : n > 1 ? 7 : 5; for (let i = 0; i < c; i++) this.add('snare', this.bx, this.by, aim + (i - (c - 1) / 2) * .2, 165); }
    else if (e.k === 'bass') { if ((this.nb = (this.nb || 0) + 1) % (n < 1 ? 8 : n > 1 ? 2 : 4)) return; const left = this.nb / 4 % 2 < 1; this.add('bass', left ? -8 : 368, clamp(this.y + (Math.random() - .5) * 220, this.h * .25, this.h * .9), left ? 0 : Math.PI, 62); }
    else if (e.k === 'lead') { this.spin += .61; const arms = n > 1 ? 4 : n < 1 ? 2 : 3; for (let i = 0; i < arms; i++) this.add('lead', this.bx, this.by, this.spin + i * TAU / arms + (e.m % 12) * .05, 118); }
    else if (e.k === 'hat' && en > 2) { if ((this.nh = (this.nh || 0) + 1) % (n > 1 ? 2 : 4)) return; this.add('hat', Math.random() * 360, -6, Math.PI / 2, 130); }
  }
  down(p) {
    if (this.ptr.size === 1 && this.charge >= 1) { this.charge = 0; this.bomb = 1; this.score += this.bul.length * 20; for (const b of this.bul) if (Math.random() < .4) this.api.fx.burst(this.ox + b.x * this.s, b.y * this.s, COL[b.k], 2); this.bul = []; this.inv = Math.max(this.inv, 1); this.api.buzz(60); this.api.audio.play('snare', 0, 0, .3, 1); }
    this.ptr.set(p.id, p);
  }
  move(p) {
    const o = this.ptr.get(p.id); if (!o) return; const lead = this.ptr.keys().next().value; this.ptr.set(p.id, p); if (lead !== p.id) return;
    this.x = clamp(this.x + (p.x - o.x) / this.s * 1.25, 8, 352); this.y = clamp(this.y + (p.y - o.y) / this.s * 1.25, 30, this.h - 12);
  }
  up(p) { this.ptr.delete(p.id); }
  cancel() { this.ptr.clear(); }
  frame(now) {
    const { g, W, H, fx } = this.api, t = this.pl.pos(now), dt = clamp(now - (this.last ?? now), 0, .05), s = this.s; this.last = now;
    this.energy = 0; for (const c of this.song.sections) if (c.beat * this.pl.spb <= t) this.energy = c.energy;
    while (this.i < this.ev.length && this.ev[this.i].t <= t) this.spawn(this.ev[this.i++]);
    const beat = t / this.pl.spb; this.bx = 180 + Math.sin(Math.max(0, beat) * TAU / 32) * 105; this.kick = Math.max(0, this.kick - dt * 5); this.inv -= dt; this.bomb -= dt * 2;
    if (t > 0) { this.score += dt * 50; this.fire += dt; if (this.fire > .1) { this.fire = 0; this.shots.push({ x: this.x - 5, y: this.y - 12 }, { x: this.x + 5, y: this.y - 12 }); } }
    for (const q of this.shots) { q.y -= 620 * dt; if (Math.abs(q.x - this.bx) < 30 && q.y < this.by + 18 && q.y > this.by - 40) { q.y = -99; this.score += 10; this.hurt = 1; } }
    this.shots = this.shots.filter(q => q.y > -20);
    let dead = false; const keep = [];
    for (const b of this.bul) {
      b.x += b.vx * dt; b.y += b.vy * dt; if (b.x < -20 || b.x > 380 || b.y < -20 || b.y > this.h + 20) continue;
      const d = Math.hypot(b.x - this.x, b.y - this.y); if (d < b.r * .8 + 3 && this.inv <= 0) { dead = true; continue; }
      if (!b.g && d < b.r + 20 && this.inv <= 0) { b.g = true; this.graze++; this.score += 25; if (this.charge < 1 && (this.charge = Math.min(1, this.charge + 1 / 45)) === 1) fx.say('BOMBA PRONTA', W / 2, H * .5, '#5fe0b0', 32); }
      keep.push(b);
    }
    this.bul = keep;
    if (dead) { this.lives--; this.inv = 2.2; this.bul = this.bul.filter(b => Math.hypot(b.x - this.x, b.y - this.y) > 130); this.api.buzz([60, 40, 90]); fx.burst(this.ox + this.x * s, this.y * s, '#f6ecd6', 34, 380); this.api.audio.play('kick', 0, 0, .3, 1); if (this.lives <= 0) return this.end(false); }
    // disegno
    g.fillStyle = '#0a1c1d'; g.fillRect(0, 0, W, H); g.save(); g.translate(this.ox, 0); g.scale(s, s); g.beginPath(); g.rect(0, 0, 360, this.h); g.clip(); g.fillStyle = '#0d2526'; g.fillRect(0, 0, 360, this.h);
    g.strokeStyle = '#163a3b'; g.lineWidth = 2; const off = (((beat % 1) + 1) % 1) * 60; for (let y = off - 60; y < this.h; y += 60) { g.beginPath(); g.moveTo(0, y); g.lineTo(360, y); g.stroke(); }
    if (this.bomb > 0) { g.globalAlpha = this.bomb; g.strokeStyle = '#5fe0b0'; g.lineWidth = 14; g.beginPath(); g.arc(this.x, this.y, (1 - this.bomb) * 600, 0, TAU); g.stroke(); g.globalAlpha = 1; }
    g.fillStyle = '#a9c0b6'; for (const q of this.shots) g.fillRect(q.x - 1.2, q.y, 2.4, 11);
    // boss: un altoparlante
    const k = 1 + this.kick * .14; g.save(); g.translate(this.bx, this.by); g.scale(k, k); g.fillStyle = '#ff8fb8'; g.beginPath(); g.roundRect(-34, -42, 68, 84, 9); g.fill(); g.fillStyle = '#0d2526'; g.beginPath(); g.arc(0, 12, 23, 0, TAU); g.arc(0, -25, 10, 0, TAU); g.fill(); g.fillStyle = '#ff5a3c'; g.beginPath(); g.arc(0, 12, 9 + this.kick * 7, 0, TAU); g.arc(0, -25, 4, 0, TAU); g.fill(); g.restore();
    if (this.inv <= 0 || Math.floor(now * 12) % 2) { g.fillStyle = '#f6ecd6'; g.beginPath(); g.moveTo(this.x, this.y - 15); g.lineTo(this.x + 12, this.y + 11); g.lineTo(this.x, this.y + 6); g.lineTo(this.x - 12, this.y + 11); g.fill(); g.fillStyle = '#ff5a3c'; g.beginPath(); g.arc(this.x, this.y, 3.4, 0, TAU); g.fill(); }
    for (const b of this.bul) { const r = b.r + 3; g.drawImage(this.sprite(b.k), b.x - r, b.y - r, r * 2, r * 2); } g.restore();
    text(g, Math.round(this.score).toLocaleString('it-IT'), 18, 30, 34, '#f6ecd6', 'left'); for (let i = 0; i < this.lives; i++) { g.fillStyle = '#ff5a3c'; g.beginPath(); g.arc(26 + i * 20, 60, 6, 0, TAU); g.fill(); }
    g.fillStyle = '#163a3b'; g.fillRect(0, H - 6, W, 6); g.fillStyle = this.charge >= 1 ? '#5fe0b0' : '#a9c0b6'; g.fillRect(0, H - 6, W * this.charge, 6); g.fillStyle = '#ff8fb8'; g.fillRect(0, 0, W * clamp(t / this.pl.length, 0, 1), 4);
    if (t < 0) { text(g, this.song.title, W / 2, H * .36, 34, '#f6ecd6'); Object.keys(COL).forEach((c, i) => { const y = H * .36 + 44 + i * 27; g.fillStyle = COL[c]; g.beginPath(); g.arc(W / 2 - 46, y, RAD[c] + 1, 0, TAU); g.fill(); text(g, NOME[c], W / 2 - 26, y, 17, '#f6ecd6', 'left', 400); }); }
    fx.draw(g, now); if (t > this.pl.length + 1) this.end(true);
  }
  end(win) { const k = win ? 1 : this.pl.pos(this.last) / this.pl.length; if (win) this.score += 2000 + this.lives * 1500; this.api.finish({ score: this.score, title: win ? 'Sopravvissuto' : this.song.title, stars: win ? (this.lives >= this.lv.lives ? 3 : 2) : k > .5 ? 1 : 0, stats: [['Brano superato', Math.round(clamp(k, 0, 1) * 100) + '%'], ['Proiettili sfiorati', this.graze], ['Vite rimaste', Math.max(0, this.lives)]] }); }
  stop() { this.pl.stop(); }
}
