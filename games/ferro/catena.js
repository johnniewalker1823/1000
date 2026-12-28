// La catena: nodi veri legati uno all'altro, un guerriero da una parte e una palla di ferro dall'altra. Nessun disegno qui.
// Chi tiene la catena e la palla si tirano a vicenda secondo il peso; se la catena gira attorno a una colonna la parte libera si accorcia e la palla accelera.
const { hypot, max, min, PI, sin, cos } = Math;
export const H = 1 / 480; // passo del calcolo: 8 per fotogramma
const NO = { x: 0, y: 0 };
export class Catena {
  constructor(p, T, a = PI / 2) { this.monta(T); this.l = this.L; this.N = Array.from({ length: this.n + 1 }, (_, i) => ({ x: p.x + cos(a) * this.seg * i * .7, y: p.y + sin(a) * this.seg * i * .7, vx: 0, vy: 0, px: 0, py: 0, c: 0 })); this.contatti = 0; this.tiro = 0; }
  monta(T) { this.T = T; this.L = T.L; this.m = T.m; this.r = T.r; this.n = max(6, Math.round(T.L / 10)); this.seg = T.L / this.n; }
  get b() { return this.N[this.n]; }
  get v() { const b = this.b; return hypot(b.vx, b.vy); }
  // un passo: p = chi tiene { x, y, vx, vy, M }, già spinto dalle gambe; muri(o, r, alti) sposta o fuori dagli ostacoli e dice se ha toccato; ferma = palla piantata (peso infinito)
  passo(p, h, muri, o = {}) {
    const { N, n } = this, seg = this.l / n, b = N[n], wp = 1 / p.M, wn = 1 / .03, wb = o.ferma ? 0 : 1 / (this.m + (o.carico || 0)); this.tiro = 0;
    // attrito: la palla veloce vola bassa e perde poco, quella lenta striscia in terra
    const v = hypot(b.vx, b.vy), giu = (v > 190 ? 34 : 34 + (this.T.striscia || 420) * (1 - max(0, v - 90) / 100 * (v > 90))) * (o.liscio || 1) * (1 - .9 * (o.su || 0)), k = max(0, 1 - (giu * h) / max(v, .001) - .2 * h); if (o.ferma) b.vx = b.vy = 0; else { b.vx *= k; b.vy *= k; }
    p.px = p.x; p.py = p.y; p.x += p.vx * h; p.y += p.vy * h; const mano = o.mano || NO; p.x += mano.x; p.y += mano.y;
    for (let i = 1; i <= n; i++) { const q = N[i]; q.px = q.x; q.py = q.y; if (i < n) { q.vx *= 1 - 2.2 * h; q.vy *= 1 - 2.2 * h; } q.x += q.vx * h; q.y += q.vy * h; } N[0].x = p.x; N[0].y = p.y;
    let primo = 0, ultimo = 0; for (let i = 1; i < n; i++) { const q = N[i]; if (q.c > 0) { q.c--; if (!primo) primo = i; ultimo = i; } }
    const lega = (A, wa, B, wbb, d0, solo) => { const dx = B.x - A.x, dy = B.y - A.y, d = hypot(dx, dy) || .001, e = d - d0; if (e <= 0 && solo) return 0; const s = e / d / (wa + wbb) * (e < 0 ? .35 : 1); A.x += dx * s * wa; A.y += dy * s * wa; B.x -= dx * s * wbb; B.y -= dy * s * wbb; return e; };
    for (let g = 0; g < 3; g++) {
      if (primo) { const f = N[primo], u = N[ultimo], da = hypot(p.x - f.x, p.y - f.y), db = hypot(b.x - u.x, b.y - u.y); let mezzo = 0; for (let i = primo; i < ultimo; i++) mezzo += hypot(N[i + 1].x - N[i].x, N[i + 1].y - N[i].y); const e = da + db + mezzo - this.l; if (e > 0) { const W = wp + wb; if (da > 1 && W) { const s = e * wp / W / da; p.x += (f.x - p.x) * s; p.y += (f.y - p.y) * s; } if (db > 1 && W) { const s = e * wb / W / db; b.x += (u.x - b.x) * s; b.y += (u.y - b.y) * s; } this.tiro = max(this.tiro, e); } }
      else this.tiro = max(this.tiro, lega(p, wp, b, wb, this.l, 1)); N[0].x = p.x; N[0].y = p.y;
      for (let i = 0; i < n; i++) { const A = N[i], B = N[i + 1]; if (i === 0) { const dx = B.x - p.x, dy = B.y - p.y, d = hypot(dx, dy) || .001, s = (d - seg) / d * (d < seg ? .35 : 1); if (i + 1 < n) { B.x -= dx * s; B.y -= dy * s; } } else if (i === n - 1) { const dx = A.x - b.x, dy = A.y - b.y, d = hypot(dx, dy) || .001, s = (d - seg) / d * (d < seg ? .35 : 1); A.x -= dx * s; A.y -= dy * s; } else lega(A, wn, B, wn, seg); }
      for (let i = 1; i < n; i++) if (muri(N[i], 2, 1)) N[i].c = 6;
    }
    p.x -= mano.x; p.y -= mano.y; p.vx = (p.x - p.px) / h; p.vy = (p.y - p.py) / h; for (let i = 1; i <= n; i++) { const q = N[i]; q.vx = (q.x - q.px) / h; q.vy = (q.y - q.py) / h; if (i < n) { const s = hypot(q.vx, q.vy); if (s > 1500) { q.vx *= 1500 / s; q.vy *= 1500 / s; } } }
    const mx = this.T.vmax || 980, s = hypot(b.vx, b.vy); if (s > mx) { b.vx *= mx / s; b.vy *= mx / s; }
  }
}
// le gambe: spingono verso la velocità voluta, con una forza che ha un limite (perciò una palla lanciata trascina)
export function gambe(p, tx, ty, h, presa = 1, forza = 1500) { const k = 11 * presa; let ax = (tx - p.vx) * k, ay = (ty - p.vy) * k; const a = hypot(ax, ay), mx = forza * presa; if (a > mx) { ax *= mx / a; ay *= mx / a; } p.vx += ax * h; p.vy += ay * h; p.sforzo = min(1, a / mx); }

