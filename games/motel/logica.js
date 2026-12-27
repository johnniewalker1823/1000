// Offre la casa: la notte, le persone, gli scambi. Nessun disegno: si prova con node. Le parole sono in testi.js, la regola è spiegata in ELENCO.md.
import { T, FATTI } from './testi.js';

export const INIZIO = 70, FINE = 420; // minuti dalle 22: 23:10 e 5:00
export const ora = t => { const m = (22 * 60 + Math.round(t)) % 1440; return Math.floor(m / 60) + ':' + String(m % 60).padStart(2, '0'); };
// gli scambi: cosa offerta → di chi è, che cosa la prova, che cosa la casa trattiene
export const COSE = {
  scialle: { n: 'Scialle di lana', p: 'irma', prova: 'irma_punto', mia: 'guanti' }, radiolina: { n: 'Radiolina', p: 'dario', prova: 'dario_gruccia', mia: 'cassetta' },
  penna: { n: 'Penna stilografica', p: 'ugo', prova: 'ugo_verde', mia: 'matita' }, sveglia: { n: 'Sveglia da viaggio', p: 'nadia', prova: 'nadia_tre', mia: 'orologio' }, torcia: { n: 'Torcia', p: 'mei', prova: 'mei_nastro', mia: 'accendino' }, ombrello: { n: 'Ombrello giallo', p: 'agnese', prova: 'agnese_14', mia: 'impermeabile' },
};
export const ORDINE = Object.keys(COSE);
const ART = { scialle: 'lo scialle di lana', radiolina: 'la radiolina', penna: 'la penna stilografica', sveglia: 'la sveglia da viaggio', torcia: 'la torcia', ombrello: 'l’ombrello giallo', guanti: 'i guanti di lana', accendino: 'l’accendino', cassetta: 'la cassetta di musica', matita: 'la matita', orologio: 'l’orologio da polso', impermeabile: 'l’impermeabile' };
export const MIE = { guanti: 'Guanti di lana', accendino: 'Accendino', cassetta: 'Cassetta di musica', matita: 'Matita', orologio: 'Orologio da polso', impermeabile: 'Impermeabile' };
export const PERSONE = {
  amedeo: { n: 'Amedeo', col: '#ffd7a0' }, irma: { n: 'Irma', stanza: 's1', num: 1, col: '#f0b7a4' }, mei: { n: 'Mei', stanza: 's2', num: 2, col: '#a9d38c' }, nadia: { n: 'Nadia', stanza: 's3', num: 3, col: '#8fe0dc' },
  dario: { n: 'Dario', stanza: 's4', num: 4, col: '#ff9ccb' }, ugo: { n: 'Ugo', stanza: 's6', num: 6, col: '#c9c0f0' }, agnese: { n: 'Agnese', stanza: 's7', num: 7, col: '#ffe071' }, madre: { n: 'La donna', col: '#e6d6c8' },
};
export const OSPITI = ['irma', 'mei', 'nadia', 'dario', 'ugo', 'agnese'];
const ORARI = {
  amedeo: [[150, 'reception'], [165, 'corr1'], [180, 'corr2'], [270, 'reception'], [300, 'parcheggio'], [999, 'reception']], irma: [[150, 'sala'], [240, 's1'], [300, 'lavanderia'], [999, 's1']], mei: [[120, 'parcheggio'], [210, 'distributore'], [330, 's2'], [999, 'parcheggio']],
  nadia: [[180, 's3'], [240, 'cabina'], [285, 'distributore'], [999, 'sala']], dario: [[150, 'lavanderia'], [240, 'piscina'], [360, 's4'], [999, 'distributore']], ugo: [[165, 'sala'], [255, 'reception'], [999, 's6']], agnese: [[150, 'strada'], [210, 'parcheggio'], [300, 'sala'], [390, 's7'], [999, 'strada']],
};
export const LUOGHI = {
  strada: 'La frana', parcheggio: 'Il parcheggio', auto: 'In macchina', cabina: 'La cabina', reception: 'La reception', ufficio: 'L’ufficio', sala: 'La sala colazioni', corr1: 'Corridoio 1-5', corr2: 'Corridoio 6-9', stanza9: 'La stanza nove', bagno: 'Il bagno', lavanderia: 'La lavanderia', distributore: 'Il distributore', piscina: 'La piscina', ripostiglio: 'La cinque', soffitta: 'La soffitta',
  s1: 'Stanza 1', s2: 'Stanza 2', s3: 'Stanza 3', s4: 'Stanza 4', s6: 'Stanza 6', s7: 'Stanza 7', s8: 'Direzione', s10: 'Stanza 10',
};
const VIE = {
  strada: ['parcheggio'], parcheggio: ['reception', 'auto', 'cabina', 'piscina', 'strada'], auto: ['parcheggio'], cabina: ['parcheggio'], reception: ['corr1', 'sala', 'parcheggio', 'ufficio'], ufficio: ['reception'], sala: ['reception'], corr1: ['reception', 'corr2', 's1', 's2', 's3', 's4', 'ripostiglio', 'lavanderia'], corr2: ['corr1', 'stanza9', 's6', 's7', 's8', 's10', 'distributore'],
  stanza9: ['corr2', 'bagno'], bagno: ['stanza9'], lavanderia: ['corr1'], distributore: ['corr2', 'piscina'], piscina: ['distributore', 'parcheggio'], ripostiglio: ['corr1', 'soffitta'], soffitta: ['ripostiglio'], s1: ['corr1'], s2: ['corr1'], s3: ['corr1'], s4: ['corr1'], s6: ['corr2'], s7: ['corr2'], s8: ['corr2'], s10: ['corr2'],
};
const FUORI = ['strada', 'parcheggio', 'auto', 'cabina', 'piscina'];
// le cose di nessuno, notte per notte: la casa le ricopia male
const INNOCUE = {
  nave: [2, 3, 3, 3, 1, 1, 1, 2, 2, 4, 4, 3], fiori: [5, 4, 4, 5, 5, 6, 3, 3, 5, 5, 4, 6], pesci: [3, 3, 2, 2, 4, 4, 1, 1, 3, 3, 5, 2], moq: [0, 0, 1, 1, 1, 2, 2, 0, 0, 1, 1, 2], km: [7, 7, 9, 9, 6, 6, 6, 8, 8, 7, 7, 9], sdraio: [2, 2, 2, 3, 3, 1, 1, 1, 2, 2, 4, 3], cal: [0, 0, 0, 1, 1, 1, 2, 2, 0, 0, 1, 2],
  tende: [0, 0, 0, 1, 1, 2, 2, 0, 0, 1, 1, 2], sei: [0, 0, 0, 0, 1, 1, 1, 0, 0, 1, 0, 1], lav: [3, 3, 3, 3, 3, 4, 4, 4, 2, 2, 3, 3], dist: [0, 0, 0, 0, 0, 1, 1, 2, 2, 0, 0, 1], sapone: [2, 2, 2, 2, 2, 1, 1, 3, 3, 2, 2, 1], tramp: [0, 0, 0, 0, 0, 0, 1, 1, 0, 0, 1, 1], elenco: [91, 76, 76, 79, 79, 83, 83, 86, 86, 88, 88, 74], lamp: [0, 1, 1, 0, 0, 2, 2, 1, 1, 0, 2, 0],
};
// che cosa si può toccare: [nome, attributi disegnati che possono cambiare]
export const OGGETTI = {
  strada: { frana: ['La frana'], paletti: ['I paletti', ['ombrello']], cartello: ['Il cartello', ['km']] },
  parcheggio: { insegna: ['L’insegna', ['lettere']], camion: ['Il camion', ['torcia']], macchina: ['La tua macchina'] },
  auto: { parabrezza: ['Il parabrezza'], chiavi: ['Le chiavi'], cruscotto: ['Il cruscotto'] },
  cabina: { telefono: ['Il telefono'], elenco: ['L’elenco', ['elenco']] },
  reception: { orologio: ['L’orologio a muro'], bacheca: ['La bacheca delle chiavi', ['orologio']], banco: ['Il banco', ['offerta']], registro: ['Il registro', ['matita']], foto: ['La fotografia', ['foto']], calendario: ['Il calendario', ['cal']], termosifone: ['Il termosifone', ['guanti']], fiori: ['I fiori finti', ['fiori']] },
  ufficio: { cassetta: ['La cassetta di ferro'], monitor: ['Il monitor'], attaccapanni: ['L’attaccapanni', ['cardigan']] },
  sala: { acquario: ['L’acquario', ['pesci']], bancone: ['Il bancone', ['accendino']], stereo: ['Lo stereo', ['cassetta']], televisore: ['Il televisore'] },
  corr1: { nave: ['Il quadro con la nave', ['nave']], moquette: ['La moquette', ['moq']], neon: ['Il neon'] },
  corr2: { attaccapanni: ['L’attaccapanni', ['impermeabile']], sei: ['Il numero sei', ['sei']], fondo: ['Il fondo del corridoio', ['dieci']] },
  stanza9: { letto: ['Il letto'], comodino: ['Il comodino', ['lamp', 'torcia', 'sveglia']], sedia: ['La sedia', ['scialle', 'ombrello']], scrivania: ['La scrivania', ['radiolina', 'penna']], finestra: ['La finestra', ['tende']], armadio: ['L’armadio', ['grembiule']] },
  bagno: { specchio: ['Lo specchio'], lavandino: ['Il lavandino', ['sapone']] },
  lavanderia: { lavatrici: ['Le lavatrici', ['lav']], stendino: ['Lo stendino'], asciugatrice: ['L’asciugatrice'] },
  distributore: { macchina: ['Il distributore', ['dist']], ghiaccio: ['La macchina del ghiaccio'] },
  piscina: { vasca: ['La vasca', ['acqua']], sdraio: ['Le sdraio', ['sdraio']], trampolino: ['Il trampolino', ['tramp']] },
  ripostiglio: { scaffale: ['Lo scaffale', ['scaffale']], botola: ['La botola'], tubo: ['Il tubo'] },
  soffitta: { impronte: ['Le impronte'], valigia: ['La valigia'] },
  s1: { gomitolo: ['Il gomitolo', ['scialle']], lettera: ['La busta'] }, s2: { letto: ['Il letto'], tuta: ['Il tavolino', ['torcia']] }, s3: { divisa: ['La divisa'], lettera: ['La busta', ['sveglia']] }, s4: { zaino: ['Lo zaino'], biglietto: ['Il biglietto', ['radiolina']] },
  s6: { lettere: ['Le lettere', ['penna']], valigia: ['La valigia dei campioni'] }, s7: { perizia: ['Le carte'], stivali: ['Gli stivali', ['ombrello']] }, s8: { muro: ['Il muro'] }, s10: { letto: ['Il letto'], targhetta: ['La targhetta'], armadio: ['L’armadio'] },
};
const DOVE_MIE = { guanti: 'reception.termosifone', accendino: 'sala.bancone', cassetta: 'sala.stereo', matita: 'reception.registro', orologio: 'reception.bacheca', impermeabile: 'corr2.attaccapanni' };
const DOVE_COSE = { scialle: 'sedia', ombrello: 'sedia', torcia: 'comodino', sveglia: 'comodino', radiolina: 'scrivania', penna: 'scrivania' };
export const SEGNI = new Set([...ORDINE, ...Object.keys(MIE), 'lettere', 'offerta', 'foto', 'cardigan', 'dieci', 'grembiule', 'acqua', 'scaffale']);
// che cosa si può pensare di provare, e com'è andata
export const IPOTESI = { sveglio: 'Basta non dormire fino alle cinque.', valle: 'Basta andarsene in macchina.', rifiuta: 'Basta non accettare niente, per una notte intera.', riprendi: 'Basta riprendersi le proprie cose.', banco: 'Basta ridare al gestore quello che ha offerto.', butta: 'Basta buttare via quello che ha offerto.', paga: 'Basta pagargli quello che ha offerto.', padrone: 'Va resa a chi l’ha persa.', lettere: 'Le lettere spente dell’insegna sono le stanze che hanno perso qualcosa.', sopra: 'I passi di sopra sono i miei, della notte prima.', specchio: 'Lo specchio del bagno è indietro di una notte.' };
// la regola da dire alla fine: domanda e quattro risposte, la prima è quella giusta (si mostrano mescolate)
export const REGOLA = [
  ['Ogni notte la casa…', ['offre una cosa', 'chiude la strada', 'sposta una stanza', 'ferma gli orologi']],
  ['La cosa offerta è…', ['di un altro ospite', 'di Amedeo', 'della casa', 'di chi deve ancora arrivare']],
  ['In cambio trattiene…', ['una cosa mia che le somiglia', 'un’ora della notte', 'un mio ricordo', 'i soldi della stanza']],
  ['Lo scambio si scioglie quando…', ['una delle due cose torna a chi l’aveva', 'la cosa torna sul banco', 'si butta via la cosa', 'si fanno le cinque']],
  ['La prima cosa offerta a me è stata…', ['la stanza nove', 'lo scialle', 'il caffè', 'la strada chiusa']],
];
export const GIRO_R = [[2, 0, 3, 1], [1, 3, 0, 2], [3, 1, 0, 2], [1, 2, 3, 0], [1, 0, 2, 3]];
export const CODICE = '1974';

