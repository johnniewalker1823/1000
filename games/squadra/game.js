// Serra e Molina: serie poliziesca in sei puntate. Il racconto è una storia di js/romanzo.js; dove una scena ha una scheda in meccanica.js, al posto delle scelte c'è la prova vera:
// il sopralluogo sul disegno, l'interrogatorio con il taccuino, la lavagna. Tutto porta comunque a una scelta della storia, così le prove automatiche vedono ogni strada.
import { Romanzo, liscia, LL } from '../../js/romanzo.js'; import { bt, esc } from '../../js/tavolo.js'; import { luogo } from '../../js/luoghi.js'; import './luoghi.js';
import storia, { voci, LINGUE } from './storia.js'; import INDIZI from './testi/indizi.js'; import { FRASI, TASTI, NOTE } from './testi/scritte.js'; import { MEC, MAX, PUNTATE, smentita } from './meccanica.js'; import { cast, figura, busto, icona, scudo, TACCUINO, ELENCO, CSS } from './figure.js';
export { cast };
const VISTO = '<svg class="ud" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="4" stroke-linecap="round" stroke-linejoin="round" aria-label="già chiesto"><path d="M5 13l5 5 9-11"/></svg>', FILI = ['Il contratto di Lanza con Levante Credito', 'L’offerta di Levante Sviluppo per il cantiere', 'Il quaderno di Rinaldi', 'La perizia di Nava sul molo', 'L’assegno firmato da Valenti'];
const QUALE = ['en', 'de', 'ru', 'zh'], CARTA = ['Molo Vecchio', 'Faro', 'Cava', 'Mercato', 'Villa Valenti', 'Belvedere', 'Miramare', 'Porticciolo', 'Disegno C', 'MULTA', 'L.', 'N. 1'], suCarta = new RegExp(`>(${CARTA.join('|').replace(/\./g, '\\.')})</text>`, 'g'), metti = (t, v) => t.replace(/\{(\w)\}/g, (a, k) => v[k] ?? a);
export default class extends Romanzo {
  constructor(api) { super(api, { storia, voci, cast }); }
  get l() { const l = this.api.opt.testo; return LINGUE[l] ? l : 'it'; }
  // ---- le cinque lingue. t: tasti e titoli, non si toccano · f: frasi con le parole toccabili · nota: un indizio. Con «Traduci» acceso i tasti tornano italiani e sotto le frasi c'è l'italiano
  get st() { return this.l !== 'it'; }
  t(k, v = {}) { const i = QUALE.indexOf(this.l); return metti(i < 0 || this.tr ? k : TASTI[k]?.[i] ?? liscia(FRASI[k][i], this.l), v); }
  sotto(it) { return this.st && this.tr ? `<span class="tr">${esc(it)}</span>` : ''; }
  f(k, n, v = {}, nudo) { const x = { it: metti(k, v) }; FRASI[k].forEach((y, i) => { x[QUALE[i]] = metti(y, v.f ? { ...v, f: FRASI[v.k][i] } : v); }); return this.testo({ x }, n) + (nudo ? '' : this.sotto(x.it)); }
  scelta(L, j) { return this.testo(L[j], j) + this.sotto(L[j].x.it); }
  nome_(k) { return this.st && !this.tr ? liscia(NOTE[this.l][k][0], this.l) : INDIZI[k].n; }
  nota(k, q) { const x = { it: q ? INDIZI[k].t : INDIZI[k].n }; for (const l of QUALE) x[l] = NOTE[l][k][q]; return this.testo({ x }, 902 + q) + this.sotto(x.it); }
  trad(c = 'min') { return this.st ? bt(this.tr ? 'Nascondi' : 'Traduci', 'traduci', '', { c }) : ''; }
  titolo(t) { return `<h2${this.st ? ' class="sqh2"' : ''}><span>${t}</span>${this.trad()}</h2>`; }
  scheda() { return super.scheda().replace('<div class="gl"', '<div class="gl" data-a="via_scheda" data-no data-muto'); }
  a_via_scheda() { this.par = null; }
  a_parola(v) { super.a_parola(v); const s = this.s, j = +v.split('.')[0], m = this.mec; if (s.pag === 'leggi' && (m?.t === 'voce' || m?.t === 'lavagna') && s.sce.includes(j)) { s.sel = j; s.esci = 0; } }
  get esiti() { return this.api.load('esiti') || {}; }
  nuova() { const s = { n: this.N.$, i: -1, f: {}, sc: { l: 'specchi', ora: 'notte' }, on: {}, st: [], pag: 'serie' }; this.s = s; this.corri(); s.nu = []; return s; }
  entra(n) { this.s.n = n; this.s.i = -1; }
  corri() { const s = this.s, prima = new Set(Object.keys(s.f)); s.sel = null; s.ind = null; s.esci = 0; super.corri(); s.nu = Object.keys(s.f).filter(k => k.startsWith('i_') && !prima.has(k) && !k.startsWith('i_p6f')).map(k => k.slice(2)); for (const c in s.on) s.f['q_' + c] = 1; if (s.st.length > 20) s.st.splice(0, s.st.length - 20); this.segna(); }
  // l'esito di una puntata resta il migliore avuto: chi rigioca può solo migliorarlo
  segna() { const s = this.s, m = MEC[s.n], E = this.esiti; if (m?.t === 'fine' && s.corso) { const v = s.f[m.k] ? 1 : 0; if (!(E[s.corso] >= v)) this.api.save('esiti', { ...E, [s.corso]: v }); } if (s.pag === 'fine' && s.corso) { const v = s.fin === 'chiuso' ? 1 : s.fin === 'meta' ? .5 : 0; if (!(E.p6 >= v)) this.api.save('esiti', { ...E, p6: v }); } }
  get riga() { const s = this.s; return s?.pag === 'fine' ? null : this.N[s.n]?.L[s.i]; }
  get mec() { return this.riga?.k === '?' ? MEC[this.s.n] : null; }
  aperta(i) { return !i || this.esiti[PUNTATE[i - 1].id] !== undefined; }
  // ---- azioni
  a_puntata(id) { const i = PUNTATE.findIndex(p => p.id === id), s = this.s; if (i < 0 || !this.aperta(i)) return; const E = this.esiti, f = {}; for (let k = 0; k < 5; k++) if (E['p' + (k + 1)]) f['k' + (k + 1)] = 1; Object.assign(s, { f, on: {}, st: [], fin: null, ft: null, pag: 'leggi', corso: id }); this.suono('carta'); this.entra(id); this.corri(); }
  a_riprendi() { this.s.pag = this.s.fin ? 'fine' : 'leggi'; } a_serie() { this.s.pag = 'serie'; this.s.modo = 0; } a_regole() { const s = this.s; s.prima = s.pag; s.pag = 'regole'; } a_torna() { const s = this.s; s.pag = s.pag === 'regole' || s.pag === 'lingue' ? s.prima || 'leggi' : 'leggi'; s.modo = 0; }
  a_taccuino() { const s = this.s; s.modo = 0; s.ind = null; s.pag = 'taccuino'; }
  a_scelgo(j) { const s = this.s, x = this.N[s.n].L[+j]; if (s.pag !== 'leggi' || x?.k !== '?' || !s.sce?.includes(+j)) return; this.via(() => { s.f['z_' + x.a] = 1; for (const f of (x.f || '').split(',').map(y => y.trim()).filter(Boolean)) s.f[f] = (s.f[f] || 0) + 1; this.entra(x.a); this.corri(); }); }
  // una decisione non si riprende indietro: resta quello che è costata
  deciso(j) { const e = this.s.f.e || 0; this.a_scelgo(j); this.s.st = []; this.suono((this.s.f.e || 0) > e ? 'no' : 'si'); }
  meta(a) { return this.s.sce.find(j => this.N[this.s.n].L[j].a === a); }
  a_guarda(j) { const m = this.mec; if (!m) return; if (m.t === 'dito') this.s.sel = +j; else { this.suono('carta'); this.a_scelgo(j); } }
  a_basta() { const m = this.mec; if (m?.t === 'luogo' && this.visti(m) === Object.keys(m.P).length) this.a_scelgo(this.s.sce.find(j => !m.P[this.N[this.s.n].L[j].a])); }
  a_indico() { if (this.mec?.t === 'dito' && this.s.sel != null) this.deciso(this.s.sel); }
  a_frase(j) { if (this.mec?.t === 'voce') this.s.sel = +j; this.s.esci = 0; }
  a_chiedi() { if (this.mec?.t === 'voce' && this.s.sel != null) this.a_scelgo(this.s.sel); }
  a_smentisci() { const s = this.s; if (this.mec?.t === 'voce' && s.sel != null) { s.pag = 'taccuino'; s.modo = 1; s.ind = null; } }
  a_indizio(k) { const s = this.s; s.ind = s.ind === k && !s.modo ? null : k; }
  a_mostra() { const s = this.s, m = this.mec; if (m?.t !== 'voce' || !s.modo || !s.ind || s.sel == null) return; const L = this.frasi(m), i = L.indexOf(s.sel); s.pag = 'leggi'; s.modo = 0; const j = this.meta(smentita(s.n, i, s.ind)) ?? this.meta(m.no); this.deciso(j); }
  a_finisci() { const s = this.s, m = this.mec; if (!m?.esci) return; if (!s.esci) { s.esci = 1; return; } this.a_scelgo(this.meta(m.esci)); this.s.st = []; }
  a_scheda(j) { if (this.mec?.t === 'lavagna') this.s.sel = +j; }
  a_confermo() { if (this.mec?.t === 'lavagna' && this.s.sel != null) this.deciso(this.s.sel); }
  a_chiudi() { const E = this.esiti, n = PUNTATE.filter(p => E[p.id] >= .5).length, F = this.api.load('finali') || []; this.fine(this.s.fin === 'chiuso' ? 3 : this.s.fin === 'meta' ? 2 : 1, [['Casi chiusi bene', `${n} su ${PUNTATE.length}`], ['Finali visti', `${F.length} su ${this.fini.length}`]], 'Alla prossima indagine'); }
  frasi(m) { const fuori = new Set([m.ok, ...(m.oks || []), m.no, m.esci]); return this.s.sce.filter(j => !fuori.has(this.N[this.s.n].L[j].a)); }
  visti(m) { return Object.keys(m.P).filter(a => this.s.f['z_' + a]).length; }
  // ---- pagine
  testa(regole) { const s = this.s, r = MAX - Math.min(MAX, s.f.e || 0), giu = this.er !== undefined && r < this.er; this.er = r; const n = this.indizi().length; return `<div class="rt"><button data-a="serie" data-no class="rb" aria-label="Elenco delle puntate">${ELENCO}</button><button data-a="taccuino" data-no class="rb sqn" aria-label="Taccuino, ${n} indizi">${TACCUINO}${n ? `<i>${n}</i>` : ''}</button><div class="sqs${giu ? ' giu' : ''}" style="--n:${r + 1}" role="img" aria-label="Fiducia del capo: ${r} su ${MAX}">${Array.from({ length: MAX }, (_, i) => scudo(i < r)).join('')}</div>${regole ? '<button data-a="regole" data-no class="rb" aria-label="Come si gioca" style="font-weight:800;font-size:19px">?</button>' : `<button data-a="lingue" data-no class="rb" aria-label="Lingua: ${LL[this.l]}" style="font-weight:800">${this.l === 'zh' ? '中' : this.l.toUpperCase()}</button>`}</div>`; }
  indizi() { const s = this.s, p = s.corso; return Object.keys(s.f).filter(k => k.startsWith('i_') && INDIZI[k.slice(2)] && (!p || k.startsWith('i_' + p))).map(k => k.slice(2)); }
  scena() { const s = this.s, h = super.scena(), i = h.indexOf('<div class="pg'); return (i < 0 ? h : h.slice(0, i)) + Object.entries(s.on).map(([k, o]) => { const x = s.pag === 'leggi' && this.N[s.n].L[s.i], pa = x?.k === 't' && !x.pen ? x.chi : ''; return `<div class="pg ${o.p}${pa && pa !== k ? ' giu_' : ''}${pa === k ? ' par' : ''}" data-chi="${k}">${figura(k, o.es)}</div>`; }).join(''); }
  sfondo() { const s = this.s; return `<div class="sf">${luogo(s.sc.l, s.sc)}</div>`; }
  html() { const s = this.s, q = [s.pag, s.n, s.i, s.modo, s.ind].join(); if (q !== this.qui) { if (this.qui) this.par = null; this.qui = q; } const h = this.pagina_(); return this.st && !this.tr ? h.replace(suCarta, (a, k) => `>${this.t(k)}</text>`) : h; }
  pagina_() {
    const s = this.s; this.pz = {}; if (s.pag === 'lingue') return super.html(); if (s.pag === 'serie') return this.pagSerie(); if (s.pag === 'taccuino') return this.pagTaccuino(); if (s.pag === 'regole') return this.pagRegole(); if (s.pag === 'fine') return this.pagFine();
    const m = this.mec; if (m) return { luogo: () => this.pagLuogo(m), dito: () => this.pagLuogo(m), voce: () => this.pagVoce(m), lavagna: () => this.pagLavagna(m), fine: () => this.pagEsito(m) }[m.t]();
    let h = super.html().replace(/<div class="rt">[^]*?<\/div>/, CSS + this.testa()); const nu = s.nu?.length && this.riga?.k === 't' && !this.par ? s.nu : null; if (nu) h = h.replace('<div class="rp"', a => a).replace(/(<div class="rp"[^>]*>)/, `$1<div class="sqi"><span class="fi">${icona(INDIZI[nu[0]].i)}</span><span><small>${this.t('Nel taccuino')}</small><b lang="${this.l}">${esc(this.nome_(nu[0]))}${nu.length > 1 ? this.t(' e altri {n}', { n: nu.length - 1 }) : ''}</b></span></div>`); return h;
  }
  // il posto: si toccano gli oggetti disegnati. «dito» = se ne indica uno solo, che è una risposta
  pagLuogo(m) {
    const s = this.s, L = this.N[s.n].L, dito = m.t === 'dito', J = s.sce.filter(j => m.P[L[j].a]), tot = J.length, v = dito ? 0 : this.visti(m), pin = J.map(j => { const [x, y] = m.P[L[j].a], vi = !dito && s.f['z_' + L[j].a], on = s.sel === j; return `<g data-a="guarda" data-v="${j}"${vi ? ' class="vi" data-no' : ''} role="button" aria-label="${esc(L[j].x.it)}"><circle class="fo" cx="${x}" cy="${y}" r="47"/><circle class="om" cx="${x}" cy="${y}" r="42"/><circle class="al" cx="${x}" cy="${y}" r="42"${on ? ' style="stroke:#d9483a;stroke-width:10;animation:none"' : ''}/>${vi || on ? `<g class="sp"><circle cx="${x + 32}" cy="${y - 32}" r="17"${on ? ' style="fill:#d9483a"' : ''}/><path d="M${x + 24} ${y - 32}l6 7 11-13"/></g>` : ''}</g>`; }).join('');
    const giu = dito ? `<h3>${this.f(m.q, 900)}</h3><p>${s.sel != null ? `${this.t('Indichi:')} <b>${this.scelta(L, s.sel)}</b>` : this.f('Tocca il punto giusto, poi conferma.', 901)}</p><div class="rr">${this.trad() || bt('Taccuino', 'taccuino', '', { c: 'min' })}${bt(this.t('Indico questo'), 'indico', '', { c: 'p', off: s.sel == null })}</div>`
      : `<h3>${this.t('Il posto')}</h3><p>${v < tot ? this.f('Tocca quello che vuoi guardare. Visti {v} su {t}.', 901, { v, t: tot }) : this.f('Visti tutti e {t}. Si può andare avanti.', 901, { t: tot })}</p><div class="rr">${this.trad()}${bt(this.t('Abbiamo visto tutto'), 'basta', '', { c: 'p', off: v < tot })}</div>`;
    return `${this.sfondo()}<div class="sqp"><svg viewBox="0 0 1000 1000" preserveAspectRatio="xMidYMid slice">${pin}</svg></div>${CSS}${this.testa(1)}<div class="rp sqm">${this.scheda()}${giu}</div>`;
  }
  pagVoce(m) {
    const s = this.s, L = this.N[s.n].L, F = this.frasi(m), ne = s.sel == null, x = !ne && L[s.sel]; return `${this.scena()}${CSS}${this.testa(1)}<div class="rp sqv">${this.scheda()}<div class="rn" style="background:${cast[m.chi].col}">${esc(this.nome(m.chi))}</div><div class="rx">${F.map((j, i) => `<button class="tb sqf${s.sel === j ? ' on' : ''}${m.oks && s.f['d' + (i + 1)] ? ' no' : ''}" data-a="frase" data-v="${j}">${s.f['z_' + L[j].a] ? VISTO : ''}${this.scelta(L, j)}</button>`).join('')}</div>
    <div class="rr">${this.st ? `<button class="tb min sqtr" data-a="traduci" aria-label="${this.tr ? 'Nascondi l’italiano' : 'Traduci'}">${this.tr ? this.l.toUpperCase() : 'IT'}</button>` : ''}${m.esci ? bt(this.t(s.esci ? 'Sì, basta' : 'Basta così'), 'finisci', '', { c: 'min' }) : ''}${bt(this.t('Chiedi di più'), 'chiedi', '', { c: 'min', off: ne })}${bt(this.t('Smentisci'), 'smentisci', '', { c: 'p', off: ne || (m.oks && s.f['d' + (F.indexOf(s.sel) + 1)]) })}</div></div>`;
  }
  pagLavagna(m) {
    const s = this.s, L = this.N[s.n].L; return `${this.sfondo()}${CSS}${this.testa(1)}<div class="rp sql">${this.scheda()}<div class="sqt">${this.f(m.q, 900)}</div><div class="sqw">${s.sce.map((j, i) => `<button class="sqz${s.sel === j ? ' on' : ''}" data-a="scheda" data-v="${j}"><span class="fi">${icona(m.F[i])}</span><span><span>${this.scelta(L, j)}</span></span></button>`).join('')}</div><div class="rr">${this.trad() || bt('Taccuino', 'taccuino', '', { c: 'min' })}${bt(this.t(/_chi$/.test(s.n) ? 'Faccio questo nome' : 'È andata così'), 'confermo', '', { c: 'p ava', off: s.sel == null })}</div></div>`;
  }
  pagEsito(m) {
    const s = this.s, si = s.f[m.k], i = PUNTATE.findIndex(p => p.id === s.corso), q = PUNTATE[i + 1], n = +m.k[1] - 1, fili = [1, 2, 3, 4, 5].filter(k => this.esiti['p' + k]).length;
    return `${this.scena()}${CSS}${this.testa()}<div class="rp fin">${this.scheda()}<div class="rx"><div class="sqx"><span class="tim ${si ? 'si' : 'no'}">${this.t(si ? 'Caso chiuso' : 'Persona sbagliata')}</span><p>${si ? this.f('Una prova in più contro chi sta dietro a tutto: {f}.', 920, { f: FILI[n].replace(/^(Il|L’|La)/, a => a.toLowerCase()), k: FILI[n] }) : this.f('Il colpevole è libero, e manca una prova per l’ultima puntata. Si può riprovare quando si vuole.', 920)}</p><p class="dim">${this.f('Prove raccolte: {n} su 5', 921, { n: fili })}</p></div></div>${this.st ? `<div class="rr">${this.trad()}</div>` : ''}<div class="rr">${si ? bt(this.t('Elenco'), 'serie', '', { c: 'min' }) : bt(this.t('Riprova'), 'puntata', s.corso, { c: 'min' })}${q ? bt(this.t(q.id === 'p6' ? 'L’ultima puntata' : 'Prossima puntata'), 'puntata', q.id, { c: 'p ava' }) : ''}</div></div>`;
  }
  pagSerie() {
    const s = this.s, E = this.esiti, fermo = s.corso && !s.fin && MEC[s.n]?.t !== 'fine', fili = [1, 2, 3, 4, 5].filter(k => E['p' + k]).length, cor = PUNTATE.find(p => p.id === s.corso);
    return `${this.titolo(this.t('Serra e Molina'))}${CSS}${fermo ? bt(this.t('Riprendi: {t}', { t: this.t(cor.t) }), 'riprendi', '', { c: 'p' }) : ''}<div class="sqe">${PUNTATE.map((p, i) => { const ap = this.aperta(i), e = E[p.id]; return `<button class="sqk" data-a="puntata"${fermo && p.id === s.corso ? ' data-no' : ''} data-v="${p.id}"${ap ? '' : ' disabled'}><span class="qu">${luogo(p.l, { ora: p.ora })}</span><span><b>${i + 1}. ${esc(this.t(p.t))}</b><small>${ap ? esc(this.t(p.s)) : this.t('Si apre dopo la puntata {n}', { n: i })}</small>${e === undefined ? '' : e >= 1 ? '<em class="si">' + this.t('Caso chiuso') + '</em>' : e ? `<em class="si">${this.t('Preso quello grosso')}</em>` : `<em class="no">${this.t(p.id === 'p6' ? 'L’ha fatta franca' : 'Persona sbagliata: da riprovare')}</em>`}</span></button>`; }).join('')}</div><p>${this.f('Prove contro chi sta dietro a tutto: {n} su 5. Una per ogni caso chiuso bene. Nell’ultima puntata ne servono almeno tre.', 930, { n: fili })}</p><div class="rr">${bt(this.t('Come si indaga'), 'regole', '', { c: 'min' })}${bt(`Lingua: ${LL[this.l]}`, 'lingue', '', { c: 'min' })}</div>${this.giu()}`;
  }
  pagTaccuino() {
    const s = this.s, I = this.indizi(), sm = s.modo && this.mec, x = sm && this.N[s.n].L[s.sel], d = s.ind && INDIZI[s.ind], P = PUNTATE.find(p => p.id === s.corso), G = P ? P.chi.filter(k => s.f['q_' + k]) : [];
    return `${this.titolo(this.t(sm ? 'Quale prova?' : 'Taccuino'))}${CSS}${sm ? `<div class="sqq">${this.testo(x, 1)}${this.sotto(x.x.it)}</div>` : ''}${I.length ? `<div class="sqg">${I.map(k => `<button class="sqc${s.ind === k ? ' on' : ''}" data-a="indizio" data-v="${k}"><span class="fi">${icona(INDIZI[k].i)}</span><span lang="${this.tr ? 'it' : this.l}">${esc(this.nome_(k))}</span></button>`).join('')}</div>` : `<p>${this.f('Ancora niente. Quello che conta finisce qui.', 901)}</p>`}${!sm && G.length ? `<h3>${this.t('Le persone')}</h3><div class="sqh">${G.map(k => `<span><span class="sqb">${busto(k)}</span>${esc(this.nome(k))}</span>`).join('')}</div>` : ''}
    <div class="sqd">${this.scheda()}${d ? `<div class="su"><span class="fi">${icona(d.i)}</span><div><b>${this.nota(s.ind, 0)}</b><p>${this.nota(s.ind, 1)}</p></div></div>` : `<p>${this.f(sm ? 'Tocca una prova per rileggerla, poi mostrala.' : 'Tocca un indizio per rileggerlo.', 904)}</p>`}<div class="rr">${bt(this.t(sm ? 'Indietro' : 'Torna alla storia'), 'torna', '', { c: sm ? 'min' : 'p' })}${sm ? bt(this.t('Mostro questa'), 'mostra', '', { c: 'p', off: !d }) : ''}</div></div>`;
  }
  giu() { const h = this.scheda(); return h ? `<div class="sqgl">${h}</div>` : ''; }
  pagRegole() {
    let n = 910; const R = (i, b, t) => `<div class="sqr"><span class="fi">${i}</span><span><b>${this.f(b, n++, {}, 1)}</b> ${this.f(t, n++)}</span></div>`;
    return `${this.titolo(this.t('Come si indaga'))}${CSS}${R(icona('mappa'), 'Il posto.', 'Tocca i punti cerchiati e guarda tutto. Quello che conta finisce nel taccuino.')}${R(icona('fumetto'), 'L’interrogatorio.', 'Tocca una frase. «Chiedi di più» non costa niente. Se la frase è falsa, «Smentisci» e scegli la prova che lo dimostra.')}<div class="sqq">${this.f('«Ero al cinema fino a mezzanotte.»', n++)}<br><span style="font-weight:400">${this.f('Nel taccuino c’è un biglietto del tram delle 22:30, con il suo nome. Quella è la prova giusta.', n++)}</span></div>${R(icona('catena'), 'La lavagna.', 'Si ricostruisce il caso una domanda alla volta, e alla fine si fa un nome. Il taccuino si può sempre rileggere.')}${R(`<span class="sqs">${scudo(1)}${scudo(0)}</span>`, 'La fiducia del capo.', 'Ogni errore toglie uno scudo, un nome sbagliato ne toglie due. Al secondo nome sbagliato, o senza più scudi, il caso lo chiude il capo. A modo suo.')}${bt(this.t('Ho capito'), 'torna', '', { c: 'p giu' })}${this.giu()}`;
  }
  pagFine() {
    const s = this.s, n = this.N[s.n], x = n.L[s.ft], fx = n.L.find(q => q.k === 'f'), F = this.api.load('finali') || []; return `${this.scena()}${CSS}${this.testa()}<div class="rp fin">${this.scheda()}<div class="rx"><span class="dim">${this.t('Finale · ne hai visti {n} su {m}', { n: F.length, m: this.fini.length })}</span><h2>${this.testo(fx, 1)}</h2>${x ? `<p>${this.testo(x, 0)}</p>` : ''}${this.st && this.tr ? `<p class="tr">${esc(fx.x.it)}. ${esc(x?.x.it || '')}</p>` : ''}</div>${this.st ? `<div class="rr">${this.trad()}</div>` : ''}<div class="rr">${bt(this.t('Elenco puntate'), 'serie', '', { c: 'min' })}${bt(this.t('Chiudi'), 'chiudi', '', { c: 'p' })}</div></div>`;
  }
  disegna() { const s = this.s, k = s && [s.pag, s.n, s.modo].join(), su = k === this.pk && this.mec && this.el?.querySelector('.rp .rx,.rp .sqw')?.scrollTop; super.disegna(); if (su) { const r = this.el.querySelector('.rp .rx,.rp .sqw'); if (r) r.scrollTop = su; } // l'elenco resta dove si era arrivati
     if (this.el && (k !== this.pk || this.el.querySelector('.rp'))) this.el.scrollTop = 0; this.pk = k; }
  // giocatore automatico delle prove: tocca a caso, come farebbe un dito
  mossa() {
    const s = this.s, m = this.mec, caso = a => a[Math.floor(Math.random() * a.length)]; if (s.pag === 'fine') return ['chiudi']; if (s.pag === 'regole' || s.pag === 'lingue') return ['torna']; if (s.pag === 'serie') { if (s.corso && !s.fin && MEC[s.n]?.t !== 'fine') return ['riprendi']; return ['puntata', PUNTATE[Math.max(0, PUNTATE.findLastIndex((_, i) => this.aperta(i)))].id]; }
    if (s.pag === 'taccuino') return !s.modo ? ['torna'] : s.ind ? ['mostra'] : this.indizi().length ? ['indizio', caso(this.indizi())] : ['torna']; if (!m) return ['avanti']; const L = this.N[s.n].L;
    if (m.t === 'luogo') { const r = s.sce.filter(j => m.P[L[j].a] && !s.f['z_' + L[j].a]); return r.length ? ['guarda', String(caso(r))] : ['basta']; } if (m.t === 'dito') return s.sel != null ? ['indico'] : ['guarda', String(caso(s.sce.filter(j => m.P[L[j].a])))];
    if (m.t === 'voce') { if (s.sel == null) return ['frase', String(caso(this.frasi(m)))]; if (!s.f['z_' + L[s.sel].a]) return ['chiedi']; if (m.oks && s.f['d' + (this.frasi(m).indexOf(s.sel) + 1)]) return ['frase', String(caso(this.frasi(m)))]; return ['smentisci']; }
    if (m.t === 'lavagna') return s.sel != null ? ['confermo'] : ['scheda', String(caso(s.sce))]; const q = PUNTATE[PUNTATE.findIndex(p => p.id === s.corso) + 1]; return q ? ['puntata', q.id] : ['serie'];
  }
}
