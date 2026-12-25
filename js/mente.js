// Base dei giochi di immaginazione: prove in fila come nei mestieri, più figure disegnate nella pagina, passi da seguire a mente e voce.
import { Mestiere, bt, esc, clamp, ai } from './mestiere.js';
import { parla, zitto } from './voce.js';
export { bt, esc, clamp, ai, parla, zitto };
export class Mente extends Mestiere {
  html() { this.GG = []; return super.html(); }
  // figura disegnata: f(g, w, h, now); viva = ridisegnata a ogni fotogramma
  G(f, k = 1, st = '', viva = 0) { const i = this.GG.push([f, viva]) - 1; return `<canvas data-g="${i}" style="width:100%;aspect-ratio:${k};display:block;border-radius:10px;background:var(--up);${st}"></canvas>`; }
  dopo() { super.dopo(); this.gv = []; for (const e of this.el.querySelectorAll?.('[data-g]') || []) { const d = Math.min(3, devicePixelRatio || 1), w = e.clientWidth, h = e.clientHeight, g = e.getContext('2d'), [f, v] = this.GG[+e.dataset.g]; e.width = w * d; e.height = h * d; g.scale(d, d); const fa = n => { g.clearRect(0, 0, w, h); g.save(); f(g, w, h, n); g.restore(); }; fa(this.now || 0); if (v) this.gv.push([e, fa]); } const c = this.c; if (c && this.detto !== this.s.i + '/' + (this.s.pp || 0)) { this.detto = this.s.i + '/' + (this.s.pp || 0); this.t0 = this.now || 0; if (this.api.opt.voce === 'si') { const t = c.k === 'passi' ? c.L[this.s.pp || 0] : c.voce; if (t) parla(t); else zitto(); } } }
  tempo(now) { super.tempo(now); for (const [e, f] of this.gv || []) if (e.isConnected) f(now); }
  close() { super.close?.(); zitto(); }
  // passi: una frase alla volta, senza tornare indietro { k: 'passi', t, L: [...] }
  pag_passi(c) { const i = this.s.pp || 0, sc = this.api.opt.voce !== 'si' || this.leggi; return `<p class="dim" style="margin:0">${esc(c.t || '')}</p><div style="flex:1;display:flex;flex-direction:column;justify-content:center;min-height:200px"><p style="font-size:26px;line-height:1.3;text-align:center;margin:0">${sc ? esc(c.L[i]) : 'Ascolta e immagina.'}</p>${sc ? '' : `<div style="text-align:center;margin-top:20px">${bt('Leggi la frase', 'leggi', '', { c: 'c' })}</div>`}</div><div style="display:flex;gap:4px;justify-content:center">${c.L.map((_, j) => `<i style="width:${Math.min(14, 200 / c.L.length)}px;height:5px;border-radius:3px;background:${j <= i ? 'var(--yel)' : 'var(--up)'}"></i>`).join('')}</div><div class="fondo giu">${bt('Ce l’ho in mente, avanti', 'passo', '', { c: 'p c' })}</div>`; }
  a_leggi() { this.leggi = 1; } a_passo() { const s = this.s; this.leggi = 0; s.pp = (s.pp || 0) + 1; if (s.pp >= this.c.L.length) { s.pp = 0; s.voto = null; this.a_ok(); } }
  bot_passi() { return ['passo']; }
  // fig: scelta fra disegni { k: 'fig', t, o: [dati], ok: indice, p, n: nome per il ripasso }; la sottoclasse disegna con fig(d, g, w, h, c)
  sopra(c, e) { return ''; }
  pag_fig(c, e) { return `${this.sopra(c, e)}<p style="margin:0;font-size:19px">${esc(c.t)}</p><div style="display:grid;grid-template-columns:repeat(${c.col || (c.o.length > 4 ? 3 : 2)},1fr);gap:8px;${this.H < 740 && !c.col ? 'padding:0 8%' : ''}">${c.o.map((d, j) => `<button data-a="fig" data-v="${j}" aria-label="Figura ${j + 1}" style="padding:0;border:4px solid ${e ? j === c.ok ? 'var(--mint)' : e.j === j ? 'var(--red)' : 'transparent' : 'transparent'};border-radius:14px;background:none"${e ? ' disabled' : ''}>${this.G((g, w, h) => this.fig(d, g, w, h, c), c.fk || 1)}</button>`).join('')}</div>${e ? `<p style="margin:0">${esc(c.p || '')}</p>${this.avanti}` : ''}`; }
  a_fig(j) { const s = this.s, c = this.c; if (s.esito) return; const ok = +j === c.ok; s.esito = { j: +j, ok }; this.voto(ok ? 1 : 0); this.segna(c.n, ok); this.detto = null; }
  bot_fig(c) { return ['fig', Math.random() < .75 ? c.ok : 0]; }
}
// quattro scelte diverse: la giusta più le prime sbagliate con firma differente
export function scelte(r, giusta, prove, firma, n = 4) { const F = new Set([firma(giusta)]), L = [giusta]; for (const x of prove) { if (L.length >= n) break; const f = firma(x); if (F.has(f)) continue; F.add(f); L.push(x); } const o = r.shuffle([...L]); return { o, ok: o.indexOf(giusta) }; }
