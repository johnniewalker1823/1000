// Il mondo: terreno a puntini che si scava, persone, colpi, scoppi, corda. Tutto puro e a passi fissi di 1/60 di secondo: stesso seme e stessi ordini, stesso risultato. Nessun disegno qui.
import { ARMI } from './armi.js';
export const G = 300, DT = 1 / 60, ALTO = 14, VPASSO = 44, SALVA = 190; const { abs, min, max, hypot, round, floor, ceil, sin, cos, atan2, sign, PI, sqrt } = Math;
// caso con stato salvabile
export class Caso { constructor(s) { this.s = s >>> 0; } n() { this.s = this.s + 0x6D2B79F5 | 0; let t = Math.imul(this.s ^ this.s >>> 15, 1 | this.s); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; } int(a, b) { return a + floor(this.n() * (b - a + 1)); } fra(a, b) { return a + this.n() * (b - a); } pick(l) { return l[floor(this.n() * l.length)]; } gauss() { return sqrt(-2 * Math.log(1 - this.n())) * cos(2 * PI * this.n()); } }
const TEN = [0, 1, .72, .9, 1.2, .8]; // quanto di uno scoppio arriva in ogni materiale: 1 terra, 2 pietra, 3 legno, 4 foglie, 5 tegole
export class Mondo {
  constructor({ W, H, m, retro, acqua, attrito = .6, seme = 1 }) { this.W = W; this.H = H; this.m = m; this.retro = retro; this.acqua = acqua; this.attrito = attrito; this.caso = new Caso(seme); this.vento = 0; this.P = []; this.C = []; this.O = []; this.note = []; this.sporco = []; this.log = []; this.t = 0; this.vis = new Int32Array(W * H); this.giro = 0; this.idc = 1; }
  sol(x, y) { return x >= 0 && x < this.W && y >= 0 && y < this.H ? this.m[(y | 0) * this.W + (x | 0)] : 0; }
  di(k, o) { this.note.push({ k, ...o }); }
  // ---------- terreno
  scava(x, y, r, muto) {
    x = round(x); y = round(y); this.log.push([x, y, r]); const { W, H, m } = this, R = ceil(r * 1.2), r2 = TEN.map(k => (r * k) ** 2); let tolto = 0, mat = 0;
    for (let j = max(0, y - R); j <= min(H - 1, y + R); j++) for (let i = max(0, x - R); i <= min(W - 1, x + R); i++) { const q = j * W + i, v = m[q]; const l = (i - x) ** 2 + (j - y) ** 2; if (v && l <= r2[v]) { m[q] = 0; tolto++; mat = v; } if (l <= r2[2] && this.retro) this.retro[q] = 0; }
    if (tolto) { this.sporco.push([x - R, y - R, x + R, y + R]); this.crolla(x, y, R + 1, muto); this.fondali(x, y, R + 1); for (const o of this.O) o.ferma = false; for (const c of this.C) c.ferma = false; } return [tolto, mat];
  }
  // i pezzi piccoli rimasti per aria cadono in briciole
  crolla(x, y, R, muto) {
    const { W, H, m, vis } = this, b0 = ++this.giro, LIM = 700; for (let a = 0; a < 200; a++) { const an = a * PI / 100; for (const rr of [R * .62, R * .78, R * .88, R]) { const i = round(x + cos(an) * rr), j = round(y + sin(an) * rr); if (i < 0 || j < 0 || i >= W || j >= H) continue; const q = j * W + i; if (!m[q] || vis[q] >= b0) continue; const id = ++this.giro, S = [q], T = []; vis[q] = id; let grande = false; while (S.length) { const z = S.pop(); T.push(z); if (T.length > LIM) { grande = true; break; } const zx = z % W, zy = z / W | 0; for (const [u, v] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) { const nx = zx + u, ny = zy + v; if (nx < 0 || ny < 0 || nx >= W) continue; if (ny >= H) { grande = true; continue; } const w = ny * W + nx; if (!m[w] || vis[w] === id) continue; if (vis[w] >= b0) { grande = true; continue; } vis[w] = id; S.push(w); } if (grande) break; }
      if (!grande) { let x0 = W, y0 = H, x1 = 0, y1 = 0, mt = 0; for (const z of T) { mt = m[z]; m[z] = 0; const zx = z % W, zy = z / W | 0; x0 = min(x0, zx); x1 = max(x1, zx); y0 = min(y0, zy); y1 = max(y1, zy); } this.sporco.push([x0, y0, x1, y1]); if (!muto && T.length > 12) this.di('crolla', { x: (x0 + x1) / 2, y: (y0 + y1) / 2, n: T.length, m: mt, l: x1 - x0 }); } } }
  }
  // i pezzi di fondo (muro o roccia dietro) che non toccano più niente non restano sospesi: solo disegno, la fisica non li conta
  fondali(x, y, R) {
    const { W, H, m, vis, retro } = this; if (!retro) return; const b0 = ++this.giro, x0 = max(0, x - R - 6), x1 = min(W - 1, x + R + 6), y0 = max(0, y - R - 6), y1 = min(H - 1, y + R + 6);
    for (let j = y0; j <= y1; j += 2) for (let i = x0; i <= x1; i++) { const q = j * W + i; if (!retro[q] || m[q] || vis[q] >= b0) continue; const id = ++this.giro, S = [q], T = []; vis[q] = id; let tiene = 0, grande = false; while (S.length) { const z = S.pop(); T.push(z); if (T.length > 6000) { grande = true; break; } const zx = z % W; for (const n of [zx ? z - 1 : -1, zx < W - 1 ? z + 1 : -1, z - W, z + W]) { if (n < 0 || n >= m.length) continue; if (m[n]) { tiene++; continue; } if (!retro[n] || vis[n] === id) continue; if (vis[n] >= b0) { grande = true; continue; } vis[n] = id; S.push(n); } }
      if (!grande && tiene < 3 + Math.sqrt(T.length) * .25) { let a = W, b = H, c = 0, d = 0; for (const z of T) { retro[z] = 0; const zx = z % W, zy = z / W | 0; a = min(a, zx); c = max(c, zx); b = min(b, zy); d = max(d, zy); } this.sporco.push([a, b, c, d]); } }
  }
  trave(x, y, a, muto) { const { W, H, m } = this; this.log.push([round(x), round(y), 'T', a]); x = round(x); y = round(y); const c = cos(a), s = sin(a), L = 24; for (let j = -L - 3; j <= L + 3; j++) for (let i = -L - 3; i <= L + 3; i++) { const u = i * c + j * s, v = -i * s + j * c; if (abs(u) <= L && abs(v) <= 2.6) { const X = x + i, Y = y + j; if (X >= 0 && X < W && Y >= 0 && Y < H && !m[Y * W + X]) m[Y * W + X] = 3; } } this.sporco.push([x - L - 3, y - L - 3, x + L + 3, y + L + 3]); if (!muto) this.di('trave', { x, y }); }
  puoTrave(x, y, a) { const c = cos(a), s = sin(a); for (const p of this.P) if (!p.via) for (const h of [0, 7, 13]) { const i = p.x - x, j = p.y - h - y, u = i * c + j * s, v = -i * s + j * c; if (abs(u) < 27 && abs(v) < 5) return false; } let n = 0; for (let u = -24; u <= 24; u += 3) if (this.sol(x + u * c, y + u * s)) n++; return n < 10 && y > 8 && y < this.acqua; }
  rifai(log) { for (const [x, y, r, a] of log) r === 'T' ? this.trave(x, y, a, 1) : this.scava(x, y, r, 1); this.sporco = []; this.note = []; }
  // verso fuori dal terreno, attorno a un punto
  normale(x, y, r = 4) { let a = 0, b = 0; for (let j = -r; j <= r; j++) for (let i = -r; i <= r; i++) if (i * i + j * j <= r * r + 1 && this.sol(x + i, y + j)) { a -= i; b -= j; } const l = hypot(a, b); return l < .01 ? [0, -1] : [a / l, b / l]; }
  tocca(x, y, r) { if (this.sol(x, y)) return true; for (let i = 0; i < 8; i++) if (this.sol(x + CX[i] * r, y + CY[i] * r)) return true; return false; }
  // ---------- persone: y è la riga su cui poggiano i piedi
  cabe(x, y) { x = round(x); y = round(y); for (let h = 1; h <= ALTO; h++) if (this.sol(x, y - h)) return false; for (let h = 5; h < ALTO; h += 2) if (this.sol(x - 2, y - h) || this.sol(x + 2, y - h)) return false; return true; }
  suolo(x, y) { x = round(x); y = round(y); return this.sol(x, y) || this.sol(x - 1, y) || this.sol(x + 1, y); }
  pendenza(x, y) { const q = d => { for (let h = -6; h <= 8; h++) if (this.sol(round(x) + d, round(y) + h)) return h; return 9; }; return (q(4) - q(-4)) / 8; }
  // un puntino di lato: 1 fatto, 0 fermo contro qualcosa, 2 vuoto davanti
  passetto(p, d, su = 3) { const x = p.x + d; for (let h = -su; h <= 4; h++) { const y = p.y + h; if (this.suolo(x, y) && this.cabe(x, y)) { p.x = x; p.y = y; p.fat = max(0, -h); return 1; } } if (this.cabe(x, p.y)) { p.x = x; return 2; } return 0; }
  cammina(p, d, dt = DT) { if (p.st !== 'fermo') return 0; p.d = d; p.res = (p.res || 0) + VPASSO * dt; let r = 1; while (p.res >= 1) { p.res -= 1; r = this.passetto(p, d); if (r === 0) { p.res = 0; return 0; } p.res -= (p.fat || 0) * .35; if (r === 2) { p.st = 'aria'; p.vx = d * 34; p.vy = 0; p.bot = 0; p.da0 = p.y; return 2; } } return r; }
  salta(p, d) { if (p.st !== 'fermo') return false; p.st = 'aria'; p.bot = 0; if (d) { p.d = d; p.vx = d * 74; p.vy = -132; } else { p.vx = 0; p.vy = -168; } if (!p.finto) this.di('salto', { x: p.x, y: p.y }); return true; }
  // dirige un poco chi è per aria di sua volontà
  aria(p, d) { if (p.st === 'aria' && !p.bot && d) { p.vx = max(-74, min(74, p.vx + d * 150 * DT)); p.d = d; } }
  uomo(p) {
    if (p.via) return; p.t = (p.t || 0) + 1; if (p.st === 'corda') return this.corda(p);
    if (p.st === 'fermo') { if (!this.suolo(p.x, p.y)) { for (let h = 1; h <= 3; h++) if (this.suolo(p.x, p.y + h)) { p.y += h; break; } if (!this.suolo(p.x, p.y)) { p.st = 'aria'; p.vx = p.vy = 0; p.bot = 0; } } else if (this.attrito < .3 && abs(this.pendenza(p.x, p.y)) > 1.15) { p.st = 'scivola'; p.vx = 0; p.bot = 1; } }
    else if (p.st === 'aria') {
      p.vy = min(700, p.vy + G * DT); const n = max(1, ceil(max(abs(p.vx), abs(p.vy)) * DT)); let dx = p.vx * DT / n; const dy = p.vy * DT / n; for (let i = 0; i < n && p.st === 'aria'; i++) {
        if (p.vx) { if (this.cabe(p.x + dx, p.y)) p.x += dx; else if (p.vy > -40 && this.cabe(p.x + dx, p.y - 3)) { p.x += dx; p.y -= 3; } else { if (p.bot && abs(p.vx) > 60 && !p.finto) this.di('urto', { x: p.x, y: p.y - 7, v: abs(p.vx) }); if (p.bot) { if (abs(p.vx) > 12) { p.vx *= -.4; break; } p.vx = dx = 0; } /* incastrato di spalle: cade diritto */ } }
        if (p.vy > 0) { if (this.suolo(p.x, p.y + dy)) { this.atterra(p); break; } p.y += dy; } else if (this.cabe(p.x, p.y + dy)) p.y += dy; else { p.vy *= p.bot ? -.3 : 0; break; }
      }
    } else if (p.st === 'scivola') {
      const s = this.pendenza(p.x, p.y), k = this.attrito, a = G * s / (1 + s * s) * .9, v0 = p.vx; p.vx += a * DT; const f = G * k * 1.5 / sqrt(1 + s * s) * DT; p.vx = abs(p.vx) <= f ? 0 : p.vx - sign(p.vx) * f; p.res = (p.res || 0) + abs(p.vx) * DT; while (p.res >= 1 && p.st === 'scivola') { p.res -= 1; const r = this.passetto(p, sign(p.vx), 2); if (r === 0) { p.vx *= -.3; p.res = 0; break; } if (r === 2) { p.st = 'aria'; p.vy = 20; p.da0 = p.y; } }
      if (p.st === 'scivola' && !this.suolo(p.x, p.y)) p.st = 'aria'; if (p.st === 'scivola' && abs(p.vx) < 7 && (abs(a) * DT <= f || abs(v0) < 1 && (p.fs = (p.fs || 0) + 1) > 40)) { p.st = 'fermo'; p.vx = p.vy = 0; p.bot = 0; p.fs = 0; }
    }
    if (p.y - 5 > this.acqua) { p.via = 'acqua'; p.vx = p.vy = 0; if (!p.finto) { p.hp = 0; p.da = 0; this.di('annega', { x: p.x, y: this.acqua, id: p.id }); } }
  }
  atterra(p) { let y = round(p.y); while (this.suolo(p.x, y - 1) && this.cabe(p.x, y - 1) && y > p.y - 4) y--; while (!this.suolo(p.x, y) && y < p.y + 5) y++; p.y = y; const v = p.vy, m = v > SALVA ? ceil((v - SALVA) * .24) : 0; p.cad = m; if (!p.finto) { this.di('atterra', { x: p.x, y: p.y, v, id: p.id }); if (m) this.male(p, m, p.x, p.y); } if (p.bot && v > 130) { p.vy = -v * .3; p.vx *= .72; p.y -= 1; } else if (p.bot || this.attrito < .3 && abs(p.vx) > 20) { p.st = 'scivola'; p.bot = 1; p.vx += this.pendenza(p.x, p.y) * v * .3; p.vy = 0; } else { p.st = 'fermo'; p.vx = p.vy = 0; } }
  male(p, n, x, y) { if (p.via || n <= 0) return; p.da = (p.da || 0) + n; p.colp = this.t; this.di('male', { id: p.id, n, x: p.x, y: p.y - 16 }); }
  // ---------- corda: un pendolo che si avvolge attorno agli spigoli
  lancia(p, e) { const a = p.d > 0 ? -e : PI + e, L = ARMI.rampino.lungo; let x = p.x, y = p.y - 9; for (let l = 0; l < L; l++) { x += cos(a); y += sin(a); if (l > 5 && this.sol(x, y)) { p.st = 'corda'; p.bot = 0; p.K = [[x, y]]; p.L = l + 1; const an = atan2(p.x - x, p.y - 9 - y); p.th = an; p.om = 0; this.di('gancio', { x, y }); return true; } } this.di('gancioNo', { x, y }); return false; }
  libero(x0, y0, x1, y1) { const l = hypot(x1 - x0, y1 - y0), n = ceil(l); for (let i = 3; i < n - 2; i++) if (this.sol(x0 + (x1 - x0) * i / n, y0 + (y1 - y0) * i / n)) return i; return 0; }
  corda(p) {
    const K = p.K, c = K.at(-1), di = p.dir || 0, su = p.su || 0; p.om += (-(G / max(14, p.L)) * sin(p.th) + di * 2.4 * cos(p.th) * 60 / max(30, p.L) * (60 / 60)) * DT; p.om *= .997; const mo = 330 / max(20, p.L); p.om = max(-mo, min(mo, p.om)); let L = max(12, min(ARMI.rampino.lungo, p.L - su * 62 * DT)); const pr = (th, l) => [c[0] + sin(th) * l, c[1] + cos(th) * l + 9];
    let [x, y] = pr(p.th, L); if (L !== p.L && this.cabe(x, y)) { if (su > 0) p.om *= 1 + (p.L - L) / p.L * .9; p.L = L; } const n = max(1, ceil(abs(p.om) * p.L * DT)); for (let i = 0; i < n; i++) { const th = p.th + p.om * DT / n; [x, y] = pr(th, p.L); if (this.cabe(x, y)) { p.th = th; p.x = x; p.y = y; } else { if (abs(p.om) * p.L > 50) this.di('urto', { x: p.x, y: p.y - 7, v: 60 }); p.om *= -.45; break; } } if (di) p.d = di;
    const hx = p.x, hy = p.y - 9, i = this.libero(hx, hy, c[0], c[1]), l = p.L, vt = p.om * p.L; if (i && l > 22 && K.length < 9) { const f = i / ceil(hypot(c[0] - hx, c[1] - hy)), qx = hx + (c[0] - hx) * f, qy = hy + (c[1] - hy) * f, r = hypot(qx - hx, qy - hy); if (r > 10 && hypot(qx - c[0], qy - c[1]) > 5) { K.push([qx, qy, sign(p.om) || 1]); p.L = r; p.th = atan2(hx - qx, hy - qy); p.om = vt / r; } }
    else if (K.length > 1) { const b = K.at(-2); if ((c[2] || 1) * p.om < 0 && !this.libero(hx, hy, b[0], b[1])) { K.pop(); p.L = hypot(b[0] - hx, b[1] - hy); p.th = atan2(hx - b[0], hy - b[1]); p.om = vt / p.L; } }
    if (p.y - 5 > this.acqua) { p.via = 'acqua'; p.hp = 0; this.di('annega', { x: p.x, y: this.acqua, id: p.id }); }
  }
  lascia(p) { if (p.st !== 'corda') return; const v = p.om * p.L; p.st = 'aria'; p.bot = 0; p.vx = cos(p.th) * v; p.vy = -sin(p.th) * v - 30; p.K = null; this.di('lascia', { x: p.x, y: p.y }); }
  // ---------- colpi. nuovo() prepara, vola() fa un passo e dice dove finisce: lo usano anche gli avversari per immaginare il tiro
  bocca(p, e, d = p.d) { const x = p.x + d * cos(e) * 7, y = p.y - 8 - sin(e) * 7; return this.sol(x, y) ? [p.x, p.y - 8] : [x, y]; }
  nuovo(k, p, e, f, miccia = 3, d = p.d) { const A = ARMI[k], [x, y] = this.bocca(p, e, d), v = A.v * (A.tipo === 'dritto' ? 1 : f); return { k, x, y, vx: d * cos(e) * v, vy: -sin(e) * v, t: 0, di: p.id, r: 2.2, m: A.miccia ? miccia : 0 }; }
  vola(c, vento = this.vento) {
    const A = ARMI[c.k] || c.A; c.t += DT; c.vx += vento * A.wk * DT; c.vy += G * A.gk * DT; const v = max(abs(c.vx), abs(c.vy)) * DT, n = max(1, ceil(v / 1.4)), dx = c.vx * DT / n, dy = c.vy * DT / n, P = this.P; let vic = null;
    for (const p of P) if (!p.via && (p.id !== c.di || c.t > .3) && abs(p.x - c.x) < v + 9 && abs(p.y - 7 - c.y) < v + 12) (vic ||= []).push(p);
    for (let i = 0; i < n; i++) { c.x += dx; c.y += dy; if (this.sol(c.x, c.y)) return 'terra'; if (vic) for (const p of vic) if (abs(p.x - c.x) < 4.6 && c.y > p.y - 15 && c.y < p.y + 1) { c.preso = p; return 'uomo'; } if (c.y > this.acqua) return 'acqua'; }
    if (c.x < -260 || c.x > this.W + 260) return 'fuori'; return null;
  }
  // corpo tondo che rimbalza e si ferma: granate, mine, barili, casse
  rimbalza(c, A, vento = this.vento) {
    if (c.ferma) { if (this.tocca(c.x, c.y + 1.5, c.r)) return; c.ferma = false; c.fq = 0; }
    // chi trema nello stesso punto (incastrato in una fessura) si ferma lì
    if (c.ax === undefined || abs(c.x - c.ax) + abs(c.y - c.ay) > 1.6) { c.ax = c.x; c.ay = c.y; c.fq = 0; } else if (++c.fq > 45) { c.ferma = true; c.vx = c.vy = 0; if (!this.tocca(c.x, c.y + 1.5, c.r)) c.ax = undefined; return; }
    c.vx += vento * (A.wk || 0) * DT; c.vy += G * DT; const n = max(1, ceil(max(abs(c.vx), abs(c.vy)) * DT)); let dt = DT / n;
    for (let i = 0; i < n; i++) { const x = c.x + c.vx * dt, y = c.y + c.vy * dt; if (!this.tocca(x, y, c.r)) { c.x = x; c.y = y; continue; } const [a, b] = this.normale(x, y, 5), vn = c.vx * a + c.vy * b; if (vn < 0) { const tx = c.vx - vn * a, ty = c.vy - vn * b, e = vn < -30 ? A.rim : 0, at = 1 - (vn < -30 ? A.att : min(.9, A.att * .22 * (this.attrito < .3 ? .3 : 1))); c.vx = tx * at - vn * a * e; c.vy = ty * at - vn * b * e; if (vn < -45) { c.urti = (c.urti || 0) + 1; if (!c.finto) this.di('rimbalzo', { x, y, v: -vn, o: c.k }); } } c.x += a * .35; c.y += b * .35; if (this.tocca(c.x, c.y, c.r - .7)) { c.x += a; c.y += b; } if (hypot(c.vx, c.vy) < 11 && b < -.55) { c.ferma = true; c.vx = c.vy = 0; return; } }
  }
  // ---------- scoppi
  quanto(x, y, r, d, p) { const l = max(0, hypot(p.x - x, p.y - 7 - y) - 4), R = r * 1.75 + 4; return l >= R ? 0 : min(1, (1 - l / R) * 1.18); }
  spingi(p, x, y, r, k, sp) { let a = p.x - x, b = p.y - 7 - y - r * .4; const l = hypot(a, b) || 1; if (l < 1) { a = 0; b = -1; } const v = sp * (.25 + .65 * k); if (p.st === 'corda') p.K = null; if (p.st !== 'aria') p.vx = p.vy = 0; p.st = 'aria'; p.bot = 1; p.vx += a / l * v; p.vy += b / l * v; p.y -= 1; if (!this.cabe(p.x, p.y)) p.y += 1; }
  scoppio(x, y, k, o = {}) {
    const A = ARMI[k] || o.A, { r, d, sp } = A; const nota = { k: 'scoppio', x, y, r, d, arma: k }; this.note.push(nota); const [tolto, mat] = this.scava(x, y, r, false); nota.mat = tolto ? mat : 0; nota.tolto = tolto;
    for (const p of this.P) { if (p.via) continue; const q = this.quanto(x, y, r, d, p); if (q <= 0) continue; this.male(p, round(d * q), x, y); this.spingi(p, x, y, r, q, sp); }
    for (const b of this.O) { if (b.via) continue; const l = hypot(b.x - x, b.y - y); if (b.k === 'polvere' && l < r * 1.5 + 5 && !b.acc) { b.acc = this.caso.int(7, 16); } else if (b.k === 'mina' && l < r * 1.6 + 6) { if (l < r) b.scatta = min(b.scatta ?? 99, 12); this.sposta(b, x, y, 150 * (1 - l / (r * 2 + 8))); } else if (b.k === 'cassa' && l < r + 3) { b.via = 1; this.di('rotta', { x: b.x, y: b.y }); } else if (b.k === 'barile' && l < r + 6) b.t = min(b.t, 10); }
    for (const c of this.C) if (c.m && !c.via) { const l = hypot(c.x - x, c.y - y); if (l < r * 1.6) this.sposta(c, x, y, 140 * (1 - l / (r * 2))); }
  }
  sposta(b, x, y, v) { const a = b.x - x, c = b.y - y - 6, l = hypot(a, c) || 1; b.ferma = false; b.vx = (b.vx || 0) + a / l * v; b.vy = (b.vy || 0) + c / l * v; }
  fiamme(x, y, n, vx = 0, vy = 0) { for (let i = 0; i < n; i++) { const a = -PI * this.caso.n(), v = this.caso.fra(20, 105); this.C.push({ k: 'fiamma', x, y: y - 2, vx: cos(a) * v + vx * .12, vy: sin(a) * v * .9, t: 0, dura: this.caso.fra(1.5, 2.6), id: this.idc++ }); } }
  // ---------- un passo di tutto
  passo() {
    this.t++; for (const p of this.P) this.uomo(p);
    const nuovi = this.C; this.C = []; for (const c of nuovi) {
      if (c.k === 'fiamma') { c.t += DT; if (!c.giu) { c.vx += this.vento * .5 * DT; c.vy += G * .7 * DT; c.vx *= .992; const nx = c.x + c.vx * DT, ny = c.y + c.vy * DT; if (this.sol(nx, ny)) { if (!this.sol(c.x + sign(c.vx), c.y + 1)) { c.x += sign(c.vx) * .7; c.y += .7; } else if (!this.sol(c.x, ny)) c.y = ny; else if (!this.sol(c.x + 1, c.y + 1)) { c.x++; c.y++; } else if (!this.sol(c.x - 1, c.y + 1)) { c.x--; c.y++; } else c.giu = 1; c.vx *= .6; c.vy = min(c.vy, 40); } else { c.x = nx; c.y = ny; } } else if (!this.sol(c.x, c.y + 1)) { c.giu = 0; c.vx = c.vy = 0; }
        if (c.y > this.acqua) { this.di('sfrigola', { x: c.x, y: this.acqua }); continue; } if (c.t > c.dura) { if (c.giu && this.caso.n() < .6) this.scava(c.x, c.y + 1, 3, 1); continue; } this.C.push(c); continue; }
      const A = ARMI[c.k] || c.A; if (c.m) { c.t += DT; this.rimbalza(c, A); if (c.y > this.acqua) { this.di('tuffo', { x: c.x, y: this.acqua }); continue; } if (c.x < -260 || c.x > this.W + 260) continue; if (c.t >= c.m) { this.scoppio(c.x, c.y, c.k); continue; } this.C.push(c); continue; }
      const e = this.vola(c); if (!e) { this.C.push(c); continue; } if (e === 'acqua') { this.di('tuffo', { x: c.x, y: this.acqua, g: 1 }); continue; } if (e === 'fuori') continue; const v = hypot(c.vx, c.vy) || 1;
      if (c.k === 'fucile') { this.di('palla', { x: c.x, y: c.y, chi: c.preso?.id }); if (c.preso) { const p = c.preso; this.male(p, A.d, c.x, c.y); if (p.st !== 'aria') p.vx = p.vy = 0; p.st = 'aria'; p.bot = 1; p.vx += c.vx / v * A.sp; p.vy += c.vy / v * A.sp - 45; p.y -= 1; } this.scava(c.x, c.y, c.preso ? 2 : A.r, 0); for (const b of this.O) if (b.k === 'polvere' && !b.via && !b.acc && hypot(b.x - c.x, b.y - c.y) < 10) b.acc = 6; continue; }
      this.scoppio(c.x, c.y, c.k, c); if (A.figli) for (let i = 0; i < A.figli; i++) { const a = -PI / 2 + (i - (A.figli - 1) / 2) * .42 + this.caso.fra(-.09, .09), s = this.caso.fra(105, 150); this.C.push({ k: 'pezzo', A: PEZZO, x: c.x, y: c.y - 3, vx: cos(a) * s, vy: sin(a) * s, t: 0, r: 1.6, id: this.idc++ }); } if (A.fiamme) this.fiamme(c.x - c.vx / v * 3, c.y - c.vy / v * 3, A.fiamme, c.vx, c.vy);
    }
    // chi sta nel fuoco si brucia, ma non più di una volta ogni sei passi
    if (this.t % 6 === 0 && this.C.length) { for (const p of this.P) { if (p.via) continue; let n = 0; for (const c of this.C) if (c.k === 'fiamma' && abs(c.x - p.x) < 6 && c.y > p.y - 15 && c.y < p.y + 3) n++; if (n) { this.male(p, min(4, 1 + (n >> 1)), p.x, p.y); p.fuoco = this.t; if (p.st === 'fermo' && this.caso.n() < .3) { p.st = 'aria'; p.bot = 0; p.vy = -60; p.vx = 0; } } } for (const b of this.O) if (b.k === 'polvere' && !b.via && !b.acc && this.C.some(c => c.k === 'fiamma' && abs(c.x - b.x) < 6 && abs(c.y - b.y) < 9)) b.acc = 20; }
    for (const b of this.O) { if (b.via) continue; if (b.k === 'cassa' && b.telo) { b.y += 46 * DT; b.x += this.vento * .1 * DT; if (this.tocca(b.x, b.y + 1, b.r)) { b.telo = 0; b.vx = b.vy = 0; this.di('posata', { x: b.x, y: b.y }); } } else this.rimbalza(b, OGG[b.k] || OGG.cassa); if (b.y > this.acqua + 3 || b.x < -200 || b.x > this.W + 200) { b.via = 1; this.di('tuffo', { x: b.x, y: this.acqua, g: 1 }); continue; }
      if (b.k === 'barile') { if (--b.t <= 0) { b.via = 1; this.scoppio(b.x, b.y, 'barile'); } } else if (b.k === 'polvere') { if (b.acc && --b.acc <= 0) { b.via = 1; this.scoppio(b.x, b.y, 'polvere', { A: POLV }); this.fiamme(b.x, b.y - 4, 7); } }
      else if (b.k === 'mina') { if (b.sic > 0) b.sic--; else if (b.scatta === undefined) { for (const p of this.P) if (!p.via && hypot(p.x - b.x, p.y - 5 - b.y) < 17) { b.scatta = 75; this.di('scatta', { x: b.x, y: b.y }); break; } } if (b.scatta !== undefined && --b.scatta <= 0) { b.via = 1; this.scoppio(b.x, b.y, 'mina'); } }
      else if (b.k === 'cassa') for (const p of this.P) if (!p.via && abs(p.x - b.x) < 9 && abs(p.y - 6 - b.y) < 13) { b.via = 1; this.di('presa', { x: b.x, y: b.y, id: p.id, c: b.c }); break; } }
    if (this.O.some(b => b.via)) this.O = this.O.filter(b => !b.via);
  }
  metti(k, x, y, o = {}) { const b = { k, x, y, vx: 0, vy: 0, r: k === 'mina' ? 2.6 : 4.6, id: this.idc++, ...o }; this.O.push(b); return b; }
  // tutto fermo? (le mine posate non contano, quelle scattate sì)
  quieto() { return !this.C.length && this.P.every(p => p.via || p.st === 'fermo') && this.O.every(b => b.ferma && !(b.k === 'barile') && !b.acc && b.scatta === undefined); }
}
const CX = [], CY = []; for (let i = 0; i < 8; i++) { CX.push(cos(i * PI / 4)); CY.push(sin(i * PI / 4)); }
export const PEZZO = { r: 12, d: 21, sp: 120, wk: .5, gk: 1, n: 'pezzo' }, POLV = { r: 27, d: 46, sp: 230 }, OGG = { mina: { rim: .3, att: .4 }, barile: { rim: .12, att: .6 }, polvere: { rim: .12, att: .6 }, cassa: { rim: .15, att: .6 } };
