// Portali in salvo: il mondo a passi fissi. Nessun disegno, nessun caso: stessi ordini negli stessi istanti, stesso risultato (si prova con node).
// Coordinate in puntini. y di una persona = la prima riga di terreno sotto i piedi. Materiali: 0 vuoto, 1 roccia, 2 duro, 3 legno, 4 si scava solo verso destra, 5 solo verso sinistra.
export const ALT = 14, CADUTA = 60, SCALINO = 6, ASSI = 14, PASSI = 17, MICCIA = 68, RAGGIO = 11;
export const MESTIERI = ['sale', 'telo', 'carica', 'ferma', 'gradini', 'avanti', 'obliquo', 'giu'];
const abs = Math.abs, min = Math.min, max = Math.max;
// rumore intero, uguale su ogni telefono
const h1 = n => { n = Math.imul(n ^ (n >>> 15), 0x2c1b3c6d); n = Math.imul(n ^ (n >>> 12), 0x297a2d39); return ((n ^ (n >>> 15)) >>> 0) / 4294967296; };
export const onda = (x, k, s) => { const q = x / s, i = Math.floor(q), f = q - i, u = f * f * (3 - 2 * f); return h1(i * 7919 + k * 104729) * (1 - u) + h1((i + 1) * 7919 + k * 104729) * u; };
const MAT = { s: 1, b: 1, h: 2, l: 3, d: 4, q: 5, x: 0 };
export function terreno(l) {
  const { W, H } = l, m = new Uint8Array(W * H); let k = 1; const metti = (x, y, v) => { if (x >= 0 && y >= 0 && x < W && y < H) m[y * W + x] = v; };
  for (const riga of l.terra.split(';')) {
    const [o, ...a] = riga.trim().split(/\s+/), n = a.map(Number); if (!o) continue; k++;
    if (o === 'k' || o === 'K') { const q = o === 'k' ? 's' : 'b'; m.set(terreno({ W, H, terra: `${q} 0 0 ${W} ${n[0]};${q} 0 0 14 ${H};${q} ${W - 14} 0 14 ${H}` })); }
    else if (o === 's') { const [x, y, w, h] = n; for (let i = x; i < x + w; i++) for (let j = y; j < y + h; j++) { const su = y + onda(i, k, 11) * 3, giu = y + h - onda(i, k + 50, 9) * 5, sx = x + onda(j, k + 99, 8) * 3, dx = x + w - onda(j, k + 33, 8) * 3; if (j >= su && (j < giu || y + h >= H) && (i >= sx || x <= 0) && (i < dx || x + w >= W)) metti(i, j, 1); } }
    else if (o === 'c') { const [x, y, r] = n; for (let i = -r; i <= r; i++) for (let j = -r; j <= r; j++) if (i * i + j * j <= r * r) metti(x + i, y + j, 0); }
    else if (o === 'p' || o === 'v') { const P = []; for (let i = 0; i < n.length; i += 2) P.push([n[i], n[i + 1]]); const ys = P.map(p => p[1]); for (let y = min(...ys); y <= max(...ys); y++) { const X = []; P.forEach(([x1, y1], i) => { const [x2, y2] = P[(i + 1) % P.length]; if ((y1 <= y) !== (y2 <= y)) X.push(x1 + (y - y1) * (x2 - x1) / (y2 - y1)); }); X.sort((p, q) => p - q); for (let i = 0; i + 1 < X.length; i += 2) for (let x = Math.ceil(X[i]); x < X[i + 1]; x++) metti(x, y, o === 'v' ? 0 : 1); } }
    else if (o === 'r') { const [x1, y1, x2, y2, sp] = n, d = x2 > x1 ? 1 : -1; for (let x = x1; x !== x2 + d; x += d) { const y = Math.round(y1 + (y2 - y1) * (x - x1) / (x2 - x1)); for (let j = 0; j < sp; j++) metti(x, y + j, 1); } }
    else { const [x, y, w, h] = n, v = MAT[o]; if (v === undefined) throw new Error('terreno: ' + riga); for (let i = x; i < x + w; i++) for (let j = y; j < y + h; j++) metti(i, j, v); }
  }
  return m;
}
export const pausaFra = r => Math.round(70 - .64 * r); // battute fra una persona e l'altra
let ultimo = ['', null]; const copia = l => { const k = l.W + '|' + l.terra; if (ultimo[0] !== k) ultimo = [k, terreno(l)]; return ultimo[1].slice(); };
export class Mondo {
  constructor(l) {
    this.l = l; this.W = l.W; this.H = l.H; this.m = copia(l); this.t = 0; this.P = []; this.salvi = 0; this.persi = 0; this.ritmo = l.r; this.scorte = {}; for (const k of MESTIERI) this.scorte[k] = l.s[k] || 0;
    this.cariche = []; this.trappole = (l.magli || []).map(([x, y]) => ({ x, y, t: 0 })); this.prossima = 36; this.log = []; this.note = []; this.sporco = []; this.guai = []; this.fine = false;
  }
  sol(x, y) { return y >= 0 && y < this.H && x >= 0 && x < this.W && this.m[y * this.W + x] > 0; }
  mat(x, y) { return y >= 0 && y < this.H && x >= 0 && x < this.W ? this.m[y * this.W + x] : 0; }
  // quanto è alto l'ostacolo in x per chi ha i piedi in y (0 = niente, SCALINO + 1 = muro): anche se sotto resta una fessura
  alto(x, y) { for (let k = SCALINO + 1; k > 0; k--) if (this.sol(x, y - k)) return k; return 0; }
  // si può togliere, scavando nel verso d (0 = in giù o con la carica)?
  molle(v, d) { return v === 1 || v === 3 || v === 4 && d >= 0 || v === 5 && d <= 0; }
  togli(x, y, d) { const i = y * this.W + x; if (x < 0 || y < 0 || x >= this.W || y >= this.H) return 0; const v = this.m[i]; if (!v || !this.molle(v, d)) return 0; this.m[i] = 0; return 1; }
  segna(x0, y0, x1, y1) { const s = this.sporco; const u = s[s.length - 1]; if (u && x0 <= u[2] + 6 && x1 >= u[0] - 6 && y0 <= u[3] + 6 && y1 >= u[1] - 6 && (u[2] - u[0]) < 40 && (u[3] - u[1]) < 40) { u[0] = min(u[0], x0); u[1] = min(u[1], y0); u[2] = max(u[2], x1); u[3] = max(u[3], y1); } else s.push([x0, y0, x1, y1]); }
  nota(k, p, o) { if (this.muto) return; this.note.push({ k, x: p.x, y: p.y, id: p.id, ...o }); if (this.note.length > 200) this.note.shift(); }
  get fuori() { return this.P.length; }
  get vivi() { return this.P.filter(p => !p.via).length; }
  // ---------- ordini
  // muro davanti entro n puntini, seguendo il terreno: distanza e materiale
  muro(p, n) { let y = p.y; for (let i = 1; i <= n; i++) { const x = p.x + p.d * i; if (x < 1 || x >= this.W - 1) return null; const a = this.alto(x, y); if (a) { if (a > SCALINO) return { i, v: this.mat(x, y - a) }; y -= a; } else { let k = 0; while (k < 4 && !this.sol(x, y + k)) k++; if (k >= 4) return null; y += k; } } return null; }
  puo(p, k) {
    if (!p || p.via || p.st === 'esce' || !(this.scorte[k] > 0)) return false; if (k === 'sale') return !p.sale && p.st !== 'ferma'; if (k === 'telo') return !p.telo && p.st !== 'ferma';
    if (p.st === 'cade' || p.st === 'sale' || p.st === 'issa' || p.st === 'terra') return false; if (k === 'carica') return !p.miccia; if (p.st === 'ferma') return false; if (p.st === k) return k === 'gradini' && p.n >= 4 && !p.ancora; // si può prenotare la rampa seguente prima che finisca questa
    if (k === 'ferma') return !this.P.some(q => q !== p && q.st === 'ferma' && !q.via && abs(q.x - p.x) < 9 && abs(q.y - p.y) < 9); if (k === 'gradini') return true;
    if (k === 'avanti') { if (p.av) return false; if (this.sol(p.x + p.d * 7, p.y - 6) && this.molle(this.mat(p.x + p.d * 7, p.y - 6), p.d)) return true; const w = this.muro(p, 34); return !!w && this.molle(w.v, p.d); }
    if (k === 'obliquo') return this.molle(this.mat(p.x + p.d * 2, p.y + 1), p.d) && this.molle(this.mat(p.x, p.y), 0); if (k === 'giu') return this.molle(this.mat(p.x, p.y), 0) && this.molle(this.mat(p.x, p.y + 1), 0); return false;
  }
  dai(id, k) {
    const p = this.P[id]; if (!this.puo(p, k)) return false; this.scorte[k]--; this.log.push([this.t, id, k]); this.nota('ordine', p, { che: k }); if (k === 'sale') { p.sale = 1; return true; } if (k === 'telo') { p.telo = 1; return true; }
    if (k === 'carica') { p.miccia = MICCIA; this.cariche.push({ x: p.x, y: p.y, t: MICCIA, id }); if (p.st === 'ferma') this.stato(p, 'cammina'); return true; }
    if (k === 'gradini' && p.st === k) { p.ancora = 1; return true; } p.av = p.ancora = 0; if (k === 'avanti' && !this.sol(p.x + p.d * 7, p.y - 6)) { p.av = 44; if (p.st !== 'cammina') this.stato(p, 'cammina'); return true; } this.stato(p, k); return true;
  }
  passoRitmo(r) { r = max(this.l.r, min(99, r)); if (r === this.ritmo) return; this.ritmo = r; const u = this.log[this.log.length - 1]; if (u && u[0] === this.t && u[1] === -1) u[2] = r; else this.log.push([this.t, -1, r]); }
  stato(p, s) { p.st = s; p.t = 0; if (s === 'gradini') p.n = 0; else p.ancora = 0; if (s === 'cade') { p.da = p.y; p.tela = 0; } }
  // ---------- una battuta
  passo() {
    if (this.fine) return; const l = this.l; this.t++;
    if (this.P.length < l.n && --this.prossima <= 0) { const i = this.P.length, [x, y, d = 1] = l.entrate[i % l.entrate.length], p = { id: i, x, y, d, st: 'cade', t: 0, da: y, n: 0, sale: 0, telo: 0, av: 0, miccia: 0, tela: 0, ancora: 0, via: 0, px: x, py: y }; this.P.push(p); this.prossima = pausaFra(this.ritmo); this.nota('entra', p); }
    this.fermi = this.P.filter(p => p.st === 'ferma' && !p.via); for (const q of this.trappole) if (q.t > 0) q.t--;
    for (const p of this.P) if (!p.via) { p.px = p.x; p.py = p.y; p.t++; if (p.miccia) p.miccia--; this.muovi(p); if (!p.via && p.st !== 'esce') this.luogo(p); }
    if (this.cariche.length) { for (const c of this.cariche) if (--c.t <= 0) this.scoppia(c); this.cariche = this.cariche.filter(c => c.t > 0); }
    // finita: nessuno in giro, tempo scaduto, oppure restano solo quelli che fermano e non c'è più modo di farli ripartire
    if (this.P.length >= l.n && !this.P.some(p => !p.via && !(p.st === 'ferma' && !this.scorte.carica && !this.cariche.length)) || this.t >= l.t * PASSI) this.fine = true;
  }
  scoppia(c) { const R = RAGGIO, x = c.x, y = c.y - 4; for (let i = -R; i <= R; i++) for (let j = -R; j <= R; j++) if (i * i + j * j <= R * R) this.togli(x + i, y + j, 0); this.segna(x - R, y - R, x + R, y + R); this.nota('scoppio', { x, y, id: c.id }); for (const p of this.P) if (!p.via && p.st !== 'esce' && abs(p.x - x) < R + 3 && abs(p.y - 6 - y) < R + 4) { p.av = 0; this.stato(p, this.sol(p.x, p.y) ? 'terra' : 'cade'); } }
  perdi(p, come) { p.via = 1; p.come = come; p.fineT = this.t; this.persi++; this.guai.push({ k: come, x: p.ux ?? p.x, y: p.uy ?? p.y, d: p.d, t: this.t, id: p.id, tx: p.x }); this.nota('perso', p, { come }); }
  luogo(p) {
    const l = this.l; if (p.y > this.H + 10) return this.perdi(p, 'vuoto'); for (const [t, x, y, w, h = 60] of l.acque || []) if (p.x >= x && p.x < x + w && p.y >= y + 6 && p.y < y + h) return this.perdi(p, t);
    if (p.st !== 'cade') { p.ux = p.x; p.uy = p.y; for (const [x, y] of l.uscite) if (abs(p.x - x) <= 2 && abs(p.y - y) <= 6 && p.st !== 'ferma') { p.d = 1; this.stato(p, 'esce'); this.nota('esce', p); return; } for (const q of this.trappole) if (q.t <= 0 && abs(p.x - q.x) <= 2 && abs(p.y - q.y) <= 8) { q.t = 58; q.id = p.id; this.nota('maglio', q); return this.perdi(p, 'maglio'); } }
  }
  gira(p) { p.d = -p.d; }
  muovi(p) {
    const s = p.st; if (s === 'cammina') return this.cammina(p);
    if (s === 'cade') { let v = 3; if (p.telo && p.y - p.da > 12) { p.tela++; v = p.t & 1 ? 1 : 2; } for (let i = 0; i < v; i++) { if (this.sol(p.x, p.y)) break; p.y++; } if (this.sol(p.x, p.y)) { const q = p.y - p.da; if (q > CADUTA && !p.telo) return this.perdi(p, 'caduta'); this.stato(p, 'cammina'); if (q > 20) this.nota('atterra', p); } return; }
    if (s === 'esce') { if (p.t >= 14) { p.via = 2; p.fineT = this.t; this.salvi++; this.nota('salvo', p); } return; }
    if (s === 'sale') { if (p.t % 2) return; if (this.sol(p.x, p.y - ALT + 1)) { this.gira(p); this.stato(p, 'cade'); if (!this.sol(p.x + p.d, p.y - 1)) p.x += p.d; return; } p.y--; if (!this.alto(p.x + p.d, p.y)) this.stato(p, 'issa'); return; }
    if (s === 'issa') { if (p.t >= 8) { p.x += p.d; this.stato(p, 'cammina'); } return; }
    if (!this.sol(p.x, p.y) && s !== 'giu') { p.av = 0; return this.stato(p, 'cade'); }
    if (s === 'terra') { if (p.t > 22) this.stato(p, 'cammina'); return; } if (s === 'ferma') return; if (s === 'finito') { if (p.t > 14) this.stato(p, 'cammina'); return; }
    if (s === 'gradini') {
      if (p.t === 6) { let c = 0; for (let i = 0; i < 6; i++) for (let j = 1; j >= 0; j--) { const x = p.x + p.d * i, y = p.y - j; if (y >= 0 && x >= 0 && x < this.W && !this.m[y * this.W + x]) { this.m[y * this.W + x] = 3; c++; } } if (c) this.segna(min(p.x, p.x + p.d * 5), p.y - 1, max(p.x, p.x + p.d * 5), p.y); this.nota('asse', p, { n: p.n }); return; }
      if (p.t >= 10) { p.n++; p.t = 0; const x = p.x + p.d * 2, y = p.y - 1; if (this.sol(p.x + p.d, y - 1) || this.sol(x, y - 1) || x < 3 || x > this.W - 4) { p.x += p.d; p.y = y; if (this.sol(p.x, p.y - 1)) { p.x -= p.d; } this.stato(p, 'cammina'); return; } if (this.sol(x, y - ALT + 2)) { p.y = y; this.gira(p); this.stato(p, 'cammina'); return; } p.x = x; p.y = y; if (p.n >= ASSI) { if (p.ancora) { p.ancora = 0; this.stato(p, 'gradini'); } else this.stato(p, 'finito'); } } return;
    }
    if (s === 'avanti') {
      if (p.t % 3) return; const d = p.d; for (let i = 1; i <= 8; i++) for (let j = 1; j <= 12; j++) if (this.mat(p.x + d * i, p.y - j) && !this.molle(this.mat(p.x + d * i, p.y - j), d)) { if (i > 3) break; this.nota('duro', p); this.gira(p); return this.stato(p, 'cammina'); }
      let c = 0; for (let i = 0; i <= 8; i++) { const q = i > 6 ? (i - 6) * 2 : 0; for (let j = 1 + (i > 7 ? 1 : 0); j <= ALT - q; j++) c += this.togli(p.x + d * i, p.y - j, d); } if (c) { this.segna(min(p.x, p.x + d * 8), p.y - ALT, max(p.x, p.x + d * 8), p.y); this.nota('scava', p, { q: c }); }
      const x = p.x + d; if (x < 3 || x > this.W - 4) { this.gira(p); return this.stato(p, 'cammina'); } if (!this.sol(x, p.y)) { let k = 1; while (k < 4 && !this.sol(x, p.y + k)) k++; if (k >= 4) { p.x = x; return this.stato(p, 'cade'); } p.y += k; } p.x = x; let resta = false; for (let i = 1; i <= 13 && !resta; i++) for (let j = 2; j <= 11; j++) if (this.sol(p.x + d * i, p.y - j)) { resta = true; break; } if (!resta) this.stato(p, 'cammina'); return;
    }
    if (s === 'obliquo') {
      if (p.t % 7) return; const d = p.d, x = p.x + d * 2, y = p.y + 1; for (let i = 0; i <= 7; i++) for (let j = -9; j <= 0; j++) { const v = this.mat(p.x + d * i, y + j - 1); if (v && !this.molle(v, d)) { this.nota('duro', p); this.gira(p); return this.stato(p, 'cammina'); } }
      if (this.mat(x, y) && !this.molle(this.mat(x, y), d)) { this.nota('duro', p); return this.stato(p, 'cammina'); }
      let c = 0; for (let i = -1; i <= 8; i++) { const q = i > 6 ? (i - 6) * 2 : 0; for (let j = 1 + (i > 7 ? 2 : 0); j <= ALT + 1 - q; j++) c += this.togli(p.x + d * i, (i < 2 ? p.y : y) - j, d); } if (c) { this.segna(min(p.x, p.x + d * 8) - 1, p.y - ALT, max(p.x, p.x + d * 8) + 1, y); this.nota('scava', p, { q: c }); }
      if (x < 3 || x > this.W - 4) { this.gira(p); return this.stato(p, 'cammina'); } p.x = x; p.y = y; if (!this.sol(x, y) && !this.sol(x, y + 1) && !this.sol(x, y + 2)) this.stato(p, 'cade'); else if (!this.sol(x, y)) { while (!this.sol(p.x, p.y)) p.y++; } return;
    }
    if (s === 'giu') {
      if (p.t % 5) return; let sotto = 0, duro = 0; for (let i = -4; i <= 4; i++) { const v = this.mat(p.x + i, p.y); if (v) { sotto++; if (!this.molle(v, 0)) duro++; } } if (!sotto) return this.stato(p, 'cade'); if (duro) { this.nota('duro', p); return this.stato(p, 'cammina'); }
      let c = 0; for (let i = -4; i <= 4; i++) c += this.togli(p.x + i, p.y, 0); this.segna(p.x - 4, p.y, p.x + 4, p.y + 1); this.nota('scava', p, { q: c }); p.y++;
    }
  }
  cammina(p) {
    const d = p.d; if (!this.sol(p.x, p.y)) { let k = 1; while (k < 4 && !this.sol(p.x, p.y + k)) k++; if (k < 4) p.y += k; else { p.av = 0; return this.stato(p, 'cade'); } }
    const x = p.x + d; if (x < 3 || x > this.W - 4) return this.gira(p); for (const b of this.fermi) if (abs(b.y - p.y) < 11 && (b.x - p.x) * d > 0 && abs(b.x - x) <= 5) return this.gira(p);
    if (p.av && --p.av >= 0 && this.sol(p.x + d * 3, p.y - 7) && this.sol(p.x + d * 3, p.y - 3)) { p.av = 0; return this.stato(p, 'avanti'); }
    const a = this.alto(x, p.y); if (a) { if (a > SCALINO) { if (p.av) { p.av = 0; return this.stato(p, 'avanti'); } if (p.sale) return this.stato(p, 'sale'); this.guai.push({ k: 'muro', x: p.x, y: p.y, d, t: this.t, id: p.id }); return this.gira(p); } p.x = x; p.y -= a; return; }
    p.x = x; let k = 0; while (k < 4 && !this.sol(x, p.y + k)) k++; if (k < 4) p.y += k; else { p.av = 0; this.stato(p, 'cade'); p.da = p.y; }
  }
  // impronta del mondo, per le prove
  impronta() { let h = this.t; for (const p of this.P) h = Math.imul(h ^ (p.x * 31 + p.y * 7 + p.via), 16777619); for (let i = 0; i < this.m.length; i += 7) h = Math.imul(h ^ this.m[i], 16777619); return h >>> 0; }
}
// rifà una partita da un registro [battuta, chi, che cosa], fino alla battuta data
export function rifai(l, log, fino = 1e9) { const w = new Mondo(l); w.muto = 1; let i = 0; while (!w.fine && w.t < fino) { while (i < log.length && log[i][0] <= w.t) { const [, id, k] = log[i++]; if (id < 0) w.passoRitmo(k); else w.dai(id, k); } w.passo(); } while (i < log.length && log[i][0] <= w.t && w.t <= fino) { const [, id, k] = log[i++]; if (id < 0) w.passoRitmo(k); else w.dai(id, k); } w.muto = 0; w.note = []; return w; }
