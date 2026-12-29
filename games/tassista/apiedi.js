// «Di foto in foto»: si va per le strade vere una foto alla volta, scegliendo dove svoltare. Qui solo la strada, senza disegno: si prova con node.
const { min, max, hypot, sin, cos } = Math;
export const PASSO = 30, VICINO = 9; // metri fra una foto e l'altra; quanto prima dell'incrocio ci si ferma a scegliere
export class Passi {
  constructor(C, T, z, s) { Object.assign(this, { C, T, z, s, v: 0, km: 0, strada: [[z, s, 0]] }); this.metti(); }
  get e() { return this.z >> 1; } get lung() { return this.C.len[this.e]; }
  metti() { const p = this.C.punto(this.z, min(this.s, this.lung)), d = this.T ? this.T.destra(this.z) : 0; this.x = p.x - sin(p.a) * d; this.y = p.y + cos(p.a) * d; this.a = p.a; this.px = p.x; this.py = p.y; }
  // strade dove passa un'auto, all'incrocio in fondo; ok = false se il taxi non ci può entrare
  bivi() { const C = this.C, e = this.e; return [...C.archi(C.al(this.z))].filter(o => o >> 1 !== e && C.ver[o >> 1]).map(o => ({ o, a: C.curva(this.z, o), ok: !!C.puo(o) && !C.no.has(e * C.n + (o >> 1)), senso: !C.puo(o) })).sort((p, q) => p.a - q.a); }
  // si è abbastanza vicini all'incrocio da dover scegliere?
  get scelta() { return this.lung - this.s <= VICINO + .01 ? this.bivi() : []; }
  // avanti di un passo; dove la strada è una sola la segue da sé, a un bivio si ferma
  avanti() {
    let resta = PASSO, mosso = 0; for (let i = 0; i < 40 && resta > .5; i++) {
      const fino = max(0, this.lung - VICINO - this.s); if (fino > .01) { const d = min(fino, resta); this.s += d; this.km += d; mosso += d; resta -= d; continue; }
      const B = this.bivi(); if (B.length !== 1 || !B[0].ok) break; const d = this.lung - this.s; this.km += d; mosso += d; resta -= d; this.entra(B[0].o);
    } this.metti(); return mosso;
  }
  entra(o) { this.z = o; this.s = 0; this.strada.push([o, 0, this.km]); }
  gira(o) { const d = this.lung - this.s; this.km += d; this.entra(o); this.s = min(VICINO + 3, this.lung * .5); this.km += this.s; this.metti(); }
  // tornare indietro si può dove la via ha i due sensi
  get torna() { return !!this.C.puo(this.z ^ 1); }
  girati() { this.s = max(0, this.lung - this.s); this.z ^= 1; this.strada.push([this.z, this.s, this.km]); this.metti(); }
}