// Chi tiene la catena. Il comando è { x, y } da 0 a 1 in ogni direzione, oppure niente (dito alzato).
// Le braccia seguono il comando più in fretta delle gambe: è la mano che gira e che frusta. Alzando il dito la catena scorre fra le mani e la palla parte.
export const PRESA = 26, VEL = 175;
export class Braccia {
  constructor() { this.x = this.y = 0; this.giro = 0; this.str = 0; this.pausa = 0; this.dx = this.dy = 0; this.cx = this.cy = 0; this.ax = this.ay = 0; }
  // una volta a fotogramma: quanto sta girando il comando (radianti al secondo, con il segno)
  leggi(c, dt) {
    const x = c ? c.x : 0, y = c ? c.y : 0, dx = (x - this.cx) / dt, dy = (y - this.cy) / dt; this.cx = x; this.cy = y; const kd = min(1, dt * 22), bx = this.ax + (dx - this.ax) * kd, by = this.ay + (dy - this.ay) * kd, l0 = hypot(this.ax, this.ay), l1 = hypot(bx, by); let w = 0;
    if (c && l0 > 1.2 && l1 > 1.2) w = max(-16, min(16, Math.atan2(this.ax * by - this.ay * bx, this.ax * bx + this.ay * by) / dt)); this.ax = bx; this.ay = by; this.giro += (w - this.giro) * min(1, dt * (c ? 7 : 14)); this.pausa -= dt; this.str -= dt;
    // colpo di frusta: il comando scatta in una direzione (non gira)
    const lc = hypot(x, y); this.fermo = Math.abs(this.giro) > 4 ? .3 : (this.fermo || 0) - dt; if (c && lc > .7 && this.pausa <= 0 && !(this.veloce > 300) && (this.fermo <= 0 || l0 > 1 && (this.vx0 * x + this.vy0 * y) < -.4 * lc) && (bx * x + by * y) / lc > 6.5) { this.str = .13; this.pausa = 1; this.dx = x / lc; this.dy = y / lc; this.colpo = 1; } const kk = min(1, dt * 9); this.vx0 = (this.vx0 || 0) + (x - (this.vx0 || 0)) * kk; this.vy0 = (this.vy0 || 0) + (y - (this.vy0 || 0)) * kk;
    return this.giro;
  }
  muovi(c, h) { const tx = (c ? c.x : 0) * PRESA, ty = (c ? c.y : 0) * PRESA; let dx = (tx - this.x) * 17, dy = (ty - this.y) * 17; const v = hypot(dx, dy), mx = 560; if (v > mx) { dx *= mx / v; dy *= mx / v; } this.x += dx * h; this.y += dy * h; }
  // la frusta: la palla viene strappata verso il lato in cui è scattato il comando, a meno che ci sia già
  frusta(p, cat, h) { if (this.str <= 0) return; const b = cat.b, u = this.dx, w = this.dy, q = ((b.x - p.x) * u + (b.y - p.y) * w) / cat.l; if (q > .35) return; const V = cat.T.frusta || 430, a = (cat.T.leva || 430) * 11 * h, ex = u * V - b.vx, ey = w * V - b.vy, d = hypot(ex, ey); if (d > 1) { const k = min(a, d) / d; b.vx += ex * k; b.vy += ey * k; } }
  get su() { return this.str > 0 ? 1 : min(1, Math.abs(this.giro) / 5); }
  // le braccia accompagnano la palla nel verso in cui gira il comando
  spinta(p, cat, h) { const w = this.giro; if (Math.abs(w) < 3) return; const b = cat.b, dx = b.x - p.x, dy = b.y - p.y, d = hypot(dx, dy); if (d < 12) return; const ux = -dy / d, uy = dx / d, vt = (b.vx - p.vx) * ux + (b.vy - p.vy) * uy, s = Math.sign(w), vuole = min(cat.T.vmax || 900, Math.abs(w) * cat.L * 1.12); if (vt * s < vuole) { const a = s * (cat.T.leva || 430) * min(1, Math.abs(w) / 7) * h; b.vx += ux * a; b.vy += uy * a; } }
}