export class Notte {
  constructor(s) {
    if (s) { this.s = s; return; }
    this.s = { v: 1, giro: 1, t: INIZIO, l: 'reception', cose: Object.fromEntries(ORDINE.map(k => [k, 'casa'])), mie: Object.fromEntries(Object.keys(MIE).map(k => [k, 'io'])), letti: {}, fatti: {}, ipo: {}, n: {}, visto: {}, orari: {}, tracce: {}, diff: [], sc: {}, conosce: {}, peggio: {}, saluti: [], aiuto: {}, coda: [], menu: null, sel: null, offerta: null, lettere: this.lettere0(1), fine: null };
    this.dico('arrivo'); this.guarda_();
  }
  // ---- stato
  get g() { return Math.min(12, this.s.giro); }
  lettere0(giro, c = this.s?.cose) { const q = k => c && c[k] === 'resa' ? 1 : 0; return [q('scialle'), q('torcia'), q('sveglia'), q('radiolina'), 1, q('penna'), q('ombrello'), 1, giro > 1 ? 0 : 1].join(''); }
  get trattenute() { return Object.keys(MIE).filter(k => this.s.mie[k] === 'casa'); }
  get inMano() { return ORDINE.filter(k => this.s.cose[k] === 'mano'); }
  get mieDellaCasa() { return ORDINE.filter(k => ['mano', 'stanza', 'banco', 'piscina'].includes(this.s.cose[k])); }
  rese() { return ORDINE.filter(k => this.s.cose[k] === 'resa').length; }
  get ultima() { return !!this.s.ult; }
  get peso() { return this.ultima ? 0 : this.trattenute.length + Math.floor((this.g - 1) / 2); }
  sa(k) { return !!this.s.fatti[k]; }
  impara(k) { if (!FATTI[k]) throw new Error('fatto: ' + k); if (!this.s.fatti[k]) { this.s.fatti[k] = this.s.giro; this.s.coda.push(['!', k]); } }
  ipotesi(k, e) { const q = this.s.ipo[k]; if (!q || q[0] !== e) { this.s.ipo[k] = [e, this.s.giro]; if (e) this.s.coda.push(['?', k, e]); } }
  ricorda(p) { return this.s.cose[ORDINE.find(k => COSE[k].p === p)] === 'resa'; }
  cosaDi(p) { return ORDINE.find(k => COSE[k].p === p); }
  // ---- dove sono le persone
  dove(p, t = this.s.t) {
    const n = this.s.n; if (p === 'madre') return n.famiglia && t < 395 ? 'reception' : null;
    if (p === 'amedeo') { if (n.irma && t >= 180 && t < 210) return 's1'; if (n.dario && t >= n.dario && t < n.dario + 30) return 'parcheggio'; }
    else if (this.ultima) return t < 360 ? 'sala' : 'parcheggio';
    return ORARI[p].find(x => t < x[0])[1];
  }
  presenti(l = this.s.l, t = this.s.t) { return ['amedeo', ...OSPITI, 'madre'].filter(p => this.dove(p, t) === l); }
  // ---- che cosa si vede in un luogo: tutto ciò che il disegno deve sapere e che si può confrontare
  vista(l = this.s.l) {
    const s = this.s, g = this.g - 1, I = k => INNOCUE[k][g], c = k => s.mie[k] === 'casa' && !s.n['r_' + k] ? 1 : 0, st = k => s.cose[k] === 'stanza' ? 1 : 0, r = k => s.cose[k] === 'resa' ? 1 : 0, p = this.peso;
    const V = {
      strada: () => ({ km: I('km'), ombrello: r('ombrello') }), parcheggio: () => ({ lettere: s.lettere, torcia: r('torcia') }), auto: () => ({ lettere: s.lettere }), cabina: () => ({ elenco: I('elenco') }),
      reception: () => ({ offerta: s.offerta || '', matita: c('matita'), orologio: c('orologio'), guanti: c('guanti'), foto: p >= 4 ? 1 : 0, cal: I('cal'), fiori: I('fiori') }), ufficio: () => ({ cardigan: p >= 4 ? 1 : 0 }), sala: () => ({ pesci: I('pesci'), accendino: c('accendino'), cassetta: c('cassetta') }),
      corr1: () => ({ nave: I('nave'), moq: I('moq') }), corr2: () => ({ impermeabile: c('impermeabile'), sei: I('sei'), dieci: p >= 3 ? 1 : 0, moq: I('moq') }),
      stanza9: () => ({ tende: I('tende'), lamp: I('lamp'), grembiule: p >= 3 ? 1 : 0, ...Object.fromEntries(ORDINE.map(k => [k, st(k)])) }), bagno: () => ({ sapone: I('sapone') }), lavanderia: () => ({ lav: I('lav') }), distributore: () => ({ dist: I('dist') }), piscina: () => ({ acqua: Math.min(3, p), sdraio: I('sdraio'), tramp: I('tramp') }),
      ripostiglio: () => ({ scaffale: ORDINE.filter(k => s.cose[k] === 'casa' && s.offerta !== k).join() }), s1: () => ({ scialle: r('scialle') }), s2: () => ({ torcia: r('torcia') }), s3: () => ({ sveglia: r('sveglia') }), s4: () => ({ radiolina: r('radiolina') }), s6: () => ({ penna: r('penna') }), s7: () => ({ ombrello: r('ombrello') }),
    };
    return V[l] ? V[l]() : {};
  }
  // ciò che cambia da un momento all'altro ma non da una notte all'altra
  extra(l = this.s.l) { const s = this.s; return { t: s.t, peso: this.peso, ult: this.ultima, ieri: l === 'bagno' ? this.ieri('stanza9') || this.vista('stanza9') : null, monitor: l === 'ufficio' ? this.traccia(s.t) : null, passe: !!s.n.passe, amedeo: this.dove('amedeo') === 'reception', registro: !!s.n.registro, aperta: !!s.n.aperta, giro: s.giro }; }
  ieri(l) { const V = (this.s.visto[l] || []).filter(x => x[0] < this.s.giro); return V.length ? V.at(-1)[1] : null; }
  traccia(t) { const L = this.s.tracce[this.s.giro - 1]; if (!L) return null; let r = null; for (const [a, l] of L) { if (a > t) break; r = l; } return r; }
  guarda_() { const s = this.s, l = s.l, V = s.visto[l] ||= [], k = V.findIndex(x => x[0] === s.giro), q = [s.giro, this.vista(l)]; if (k < 0) V.push(q); else V[k] = q; if (V.length > 12) V.shift(); (s.tracce[s.giro] ||= []).push([s.t, l]); delete s.tracce[s.giro - 2]; for (const p of this.presenti()) { const o = s.orari[p] ||= {}, h = Math.floor(s.t / 30); o[h] = l; } }
  // ---- parole
  dico(id, V = {}) {
    const B = T.get(id); if (!B) throw new Error('manca il brano ' + id); const n = this.s.letti[id] || 0; this.s.letti[id] = n + 1; const P = B[Math.min(n, B.length - 1)];
    for (const r of P.l) { if (r[0] === '!') this.impara(r[1]); else this.s.coda.push(r.length > 2 || r[0] === '*' || r[0] === '#' ? [...r] : [r[0], r[1]]); } for (const r of this.s.coda) if (typeof r[1] === 'string') r[1] = r[1].replace(/\{(\w+)\}/g, (m, k) => V[k] ?? m);
  }
  c(id) { return T.has(id); }
  voce(id) { const B = T.get(id), n = this.s.letti[id] || 0; return B[Math.min(n, B.length - 1)].v || B[0].v || id; }
  // ---- il tempo
  passa(m) {
    const s = this.s; s.t += m; if (s.t >= FINE) { this.alba(false); return false; }
    if (s.l === 'ufficio' && this.dove('amedeo') === 'reception') { this.dico('sorpresa'); s.n.passe = 0; s.n.registro = 0; s.l = 'reception'; s.sel = s.menu = null; s.t = Math.min(FINE - 5, s.t + 10); this.guarda_(); return false; }
    if (s.n.passe && s.l === 'reception' && this.dove('amedeo') === 'reception' && !s.n.passeVisto) { s.n.passeVisto = 1; this.dico('passe_visto'); }
    this.famiglia_(); this.guarda_(); return true;
  }
  famiglia_() { const s = this.s; if (s.giro >= 6 && s.l === 'reception' && s.t >= 370 && s.t < 390 && !s.n.famiglia) { s.n.famiglia = 1; this.dico('famiglia'); s.sel = null; s.menu = { k: 'famiglia' }; } }
  aspetta(m) { const s = this.s, l = s.l; let k = m; while (k > 0) { const d = Math.min(10, k); k -= d; const p0 = this.presenti().join(); if (!this.passa(d)) return; if (s.l !== l || s.menu) return; const p1 = this.presenti(); if (p1.join() !== p0) { const e = p1.filter(p => !p0.split(',').includes(p)); if (e.length) { this.s.coda.push(['', 'Entra ' + e.map(p => PERSONE[p].n).join(' e ') + '.']); return; } } } }
  // ---- le cinque
  alba(dormi) {
    const s = this.s; s.sel = s.menu = null; if (!dormi) this.ipotesi('sveglio', 'no'); if (s.giro > 1 && !s.n.preso && !this.mieDellaCasa.length && !this.trattenute.length && s.offerta) this.ipotesi('rifiuta', 'no');
    s.coda.push(['#', 'buio']); this.dico(dormi ? 'alba_sonno' : 'alba_sveglio'); const nuove = [], tornate = [];
    for (const k of ORDINE) { const m = COSE[k].mia, st = s.cose[k]; if (['mano', 'stanza', 'banco', 'piscina'].includes(st)) { if (st === 'banco') this.ipotesi('banco', 'no'); if (st === 'piscina') this.ipotesi('butta', 'no'); if (st === 'banco' || st === 'piscina') this.s.n['t_' + k] = 1; s.cose[k] = 'stanza'; if (s.mie[m] !== 'casa') { s.mie[m] = 'casa'; nuove.push(m); } } else if (s.mie[m] === 'casa') { s.mie[m] = 'io'; tornate.push(m); } }
    if (Object.keys(s.n).some(k => k.startsWith('r_'))) this.ipotesi('riprendi', 'no');
    s.giro++; s.n = {}; s.t = INIZIO; s.l = 'reception'; s.ult = this.rese() === 6; s.offerta = ORDINE.find(k => s.cose[k] === 'casa') || null; s.lettere = this.lettere0(s.giro);
    s.coda.push(['#', '']); this.dico(s.giro === 2 ? 'ricomincia_2' : 'ricomincia'); this.dico(this.ultima ? 'saluto_ult' : 'saluto_' + this.g); const L = s.coda.filter(r => r[0] === 'amedeo'); s.saluti.push([s.giro, L.map(r => r[1]).join(' ')]); if (!this.ultima) { if (this.peso >= 5) this.dico('peso_5'); else if (this.peso >= 3 && s.giro > 4) this.dico('peso_3'); }
    if (s.offerta && !this.ultima) this.dico('offre_' + s.offerta);
    for (const m of tornate) this.dico('torna_' + m); for (const m of nuove) this.dico('manca_' + m); this.guarda_();
  }
  // ---- dove si può andare
  chiuso(a) {
    const s = this.s, am = this.dove('amedeo'); if (a === 'ufficio') { if (am === 'reception') return 'no_ufficio'; if (!s.n.passe && !s.n.dario) return 'no_chiave'; } if ((a === 'ripostiglio' || a === 's8') && !s.n.passe) return a === 's8' ? 'no_otto' : 'no_cinque'; if (a === 'soffitta' && !this.luce()) return s.mie.accendino === 'io' ? 'no_luce' : 'no_luce2';
    const p = OSPITI.find(q => PERSONE[q].stanza === a); if (p) { if (s.peggio[p] === s.giro) return 'no_peggio'; const qui = this.dove(p) === a; if (qui && am === a) return 'no_occupata'; if (!qui && !s.n.passe && !this.ricorda(p)) return 'no_stanza'; } return null;
  }
  luce() { return this.s.cose.torcia === 'mano' || !!this.s.n.prestito; }
  uscite() { return VIE[this.s.l].filter(a => (a !== 's10' || this.peso >= 3)); }
  costo(a) { const s = this.s; let m = a === 'strada' || s.l === 'strada' ? 10 : a === 'bagno' || s.l === 'bagno' || a === 'auto' || s.l === 'auto' ? 2 : 5; if (this.peso >= 3 && (a === 'corr2' && s.l === 'corr1' || a === 'corr1' && s.l === 'corr2')) m += 5; if (s.mie.impermeabile === 'casa' && s.cose.ombrello !== 'mano' && FUORI.includes(a) && !FUORI.includes(s.l)) m += 5; return m; }
  // la strada più breve fra due luoghi (per la pianta e per le prove)
  strada(b, a = this.s.l) { const da = { [a]: null }, Q = [a]; while (Q.length) { const x = Q.shift(); if (x === b) break; for (const y of VIE[x]) if (!(y in da) && (y !== 's10' || this.peso >= 3)) { da[y] = x; Q.push(y); } } if (!(b in da)) return null; const R = []; let x = b; while (x !== a) { R.unshift(x); x = da[x]; } return R; }
  cose() { return Object.keys(OGGETTI[this.s.l] || {}).filter(k => !(this.s.l === 'sala' && this.ultima && k === 'televisore')); }
  // ---- che cosa si può fare con ciò che si è toccato
  azioni() {
    const s = this.s, l = s.l, c = s.sel, k = l + '.' + c, A = [], am = this.dove('amedeo') === 'reception', add = (id, t) => A.push([id, t]); if (!c) return A;
    const at = OGGETTI[l][c]?.[1]; if (at && this.ieri(l) && !s.n['d_' + k]) add('cambiato', 'È cambiato');
    if (k === 'reception.banco' && s.offerta && !this.ultima && am) add('prendi_offerta', 'Prendi'); if (k === 'reception.bacheca' && !am && !s.n.passe) add('passe', 'Prendi il passe-partout');
    if (l === 'stanza9') for (const o of ORDINE) if (DOVE_COSE[o] === c && s.cose[o] === 'stanza') add('su_' + o, 'Prendi: ' + COSE[o].n.toLowerCase()); if (k === 'stanza9.letto') add('dormi', 'Dormi fino alle cinque');
    for (const m in MIE) if (DOVE_MIE[m] === k && s.mie[m] === 'casa' && !s.n['r_' + m]) add('ri_' + m, 'Riprendi'); if (k === 'piscina.vasca' && !this.ultima) for (const o of this.inMano) add('butta_' + o, 'Butta: ' + COSE[o].n.toLowerCase());
    if (k === 'cabina.telefono') { add('chiama_casa', 'Chiama casa'); add('chiama_soccorso', 'Chiama il soccorso'); } if (k === 'auto.chiavi') { add('valle', 'Guida verso valle'); add('passo', 'Guida verso il passo'); }
    if (k === 'ufficio.cassetta') { if (s.n.aperta) { if (!s.n.registro) add('registro', 'Prendi il registro grande'); add('documenti', 'Guarda i documenti'); } else if (!s.n.bloccata) add('codice', 'Prova la combinazione'); } if (k === 'soffitta.valigia') add('apri_valigia', 'Apri'); if (k === 'lavanderia.asciugatrice') add('scalda', 'Scaldati un momento'); if (k === 'distributore.macchina') add('compra', 'Prendi un caffè'); if (c === 'tasca') for (const o of this.inMano) { add('oss_' + o, 'Guarda: ' + COSE[o].n.toLowerCase()); if (o === 'radiolina') add('ascolta', 'Accendi la radiolina'); }
    return A;
  }
  tocca(c) { // guardare non costa tempo
    const s = this.s, l = s.l, k = l + '.' + c; s.sel = c; if (c === 'tasca') return; const v = this.vista(), ps = OSPITI.find(p => PERSONE[p].stanza === l);
    if (ps && this.dove(ps) === l && !this.ricorda(ps) && this.c('g.' + k + '_solo')) { this.dico('privato'); return; }
    // la descrizione più precisa per lo stato di adesso
    const at = OGGETTI[l][c]?.[1] || []; for (const a of at) if (v[a] && this.c(`g.${k}:${a}`)) { this.dico(`g.${k}:${a}`); for (const m in MIE) if (a === m) { s.ipo.riprendi ??= [null, s.giro]; } return this.dopoGuarda(k, v); }
    this.dico(this.c('g.' + k + '_solo') ? 'g.' + k + '_solo' : k === 'bagno.specchio' && this.ieri('stanza9') ? 'g.bagno.specchio_ieri' : k === 'ufficio.monitor' && !this.traccia(s.t) ? 'g.ufficio.monitor_vuoto' : 'g.' + k, { n: at.length === 1 ? v[at[0]] : '', ora: ora(s.t), chi: s.lettere, ieri: this.ieriDetto(), monitor: LUOGHI[this.traccia(s.t)] || '', anno: v.elenco ? '19' + v.elenco : '' }); this.dopoGuarda(k, v);
  }
  ieriDetto() { const i = this.ieri('stanza9'), o = this.vista('stanza9'); if (!i) return ''; const N = { scialle: 'uno scialle sulla sedia', torcia: 'una torcia sul comodino', radiolina: 'una radiolina sulla scrivania', penna: 'una penna sulla scrivania', sveglia: 'una sveglia sul comodino', ombrello: 'un ombrello giallo', tende: 'altre tende', lamp: 'un altro paralume', grembiule: 'l’armadio diverso' }, D = Object.keys(o).filter(k => i[k] !== o[k]); this.specDiv = D.length; if (!D.length) return 'La cerchi con gli occhi: è tutto come dietro di te.'; const via = D.filter(k => i[k] && !o[k] && ORDINE.includes(k)), nu = D.filter(k => !i[k] && o[k] && ORDINE.includes(k)); return via.length ? `Nello specchio c’è ${N[via[0]]}. Ti volti: di qua non c’è.` : nu.length ? `Di qua c’è ${N[nu[0]]}. Nello specchio, no.` : `Nello specchio vedi ${N[D[0]]}. Ti volti, e di qua è come stasera.`; }
  dopoGuarda(k, v) {
    const s = this.s; if (k === 'bagno.specchio' && this.ieri('stanza9')) { this.ipotesi('specchio', this.specDiv ? 'si' : s.ipo.specchio?.[0] ?? null); if (this.specDiv) this.impara('specchio'); }
    if (k === 'parcheggio.insegna') { const V = s.visto.parcheggio; if (V.some(x => x[1].lettere !== v.lettere)) { s.ipo.lettere ??= [null, s.giro]; if (this.rese() && s.lettere.slice(0, 8).split('').filter(x => x === '1').length > 2) { this.ipotesi('lettere', 'si'); this.impara('lettere'); } } }
    if (k === 'soffitta.impronte') { this.ipotesi('sopra', 'si'); this.impara('sopra'); }
  }
  az(id) {
    const s = this.s, [a, ...r] = id.split('_'), x = r.join('_'), k = s.l + '.' + s.sel; if (!this.azioni().some(q => q[0] === id)) return false; const via = () => { s.sel = null; };
    if (a === 'cambiato') { s.n['d_' + k] = 1; const o = this.ieri(s.l), v = this.vista(), L = OGGETTI[s.l][s.sel][1].filter(q => o[q] !== v[q]); if (!L.length) { this.dico('diff_no'); via(); this.passa(10); return true; } const segno = L.find(q => SEGNI.has(q)); s.diff.push([s.giro, (s.visto[s.l].filter(q => q[0] < s.giro).at(-1))[0], s.l, s.sel, segno ? 1 : 0]); this.dico(segno ? this.c('diff.' + segno) ? 'diff.' + segno : 'diff_si' : 'diff_niente'); return true; }
    if (id === 'prendi_offerta') { via(); this.prendi(); return true; }
    if (id === 'passe') { s.n.passe = 1; via(); this.dico('passe'); return true; }
    if (a === 'su') { s.cose[x] = 'mano'; this.dico('oss.' + x); this.dopoOss(x); return true; } if (a === 'oss') { this.dico('oss.' + x); this.dopoOss(x); return true; }
    if (a === 'dormi') { via(); this.alba(true); return true; }
    if (a === 'ri') { s.n['r_' + x] = 1; s.ipo.riprendi ??= [null, s.giro]; via(); this.dico('riprendi_' + (this.presenti().includes('amedeo') ? 'lui' : 'solo'), { cosa: ART[x] }); this.guarda_(); return true; }
    if (a === 'butta') { s.cose[x] = 'piscina'; s.ipo.butta ??= [null, s.giro]; via(); this.dico('butta'); this.passa(5); return true; }
    if (a === 'chiama') { this.dico('chiama_' + x); this.passa(8); return true; }
    if (a === 'valle') { via(); this.dico('valle'); this.ipotesi('valle', 'no'); s.l = 'parcheggio'; this.passa(40); return true; } if (a === 'passo') { via(); s.l = 'strada'; this.dico('passo'); this.passa(10); return true; }
    if (a === 'codice') { via(); s.menu = { k: 'codice', c: [0, 0, 0, 0], e: 0 }; return true; } if (a === 'registro') { s.n.registro = 1; via(); this.dico('registro'); this.impara('registro'); this.passa(5); return true; } if (a === 'documenti') { this.dico('documenti'); this.passa(3); return true; }
    if (id === 'apri_valigia') { this.dico('valigia'); this.passa(5); return true; } if (a === 'scalda') { via(); this.dico('scalda'); this.passa(10); return true; } if (a === 'compra') { this.dico('compra'); this.passa(3); return true; }
    if (a === 'ascolta') { via(); this.dico('radio_' + (s.t < 160 ? 1 : s.t < 250 ? 2 : s.t < 340 ? 3 : 4)); this.passa(5); return true; }
    return false;
  }
  dopoOss(k) { this.s.ipo.padrone ??= [null, this.s.giro]; if (k === 'sveglia' && this.sa('nadia_tre')) this.dico('oss.sveglia_tre'); }
  prendi() { const s = this.s, k = s.offerta; s.cose[k] = 'mano'; s.offerta = null; s.n.preso = 1; this.dico('preso_' + k); s.ipo.padrone ??= [null, s.giro]; this.guarda_(); }
  // ---- spostarsi
  vai(a) {
    const s = this.s; s.sel = s.menu = null; if (!this.uscite().includes(a)) return false; const no = this.chiuso(a); if (no) { this.dico(no); if (no === 'no_stanza' || no === 'no_occupata') this.passa(2); return true; }
    const p = OSPITI.find(q => PERSONE[q].stanza === a); if (p && this.dove(p) === a && !s.conosce[p]) { s.conosce[p] = 1; this.dico('bussa_' + p); this.passa(this.costo(a)); return true; }
    const m = this.costo(a), da = s.l; s.l = a; const giri = s.giro; if (!this.passa(m) || s.giro !== giri) return true; this.entra(a, da); return true;
  }
  entra(a) {
    const s = this.s; if (this.c('e.' + a) && !s.letti['e.' + a]) this.dico('e.' + a); else if (a === 's10') this.dico('e.s10'); if (s.menu) return;
    // la notte di prima, di sopra
    if (!this.ultima && !FUORI.includes(a) && a !== 'soffitta' && !s.n.passi?.includes(a) && s.giro > 1) { const L = s.tracce[s.giro - 1] || []; if (L.some(([t, l]) => l === a && Math.abs(t - s.t) <= 12)) { (s.n.passi ||= []).push(a); if (s.n.passi.length <= 3) { s.coda.push(['*', 'sopra']); this.dico('passi'); s.ipo.sopra ??= [null, s.giro]; } } }
    if (a === 'corr2' && this.peso >= 3 && !s.letti.dieci) this.dico('dieci'); if (a === 'sala' && this.ultima && s.t < 360 && !s.letti.sala_ult) this.dico('sala_ult'); if (a === 'parcheggio' && this.ultima && s.t >= 360 && !s.n.fuori_ult) { s.n.fuori_ult = 1; this.dico('fuori_ult'); }
  }
  // ---- parlare
  parla(p) {
    const s = this.s; if (!this.presenti().includes(p) || p === 'madre') return false; s.sel = null; if (s.peggio[p] === s.giro) { this.dico('peggio_' + p); this.passa(5); return true; }
    let m = 0; if (!s.n['c_' + p]) { s.n['c_' + p] = 1; if (p === 'amedeo') { if (this.dove('amedeo').startsWith('corr') && !s.n.vassoio) { s.n.vassoio = 1; this.dico('am_vassoio'); } } else if (this.ricorda(p)) this.dico(this.ultima ? p + '_ult' : p + '_ancora'); else { if (this.peso >= 3) { this.dico('personale_' + p); m = 5; } else if (s.conosce[p] && this.c(p + '_ciao')) this.dico(p + '_ciao'); else this.dico(p + '_primo'); s.conosce[p] = 1; } }
    s.menu = { k: 'parla', p }; if (m) { const q = s.menu; if (!this.passa(m)) s.menu = null; else s.menu = s.menu?.k === 'famiglia' ? s.menu : q; } return true;
  }
  argomenti(p) {
    const s = this.s, una = (id, se = true) => se && this.c(id) && (s.letti[id] || 0) < T.get(id).length ? [id] : [], R = this.ricorda(p), L = []; if (p === 'amedeo') {
      const banco = s.l === 'reception'; L.push(...una('am_strada'), ...una('am_ospiti'), ...una('am_anni', s.giro > 1), ...una('am_bicchiere'), ...una('am_riposo', s.giro > 2 || this.sa('siede')), ...una('am_otto', !!s.letti['no_otto'] || this.sa('muro')), ...una('am_passi', !!s.ipo.sopra), ...una('am_sempre', s.giro > 3));
      if (banco) { if (this.mieDellaCasa.length && !s.letti.am_paga) L.push('am_paga'); if (s.giro > 1 && !s.letti.am_documento) L.push('am_documento'); if (s.giro > 1) L.push('am_conto'); if ((this.sa('muro') || this.sa('cartolina') || this.sa('registro')) && s.giro > 1) L.push('am_nove'); if (this.peso >= 5 || s.giro >= 9 || this.ultima) L.push('am_chiavi'); }
    } else if (!R) L.push(...una(p + '_strada'), ...una(p + '_lei'), ...una(p + '_manca'), ...una(p + '_amedeo'), ...una(p + '_prova', this.provaApribile(p)));
    else { const f = { irma: s.t < 175 && !s.n.irma, mei: !s.n.prestito && s.cose.torcia === 'resa', dario: !s.n.dario && s.t < 385 && this.dove('amedeo') === 'reception' }; L.push(...una(p + '_notti'), ...una(p + '_dopo')); if (p === 'ugo') L.push(...una('ugo_partita')); if (p === 'nadia') L.push(...una('nadia_siede')); if (p === 'agnese') L.push(...una('agnese_cinque')); if (f[p] && !this.ultima || p === 'mei' && f.mei) L.push(p + '_favore'); if (this.ultima) L.push(...una(p + '_carte')); }
    return L;
  }
  provaApribile(p) { return { irma: true, mei: !!this.s.letti['g.parcheggio.camion'], nadia: !!this.s.letti.nadia_lei, dario: !!this.s.letti['g.lavanderia.stendino'], ugo: true, agnese: !!this.s.letti['g.strada.paletti'] }[p]; }
  // ---- le scelte aperte: [{ v, t, gia }]
  voci() {
    const s = this.s, M = s.menu; if (!M) return []; const o = (v, t, gia) => ({ v, t, gia: !!gia });
    if (M.k === 'parla') { const L = this.argomenti(M.p).map(id => o(id, this.voce(id), 0)); if (this.puoDare(M.p)) for (const k of this.inMano) L.push(o('dai:' + k, `Mostrare: ${COSE[k].n.toLowerCase()}`)); L.push(o('ciao', 'Basta così')); return L; }
    if (M.k === 'prova') { const F = Object.keys(FATTI).filter(k => FATTI[k].p === M.p && FATTI[k].d && this.sa(k)).slice(0, 6); return [...F.map(k => o(k, FATTI[k].d)), o('boh', 'Non so spiegarlo. Mi sembrava.'), o('niente', 'Lasciar perdere')]; }
    if (M.k === 'lascia') return [o('lascia', 'Va bene, è un regalo.'), o('riprendi', 'No, mi scusi. La riprendo.')]; if (M.k === 'scelta') return T.get('sc_' + M.p)[0].o.map((x, i) => o('ab'[i], x));
    if (M.k === 'aspetta') return [o('10', 'Dieci minuti'), o('30', 'Mezz’ora'), o('60', 'Un’ora'), ...(s.l === 'stanza9' ? [] : []), o('no', 'Niente')];
    if (M.k === 'famiglia') return [...(this.libero() && this.s.ipo.padrone?.[0] === 'si' ? [o('nove', '«È rimasta la nove. Offre la casa.»')] : []), o('via', '«Non fermatevi. Giù a valle la strada è aperta.»'), o('zitto', 'Non dire niente')];
    if (M.k === 'provaN') return this.provaNove().map(k => o(k, FATTI[k].d)); if (M.k === 'conto') return [...(this.rese() >= 2 ? [o('chiama', 'Pagare, e chiamare gli altri')] : []), o('paga', 'Pagare e partire da qui, adesso'), o('resto', 'Restare ancora')]; if (M.k === 'chiavi') return [o('si', 'Prendere le chiavi'), o('no', 'Lasciarle sul banco')];
    if (M.k === 'regola') return GIRO_R[M.i].map(i => o('' + i, REGOLA[M.i][1][i])); return [];
  }
  puoDare(p) { return !this.ricorda(p) && this.inMano.length && (this.s.n['no_' + p] || 0) < 2; }
  libero() { return !this.trattenute.length && !this.mieDellaCasa.length; }
  scegli(v) {
    const s = this.s, M = s.menu; if (!M || !this.voci().some(x => x.v === v)) return false; s.menu = null;
    if (M.k === 'parla') {
      const p = M.p, torna = () => { if (!s.menu && !s.fine && this.presenti().includes(p) && s.peggio[p] !== s.giro) s.menu = { k: 'parla', p }; }; if (v === 'ciao') return true; if (v.startsWith('dai:')) return this.dai(p, v.slice(4)); if (v === 'am_conto') return this.conto(); if (v === 'am_nove') return this.nove(); if (v === 'am_chiavi') { this.dico('am_chiavi'); s.menu = { k: 'chiavi' }; return true; }
      if (v === 'am_paga') { this.dico(v); this.ipotesi('paga', 'no'); } else if (v === 'irma_favore') { this.dico(v); s.n.irma = 1; } else if (v === 'mei_favore') { this.dico(v); s.n.prestito = 1; } else if (v === 'dario_favore') { this.dico(v); s.n.dario = s.t + 8; } else this.dico(v); const g = s.giro; if (this.passa(8) && g === s.giro) torna(); return true;
    }
    if (M.k === 'prova') {
      const { p, c } = M, g = s.giro; if (v === 'niente') { s.menu = { k: 'parla', p }; return true; } if (COSE[c].p === p && COSE[c].prova === v) { this.rendi(c, p); return true; }
      if (COSE[c].p === p) { this.dico(v === 'boh' ? 'boh_' + p : 'no_' + p); s.n['no_' + p] = (s.n['no_' + p] || 0) + 1; if (s.n['no_' + p] >= 2) this.dico('stanco'); if (this.passa(8) && g === s.giro && this.presenti().includes(p)) s.menu = { k: 'parla', p }; return true; }
      this.dico('altrui_' + p, { cosa: ART[c] }); s.menu = { k: 'lascia', p, c }; return true;
    }
    if (M.k === 'lascia') { if (v === 'lascia') { s.cose[M.c] = 'casa'; s.peggio[M.p] = s.giro + 1; this.dico('lasciato'); } else this.dico('ripreso'); this.passa(8); return true; }
    if (M.k === 'scelta') { const zero = M.p === 'irma' && !this.sa('irma_lettera'); s.sc[M.p] = zero ? 'a' : v; this.dico(zero ? 'sc_irma_zero' : 'sc_' + M.p + '_' + v); this.passa(5); return true; }
    if (M.k === 'aspetta') { if (v !== 'no') this.aspetta(+v); return true; }
    if (M.k === 'famiglia') { if (v === 'nove') return this.finale('cambio'); this.dico('famiglia_' + v); if (v === 'via') this.impara('famiglia'); s.n.famiglia = 2; this.passa(5); return true; }
    if (M.k === 'conto') { if (v === 'paga') return this.finale('solo'); if (v === 'chiama') return this.finale('ricordano'); this.dico('conto_resto'); return true; } if (M.k === 'chiavi') { if (v === 'si') return this.finale('banco'); this.dico('chiavi_no'); this.passa(5); return true; }
    if (M.k === 'provaN') { if (v === 'cartolina') return this.finale('libera'); this.dico('nove_no'); this.passa(10); return true; }
    if (M.k === 'regola') {
      M.r.push(+v); if (M.i < 4) { s.menu = { ...M, i: M.i + 1 }; return true; } const giuste = M.r.filter(x => x === 0).length; s.n.provata = 1; if (giuste === 5) { this.dico('regola_si'); s.menu = { k: 'provaN' }; return true; } this.dico('regola_no', { n: ['nessuna', 'una', 'due', 'tre', 'quattro'][giuste] }); this.passa(this.s.sc.nadia === 'a' ? 5 : 10); return true;
    }
    return true;
  }
  provaNove() { return Object.keys(FATTI).filter(k => FATTI[k].p === 'amedeo' && FATTI[k].d && this.sa(k)); }
  dai(p, c) { const s = this.s; if (p === 'amedeo') { s.cose[c] = 'banco'; s.ipo.banco ??= [null, s.giro]; this.dico('banco'); this.passa(5); return true; } this.dico('mostra_' + p, { cosa: ART[c] }); s.menu = { k: 'prova', p, c }; return true; }
  rendi(c, p) { const s = this.s; s.cose[c] = 'resa'; this.ipotesi('padrone', 'si'); this.dico('resa_' + c); this.dico(p + '_ricorda'); s.menu = { k: 'scelta', p }; s.t = Math.min(FINE - 6, s.t + 15); this.guarda_(); }
  conto() {
    const s = this.s; if (!s.n.registro) { this.dico('conto_no'); this.passa(5); return true; } if (s.t < 360) { this.dico('conto_presto'); this.passa(5); return true; }
    if (!this.libero()) { const L = [...this.trattenute.map(k => ART[k]), ...this.mieDellaCasa.filter(k => !this.trattenute.includes(COSE[k].mia)).map(k => ART[k])]; this.dico('conto_manca', { cose: L.join(', ') }); this.passa(5); return true; }
    this.dico('conto_si'); s.menu = { k: 'conto' }; return true;
  }
  nove() {
    const s = this.s; if (!this.ultima) { this.dico('nove_presto'); this.passa(8); return true; } if (!this.sa('cartolina')) { this.dico('nove_prova'); this.passa(8); return true; } if (s.t < 390) { this.dico('nove_attesa'); this.passa(5); return true; }
    this.dico(s.sc.nadia === 'a' ? 'nove_seduto' : 'nove'); s.menu = { k: 'regola', i: 0, r: [] }; return true;
  }
  finale(k) {
    const s = this.s; s.menu = s.sel = null; this.dico('fine_' + k); if (k === 'ricordano' || k === 'libera') for (const p of OSPITI) if (this.ricorda(p)) this.dico(`coda_${p}_${s.sc[p] || 'a'}`); if (k === 'libera') this.dico('coda_ultima'); if (k === 'ricordano') this.dico('coda_ricordano'); s.coda.push(['fine', k]); s.fine = k; return true;
  }
  // ---- consigli: le domande aperte adesso, dalla più urgente
  aiuti() {
    const s = this.s, L = []; if (s.giro === 1) return ['prima']; if (!this.ultima) { const X = this.mieDellaCasa[0]; if (X) L.push(this.sa(COSE[X].prova) ? 'rendi_' + X : 'prova_' + X); else if (s.offerta) L.push(this.rese() ? 'accetta2' : 'accetta'); else L.push('dormi'); }
    if (!this.sa('muro')) L.push('otto'); if (!this.sa('cartolina')) L.push('soffitta'); if (!this.sa('registro')) L.push(this.sa('cartolina') ? 'ufficio2' : 'ufficio'); if (this.ultima) L.unshift(this.sa('cartolina') ? 'finale' : 'soffitta'); return [...new Set(L)].slice(0, 3);
  }
  // ---- tutte le mosse possibili adesso (per le prove e per il gioco automatico)
  mosse() {
    const s = this.s; if (s.fine && !s.coda.length) return []; if (s.coda.length) return [['av']]; if (s.menu) { if (s.menu.k === 'codice') return [['cod', '0+'], ['cod', '1+'], ['cod', '2+'], ['cod', '3+'], ['cod', 'apri'], ['cod', 'via']]; return this.voci().map(x => ['voce', x.v]); }
    if (s.sel) return [...this.azioni().map(x => ['az', x[0]]), ['via']]; return [...this.uscite().map(x => ['vai', x]), ...this.cose().map(x => ['c', x]), ...this.presenti().filter(p => p !== 'madre').map(x => ['p', x]), ['asp'], ...(this.inMano.length ? [['c', 'tasca']] : [])];
  }
  fai(a, v) {
    const s = this.s; if (a === 'av') return s.coda.shift(); if (s.coda.length) return false; if (a === 'voce') return this.scegli(v); if (a === 'cod') return this.codice(v);
    if (s.menu) return false; if (a === 'via') { s.sel = null; return true; } if (a === 'az') return this.az(v); if (a === 'vai') return this.vai(v); if (a === 'c') { if (v !== 'tasca' && !this.cose().includes(v)) return false; this.tocca(v); return true; } if (a === 'p') return this.parla(v); if (a === 'asp') { s.sel = null; s.menu = { k: 'aspetta' }; return true; } return false;
  }
  codice(v) { const s = this.s, M = s.menu; if (M?.k !== 'codice') return false; if (v === 'via') { s.menu = null; return true; } if (v === 'apri') { if (M.c.join('') === CODICE) { s.menu = null; s.n.aperta = 1; s.sel = 'cassetta'; this.dico('cassetta_si'); this.passa(3); } else { s.n.err = (s.n.err || 0) + 1; if (s.n.err >= 3) { s.n.bloccata = 1; s.menu = null; this.dico('cassetta_blocco'); } else this.dico('cassetta_no'); const g = s.giro; this.passa(4); if (g !== s.giro) s.menu = null; } return true; } const i = +v[0], d = v[1] === '+' ? 1 : 9; M.c[i] = (M.c[i] + d) % 10; return true; }
  // conti per la pagina finale
  conti() { const s = this.s; return { notti: s.giro, rese: this.rese(), diff: s.diff.length, fatti: Object.keys(s.fatti).length, tutti: Object.keys(FATTI).length }; }
}
