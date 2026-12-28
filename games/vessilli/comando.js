// Il dito. Sulla valle un dito muove i soldati e basta; due dita spostano e ingrandiscono; la piantina sposta la vista.
// Toccare una propria casella la sceglie, toccare altrove manda lì i soldati scelti, trascinare disegna il percorso.
export class Comando {
  constructor(G) { this.G = G; this.dita = new Map(); this.capo = -1; this.g = 1; this.meta = false; }
  get coda() { return this.G.M.io.coda; }
  annulla() { this.dita.clear(); this.due = null; }
  // la casella da cui si parte: se il dito cade appena accanto a un gruppo, vale il gruppo
  presa(p) { const G = this.G, M = G.M, i = G.casella(p.x, p.y); if (i < 0) return -1; const buona = j => M.chi[j] === 0 && M.tr[j] > 1; if (buona(i) || i === this.capo) return i; const [fx, fy] = G.dentro(p.x, p.y); let b = -1, m = .34; for (const j of M.vic[i]) { const dx = Math.abs(j % M.w + .5 - fx) - .5, dy = Math.abs((j / M.w | 0) + .5 - fy) - .5, d = Math.max(dx, dy); if (buona(j) && d < m) { m = d; b = j; } } return b >= 0 ? b : i; }
  giu(p) {
    const G = this.G; if (G.inPianta(p.x, p.y)) { this.dita.set(p.id, { k: 'pianta' }); G.vaiPianta(p.x, p.y); return; } if (!G.inCampo(p.x, p.y)) return; const altri = [...this.dita.entries()].filter(x => x[1].k === 'campo');
    if (altri.length) { const [id, a] = altri[0]; if (a.fatte) this.togli(a.g); if (a.capo0 !== undefined) this.capo = a.capo0; this.dita.set(id, { k: 'vista', x: a.x, y: a.y }); this.dita.set(p.id, { k: 'vista', x: p.x, y: p.y }); this.due = null; return; } if ([...this.dita.values()].some(d => d.k === 'vista')) return;
    const i = this.presa(p), d = { k: 'campo', x: p.x, y: p.y, x0: p.x, y0: p.y, da: i, ult: i, g: ++this.g, fatte: 0, capo0: this.capo, mio: G.M.chi[i] === 0 }; this.dita.set(p.id, d);
  }
  muovi(p) {
    const d = this.dita.get(p.id), G = this.G; if (!d) return; if (d.k === 'pianta') return G.vaiPianta(p.x, p.y); d.x = p.x; d.y = p.y;
    if (d.k === 'vista') { const V = [...this.dita.values()].filter(v => v.k === 'vista'); if (V.length < 2) return; const [a, b] = V, l = Math.max(20, Math.hypot(a.x - b.x, a.y - b.y)), x = (a.x + b.x) / 2, y = (a.y + b.y) / 2, o = this.due; if (o) G.sposta(x - o.x, y - o.y, l / o.l, x, y); this.due = { l, x, y }; return; }
    if (!d.via && Math.hypot(d.x - d.x0, d.y - d.y0) < 12) return; if (!d.via) { d.via = 1; if (d.mio || d.da === this.capo) this.capo = d.da; else if (this.capo >= 0) { if (!this.fino(d.da, d)) { d.k = 'nulla'; return; } } else { G.consiglio('Parti da una tua casella'); d.k = 'nulla'; return; } } this.segue(d);
  }
  segue(d) { const G = this.G, i = G.casella(d.x, d.y); if (i < 0 || i === d.ult || !d.via) return; const [fx, fy] = G.dentro(d.x, d.y), M = G.M; if (Math.abs(fx - (i % M.w) - .5) > .4 || Math.abs(fy - (i / M.w | 0) - .5) > .4) return; d.ult = i; this.fino(i, d); }
  // allunga il percorso fino a una casella; tornando indietro col dito si accorcia
  fino(i, d) {
    const G = this.G, M = G.M, C = this.coda; if (this.capo < 0) return false; if (i === this.capo) return true; const k = C.findIndex(m => m.g === d.g && m.da === i); if (k >= 0) { d.fatte -= C.length - k; C.length = k; this.capo = i; return true; } const S = M.strada(0, this.capo, i, 40); if (!S || !S.length) { G.vietato = { i, t: G.t0 }; return false; }
    let da = this.capo; for (const a of S) { C.push({ da, a, g: d.g, meta: this.meta && !d.fatte }); if (this.meta && !d.fatte) { this.meta = false; G.fatteMeta++; } d.fatte++; da = a; } this.capo = da; G.api.buzz(6); G.suono('passo', .3, 1.5); return true;
  }
  su(p) {
    const d = this.dita.get(p.id); if (!d) return; this.dita.delete(p.id); this.due = null; if (d.k === 'vista') { for (const v of this.dita.values()) if (v.k === 'vista') v.k = 'nulla'; return; } if (d.k !== 'campo' || d.via) return; const M = this.G.M, i = d.da; if (i < 0) return;
    if (M.chi[i] === 0) { this.capo = i; this.G.suono('tic', .4); } else if (this.capo >= 0) this.fino(i, d); else this.G.consiglio('Prima tocca una tua casella');
  }
  togli(g) { const C = this.coda, k = C.findIndex(m => m.g === g); if (k < 0) return; this.capo = C[k].da; C.length = k; }
  indietro() { const m = this.coda.at(-1); if (m) this.togli(m.g); }
  ferma() { const m = this.coda[0]; if (m) this.capo = m.da; this.coda.length = 0; }
  // se la colonna si è persa per strada, la scelta non resta su terra d'altri
  controlla() { const M = this.G.M; if (this.capo >= 0 && !this.coda.length && M.chi[this.capo] !== 0) this.capo = -1; }
  bordo() { for (const d of this.dita.values()) if (d.k === 'campo' && d.via) return d; return null; }
}
