// Dentro: una storia a passi. Prima di andare avanti si compone in testa una ricetta di immagine, suono, corpo, emozione e dubbio.
import { Guida, bt, esc, ai } from '../../js/guida.js';
import { scorta } from '../../js/scorta.js';
import { STORIE } from './storie.js';
export default class extends Guida {
  static async genera() {
    const T = { type: 'string' }, O = p => ({ type: 'object', additionalProperties: false, required: Object.keys(p), properties: p }), E = Object.values(STORIE[0].P[2].r).map(x => x[1]).join(' / ');
    const j = await ai.chiedi(`Scrivi una storia originale in sette passi per un gioco di immaginazione. Seconda persona, presente, italiano semplice e preciso. Realistica, umana, con una piccola tensione che si risolve senza spiegare troppo; niente magia, niente morale, niente stranezze gratuite, niente frasi da poster. Mai aggettivi al maschile o al femminile riferiti a chi legge. Luoghi e mestieri diversi da: ${STORIE.map(s => `${s.n} (${s.d})`).join('; ')}. Titolo di 1-3 parole e una riga di descrizione. Ogni passo: testo di 35-50 parole, più una ricetta: immagine (un dettaglio visivo concreto), suono, corpo (una sensazione fisica), emozione (nominata con esattezza, anche mista), dubbio (un pensiero di chi legge, sotto forma di domanda breve). Ogni ingrediente massimo 18 parole. I dettagli devono tornare da un passo all’altro. Esempio di ricetta: ${E}`, [], O({ titolo: T, descrizione: T, passi: { type: 'array', items: O({ testo: T, immagine: T, suono: T, corpo: T, emozione: T, dubbio: T }) } }));
    if (j.passi.length < 4) throw new Error('La storia è arrivata troppo corta. Riprova.'); return [{ n: j.titolo, d: j.descrizione, P: j.passi.map(p => ({ t: p.testo, r: ['immagine', 'suono', 'corpo', 'emozione', 'dubbio'].map(k => [k, p[k]]) })) }];
  }
  constructor(api) { super(api); this.T = [...STORIE, ...scorta.pacchetti('dentro')]; this.avvia(); }
  nuova() { return { pagina: 'intro', n: 0, tolti: 0, ...this.inizio() }; }
  get storia() { return this.T.find(x => x.id === this.s.id) || STORIE[0]; }
  get usa() { return this.by(['immagine', 'corpo', 'emozione'], ['immagine', 'suono', 'corpo', 'emozione'], ['immagine', 'suono', 'corpo', 'emozione', 'dubbio']); }
  inTappa() { return this.s.pagina === 'passo'; }
  tappa() { const p = this.storia.P[this.s.n], U = this.usa; return { t: p.t, r: p.r.filter(x => U.includes(x[0])) }; }
  a_storia(id) { const s = this.s; s.id = id; s.n = 0; s.pagina = 'passo'; this.azzera(); scorta.segna('dentro', id); }
  compiuta(tolti) { const s = this.s; s.tolti += tolti; if (++s.n >= this.storia.P.length) { s.n = this.storia.P.length - 1; s.pagina = 'fine'; this.suono('vinci'); } }
  a_fine() { const s = this.s; this.score = this.storia.P.length * 100; this.fine(3, [['Passi', this.storia.P.length], ['Ingredienti a passo', this.usa.length], ['Ingredienti tolti', s.tolti]], this.storia.n); }
  html() {
    const s = this.s, testa = (t, d) => `<div style="padding-right:56px;min-height:46px"><h3 style="margin:0">${t}</h3><span class="dim pic">${d}</span></div>`;
    if (s.pagina === 'intro') { const V = scorta.viste('dentro'), q = scorta.conto('dentro', STORIE.length); return testa('Dentro', 'Una storia da comporre in testa') + `<p style="margin:0">Prima di ogni passo ricevi una <b>ricetta</b>: ${this.by('un’immagine, una sensazione, un’emozione', 'un’immagine, un suono, una sensazione, un’emozione', 'un’immagine, un suono, una sensazione, un’emozione e un dubbio')}. Aggiungi una cosa alla volta senza perdere le altre. Quando c’è tutto, tieni il dito fermo.</p><div class="col">${this.T.map(x => bt(`${esc(x.n)}<small>${esc(x.d)}${V.includes(x.id) ? ', già vissuta' : ''}</small>`, 'storia', x.id, { c: 'c' + (V.includes(x.id) ? '' : ' y') })).join('')}</div><p class="dim pic">Storie nuove: ${q.nuove} su ${q.t}.${q.nuove ? '' : ' Nella schermata del gioco puoi crearne altre con l’AI.'}</p>`; }
    if (s.pagina === 'fine') return testa(esc(this.storia.n), 'La storia finisce qui') + `<div style="margin-block:auto"><p style="font-size:21px">Resta ancora un momento dove sei.</p><p style="font-size:21px">Quale ingrediente è rimasto, senza cercarlo?</p></div><div class="fondo giu">${bt('Torna fuori', 'fine', '', { c: 'c y', s: 'width:100%' })}</div>`;
    return this.tappaHtml(testa(esc(this.storia.n), `Passo ${s.n + 1} di ${this.storia.P.length}`));
  }
  mossa() { const s = this.s; return s.pagina === 'intro' ? ['storia', this.r.pick(this.T).id] : s.pagina === 'fine' ? ['fine'] : this.buio ? ['leggi'] : this.tutti_() ? ['pronta'] : ['altro']; }
}
