// Base dei giochi a turni fatti di testo, carte e pulsanti: una pagina HTML sopra il palco.
// Il gioco definisce nuova() → stato JSON, html() → pagina, e a_nome(valore) per ogni data-a="nome" data-v="valore".
import { Base, C } from './base.js';
import { store } from './store.js';
import { prima, dopo } from './moti.js';
export { C }; export { clamp } from './util.js';
export const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);
// Pulsante, barra e icona pronti da mettere nella pagina
export const bt = (label, a, v = '', o = {}) => `<button class="tb ${o.c || ''}" data-a="${a}" data-v="${esc(v)}"${o.off ? ' disabled' : ''}${o.s ? ` style="${o.s}"` : ''}>${label}</button>`;
export const barra = (v, max, col = 'var(--red)', t = '') => `<span class="barra"><i style="width:${Math.max(0, Math.min(100, v / max * 100))}%;background:${col}"></i><em>${t || `${Math.max(0, Math.round(v))}/${max}`}</em></span>`;
export class Tavolo extends Base {
  constructor(api) {
    super(api); this.el = document.createElement('div'); this.el.className = 'foglio'; document.querySelector('#pause').before(this.el); this.vola = [];
    this.el.addEventListener('click', e => { const b = e.target.closest('[data-a]'); if (b && !b.disabled && !this.over) { api.buzz(8); this.fai(b.dataset.a, b.dataset.v, b); } else if (!b && !this.over && !e.target.closest('button,input,textarea,summary')) this.svelto?.(e); });
    const m = this.constructor.musica; if (m && store.get('sottofondo', false)) { const r = this.r; this.startSong(`gen:${m}:${[0, 0, 0, 0].map(() => r.int(1, 46000)).join(':')}`, { loop: true, delay: .6, count: 0 }); this.pl.out.gain.value *= this.constructor.vol ?? .4; }
  }
  get chiave() { return 'partita:' + Object.entries(this.api.opt).filter(x => x[0] !== 'testo').map(x => x[1]).join('/'); }
  // da chiamare alla fine del costruttore del gioco
  avvia() { const v = !this.api.nuova && this.api.load(this.chiave); if (v) { this.s = v; this.ripresa = true; } else this.s = this.nuova(); this.disegna(); }
  salva() { if (!this.over && this.s) this.api.save(this.chiave, this.s); }
  fai(a, v = '', b) { this['a_' + a]?.(v, b); if (this.over) return; this.salva(); this.disegna(); }
  disegna() { if (this.over) return; const top = this.el.scrollTop, p = this.pagina, era = prima(this.el); this.el.innerHTML = this.html(); this.el.lastElementChild?.classList.add('ult'); this.abbellisci?.(); this.el.scrollTop = p === this.s?.pagina ? top : 0; this.pagina = this.s?.pagina;
    // spazi stabili: data-f="nome" non si restringe mai finché si resta nella stessa pagina, così ciò che si tocca non cambia posto
    if (p !== this.pagina) this.alti = {}; for (const e of this.el.querySelectorAll('[data-f]')) { const k = e.dataset.f, h = Math.max(this.alti?.[k] || 0, e.offsetHeight); (this.alti ??= {})[k] = h; e.style.minHeight = h + 'px'; }
    this.ferme(); this.dopo?.(); if (p === this.pagina) dopo(this.el, era, { chi: this.chiMuove, verso: this.versoChi }); for (const [q, t, c] of this.vola.splice(0)) this.volo(q, t, c); }
  // ciò che si tocca non cambia posto: finché sullo schermo restano gli stessi tasti, ogni riga tiene l'altezza più grande avuta
  // e la griglia, se sopra sparisce qualcosa, resta dov'era
  ferme() {
    if (!this.el.children) return;
    const per = {}, B = [...this.el.querySelectorAll('[data-a]')]; for (const b of B) (per[b.dataset.a] ??= []).push(b); const g = Object.values(per).filter(x => x.length > 2).sort((a, b) => b.length - a.length)[0] || (B.length ? B : null), v = this.anc; if (!g) { this.anc = null; return; }
    const F = [...this.el.children].filter(e => !e.classList.contains('volo') && !e.classList.contains('palco')), n = g.map(b => b.textContent), p = [this.pagina, this.s?.fase, this.s?.i].join(), a = g[0].dataset.a, c = {}, nomi = F.map(e => { const k = e.tagName + '.' + (e.getAttribute('class') || '').replace(/\bon\b/, ''); return k + (c[k] = (c[k] || 0) + 1); });
    const uguali = v && v.p === p && v.a === a && Math.abs(v.n.length - n.length) < 3 && n.filter(x => v.n.includes(x)).length >= Math.min(n.length, v.n.length) * .5, h = uguali ? v.h : {};
    F.forEach((e, i) => { const k = nomi[i]; if (h[k] > e.offsetHeight + .5 && !/^H\d/.test(e.tagName) && h[k] - e.offsetHeight < 150) { e.style.minHeight = h[k] + 'px'; if (getComputedStyle(e).display === 'grid') e.style.alignContent = 'start'; } h[k] = Math.max(h[k] || 0, e.offsetHeight); });
    let t = g[0]; while (t.parentElement && t.parentElement !== this.el) t = t.parentElement; const su = t.offsetTop; if (uguali && su < v.su - .5 && v.su - su < 170 && !t.classList.contains('giu')) { t.style.marginTop = v.su - su + 'px'; this.anc = { p, a, n, h, su: v.su }; } else this.anc = { p, a, n, h, su };
  }
  // un tocco sul tavolo, dove non c'è un tasto, fa arrivare subito la mossa seguente di chi gioca col telefono
  svelto() { if (this.prx) this.prx = 0; }
  a_esperto(v) { import('./esperto.js').then(m => this.over || m.apri(v)); }
  // numero che sale da un elemento: num('#n0', '-6', 'red')
  num(q, t, c = 'ink') { this.vola.push([q, t, c]); }
  volo(q, t, c) { const e = this.el.querySelector(q); if (!e) return; const r = e.getBoundingClientRect(), p = this.el.getBoundingClientRect(), n = document.createElement('span'); n.className = 'volo'; n.textContent = t; n.style.cssText = `left:${r.left + r.width / 2 - p.left}px;top:${r.top + r.height * .35 - p.top + this.el.scrollTop}px;color:var(--${c})`; const same = this.el.querySelectorAll(`.volo[data-q="${q}"]`).length; n.dataset.q = q; n.style.marginTop = -same * 24 + 'px'; this.el.append(n); setTimeout(() => n.remove(), 1000); }
  suono(n) { const S = { si: ['pluck', 76], no: ['pluck', 48], colpo: ['snare', 0], forte: ['kick', 0], carta: ['hat', 0], oro: ['pluck', 88], vinci: ['piano', 72] }[n]; if (S) this.play(S[0], S[1], 0, .2, .55); if (n === 'vinci') [76, 79, 84].forEach((m, i) => this.play('piano', m, this.ct + .1 * (i + 1), .4, .6)); }
  fine(stelle, stats, titolo) { this.api.save(this.chiave, null); this.end(stelle, stats, titolo); }
  frame(now) { this.begin(now); this.tempo?.(now); }
  // giocatore automatico: mossa() può suggerire [azione, valore], altrimenti un pulsante a caso
  passo() { const m = this.mossa?.(); if (m) return this.fai(m[0], m[1] ?? ''); const b = [...this.el.querySelectorAll('[data-a]:not(:disabled):not([data-no])')]; if (b.length) b[Math.floor(Math.random() * b.length)].click(); }
  demo(now) { if (this.ready(now, .12)) this.passo(); }
  stop() { this.salva(); super.stop(); this.el.remove(); }
}
