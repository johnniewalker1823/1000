// Base dei giochi a turni fatti di testo, carte e pulsanti: una pagina HTML sopra il palco.
// Il gioco definisce nuova() → stato JSON, html() → pagina, e a_nome(valore) per ogni data-a="nome" data-v="valore".
import { Base, C } from './base.js';
import { store } from './store.js';
import { prima, dopo } from './moti.js';
export { passoLento } from './moti.js';
import { segna } from './turno.js';
export { C }; export { clamp } from './util.js';
export const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);
// Pulsante, barra e icona pronti da mettere nella pagina
export const bt = (label, a, v = '', o = {}) => `<button class="tb ${o.c || ''}" data-a="${a}" data-v="${esc(v)}"${o.file ? ' data-apre-file' : ''}${o.off ? ' disabled' : ''}${o.seg !== undefined ? ` data-segue="${o.seg}"` : ''}${o.s ? ` style="${o.s}"` : ''}>${label}</button>`;
// Fra una prova e la seguente si prosegue da soli: al posto di un tasto «Avanti» si mette segue(azione, secondi).
// Dopo quei secondi parte l'azione; un tocco dovunque nella pagina la anticipa, un dito giù o che scorre la sospende, chi tocca un altro tasto (riascolta, chiedi) ferma l'attesa.
// secondi 0 = nessun conto alla rovescia, basta un tocco dovunque: per le spiegazioni vere, le scelte, la fine e prima di una prova a tempo.
// quanto(giusto, testo) = quanto dura l'attesa: più lunga se è sbagliato e in proporzione alle parole da leggere; oltre le 45 parole si aspetta il tocco
// un tasto che deve restare com'è può avere lo stesso comportamento: bt(…, { seg: 0 })
export const segue = (a, sec = 0, o = {}) => `<button class="tb segue ${sec ? '' : 'sta'} ${o.c || ''}" data-a="${a}" data-v="${esc(o.v ?? '')}" data-segue="${sec}">${o.t || 'Tocca per proseguire'}<i></i></button>`;
// lo stesso spazio quando non c'è ancora niente da proseguire, così la pagina non si muove
export const posto = '<div class="segue posto"></div>';
export { quanto } from './base.js';
export const barra = (v, max, col = 'var(--red)', t = '') => `<span class="barra"><i style="width:${Math.max(0, Math.min(100, v / max * 100))}%;background:${col}"></i><em>${t || `${Math.max(0, Math.round(v))}/${max}`}</em></span>`;
export class Tavolo extends Base {
  constructor(api) {
    super(api); this.el = document.createElement('div'); this.el.className = 'foglio'; document.querySelector('#pause').before(this.el); this.vola = []; this._ten = []; if (self.ResizeObserver) { this._ro = new ResizeObserver(() => this.over || this.scorda()); this._ro.observe(this.el); } if (document.fonts?.status === 'loading') document.fonts.ready.then(() => { if (!this.over) { this._mis = 'x'; this.scorda(); } }); // misure prese con un altro carattere
    const D = this._dita = new Set(), via = e => D.delete(e.pointerId); this.el.addEventListener('pointerdown', e => D.add(e.pointerId)); for (const n of ['pointerup', 'pointercancel']) addEventListener(n, via); this._via = () => { for (const n of ['pointerup', 'pointercancel']) removeEventListener(n, via); }; this.el.addEventListener('scroll', () => { if (this._sg) this._sg.t = 0; }, true);
    this.el.addEventListener('click', e => { const b = e.target.closest('[data-a]'), sg = this.el.querySelector('[data-segue]'); if (e.isTrusted && e.timeStamp < (this._sordo || 0)) return; // il secondo colpo di un doppio tocco non risponde alla prova seguente
      if (sg && !this.over) { if (b === sg || !b && !e.target.closest('button,input,textarea,select,summary,a,audio') && !this._studia(e.target)) { if (e.isTrusted && (!this._sg || e.timeStamp < this._sg.da + 350)) return; api.buzz(8); this._avanti(sg); return; } if (this._sg) this._sg.ferma = 1; }
      if (b && !b.disabled && !this.over) { api.buzz(8); this.fai(b.dataset.a, b.dataset.v, b); } else if (!b && !this.over && !e.target.closest('button,input,textarea,summary')) this.svelto?.(e); });
    const m = this.constructor.musica; if (m && store.get('sottofondo', false)) { const r = this.r; this.startSong(`gen:${m}:${[0, 0, 0, 0].map(() => r.int(1, 46000)).join(':')}`, { loop: true, delay: .6, count: 0 }); this.pl.out.gain.value *= this.constructor.vol ?? .4; }
  }
  get chiave() { return 'partita:' + Object.entries(this.api.opt).filter(x => x[0] !== 'testo').map(x => x[1]).join('/'); }
  // se lo spazio cambia (barre del telefono, rotazione) le altezze ricordate per tenere fermi i tasti non valgono più
  scorda() { const m = this.el.clientWidth + 'x' + this.el.clientHeight; if (m === this._mis) return; const v = this._mis; this._mis = m; if (!v || v[0] === '0') return; this.alti = {}; this.anc = null; for (const [e, k, v0] of (this._ten || []).reverse()) e.style[k] = v0; this._ten = []; }
  // telefono ruotato: la pagina si rifà con le misure nuove (non mentre si scrive: la tastiera aperta non è una rotazione)
  resize() { const o = this.W > this.H; if (o === this._or || /INPUT|TEXTAREA|SELECT/.test(document.activeElement?.tagName)) return; const v = this._or; this._or = o; if (v !== undefined && !this.over && this.s && this.el?.isConnected) this.disegna(); }
  // da chiamare alla fine del costruttore del gioco
  avvia() { const v = !this.api.nuova && this.api.load(this.chiave); if (v) { this.s = v; this.ripresa = true; } else this.s = this.nuova(); this.disegna(); }
  salva() { if (!this.over && this.s) this.api.save(this.chiave, this.s); }
  fai(a, v = '', b) { this['a_' + a]?.(v, b); if (this.over) return; this.salva(); this.disegna(); }
  disegna() { if (this.over) return; this._or = this.W > this.H; this.scorda(); this._ten = []; const top = this.el.scrollTop, p = this.pagina, era = prima(this.el); this.el.innerHTML = this.html(); this.el.lastElementChild?.classList.add('ult'); this.abbellisci?.(); if (this.chiTocca) segna(this, this.chiTocca()); this.el.scrollTop = p === this.s?.pagina ? top : 0; this.pagina = this.s?.pagina;
    // spazi stabili: data-f="nome" non si restringe mai finché si resta nella stessa pagina, così ciò che si tocca non cambia posto
    if (p !== this.pagina) this.alti = {}; for (const e of this.el.querySelectorAll('[data-f]')) { const k = e.dataset.f, h = Math.max(this.alti?.[k] || 0, e.offsetHeight); (this.alti ??= {})[k] = h; this._ten.push([e, 'minHeight', e.style.minHeight]); e.style.minHeight = h + 'px'; }
    this.ferme(); this.dopo?.(); if (p === this.pagina) dopo(this.el, era, { chi: this.chiMuove, verso: this.versoChi }); for (const [q, t, c] of this.vola.splice(0)) this.volo(q, t, c); if (this.chiTocca) segna(this, this.chiTocca()); }
  // ciò che si tocca non cambia posto: finché sullo schermo restano gli stessi tasti, ogni riga tiene l'altezza più grande avuta
  // e la griglia, se sopra sparisce qualcosa, resta dov'era
  ferme() {
    if (!this.el.children) return;
    // sotto una finestra a tutto schermo (una carta in grande, un pannello) non si sposta niente: la finestra sta dov'è e il resto si ritrova uguale
    if ([...this.el.children].some(e => e.offsetHeight > innerHeight * .7 && getComputedStyle(e).position === 'fixed')) return;
    const per = {}, B = [...this.el.querySelectorAll('[data-a]')]; for (const b of B) (per[b.dataset.a] ??= []).push(b); const g = Object.values(per).filter(x => x.length > 2).sort((a, b) => b.length - a.length)[0] || (B.length ? B : null), v = this.anc; if (!g) { this.anc = null; return; }
    const F = [...this.el.children].filter(e => !e.classList.contains('volo') && !e.classList.contains('palco')), n = g.map(b => b.textContent), p = [this.pagina, this.s?.fase, this.s?.i].join(), a = g[0].dataset.a, c = {}, nomi = F.map(e => { const k = e.tagName + '.' + (e.getAttribute('class') || '').replace(/\bon\b/, ''); return k + (c[k] = (c[k] || 0) + 1); });
    const uguali = v && v.p === p && v.a === a && Math.abs(v.n.length - n.length) < 3 && n.filter(x => v.n.includes(x)).length >= Math.min(n.length, v.n.length) * .5, h = uguali ? v.h : {};
    F.forEach((e, i) => { const k = nomi[i]; if (h[k] > e.offsetHeight + .5 && !/^H\d/.test(e.tagName) && h[k] - e.offsetHeight < 150) { (this._ten ??= []).push([e, 'minHeight', e.style.minHeight]); e.style.minHeight = h[k] + 'px'; if (getComputedStyle(e).display === 'grid') e.style.alignContent = 'start'; } h[k] = Math.max(h[k] || 0, e.offsetHeight); });
    let t = g[0]; while (t.parentElement && t.parentElement !== this.el) t = t.parentElement; const su = t.offsetTop; if (uguali && su < v.su - .5 && v.su - su < 170 && !t.classList.contains('giu')) { (this._ten ??= []).push([t, 'marginTop', t.style.marginTop]); t.style.marginTop = v.su - su + 'px'; this.anc = { p, a, n, h, su: v.su }; } else this.anc = { p, a, n, h, su };
  }
  // un tocco sul tavolo, dove non c'è un tasto, fa arrivare subito la mossa seguente di chi gioca col telefono
  svelto() { if (this.prx) this.prx = 0; }
  a_esperto(v) { import('./esperto.js').then(m => this.over || m.apri(v)); }
  // numero che sale da un elemento: num('#n0', '-6', 'red')
  num(q, t, c = 'ink') { this.vola.push([q, t, c]); }
  volo(q, t, c) { const e = this.el.querySelector(q); if (!e) return; const r = e.getBoundingClientRect(), p = this.el.getBoundingClientRect(), n = document.createElement('span'); n.className = 'volo'; n.textContent = t; n.style.cssText = `left:${r.left + r.width / 2 - p.left}px;top:${r.top + r.height * .35 - p.top + this.el.scrollTop}px;color:var(--${c})`; const same = this.el.querySelectorAll(`.volo[data-q="${q}"]`).length; n.dataset.q = q; n.style.marginTop = -same * 24 + 'px'; this.el.append(n); setTimeout(() => n.remove(), 1000); }
  suono(n) { const S = { si: ['pluck', 76], no: ['pluck', 48], colpo: ['snare', 0], forte: ['kick', 0], carta: ['hat', 0], oro: ['pluck', 88], vinci: ['piano', 72] }[n]; if (S) this.play(S[0], S[1], 0, .2, .55); if (n === 'vinci') [76, 79, 84].forEach((m, i) => this.play('piano', m, this.ct + .1 * (i + 1), .4, .6)); }
  fine(stelle, stats, titolo) { this.api.save(this.chiave, null); this.end(stelle, stats, titolo); }
  begin(now, c) { super.begin(now, c); if (this.s) this._segui(); }
  frame(now) { const v = this.over; this.begin(now); if (this.over === v) this.tempo?.(now); }
  // con le parole toccabili (altre lingue) un dito poco preciso su una frase, o che chiude la scheda di una parola, non fa proseguire
  _studia(t) { return !!(this.el.querySelector('.lsc,.pa.on') || t.closest('p,h2,h3,li,b,span')?.querySelector('.pa')); }
  _avanti(b) { this._sg = null; this._sordo = performance.now() + 350; this.fai(b.dataset.a, b.dataset.v, b); }
  // l'attesa resta la stessa anche se intanto la pagina si ridisegna
  _segui() { if (this.over) return; const b = this.el.querySelector?.('[data-segue]'); if (!b) { this._sg = null; return; } const q = b.dataset.a + '|' + b.dataset.v, max = +b.dataset.segue; if (this._sg?.q !== q) this._sg = { q, t: 0, da: performance.now() }; const s = this._sg; if (!max) return; if (s.ferma) { b.classList.add('sta'); return; } if (!this._dita.size) s.t += this.dt; const i = b.querySelector('i:last-child'); if (i) i.style.transform = `scaleX(${Math.min(1, s.t / max)})`; if (s.t >= max) this._avanti(b); }
  // giocatore automatico: mossa() può suggerire [azione, valore], altrimenti un pulsante a caso
  passo() { const m = this.mossa?.(); if (m) return this.fai(m[0], m[1] ?? ''); const b = [...this.el.querySelectorAll('[data-a]:not(:disabled):not([data-no])')]; if (b.length) b[Math.floor(Math.random() * b.length)].click(); }
  demo(now) { if (this.ready(now, .12)) this.passo(); }
  stop() { this.salva(); super.stop(); this._via(); this.el.remove(); }
}
