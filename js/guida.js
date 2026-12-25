// Guida: racconti da immaginare a tappe. Ogni tappa ha un testo e una ricetta (ingredienti di sensi, corpo, emozioni…).
// Si legge, oppure si ascolta a schermo nero: dito fermo = ci sono, due tocchi = ripeti, giù = togli un ingrediente, su = torna a leggere.
// Il gioco definisce tappa() → { t, r: [[tipo, testo]…] } e compiuta() quando la tappa è finita.
import { Tavolo, bt, esc, barra, clamp } from './tavolo.js';
import { parla, zitto, cè } from './voce.js';
import { ai } from './ai.js';
export { bt, esc, barra, clamp, ai };
export const SENSI = { immagine: ['Immagine', 'var(--sky)'], suono: ['Suono', 'var(--yel)'], corpo: ['Corpo', '#e8a066'], odore: ['Odore', 'var(--mint)'], gusto: ['Gusto', '#e58fb0'], emozione: ['Emozione', 'var(--pink)'], dubbio: ['Dubbio', '#b9a0f0'], regola: ['Regola', 'var(--ink)'], sai: ['Tu sai', 'var(--red)'], passaggio: ['Passaggio', '#b9a0f0'] };
// voci dell'AI già scaricate: restano sul telefono, così si riascoltano senza rete e senza spendere
const db = () => new Promise((si, no) => { const r = indexedDB.open('mille-voci-ai', 1); r.onupgradeneeded = () => r.result.createObjectStore('v'); r.onsuccess = () => si(r.result); r.onerror = () => no(r.error); }), fa = async (m, f) => { const d = await db(); return new Promise((si, no) => { const q = f(d.transaction('v', m).objectStore('v')); q.onsuccess = () => { si(q.result); d.close(); }; q.onerror = () => { no(q.error); d.close(); }; }); };
const corso = {}, MODO = 'Leggi in italiano, con voce calma, vicina e naturale, come chi racconta a una persona sola a occhi chiusi. Ritmo lento, pause vere, niente enfasi teatrale.';
export const voceAI = (t, modo = MODO) => corso[t + modo] ??= (async () => { const k = modo + '|' + t, v = await fa('readonly', s => s.get(k)).catch(() => null); if (v) return v; const b = await ai.voce(t, modo); fa('readwrite', s => s.put(b, k)).catch(() => { }); return b; })().catch(e => { delete corso[t + modo]; throw e; });
export const COME = { id: 'come', label: 'Come', values: [['leggi', 'Leggere'], ['senti', 'Ascoltare al buio'], ['ai', 'Ascoltare al buio, voce dell’AI']] };
export class Guida extends Tavolo {
  constructor(api) { super(api); this.lista_ = null; this.nota_ = ''; this.gesti(); }
  get buio() { return !!this.s?.buio; }
  get usaAI() { return this.api.opt.come === 'ai' && ai.servizio === 'openrouter' && !!ai.chiave && !this.muta_; }
  // da mettere in nuova(): lo stato della guida
  inizio() { return { v: 0, tol: [], buio: this.api.opt.come !== 'leggi' }; }
  azzera() { const s = this.s; s.v = 0; s.tol = []; this.lista_ = null; }
  tutti_() { return this.s.v >= this.tappa().r.length; }
  // ---- la voce: una lista di battute con pause, portata avanti da tempo()
  battute() { const T = this.tappa(), p = this.api.opt.ritmo === 'calmo' ? 7 : this.api.opt.ritmo === 'svelto' ? 2.5 : 4.5; return [...(T.t ? [{ t: T.t, p: p * .7 }] : []), ...T.r.map(([k, t], i) => ({ i, t: `${SENSI[k]?.[0] || k}. ${t}`, p })).filter(x => !this.s.tol.includes(x.i)), ...(T.poi ? [{ t: T.poi, p: 0 }] : [])]; }
  avviaVoce(da = 0) { this.tace(); this.lista_ = { L: this.battute(), i: da, att: 0, st: 'att' }; }
  tace() { this.tk = (this.tk || 0) + 1; zitto(); if (this.au) { this.au.pause(); this.au = null; } }
  di(t, poi) {
    const k = this.tk = (this.tk || 0) + 1, f = () => { if (k === this.tk && !this.over) poi?.(); }, telefono = () => { if (k !== this.tk) return; if (!cè()) { this.nota_ = 'La voce di questo telefono non è disponibile: si può solo leggere.'; this.a_leggi(); this.disegna(); return; } const F = t.match(/[^.!?…]+[.!?…»]*\s*/g) || [t]; let i = 0; const giro = () => { if (k !== this.tk || this.over) return; const x = F[i++]; if (x === undefined) return f(); parla(x.trim(), { passo: .92, poi: giro }); }; giro(); };
    if (!this.usaAI) return telefono(); voceAI(t).then(b => { if (k !== this.tk || this.over) return; const u = URL.createObjectURL(b), a = this.au = new Audio(u); a.onended = () => { URL.revokeObjectURL(u); f(); }; a.onerror = telefono; a.play().catch(telefono); }).catch(e => { this.muta_ = 1; this.nota_ = `${e.message} Uso la voce del telefono.`; telefono(); });
  }
  tempo(now) {
    super.tempo?.(now); const s = this.s; if (!this.inTappa?.()) { if (this.nero?.isConnected && !this.buio) this.luce(); return; } if (!this.buio) return; this.scuro(); if (!this.lista_) this.avviaVoce(); const l = this.lista_;
    if (l.st === 'att' && now >= l.att) { const b = l.L[l.i]; if (!b) { l.st = 'pronta'; if (s.v < this.tappa().r.length) s.v = this.tappa().r.length; this.api.buzz(35); return; } l.st = 'dice'; if (this.usaAI) for (const x of l.L.slice(l.i + 1, l.i + 3)) voceAI(x.t).catch(() => { }); this.di(b.t, () => { if (b.i !== undefined) s.v = Math.max(s.v, b.i + 1); l.i++; l.st = 'att'; l.att = this.now + b.p; }); }
  }
  // ---- lo schermo nero
  scuro() { if (this.nero?.isConnected) return; const n = this.nero = document.createElement('div'); n.className = 'nero'; n.innerHTML = '<p>Dito fermo: ci sono<br>Due tocchi: ripeti<br>In giù: togli un ingrediente<br>In su: torna a leggere</p>'; this.el.after(n); const P = document.querySelector('#pause'); if (P) P.style.opacity = .18; let g = null, ult = 0, tm; const via = () => { clearTimeout(tm); };
    n.onpointerdown = e => { e.preventDefault(); g = { x: e.clientX, y: e.clientY, t: performance.now() }; via(); tm = setTimeout(() => { if (!g) return; g = null; this.api.buzz(45); n.classList.add('ok'); setTimeout(() => n.classList.remove('ok'), 260); this.fai('pronta'); }, 850); }; n.onpointermove = e => { if (g && Math.hypot(e.clientX - g.x, e.clientY - g.y) > 16) via(); }; n.onpointercancel = () => { g = null; via(); };
    n.onpointerup = e => { via(); if (!g) return; const dy = e.clientY - g.y, dx = e.clientX - g.x, dt = performance.now() - g.t; g = null; if (Math.abs(dy) > 60 && Math.abs(dy) > Math.abs(dx)) { this.api.buzz(20); this.fai(dy > 0 ? 'toglivoce' : 'leggi'); } else if (Math.hypot(dx, dy) < 16 && dt < 350) { const t = performance.now(); if (t - ult < 420) { ult = 0; this.api.buzz(20); this.avviaVoce(); } else ult = t; } }; }
  luce() { this.nero?.remove(); this.nero = null; const P = document.querySelector('#pause'); if (P) P.style.opacity = ''; }
  a_leggi() { const s = this.s; s.buio = false; s.v = this.tappa().r.length; this.tace(); this.lista_ = null; this.luce(); }
  a_buio() { this.s.buio = true; this.lista_ = null; }
  // toglie l'ultimo ingrediente sentito, e lo dice
  a_toglivoce() { const s = this.s, R = this.tappa().r, i = [...R.keys()].reverse().find(i => i < Math.max(1, s.v) && !s.tol.includes(i)); if (i === undefined || R.length - s.tol.length < 2) return; s.tol.push(i); const l = this.lista_, da = l ? l.L.slice(0, l.i).filter(x => x.i !== i).length : 0; this.di(`Tolto: ${(SENSI[R[i][0]]?.[0] || R[i][0]).toLowerCase()}.`, () => { if (!this.lista_) return; this.lista_ = { L: this.battute(), i: da, att: this.now + 1.5, st: 'att' }; }); if (l) l.st = 'dice'; }
  a_togli(i) { const s = this.s, k = s.tol.indexOf(+i); if (k >= 0) s.tol.splice(k, 1); else if (this.tappa().r.length - s.tol.length > 1) s.tol.push(+i); }
  a_altro() { if (!this.tutti_()) { this.s.v++; this.suono('carta'); } }
  a_pronta() { if (!this.inTappa()) return; this.tace(); this.lista_ = null; const tolti = this.s.tol.length; this.s.v = 0; this.s.tol = []; this.compiuta(tolti); }
  // ---- la pagina da leggere: ogni ingrediente ha già il suo posto, così niente si sposta
  tappaHtml(testa) {
    const s = this.s, T = this.tappa(), pr = this.tutti_(); return `${testa}<div class="gu-t"><p>${esc(T.t || '')}</p></div><div class="gu-r">${T.r.map(([k, t], i) => { const [n, c] = SENSI[k] || [k, 'var(--ink)'], su = i < s.v, via = s.tol.includes(i); return `<button data-a="togli" data-v="${i}" data-no style="--c:${c};opacity:${su ? via ? .35 : 1 : .22}" ${su ? '' : 'disabled'}><span style="${via ? 'text-decoration:line-through' : ''};visibility:${su ? 'visible' : 'hidden'}"><b>${n}</b> ${esc(t)}</span></button>`; }).join('')}</div><p class="dim gu-n">${esc(this.nota_ || (pr ? (T.poi || (T.r.length > 1 ? 'Troppo? Tocca un ingrediente per toglierlo.' : '')) : ''))}</p><div class="fondo giu gu-f"><button class="tb gu-p ${pr ? 'y' : ''}" ${pr ? 'data-tieni="pronta"' : 'data-a="altro"'}><i></i><span>${pr ? T.tieni || 'Quando c’è tutto, tieni il dito qui' : s.v ? 'Un altro ingrediente' : 'Comincia la ricetta'}</span></button>${bt('Ascolta', 'buio', '', { c: 'c' })}</div>`;
  }
  // un tasto con data-tieni="azione" si attiva tenendolo premuto
  gesti() { let tm, b; const via = () => { clearTimeout(tm); b?.classList.remove('giu_'); b = null; }; this.el.addEventListener('pointerdown', e => { const q = e.target.closest?.('[data-tieni]'); if (!q || this.over) return; e.preventDefault(); via(); b = q; q.classList.add('giu_'); tm = setTimeout(() => { const a = q.dataset.tieni; via(); this.api.buzz(40); this.fai(a, q.dataset.v || ''); }, 850); }); for (const k of ['pointerup', 'pointercancel', 'pointerleave']) this.el.addEventListener(k, via); this.el.addEventListener('contextmenu', e => { if (e.target.closest?.('[data-tieni]')) e.preventDefault(); }); }
  cancel() { super.cancel?.(); if (this.lista_ && this.lista_.st === 'dice') { this.tace(); this.lista_.st = 'att'; this.lista_.att = 0; } }
  stop() { this.tace(); this.luce(); super.stop(); }
  fine(...a) { this.tace(); this.luce(); super.fine(...a); }
}
