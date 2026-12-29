// Base dei giochi che insegnano un mestiere: una fila di prove (schede, domande, prove pratiche), voto finale e ripasso a distanza di giorni.
import { Tavolo, bt, esc, clamp, segue, quanto } from './tavolo.js';
import { tastoDomanda } from './esperto.js';
import { ai } from './ai.js';
import { pagina } from './illustra.js';
export { bt, esc, clamp, ai, segue, quanto };
const GIORNI = [0, 1, 3, 7, 16, 35], oggi = () => Math.floor(Date.now() / 864e5);
export const num1 = x => String(Math.round(x * 10) / 10).replace('.', ',');
export class Mestiere extends Tavolo {
  constructor(api) { super(api); this.modo = api.opt.modo || 'scuola'; this.avvia(); if (this.s.att) this.conAI(); }
  // schede e domande: una scena in cima, una figura accanto a ogni risposta (quella che la risposta nomina)
  abbellisci() { const c = this.c; if (this.s.att || !c || !['quiz', 'scheda'].includes(c.k) || (self.UTILE || innerHeight) < 640) return; pagina(this.el, { ris: this.ris, pratico: 1, testo: c.k === 'quiz' ? c.q.t : c.t + ' ' + c.p.join(' ') }); }
  // fila() → prove: { k: 'quiz', q }, { k: 'scheda', t, p: [paragrafi], b }, oppure k propri disegnati da pag_k(c, e)
  nuova() { const C = this.fila().filter(Boolean); return { C, i: 0, punti: [], err: [] }; }
  get c() { return this.s.C[this.s.i]; }
  rip() { return this.api.load('ripasso') || {}; }
  segna(n, ok) { if (!n) return; const R = this.rip(), x = R[n] || { n: 0 }; if (ok && x.n && x.t > oggi()) return; x.n = ok ? Math.min(5, x.n + 1) : Math.max(0, x.n - 2); x.t = oggi() + GIORNI[x.n]; R[n] = x; this.api.save('ripasso', R); }
  scaduti(tutti) { const R = this.rip(); return tutti.filter(n => R[n] && R[n].t <= oggi()); }
  nuovi(tutti) { const R = this.rip(); return tutti.filter(n => !R[n]); }
  // domanda a scelta: n nome per il ripasso, t testo, ok risposta, altre sbagliate, p spiegazione
  dom(n, t, ok, altre, p, o = {}) { const r = this.r, L = o.ordine ? [ok, ...altre] : r.shuffle([ok, ...r.shuffle([...new Set(altre)].filter(x => x !== ok)).slice(0, o.q || 3)]); return { k: 'quiz', q: { n, t, o: o.ordine ? [...new Set(L)].sort((a, b) => parseFloat(a.replace(',', '.')) - parseFloat(b.replace(',', '.'))) : L, ok, p } }; }
  voto(v) { this.s.voto = clamp(v, 0, 1); this.suono(v > .7 ? 'si' : 'no'); }
  a_ok() { const s = this.s; s.punti.push([this.c.k, s.voto ?? null]); s.voto = null; s.i++; s.esito = null; if (s.i >= s.C.length) this.chiudi(); }
  a_risp(j) { const s = this.s, q = this.c.q; if (s.esito) return; const ok = q.o[+j] === q.ok; s.esito = { j: +j, ok }; this.voto(ok ? 1 : 0); this.segna(q.n, ok); if (!ok && this.modo === 'scuola' && !q.rif && s.C.length < 45) s.C.push({ k: 'quiz', q: { ...q, o: this.r.shuffle([...q.o]), rif: 1 } }); }
  stats() { return []; }
  get tutti() { return []; }
  chiudi() { const s = this.s, P = s.punti.filter(x => x[1] !== null).map(x => x[1]), m = P.reduce((a, b) => a + b, 0) / Math.max(1, P.length), R = this.rip(), T = this.tutti; this.score = Math.round(m * 100 * Math.sqrt(P.length)); this.fine(m > .87 ? 3 : m > .7 ? 2 : m > .45 ? 1 : 0, [['Risultato', `${Math.round(m * 100)}%`], ...this.stats(), ...(T.length ? [['Imparati', `${T.filter(n => R[n]?.n > 0).length} su ${T.length}`]] : [])], this.modo === 'esame' ? m > .7 ? 'Promosso' : 'Da ripetere' : ''); }
  // dopo un esito si prosegue da soli. daLeggere = le parole della spiegazione, sosta = secondi in più dove c'è un disegno da confrontare (null: si aspetta il tocco)
  daLeggere(c, e) { return [c.q?.p, c.p, c.ve, e.t, e.r, e.d, e.a, ...(e.R || [])].filter(x => typeof x === 'string').join(' '); }
  sosta(c, e) { return 0; }
  get avanti() { const c = this.c, e = this.s.esito, x = e ? this.sosta(c, e) : null, q = x === null ? 0 : quanto(this.s.voto === null || this.s.voto === undefined ? e.ok : this.s.voto > .7, this.daLeggere(c, e)); return `<div class="fondo giu">${segue('ok', q && q + x)}</div>`; }
  testa() { return `<div class="dim" style="padding-right:56px;min-height:26px">${this.s.i + 1} di ${this.s.C.length}</div>${this.s.nota ? `<p class="dim" style="margin:0">${esc(this.s.nota)}</p>` : ''}`; }
  html() {
    const s = this.s, c = this.c, e = s.esito; if (s.att) return `<h2 style="margin-top:calc(var(--pieno,100dvh)*.3)">${s.att}</h2><p class="dim">L’AI ci sta lavorando. Può volerci un minuto.</p>`; if (!c) return '';
    if (c.k === 'scheda') return `${this.testa()}<h2>${esc(c.t)}</h2>${c.p.map(x => `<p style="margin:0">${x}</p>`).join('')}<div class="fondo giu">${segue('ok', 0, { t: c.b })}</div>`;
    if (c.k === 'quiz') { const q = c.q; return `${this.testa()}<p style="font-size:20px;margin:6px 0 4px">${esc(q.t)}</p><div class="col">${q.o.map((o, j) => `<button class="tb ${e ? o === q.ok ? 'm' : e.j === j ? 'r' : '' : ''}" data-a="risp" data-v="${j}"${e ? ' disabled style="opacity:1"' : ''}>${esc(o)}</button>`).join('')}</div>${e ? `<p>${esc(q.p || '')}</p>${tastoDomanda(`${q.t} Risposta giusta: ${q.ok}. ${q.p || ''}`, this.maestro || 'a chi se ne intende')}${this.avanti}` : ''}`; }
    return this.testa() + this['pag_' + c.k](c, e);
  }
  // tela dentro la pagina: disegna_k(g, W, H, c, now) la riempie a ogni fotogramma; dito { x, y, x0, y0 } mentre si tiene premuto
  tela(h, nota = '') { return `<canvas id="tela" style="width:100%;height:${h}px;touch-action:none;display:block;border-radius:12px;background:#1b1410" aria-label="${esc(nota)}"></canvas>`; }
  dopo() {
    const t = this.tl = this.el.querySelector?.('#tela'); if (!t?.getContext) { this.tl = null; return; } const d = Math.min(3, devicePixelRatio || 1); this.tw = t.clientWidth; this.th = t.clientHeight; t.width = this.tw * d; t.height = this.th * d; this.kx = t.getContext('2d'); this.kx.scale(d, d);
    const p = e => { const b = t.getBoundingClientRect(); return { x: e.clientX - b.left, y: e.clientY - b.top }; }; t.onpointerdown = e => { e.preventDefault(); try { t.setPointerCapture(e.pointerId); } catch { } const q = p(e); this.dito = { ...q, x0: q.x, y0: q.y, t0: this.now }; this.premi?.(this.dito, this.c); }; t.onpointermove = e => { if (this.dito) { const q = p(e), a = { ...this.dito }; Object.assign(this.dito, q); this.muovi?.(this.dito, a, this.c); } }; t.onpointerup = t.onpointercancel = () => { const d = this.dito; this.dito = null; if (d) this.lascia?.(d, this.c); };
  }
  tempo(now) { const c = this.c; if (!c || this.over || this.s.att) return; this['vive_' + c.k]?.(c, now); if (this.tl?.isConnected) { this.kx.clearRect(0, 0, this.tw, this.th); this['disegna_' + c.k]?.(this.kx, this.tw, this.th, c, now); } }
  mossa() { const s = this.s, c = this.c; if (s.att || !c) return ['nulla']; if (c.k === 'scheda' || s.esito) return ['ok']; if (c.k === 'quiz') return ['risp', Math.random() < .75 ? c.q.o.indexOf(c.q.ok) : 0]; return this['bot_' + c.k](c); }
}
