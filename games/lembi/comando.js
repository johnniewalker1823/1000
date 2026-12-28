// Il comando a un dito: da quello che fa il dito a una direzione. Riusabile: non sa niente del gioco.
//  trascina  il dito fa da leva dove si appoggia, e la leva gli corre dietro: bastano pochi millimetri per girare
//  indica    la pedina va verso il dito
//  fissa     leva ferma in un punto (solo per le prove: non è fra le scelte del gioco)
// Si usa così: giu(p), muovi(p), su(p) con p = { id, x, y }; direzione(cx, cy) = radianti, o null se il dito non dice niente (si tiene la direzione di prima).
const { hypot, atan2 } = Math;
export class Comando {
  constructor(modo = 'trascina', r = 28, morto = 6) { this.modo = modo; this.r = r; this.morto = morto; this.d = null; this.base = null; }
  get attivo() { return !!this.d; }
  giu(p) { if (this.d && this.d.id !== p.id) return false; const b = this.modo === 'fissa' && this.base; this.d = { id: p.id, x0: b ? b.x : p.x, y0: b ? b.y : p.y, x: p.x, y: p.y }; return true; } // conta il primo dito: gli altri non disturbano
  muovi(p) { const d = this.d; if (!d || d.id !== p.id) return; d.x = p.x; d.y = p.y; if (this.modo !== 'trascina') return; const X = p.x - d.x0, Y = p.y - d.y0, D = hypot(X, Y); if (D > this.r) { d.x0 += X / D * (D - this.r); d.y0 += Y / D * (D - this.r); } }
  su(p) { if (this.d?.id === p.id) this.d = null; }
  annulla() { this.d = null; }
  direzione(cx, cy) { const d = this.d; if (!d) return null; const i = this.modo === 'indica', X = d.x - (i ? cx : d.x0), Y = d.y - (i ? cy : d.y0); return hypot(X, Y) < (i ? 16 : this.morto) ? null : atan2(Y, X); }
}
