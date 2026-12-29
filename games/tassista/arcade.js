// La guida con le frecce: l'auto tiene la strada da sola, una freccia toccata prima di un incrocio decide dove svoltare, il freno ferma. Senza disegno, così si prova con node (tassista/prova.mjs).
import { giro } from './mappa.js';
import { TAXI } from './guida.js';
const { min, max, abs, hypot, cos, sin, atan, atan2, sqrt, sign } = Math;
export const LONTANO = 34; // da quanti metri prima dell'incrocio la freccia vale per quello
export class Arcade {
  constructor(C, T) { Object.assign(this, { C, T, scelta: null, voglio: 0, k0: 0, libero: false, st: 0, chiede: '', chiave: '' }); }
  // tutte le strade per auto che escono dal nodo, tranne quella da cui si arriva
  bivi(z) { const C = this.C, si = new Set(C.uscite(z)); return [...C.archi(C.al(z))].filter(o => o >> 1 !== z >> 1 && C.ver[o >> 1]).map(o => ({ o, c: C.curva(z, o), si: si.has(o) })); }
  // dove si va senza dire niente: dritto, se c'è un dritto
  dritto(z) { const C = this.C, B = this.bivi(z).filter(b => b.si); if (B.length < 2) return B[0] || null; const v = C.via(z >> 1), k = b => abs(b.c) - (v && C.via(b.o >> 1) === v ? .25 : 0); B.sort((a, b) => k(a) - k(b)); return abs(B[0].c) < .85 ? B[0] : null; }
  seguente(z) { if (this.scelta?.z === z) return this.scelta.o; return this.dritto(z)?.o ?? null; }
  // dove si è: sulla strada che si sta seguendo. La via più vicina (G.z), in mezzo a un incrocio, può essere per un attimo quella accanto
  qui(G) { return this.pos || { z: G.z, s: G.s }; }
  // le svolte possibili da quella parte, dalla più vicina: ogni altro tocco passa alla seguente. Se in un incrocio c'è solo un divieto si può andare anche lì: lo dice il cartello
  svolte(dir, G) {
    const C = this.C, T = this.T, R = [], q = this.qui(G); let z = q.z, d = C.len[z >> 1] - q.s; for (let i = 0; i < 12 && d < LONTANO + G.v * 1.2; i++) {
      const c0 = this.dritto(z)?.c ?? 0, B = this.bivi(z).filter(b => (b.c - c0) * dir > (b.si ? .12 : .3) && abs(b.c) < 2.75), L = B.filter(b => b.si); if (i || d - T.soglia(z) > -2.5) for (const b of (L.length ? L : B).sort((a, b) => abs(abs(a.c) - 1.5) - abs(abs(b.c) - 1.5))) R.push({ z, o: b.o, dir, d, si: b.si });
      const o = this.dritto(z)?.o ?? null; if (o === null) break; z = o; d += C.len[z >> 1]; }
    if (R.length && !R[0].si) { const v = R.find(r => r.si && r.d - R[0].d < 22); if (v) { R.splice(R.indexOf(v), 1); R.unshift(v); } } return R; // carreggiate separate: si gira nella seconda
  }
  scegli(dir, G) { const R = this.svolte(dir, G); if (!R.length) return false; const i = this.scelta?.dir === dir ? R.findIndex(r => r.z === this.scelta.z && r.o === this.scelta.o) + 1 : 0; this.scelta = R[i % R.length]; this.chiave = ''; return true; }
  piano(G) {
    const C = this.C, q = this.qui(G), A = [q.z]; let d = C.len[q.z >> 1] - q.s; this.fine = ''; while (d < 70 && A.length < 24) { const o = this.seguente(A[A.length - 1]); if (o === null) { this.fine = this.bivi(A[A.length - 1]).some(b => b.si) ? 'bivio' : 'cieco'; break; } A.push(o); d += C.len[o >> 1]; }
    this.A = A; this.P = this.T.tracciato(A, max(0, q.s - 4)); this.fatta = G.km;
  }
  // c: { k: freccia (-1, 0, 1), gas, freno: 0-1, retro, va: si è partiti, piano: a passo d'uomo }. tetto: la velocità che la strada permette lì
  passo(dt, G, c, tetto) {
    const { C, T } = this, k = c.k || 0, v = G.v; this.chiede = '';
    const vicino = () => { const P = this.P; let i = 0, b = 1e9; for (let j = 0; j < P.length; j++) { const d = hypot(P[j].x - G.x, P[j].y - G.y) + (cos(P[j].a - G.a) < -.2 ? 6 : 0); if (d < b) { b = d; i = j; } } return [i, b]; };
    if (this.P) { const [i, b] = vicino(), p = this.P[i]; this.pos = b < 3 && !this.libero && !c.retro ? { z: this.A[p.k], s: p.s } : null; if (!this.pos) { this.chiave = ''; this.P = null; } }
    if (this.scelta) { const z = this.qui(G).z; if (z === this.scelta.o) this.scelta = null; else if (z !== this.scelta.z && !(this.A || []).slice((this.A || []).indexOf(z) + 1).includes(this.scelta.z) || !this.pos && this.P) { this.scelta = null; this.chiave = ''; } }
    if (k && k !== this.k0) { this.voglio = k; if (this.scelta && this.scelta.dir !== k) { this.scelta = null; this.chiave = ''; this.voglio = 0; } } else if (!k) { this.voglio = 0; this.libero = false; } this.k0 = k;
    if (this.voglio && !this.libero && !c.retro) { if (this.scegli(this.voglio, G)) this.voglio = 0; else if (abs(v) < 2.2) { this.libero = true; this.scelta = null; } }
    if (c.retro) { this.chiave = ''; return { st: this.va(k, dt), retro: true }; }
    if (this.libero) { this.chiave = ''; const e = 2.6 - v; return { st: this.va(k, dt), gas: c.freno ? 0 : c.va || c.gas ? max(0, min(.7, e * .8)) : 0, freno: c.freno || (e < -.6 ? .4 : 0) }; }
    const ch = '|' + (this.scelta?.o ?? ''); if (ch !== this.chiave || !this.P || G.km - this.fatta > 18) { this.chiave = ch; this.piano(G); }
    const P = this.P, n = P.length, [i, b] = vicino();
    const av = 2.9 + max(0, v) * .42, j = min(n - 1, i + Math.round(av)); let q = P[j]; if (i + av > n - 1) { const u = P[n - 1], x = i + av - (n - 1); q = { x: u.x + cos(u.a) * x, y: u.y + sin(u.a) * x }; }
    const rx = G.x - cos(G.a) * TAXI.dietro, ry = G.y - sin(G.a) * TAXI.dietro, dx = q.x - rx, dy = q.y - ry, al = giro(atan2(dy, dx) - G.a), ang = atan(2 * TAXI.passo * sin(al) / max(1, hypot(dx, dy))), pieno = min(TAXI.st, atan(TAXI.passo * 6.6 / max(4, v * v))), u = max(-1, min(1, ang / pieno)); this.st = sign(u) * abs(u) ** (1 / 1.35);
    let t = c.gas ? max(tetto, min(15, C.limite(G.e) / 3.6 + 1.2)) : min(tetto, C.limite(G.e) / 3.6 - .3); for (let h = i; h < min(n, i + 40); h++) t = min(t, sqrt(P[h].v ** 2 * (c.gas ? 1.25 : 1) + 2 * 2.8 * max(0, h - i - 1))); if (b > 2.2) t = min(t, 3); if (c.piano) t = min(t, 3);
    if (this.fine) { const z = this.A[this.A.length - 1]; let d = n - 1 - i - (this.fine === 'bivio' ? T.soglia(z) + 1.6 : 4.5); t = min(t, d < .3 ? 0 : sqrt(2 * 2.4 * d)); if (d < 14) this.chiede = this.fine; }
    if (c.freno) return { st: this.st, gas: 0, freno: c.freno }; if (!c.gas && !c.va) return { st: this.st, gas: 0, freno: 0 };
    const e = t - v; return { st: this.st, gas: e > .1 ? min(1, .22 + e * .5) : 0, freno: t < .05 ? 1 : e < -.4 ? min(.6, -e * .3) : 0 };
  }
  va(k, dt) { this.st += max(-dt * 4, min(dt * 4, k - this.st)); return this.st; }
  // la strada scelta, da mostrare sull'asfalto: i punti dalla svolta in poi
  traccia() { if (!this.scelta || !this.P) return null; const m = this.A.indexOf(this.scelta.o); if (m < 0) return null; const a = this.P.findIndex(p => p.k === m); return a < 0 ? null : this.P.slice(max(0, a - 9), a + 10); }
}
