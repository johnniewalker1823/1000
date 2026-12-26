// Sette fogli: storia in cinque lingue. Ogni foglio ha una regola; le regole si capiscono dagli indizi e si segnano nel quaderno.
// Quattro risposte stanno fuori dalle frasi: cambiare lingua (scena «copia»), non toccare niente (il giudice), il nome in fondo all'elenco dei finali, tornare indietro di una riga (la soglia).
// Tutto resta dentro questa storia: la lingua cambiata nella scena «copia» vale solo lì (s.lt), le opzioni dell'app non si toccano.
import { Romanzo, vale } from '../../js/romanzo.js'; import { bt, esc } from '../../js/tavolo.js'; import { carica } from '../../js/parole.js'; import './luoghi.js';
import storia, { voci } from './storia.js'; import { cast } from './cast.js'; import { FOGLI, GESTI, PERSONE, FUORI, TENTATIVI, sbagli, pieno, attesa } from './regole.js'; import { NOMI, FIGURE, CSS, ICONA, busto, ignota } from './quaderno.js';
export { cast };
const SETTIMA = { it: 'Assunta Berti', en: 'Assunta Berti', de: 'Assunta Berti', ru: 'Ассунта Берти', zh: '阿松塔 · 贝尔蒂' }, LINGUE = { it: 'Italiano', en: 'English', de: 'Deutsch', ru: 'Русский', zh: '中文' };
const NUM = ['', 'Una cosa', 'Due cose', 'Tre cose', 'Quattro cose', 'Cinque cose', 'Sei cose', 'Sette cose'];
export default class extends Romanzo {
  constructor(api) { super(api, { storia, voci, cast }); }
  get l() { return (this.s?.n === 'copia' && this.s.lt) || super.l; }
  // le righe che contano come indizi: numero di riga → persone (la riga si trova dall'inizio della frase)
  get righe() { return this.R ??= Object.fromEntries(PERSONE.map(k => { const t = (n, i) => { const x = this.N[n].L.find(q => q.k === 't' && q.x.it.startsWith(i)); if (!x) console.warn('fogli: indizio perso', n, i); return x; }; return [k, { frase: this.N.studio.L.find(q => q.k === 't' && q.x.it.startsWith(FOGLI[k].frase)), indizi: FOGLI[k].indizi.map(a => t(...a)).filter(Boolean) }]; })); }
  // «fuori»: la riga sullo schermo è l'ultima prima di una di quelle scelte che non si toccano
  get fuori() { const s = this.s, n = this.N[s?.n], x = n?.L[s.i]; return s?.pag === 'leggi' && x?.k === 't' && n.L[s.i + 1]?.k === '?' && FUORI[s.n] || null; }
  get lavagna() { const s = this.s; return s?.pag === 'leggi' && s.n === 'cerchio' && this.N[s.n]?.L[s.i]?.k === '?'; }
  corri() { const p = super.corri(), s = this.s, x = this.N[s.n].L[s.i]; if (x?.k === 't') s.f['r' + x.r] = 1; if (this.lavagna) { s.ten ??= TENTATIVI; s.msg = ''; } this.fermo = 0; return p; }
  entra(n) { if (n !== 'copia') delete this.s.lt; if (n === 'cerchio') delete this.s.ten; super.entra(n); }
  nuova() { this.dico = null; return super.nuova(); }
  a_capitolo(n) { this.dico = null; delete this.s.lt; delete this.s.ten; this.s.ap = 0; super.a_capitolo(n); }
  via(f) { this.dico = null; super.via(f); }
  vado(meta) { const s = this.s, j = this.N[s.n].L.findIndex(x => x.k === '?' && x.a === meta); if (j >= 0) this.a_scelgo(j); }
  // dalla morte non si torna con la freccia: si riparte dalla scena
  a_scelgo(j) { const da = this.s.n; super.a_scelgo(j); const s = this.s; if (s.n.startsWith('m_')) { s.da = da; s.st = []; } }
  a_avanti() { const f = this.fuori; if (f) return this.vado(f.avanti); if (this.lavagna) return; super.a_avanti(); }
  a_indietro() { const f = this.fuori; if (f?.indietro) return this.vado(f.indietro); if (this.s.st.length) this.dico = null; super.a_indietro(); this.fermo = 0; }
  a_riprova() { const n = this.s.da; if (n) this.a_capitolo(n); }
  // toccare una parola o tradurre non è interrompere: dà solo altro tempo per leggere
  a_parola(v) { super.a_parola(v); this.fermo = Math.min(this.fermo || 0, 0) - 4000; } a_traduci() { super.a_traduci(); this.fermo = -5000; } a_ascolta() { super.a_ascolta(); this.fermo = -7000; }
  a_lingua(v) { const s = this.s; if (s.n !== 'copia') return super.a_lingua(v); s.lt = v; s.pag = s.prima || 'leggi'; this.tr = 0; this.par = null; if (v === 'zh') carica('zh', 7).catch(() => { }); }
  // ---- quaderno
  a_quaderno() { const s = this.s; if (s.pag !== 'quaderno') s.prima = s.pag; s.pag = 'quaderno'; s.ap = 0; this.par = null; }
  a_torna() { this.s.ap = 0; super.a_torna(); }
  a_foglio(k) { if (this.dico) return; this.s.qs = k; this.s.msg = ''; this.suono('carta'); }
  a_gesto(g) { if (this.dico) return; const s = this.s, k = this.scelto, q = { ...s.q }; if (q[k] === g) delete q[k]; else { for (const p of PERSONE) if (q[p] === g) delete q[p]; q[k] = g; } s.q = q; s.msg = ''; this.suono('carta'); }
  a_indizi() { this.s.ap = !this.s.ap; this.par = null; }
  a_dico() { const s = this.s; if (!this.lavagna || this.dico || !pieno(s.q || {})) return; const c = JSON.stringify(PERSONE.map(k => s.q[k])); if (s.gia === c) { s.msg = 'Così l’ho già detto. Cambia qualcosa.'; return; } s.gia = c; s.msg = ''; this.dico = { t: 0, no: sbagli(s.q) }; }
  verdetto() { const s = this.s, no = this.dico.no; this.dico = null; if (!no) { this.suono('si'); return this.vado('detto'); } this.suono('no'); s.ten--; if (s.ten <= 0) return this.vado('luce'); s.no = 1; s.msg = `${NUM[no]} non ${no === 1 ? 'torna' : 'tornano'}. ${s.ten === 1 ? 'Resta un tentativo.' : `Restano ${s.ten} tentativi.`}`; }
  get scelto() { const s = this.s; return s.qs || PERSONE.find(k => !s.q?.[k]) || PERSONE[0]; }
  chi(k) { return k === 'settima' ? this.s.f.nome ? 'cesira' : null : k; }
  volto(k) { const c = this.chi(k); return c ? busto(cast[c]) : ignota; }
  nomeDi(k) { const c = this.chi(k); return k === 'settima' ? { it: 'La settima', en: 'The seventh', de: 'Die Siebte', ru: 'Седьмая', zh: '第七个人' }[this.l] + (c ? ` · ${SETTIMA[this.l]}` : '') : this.nome(k).replace(/\u0301/g, ''); }
  piatto(x) { const t = x.x[this.l] || x.x.it; return this.l === 'it' ? x.x.it : t.replace(/\{[^}]*\}/g, '').replace(/[\[\]\u0301]/g, '').replace(this.l === 'zh' ? /\s/g : /^$/, ''); }
  frase(k) { const t = this.piatto(this.righe[k].frase), m = /[«“„](.*?)[»”“]/.exec(t); return m ? m[1] : t; }
  pagQuaderno() {
    const s = this.s, q = s.q || {}, sel = this.scelto, L = this.lavagna, D = this.dico, usati = new Set(Object.values(q));
    const righe = PERSONE.map((k, i) => `<button class="fg1${k === sel && !D ? ' on' : ''}" data-i="${i}" data-a="foglio" data-v="${k}" data-muto style="--k:${cast[this.chi(k) || 'cesira'].col}" aria-label="${esc(this.nomeDi(k))}"><span class="fgv">${this.volto(k)}</span><span class="fgt" lang="${this.l}"><b>${esc(this.nomeDi(k))}</b><i>${esc(this.frase(k))}</i></span><span class="fgs">${q[k] ? FIGURE[q[k]] : '?'}</span></button>`).join('');
    const gesti = GESTI.map(g => `<button class="${q[sel] === g ? 'on' : usati.has(g) ? 'us' : ''}" data-a="gesto" data-v="${g}" data-muto lang="${this.l}" aria-label="${NOMI[g].x.it}">${FIGURE[g]}<span>${esc(NOMI[g].x[this.l])}</span></button>`).join('');
    const msg = s.msg || (D ? 'Lo dico davanti a tutti…' : L ? 'Che cosa fece davvero ognuno di loro?' : 'Che cosa è vietato davanti a ogni foglio?');
    return `<div class="rp fgq">${this.scheda()}<div class="fgr">${righe}</div><p class="fgm${s.msg && L ? ' no' : ''}">${msg}</p><div class="fgg">${gesti}</div><div class="rr">${bt('Indizi', 'indizi', '', { c: 'min', off: D })}${L ? bt('Lo dico', 'dico', '', { c: 'p', off: D || !pieno(q) }) : bt('Torna', 'torna', '', { c: 'p' })}</div>${s.ap ? this.pagIndizi(sel) : ''}</div>`;
  }
  pagIndizi(k) {
    const f = this.s.f, l = this.l, st = l !== 'it', R = this.righe[k], V = [R.frase, ...R.indizi].filter(x => f['r' + x.r]);
    return `<div class="fgo"><h3 lang="${l}" style="color:${cast[this.chi(k) || 'cesira'].col}">${esc(this.nomeDi(k))}</h3><div class="fgl">${V.map((x, i) => `<div class="fgb"><span class="fgv">${cast[x.chi] ? busto(cast[x.chi], x.es || 'calmo') : ICONA}</span><span>${this.testo(x, 700 + i)}${st && this.tr ? `<span class="tr">${esc(x.x.it)}</span>` : ''}</span></div>`).join('')}${V.length < 2 ? '<p class="dim" style="font-size:16px">Per adesso so solo questo.</p>' : ''}</div><div class="rr">${st ? bt(this.tr ? 'Nascondi' : 'Traduci', 'traduci', '', { c: 'min' }) : ''}${bt('Torna al quaderno', 'indizi', '', { c: 'p' })}</div></div>`;
  }
  pagAlbero() { const h = super.pagAlbero(); if (!this.s.f.retro) return h; const i = h.lastIndexOf('<button'); return `${h.slice(0, i)}${CSS}<p class="fgnome" lang="${this.l}">${SETTIMA[this.l]}</p>${h.slice(i)}`; }
  html() {
    const s = this.s; if (s.pag === 'lingue' && s.n === 'copia') return `<h2>Lingua del foglio</h2><p>Qui la lingua cambia solo finché il foglio è in mano. Dopo torna quella di prima.</p>${Object.entries(LINGUE).map(([k, n]) => bt(n, 'lingua', k, { c: k === this.l ? 'p' : '' })).join('')}${bt('Torna al foglio', 'torna', '', { c: 'giu' })}`;
    const Q = s.pag === 'quaderno' || this.lavagna; if (Q) { const p = s.pag; s.pag = 'leggi'; const era = s.sce; s.sce ??= []; const h = super.html(); s.pag = p; s.sce = era; this.pz = {}; const i = h.indexOf('<div class="rt">'), f = h.indexOf('<div class="rp'); return `${h.slice(0, h.indexOf('</svg></div>') + 12)}${CSS}${h.slice(i, f)}${this.pagQuaderno()}`; }
    let h = super.html(); const i = h.indexOf('<div class="rt">'); if (i < 0) return h;
    if (s.f['r' + this.righe.settima.frase.r] && s.pag === 'leggi') h = h.replace(/(<div class="rt">.*?)<\/div>/s, `$1<button data-a="quaderno" data-no class="rb" aria-label="Quaderno dei sette fogli">${ICONA}</button></div>`);
    if (this.fuori?.attesa) h = h.replace('<div class="rx"><p class="', '<div class="rx"><p class="fgasp ');
    if (s.pag === 'fine' && s.fin === 'mano' && s.da) h = h.replace(bt('Un’altra strada', 'albero', '', { c: 'p' }), bt('Riprova', 'riprova', '', { c: 'p' }) + bt('Scene', 'albero'));
    return h.slice(0, i) + CSS + h.slice(i);
  }
  disegna() { super.disegna(); if (this.el?.querySelector?.('.rp')) /* tornando dall'elenco delle scene la pagina restava spostata */ this.el.scrollTop = 0; if (this.s?.pag === 'quaderno' || this.lavagna) this.kk = ''; }
  mossa() { const s = this.s; if (this.lavagna) { if (this.dico) return ['foglio', 'renzo']; const k = PERSONE.find(p => !s.q?.[p]); if (k) { if (this.scelto !== k) return ['foglio', k]; const lib = GESTI.filter(g => !Object.values(s.q || {}).includes(g)); return ['gesto', lib[Math.floor(Math.random() * lib.length)]]; } if (s.msg) return ['gesto', GESTI[Math.floor(Math.random() * GESTI.length)]]; return ['dico']; } return super.mossa(); }
  tempo(now) {
    const d = Math.max(0, Math.min(120, (now - (this.tu ?? now)) * 1000)); this.tu = now; /* now è in secondi */ const F = this.fuori, D = this.dico;
    if (D) { const a = Math.floor(D.t / 420); D.t += d; const b = Math.floor(D.t / 420); if (a !== b || !D.via) { D.via = 1; this.el.querySelector(`.fg1[data-i="${b}"]`)?.classList.add('pul'); } if (D.t > 7 * 420 + 300) { this.verdetto(); this.salva(); this.disegna(); } return; }
    if (!F?.attesa) return; this.fermo = (this.fermo || 0) + d; if (this.fermo > attesa(this.N[this.s.n].L[this.s.i].x.it)) { this.fermo = 0; this.vado(F.attesa); this.salva(); this.disegna(); }
  }
}
