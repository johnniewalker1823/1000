// Piccolo motore 3D a raggi: mappa a griglia, pareti a colonne, figure sempre rivolte a chi guarda.
export class Ray {
  constructor(map) { this.map = map; this.x = this.y = 1.5; this.a = 0; this.pitch = 0; this.z = []; }
  solid(x, y) { const c = this.map[Math.floor(y)]?.[Math.floor(x)]; return c === undefined || c > 0; }
  see(x, y) { const dx = x - this.x, dy = y - this.y, d = Math.hypot(dx, dy), n = Math.ceil(d * 6); for (let i = 1; i < n; i++) if (this.solid(this.x + dx * i / n, this.y + dy * i / n)) return false; return true; }
  // passi che mancano da ogni casella a chi guarda; chi insegue scende lungo i numeri e non si impiglia nei muri
  campo() { const q = Math.floor(this.x) + ',' + Math.floor(this.y); if (this.cK === q && this.cM === this.map) return this.cD; this.cK = q; this.cM = this.map; const D = this.cD = this.map.map(r => Array.from(r, () => 1e9)), y0 = Math.floor(this.y), x0 = Math.floor(this.x); if (!D[y0]) return D; D[y0][x0] = 0; const Q = [[x0, y0]]; for (const [x, y] of Q) for (const [a, b] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) if (D[y + b]?.[x + a] === 1e9 && !this.solid(x + a, y + b)) { D[y + b][x + a] = D[y][x] + 1; Q.push([x + a, y + b]); } return D; }
  // dove andare adesso da (x, y): dritti se si vede l'obiettivo, altrimenti il centro della casella dopo
  verso(x, y) { if (this.see(x, y) && this.see(x + .3, y + .3) && this.see(x - .3, y - .3)) return [this.x, this.y]; const D = this.campo(), i = Math.floor(x), j = Math.floor(y); let b = D[j]?.[i] ?? 1e9, r = null; for (const [a, c] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) { const d = D[j + c]?.[i + a] ?? 1e9; if (d < b) { b = d; r = [i + a + .5, j + c + .5]; } } return r || [this.x, this.y]; }
  walls(g, W, H, { cw = 4, cols = ['#2a6a6a', '#c98a5a', '#ff8fb8'], sky = '#0a1c1d', floor = '#163a3b', glow = 0 } = {}) {
    this.W = W; this.H = H; this.cw = cw; this.hz = H * .46 + this.pitch; const f = this.f = Math.min(W * .85, H * .7), ca = Math.cos(this.a), sa = Math.sin(this.a); g.fillStyle = sky; g.fillRect(0, 0, W, this.hz); g.fillStyle = floor; g.fillRect(0, this.hz, W, H);
    for (let i = 1; i < 7; i++) { g.fillStyle = `rgba(246,236,214,${.035 * i * .3 + glow * .02})`; g.fillRect(0, this.hz + f * .5 / (7 - i), W, H); }
    for (let c = 0, i = 0; c < W; c += cw, i++) {
      const s = (c + cw / 2 - W / 2) / f, dx = ca - sa * s, dy = sa + ca * s; let mx = Math.floor(this.x), my = Math.floor(this.y); const ex = Math.abs(1 / dx), ey = Math.abs(1 / dy), sx = dx < 0 ? -1 : 1, sy = dy < 0 ? -1 : 1; let tx = (dx < 0 ? this.x - mx : mx + 1 - this.x) * ex, ty = (dy < 0 ? this.y - my : my + 1 - this.y) * ey, side = 0, cell = 1;
      for (let k = 0; k < 40; k++) { if (tx < ty) { tx += ex; mx += sx; side = 0; } else { ty += ey; my += sy; side = 1; } cell = this.map[my]?.[mx]; if (cell === undefined || cell > 0) break; }
      const d = Math.max(.05, side ? ty - ey : tx - ex), h = f / d, y0 = this.hz - h / 2, u = side ? this.x + d * dx : this.y + d * dy; this.z[i] = d; g.fillStyle = cols[(cell || 1) - 1] || cols[0]; g.fillRect(c, y0, cw + 1, h); const edge = u - Math.floor(u), dark = Math.min(.82, d * .07 + (side ? .18 : 0) + (edge < .04 || edge > .96 ? .25 : 0) - glow * .08); if (dark > 0) { g.fillStyle = `rgba(6,16,17,${dark})`; g.fillRect(c, y0, cw + 1, h); }
    }
  }
  at(x, y) { const dx = x - this.x, dy = y - this.y, d = dx * Math.cos(this.a) + dy * Math.sin(this.a), s = -dx * Math.sin(this.a) + dy * Math.cos(this.a); return { d, s, sx: this.W / 2 + s / d * this.f, k: this.f / d, y: this.hz }; }
  // draw(g, k): origine al centro della figura, 1 unità = k pixel
  sprites(g, list) { for (const { o, p } of list.map(o => ({ o, p: this.at(o.x, o.y) })).filter(q => q.p.d > .2).sort((a, b) => b.p.d - a.p.d)) { const r = .5 * p.k; if (p.sx + r < 0 || p.sx - r > this.W) continue; g.save(); g.beginPath(); let any = false; for (let i = Math.max(0, Math.floor((p.sx - r) / this.cw)); i <= Math.min(this.z.length - 1, (p.sx + r) / this.cw); i++) if (this.z[i] > p.d) { g.rect(i * this.cw, 0, this.cw + 1, this.H); any = true; } if (any) { g.clip(); g.translate(p.sx, p.y + (o.h || 0) * p.k); o.draw(g, p.k, p.d); } g.restore(); } }
  walk(dx, dy, r = .25) { if (!this.solid(this.x + dx + Math.sign(dx) * r, this.y)) this.x += dx; if (!this.solid(this.x, this.y + dy + Math.sign(dy) * r)) this.y += dy; }
}
// Mostri condivisi dagli sparatutto
export function monster(g, k, kind, col, beat, hit) {
  const u = k * .4, p = 1 - (((beat % 1) + 1) % 1); g.fillStyle = hit ? '#fff' : col;
  if (kind === 'occhio') { g.beginPath(); g.arc(0, Math.sin(beat * 3) * u * .15, u * .7, 0, 7); g.fill(); g.fillStyle = '#f6ecd6'; g.beginPath(); g.arc(0, Math.sin(beat * 3) * u * .15, u * .42, 0, 7); g.fill(); g.fillStyle = '#0d2526'; g.beginPath(); g.arc(0, Math.sin(beat * 3) * u * .15, u * (.16 + p * .1), 0, 7); g.fill(); return; }
  const big = kind === 'bruto' ? 1.25 : 1; g.beginPath(); g.moveTo(-u * .8 * big, u * 1.2); g.lineTo(-u * .6 * big, -u * (.5 + p * .12)); g.lineTo(-u * .75 * big, -u * 1.15); g.lineTo(-u * .2, -u * .75); g.lineTo(u * .2, -u * .75); g.lineTo(u * .75 * big, -u * 1.15); g.lineTo(u * .6 * big, -u * (.5 + p * .12)); g.lineTo(u * .8 * big, u * 1.2); g.lineTo(u * .3, u * .9); g.lineTo(0, u * 1.2); g.lineTo(-u * .3, u * .9); g.fill();
  g.fillStyle = '#0d2526'; g.beginPath(); g.moveTo(-u * .45, -u * .35); g.lineTo(-u * .1, -u * .15); g.lineTo(-u * .42, -u * .02); g.moveTo(u * .45, -u * .35); g.lineTo(u * .1, -u * .15); g.lineTo(u * .42, -u * .02); g.fill(); g.fillRect(-u * .35, u * .25, u * .7, u * (.1 + p * .18));
}
export function gun(g, W, H, kick, col = '#a9c0b6') { const s = Math.min(W, H) / 400; g.save(); g.translate(W / 2, H * .8 + kick * 26 * s); g.scale(s, s); g.fillStyle = '#0d2526'; g.fillRect(-26, 0, 52, 300); g.fillStyle = col; g.fillRect(-17, -34, 34, 120); g.fillStyle = '#ff5a3c'; g.fillRect(-17, -6, 34, 9); g.fillStyle = '#0a1c1d'; g.fillRect(-7, -40, 14, 14); if (kick > .55) { g.fillStyle = '#ffc233'; g.beginPath(); for (let i = 0; i < 12; i++) { const a = i / 12 * 6.283, r = i % 2 ? 18 : 48; g.lineTo(Math.cos(a) * r, -50 + Math.sin(a) * r); } g.fill(); } g.restore(); }
