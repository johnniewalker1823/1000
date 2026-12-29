import { Foto, bt, misura, diverso } from '../../js/foto.js';
// Il telefono guarda mentre cammini. Il tempo è diviso in tanti tratti quanti sono i fotogrammi da tenere: in ognuno resta il più nitido fra quelli presi a istanti casuali.
const mmss = t => `${Math.floor(t / 60)}:${String(Math.floor(t % 60)).padStart(2, '0')}`;
export default class extends Foto {
  get dura() { return +this.api.opt.durata * 60; }
  get quanti() { return Math.max(6, Math.min(12, this.quante + 3)); }
  a_apri() { this.apri(); }
  a_filma() { if (!this.pronto) return; const s = this.s; s.fase = 'filma'; s.t = 0; this.tr = []; this.pros = 1; this.ul = null; this.sveglio(); }
  a_ferma() { this.finito(); } a_togli(i) { this.foto.splice(+i, 1); } a_invia() { this.foto.length && this.pensa(); } a_dacapo() { this.foto = []; this.s.fase = 'inizio'; }
  finito() { const s = this.s; if (s.fase !== 'filma') return; this.spegni(); this.foto = []; const b = this.tr.filter(Boolean).filter((x, i, l) => !l.slice(0, i).some(y => y && diverso(x.mini, y.mini) < 5)); if (b.length < 1) { s.fase = 'inizio'; s.err = 'Non ho nessun fotogramma abbastanza nitido. Tieni il telefono più fermo e riprova.'; return this.disegna(); } b.forEach(x => this.aggiungi(x.c)); this.tr = []; this.api.buzz(200); this.suono('vinci'); if (this.api.opt.rivedi === 'si') { s.fase = 'rivedi'; this.disegna(); } else this.pensa(); }
  tempo() {
    const s = this.s; if (s.fase !== 'filma') return; const n = performance.now(), dt = this.ul ? (n - this.ul) / 1000 : 0; this.ul = n; if (dt > 2) { this.sveglio(); this.vd.play().catch(() => {}); return; } s.t += dt; // un salto lungo = schermo spento o altra app: quel tempo non conta
    if (this.st && !this.st.active) return this.finito(); if (s.t >= this.dura) return this.finito(); const e = this.el.querySelector('#tm'); if (e) { const q = mmss(this.dura - s.t); if (e.textContent !== q) e.textContent = q; } if (s.t < this.pros) return; const L = this.dura / this.quanti; this.pros = s.t + Math.min(L / 6, 4) * (.6 + this.r() * .8); const v = this.vd; if (!v.videoWidth) return; const k = Math.floor(s.t / L), m = misura(v, v.videoWidth, v.videoHeight); if (m.nit > 12 && m.nit > (this.tr[k]?.nit || 0) * 1.05) this.tr[k] = { ...m, c: this.scatta() };
  }
  pagina_() {
    const s = this.s, d = this.api.opt.durata, T = '<div class="testa"></div>';
    if (s.fase === 'mira') return T + `<div id="vd"></div><p>Tieni il telefono dritto davanti a te, all’altezza del petto. Poi guarda la strada, non lo schermo.</p><div class="giu">${bt(this.pronto ? 'Comincia a camminare' : 'Apro la fotocamera', 'filma', '', { c: 'c y', off: !this.pronto })}</div>`;
    if (s.fase === 'filma') return `<div class="testa"></div><p id="tm" class="num" style="font:800 110px/1 Display,sans-serif;text-align:center;margin-top:calc(var(--pieno,100dvh)*.24)">${mmss(this.dura - s.t)}</p><p class="dim" style="text-align:center">Sto guardando con te. Lo schermo deve restare acceso, e Mille in primo piano.</p><div id="vd" style="position:absolute;width:2px;height:2px;overflow:hidden;opacity:.01"></div><div class="giu">${bt('Basta così', 'ferma', '', { c: 'c' })}</div>`;
    if (s.fase === 'rivedi') return T + `<h2>Cosa mandi</h2><p class="dim">Tocca una foto per toglierla. Se le guardi con attenzione, le domande diventano più facili.</p><div class="g3">${this.foto.map((f, i) => `<button class="tb" style="padding:0;overflow:hidden" data-a="togli" data-v="${i}" aria-label="Togli la foto ${i + 1}"><img src="${f.url}" alt="" style="display:block;width:100%;aspect-ratio:3/4;object-fit:cover"></button>`).join('')}</div><div class="fondo giu">${bt(this.foto.length ? `Manda ${this.foto.length === 1 ? 'la foto' : `le ${this.foto.length} foto`}` : 'Ricomincia', this.foto.length ? 'invia' : 'dacapo', '', { c: 'c y' })}</div>`;
    return T + `<h2>${d === '1' ? 'Un minuto' : d + ' minuti'} di strada</h2>${this.errore}<p>La fotocamera guarda insieme a te. Alla fine ti chiedo ${this.quante} cose su quello che hai incontrato.</p><p class="dim">Il video non viene registrato: restano al massimo ${this.quanti} fotogrammi, presi a caso. Finita la passeggiata serve la connessione.</p><div class="giu">${bt('Apri la fotocamera', 'apri', '', { c: 'c y' })}</div>`;
  }
  a_niente() {} auto() { return { inizio: ['apri'], mira: this.pronto ? ['filma'] : null, rivedi: ['invia'] }[this.s.fase]; }
}
