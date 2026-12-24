// Bullet hell: campo largo 360, proiettili, nave trascinata, vite.
import { Base, C, clamp, text } from './base.js';
export { C, clamp, text };
export const TAU = Math.PI * 2;
export class Dan extends Base {
  constructor(api) { super(api); this.bul = []; this.shots = []; this.x = 180; this.pt = new Map(); this.inv = 0; this.boom = 0; this.resize(); this.y = this.h * .8; this.v = this.by(.8, 1, 1.2); this.dens = this.by(.6, 1, 1.4); this.lives = this.by(5, 4, 3); this.full = this.lives; }
  resize() { this.s = Math.min(this.W / 360, this.H / 480); this.ox = (this.W - 360 * this.s) / 2; this.h = this.H / this.s; if (this.y) this.y = Math.min(this.y, this.h - 12); }
  add(x, y, a, v, col = C.red, r = 6, o = {}) { if (this.bul.length < 600) this.bul.push({ x, y, vx: Math.cos(a) * v * this.v, vy: Math.sin(a) * v * this.v, col, r, ...o }); }
  ring(x, y, n, v, off = 0, col, r, o) { n = Math.round(n * this.dens); for (let i = 0; i < n; i++) this.add(x, y, off + i / n * TAU, v, col, r, o); }
  fan(x, y, n, spread, v, col, r, o) { n = Math.max(1, Math.round(n * this.dens)); const a = Math.atan2(this.y - y, this.x - x); for (let i = 0; i < n; i++) this.add(x, y, a + (i - (n - 1) / 2) * spread, v, col, r, o); }
  scr(x, y) { return [this.ox + x * this.s, y * this.s]; }
  // campo di gioco → eventi del brano, uno per nota
  music(song, o) { this.pl?.stop(); this.startSong(song, o); this.mk = Object.entries(this.song.tracks).flatMap(([k, t]) => t.notes.map(n => ({ t: n[0] * this.spb, b: n[0], k, m: n[2] }))).sort((a, b) => a.t - b.t); this.mi = 0; }
  *beats(t) { while (this.mi < this.mk.length && this.mk[this.mi].t <= t) yield this.mk[this.mi++]; }
  touch(p) { this.pt.set(p.id, { x: p.x, y: p.y, x0: p.x, y0: p.y, t: p.t }); }
  move(p) { const o = this.pt.get(p.id); if (!o) return; const lead = this.pt.keys().next().value === p.id; if (lead && !this.noDrag) { this.x = clamp(this.x + (p.x - o.x) / this.s * 1.25, 8, 352); this.y = clamp(this.y + (p.y - o.y) / this.s * 1.25, 30, this.h - 12); } o.x = p.x; o.y = p.y; }
  lift(p) { this.pt.delete(p.id); } cancel() { super.cancel(); this.pt.clear(); }
  fly(hitR = 3) { let hit = null; const keep = []; for (const b of this.bul) { b.x += b.vx * this.dt; b.y += b.vy * this.dt; if (b.ax) b.vx += b.ax * this.dt; if (b.x < -24 || b.x > 384 || b.y < -24 || b.y > this.h + 24) continue; const d = Math.hypot(b.x - this.x, b.y - this.y); if (d < b.r * .8 + hitR) { if (this.inv <= 0 || this.eat?.(b)) { if (this.eat?.(b)) { this.ate(b); continue; } hit = b; continue; } } else if (!b.g && d < b.r + 20) { b.g = 1; this.grazed?.(b); } keep.push(b); } this.bul = keep; if (hit) this.hurt(); this.inv -= this.dt; }
  hurt() { this.lives--; this.inv = 2; this.bul = this.bul.filter(b => Math.hypot(b.x - this.x, b.y - this.y) > 120); this.combo = 0; this.api.buzz([60, 40, 90]); this.fx.burst(...this.scr(this.x, this.y), C.ink, 30, 360); this.play('kick', 0, 0, .3, 1); if (this.lives <= 0) this.lost(); }
  field(color = C.bg) { const g = this.g; g.save(); g.translate(this.ox, 0); g.scale(this.s, this.s); g.beginPath(); g.rect(0, 0, 360, this.h); g.clip(); g.fillStyle = color; g.fillRect(0, 0, 360, this.h); return g; }
  drawBul(g) { for (const b of this.bul) { g.fillStyle = b.col; g.beginPath(); g.arc(b.x, b.y, b.r + 1.5, 0, TAU); g.fill(); g.fillStyle = '#fff8ea'; g.beginPath(); g.arc(b.x, b.y, b.r * .5, 0, TAU); g.fill(); } }
  drawShip(g, col = C.ink) { if (this.inv > 0 && Math.floor(this.now * 12) % 2) return; const { x, y } = this; g.fillStyle = col; g.beginPath(); g.moveTo(x, y - 15); g.lineTo(x + 12, y + 11); g.lineTo(x, y + 6); g.lineTo(x - 12, y + 11); g.fill(); g.fillStyle = C.red; g.beginPath(); g.arc(x, y, 3.4, 0, TAU); g.fill(); }
  shoot(tx, ty, w, dmg) { this.fire = (this.fire || 0) + this.dt; if (this.fire > .1) { this.fire = 0; this.shots.push({ x: this.x - 5, y: this.y - 12 }, { x: this.x + 5, y: this.y - 12 }); } let n = 0; for (const q of this.shots) { q.y -= 640 * this.dt; if (Math.abs(q.x - tx) < w && q.y < ty + 20 && q.y > ty - 45) { q.y = -99; n++; } } this.shots = this.shots.filter(q => q.y > -20); return n; }
  drawShots(g) { g.fillStyle = C.dim; for (const q of this.shots) g.fillRect(q.x - 1.2, q.y, 2.4, 11); }
  dodge() { let fx = (180 - this.x) * .003, fy = (this.h * .8 - this.y) * .003; for (const b of this.bul) { const dx = this.x - b.x - b.vx * .25, dy = this.y - b.y - b.vy * .25, d = Math.hypot(dx, dy) || 1; if (d < 70) { fx += dx / d * 30 / d; fy += dy / d * 30 / d; } } this.x = clamp(this.x + clamp(fx * 3, -4, 4), 8, 352); this.y = clamp(this.y + clamp(fy * 3, -4, 4), 30, this.h - 12); }
}
