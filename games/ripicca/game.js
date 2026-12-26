// Per ripicca: commedia romantica in cinque lingue. Due rivali costretti a fingersi fidanzati.
// Due cose solo di questa storia: il «botta e risposta» (si guarda la faccia di Theo e si sceglie attacco, parata o verità; se la risposta è a tono si accende una lampadina) e l'elenco dei difetti, che si corregge guardando bene.
import { Romanzo, vale } from '../../js/romanzo.js'; import { bt, esc } from '../../js/tavolo.js'; import './luoghi.js';
import storia, { voci } from './storia.js'; import { cast, figura } from './cast.js'; import { MOSSE, OCCHIO, FOGLIO, PENNA, TOT, ghirlanda, busto, REGOLE, CSS } from './duello.js';
export { cast };
const tipo = x => ['att', 'par', 'ver'].find(k => (x?.f || '').split(',').includes(k)) || ((x?.f || '').split(',').includes('vedo') ? 'vedo' : '');
export default class extends Romanzo {
  constructor(api) { super(api, { storia, voci, cast }); }
  // il capitolo a cui appartiene una scena: l'ultima scena col titolo prima di lei
  capitolo(n) { if (!this.K) { this.K = {}; let c = ''; for (const x of Object.values(this.N)) if (x.L) { if (x.t) c = x.id; if (/^v_/.test(x.id)) c = 'stazione'; this.K[x.id] = c; } } return this.K[n]; }
  // scene dove la ghirlanda è in vista: quelle con una risposta da scegliere e quelle dove se ne vede l'effetto
  get duelli() { if (!this.D) { this.D = new Set(); for (const n of Object.values(this.N)) for (const x of n.L || []) if (x.k === '?' && MOSSE[tipo(x)]) this.D.add(x.a); } return this.D; }
  get riga() { const s = this.s; return s?.pag === 'leggi' ? this.N[s.n]?.L[s.i] : null; }
  get duello() { const x = this.riga; return x?.k === '?' && s1(this.s.sce, j => MOSSE[tipo(this.N[this.s.n].L[j])]); }
  get spiega() { return this.duello && !this.api.load('duello'); }
  a_poi() { this.passo2 = 1; this.suono('carta'); }
  a_inizio() { this.passo2 = 0; this.api.save('duello', 1); this.suono('carta'); }
  a_regole() { this.passo2 = 0; this.s.prima = this.s.pag; this.s.pag = 'regole'; }
  a_elenco() { const s = this.s; if (s.pag !== 'elenco') s.prima = s.pag; s.pag = 'elenco'; this.par = null; }
  a_scelgo(j) { if (this.spiega) return; const n = this.s.f.luci || 0; super.a_scelgo(j); if ((this.s.f.luci || 0) > n) this.suono('si'); }
  scena() { const s = this.s, x = this.riga, pa = x?.k === 't' && !x.pen ? x.chi : '', cap = this.capitolo(s.n), h = super.scena(), i = h.indexOf('<div class="pg'); return (i < 0 ? h : h.slice(0, i)) + Object.entries(s.on).map(([k, o]) => `<div class="pg ${o.p}${pa && pa !== k ? ' giu_' : ''}${pa === k ? ' par' : ''}" data-chi="${k}">${figura(k, o.es, cap)}</div>`).join(''); }
  // le righe dell'elenco e le loro correzioni sono le stesse frasi della storia, in tutte le lingue
  get elenco() { if (!this.E) { const v = {}, c = {}; for (const n of Object.values(this.N)) for (const x of n.L || []) if (x.k === 't') { let m; if (n.id === 'lista' && (m = /^(\d+)\. /.exec(x.x.it))) v[m[1]] = x; else if ((m = /^(\d+), corretto/.exec(x.x.it))) c[m[1]] = x; } this.E = Object.keys(v).map(k => ({ k: +k, v: v[k], c: c[k] })); } return this.E; }
  pagElenco() { const f = this.s.f, st = this.l !== 'it', T = (x, k) => `${this.testo(x, k)}${st && this.tr ? `<span class="tr" style="display:block;font-weight:400">${esc(x.x.it)}</span>` : ''}`; return `${CSS}<h2>L’elenco</h2><div class="ripf"><h3 lang="${this.l}">${esc({ it: 'Dieci motivi per cui Theo Bell non deve avere la sedia', en: 'Ten reasons why Theo Bell must not get the chair', de: 'Zehn Gründe, warum Theo Bell den Stuhl nicht bekommen darf', ru: 'Десять причин, почему Тео Белл не должен получить стул', zh: '西奥·贝尔不能坐这把椅子的十个原因' }[this.l])}</h3>${this.elenco.map(r => `<div><div class="v${f['c' + r.k] ? ' no' : ''}">${T(r.v, 600 + r.k)}</div>${f['c' + r.k] && r.c ? `<div class="c">${T(r.c, 620 + r.k)}</div>` : ''}</div>`).join('')}</div>${this.scheda() ? `<div class="rp" style="position:sticky;bottom:0;min-height:0;padding:0;border:0;background:none">${this.scheda()}</div>` : ''}<p>${f.cor ? `Righe corrette: ${f.cor} su 9.` : 'Per adesso è tutto vero. Sembra.'}</p>${st ? bt(this.tr ? 'Nascondi l’italiano' : 'Traduci', 'traduci', '', { c: 'min' }) : ''}${bt('Torna alla storia', 'torna', '', { c: 'p giu' })}`; }
  // due pagine: prima le tre risposte, poi un esempio già risolto
  pagSpiega() {
    const l = this.l, due = this.passo2, p = due ? `<h2>Un esempio</h2><div class="ripe"><span class="ripb">${busto('theo', 'ride')}</span><span>«Clarke! Hai dormito sul righello?»</span><span class="ripm">${MOSSE.att.d}</span><span>«Meglio che sulle tue scuse.»</span></div><p>Theo ride e gioca: ribattere era il momento giusto. Una lampadina si accende.</p><p>A volte però il sorriso è finto: contano anche le parole. Se la risposta non è a tono, la storia va avanti lo stesso. Non c’è fretta.</p>`
      : `<h2>Botta e risposta</h2><p>Quando Theo ti punzecchia, guardagli la faccia e scegli come rispondere.</p>${REGOLE.map(([k, e, t]) => `<div class="ripr" style="--k:${MOSSE[k].k}"><span class="ripb">${busto('theo', e)}</span><span class="ripm">${MOSSE[k].d}</span><span><b lang="${l}">${MOSSE[k].x[l]}</b>${t}</span></div>`).join('')}`;
    return `<div class="rp sce"><div class="rx ripp">${p}</div><div class="rr">${due ? bt('Comincio', this.s.pag === 'regole' ? 'torna' : 'inizio', '', { c: 'p ava' }) : bt('Un esempio', 'poi', '', { c: 'p ava' })}</div></div>`;
  }
  battuta() { const s = this.s, L = this.N[s.n].L; for (let i = s.i - 1; i >= 0; i--) { const x = L[i]; if (x.k === 't' && x.chi && x.chi !== 'nina' && !x.pen && vale(x.c, s.f)) return x; } return null; }
  html() {
    const s = this.s; if (s.pag === 'elenco') { this.pz = {}; return this.pagElenco(); }
    const sp = this.spiega || s.pag === 'regole', pr = s.pag; if (sp) { s.pag = 'leggi'; s.sce ??= []; } let h = super.html(); s.pag = pr;
    const i = h.indexOf('<div class="rt">'); if (i < 0) return h; let giu = h.slice(i), x = this.riga; const L = this.N[s.n].L, sc = s.f.luci || 0, du = this.duello;
    if (sp) { this.pz = {}; giu = giu.slice(0, giu.indexOf('<div class="rp')) + this.pagSpiega(); }
    else {
      const m = x?.k === 't' && /^\d+, corretto/.test(x.x.it); if (s.f.lis) giu = giu.replace(/(<div class="rt">.*?)<\/div>/s, `$1<button data-a="elenco" data-no class="rb${m ? ' ripn' : ''}" aria-label="L’elenco dei difetti">${FOGLIO}</button></div>`);
      if (du) giu = giu.replace(/(<div class="rt">.*?)<\/div>/s, `$1<button data-a="regole" data-no class="rb" aria-label="Come si risponde" style="font-weight:800;font-size:19px">?</button></div>`);
      if (m) giu = giu.replace(/<div class="rx"><p class="[^"]*">/, a => a.replace('<p', `<div class="ripc"><span class="ripm">${PENNA}</span><div><p`)).replace('</p></div>', '</p></div></div></div>').replace(/<\/p><p class="tr">([^]*?)<\/p><\/div>/, '</p><p class="tr">$1</p></div>');
      if (x?.k === '?') {
        const T = s.sce.map(j => tipo(L[j])), q = this.battuta(), c = q && cast[q.chi]; let k = 0;
        const segno = t => t === 'vedo' ? OCCHIO : MOSSE[t]?.d, col = t => t === 'vedo' ? '#8fd3c4' : MOSSE[t]?.k, nome = t => t === 'vedo' ? 'Che cosa noto' : MOSSE[t].x.it;
        giu = giu.replace(/<button class="tb sci"([^>]*)>([^]*?)<\/button>/g, (a, b, d) => { const t = T[k++]; return t ? `<button class="tb sci rips" style="--k:${col(t)}"${b}><span class="ripm" role="img" aria-label="${nome(t)}">${segno(t)}</span><span>${d}</span></button>` : a; });
        k = 0; giu = giu.replace(/<div class="sc"><div>/g, a => { const t = T[k++]; return t ? `<div class="sc rips" style="--k:${col(t)}"><span class="ripm" role="img" aria-label="${nome(t)}">${segno(t)}</span><div>` : a; });
        if (du && q) giu = giu.replace('<div class="rx">', `<div class="rx"><div class="ripq" style="--k:${c.col}"><span class="ripb">${busto(q.chi, s.on[q.chi]?.es || q.es, this.capitolo(s.n))}</span><div><b>${esc(this.nome(q.chi).replace(/\u0301/g, ''))}</b>${this.testo(q, 900)}</div></div>`);
      }
    }
    const g = s.pag !== 'fine' && s.pag !== 'albero' && (du || this.duelli.has(s.n) || sp); const nuova = g && this.sc !== undefined && sc > this.sc; if (g || !sc) this.sc = sc;
    return h.slice(0, i) + CSS + (g ? ghirlanda(Math.min(TOT, sc), nuova) : '') + giu;
  }
  disegna() { super.disegna(); if (this.el?.querySelector?.('.rp')) this.el.scrollTop = 0; }
  mossa() { if (this.spiega) return [this.passo2 ? 'inizio' : 'poi']; return super.mossa(); }
}
const s1 = (a, f) => Array.isArray(a) && a.some(f);
