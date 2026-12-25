import { Base, C, NOTE, clamp, judge, text } from '../../js/base.js';
import { Tasti, quanti, zone, nero } from '../../js/tasti.js';
const D = [['kick', 'CASSA', C.red], ['snare', 'RULLANTE', C.yel], ['hat', 'PIATTO', C.sky]];
// ogni base: due battute in ottavi. K cassa, S rullante, H piatto; P1 piano facile, P2 completo [ottavo, nota]
const B = {
  rock: { n: 'Rock', v: 1, K: 'x...x...x..xx...', S: '..x...x...x...x.', H: 'xxxxxxxxxxxxxxxx', P1: [[0, 57], [8, 60]], P2: [[0, 57], [3, 60], [4, 62], [8, 64], [11, 62], [12, 60]] },
  ballata: { n: 'Ballata', v: .92, K: 'x.....x.x.....x.', S: '....x.......x...', H: 'x.x.x.x.x.x.x.x.', P1: [[0, 60], [8, 57]], P2: [[0, 60], [2, 64], [4, 67], [6, 64], [8, 57], [10, 60], [12, 64], [14, 60]] },
  disco: { n: 'Disco', v: 1.12, K: 'x.x.x.x.x.x.x.x.', S: '..x...x...x...x.', H: '.x.x.x.x.x.x.x.x', P1: [[0, 57], [8, 53]], P2: [[1, 57], [3, 60], [5, 64], [9, 53], [11, 57], [13, 60]] },
  funk: { n: 'Funk', v: 1, K: 'x..x....x..x..x.', S: '..x...x...x...x.', H: 'xxxxxxxxxxxxxxxx', P1: [[0, 52], [8, 55]], P2: [[0, 52], [1, 52], [3, 55], [6, 57], [8, 52], [11, 59], [14, 55]] },
};
export default class extends Base {
  constructor(api) {
    super(api); this.libero = api.opt.modo === 'libero'; this.fl = [0, 0, 0]; this.ev = []; this.held = new Map(); const g = api.opt.base || 'tutte'; this.basi = g === 'tutte' ? this.by(['rock', 'ballata'], ['rock', 'disco', 'ballata'], ['disco', 'funk', 'rock']) : [g];
    if (this.libero) { this.bpm = 92; this.reg = true; this.giro = Array.from({ length: 32 }, () => []); this.t0 = this.now + 1.2; this.passo = -1; this.K = new Tasti(this, { lo: 57, hi: 76, N: quanti(zone(this.W, this.H)[0][2]) }); return; }
    this.tappe = this.basi.flatMap(b => [[b, 'KS', 0, 'Solo tamburi'], [b, '', 1, 'Solo piano'], [b, 'K', 1, 'Piano e cassa'], [b, 'KS', 1, 'Piano, cassa e rullante'], [b, 'KS', 2, 'Tutto il giro'], ...(this.lv === 2 ? [[b, 'KSH', 2, 'Anche il piatto']] : [])]); this.k = 0; this.fallite = 0; this.pulite = 0; this.note = []; this.fine = 0; this.tappa(this.now + 1);
  }
  // prepara una tappa che comincia a t: quello che non suoni tu lo suona il telefono
  tappa(t) {
    const [b, dr, pi] = this.tappe[this.k], X = B[b]; this.X = X; const o = this.ot = 30 / (this.by(74, 88, 104) * X.v), att = 8; this.k0 = t; t += att * o; for (let i = 0; i < 4; i++) this.ev.push([t - (8 - i * 2) * o, 'click', i ? 84 : 91, .1, .8]);
    this.note = []; this.da = t; this.fine = t + 32 * o; const P = pi === 1 ? X.P1 : X.P2; this.toni = [...new Set(X.P2.map(x => x[1]))].sort((a, b) => a - b); this.mie = { K: dr.includes('K'), S: dr.includes('S'), H: dr.includes('H'), P: pi };
    for (let g = 0; g < 2; g++) for (let s = 0; s < 16; s++) { const q = t + (g * 16 + s) * o; ['K', 'S', 'H'].forEach((k, l) => { if (X[k][s] !== 'x') return; if (dr.includes(k)) this.note.push({ t: q, l, st: 0 }); else this.ev.push([q, D[l][0], 0, .2, l === 2 ? .3 : .55]); }); for (const [a, m] of X.P2) if (a === s && !pi) this.ev.push([q, 'piano', m, .35, .45]); if (pi) for (const [a, m] of P) if (a === s) this.note.push({ t: q, l: 3, m, st: 0 }); }
    this.total += this.note.length; this.ev.sort((a, b) => a[0] - b[0]);
  }
  esito() {
    const a = this.note.filter(n => n.st === 1).length / this.note.length; { const ok = a >= .8; if (ok) this.pulite++; else this.fallite++; const passa = ok || this.fallite >= 3; this.fx.say(ok ? 'TIENE' : passa ? 'ANDIAMO AVANTI' : 'DI NUOVO', this.W / 2, this.H * .5, ok ? C.mint : C.yel, 40); if (!passa) return this.tappa(this.fine); this.fallite = 0; }
    this.k++; if (this.k >= this.tappe.length) { const p = this.hits / Math.max(1, this.total), t = this.pulite / this.tappe.length; return this.end(p >= .92 && t === 1 ? 3 : p >= .78 && t >= .75 ? 2 : p >= .5 ? 1 : 0, [['Tappe superate', `${this.pulite} su ${this.tappe.length}`], ['Colpi presi', `${this.hits} su ${this.total}`], ['Serie migliore', this.maxCombo]]); } this.tappa(this.fine);
  }
  batti(l, p, x, y) { this.fl[l] = 1; this.play(D[l][0], 0, 0, .2, 1); if (this.libero) return this.segna(D[l][0], 0, p); this.colpo(n => n.l === l, p, x, y, D[l][2]); }
  suona(m, p, x, y) { if (this.libero) { this.play('piano', m, 0, .5, .85); return this.segna('piano', m, p); } const n = this.colpo(n => n.l === 3 && n.m === m, p, x, y, C.mint); this.play('piano', m, 0, .4, .85); return n; }
  colpo(f, p, x, y, col) { const v = this.note.filter(n => !n.st && Math.abs(n.t - p.t) < this.by(.17, .14, .11)), n = v.find(f); if (!n) { if (p.t > this.da - .2 && p.t < this.fine) this.combo = 0; return; } n.st = 1; this.good(judge(Math.min(.139, Math.abs(p.t - n.t) * .14 / this.by(.17, .14, .11))), x, y, col); }
  // ---- libero: quello che suoni entra nel giro
  segna(inst, m, p) { if (!this.reg || p.t < this.t0) return; const o = 15 / this.bpm, k = Math.round((p.t - this.t0) / o), c = this.giro[((k % 32) + 32) % 32]; if (!c.some(x => x[0] === inst && x[1] === m)) c.push([inst, m, k]); }
  lift(p) { this.K?.held.delete(p.id); this.held.delete(p.id); } cancel() { this.K?.held.clear(); this.held.clear(); }
  pad(x, y, w, h, su) { D.forEach(([, n, col], l) => { this.fl[l] = Math.max(0, this.fl[l] - this.dt * 6); const spento = su && !su[l]; this.btn(n, x + w * l / 3 + 3, y, w / 3 - 6, h, p => this.batti(l, p, x + w * (l + .5) / 3, y), { bg: this.fl[l] > .1 ? C.ink : spento ? C.mid : col, fg: spento ? C.dim : C.bg, px: Math.min(22, w / 18) }); }); }
  frame(now) {
    this.begin(now); const { g, W, H } = this, Z = zone(W, H); if (this.libero) { this.scena(now, Z); return this.fx.draw(g, now); } while (this.ev.length && this.ev[0][0] < now + .3) { const [t, i, m, d, v] = this.ev.shift(); if (t > now - .05) this.play(i, m, t + this.A.latency, d, v); } if (now > this.fine + .19) { this.esito(); if (this.over) return; }
    const see = this.by(2.4, 2, 1.7), [px, py, pw, ph] = Z[0], [dx, dy, dw, dh] = Z[1], kh = clamp(ph * .42, 84, 170), ky = py + ph - kh, bh = clamp(dh * .4, 80, 160), by = dy + dh - bh, T = this.toni, kw = pw / T.length;
    for (const [x, y, w, b, L] of [[px, py, pw, ky, T.length], [dx, dy, dw, by, 3]]) { g.fillStyle = C.deep; g.fillRect(x, y, w, b - y); g.fillStyle = C.up; for (let i = 1; i < L; i++) g.fillRect(x + w * i / L, y, 1, b - y); for (let i = 0; i < 40; i += 2) { const q = this.da + i * this.ot; if (q > now && q < now + see) { g.fillStyle = i % 8 ? C.up : C.mid; g.fillRect(x, b - (q - now) * (b - y) / see, w, 2); } } }
    for (const n of this.note) { if (!n.st && n.t < now - this.by(.17, .14, .11)) { n.st = 3; this.bad(); } if (n.st === 1 || n.t > now + see || n.t < now - .4) continue; const pi = n.l === 3, b = pi ? ky : by, a = pi ? py : dy, x = pi ? px + T.indexOf(n.m) * kw : dx + n.l * dw / 3, w = pi ? kw : dw / 3, y = b - (n.t - now) * (b - a) / see; if (y > b + 8) continue; g.fillStyle = n.st === 3 ? '#47605e' : pi ? C.mint : D[n.l][2]; g.beginPath(); g.roundRect(x + 4, y - 18, w - 8, 18, 7); g.fill(); }
    T.forEach((m, i) => { const x = px + i * kw, giu = [...this.held.values()].includes(m); g.fillStyle = !this.mie.P ? C.mid : giu ? C.sky : C.ink; g.beginPath(); g.roundRect(x + 1.5, ky, kw - 3, kh, [0, 0, 8, 8]); g.fill(); text(g, NOTE[m % 12], x + kw / 2, ky + kh - 20, Math.min(22, kw * .4), this.mie.P ? C.bg : C.dim); this.ui.push({ x, y: ky, w: kw, h: kh, fn: p => { this.held.set(p.id, m); this.suona(m, p, x + kw / 2, ky); } }); });
    this.pad(dx, by, dw, bh, [this.mie.K, this.mie.S, this.mie.H]); g.fillStyle = C.ink; g.fillRect(px, ky - 3, pw, 3); g.fillRect(dx, by - 3, dw, 3);
    this.hud(C.ink, this.mult > 1 ? '×' + this.mult : ''); const X = this.tappe[this.k]; if (X) { text(g, `${this.X.n} · tappa ${this.k + 1} di ${this.tappe.length}`, W / 2, 22, 15, C.dim, 'center', 700); if (now < this.da) this.say(X[3], py + (ky - py) * .5, 28); } this.fx.draw(g, now);
  }
  scena(now, Z) {
    const { g, W } = this, o = 15 / this.bpm, k = Math.floor((now + .12 - this.t0) / o); while (this.passo < k) { this.passo++; const t = this.t0 + this.passo * o; if (t < now - .1) continue; const s = this.passo % 32; if (s % 4 === 0) this.play('click', s % 16 ? 78 : 86, t + this.A.latency, .05, .35); for (const [i, m, nato] of this.giro[s]) if (nato !== this.passo) this.play(i, m, t + this.A.latency, .4, .7); }
    const [px, py, pw, ph] = Z[0], [dx, dy, dw, dh] = Z[1], kh = clamp(ph * .5, 84, 190), bh = clamp(dh * .42, 74, 170); this.K.draw(px, py + ph - kh, pw, kh, { nomi: 2, on: (m, p) => this.suona(m, p) }); this.pad(dx, dy + dh - bh, dw, bh);
    const gx = px, gy = py + 4, gw = pw, gh = ph - kh - 12; g.fillStyle = C.deep; g.fillRect(gx, gy, gw, gh); for (let i = 0; i < 32; i += 4) { g.fillStyle = i % 16 ? C.up : C.mid; g.fillRect(gx + gw * i / 32, gy, 1.5, gh); } this.giro.forEach((c, s) => c.forEach(([i, m]) => { const l = D.findIndex(d => d[0] === i), y = l >= 0 ? gy + gh * (.92 - l * .09) : gy + gh * (.64 - (m - 57) / 20 * .58); g.fillStyle = l >= 0 ? D[l][2] : C.mint; g.fillRect(gx + gw * s / 32 + 1, y - 4, gw / 32 - 2, 8); }));
    const f = (((now - this.t0) / o) % 32 + 32) % 32; g.fillStyle = C.ink; g.fillRect(gx + gw * f / 32, gy, 2, gh); text(g, `${this.bpm} al minuto`, W / 2, 24, 18, C.dim, 'center', 700);
    const by = dy + 4, h = Math.min(46, (dh - bh - 20) / 2), w = (dw - 12) / 3; this.btn(this.reg ? 'REGISTRA: SÌ' : 'REGISTRA: NO', dx, by, w * 1.4, h, () => { this.reg = !this.reg; }, { bg: this.reg ? C.red : C.mid, fg: C.ink, px: 16 }); this.btn('PIÙ LENTO', dx + w * 1.4 + 6, by, w * .8, h, () => this.tempo(-6), { px: 14 }); this.btn('PIÙ VELOCE', dx + w * 2.2 + 12, by, w * .8, h, () => this.tempo(6), { px: 14 });
    this.btn('CANCELLA I TAMBURI', dx, by + h + 8, dw / 2 - 3, h, () => this.giro.forEach((c, i) => { this.giro[i] = c.filter(x => x[0] === 'piano'); }), { px: 15, bg: C.mid, fg: C.ink }); this.btn('CANCELLA IL PIANO', dx + dw / 2 + 3, by + h + 8, dw / 2 - 3, h, () => this.giro.forEach((c, i) => { this.giro[i] = c.filter(x => x[0] !== 'piano'); }), { px: 15, bg: C.mid, fg: C.ink });
  }
  tempo(d) { const n = clamp(this.bpm + d, 56, 152), f = (this.now - this.t0) * this.bpm / n; this.t0 = this.now - f; this.bpm = n; }
  demo(now) {
    if (this.libero) { if (this.ready(now, 15 / this.bpm * 3)) { this.batti(this.r.int(0, 2), { t: now, id: 'd' }, 0, 0); if (this.K.a) this.K.tocca(this.r.pick([57, 60, 62, 64]), now); } return; }
    for (const n of this.note) if (!n.st && now >= n.t && now < n.t + .1) n.l === 3 ? this.suona(n.m, { t: now, id: 'd' }, 100, 300) : this.batti(n.l, { t: now, id: 'd' }, 100, 600);
  }
}
