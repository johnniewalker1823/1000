// Un piccolo chip sonoro a tre voci, calcolato in memoria: ogni effetto si genera una volta e poi parte senza ritardo.
// Come il chip di allora: accumulatori a 24 bit, triangolo, dente di sega, impulso a larghezza variabile, rumore da un registro a 23 bit (prese 22 e 17), inviluppo a gradini con discesa a segmenti (soglie 93, 54, 26, 14, 6), modulazione ad anello, sincronia, filtro. I programmi dei suoni (suoni.js) scrivono i registri 60 volte al secondo.
export const CLOCK = 985248, HZ = 44100, SOPRA = 4, F = HZ * SOPRA, QUADRO = 1 / 60;
const PER = [9, 32, 63, 95, 149, 220, 267, 313, 392, 977, 1954, 3126, 3907, 11720, 19532, 31251], CPS = CLOCK / F, M24 = 16777216;
export const TRI = 1, SEGA = 2, IMP = 4, RUM = 8;
export const hz = f => f * M24 / F, nota = m => 440 * 2 ** ((m - 69) / 12);
const expo = v => v > 93 ? 1 : v > 54 ? 2 : v > 26 ? 4 : v > 14 ? 8 : v > 6 ? 16 : 30;
class Voce {
  constructor(i) { this.acc = 0; this.inc = 0; this.w = TRI; this.pw = 2048; this.ad = [0, 9]; this.sr = [0, 9]; this.gate = false; this.st = 2; this.env = 0; this.cnt = 0; this.ex = 0; this.lf = 0x7ffff8 ^ (i * 0x1357); this.ru = 0; this.vol = 1; this.anello = this.sinc = false; this.filtro = false; this.salito = false; }
  set(o) { if (o.f !== undefined) this.inc = hz(o.f); if (o.w !== undefined) this.w = o.w; if (o.pw !== undefined) this.pw = o.pw * 4096 | 0; if (o.adsr) { this.ad = o.adsr.slice(0, 2); this.sr = o.adsr.slice(2); } if (o.anello !== undefined) this.anello = o.anello; if (o.sinc !== undefined) this.sinc = o.sinc; if (o.filtro !== undefined) this.filtro = o.filtro; if (o.vol !== undefined) this.vol = o.vol; if (o.gate !== undefined && o.gate !== this.gate) { this.gate = o.gate; this.st = o.gate ? 0 : 2; } }
  inviluppo() {
    this.cnt += CPS; const p = PER[this.st === 0 ? this.ad[0] : this.st === 1 ? this.ad[1] : this.sr[1]]; if (this.cnt < p) return; this.cnt -= p; if (this.cnt > p) this.cnt = 0;
    if (this.st === 0) { if (++this.env >= 255) { this.env = 255; this.st = 1; } return; } if (++this.ex < expo(this.env)) return; this.ex = 0; if (this.st === 1 ? this.env > this.sr[0] * 17 : this.env > 0) this.env--;
  }
  passo() { const a = this.acc, n = a + this.inc; this.salito = false; this.acc = n % M24; if (((n / 524288) | 0) !== ((a / 524288) | 0) && ((n / 524288) & 1)) { const l = this.lf, b = ((l >> 22) ^ (l >> 17)) & 1; this.lf = ((l << 1) & 0x7fffff) | b; const q = this.lf; this.ru = ((q >> 20 & 1) << 7 | (q >> 18 & 1) << 6 | (q >> 14 & 1) << 5 | (q >> 11 & 1) << 4 | (q >> 9 & 1) << 3 | (q >> 5 & 1) << 2 | (q >> 2 & 1) << 1 | (q & 1)) / 127.5 - 1; } if (a < 8388608 && this.acc >= 8388608) this.salito = true; }
  onda(prima) { let s = 0, k = 0; const a = this.acc; if (this.w & TRI) { let u = a >= 8388608; if (this.anello) u = u !== prima.acc >= 8388608; const x = (a % 8388608) / 8388608; s += u ? 1 - 2 * x : 2 * x - 1; k++; } if (this.w & SEGA) { s += a / 8388608 - 1; k++; } if (this.w & IMP) { s += a / 4096 >= this.pw ? 1 : -1; k++; } if (this.w & RUM) { s += this.ru; k++; } return k ? s / k * this.env / 255 * this.vol : 0; }
}
export class Sid {
  constructor(prog, durata) { this.V = [0, 1, 2].map(i => new Voce(i)); this.prog = prog; this.n = 0; this.q = 0; this.fatti = 0; this.tot = Math.round(durata * HZ); this.lo = this.ba = 0; this.cut = .1; this.ris = 1; this.tipo = 'lp'; this.y = this.z = 0; }
  // filtro: { hz, ris (0-15), tipo }
  filtro(o) { if (o.hz) this.cut = 2 * Math.sin(Math.PI * Math.min(12000, o.hz) / F); if (o.ris !== undefined) this.ris = 1.4 - o.ris / 15 * 1.25; if (o.tipo) this.tipo = o.tipo; }
  rendi(quanti = this.tot) {
    const n = Math.min(quanti, this.tot - this.fatti), out = new Float32Array(n), V = this.V, passo = F * QUADRO;
    for (let i = 0; i < n; i++) { let s = 0; for (let j = 0; j < SOPRA; j++) {
      if (this.q <= 0) { this.prog(this.n++, V, this); this.q += passo; } this.q--;
      V[0].passo(); V[1].passo(); V[2].passo(); for (let k = 0; k < 3; k++) if (V[k].sinc && V[(k + 2) % 3].salito) V[k].acc = 0;
      let d = 0, f = 0; for (let k = 0; k < 3; k++) { const v = V[k]; v.inviluppo(); if (!v.env) continue; const o = v.onda(V[(k + 2) % 3]); if (v.filtro) f += o; else d += o; }
      this.lo += this.cut * this.ba; const hp = f - this.lo - this.ris * this.ba; this.ba += this.cut * hp; d += this.tipo === 'lp' ? this.lo : this.tipo === 'bp' ? this.ba : hp;
      this.y += (d - this.y) * .42; this.z += (this.y - this.z) * .42; s += this.z; }
      const r = this.tot - this.fatti - i; out[i] = Math.tanh(s / SOPRA * .55) * (r < 220 ? r / 220 : 1); }
    this.fatti += n; return out;
  }
  get finito() { return this.fatti >= this.tot; }
}
export class Suoni {
  constructor(A, S) { this.A = A; this.S = S; this.bus = A.bus(.95); this.B = new Map(); this.coda = Object.keys(S); this.viva = new Map(); }
  buf(k) { let b = this.B.get(k); if (!b && this.A.ctx) { const [d, p, v = 1] = this.S[k], x = new Sid(p, d).rendi(); if (v !== 1) for (let i = 0; i < x.length; i++) x[i] *= v; b = this.A.ctx.createBuffer(1, x.length, HZ); b.copyToChannel(x, 0); this.B.set(k, b); } return b; }
  // un pezzetto per immagine: a ogni giro al massimo tre centesimi di secondo di suono, così il disegno non si ferma mai
  prepara() { if (!this.A.ctx) return; if (!this.mezzo) { while (this.coda.length && this.B.has(this.coda[0])) this.coda.shift(); const k = this.coda.shift(); if (!k) return; const [d, p] = this.S[k]; this.mezzo = { k, s: new Sid(p, d), L: [] }; } const m = this.mezzo; m.L.push(m.s.rendi(1400)); if (!m.s.finito) return; this.mezzo = null; if (this.B.has(m.k)) return; const v = this.S[m.k][2] ?? 1, b = this.A.ctx.createBuffer(1, m.s.tot, HZ), c = b.getChannelData(0); let i = 0; for (const x of m.L) for (const q of x) c[i++] = q * v; this.B.set(m.k, b); }
  fa(k, vol = 1, alt = 1, pan = 0) {
    const c = this.A.ctx; if (!this.bus || !c || c.state !== 'running' || !this.S[k]) return; const ora = c.currentTime; if (ora - (this.viva.get(k) ?? -1) < .03) return; this.viva.set(k, ora);
    const s = c.createBufferSource(), g = c.createGain(); s.buffer = this.buf(k); s.playbackRate.value = alt; g.gain.value = vol; s.connect(g); if (pan && c.createStereoPanner) { const p = c.createStereoPanner(); p.pan.value = Math.max(-.7, Math.min(.7, pan)); g.connect(p); p.connect(this.bus); } else g.connect(this.bus); s.start();
  }
  // il brano si calcola a pezzi, un po' per immagine, e i pezzi si mettono in fila sull'orologio del suono
  brano(prog, durata) { this.zitto(); this.br = { s: new Sid(prog, durata), t: 0, g: this.A.bus(.55), L: [] }; }
  gira() { if (!this.br || (this.pari = !this.pari)) this.prepara(); const b = this.br, c = this.A.ctx; if (!b || !c || c.state !== 'running') return; if (b.s.finito) { if (c.currentTime > b.t + .2) this.zitto(); return; } if (b.t - c.currentTime > .8) return; const x = b.s.rendi(HZ * .05 | 0), f = c.createBuffer(1, x.length, HZ), n = c.createBufferSource(); f.copyToChannel(x, 0); n.buffer = f; n.connect(b.g); if (b.t < c.currentTime + .02) b.t = c.currentTime + .12; n.start(b.t); b.t += x.length / HZ; b.L.push(n); if (b.L.length > 24) b.L.shift(); }
  zitto() { const b = this.br; this.br = null; if (!b) return; for (const n of b.L) try { n.stop(); } catch { } b.g.disconnect(); }
  via() { this.zitto(); this.bus?.disconnect(); this.bus = null; this.B.clear(); }
}
