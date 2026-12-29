// Ci si guarda attorno da fermi, senza foto: i muri hanno la forma vera dei palazzi e restano spogli, perché le facciate non si conoscono.
// Sui muri c'è solo ciò che la mappa sa davvero: targhe agli angoli, numeri civici ai portoni, insegne. Si leggono girando lo sguardo e avvicinandolo.
import { text, clamp } from '../../js/util.js';
import { simbolo, targa } from './disegno.js';
const { sin, cos, tan, atan2, hypot, abs, min, max, floor, round, PI } = Math, LONTANO = 95, OCCHIO = 1.6, LARGO = 74, STRETTO = 13;
const MURI = [[214, 178, 132], [221, 190, 150], [205, 160, 118], [226, 204, 170], [200, 150, 112], [216, 186, 158]];
const giro = a => atan2(sin(a), cos(a));
export class Attorno {
  constructor(C) { this.C = C; this.dita = new Map(); }
  apri(x, y, a) {
    const C = this.C; Object.assign(this, { x, y, a, su: 0, campo: LARGO, v: (this.v || 0) + 1, k: '' }); this.dita.clear();
    const Te = C.tessere(x - LONTANO, y - LONTANO, x + LONTANO, y + LONTANO), S = this.S = []; // [ax, ay, bx, by, altezza, colore, casa]
    for (const t of Te) for (const c of t.case) { if (hypot(c.x - x, c.y - y) - c.r > LONTANO || this.dentro(c.p, x, y)) continue; const p = c.p, n = p.length; for (let i = 0; i < n; i += 2) { const j = (i + 2) % n; if (hypot(p[i] - p[j], p[i + 1] - p[j + 1]) > .05) S.push([p[i], p[i + 1], p[j], p[j + 1], max(3.4, c.h || 9), MURI[c.c % MURI.length], c]); } }
    this.alberi = Te.flatMap(t => t.alberi).filter(q => hypot(q.x - x, q.y - y) < 60 && hypot(q.x - x, q.y - y) > 2.2);
    const L = this.L = []; // ciò che si legge: { x, y, z, d, ob (quanto è di fronte), t, tipo }
    const metti = (m, z, o) => { const dx = m.x - x, dy = m.y - y, d = hypot(dx, dy); if (d > 70 || d < .8) return; if (this.primo(atan2(dy, dx), d) < d - .45) return; const s = m.s || [0, 0, -dy, dx], lx = s[2] - s[0], ly = s[3] - s[1], ob = abs(dx * ly - dy * lx) / (d * hypot(lx, ly)); L.push({ x: m.x, y: m.y, z, d, ob, an: atan2(dy, dx), palo: !m.s, ...o }); };
    for (const t of Te) for (const c of t.civici) { if (hypot(c.x - x, c.y - y) > 48) continue; metti(this.porta(c), 2.15, { t: c.t, tipo: 'civico' }); }
    for (const q of this.targhe()) metti(q, 3.5, { t: q.t, tipo: 'targa' });
    for (const t of Te) for (const p of t.insegne) { if (hypot(p.x - x, p.y - y) > 75) continue; const casa = S.find(s => hypot(s[6].x - p.x, s[6].y - p.y) < s[6].r && this.dentro(s[6].p, p.x, p.y))?.[6], grande = casa && ['chiesa', 'monumento', 'museo', 'ospedale', 'metro'].includes(p.k), m = grande ? this.muro(x, y, 80, casa) : this.muro(p.x, p.y, 14, casa); if (m) metti(m, 2.9, { t: p.t, k: p.k, tipo: 'insegna' }); }
    L.sort((a, b) => a.d - b.d);
  }
  dentro(p, x, y) { let c = false; for (let i = 0, j = p.length - 2; i < p.length; j = i, i += 2) if (p[i + 1] > y !== p[j + 1] > y && x < (p[j] - p[i]) * (y - p[i + 1]) / (p[j + 1] - p[i + 1]) + p[i]) c = !c; return c; }
  // dove si vede un numero dalla sua via: sul primo muro verso la porta, o su un paletto se lì non ci sono muri
  porta(c) {
    const C = this.C, q = C.accanto(c.x, c.y, 45, e => C.nm[e] === c.v), p = q && C.punto(2 * q.e, q.s); if (!p) return this.muro(c.x, c.y, 9) || c; const dx = c.x - p.x, dy = c.y - p.y, d = hypot(dx, dy); if (d < 1) return this.muro(c.x, c.y, 9) || c;
    const h = this.raggio(p.x, p.y, atan2(dy, dx), d + 9); if (h) return { x: p.x + dx / d * h[0], y: p.y + dy / d * h[0], s: h[1] }; return { x: c.x, y: c.y };
  }
  // il punto di muro più vicino a un punto (di una sola casa, se data)
  muro(x, y, R, casa) { let b = R, r = null; for (const s of this.S) { if (casa && s[6] !== casa) continue; const lx = s[2] - s[0], ly = s[3] - s[1], u = clamp(((x - s[0]) * lx + (y - s[1]) * ly) / (lx * lx + ly * ly), .02, .98), X = s[0] + lx * u, Y = s[1] + ly * u, d = hypot(X - x, Y - y); if (d < b) { b = d; r = { x: X, y: Y, s }; } } return r; }
  // distanza del primo muro in una direzione; con M raccoglie tutti i muri incontrati
  primo(a, fino = LONTANO, M) { return this.raggio(this.x, this.y, a, fino, M)?.[0] ?? 1e9; }
  raggio(x, y, a, fino, M) { const cx = cos(a), cy = sin(a); let b = null; for (const s of this.S) { const ex = s[2] - s[0], ey = s[3] - s[1], D = cx * ey - cy * ex; if (abs(D) < 1e-7) continue; const wx = s[0] - x, wy = s[1] - y, t = (wx * ey - wy * ex) / D; if (t <= .05 || t > fino) continue; const u = (wx * cy - wy * cx) / D; if (u < 0 || u > 1) continue; if (M) M.push([t, s]); if (!b || t < b[0]) b = [t, s]; } return b; }
  // le targhe: sul primo muro di ogni via, da una parte e dall'altra, partendo dall'incrocio
  targhe() {
    const C = this.C, R = [], N = new Set(), gia = new Set(); for (const e of C.strade(this.x - 60, this.y - 60, this.x + 60, this.y + 60)) for (const n of [C.a[e], C.b[e]]) if (hypot(C.X[n] - this.x, C.Y[n] - this.y) < 62) N.add(n);
    for (const n of N) { const Z = [...C.archi(n)], nomi = new Set(Z.map(z => C.via(z >> 1)).filter(Boolean)); if (nomi.size < 2) continue; for (const z of Z) { const t = C.via(z >> 1); if (!t) continue; for (const l of [-1, 1]) { let messa = 0; for (let s = 2; s < min(26, C.len[z >> 1] * .6); s += 1.5) { const p = C.punto(z, s), h = this.raggio(p.x, p.y, p.a + l * PI / 2, 14); if (!h) continue; const X = p.x + cos(p.a + l * PI / 2) * h[0], Y = p.y + sin(p.a + l * PI / 2) * h[0], k = t + round(X / 5) + ',' + round(Y / 5); if (!gia.has(k)) { gia.add(k); R.push({ x: X, y: Y, s: h[1], t }); } messa = 1; break; } if (!messa && l > 0) { const p = C.punto(z, min(6, C.len[z >> 1] * .4)), X = p.x - sin(p.a) * 6, Y = p.y + cos(p.a) * 6, k = t + round(X / 9) + ';' + round(Y / 9); if (!gia.has(k)) { gia.add(k); R.push({ x: X, y: Y, t }); } } } } }
    return R;
  }
  zoom(q) { this.campo = clamp(this.campo / q, STRETTO, LARGO); }
  get grande() { return round(LARGO / this.campo * 10) / 10; }
  down(p) { this.dita.set(p.id, [p.x, p.y]); }
  move(p) {
    const q = this.dita.get(p.id); if (!q) return; const f = this.f || 300, A = [...this.dita.values()], prima = A.length > 1 && hypot(A[0][0] - A[1][0], A[0][1] - A[1][1]), dx = p.x - q[0], dy = p.y - q[1]; q[0] = p.x; q[1] = p.y;
    if (A.length > 1) { this.zoom(hypot(A[0][0] - A[1][0], A[0][1] - A[1][1]) / max(20, prima)); return; } this.a = giro(this.a - dx / f); this.su = clamp(this.su + dy / f, -.35, .75);
  }
  up(p) { this.dita.delete(p.id); }
  // la strada come si vede dal finestrino, nel riquadro x 0..W, y y0..y1
  disegna(g, W, y0, y1) {
    const k = [this.v, this.a, this.su, this.campo, W, y0, y1].join(), z = g.getTransform().a || 1; if (k !== this.k || !this.tela) { this.k = k; const c = this.tela ||= document.createElement('canvas'), w = round(W * z), h = round(y1 * z); if (c.width !== w || c.height !== h) { c.width = w; c.height = h; } const q = c.getContext('2d'); q.setTransform(z, 0, 0, z, 0, 0); this.dipingi(q, W, y0, y1); }
    if (W > 1 && y1 > y0) g.drawImage(this.tela, 0, 0, W, y1);
  }
  dipingi(g, W, y0, y1) {
    const H = y1 - y0; if (W < 2 || H < 2) return; const f = this.f = W / 2 / tan(this.campo * PI / 360) * (W > H ? .8 : 1), ho = y0 + H * .56 + f * tan(this.su), cx = W / 2; g.save(); g.beginPath(); g.rect(0, y0, W, H); g.clip();
    let q = g.createLinearGradient(0, min(y0, ho - H), 0, ho); q.addColorStop(0, '#7fb2cf'); q.addColorStop(1, '#dcebea'); g.fillStyle = q; g.fillRect(0, y0, W, H); q = g.createLinearGradient(0, ho, 0, ho + f * .5); q.addColorStop(0, '#8d8a84'); q.addColorStop(1, '#5d5c5b'); g.fillStyle = q; g.fillRect(0, ho, W, max(0, y1 - ho));
    // muri a strisce verticali: per ognuna, dal più lontano al più vicino
    const P = 1, A = this.alberi.map(t => { const d = hypot(t.x - this.x, t.y - this.y), b = giro(atan2(t.y - this.y, t.x - this.x) - this.a); return { d: d * cos(b), X: cx + f * tan(b), b }; }).filter(t => abs(t.b) < 1.2 && t.d > 1.5).sort((a, b) => b.d - a.d), pro = [];
    for (let X = 0; X < W; X += P) { const an = Math.atan((X + P / 2 - cx) / f), M = []; this.primo(this.a + an, LONTANO, M); M.sort((a, b) => b[0] - a[0]); let alto = 0; const V = []; for (let i = M.length - 1; i >= 0; i--) { const z = M[i][0] * cos(an), h = (M[i][1][4] - OCCHIO) / z; if (h > alto) { alto = h; V.unshift([z, M[i][1]]); } } pro.push(V.at(-1)?.[0] ?? 1e9);
      for (const [z, s] of V) { const l = hypot(s[2] - s[0], s[3] - s[1]), lu = .74 + .26 * abs((s[2] - s[0]) / l * .86 + (s[3] - s[1]) / l * .5), n = min(.55, z / LONTANO * .6), c = s[5], T = ho - f * (s[4] - OCCHIO) / z, B = ho + f * OCCHIO / z, m = (v, k) => round(v * lu * (1 - n) + [206, 219, 218][k] * n); g.fillStyle = `rgb(${m(c[0], 0)},${m(c[1], 1)},${m(c[2], 2)})`; g.fillRect(X, T, P + .6, B - T); g.fillStyle = `rgba(60,42,28,${.3 * (1 - n)})`; const zo = f * .8 / z; g.fillRect(X, B - zo, P + .6, zo); g.fillRect(X, T, P + .6, max(1, f * .22 / z)); } }
    // gli spigoli dei palazzi, dove si vedono: aiutano a capire le forme
    g.fillStyle = '#5a402c66'; for (const s of this.S) { const d = hypot(s[0] - this.x, s[1] - this.y); if (d > 60 || d < .5) continue; const b = giro(atan2(s[1] - this.y, s[0] - this.x) - this.a); if (abs(b) > 1.2) continue; const X = cx + f * tan(b), z = d * cos(b); if (X < 0 || X > W || (pro[floor(X / P)] ?? 0) < z - .4 && (pro[floor(X / P) - 1] ?? 0) < z - .4) continue; const T = ho - f * (s[4] - OCCHIO) / z; g.fillRect(X - .6, T, 1.2, ho + f * OCCHIO / z - T); }
    for (const t of A) { const i = clamp(floor(t.X / P), 0, pro.length - 1); if (pro[i] < t.d || t.X < -200 || t.X > W + 200) continue; const u = f / t.d; g.fillStyle = '#5b4632'; g.fillRect(t.X - u * .13, ho - u * 2, u * .26, u * (2 + OCCHIO)); g.fillStyle = '#4f7d4bee'; for (const [a, b, r] of [[-.8, 2.9, 1.1], [.8, 3, 1.1], [0, 3.8, 1.4]]) { g.beginPath(); g.arc(t.X + a * u, ho - (b - .2) * u, r * u, 0, 7); g.fill(); } }
    // targhe, civici e insegne attaccati al muro: da lontano o di sbieco si vede che ci sono, ma non si leggono
    const occ = []; this.letti = []; for (const o of this.L) {
      const b = giro(o.an - this.a); if (abs(b) > 1.25) continue; const z = o.d * cos(b), X = cx + f * tan(b), u = f / z, Y = ho - (o.z - OCCHIO) * u; if (X < -60 || X > W + 60 || Y < y0 - 40 || Y > y1 + 40) continue;
      if (o.palo) { g.fillStyle = '#6b6f70'; g.fillRect(X - max(.6, u * .03), Y, max(1.2, u * .06), u * o.z); }
      const st = clamp(o.ob * 1.25, .16, 1), px = min(o.tipo === 'targa' ? 26 : 30, u * (o.tipo === 'targa' ? .3 : o.tipo === 'civico' ? .34 : .36)), legge = px >= 14 && st > (o.tipo === 'targa' ? .24 : .3), sx = legge ? max(.62, st) : st; let w, h; const r = (a, c) => { w = a * sx; h = c; return !occ.some(q => abs(q[0] - X) < (q[2] + w) / 2 && abs(q[1] - Y) < (q[3] + h) / 2) && occ.push([X, Y, w, h]); };
      if (o.tipo === 'targa') { const m = legge ? targa(g, o.t, 0, 0, px, { misura: 1, max: px * 10 }) : { w: u * 1.15, h: u * .62 }; if (!r(m.w, m.h)) continue; g.save(); g.translate(X, Y); g.scale(sx, 1); if (legge) { const k = m.w / 2 + 4; g.translate(-k, 0); targa(g, o.t, k, 0, px, { max: px * 10 }); this.letti.push(o); } else { g.fillStyle = '#f4efe4'; g.fillRect(-w / sx / 2, -h / 2, w / sx, h); g.strokeStyle = '#8f8674'; g.lineWidth = .8; g.strokeRect(-w / sx / 2, -h / 2, w / sx, h); } g.restore(); continue; }
      if (o.tipo === 'civico') { g.font = `700 ${px}px Body, sans-serif`; const a = legge ? g.measureText(o.t).width + px * .7 : u * .46; if (!r(a, legge ? px * 1.45 : u * .36)) continue; g.save(); g.translate(X, Y); g.scale(sx, 1); g.fillStyle = '#fbfaf5'; g.fillRect(-w / sx / 2, -h / 2, w / sx, h); g.strokeStyle = '#6d6250'; g.lineWidth = legge ? 1.2 : .6; g.strokeRect(-w / sx / 2, -h / 2, w / sx, h); if (legge) { text(g, o.t, 0, 1, px, '#26221c', 'center', 700); this.letti.push(o); } g.restore(); continue; }
      const p2 = min(px, 19), t = o.t.length > 24 ? o.t.slice(0, 23).trim() + '…' : o.t; g.font = `700 ${p2}px Body, sans-serif`; const a = legge ? g.measureText(t).width + p2 * 2.3 : max(9, u * .5); if (!r(a, legge ? p2 * 1.7 : max(9, u * .5))) continue; g.save(); g.translate(X, Y); g.scale(sx, 1); const lw = w / sx; g.fillStyle = '#14211ff0'; g.beginPath(); g.roundRect(-lw / 2, -h / 2, lw, h, h / 2.4); g.fill(); if (legge) { simbolo(g, o.k, -lw / 2 + p2 * .95, 0, p2 * .62); text(g, t, -lw / 2 + p2 * 1.8, .5, p2, '#f6ecd6', 'left', 700); this.letti.push(o); } else simbolo(g, o.k, 0, 0, h * .36); g.restore();
    }
    g.restore();
  }
}
