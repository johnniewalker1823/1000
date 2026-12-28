import { Studio, GENTE_TV, euro, mila, orologio, applauso, rumore, bt, esc } from '../../js/studio.js';
import { attore } from '../../js/attori.js';
import { scorta } from '../../js/scorta.js';
import { FINALI } from './finali.js';
import { CORREGGI, INDIZI, DATE, SCINTILLE, DUELLI } from './prove.js';
import { DOMANDE, NOMI_MATERIE } from './domande.js';
import * as R from './regole.js';
scorta.banca('unapercinque', FINALI); DOMANDE.base = DOMANDE.length;
const DATI = { correggi: CORREGGI, indizi: INDIZI, date: DATE, scintille: SCINTILLE, duelli: DUELLI, domande: DOMANDE, finali: FINALI };
const BANCHE = { correggi: CORREGGI, indizi: INDIZI, date: DATE, scintilla: SCINTILLE, duelli: DUELLI, domande: DOMANDE }, idb = k => 'unapercinque-' + k;
const buono = f => f && typeof f.p === 'string' && /^[a-zàèéìòù]{3,12}$/.test(f.p) && Array.isArray(f.i) && f.i.length === 5 && f.i.every(x => Array.isArray(x) && x.length === 2 && x.every(y => typeof y === 'string' && y) && x[0].length < 15 && R.nudo(x[1]).includes(R.nudo(f.p).slice(0, Math.max(2, f.p.length - 1))));
const TEMA = { a: '#0f2b33', b: '#0b1530', c: '#1c8f86', l: '#7ff0d2', p: '#123a44' };
const D = {
  via: ['Buonasera! Siete in sei, e nel finale c’è posto per una sola voce.', 'Benvenuti. Tre prove, tre duelli, e poi si fa sul serio.', 'Si parte in sei. Tenete stretto quel leggio.'],
  si: ['Giusto.', 'Esatto.', 'Sì, è così.', 'Bene!', 'Perfetto.', 'Proprio quella.'], no: ['No.', 'Purtroppo no.', 'Non è questa.', 'Eh no.', 'Peccato, no.'],
  sfida: ['Secondo errore per X. Scegli chi sfidare.', 'X va al duello. Con chi?'], sfidaTu: ['Secondo errore. Vai al duello: chi vuoi sfidare?'],
  duello: ['Definizione, parola, e la mano passa. Chi finisce il tempo saluta.', 'Due orologi. Corre quello di chi deve rispondere.'],
  fuori: ['X ci lascia. Un applauso!', 'Si spegne il leggio di X. Grazie davvero.', 'X esce a testa alta.'],
  terz: ['Siete in tre. Quattro materie, tre valori: scegli bene.'], tuoT: ['Scegli una materia e quanto rischiare.', 'Tocca a te. Quale casella?'],
  raf: ['Cento secondi. Chi sbaglia o tace passa la domanda all’altro. Chi ha la mano alla fine, vince.'],
  cop: ['Una delle due parole è legata alla soluzione. Quale?', 'Prossima coppia. Senti quale suona bene.', 'Quale ti porta alla parola?'],
};
const CSS = `.upc-t{display:flex;align-items:center;gap:10px;justify-content:space-between;min-height:34px}.upc-t b{font:800 21px/1.05 Display,sans-serif;color:#7ff0d2;text-transform:uppercase}.upc-t span{font-size:15px;color:#cfe0e6;text-align:right}
.upc-q{background:linear-gradient(170deg,#fffdf3,#efe6cf);color:#1b2033;border-radius:14px;min-height:112px;display:grid;place-content:center;text-align:center;padding:10px 14px;font:700 21px/1.28 Body,sans-serif;box-shadow:0 4px 12px #0006}.upc-q small{font:600 15px/1.25 Body,sans-serif;color:#5b5f70;display:block;margin-bottom:3px}.upc-q s{color:#b3361f;text-decoration-thickness:3px}.upc-q u{text-decoration:none;color:#0d7a5e}
.upc-in{display:flex;gap:7px;flex-wrap:wrap;justify-content:center}.upc-in i{font:800 19px/1 Display,sans-serif;font-style:normal;background:#173a52;color:#fff;padding:9px 12px 7px;border-radius:9px}
.upc-o{display:grid;gap:8px;grid-template-columns:1fr 1fr}.upc-o.tre{grid-template-columns:1fr 1fr 1fr}.upc-o.uno{grid-template-columns:1fr}.upc-o .tb{min-height:58px;padding:6px 8px;text-align:center;font-size:18px;line-height:1.15;opacity:1}.upc-o.tre .tb{font-size:16px;padding:6px 4px;overflow-wrap:anywhere}.upc-o .si{background:#1f9d6b!important;border-color:#8df0b8!important;color:#fff!important}.upc-o .no{background:#b4381e!important;border-color:#ff9d85!important;color:#fff!important}.upc-o .off{opacity:.28}.upc-o .tb:disabled:not(.off):not(.si):not(.no){opacity:.82}
.upc-o,.upc-g,.upc-f{flex:1 1 auto!important;max-height:340px;grid-auto-rows:minmax(min-content,1fr)}.upc-g{grid-template-rows:repeat(4,auto minmax(46px,1fr))}
.upc-an{font:800 26px/1 Display,sans-serif!important}
.upc-ce{display:flex;gap:4px;justify-content:center;min-height:46px}.upc-ce span{flex:0 1 40px;min-width:0;height:46px;border-radius:7px;background:#12384a;border-bottom:4px solid #7ff0d2;display:grid;place-items:center;font:800 27px/1 Display,sans-serif;color:#7ff0d2;padding-top:3px}.upc-ce .io{color:#1b2033;background:#ffe08a;border-color:#ffc233}.upc-ce .cu{box-shadow:0 0 0 2px #ffc233}
.upc-du{display:grid;grid-template-columns:1fr 1fr;gap:10px}.upc-du>div{border-radius:11px;padding:6px 9px 8px;background:#101a33;border:2px solid #2b3a5c}.upc-du>div.at{border-color:var(--c);box-shadow:0 0 14px var(--c)}.upc-du b{display:flex;justify-content:space-between;font:700 17px/22px Body,sans-serif;color:var(--c)}.upc-du .fe{height:26px;border-radius:7px;background:#060a18;text-align:center;font:800 18px/27px Display,sans-serif;color:#9fb0c8}
.upc-ch{display:grid;grid-template-columns:repeat(auto-fit,minmax(150px,1fr));gap:9px}.upc-ch .tb{display:grid;grid-template-columns:62px 1fr;gap:8px;align-items:center;min-height:74px;padding:0 8px 0 4px;overflow:hidden;text-align:left;border-color:var(--c)}.upc-ch .tb>span:first-child{height:74px;position:relative;overflow:hidden}.upc-ch svg{position:absolute;width:116px;height:220px;left:-27px;top:-14px;max-width:none}.upc-ch b{display:block;color:var(--c);font-size:18px}.upc-ch small{font-size:14px;line-height:1.15;margin:0}
.upc-g{display:grid;grid-template-columns:1fr 1fr 1fr;gap:7px}.upc-g h4{grid-column:1/-1;margin:3px 0 -3px;font:700 16px/20px Body,sans-serif;color:#7ff0d2}.upc-g .tb{min-height:46px;text-align:center;font:800 19px/1 Display,sans-serif;padding:4px}.upc-g .tb small{font:600 14px/1 Body,sans-serif;margin:1px 0 0}
.upc-pr{display:grid;gap:8px}.upc-pr div{display:grid;grid-template-columns:52px 1fr;gap:10px;align-items:center;background:#101f38;border-radius:12px;padding:7px 10px;font-size:15px;line-height:1.25;color:#d9e4ee}.upc-pr svg{width:52px;height:52px}.upc-pr b{display:block;font-size:17px;color:#fff}
.upc-f{display:grid;gap:7px}.upc-f>div{display:grid;grid-template-columns:1fr 1fr;gap:8px}.upc-f .tb{min-height:50px;text-align:center;font:800 20px/1 Display,sans-serif;padding:4px;opacity:1}.upc-f .tb:disabled{opacity:1}.upc-f .vuo{opacity:.35!important}.upc-f .ok{background:#1f9d6b;border-color:#8df0b8;color:#fff}.upc-f .ko{opacity:.25!important}
.upc-m{text-align:center;font:800 27px/1 Display,sans-serif;color:#ffd257}.upc-m{margin:0}.upc-m small{display:inline-block;font:600 15px/1.25 Body,sans-serif;color:#cfe0e6}
.upc-te{display:grid;grid-template-columns:repeat(var(--n),1fr);gap:8px;margin-top:auto}.upc-te .tb{min-height:58px;padding:4px 0 0;text-align:center;font:800 28px/1 Display,sans-serif;background:linear-gradient(170deg,#fffdf3,#e9dfc4);color:#1b2033;border-color:#fff}.upc-te .tb:disabled{opacity:.2}.upc-te .tb.fe{opacity:.55}.upc-te.du{grid-template-rows:58px 58px}.upc-te .tb.pas{grid-row:2;grid-column:-2/-1;font:700 15px/1 Body,sans-serif;padding:0;background:#173a52;color:#fff;border-color:#2b5a78}.upc-te.fi .tb{min-height:52px}.upc-pa{display:grid;grid-template-columns:1fr 1fr;gap:8px}.upc-pa .tb{text-align:center;min-height:50px}.upc-vu{visibility:hidden}
.upc-ri{position:relative;height:24px;border-radius:7px;background:#060a18;overflow:hidden}.upc-ri i{position:absolute;inset:0 auto 0 0;width:100%;background:#a9761a}.upc-ri.cor i{background:#d8432a}.upc-ri em{position:relative;display:block;text-align:center;font:700 14px/24px Body,sans-serif;font-style:normal;color:#fff}
.upc-l{display:flex;flex-wrap:wrap;gap:6px;justify-content:center}.upc-l i{font:800 19px/1 Display,sans-serif;font-style:normal;background:linear-gradient(170deg,#fffdf3,#efe6cf);color:#1b2033;border-radius:8px;padding:10px 11px 8px}
.upc-le{display:grid;gap:5px;font-size:17px;line-height:1.25}.upc-le p{margin:0;padding:7px 11px;background:#101f38;border-radius:9px;color:#e8eef6}.upc-le b{color:#ffd257}
@media (max-height:700px) and (orientation:portrait){.upc-q{min-height:92px;font-size:19px}.upc-o .tb{min-height:50px}.upc-g .tb{min-height:42px}.upc-g h4{font-size:15px;line-height:17px}.upc-f .tb{min-height:44px}.upc-pr div{font-size:14px;padding:5px 9px}}
@media (orientation:landscape) and (max-height:560px){.upc-q{min-height:74px;font-size:18px;padding:7px 12px}.upc-o .tb{min-height:46px}.upc-g{grid-template-columns:1.1fr 1fr 1fr 1fr;align-items:center;grid-template-rows:none}.upc-g h4{grid-column:1;margin:0}.upc-ce,.upc-ce span{min-height:38px;height:38px}.upc-f .tb{min-height:44px}.upc-pr svg{width:40px;height:40px}.upc-pr+.upc-m{display:none}.upc-pr{gap:5px}.upc-pr div{grid-template-columns:40px 1fr;padding:5px 9px}}`;
// un disegno per ogni prova
const DIS = {
  correggi: '<rect x="8" y="10" width="42" height="42" rx="5" fill="#fffaf0"/><path d="M14 20h30M14 40h22" stroke="#5b6b86" stroke-width="3"/><path d="M14 30h16" stroke="#5b6b86" stroke-width="3"/><path d="M32 30h13M32 27l13 6" stroke="#d8432a" stroke-width="3"/><path d="M38 50L54 30l5 4-16 20-7 2z" fill="#f0b13a" stroke="#6b4210" stroke-width="1.5"/>',
  indizi: '<path d="M30 6v14M10 48l12-13M50 48L38 35" stroke="#7ff0d2" stroke-width="3"/><circle cx="30" cy="8" r="7" fill="#ffc233"/><circle cx="9" cy="49" r="7" fill="#ff8a6b"/><circle cx="51" cy="49" r="7" fill="#8db8f2"/><circle cx="30" cy="29" r="11" fill="#fffaf0"/><path d="M26.500 26.500q0-4 3.700-4t3.700 3.600q0 2-2 3t-1.600 3M30.200 35v.6" stroke="#1b2033" stroke-width="2.500" fill="none" stroke-linecap="round"/>',
  date: '<rect x="8" y="12" width="44" height="40" rx="5" fill="#fffaf0"/><path d="M8 17q0-5 5-5h34q5 0 5 5v7H8z" fill="#d8432a"/><path d="M18 7v9M42 7v9" stroke="#cfd7e6" stroke-width="4" stroke-linecap="round"/><text x="30" y="45" text-anchor="middle" font-family="Display,sans-serif" font-weight="800" font-size="18" fill="#1b2033">1492</text>',
  scintilla: '<g fill="#173f57">' + [0, 1, 2].flatMap(y => [0, 1, 2].map(x => `<rect x="${7 + x * 16}" y="${7 + y * 16}" width="14" height="14" rx="3"${x === 2 && y === 1 ? ' fill="#5a2a1a"' : ''}/>`)).join('') + '</g><path d="M49 14l-9 16h7l-5 15 14-20h-8l6-11z" fill="#ffd23f" stroke="#a45a08" stroke-width="1.500"/>'
};
const ESEMPI = {
  correggi: 'Il gatto <s>abbaia</s> <u>miagola</u>',
  indizi: '<div class="upc-in"><i>Neve</i><i>Carota</i><i>Sciarpa</i></div><u>pupazzo</u>',
  date: 'L’Italia vince i Mondiali in Germania: <u>2006</u>',
  scintilla: '<small>Quali sono frutti?</small><u>pera</u>, <u>mela</u>, <u>uva</u> vanno bene. <s>patata</s> è la scintilla.'
};
const dis = k => `<svg viewBox="0 0 60 60" aria-hidden="true">${DIS[k]}</svg>`;
export default class extends Studio {
  static css = CSS;
  static async genera(ai) {
    const j = await ai.chiedi(`Finali di un gioco a parole in italiano: una parola segreta e cinque indizi, ognuno legato alla parola da un modo di dire, un titolo famoso, un oggetto o un fatto noto a tutti. Ogni legame dev’essere vero e d’uso comune: se hai un dubbio, scartalo. p = parola segreta, un nome comune minuscolo di 3-12 lettere; i = cinque indizi, ognuno con «parola» (una parola sola, che non contenga la parola segreta) e «legame» (la frase o il titolo per esteso, con dentro la parola segreta).\nEsempi:\n${FINALI.slice(0, 5).map(f => `${f.p}: ${f.i.map(x => `${x[0]} (${x[1]})`).join(', ')}`).join('\n')}\nParole già usate: ${FINALI.map(f => f.p).join(', ')}.\nCrea 15 finali con parole nuove.`, [], { type: 'object', additionalProperties: false, required: ['finali'], properties: { finali: { type: 'array', items: { type: 'object', additionalProperties: false, required: ['p', 'i'], properties: { p: { type: 'string' }, i: { type: 'array', items: { type: 'object', additionalProperties: false, required: ['parola', 'legame'], properties: { parola: { type: 'string' }, legame: { type: 'string' } } } } } } } } });
    const gia = new Set(FINALI.map(f => f.p)); return j.finali.map(f => ({ p: String(f.p).toLowerCase().trim(), i: (f.i || []).map(x => [x.parola, x.legame]) })).filter(f => buono(f) && !gia.has(f.p) && new Set(f.i.map(x => x[0])).size === 5);
  }
  constructor(api) { super(api, TEMA, 'nico'); this.avvia(); }
  avvia() { const v = this.api.load(this.chiave); if (v && v.v !== R.VER) this.api.nuova = true; super.avvia(); }
  nuova() {
    const r = this.r, B = {}; for (const k in BANCHE) B[k] = scorta.ordine(r, idb(k), BANCHE[k]); B.finali = scorta.ordine(r, 'unapercinque', FINALI).filter(i => buono(FINALI[i]));
    const s = R.nuova(r, r.shuffle(Object.keys(GENTE_TV)).slice(0, 5), B); s.tuoi = [...s.vivi]; s.es = {}; s.dico = {}; s.cond = { es: 'sorride', dice: this.d('via') }; return s;
  }
  d(k, o = {}) { let t = this.r.pick(D[k]); for (const x in o) t = t.replace(x, o[x]); return t; }
  dice(k, es = 'calmo', o) { this.s.cond = { es, dice: D[k] ? this.d(k, o) : k }; }
  n(id) { return id === 'tu' ? 'Tu' : GENTE_TV[id].n; }
  nc(id) { return id === 'tu' ? '<b>te</b>' : `<b>${GENTE_TV[id].n}</b>`; }
  col(id) { return id === 'tu' ? '#ffc233' : GENTE_TV[id].col; }
  faccia(id, e) { if (id !== 'tu') this.s.es[id] = e; }
  parla(id, x) { this.s.dico = id && id !== 'tu' ? { [id]: x } : {}; }
  tutti(e, no) { for (const id of this.s.vivi) if (id !== no) this.faccia(id, e); }
  get chi() { return this.s.vivi[this.s.turno]; }
  usa(k, i) { scorta.segna(k === 'finali' ? 'unapercinque' : idb(k), i); }
  scena() {
    const s = this.s, F = s.fase, prova = ['domanda', 'dopo', 'scegli', 'inProva'].includes(F), ter = ['casella', 'materia', 'dopoT'].includes(F), raf = F === 'raffica' || F === 'dopoR', fin = ['coppie', 'dopoC', 'minuto', 'esito'].includes(F), du = F === 'duello' || F === 'dopoD' ? s.du : null;
    const P = id => prova ? (s.err[id] ? '✕'.repeat(Math.min(2, s.err[id])) : '–') : du ? (id === du.a || id === du.b ? `${du.fatte[id]}` : '') : ter || raf ? s.soldi[id] : null;
    const att = id => du ? du.mano === id && F === 'duello' : F === 'scegli' ? s.sf === id : prova || ter || raf ? this.chi === id : false, spe = id => fin || (du && id !== du.a && id !== du.b);
    const vis = s.vivi.filter(x => x !== 'tu').concat(s.esce && s.esce !== 'tu' ? [s.esce] : []), ord = s.tuoi.filter(x => vis.includes(x)), mostra = ord.length ? ord : [];
    return { turno: F === 'domanda' || F === 'casella' || F === 'materia' || F === 'raffica' ? this.chi : F === 'duello' ? du.mano : F === 'scegli' ? s.sf : null, che: ter ? 'soldi' : raf ? 'raffica' : F, cond: s.cond, gente: mostra.map(id => ({ id, es: s.es[id] || 'calmo', dice: s.dico[id], punti: P(id), attivo: att(id), spento: spe(id) })), tu: { punti: fin ? s.monte : s.vivi.includes('tu') ? P('tu') : '', attivo: fin || att('tu'), nota: fin ? 'il tuo montepremi' : prova ? 'con due errori si va al duello' : du ? (du.a === 'tu' || du.b === 'tu' ? `Passo costa ${R.PASSO} secondi` : 'questo duello si guarda') : ter ? 'il più basso esce' : raf ? (s.ultima ? 'ultima domanda' : 'chi tace perde la mano') : '' }, luci: s.festa ? 'festa' : F === 'minuto' || F === 'duello' ? 'buio' : 'norma' };
  }
  // ---- svolgimento
  auto() {
    const s = this.s, F = s.fase, io = this.chi === 'tu';
    if (F === 'domanda') return io ? null : [1.7 + (s.q.tipo === 'scintilla' ? .2 : .5), () => this.risp(R.sceltaBot(s, this.r, this.chi, this.lv))];
    if (F === 'dopo') return [s.q.ok ? 1.5 : 2.5, this.avantiProva];
    if (F === 'scegli') return s.sf === 'tu' ? null : [1.8, () => this.sfida(this.r.pick(s.vivi.filter(x => x !== s.sf)))];
    if (F === 'inProva') return [1.9, this.apriDuello];
    if (F === 'dopoD') return [2.6, this.avantiDuello];
    if (F === 'casella') return io ? null : [1.3, () => { const c = R.botCasella(s, this.r, this.chi, this.lv); this.casella(c.m, c.v); }];
    if (F === 'materia') return io ? null : [1.9, () => this.rispT(R.sceltaBot(s, this.r, this.chi, this.lv, s.q.m))];
    if (F === 'dopoT') return [s.q.ok ? 1.7 : 2.6, this.avantiT];
    if (F === 'raffica') return io ? null : [1.6 + s.q.svelto, () => this.rispR(R.sceltaBot(s, this.r, this.chi, this.lv, s.q.m))];
    if (F === 'dopoR') return [s.q.mezzo ? 1.25 : s.q.ok ? .9 : 1.7, this.avantiR];
    if (F === 'dopoC') return [1.35, () => { if (s.fin.n < 5) { s.fase = 'coppie'; this.dice('cop', 'calmo'); } else { s.fase = 'pronto'; this.dice(`Montepremi: ${euro(s.monte)}. Un minuto, cinque parole e una sola risposta.`, 'duro'); } }];
    return null;
  }
  a_via() { this.prova_(); }
  // la spiegazione di una prova si vede solo la prima volta che capita
  a_capito() { if (this.s.fase === 'spiega') this.chiede(this.s.pre); }
  a_corri() { let n = 0; const s = this.s; while (this.chi !== 'tu' && (s.fase === 'domanda' || s.fase === 'dopo') && n++ < 60) this.auto()[1].call(this); }
  prova_() { const s = this.s; s.esce = null; s.festa = 0; s.du = null; s.dico = {}; R.prova(s); this.tutti('calmo'); s.pre = `${['Prima', 'Seconda', 'Terza'][s.np]} prova: ${R.TIPI[s.tipo].n.toLowerCase()}. `; const V = this.api.load('viste') || []; if (V.includes(s.tipo)) return this.chiede(s.pre); this.api.save('viste', [...V, s.tipo]); s.fase = 'spiega'; this.dice(s.pre + 'Si risponde a turno.', 'sorride'); }
  chiede(t = '') { const s = this.s; R.domanda(s, this.r, DATI); this.usa(s.tipo, s.q.k); s.fase = 'domanda'; s.dico = {}; const c = this.chi; this.tutti('calmo'); this.faccia(c, 'pensa'); this.dice(t + (c === 'tu' ? this.r.pick(['Tocca a te.', 'A te.', 'Tuo il turno.']) : this.r.pick([`Tocca a ${this.nc(c)}.`, `${this.nc(c)}, prego.`, `Sentiamo ${this.nc(c)}.`])), 'calmo'); }
  a_r(v) { const s = this.s; if (this.chi !== 'tu' || s.q?.ruba && s.q.spenti.includes(+v)) return; if (s.fase === 'domanda' && !s.q.via?.[+v]) this.risp(+v); else if (s.fase === 'materia') this.rispT(+v); else if (s.fase === 'raffica') this.rispR(+v); }
  reagisce(ok, i) { const s = this.s, c = this.chi; this.suono(ok ? 'si' : 'no'); if (!ok) this.api.buzz(40); this.faccia(c, ok ? 'ride' : this.r.pick(['triste', 'imbarazzo', 'stupore'])); this.parla(c, s.q.op[i].length < 19 ? s.q.op[i] : this.r.pick(['Dico questa', 'Provo così'])); this.manda(c, `[data-n="${i}"]`, `<b style="font:800 22px Display;color:${this.col(c)}">${c === 'tu' ? '' : '●'}</b>`); }
  risp(i) { const s = this.s, ok = R.risponde(s, i), c = this.chi; this.reagisce(ok, i); this.dice(ok ? 'si' : 'no', ok ? 'sorride' : 'imbarazzo'); if (!ok && s.q.tipo === 'scintilla') { rumore('vetro', .5); s.cond.dice = 'Ahi, la scintilla!'; } if (!ok && s.err[c] === 1) s.cond.dice += ' Primo errore.'; s.fase = 'dopo'; }
  avantiProva() { const s = this.s, c = R.dopoProva(s); if (!c) return this.chiede(); s.sf = c; s.fase = 'scegli'; this.tutti('paura', c); this.faccia(c, 'duro'); s.dico = {}; this.dice(c === 'tu' ? 'sfidaTu' : 'sfida', 'duro', { X: this.nc(c) }); }
  a_sfida(v) { const s = this.s; if (s.fase === 'scegli' && s.sf === 'tu' && s.vivi.includes(v)) this.sfida(v); }
  sfida(b) { const s = this.s; s.con = b; s.fase = 'inProva'; this.tutti('calmo'); this.faccia(b, 'stupore'); this.faccia(s.sf, 'duro'); this.parla(s.sf, b === 'tu' ? 'Sfido te!' : `Sfido ${this.n(b)}!`); this.dice(s.sf === 'tu' ? `Sfidi ${this.nc(b)}. Al centro, prego.` : `${this.nc(s.sf)} sfida ${this.nc(b)}.`, 'duro'); rumore('carica', .5); }
  // ---- duello
  apriDuello() { const s = this.s; R.duello(s, s.sf, s.con, this.r, DATI); this.usa('duelli', s.du.k); s.oro = s.du.max; s.fase = 'duello'; s.dico = {}; this.faccia(s.sf, 'pensa'); this.faccia(s.con, 'pensa'); this.dice('duello', 'duro'); this.pronto_(); }
  pronto_() { const s = this.s, d = s.du; d.botT = d.mano === 'tu' ? null : R.tempoBot(this.r, d.mano, this.lv); s.oro = d.t[d.mano]; }
  corre() { const F = this.s.fase; return F === 'duello' || F === 'raffica' && !this.s.ultima || F === 'minuto'; }
  sul(dt) {
    const s = this.s;
    if (s.fase === 'raffica') { if (this.chi !== 'tu' || s.q.resta === undefined) return; s.q.resta -= dt; const e = this.corpo.querySelector('.upc-ri i'); if (e) { e.style.width = Math.max(0, s.q.resta / s.q.max * 100) + '%'; e.parentNode.classList.toggle('cor', s.q.resta < 3); } if (s.q.resta <= 0) { this.rispR(-1); this.salva(); this.disegna(); } return; }
    if (s.fase !== 'duello') return; const d = s.du; d.prox -= dt; if (d.prox <= 0) { R.scopre(s); this.disegna(); } if (d.botT != null) { d.botT -= dt; if (d.botT <= 0) { this.parla(d.mano, d.p); this.presa(); this.salva(); this.disegna(); } } }
  presa() { const s = this.s, d = s.du, c = d.mano; d.t[c] = Math.max(.01, s.oro); d.fatte[c]++; d.ult = d.p; d.ultC = c; this.faccia(c, 'sorride'); d.mano = R.altro(d); this.faccia(d.mano, 'pensa'); R.parola(s, this.r, DATI); this.usa('duelli', d.k); this.suono('si'); this.pronto_(); }
  svelto() { super.svelto(); const s = this.s; if (s.fase === 'duello' && s.du.a !== 'tu' && s.du.b !== 'tu') { s.oro = Math.max(.05, s.oro - 5); if (s.du.botT) s.du.botT = Math.max(.02, s.du.botT - 5); } }
  a_l(v) { const s = this.s, L = s.fase === 'duello' ? s.tes : s.fase === 'minuto' ? s.tesF : null, i = L ? L.findIndex((c, i) => c === v && !s.usate.includes(i)) : -1; if (i >= 0) this.a_t(i); }
  a_canc() { const s = this.s; if (s.fase === 'minuto' && s.scr) { s.scr = s.scr.slice(0, -1); s.usate.pop(); } }
  a_passo() { const s = this.s, d = s.du; if (s.fase !== 'duello' || d.mano !== 'tu' || d.t.tu - s.oro < .7) return; s.oro = Math.max(.05, s.oro - R.PASSO); d.ult = d.p; d.ultC = null; R.parola(s, this.r, DATI); this.usa('duelli', d.k); this.suono('no'); }
  // le lettere grandi: nel duello entra solo quella giusta, nel finale si compone come si vuole
  a_t(v) {
    const s = this.s, i = +v; if (s.usate?.includes(i)) return;
    if (s.fase === 'duello' && s.du.mano === 'tu') { const p = R.nudo(s.du.p), c = s.tes[i]; if (!c) return; if (p[s.scr.length] !== c) { s.oro = Math.max(.05, s.oro - .5); this.api.buzz(30); rumore('tic', .15); this.manca = i; this.quando = this.now; return; } s.scr += c; s.usate.push(i); rumore('tic', .3); if (s.scr.length === p.length) this.presa(); }
    else if (s.fase === 'minuto' && s.tesF[i] && s.scr.length < 13) { s.scr += s.tesF[i]; s.usate.push(i); rumore('tic', .3); }
  }
  tessere(L, vivo, n, cl = '', coda = '') { const s = this.s; return `<div class="upc-te ${cl}" style="--n:${n}">${L.map((c, i) => `<button class="tb ${vivo ? '' : 'fe'}" data-a="t" data-no data-v="${i}"${!vivo || s.usate.includes(i) ? ' disabled' : ''}>${c.toUpperCase()}</button>`).join('')}${coda}</div>`; }
  scaduto() {
    const s = this.s; s.oro = undefined;
    if (s.fase === 'duello') { const d = s.du, c = d.mano; d.t[c] = 0; this.faccia(c, 'piange'); this.faccia(R.altro(d), 'ride'); this.parla(); s.esce = c; R.esce(s, c); d.ult = d.p; d.ultC = null; s.fase = 'dopoD'; rumore('allarme', .4); applauso(.7); if (c === 'tu') this.dice('Il tempo è finito. Il tuo leggio si spegne: grazie per la partita.', 'triste'); else this.dice('fuori', 'triste', { X: this.nc(c) }); return; }
    if (s.fase === 'raffica') { s.oro = 0; s.ultima = true; rumore('allarme', .5); s.cond = { es: 'duro', dice: 'Tempo! Vale ancora questa domanda.' }; return; }
    if (s.fase === 'minuto') this.esito(false);
  }
  // fine dei cento secondi: la mano è di chi l'ha dopo l'ultima risposta
  mano_() { const s = this.s, c = this.chi, p = s.vivi.find(x => x !== c); s.oro = undefined; s.q = null; s.vince = c; this.faccia(c, 'ride'); this.faccia(p, 'triste'); applauso(1); s.dico = {}; if (c === 'tu') { this.dice(`Tempo! La mano è tua: ${euro(s.monte)} e il finale.`, 'ride'); s.festa = 1; s.fase = 'inFinale'; } else { s.esce = 'tu'; this.dice(`Tempo! La mano è di ${this.nc(c)}. Ti fermi a un passo.`, 'triste'); s.fase = 'uscita'; } }
  avantiDuello() { const s = this.s; if (s.esce === 'tu') { s.fase = 'uscita'; return; } s.esce = null; if (s.vivi.length > 3) return this.prova_(); R.terzetto(s, this.r, DATI); s.du = null; s.fase = 'casella'; this.tutti('calmo'); this.dice('terz', 'sorride'); this.turnoT(1); }
  // ---- terzetto
  turnoT(muto) { const s = this.s, c = this.chi; s.dico = {}; this.tutti('calmo'); this.faccia(c, 'pensa'); if (s.spar) { R.apri(s, this.r, DATI, null, 10000); this.usa('domande', s.q.k); s.fase = 'materia'; this.dice(`Parità: spareggio. ${c === 'tu' ? 'Tocca a te.' : 'Tocca a ' + this.nc(c) + '.'}`, 'duro'); return; } s.fase = 'casella'; if (!muto) this.dice(c === 'tu' ? 'tuoT' : `${this.nc(c)}, scegli.`, 'calmo'); }
  a_cas(v) { const s = this.s; if (s.fase !== 'casella' || this.chi !== 'tu') return; const [m, q] = v.split(' '); if (!s.prese.includes(m + q)) this.casella(m, +q); }
  casella(m, v) { const s = this.s; R.apri(s, this.r, DATI, m, v); this.usa('domande', s.q.k); s.fase = 'materia'; this.parla(this.chi, `${NOMI_MATERIE[m]}, ${v / 1000} mila`); this.dice(`${NOMI_MATERIE[m]} per ${mila(v)}.${v === 30000 ? ' Se è sbagliata, li perdi.' : ''}`, 'calmo'); rumore('carica', .3); }
  rispT(i) { const s = this.s, ok = R.rispondeT(s, i); this.reagisce(ok, i); this.dice(ok ? 'si' : 'no', ok ? 'sorride' : 'imbarazzo'); s.fase = 'dopoT'; }
  avantiT() { const s = this.s, e = R.dopoTerzetto(s); if (!e) return this.turnoT(); s.esce = e; R.esce(s, e); s.dico = {}; this.faccia(e, 'triste'); applauso(.7); if (e === 'tu') { this.dice('Il montepremi più basso è il tuo. Ti fermi al terzo posto.', 'triste'); s.fase = 'uscita'; } else { this.dice(`Esce ${this.nc(e)}. Restate in due: cento secondi vi separano dal finale.`, 'sorride'); s.fase = 'inRaffica'; } }
  a_raffica() { const s = this.s; s.esce = null; R.raffica(s, this.r, DATI); this.usa('domande', s.q.k); this.tutti('pensa'); this.dice('raf', 'duro'); this.tocca_(); }
  tocca_() { const s = this.s, q = s.q; q.i = null; q.svelto = this.r() * (q.ruba ? .8 : 1.6); q.max = q.resta = (q.ruba ? R.RUBA : R.RISP)[this.lv]; s.fase = 'raffica'; s.dico = {}; this.faccia(this.chi, 'pensa'); }
  avantiR() { const s = this.s; if (s.q.mezzo) return this.tocca_(); if (s.ultima) return this.mano_(); R.apri(s, this.r, DATI); this.usa('domande', s.q.k); this.tocca_(); }
  rispR(i) {
    const s = this.s, c = this.chi; if (i >= 0) this.reagisce(i === s.q.g, i); else { this.suono('no'); this.api.buzz(40); this.faccia(c, 'imbarazzo'); }
    const e = R.rispondeR(s, i), h = this.chi, a = h === 'tu' ? 'a <b>te</b>' : 'a ' + this.nc(h); s.fase = 'dopoR';
    if (e === 'passa') { s.passa = c; this.dice(`${i < 0 ? 'Troppo silenzio' : 'No'}: la stessa domanda va ${a}.`, 'duro'); }
    else if (e === 'tiene') this.dice(h === 'tu' ? 'Giusto, la mano resta tua.' : `Giusto, la mano resta ${a}.`, 'sorride');
    else if (e === 'presa') this.dice(h === 'tu' ? 'Presa! Adesso la mano è tua.' : `Giusto: la mano passa ${a}.`, 'ride');
    else this.dice(`${i < 0 ? 'Silenzio' : 'No'}. La mano torna ${a}.`, 'duro');
  }
  // ---- finale
  a_finale() { const s = this.s; s.quante = [12, 15, 18][this.lv]; R.finale(s, this.r, DATI); this.usa('finali', s.fin.k); s.vince = null; s.festa = 0; s.fase = 'coppie'; this.tutti('sorride'); this.dice('Cinque coppie. In ognuna una parola è legata alla soluzione; se sbagli, il montepremi si dimezza.', 'sorride'); }
  a_c(v) { const s = this.s; if (s.fase !== 'coppie') return; const ok = R.coppia(s, +v); s.fase = 'dopoC'; this.suono(ok ? 'si' : 'no'); if (!ok) this.api.buzz(50); this.tutti(ok ? 'sorride' : 'paura'); this.dice(ok ? this.r.pick(['È quella giusta.', 'Sì, avanti.', 'Buon orecchio.']) : this.r.pick(['Era l’altra. Si dimezza.', 'No: metà montepremi se ne va.']), ok ? 'sorride' : 'imbarazzo'); }
  a_minuto() { const s = this.s; if (s.fase !== 'pronto') return; s.scr = ''; s.usate = []; s.oro = R.MINUTO; s.fase = 'minuto'; this.dice('', 'duro'); rumore('carica', .5); this.tutti('pensa'); }
  a_invio() { const s = this.s; if (s.fase === 'duello') return this.a_passo(); if (s.fase === 'minuto' && s.scr.length > 1) this.esito(R.giusta(s.fin.p, s.scr)); }
  esito(ok) { const s = this.s; s.oro = undefined; s.fin.ok = ok; s.fase = 'esito'; this.tutti(ok ? 'ride' : 'triste'); const p = `<b>${esc(s.fin.p.toUpperCase())}</b>`; if (ok) { s.festa = 1; applauso(1.2); this.suono('vinci'); this.dice(`La parola è ${p}! ${euro(s.monte)}, tutti tuoi.`, 'ride'); } else { this.suono('no'); this.dice(`${s.scr ? 'Non è questa.' : 'Tempo.'} La parola era ${p}.`, 'triste'); } }
  a_chiudi() { const s = this.s, pos = s.vivi.includes('tu') && !s.vince ? 1 : s.esce === 'tu' && s.vince ? 2 : s.vivi.length + 1, v = s.fin?.ok; this.score = v ? s.monte : 0; this.fine(v ? 3 : pos === 1 ? 2 : pos <= 3 ? 1 : 0, [['Posto', `${pos}° su 6`], ...(s.fin ? [['Parola finale', v ? 'trovata' : 'non trovata'], ['Montepremi', euro(s.monte)]] : [])], v ? 'Parola trovata' : pos === 1 ? 'Finale senza parola' : pos === 2 ? 'A un passo dal finale' : 'Fuori al duello'.replace('al duello', pos === 3 ? 'dal terzetto' : 'al duello')); }
  // ---- pagina
  op(cl = '') { const s = this.s, q = s.q, mio = this.chi === 'tu' && q.i === null || q.i === null && false, fatto = q.i !== null; return `<div class="upc-o ${cl}">${q.op.map((t, i) => { const via = (q.via?.[i] || q.ruba && q.spenti.includes(i) && i !== q.i) && !(fatto && i === q.i), c = fatto ? (q.tipo === 'scintilla' ? (i === q.i ? (q.ok ? 'si' : 'no') : via ? 'off' : '') : i === q.g && !q.mezzo ? 'si' : i === q.i ? 'no' : via ? 'off' : '') : via ? 'off' : ''; return `<button class="tb ${c} ${q.tipo === 'date' ? 'upc-an' : ''}" data-n="${i}" data-a="r" data-v="${i}"${mio && !via ? '' : ' disabled'}>${esc(t)}</button>`; }).join('')}</div>`; }
  tit(a, b = '') { return `<div class="upc-t"><b>${a}</b><span>${b}</span></div>`; }
  celle() { const s = this.s, d = s.du, io = d.mano === 'tu'; return `<div class="upc-ce">${[...d.p].map((c, i) => { const m = io && i < s.scr.length; return `<span class="${m ? 'io' : ''} ${io && i === s.scr.length ? 'cu' : ''}">${m ? s.scr[i].toUpperCase() : d.vis.includes(i) ? c.toUpperCase() : ''}</span>`; }).join('')}</div>`; }
  html() {
    const s = this.s, F = s.fase;
    if (F === 'spiega') { const T = R.TIPI[s.tipo]; return this.tit(T.n, `prova ${s.np + 1} di 3`) + `<div class="upc-pr"><div>${dis(s.tipo)}<span>${T.d}</span></div></div><div class="upc-q"><small>Per esempio</small><span>${ESEMPI[s.tipo]}</span></div>${bt('Ho capito', 'capito', '', { c: 'p y giu c', seg: 0 })}`; }
    if (F === 'inizio') return this.tit('Una per cinque', 'sei al leggio') + `<div class="upc-pr">${s.tipi.map(k => `<div>${dis(k)}<span><b>${R.TIPI[k].n}</b>${R.TIPI[k].d}</span></div>`).join('')}</div><p class="upc-m"><small>Ogni prova finisce con un duello: chi perde esce.</small></p>${bt('Comincia', 'via', '', { c: 'p y giu c', seg: 0 })}`;
    if (F === 'domanda' || F === 'dopo') {
      const q = s.q, T = R.TIPI[q.tipo], f = F === 'dopo'; let Q;
      if (q.tipo === 'correggi') Q = f ? `<span>${esc(q.prima)}<s>${esc(q.sb)}</s> <u>${esc(q.op[q.g])}</u>${esc(q.dopo)}</span>` : `<small>Una parola è sbagliata</small><span>${esc(q.prima + q.sb + q.dopo)}</span>`;
      else if (q.tipo === 'indizi') Q = `<small>Che cosa li unisce?</small><div class="upc-in">${q.q.map(x => `<i>${esc(x)}</i>`).join('')}</div>`; else if (q.tipo === 'date') Q = `<small>In che anno</small><span>${esc(q.f)}${f ? ` <u>${q.op[q.g]}</u>` : ''}</span>`; else Q = `<small>Otto giuste, una scintilla</small><span>${esc(q.q)}</span>${f && !q.ok ? `<small>La scintilla era qui</small>` : ''}`;
      return this.tit(T.n, `prova ${s.np + 1} di 3`) + `<div class="upc-q">${Q}</div>` + this.op(q.tipo === 'scintilla' ? 'tre' : q.tipo === 'correggi' ? 'uno' : '') + bt('Salta al tuo turno', 'corri', '', { c: 'c giu' + (this.chi === 'tu' ? ' upc-vu' : ''), off: this.chi === 'tu' });
    }
    if (F === 'scegli' && s.sf === 'tu') return this.tit('Chi sfidi?') + `<div class="upc-ch">${s.tuoi.filter(x => x !== 'tu' && s.vivi.includes(x)).map(id => { const g = GENTE_TV[id]; return bt(`<span>${attore(g.a, 'calmo')}</span><span><b>${g.n}</b><small>${g.me}</small></span>`, 'sfida', id, { s: `--c:${g.col}` }); }).join('')}</div>`;
    if (F === 'scegli' || F === 'inProva') return this.tit('Il duello') + `<div class="upc-q"><small>Si leggono definizioni, una a testa</small><span>Finché trovi la parola, il tuo orologio si ferma e corre l’altro.</span></div>${F === 'inProva' ? `<div class="upc-du">${[s.sf, s.con].map(id => `<div style="--c:${this.col(id)}"><b>${this.n(id)}<span></span></b><div class="fe">${s.sf === 'tu' || s.con === 'tu' ? R.TDUELLO : R.TBREVE}</div></div>`).join('')}</div>` : ''}`;
    if (F === 'duello' || F === 'dopoD') {
      const d = s.du, io = d.mano === 'tu', giu = d.a === 'tu' || d.b === 'tu';
      return `<div class="upc-du">${[d.a, d.b].map(id => { const at = F === 'duello' && d.mano === id; return `<div class="${at ? 'at' : ''}" style="--c:${this.col(id)}"><b>${this.n(id)}<span>${d.fatte[id]}</span></b>${at ? orologio(d.max) : `<div class="fe">${Math.ceil(d.t[id])}</div>`}</div>`; }).join('')}</div>` + `<div class="upc-q"><small>${d.ult ? `Prima: ${esc(d.ult)}` : 'Definizione'}</small><span>${esc(DUELLI[d.k].d)}</span></div>` + this.celle() + (F === 'duello' && giu ? this.tessere(s.tes, io, 6, 'du', `<button class="tb pas" data-a="passo" data-no${io ? '' : ' disabled'}>Passo</button>`) : '');
    }
    if (F === 'casella') { const io = this.chi === 'tu'; return this.tit('Il terzetto', `scelta ${Math.floor(s.n / 3) + 1} di 3`) + `<div class="upc-g">${s.mat.map(m => `<h4>${NOMI_MATERIE[m]}</h4>` + R.VAL.map(v => { const p = s.prese.includes(m + v); return bt(p ? '–' : `${v / 1000} mila<small>${['tre risposte', 'quattro', 'rischio'][v / 10000 - 1]}</small>`, 'cas', `${m} ${v}`, { off: p || !io }); }).join('')).join('')}</div>`; }
    if (F === 'materia' || F === 'dopoT') return this.tit(NOMI_MATERIE[s.q.m], s.spar ? 'spareggio' : `per ${euro(s.q.v)}`) + `<div class="upc-q"><span>${esc(s.q.q)}</span></div>` + this.op('uno');
    if (F === 'inRaffica') return this.tit('Cento secondi') + `<div class="upc-q"><small>Restate in due</small><span>Chi ha la mano risponde, e in fretta. Se sbaglia o tace, la stessa domanda va all’altro: se la sa, la mano passa. Quando il tempo finisce vale ancora la domanda aperta, poi vince chi ha la mano.</span></div><p class="upc-m">${euro(Math.max(20000, s.vivi.reduce((a, x) => a + s.soldi[x], 0)))}<br><small>il montepremi del finale, la somma dei due</small></p>${bt('Via al tempo', 'raffica', '', { c: 'p y giu c', seg: 0 })}`;
    if (F === 'raffica' || F === 'dopoR') { const io = F === 'raffica' && this.chi === 'tu'; return orologio(R.RAFFICA) + this.tit(s.q.ruba ? 'Domanda passata' : NOMI_MATERIE[s.q.m], s.ultima ? 'ultima domanda' : euro(s.monte)) + `<div class="upc-q"><span>${esc(s.q.q)}</span></div>` + this.op('uno') + `<div class="upc-ri" ${io ? '' : 'style="visibility:hidden"'}><i></i><em>Rispondi, o passa la mano</em></div>`; }
    if (F === 'inFinale') return this.tit('Il finale') + `<div class="upc-q"><small>Una parola sola per cinque indizi</small><span>Prima scegli gli indizi da cinque coppie. Poi hai un minuto per la parola che li lega tutti.</span></div><p class="upc-m">${euro(s.monte)}</p>${bt('Al finale', 'finale', '', { c: 'p y giu c', seg: 0 })}`;
    if (F === 'coppie' || F === 'dopoC' || F === 'pronto') { const f = s.fin; return this.tit('Le cinque coppie', euro(s.monte)) + `<div class="upc-f">${f.cop.map((x, i) => { const g = x.indexOf(f.i[i][0]), sc = f.sc[i], vis = i < f.n || i === f.n && F === 'coppie'; return `<div>${x.map((w, j) => `<button class="tb ${!vis ? 'vuo' : i < f.n ? (j === g ? 'ok' : 'ko') : ''}" ${i === f.n && F === 'coppie' ? 'data-a="c"' : ''} data-v="${j}"${i === f.n && F === 'coppie' ? '' : ' disabled'}>${vis ? esc(w) : ''}${sc === j && j !== g ? ' ✕' : ''}</button>`).join('')}</div>`; }).join('')}</div>${F === 'pronto' ? bt('Parte il minuto', 'minuto', '', { c: 'p y giu c', seg: 0 }) : ''}`; }
    if (F === 'minuto') { const f = s.fin, N = this.lv < 2 ? f.p.length : Math.max(1, s.scr.length + 1), ini = this.lv === 0; return orologio(R.MINUTO) + `<div class="upc-l">${f.i.map(x => `<i>${esc(x[0])}</i>`).join('')}</div><div class="upc-ce">${Array.from({ length: Math.min(13, N) }, (_, i) => `<span class="${i < s.scr.length ? 'io' : i === s.scr.length ? 'cu' : ''}">${i < s.scr.length ? s.scr[i].toUpperCase() : ini && i === 0 ? R.nudo(f.p)[0].toUpperCase() : ''}</span>`).join('')}</div><p class="upc-m"><small>${['Iniziale e numero di lettere sono in regalo. Una risposta sola.', 'Il numero di lettere è in regalo. Una risposta sola.', 'Nessun aiuto. Una risposta sola.'][this.lv]}</small></p>${this.tessere(s.tesF, true, 6, 'fi')}<div class="upc-pa">${bt('Cancella', 'canc', '', { c: 'c', off: !s.scr })}${bt('È questa', 'invio', '', { c: 'c y', off: s.scr.length < 2 })}</div>`; }
    if (F === 'esito') { const f = s.fin; return this.tit(esc(f.p), f.ok ? 'trovata' : s.scr ? `la tua: ${esc(s.scr)}` : 'tempo finito') + `<div class="upc-le">${f.i.map(x => `<p><b>${esc(x[0])}</b>: ${esc(x[1])}</p>`).join('')}</div>${bt('Fine', 'chiudi', '', { c: 'p y giu c', seg: 0 })}`; }
    if (F === 'uscita') return this.tit('La tua partita finisce qui') + `<div class="upc-q"><small>In gara restano</small><span>${s.vivi.filter(x => x !== 'tu').map(x => `<b style="color:color-mix(in srgb,${this.col(x)} 45%,#1b2033)">${this.n(x)}</b>`).join(', ')}</span></div>${bt('Fine', 'chiudi', '', { c: 'p y giu c', seg: 0 })}`;
    return '';
  }
  passo() { const s = this.s, F = s.fase; if (F === 'duello' && s.du.mano !== 'tu') { s.du.botT = Math.min(s.du.botT ?? 0, .01); return; } super.passo(); }
  // nelle prove automatiche: gioca come chi sa quasi tutto
  mossa() { const s = this.s, F = s.fase, q = s.q, sa = () => Math.random() < .85; if (this.auto()) return null; if (F === 'domanda') return ['r', String(q.tipo === 'scintilla' ? q.op.findIndex((_, i) => i !== q.no && !q.via[i]) : sa() ? q.g : q.op.findIndex((_, i) => !q.via?.[i]))]; if (F === 'materia' || F === 'raffica') return ['r', String(sa() ? q.g : q.op.findIndex((_, i) => !(q.ruba && q.spenti.includes(i))))]; if (F === 'duello') { if (s.du.mano !== 'tu') return null; const c = R.nudo(s.du.p)[s.scr.length]; return ['t', String(s.tes.findIndex((x, i) => x === c && !s.usate.includes(i)))]; }; if (F === 'minuto') { const p = R.nudo(s.fin.p); return s.scr.length < p.length ? ['t', String(s.tesF.findIndex((x, i) => x === p[s.scr.length] && !s.usate.includes(i)))] : ['invio']; } return null; }
}
