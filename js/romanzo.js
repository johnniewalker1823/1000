// Visual novel in più lingue. Il gioco dà: storia (testo), VOCI (parole ricorrenti per lingua), CAST (personaggi), e se vuole luoghi suoi.
// Formato del testo (una riga per cosa; le righe rientrate sono le traduzioni di quella sopra):
//   # id Titolo                      inizio di una scena            ~ luogo ora tempo [fuoco]     sfondo
//   + chi posto [espressione]        entra (sx, cx, dx)              - chi | -                     esce uno | escono tutti
//   chi/espressione: testo           qualcuno parla (chi/ : pensa)   : testo                       racconto
//   ? testo > scena = segno          scelta                          = segno [n]   += segno        ricorda
//   > scena                          va lì                           ! id Titolo                   finale (testo nella riga dopo, con :)
//   [segno & !altro & n>2] davanti a una riga: solo se
//   «  en Grandpa{nonno}, it's{sono} me{io}.  »   parola{senso qui} · [più parole]{senso} · in cinese le parole sono separate da spazi · in russo l'accento è scritto
import { Tavolo, bt, esc } from './tavolo.js';
import { attore } from './attori.js'; import { luogo } from './luoghi.js'; import { parla, zitto, cè } from './voce.js'; import { VOCI as LOC, carica } from './parole.js';
export const LL = { it: 'Italiano', en: 'English', de: 'Deutsch', ru: 'Русский', zh: '中文' };
const UI = { ava: 'Avanti', tra: 'Traduci la frase', nas: 'Nascondi', sce: 'Scelgo questa' };
export function leggi(txt) {
  const N = {}; let n, ult; for (const [k, riga] of txt.split('\n').entries()) {
    if (!riga.trim() || riga.startsWith('//')) continue; const m = /^\s+(en|de|ru|zh)\s+(.*)$/.exec(riga); if (m) { if (!ult?.x) throw new Error(`riga ${k + 1}: traduzione senza frase`); ult.x[m[1]] = m[2].trim(); continue; }
    let r = riga.trim(), c = null; const q = /^\[([^\]]+)\]\s*(.*)$/.exec(r); if (q) { c = q[1]; r = q[2]; } const L = (o) => { if (c) o.c = c; o.r = k + 1; n.L.push(o); ult = o; };
    if (r[0] === '#') { const [, id, t] = /^#\s*(\S+)\s*(.*)$/.exec(r); n = N[id] = { id, t, L: [] }; N.$ ??= id; ult = null; }
    else if (r[0] === '~') { const [l, ora = 'giorno', tempo = 'sereno', f] = r.slice(1).trim().split(/\s+/); L({ k: 'l', l, ora, tempo, fuoco: f ? 1 : 0 }); }
    else if (/^\+=/.test(r)) L({ k: 's', f: r.slice(2).trim(), piu: 1 }); else if (r[0] === '=') { const [f, v = 1] = r.slice(1).trim().split(/\s+/); L({ k: 's', f, v: +v }); }
    else if (r[0] === '+') { const [chi, p = 'cx', es = 'calmo'] = r.slice(1).trim().split(/\s+/); L({ k: 'e', chi, p, es }); } else if (r[0] === '-') L({ k: 'u', chi: r.slice(1).trim() });
    else if (r[0] === '>') L({ k: 'v', a: r.slice(1).trim() }); else if (r[0] === '!') { const [, id, t] = /^!\s*(\S+)\s*(.*)$/.exec(r); L({ k: 'f', id, x: { it: t } }); }
    else if (r[0] === '?') { const [, t, a, f] = /^\?\s*(.*?)\s*>\s*(\S+)(?:\s*=\s*(.+))?$/.exec(r) || []; if (!a) throw new Error(`riga ${k + 1}: scelta senza meta`); L({ k: '?', x: { it: t }, a, f }); }
    else { const p = /^([\wàèéìòù]*)(\/\w*)?\s*:\s*(.*)$/.exec(r); if (!p) throw new Error(`riga ${k + 1}: non capisco «${r}»`); L({ k: 't', chi: p[1], es: p[2]?.slice(1) || '', pen: p[2] === '/', x: { it: p[3] } }); }
  } return N;
}
export const vale = (c, f) => !c || c.split('&').every(p => { p = p.trim(); const m = /^(\w+)\s*([><=])\s*(\d+)$/.exec(p); if (m) { const v = f[m[1]] || 0; return m[2] === '>' ? v > +m[3] : m[2] === '<' ? v < +m[3] : v === +m[3]; } return p[0] === '!' ? !f[p.slice(1)] : !!f[p]; });
const PU = /[.,;:!?…«»“”„‚‘’"()—–\-。，！？；：、《》（）]/;
export const nuda = w => w.replace(/\u0301/g, '').toLowerCase();
// frase → pezzi { w scritta, a con accenti, g senso, p pinyin } oppure { s: segni e spazi }
export function pezzi(t, l, V = {}) {
  const O = []; let i = 0; const seg = s => { const u = O.at(-1); if (u?.s !== undefined) u.s += s; else O.push({ s }); };
  while (i < t.length) {
    const c = t[i]; if (/\s/.test(c)) { if (l !== 'zh') seg(' '); i++; continue; }
    let w, g; if (c === '[') { const f = t.indexOf(']', i); w = t.slice(i + 1, f); i = f + 1; } else if (PU.test(c) && !(c === '’' && /\w/.test(t[i + 1] || '') && l === 'en' && O.length && 0)) { seg(c); i++; continue; } else { let j = i; while (j < t.length && !/[\s{\[]/.test(t[j]) && (!PU.test(t[j]) || (/[’'\-]/.test(t[j]) && /[\p{L}\d]/u.test(t[j + 1] || ' ') && l !== 'zh'))) j++; w = t.slice(i, j); i = j; if (!w) { seg(c); i++; continue; } }
    if (t[i] === '{') { const f = t.indexOf('}', i); g = t.slice(i + 1, f); i = f + 1; } let p; if (g?.includes('|')) [g, p] = g.split('|'); const k = nuda(w); if (!g) { g = V[k] || V[k.replace(/['’]/g, "'")]; if (g?.includes('|')) [g, p] = g.split('|'); } else if (!p && V[k]?.includes('|')) p = V[k].split('|')[1];
    O.push({ w: l === 'zh' ? w.replace(/\s/g, '') : w.replace(/\u0301/g, ''), a: w, g: g || '', p });
  } return O;
}
export const voci = t => Object.fromEntries((t || '').split(/[;\n]/).map(x => x.split('=')).filter(x => x[1]).map(([a, b]) => [nuda(a.trim()), b.trim()]));
export const liscia = (t, l) => pezzi(t, l).map(x => x.s ?? x.w).join('');
let ZH; const pinyinDi = w => { if (!ZH) return ''; const x = ZH.per.get(w); if (x) return x.p; return [...w].map(c => ZH.per.get(c)?.p || '').join(''); };
export class Romanzo extends Tavolo {
  constructor(api, { storia, voci: V = {}, cast }) { super(api); this.N = leggi(storia); this.cast = cast; this.V = Object.fromEntries(Object.entries(V).map(([l, t]) => [l, voci(t)])); this.el.classList.add('rom'); this.fini = Object.values(this.N).flatMap(n => n.L ? n.L.filter(x => x.k === 'f').map(x => x.id) : []); if (this.l === 'zh') carica('zh', 7).then(z => { ZH = z; }).catch(() => { }); this.avvia(); if (!this.N[this.s.n]) { this.s = this.nuova(); this.disegna(); } }
  get l() { return this.api.opt.testo || 'it'; }
  nuova() { const s = { n: this.N.$, i: -1, f: {}, sc: { l: 'nero' }, on: {}, st: [], pag: 'leggi' }; this.s = s; this.entra(this.N.$); this.corri(); return s; }
  // stato all'inizio di ogni scena vista: serve per tornarci
  get albero() { return this.api.load('albero') || {}; }
  entra(n) { const s = this.s; s.n = n; s.i = -1; const A = this.albero; A[n] = { f: { ...s.f }, sc: { ...s.sc }, on: JSON.parse(JSON.stringify(s.on)), o: A[n]?.o ?? Object.keys(A).length, p: A[n]?.p || [] }; this.api.save('albero', A); }
  corri() {
    const s = this.s; for (let g = 0; g < 400; g++) {
      const n = this.N[s.n], x = n.L[++s.i]; if (!x) { s.pag = 'fine'; return; } if (!vale(x.c, s.f)) continue;
      if (x.k === 'l') { s.sc = { l: x.l, ora: x.ora, tempo: x.tempo, fuoco: x.fuoco }; } else if (x.k === 'e') s.on[x.chi] = { p: x.p, es: x.es }; else if (x.k === 'u') { if (x.chi) delete s.on[x.chi]; else s.on = {}; } else if (x.k === 's') s.f[x.f] = x.piu ? (s.f[x.f] || 0) + 1 : x.v; else if (x.k === 'v') this.entra(x.a);
      else if (x.k === 't') { if (s.on[x.chi] && x.es) s.on[x.chi].es = x.es; return; } else if (x.k === '?') { s.sce = []; let j = s.i; while (n.L[j]?.k === '?') { if (vale(n.L[j].c, s.f)) s.sce.push(j); j++; } if (!s.sce.length) { s.i = j - 1; continue; } return; }
      else if (x.k === 'f') { s.fin = x.id; const F = this.api.load('finali') || []; if (!F.includes(x.id)) this.api.save('finali', [...F, x.id]); s.pag = 'fine'; const y = n.L[s.i + 1]; if (y?.k === 't') s.ft = s.i + 1; else s.ft = null; return; }
    }
  }
  foto() { const { st, ...r } = this.s; return JSON.stringify(r); }
  via(f) { const s = this.s; s.st.push(this.foto()); if (s.st.length > 60) s.st.shift(); this.tr = 0; this.par = null; zitto(); f(); }
  a_avanti() { const s = this.s; if (s.pag !== 'leggi' || this.N[s.n].L[s.i]?.k === '?') return; this.via(() => this.corri()); }
  a_scelgo(j) { const s = this.s, x = this.N[s.n].L[+j]; if (!x) return; this.via(() => { const A = this.albero, k = s.n; A[k] ??= { p: [] }; if (!A[k].p.includes(+j)) A[k].p.push(+j); this.api.save('albero', A); for (const f of (x.f || '').split(',').map(y => y.trim()).filter(Boolean)) s.f[f] = (s.f[f] || 0) + 1; this.suono('carta'); this.entra(x.a); this.corri(); }); }
  a_indietro() { const s = this.s, v = s.st.pop(); if (v) { this.s = { ...JSON.parse(v), st: s.st }; this.tr = 0; this.par = null; } }
  a_traduci() { this.tr = !this.tr; } a_parola(v) { const [k, i] = v.split('.').map(Number); this.par = this.par && this.par.v === v ? null : { v, ...this.pz[k][i] }; }
  a_ascolta() { const s = this.s, x = this.N[s.n].L[s.pag === 'fine' ? s.ft : s.i]; if (x?.x[this.l]) parla(liscia(x.x[this.l], this.l), { lingua: LOC[this.l], passo: this.l === 'it' ? 1 : .88 }); }
  a_albero() { this.s.prima = this.s.pag; this.s.pag = 'albero'; zitto(); } a_torna() { this.s.pag = this.s.prima || 'leggi'; } a_lingue() { this.s.prima = this.s.pag === 'lingue' ? this.s.prima : this.s.pag; this.s.pag = 'lingue'; }
  a_lingua(v) { const s = this.s, c = this.chiave; this.api.opt.testo = v; if (c !== this.chiave) this.api.save(c, null); this.api.comune?.('testo', 'testo', v); s.pag = s.prima || 'leggi'; this.tr = 0; this.par = null; if (v === 'zh' && !ZH) carica('zh', 7).then(z => { ZH = z; }).catch(() => { }); }
  a_capitolo(n) { const A = this.albero[n]; if (!A) return; const s = this.s; s.st = []; s.f = { ...A.f }; s.sc = { ...A.sc }; s.on = JSON.parse(JSON.stringify(A.on)); s.pag = 'leggi'; s.fin = null; s.n = n; s.i = -1; this.tr = 0; this.par = null; this.corri(); }
  a_dacapo() { this.s = this.nuova(); } a_chiudi() { const F = this.api.load('finali') || []; this.fine(Math.max(1, Math.ceil(F.length / this.fini.length * 3)), [['Finali visti', `${F.length} su ${this.fini.length}`]], 'Alla prossima'); }
  // ---- pagina
  nome(c) { const p = this.cast[c]; return p?.[{ ru: 'nr', zh: 'nz', en: 'ne', de: 'nd' }[this.l]] || p?.n || ''; }
  testo(x, k = 0, no) { const l = this.l, t = x.x[l]; if (l === 'it' || !t) return esc(x.x.it); const P = (this.pz ??= {})[k] = pezzi(t, l, this.V[l]); return `<span lang="${l}">${P.map((p, i) => p.s !== undefined ? esc(p.s) : `<span class="pa${this.par?.v === `${k}.${i}` ? ' on' : ''}" data-a="parola" data-no data-v="${k}.${i}" data-muto>${esc(p.w)}</span>`).join('')}</span>`; }
  scheda() { const p = this.par; if (!p) return ''; const py = this.l === 'zh' ? p.p || pinyinDi(p.w) : ''; return `<div class="gl"><b lang="${this.l}">${esc(this.l === 'ru' ? p.a : p.w)}</b>${py ? ` <i>${esc(py)}</i>` : ''}<span>${esc(p.g || '—')}</span></div>`; }
  scena() { const s = this.s, x = s.pag === 'leggi' && this.N[s.n].L[s.i], pa = x?.k === 't' && !x.pen ? x.chi : ''; return `<div class="sf" data-a="avanti" data-no data-muto>${luogo(s.sc.l, s.sc)}</div>${Object.entries(s.on).map(([k, o]) => `<div class="pg ${o.p}${pa && pa !== k ? ' giu_' : ''}${pa === k ? ' par' : ''}${this.cast[k].eta < 15 ? ' bim' : ''}" data-chi="${k}">${attore(this.cast[k], o.es, { nome: this.cast[k].n })}</div>`).join('')}`; }
  html() {
    const s = this.s, l = this.l, st = l !== 'it'; this.pz = {}; const testa = `<div class="rt"><button data-a="albero" data-no class="rb" aria-label="Scene e finali"><svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><circle cx="12" cy="4.5" r="2.5"/><circle cx="5" cy="19" r="2.5"/><circle cx="19" cy="19" r="2.5"/><path d="M12 7v4M12 11Q5 11 5 16M12 11Q19 11 19 16"/></svg></button><button data-a="lingue" data-no class="rb" style="width:auto;padding:0 13px;font-weight:700">${LL[l]}</button></div>`;
    if (s.pag === 'albero') return this.pagAlbero(); if (s.pag === 'lingue') return `<h2>Lingua</h2><p>Tocca una parola per vedere che cosa vuol dire in quella frase. Un tasto traduce la frase intera.</p>${Object.entries(LL).map(([k, n]) => bt(`${n}${{ ru: ' · livello B1', zh: ' · HSK 3.0, livello 4' }[k] || ''}`, 'lingua', k, { c: k === l ? 'p' : '' })).join('')}${bt('Torna alla storia', 'torna', '', { c: 'giu' })}`;
    const n = this.N[s.n], x = s.pag === 'fine' ? n.L[s.ft] : n.L[s.i];
    if (s.pag === 'fine') { const F = this.api.load('finali') || [], fx = Object.values(this.N).flatMap(q => q.L || []).find(q => q.k === 'f' && q.id === s.fin); return `${this.scena()}${testa}<div class="rp fin">${this.scheda()}<div class="rx"><span class="dim">Finale ${F.length ? `· ne hai visti ${F.length} su ${this.fini.length}` : ''}</span><h2>${fx ? this.testo(fx, 1) : 'Fine'}</h2>${x ? `<p>${this.testo(x, 0)}</p>` : ''}${st && this.tr ? `<p class="tr">${fx ? esc(fx.x.it) + '. ' : ''}${esc(x?.x.it || '')}</p>` : ''}</div>${st ? `<div class="rr">${bt(this.tr ? UI.nas : UI.tra, 'traduci', '', { c: 'min' })}</div>` : ''}<div class="rr">${bt('Un’altra strada', 'albero', '', { c: 'p' })}${bt('Chiudi', 'chiudi')}</div></div>`; }
    if (x?.k === '?') return `${this.scena()}${testa}<div class="rp sce">${this.scheda()}<div class="rx">${s.sce.map(j => { const y = n.L[j], gia = this.albero[s.n]?.p?.includes(j) ? '<span class="gia" aria-label="già provata"></span>' : ''; return st ? `<div class="sc"><div>${this.testo(y, j)}${this.tr ? `<div class="tr">${esc(y.x.it)}</div>` : ''}</div><button class="tb p" data-a="scelgo" data-v="${j}" aria-label="${UI.sce}">${gia}<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14M13 6l6 6-6 6"/></svg></button></div>` : `<button class="tb sci" data-a="scelgo" data-v="${j}">${gia}${esc(y.x.it)}</button>`; }).join('')}</div><div class="rr">${this.ind()}${st ? bt(this.tr ? UI.nas : UI.tra, 'traduci', '', { c: 'min' }) : ''}</div></div>`;
    const c = this.cast[x.chi]; return `${this.scena()}${testa}<div class="rp"${st ? '' : ' data-a="avanti" data-no data-muto'}>${this.scheda()}${c ? `<div class="rn" style="background:${c.col || '#ffc233'}">${esc(this.nome(x.chi))}</div>` : ''}<div class="rx"><p class="${x.chi ? '' : 'rac'}${x.pen ? ' pen' : ''}">${this.testo(x)}</p>${st && this.tr ? `<p class="tr">${esc(x.x.it)}</p>` : ''}</div><div class="rr">${this.ind()}${st ? bt(this.tr ? UI.nas : 'Traduci', 'traduci', '', { c: 'min' }) : ''}${cè() ? `<button class="tb min rq" data-a="ascolta" data-no data-muto aria-label="Ascolta"><svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 10v4h3l5 4V6L7 10zM15.5 9.5q2 2.5 0 5M18 7q4 5 0 10"/></svg></button>` : ''}${bt('Avanti', 'avanti', '', { c: 'p ava' })}</div></div>`;
  }
  ind() { return `<button class="tb min rq" data-a="indietro" data-no aria-label="Torna indietro di una riga"${this.s.st.length ? '' : ' disabled'}><svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><path d="M15 5l-7 7 7 7"/></svg></button>`; }
  pagAlbero() {
    const A = this.albero, F = this.api.load('finali') || [], tot = Object.values(this.N).flatMap(n => (n.L || []).filter(x => x.k === 'f')), cap = Object.values(this.N).filter(n => n.t && A[n.id]).sort((a, b) => A[a.id].o - A[b.id].o);
    return `<h2>Scene viste</h2><p>Tocca una scena per ripartire da lì, con quello che sapevi allora.</p><div class="ral">${cap.map(n => { const l = n.L.find(x => x.k === 'l') || A[n.id].sc, q = n.L.map((x, j) => x.k === '?' ? j : -1).filter(j => j >= 0), v = q.filter(j => A[n.id].p.includes(j)).length; return `<button data-a="capitolo" data-no data-v="${n.id}"><span class="rm">${luogo(l.l, l)}</span><span>${esc(n.t)}</span>${q.length > 1 ? `<small>${v === 1 ? '1 strada' : v + ' strade'} su ${q.length}</small>` : ''}</button>`; }).join('')}</div><h3>Finali: ${F.length} su ${tot.length}</h3><p>${tot.map(x => F.includes(x.id) ? esc(x.x.it) : '<span class="dim">ancora da trovare</span>').join(' · ')}</p>${bt('Torna alla storia', 'torna', '', { c: 'p giu' })}`;
  }
  // se cambia solo chi parla o l'espressione, sfondo e figure restano al loro posto
  disegna() { if (this.over || !this.N) return; const f = this.el.querySelector('.sf'), k = JSON.stringify(this.s.sc), P = {}; for (const e of this.el.querySelectorAll('.pg')) P[e.dataset.chi] = 1; const nuovo = k !== this.kk || !f; super.disegna(); const g = this.el.querySelector('.sf'); if (!g) { this.kk = ''; return; } if (!nuovo) g.replaceWith(f); else g.classList.add('nuo'); this.kk = k; for (const e of this.el.querySelectorAll('.pg')) if (!P[e.dataset.chi]) e.classList.add('nuo'); }
  ferme() { } stop() { zitto(); super.stop(); }
  mossa() { const s = this.s, x = this.N[s.n].L[s.i]; if (s.pag !== 'leggi') return s.pag === 'fine' ? ['chiudi'] : ['torna']; return x?.k === '?' ? ['scelgo', String(s.sce[Math.floor(Math.random() * s.sce.length)])] : ['avanti']; }
}
