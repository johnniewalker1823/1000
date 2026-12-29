import { segue, quanto, posto } from '../../js/tavolo.js';
import { Tavolo, bt, esc } from '../../js/tavolo.js';
import { TASTI } from '../../js/parole.js'; import { scorta } from '../../js/scorta.js'; import { ai } from '../../js/ai.js';
import { REBUS, COSE } from './dati.js'; import { pezzi, parole, stringa, diagramma } from './regole.js';
import { Scena, disegno, scritte, src, voce, provvisoria } from './figura.js'; import { Striscia, COL } from './striscia.js';
import { LEZIONI, PAROLE, FONTE } from './scuola.js'; import { apriFigure, crea, COSTO, ferma } from './crea.js';
const LIV = ['', 'Una cosa', 'Due cose', 'Tre cose', 'Azioni'], ORD = [1, 2, 3, 4].flatMap(l => REBUS.filter(r => r.l === l)), lett = s => [...s].join(', ').replace(/, ([^,]*)$/, ' e $1');
const maiusc = s => s[0].toUpperCase() + s.slice(1);
const CSS = `<style>
.rb{gap:8px!important;padding-block:8px 0!important}.rb>*{max-width:600px}.rb-t{display:flex;align-items:center;gap:8px;min-height:46px;padding-right:54px}.rb-t b{flex:1;min-width:0;font-size:17px;line-height:1.15}.rb-t .tb{min-height:44px;padding:6px 12px}
.rb-sc{position:relative;aspect-ratio:4/3;width:100%;overflow:hidden;border-radius:8px;background:#f3ead6;touch-action:none;user-select:none;-webkit-user-select:none;box-shadow:0 0 0 2px #1c1712,0 0 0 5px #f3ead6}.rb-posto{margin-inline:auto!important;width:min(100% - 10px,calc((var(--utile,100dvh) - 428px - var(--ex,0px))*4/3))!important;min-width:250px;padding-block:5px}
.rb-w{position:absolute;inset:0;transform-origin:0 0;transition:transform .8s cubic-bezier(.4,0,.2,1)}.rb-w>img,.rb-w>svg,.rb-mini img,.rb-mini svg{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;pointer-events:none}
.rb-g{font:700 31px Georgia,"Times New Roman",serif;text-anchor:middle;dominant-baseline:central;fill:#1c1712;stroke:#fffaf0;stroke-width:8;paint-order:stroke;stroke-linejoin:round;letter-spacing:1px;transition:opacity .5s}.rb-as{font-size:24px}.rb-g.via{opacity:.15}
.rb-an{fill:none;stroke:#c0341c;stroke-width:3;stroke-dasharray:7 5;opacity:0;transition:opacity .4s}.rb-buio{fill:#1c1712;fill-rule:evenodd;opacity:0;transition:opacity .6s}.acceso .rb-an{opacity:1}.forte .rb-buio{opacity:.62}
.rb-r{display:flex;flex-wrap:wrap;justify-content:center;gap:5px 14px;min-height:36px}.rb-r>span{display:flex;gap:2px}.rb-r .kk{gap:7px;border-bottom:3px solid var(--k);padding-bottom:3px}.rb-r .kk>span{display:flex;gap:2px}
.rb-c{width:var(--l);height:34px;border-radius:5px;background:var(--up);font-weight:700;font-size:19px;display:grid;place-items:center;text-transform:uppercase;padding:0}.rb-c.gr{background:#f3ead6;color:#1c1712;font-family:Georgia,serif}.rb-c.fis{color:var(--yel)}.rb-c.gr.fis{color:#1c1712}.rb-c.on{outline:3px solid var(--yel);outline-offset:-1px}.rb-c.no{background:#8c2a1c}
.rb-m{min-height:44px;text-align:center;line-height:1.3!important;display:grid;place-items:center;font-size:16px}
.rb-k{display:grid;gap:5px;margin-top:auto!important}.rb-k>div{display:flex;gap:4px;justify-content:center}.rb-k .tb{flex:1;max-width:52px;min-height:44px;padding:0;text-align:center;font-size:19px;text-transform:uppercase}.rb-k .tb.la{max-width:86px;flex:1.7;font-size:15px;text-transform:none}
.rb-h{display:grid;grid-template-columns:1fr 1fr;gap:6px;margin-top:auto!important}.rb-h .tb{min-height:52px;padding:6px 10px;font-size:15px}.rb-f{display:flex;gap:8px;padding:6px 0 12px}.rb-f .tb{flex:1;text-align:center;min-height:48px;padding:8px}
.rb-st{position:relative;width:100%}.rb-st span{position:absolute;left:0;top:0;text-align:center;font-weight:700;border-radius:5px;background:var(--k);color:#17201f;transition:transform 1.1s cubic-bezier(.5,0,.2,1),opacity .4s}.rb-st .g{background:#f3ead6;font-family:Georgia,serif;box-shadow:inset 0 -4px 0 var(--k)}.rb-st.una{padding-top:14px}
.rb-e{min-height:138px;font-size:17px}.rb-e p+p{margin-top:6px}.rb-fr{font:800 30px/1.05 Display,sans-serif;text-transform:uppercase;text-align:center;min-height:32px}
.rb-l{display:grid;grid-template-columns:repeat(auto-fill,minmax(150px,1fr));gap:10px}.rb-mini{border-radius:8px;overflow:hidden;background:var(--up);padding:0;text-align:left;display:block;color:var(--ink)}.rb-mini>div{position:relative;aspect-ratio:4/3;background:#f3ead6}.rb-mini>span{display:flex;justify-content:space-between;gap:6px;padding:7px 9px;min-height:40px;font-size:15px;line-height:1.2;font-weight:700}.rb-mini .s{color:var(--yel);white-space:nowrap}
.rb-v{display:grid;grid-template-columns:repeat(var(--n),1fr);gap:5px}.rb-v .tb{min-height:52px;padding:5px 2px;font-size:15px;text-align:center}.rb-v small{font-size:14px}
.rb-q{background:#f3ead6;color:#1c1712;border-radius:8px;padding:12px;display:flex;justify-content:center;align-items:center;gap:4px 12px;flex-wrap:wrap;min-height:150px}.rb-q>svg{width:min(34vw,128px);height:min(34vw,128px)}.rb-q b{font:700 40px Georgia,serif}
.rb-ta{display:flex;justify-content:center;align-items:center;min-height:62px}.rb-ta i{font:700 30px/50px Georgia,serif;width:24px;text-align:center}.rb-ta .tb{width:22px;min-height:50px;padding:0;margin:0 1px;background:var(--up);border-radius:5px}.rb-ta .tb{position:relative}.rb-ta .tb::after{content:'';position:absolute;inset:0 -11px}.rb-ta .tb.on{background:var(--yel);outline:0}
.rb-d b{display:block;color:var(--yel);margin-top:12px}.rb-d p{margin:2px 0 0;line-height:1.4}
@media (max-width:374px){.rb-e{font-size:16px}}
@media (orientation:portrait) and (max-height:748px){.rb-posto{width:min(100% - 10px,calc((var(--utile,100dvh) - 424px - var(--ex,0px))*4/3))!important}.rb-k .tb{min-height:42px}.rb-h{gap:5px}.rb-h .tb{min-height:42px;padding:1px 10px;line-height:1.15}.rb-f{padding:2px 0 8px}.rb{gap:5px!important}.rb-posto.sp{width:min(100% - 10px,calc((var(--utile,100dvh) - 395px)*4/3))!important}}
@media (orientation:landscape) and (max-height:560px){.rb.due2{display:grid;grid-template-columns:minmax(0,calc((var(--utile,100dvh) - 20px)*4/3 - 60px)) minmax(0,1fr);grid-auto-rows:min-content;gap:4px 14px!important;padding-inline:10px!important;align-content:start}.rb.due2>*{max-width:none;grid-column:2}.rb.due2>.rb-posto{grid-column:1;grid-row:1/9;width:100%!important;align-self:start}.rb.due2 .rb-t{min-height:42px}.rb.due2 .rb-k .tb{min-height:40px}.rb.due2 .rb-k{gap:3px}.rb.due2 .rb-m{min-height:38px;font-size:15px}.rb.due2 .rb-r{min-height:30px;gap:4px 10px}.rb.due2 .rb-c{height:29px;font-size:17px}.rb.due2 .rb-e{min-height:112px;font-size:16px}.rb.due2 .rb-f{padding:2px 0 4px}.rb.due2 .rb-f .tb{min-height:44px;padding:5px}.rb.due2 .rb-t b{font-size:15px}.rb.due2 .rb-h{gap:3px 6px}.rb.due2 .rb-h .tb{min-height:40px;padding:1px 10px;line-height:1.1}.rb.due3{display:grid;grid-template-columns:240px minmax(0,1fr);grid-auto-rows:min-content;gap:6px 14px!important}.rb.due3>*{max-width:none;grid-column:2}.rb.due3>.rb-t{grid-column:1/3}.rb.due3>.rb-q{grid-column:1;grid-row:2/6;align-self:start}.rb.due3>.rb-q .rb-mini{width:100%!important}.rb.due3>.rb-q>svg{width:96px;height:96px}.rb.due3>.rb-f{grid-column:1/3;padding:4px 0}.rb.due3 .col{display:grid;grid-template-columns:repeat(3,1fr);gap:6px}.rb.due3 p{font-size:16px;min-height:0!important}.rb.due2 .rb-fr{font-size:24px;min-height:26px}}
@media (prefers-reduced-motion:reduce){.rb-w,.rb-st span{transition:none}}
</style>`;
export default class extends Tavolo {
  static async prepara() { await apriFigure(); }
  constructor(api) { super(api); this.el.classList.add('rb'); this.nota = ''; this.fatti = api.load('fatti') || {}; this.avvia(); }
  nuova() { const v = this.api.load('scuolafatta'); return { pagina: v ? 'casa' : 'scuola', lez: 0, ok: 0, liv: 1, sess: [] }; }
  get tutti() { return [...ORD, ...scorta.pacchetti('rebus').filter(r => r.k)]; }
  get reb() { return this.tutti.find(x => x.id === this.s.id) || ORD[0]; }
  get due() { return this.api.opt.diagramma !== 'uno'; }
  // ---- aprire un rebus
  apri(id) {
    const s = this.s; s.id = id; const r = this.reb, P = pezzi(r), n = stringa(r).length; Object.assign(s, { pagina: 'gioca', v: Array(n).fill(''), fis: Array(n).fill(0), sel: null, zona: null, aiuti: 0, usati: [], msg: '', err: [], risolto: 0, ind: 0 });
    if (this.due) { let q = 0; for (const p of P) for (const c of p.t) { if (p.g === 'g') { s.v[q] = c; s.fis[q] = 1; } q++; } } s.cur = this.libera(0); this.sc = this.st = null;
    s.msg = r.k[0][3] ? 'Qui conta che cosa succede: chi porta le lettere fa qualcosa.' : r.k.length === 1 ? 'Che cosa indicano le lettere? Scrivi il suo nome.' : 'Leggi da sinistra a destra: lettere e cose, una dopo l’altra.';
  }
  libera(da, d = 1) { const s = this.s, n = s.v.length; for (let k = 0; k < n; k++) { const q = (da + d * k + n * 2) % n; if (!s.fis[q] && !s.v[q]) return q; } for (let k = 0; k < n; k++) { const q = (da + d * k + n * 2) % n; if (!s.fis[q]) return q; } return 0; }
  a_apri(id) { this.apri(id); }
  a_casa() { const s = this.s; if (s.risolto || s.pagina !== 'gioca') s.liv = this.reb.id.startsWith('ai') ? 5 : s.id ? this.reb.l : s.liv; s.pagina = 'casa'; s.auto = false; }
  a_liv(l) { this.s.liv = +l; }
  get prossimo() { const T = this.tutti, q = T.findIndex(x => x.id === this.s.id), O = [...T.slice(q + 1), ...T.slice(0, q + 1)]; return O.find(x => !(x.id in this.fatti)) || O[0]; }
  a_prossimo() { this.apri(this.prossimo.id); }
  a_continua() { if (this.s.id && !this.s.risolto) this.s.pagina = 'gioca'; else this.a_prossimo(); }
  // ---- scrivere
  a_cella(q) { const s = this.s; if (!s.fis[+q]) { s.cur = +q; s.err = []; } }
  a_l(c) { const s = this.s; if (s.risolto || s.fis[s.cur]) return; s.v[s.cur] = c; s.err = []; const n = s.v.length; let q = s.cur; do q++; while (q < n && s.fis[q]); s.cur = q < n ? q : this.libera(0); this.vedi(); }
  a_canc() { const s = this.s; s.err = []; if (s.v[s.cur] && !s.fis[s.cur]) { s.v[s.cur] = ''; return; } let q = s.cur - 1; while (q >= 0 && s.fis[q]) q--; if (q >= 0) { s.cur = q; s.v[q] = ''; } }
  vedi() {
    const s = this.s, giusta = stringa(this.reb); if (s.v.some(c => !c)) return; if (s.v.join('') !== giusta) { s.msg = 'Le caselle sono piene, ma qualcosa non torna. «Controlla», fra gli indizi, segna dove.'; this.suono('no'); return; }
    this.chiudi(s.aiuti === 0 ? 3 : s.aiuti <= 2 ? 2 : 1); this.suono('vinci');
  }
  chiudi(st) { const s = this.s; s.risolto = 1; s.stelle = st; s.ind = 0; s.err = []; this.fatti[s.id] = Math.max(this.fatti[s.id] || 0, st); this.api.save('fatti', this.fatti); scorta.segna('rebus', s.id); s.sess.push(st); s.msg = st ? 'Risolto.' : ''; }
  // ---- indizi
  toccata(i) { const s = this.s; if (s.pagina !== 'gioca') return; s.sel = s.sel === i ? null : i; s.zona = null; this.salva(); this.disegna(); }
  a_indizi() { this.s.ind = this.s.ind ? 0 : 1; }
  // la chiave di cui parlano gli indizi: quella toccata nella scena, altrimenti la prima ancora da trovare
  quale() { const s = this.s, P = pezzi(this.reb), g = stringa(this.reb); if (s.sel != null) return s.sel; let q = 0; for (const p of P) { const n = p.t.length; if (s.v.slice(q, q + n).join('') !== g.slice(q, q + n)) return p.i; q += n; } return 0; }
  conta(k) { const s = this.s; if (!s.usati.includes(k)) { s.usati.push(k); if (k[0] !== 'z') s.aiuti++; } }
  tratto(i) { let q = 0; const T = []; for (const p of pezzi(this.reb)) { for (let j = 0; j < p.t.length; j++, q++) if (p.i === i) T.push(q); } return T; }
  metti(T) { const s = this.s, g = stringa(this.reb); for (const q of T) { s.v[q] = g[q]; s.fis[q] = 1; } if (s.fis[s.cur]) s.cur = this.libera(s.cur); s.ind = 0; this.vedi(); }
  a_dove() { const s = this.s, i = this.quale(), k = this.reb.k[i], v = k[3] ? null : voce(this.reb, k[1]); s.sel = i; s.zona = i; this.conta('z' + i); s.msg = k[3] ? 'Guarda qui. Chi porta le lettere che cosa sta facendo?' : `Guarda qui. ${v[1]}`; s.ind = 0; }
  a_nome() { const s = this.s, i = this.quale(), k = this.reb.k[i]; s.sel = s.zona = i; this.conta('n' + i); s.msg = k[3] ? `${k[3].it}. Il verbo ha ${k[1].length} lettere.` : `${maiusc(voce(this.reb, k[1])[0])}: la parola ha ${k[1].length} lettere.`; s.ind = 0; }
  a_pezzo() { const s = this.s, i = this.quale(), k = this.reb.k[i]; s.sel = s.zona = i; this.conta('p' + i); s.msg = `Questo pezzo si legge «${k.slice(0, 3).filter(Boolean).join(' ')}».`; this.metti(this.tratto(i)); }
  a_prima() { const w = parole(this.reb.f)[0]; this.conta('f'); this.s.msg = `La frase comincia con «${this.reb.f.split(/[\s]/)[0].replace(/’.*/, '’')}».`; this.metti([...w].map((_, q) => q)); }
  a_controlla() { const s = this.s, g = stringa(this.reb); this.conta('c' + s.v.join('')); s.err = s.v.map((c, q) => c && c !== g[q] ? q : -1).filter(q => q >= 0); s.msg = s.err.length ? 'Le lettere in rosso sono da cambiare.' : s.v.some((c, q) => c && !s.fis[q]) ? 'Finora è tutto giusto.' : 'Non c’è ancora niente da controllare.'; s.ind = 0; }
  a_resa() { const s = this.s; if (s.ind !== 2) { s.ind = 2; return; } s.v = [...stringa(this.reb)]; this.chiudi(0); this.a_spiega(); }
  // ---- spiegazione, un passo alla volta
  passi() {
    const r = this.reb, L = r.k.map((k, i) => {
      if (k[3]) { const pl = /no$/.test(k[1]) && k[0].length > 1; return { i, h: `<p>${esc(k[3].it)}. Nei rebus di questo tipo le persone si chiamano con le lettere che portano${k[2] ? ', e le cose pure' : ''}.</p><p>Che cosa ${pl ? `fanno ${lett(k[0])}` : `fa ${k[0]}`}? <b>${[k[0], k[1], k[2]].filter(Boolean).join(' ')}</b>.</p>` }; }
      const v = voce(r, k[1]), c = /^(due|tre|dei|degli|delle|alcun)/.test(v[0]) ? 'ci sono' : 'c’è', t = [k[0] && `${k[0]} si legge prima`, k[2] && `${k[2]} si legge dopo`].filter(Boolean).join(' e ');
      return { i, h: `<p>${i ? 'Poi' : 'A sinistra'}${!i && r.k.length === 1 ? ' o a destra, poco importa' : ''} ${c} <b>${esc(v[0])}</b>. ${esc(v[4] || '')}</p><p>${t ? `Accanto ha delle lettere: ${t}. Il pezzo è <b>${k.slice(0, 3).filter(Boolean).join(' ')}</b>.` : `C’è solo un asterisco, senza lettere: si legge la parola com’è, <b>${k[1]}</b>.`}</p>`.replace('A sinistra o a destra, poco importa', 'Nella scena') };
    }), n = stringa(r).length, d = diagramma(r).split(' = ');
    return [...L, { h: `<p>Messi in fila, i pezzi fanno la <b>prima lettura</b>. Così non vuol dire niente, ed è giusto.</p><p>Contando le lettere di ogni pezzo: ${d[0]}.</p>` }, { f: 1, h: `<p>Ora le ${n} lettere restano le stesse, nello stesso ordine. <b>Si spostano solo gli spazi</b>: ${d[1]}.</p><p>I colori mostrano da dove viene ogni lettera.</p>` }, { f: 2, h: `<p>Ecco la <b>seconda lettura</b>, cioè la soluzione. Accenti, apostrofi e maiuscole non contano.</p><p>Il diagramma completo è ${diagramma(r)}.</p>` }];
  }
  a_spiega() { const s = this.s; s.pagina = 'spiega'; s.passo = 0; s.auto = true; this.st = null; this.att = null; this.fattoPasso = null; }
  a_passo(d) { const s = this.s, n = this.passi().length; s.passo = Math.min(n - 1, Math.max(0, s.passo + +d)); this.att = null; if (s.passo === n - 1) s.auto = false; }
  a_auto() { const s = this.s; s.auto = !s.auto; this.att = null; if (s.auto && s.passo === this.passi().length - 1) { s.passo = 0; this.fattoPasso = null; } }
  tempo(now) { const s = this.s; if (s.pagina !== 'spiega' || !s.auto) return; this.att ??= now + 3 + this.passi()[s.passo].h.replace(/<[^>]*>/g, '').length * .05; if (now >= this.att) { this.a_passo(1); this.salva(); this.disegna(); } }
  // ---- scuola
  a_scuola() { const s = this.s; s.pagina = 'scuola'; s.lez = 0; s.ok = 0; s.nota = ''; s.taglio = []; }
  a_scelta(j) { const s = this.s, l = LEZIONI[s.lez]; if (s.ok) return; if (+j === l.giusta) { s.ok = 1; s.nota = l.poi; this.suono('si'); } else { s.nota = l.no || 'Non ancora. Riprova.'; s.sbagliata = +j; this.suono('no'); } }
  a_taglio(q) { const s = this.s, l = LEZIONI[s.lez]; if (s.ok) return; q = +q; s.taglio = [q]; if (q === l.tagli) { s.ok = 1; s.nota = l.poi; this.suono('si'); } else { s.nota = `«${l.lettere.slice(0, q)} ${l.lettere.slice(q)}»: così non è una frase. Prova un altro spazio.`; this.suono('no'); } }
  a_avanti() { const s = this.s; s.lez++; s.ok = 0; s.nota = ''; s.taglio = []; s.sbagliata = null; if (s.lez >= LEZIONI.length) { this.api.save('scuolafatta', 1); this.apri('chiasso'); s.msg = 'Una scena vera, senza lettere: solo asterischi. Dai un nome alle due cose. Se serve, chiedi un indizio.'; } }
  a_salta() { this.api.save('scuolafatta', 1); this.s.pagina = 'casa'; }
  a_parole() { this.s.pagina = 'parole'; }
  // ---- rebus nuovi con l'AI
  a_crea() { this.s.pagina = 'crea'; this.nota = ''; }
  async a_genera() { if (this.lavoro) return; this.lavoro = 1; this.nota = 'Cerco le frasi possibili.'; const dico = t => { this.nota = t; if (!this.over && this.s.pagina === 'crea') this.disegna(); }; try { const r = await crea(3, this.tutti, dico); scorta.aggiungi('rebus', r.L); this.nota = `Rebus nuovi: ${r.L.length}. Spesa: circa ${Math.max(1, Math.round(r.speso * 100))} centesimi di dollaro. Li trovi nella sezione «AI».`; this.s.liv = 5; } catch (e) { this.nota = e.message; } this.lavoro = 0; if (!this.over) { this.salva(); this.disegna(); } }
  a_ferma() { ferma(); this.nota = 'Mi fermo appena finisce la richiesta in corso.'; }
  a_fine() { const s = this.s, S = s.sess; if (!S.length) return; this.score = Object.values(this.fatti).reduce((a, x) => a + 100 * x + 50, 0); const m = S.reduce((a, x) => a + x, 0) / S.length; this.fine(m >= 2.5 ? 3 : m >= 1.5 ? 2 : m > 0 ? 1 : 0, [['Risolti ora', S.filter(Boolean).length], ['Senza indizi', S.filter(x => x === 3).length], ['In tutto', `${Object.values(this.fatti).filter(Boolean).length} su ${this.tutti.length}`]], 'Alla prossima'); }
  // ---- pagine
  html() { const s = this.s; this.el.classList.toggle('due2', s.pagina === 'gioca' || s.pagina === 'spiega'); this.el.classList.toggle('due3', s.pagina === 'scuola'); return CSS + (this['p_' + s.pagina]?.() || this.p_casa()); }
  p_casa() {
    const s = this.s, T = this.tutti, miei = scorta.pacchetti('rebus').filter(r => r.k), L = s.liv === 5 ? miei : ORD.filter(r => r.l === s.liv), conto = l => { const X = l === 5 ? miei : ORD.filter(r => r.l === l); return `${X.filter(r => this.fatti[r.id]).length} su ${X.length}`; }, tot = T.filter(r => this.fatti[r.id]).length;
    return `<div class="rb-t"><b><span style="font:800 32px/1 Display">REBUS</span><br><span class="dim" style="font-weight:400;font-size:15px">Risolti ${tot} su ${T.length}. Ne restano ${T.length - tot}.</span></b></div><div class="g3">${bt('Scuola', 'scuola', '', { c: 'c' })}${bt('Le parole', 'parole', '', { c: 'c' })}${bt('Con l’AI', 'crea', '', { c: 'c' })}</div><div class="rb-v" style="--n:${miei.length ? 5 : 4}">${[1, 2, 3, 4, ...(miei.length ? [5] : [])].map(l => bt(`${l === 5 ? 'AI' : LIV[l]}<small>${conto(l)}</small>`, 'liv', l, { c: s.liv === l ? 'on' : '' })).join('')}</div>
    <div class="rb-l">${L.map((r, j) => { const f = this.fatti[r.id], u = r.id in this.fatti; return `<button class="rb-mini" data-a="apri" data-v="${r.id}" data-no><div>${disegno(r, 1)}<svg viewBox="0 0 400 300">${scritte(r)}</svg></div><span><span>${u ? esc(r.f) : `${j + 1}. (${parole(r.f).map(w => w.length).join(' ')})`}</span><span class="s">${f ? '★'.repeat(f) : ''}</span></span></button>`; }).join('')}</div>
    <div class="fondo giu rb-f">${s.sess.length ? bt('Chiudi', 'fine') : ''}${bt(s.id && !s.risolto ? 'Riprendi il rebus' : 'Il prossimo da risolvere', 'continua', '', { c: 'y' })}</div>`;
  }
  caselle(due) {
    const s = this.s, r = this.reb, n = s.v.length, W = Math.min(this.el.clientWidth || 360, 600), oriz = innerWidth > (self.UTILE || innerHeight) && (self.UTILE || innerHeight) < 560, largo = oriz ? innerWidth - ((self.UTILE || innerHeight) - 20) * 4 / 3 : W - 28, l = Math.floor(Math.min(30, Math.max(17, (largo - 34) / Math.min(n, 14) - 2.4))), c = (q, x = '') => `<button class="rb-c ${x} ${s.fis[q] ? 'fis' : ''} ${q === s.cur && !s.risolto ? 'on' : ''} ${s.err.includes(q) ? 'no' : ''}" data-a="cella" data-v="${q}" data-no aria-label="Lettera ${q + 1}">${s.v[q]}</button>`;
    const G = pezzi(r), quante = v => { let x = 0, k = 1; for (const w of v) { if (x && x + w > largo) { k++; x = 0; } x += w + 14; } return k; }, lar = m => m * (l + 2) - 2;
    this.righe = quante(parole(r.f).map(w => lar(w.length))) - 1 + (due ? quante(r.k.map((_, i) => { const p = G.filter(x => x.i === i); return p.reduce((a, x) => a + lar(x.t.length), 0) + 7 * (p.length - 1); })) - 1 : -1);
    let q = 0; const F = parole(r.f).map(w => `<span>${[...w].map(() => c(q++)).join('')}</span>`).join(''); if (!due) return `<div class="rb-r" style="--l:${l}px" data-f="fr">${F}</div>`; q = 0; const P = pezzi(r), K = r.k.map((_, i) => `<span class="kk" style="--k:${COL[i % 4]}">${P.filter(p => p.i === i).map(p => `<span>${[...p.t].map(() => c(q++, p.g === 'g' ? 'gr' : '')).join('')}</span>`).join('')}</span>`).join('');
    return `<div class="rb-r" style="--l:${l}px" data-f="pr" aria-label="Prima lettura">${K}</div><div class="rb-r" style="--l:${l}px" data-f="fr" aria-label="La frase">${F}</div>`;
  }
  p_gioca() {
    const s = this.s, r = this.reb, testa = `<div class="rb-t">${bt('Indietro', 'casa', '', { c: 'c' })}<b>${esc(r.id.startsWith('ai') ? 'Con l’AI' : LIV[r.l])}<br><span class="dim" style="font-weight:400;font-size:15px">${this.due ? diagramma(r) : `(${parole(r.f).map(w => w.length).join(' ')})`}</span></b></div>`, C = this.caselle(this.due), sc = `<div class="rb-posto" data-n="scena" style="--ex:${this.righe * 38}px"></div>`, m = `<p class="rb-m" data-f="msg">${esc(s.msg)}</p>`;
    if (s.risolto) return `${testa}${sc}${C}<p class="rb-fr">${esc(r.f)}</p>${m.replace(esc(s.msg), s.stelle ? `<span>Risolto. <span style="color:var(--yel)">${'★'.repeat(s.stelle)}</span></span>` : '')}<div class="fondo giu rb-f">${bt('Spiegami', 'spiega', '', { c: 'y' })}${segue('prossimo', 7)}</div>`;
    const k = `<div class="rb-k">${TASTI.it.map((R, y) => `<div>${[...R].map(c => bt(c, 'l', c)).join('')}${y === 2 ? bt('Canc', 'canc', '', { c: 'la' }) : ''}</div>`).join('')}</div>`;
    const i = s.sel != null ? 'della cosa toccata' : 'del prossimo pezzo', h = `<div class="rb-h">${bt('Dove guardare<small>non costa stelle</small>', 'dove')}${bt(`Che cos’è<small>${i}</small>`, 'nome')}${bt(`Leggi un pezzo<small>${i}</small>`, 'pezzo')}${bt('La prima parola<small>della frase</small>', 'prima')}${bt('Controlla<small>segna gli errori</small>', 'controlla')}${bt(s.ind === 2 ? 'Tocca ancora<small>e vedi la soluzione</small>' : 'Mi arrendo<small>soluzione spiegata</small>', 'resa')}</div>`;
    return `${testa}${sc}${C}${m}${s.ind ? h : k}<div class="rb-f">${bt(s.ind ? 'Torna alle lettere' : 'Indizi', 'indizi', '', { c: s.ind ? '' : 'y' })}</div>`;
  }
  p_spiega() {
    const s = this.s, r = this.reb, P = this.passi(), p = P[s.passo], u = s.passo === P.length - 1; return `<div class="rb-t">${bt('Indietro', 'casa', '', { c: 'c' })}<b>Come funziona<br><span class="dim" style="font-weight:400;font-size:15px">Passo ${s.passo + 1} di ${P.length}</span></b></div><div class="rb-posto sp" data-n="scena"></div><div data-n="striscia"></div><p class="rb-fr">${p.f === 2 ? esc(r.f) : ''}</p><div class="rb-e" data-f="spi">${p.h}</div><div class="fondo giu rb-f">${bt('Prima', 'passo', -1, { off: !s.passo })}${bt(s.auto ? 'Pausa' : u ? 'Rivedi' : 'Riparti', 'auto')}${u ? bt('Prossimo', 'prossimo', '', { c: 'y' }) : bt('Avanti', 'passo', 1, { c: 'y' })}</div>`;
  }
  p_scuola() {
    const s = this.s, l = LEZIONI[s.lez] || LEZIONI[0], sc = l.scena && REBUS.find(r => r.id === l.scena), q = sc ? `<div class="rb-mini" style="width:200px"><div>${disegno(sc)}<svg viewBox="0 0 400 300">${scritte(sc)}</svg></div></div>` : (l.vedi || []).map(x => /^[A-Z]+$/.test(x) ? `<b>${x}</b>` : `<svg viewBox="0 0 512 512" role="img" aria-label="${x}">${provvisoria(x, l.fig?.[x] ? [, , , l.fig[x]] : COSE[x])}</svg>`).join('');
    const gioco = l.lettere ? `<div class="rb-ta">${[...l.lettere].map((c, j) => `<i>${c}</i>${j < l.lettere.length - 1 ? `<button class="tb ${s.taglio?.includes(j + 1) ? 'on' : ''}" data-a="taglio" data-v="${j + 1}" aria-label="Spazio dopo la lettera ${j + 1}"></button>` : ''}`).join('')}</div>` : `<div class="col">${l.scelte.map((t, j) => bt(t, 'scelta', j, { c: 'c' + (s.ok && j === l.giusta ? ' m' : s.sbagliata === j ? ' r' : '') })).join('')}</div>`;
    return `<div class="rb-t"><b>Scuola di rebus<br><span class="dim" style="font-weight:400;font-size:15px">${s.lez + 1} di ${LEZIONI.length}</span></b></div>${q ? `<div class="rb-q">${q}</div>` : ''}<p data-f="t" style="min-height:124px">${l.t}</p>${gioco}<p class="rb-m" data-f="nota" aria-live="polite">${s.nota || ''}</p><div class="fondo giu rb-f">${bt('Salta la scuola', 'salta', '', { s: 'width:auto;white-space:nowrap;padding-inline:18px' })}${s.ok ? segue('avanti', quanto(1, s.nota) + 1) : posto}</div>`;
  }
  p_parole() { return `<div class="rb-t">${bt('Indietro', 'casa', '', { c: 'c' })}<b>Le parole del rebus</b></div><div class="rb-d">${PAROLE.map(([a, b]) => `<b>${a}</b><p>${b}</p>`).join('')}</div><h3>Parole che tornano spesso</h3><div class="rb-d">${Object.entries(COSE).filter(([, v]) => /«/.test(v[4] || '')).map(([w, v]) => `<b>${w}</b><p>${esc(v[4])}</p>`).join('')}</div><p class="dim">${FONTE}</p>`; }
  p_crea() {
    const or = ai.puo('immagini') && ai.puo('testi') && ai.puo('foto'); return `<div class="rb-t">${bt('Indietro', 'casa', '', { c: 'c' })}<b>Rebus nuovi con l’AI</b></div><p>Il telefono cerca nel vocabolario le frasi che si dividono bene. L’AI sceglie quelle che suonano naturali e disegna la scena. Poi il gioco ricontrolla ogni lettera, e scarta i rebus che non reggono.</p><p>Restano su questo telefono e si giocano anche senza rete. Alcuni verranno meno bene di quelli già pronti.</p><p><b>Costo indicativo: ${COSTO} per tre rebus</b>, presi dal credito delle tue chiavi.${ai.avvisoCosto} Una parte si paga anche se qualcuno viene scartato.</p><p class="rb-m" data-f="nota" aria-live="polite">${esc(this.nota || (or ? '' : (ai.manca('immagini') || ai.manca('testi') || ai.manca('foto')) + ' Senza, il gioco funziona lo stesso.'))}</p><div class="fondo giu rb-f">${this.lavoro ? bt('Ferma', 'ferma') : bt('Crea tre rebus', 'genera', '', { c: 'y', off: !or }).replace('data-a', 'data-no data-a')}</div>`;
  }
  // ---- la scena e la striscia restano le stesse mentre la pagina si ridisegna
  abbellisci() { const a = this.el.querySelector('[data-n="scena"]'), b = this.el.querySelector('[data-n="striscia"]'); if (a) { if (this.sc?.r.id !== this.s.id) this.sc = new Scena(this.reb, i => this.toccata(i)); a.append(this.sc.el); } else this.sc = null; if (b) { if (this.st?.r.id !== this.s.id) this.st = new Striscia(this.reb); b.append(this.st.el); } else this.st = null; }
  dopo() {
    const s = this.s, S = this.sc; if (!S) return; if (s.pagina === 'gioca') { S.luce(s.risolto ? null : s.zona ?? s.sel); return; } if (s.pagina !== 'spiega' || !this.st) return;
    const P = this.passi(), p = P[s.passo], n = this.reb.k.length, avanti = this.fattoPasso !== s.passo && !(this.fattoPasso > s.passo); if (this.fattoPasso === s.passo) return; const era = this.fattoPasso; this.fattoPasso = s.passo;
    if (p.f && era == null) { this.st.metti('prima', n); this.st.el.offsetWidth; } this.st.metti(p.f ? 'frase' : 'prima', p.i ?? n); if (p.i != null) { this.st.metti('prima', p.i + 1); if (avanti) { const t = S.q(`.rb-g[data-i="${p.i}"]`); this.st.daScena(p.i, (t || S.el).getBoundingClientRect()); } S.luce(p.i, true); this.suono('carta'); } else { S.luce(null, true); this.suono(p.f === 2 ? 'vinci' : 'carta'); }
  }
  // prove automatiche
  mossa() {
    const s = this.s; if (s.pagina === 'scuola') { const l = LEZIONI[s.lez]; return s.ok ? ['avanti'] : l.lettere ? ['taglio', l.tagli] : ['scelta', l.giusta]; } if (s.pagina === 'casa') return s.sess.length > 3 ? ['fine'] : ['continua']; if (s.pagina === 'spiega') return s.passo === this.passi().length - 1 ? s.sess.length > 3 ? ['casa'] : ['prossimo'] : ['passo', 1];
    if (s.pagina !== 'gioca') return ['casa']; if (s.risolto) return ['spiega']; if (s.ind) return [['dove', 'nome', 'indizi'][Math.floor(Math.random() * 3)]]; if (Math.random() < .08) return ['indizi']; return ['l', stringa(this.reb)[s.cur]];
  }
}
