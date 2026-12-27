// L'istante prima: tu sai che cosa sta per succedere, il personaggio no. Costruisci il suo stato d'animo e tieni fuori quello che sai.
import { segue, quanto, posto } from '../../js/tavolo.js';
import { Guida, bt, esc, ai } from '../../js/guida.js';
import { scorta } from '../../js/scorta.js';
import { SCENE } from './scene.js';
export default class extends Guida {
  static async genera() {
    const T = { type: 'string' }, O = p => ({ type: 'object', additionalProperties: false, required: Object.keys(p), properties: p }), E = SCENE[4];
    const j = await ai.chiedi(`Un gioco di immaginazione: chi gioca sa che cosa sta per succedere, il personaggio no. Scrivi 6 scene nuove, in italiano, realistiche e umane, diverse da: ${SCENE.map(s => s.n).join(', ')}. Per ogni scena: titolo (1-4 parole); chi (solo il nome del personaggio); scena (35-45 parole, presente, terza persona, che cosa fa in questo momento); sai (una frase: che cosa sta per succedere, a insaputa del personaggio); immagine, corpo, emozione (la ricetta del SUO stato d’animo, massimo 16 parole l’una, senza traccia di ciò che sta per succedere); possibile (un pensiero in prima persona che può davvero avere adesso, massimo 14 parole, banale e vero); traditi: tre pensieri plausibili che però contengono, in modo sottile, qualcosa che solo chi legge può sapere, ciascuno con perche (una frase che spiega che cosa tradisce). Niente sciagure crudeli, niente magia. Esempio: ${JSON.stringify(E)}`, [], O({ scene: { type: 'array', items: O({ titolo: T, chi: T, scena: T, sai: T, immagine: T, corpo: T, emozione: T, possibile: T, traditi: { type: 'array', items: O({ pensiero: T, perche: T }) } }) } }));
    return j.scene.filter(x => x.traditi.length > 1).map(x => ({ n: x.titolo, chi: x.chi, t: x.scena, sai: x.sai, r: ['immagine', 'corpo', 'emozione'].map(k => [k, x[k]]), si: x.possibile, no: x.traditi.slice(0, 3).map(q => [q.pensiero, q.perche]) }));
  }
  constructor(api) { super(api); this.T = [...SCENE, ...scorta.pacchetti('istante')]; this.avvia(); }
  nuova() { const V = scorta.viste('istante'), L = this.r.shuffle([...this.T]).sort((a, b) => V.includes(a.id) - V.includes(b.id)).slice(0, 5).map(x => x.id); return { pagina: 'intro', L, n: 0, ok: 0, ...this.inizio() }; }
  get sc() { return this.T.find(x => x.id === this.s.L[this.s.n]) || SCENE[0]; }
  inTappa() { return this.s.pagina === 'scena'; }
  tappa() { const c = this.sc; return { t: c.t, r: [['sai', c.sai], ...c.r], poi: `Adesso metti da parte quello che sai. Resta solo ${c.chi}.`, tieni: `Quando sei solo ${c.chi}, tieni il dito qui` }; }
  a_via() { this.s.pagina = 'scena'; scorta.segna('istante', this.sc.id); this.azzera(); }
  compiuta() { const s = this.s, c = this.sc; s.pagina = 'pensiero'; s.sc = null; s.o = this.r.shuffle([0, 1, 2, ...(this.lv ? [3] : [])].filter(i => i <= c.no.length)); }
  a_pensa(i) { const s = this.s; if (s.sc !== null) return; s.sc = +i; const ok = s.o[+i] === 0; if (ok) s.ok++; this.suono(ok ? 'si' : 'no'); }
  a_dopo() { const s = this.s; if (++s.n >= s.L.length) { s.n = s.L.length - 1; s.pagina = 'fine'; } else this.a_via(); }
  a_fine() { const s = this.s, n = s.L.length; this.score = s.ok * 200; this.fine(s.ok >= n ? 3 : s.ok >= n - 1 ? 2 : s.ok >= n - 3 ? 1 : 0, [['Pensieri giusti', `${s.ok} su ${n}`]], 'L’istante dopo'); }
  html() {
    const s = this.s, c = this.sc, testa = (t, d) => `<div style="padding-right:56px;min-height:46px"><h3 style="margin:0">${t}</h3><span class="dim pic">${d}</span></div>`, q = scorta.conto('istante', SCENE.length);
    if (s.pagina === 'intro') return testa('L’istante prima', 'Cinque scene') + `<div style="margin-block:auto"><p>Tu sai che cosa sta per succedere. Il personaggio no.</p><p>Costruisci il suo stato d’animo, e poi <b>metti da parte quello che sai</b>. Quando ci riesci, tieni il dito fermo.</p><p>Alla fine di ogni scena scegli il solo pensiero che può davvero avere in testa. Gli altri si tradiscono: contengono qualcosa che sai soltanto tu.</p></div><p class="dim pic">Scene mai viste: ${q.nuove} su ${q.t}.${q.nuove < 5 ? ' Nella schermata del gioco puoi crearne altre con l’AI.' : ''}</p><div class="fondo giu">${bt('Comincia', 'via', '', { c: 'c y', s: 'width:100%' })}</div>`;
    if (s.pagina === 'pensiero') { const f = s.sc !== null, ok = f && s.o[s.sc] === 0, P = i => i ? c.no[i - 1][0] : c.si; return testa(esc(c.n), `Che cosa pensa ${esc(c.chi)}, in questo istante?`) + `<div class="col" style="gap:9px">${s.o.map((i, j) => bt(`«${esc(P(i).replace(/[.]$/, ''))}»`, 'pensa', j, { off: f, s: `text-align:left;font-size:17px;line-height:1.3;min-height:66px;opacity:1;${f ? i === 0 ? 'background:var(--mint);color:var(--bg)' : j === s.sc ? 'background:var(--red);color:var(--bg)' : 'opacity:.5' : ''}` })).join('')}</div><p data-f="spiega" style="min-height:84px;margin:0">${f ? ok ? `Sì. Dentro ${esc(c.chi)} non c’è traccia di quello che sta per succedere.` : esc(c.no[s.o[s.sc] - 1][1]) : ''}</p><div class="fondo giu">${f ? segue('dopo', quanto(ok, ok ? 'dentro non c’è traccia di quello che sta per succedere' : c.no[s.o[s.sc] - 1][1]) + 1) : posto}</div>`; }
    if (s.pagina === 'fine') return testa('L’istante dopo', `Pensieri giusti: ${s.ok} su ${s.L.length}`) + `<div style="margin-block:auto">${s.L.map(id => this.T.find(x => x.id === id)).filter(Boolean).map(x => `<p style="margin:0 0 12px"><b>${esc(x.n)}</b><br><span class="dim">${esc(x.sai)}</span></p>`).join('')}</div><div class="fondo giu">${bt('Chiudi', 'fine', '', { c: 'c y', s: 'width:100%' })}</div>`;
    return this.tappaHtml(testa(esc(c.n), `Scena ${s.n + 1} di ${s.L.length}`));
  }
  mossa() { const s = this.s; return { intro: ['via'], fine: ['fine'], pensiero: s.sc === null || s.sc === undefined ? ['pensa', this.r() < .7 ? s.o?.indexOf(0) : 0] : ['dopo'] }[s.pagina] || (this.buio ? ['leggi'] : this.tutti_() ? ['pronta'] : ['altro']); }
}
