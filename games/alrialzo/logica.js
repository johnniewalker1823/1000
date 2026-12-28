// Le regole, senza disegno: capitoli, prezzi mossi solo da cause scritte, forze, clienti, sere, carriera, finali. Si prova con prova.mjs.
import { TITOLI, FATTI, VOCI, INDIZI, CONTI, CLIENTI } from './notizie.js';
const { max, min, round, floor, exp, abs } = Math, lim = (v, a = 0, b = 100) => max(a, min(b, v));
export const T = Object.keys(TITOLI), PASSO = .042, COMM = .007;
export const LIVELLI = {
  facile: { apre: .15, obb: 1.05, lettere: 3, voci: .7, stanca: .85, aiuto: 1, meta: 23e6 },
  medio: { apre: .25, obb: 1.08, lettere: 2, voci: 1, stanca: 1, aiuto: 0, meta: 23e6 },
  difficile: { apre: .33, obb: 1.1, lettere: 2, voci: 1.4, stanca: 1.12, aiuto: 0, meta: 25e6 }
};
export const RUOLI = ['Al banco in fondo', 'Una scrivania vera', 'Una stanza con la porta', 'L’ufficio d’angolo'];
export const CAP = [
  { n: 'Il primo impiego', q: 'Ottobre 1985', g: ['Lunedì 14 ottobre', 'Martedì 15 ottobre', 'Mercoledì 16 ottobre', 'Giovedì 17 ottobre', 'Venerdì 18 ottobre'], t: 3, u: [.002, .002, .002, .002, .002], per: [1, 2, 2, 2, 2], intro: 'Lo studio Brambati compra e vende azioni in Piazza degli Affari, a Milano. C’è un posto libero, in fondo al corridoio. In tasca: dieci milioni di lire messi da parte.' },
  { n: 'Tutti vogliono comprare', q: 'Febbraio 1986', g: ['Lunedì 3 febbraio', 'Martedì 4 febbraio', 'Mercoledì 5 febbraio', 'Giovedì 6 febbraio', 'Venerdì 7 febbraio'], t: 4, u: [.012, .006, .01, .004, .008], per: [2, 3, 3, 3, 3], clima: { 0: 'fondi' }, intro: 'I fondi comuni raccolgono i risparmi delle famiglie e li portano in Borsa. In portineria si parla di azioni. Arriva un titolo nuovo: la Banca Olmo.' },
  { n: 'Il martedì nero', q: 'Aprile 1986', g: ['Lunedì 7 aprile', 'Martedì 8 aprile', 'Mercoledì 9 aprile', 'Giovedì 10 aprile', 'Venerdì 11 aprile'], t: 5, u: [-.006, -.075, .004, .03, .012], per: [2, 2, 3, 3, 3], clima: { 0: 'prudenza', 2: 'calma' }, intro: 'I prezzi sono saliti per mesi e qualcuno comincia a preoccuparsi. Arriva Casa Vela, che vende abiti in America.' },
  { n: 'Ognuno per sé', q: 'Novembre 1986', g: ['Lunedì 10 novembre', 'Martedì 11 novembre', 'Mercoledì 12 novembre', 'Giovedì 13 novembre', 'Venerdì 14 novembre'], t: 6, u: [-.004, .003, -.006, .002, -.003], per: [3, 3, 3, 3, 3], intro: 'La Borsa non sale e non scende: adesso conta scegliere bene il titolo. Arriva Cifra, che fa calcolatori.' },
  { n: 'La lunga discesa', q: 'Giugno 1987', g: ['Lunedì 15 giugno', 'Martedì 16 giugno', 'Mercoledì 17 giugno', 'Giovedì 18 giugno', 'Venerdì 19 giugno'], t: 6, u: [-.01, -.014, -.004, -.016, -.008], per: [3, 3, 3, 3, 3], clima: { 0: 'stanca' }, intro: 'Da mesi la Borsa scende un poco ogni settimana. Chi tiene tutto e non guarda perde piano, senza accorgersene.' },
  { n: 'Ottobre', q: 'Ottobre 1987', g: ['Mercoledì 14 ottobre', 'Giovedì 15 ottobre', 'Venerdì 16 ottobre', 'Lunedì 19 ottobre', 'Martedì 20 ottobre'], t: 6, u: [-.012, -.012, -.02, -.11, -.12], per: [3, 3, 3, 3, 2], clima: { 0: 'ny1', 1: 'ny2', 2: 'ny3', 3: 'ny4', 4: 'crollo' }, intro: 'Due anni di Borsa. La scrivania è cambiata, la città corre. Questa settimana i telegrammi da New York arrivano prima del caffè.' }
];
export const CLIMA = {
  fondi: { q: 'salvadanaio', t: 'I fondi comuni raccolgono risparmi come mai prima, e li spendono in Borsa.', p: 'Arrivano tanti soldi nuovi: chi compra spinge in su tutti i titoli.', v: 1 },
  prudenza: { q: 'piazza', t: 'La Consob, che vigila sulla Borsa, invita alla prudenza: comprare azioni è anche un rischio.', p: 'Dopo mesi di salita molti hanno voglia di vendere: possono scendere tutti i titoli insieme.', v: -1 },
  calma: { q: 'cassaforte', t: 'Dopo la caduta di martedì, le banche tornano a comprare azioni.', p: 'Le banche comprano: i prezzi si riprendono.', v: 1 },
  stanca: { q: 'piazza', t: 'Chi ha messo i risparmi nei fondi comincia a riprenderli.', p: 'Per restituire i soldi i fondi devono vendere: scendono un po’ tutti i titoli.', v: -1 },
  ny1: { q: 'percento', t: 'In America i prestiti rincarano di mese in mese, e la Borsa di New York è nervosa.', p: 'Se i soldi al sicuro rendono di più, meno persone tengono azioni.', v: -1 },
  ny2: { q: 'dollaro', t: 'Ieri New York è caduta: l’America compra dall’estero molto più di quanto vende.', p: 'Il dollaro si indebolisce, i prestiti rincarano, e molti vendono azioni.', v: -1 },
  ny3: { q: 'percento', t: 'New York scende ancora, per il secondo giorno. Londra oggi è chiusa per una tempesta.', p: 'Quando si vende dappertutto, si vende anche a Milano.', v: -2 },
  ny4: { q: 'telegramma', t: 'Venerdì New York ha avuto la caduta più forte della settimana. Stamattina crollano le Borse in Asia.', p: 'La paura fa vendere tutto a tutti, insieme.', v: -3 },
  crollo: { q: 'telegramma', t: 'Ieri New York ha perso più di un quinto del suo valore in un giorno solo.', p: 'Nessuno vuole comprare: scendono tutti i titoli.', v: -3 }
};
export const CASE = [{ n: 'Ringhiera sui Navigli', p: 0 }, { n: 'Tre stanze in Porta Romana', p: 4e6, d: 'Letto comodo e silenzio: di notte si recupera di più.' }, { n: 'Attico con terrazza', p: 13e6, d: 'Il sonno migliore di Milano, e posto per invitare tutti.' }];
export const AUTO = [{ n: 'Il tram numero 9', p: 0 }, { n: 'Un’utilitaria usata', p: 2.5e6, d: 'Meno ore in tram: le giornate stancano meno.' }, { n: 'Una berlina', p: 8e6, d: 'Si viaggia comodi: le giornate stancano molto meno.' }];
// ---- caso con seme dentro lo stato
export function caso(s) { let a = s.r = s.r + 0x6D2B79F5 | 0; a = Math.imul(a ^ a >>> 15, a | 1); a ^= a + Math.imul(a ^ a >>> 7, a | 61); return ((a ^ a >>> 14) >>> 0) / 4294967296; }
const dado = (s, n) => floor(caso(s) * n), prendi = (s, l) => l[dado(s, l.length)], gauss = s => (caso(s) + caso(s) + caso(s) + caso(s) - 2) * 1.75;

export function nuovo(liv = 'facile', seme = 1) {
  const s = { v: 1, r: seme | 0, liv, cap: 0, g: 0, soldi: 10e6, casa: 0, auto: 0, ruolo: 0, en: 82, sa: 70, af: 65, corso: 0, fid: Object.fromEntries(Object.keys(CLIENTI).map(k => [k, 2])), lettere: 0, spie: 0, usate: {}, storia: [], port: {}, prezzi: {}, giuste: 0, date: 0, malori: 0 };
  for (const t of T) s.prezzi[t] = TITOLI[t].p; apri(s); return s;
}
export const attivi = s => T.filter(t => ['auto', 'petro', 'frigo', 'banca', 'moda', 'elet'].indexOf(t) < CAP[s.cap].t);
// il copione del capitolo: ogni movimento ha una causa. m[g][t] = [[quando 'a' all’apertura | 's' in seduta, quanto, perché]]
export function apri(s) {
  const C = CAP[s.cap], L = LIVELLI[s.liv], A = attivi(s), n = 5, m = Array.from({ length: n }, () => Object.fromEntries(A.map(t => [t, []]))), N = Array.from({ length: n }, () => []), ag = Array.from({ length: n }, () => ({}));
  const add = (g, t, k, v, p) => { if (g < n) m[g][t].push([k, v, p]); };
  const spinta = (g, e, p, L_) => { for (const t in e) if (A.includes(t)) { const v = e[t] * PASSO * (.85 + caso(s) * .3); add(g, t, 'a', v * L_, p); add(g, t, 's', v * (.72 - L_), p); add(g + 1, t, 's', v * .19, p); add(g + 2, t, 's', v * .09, p); } };
  const occ = Array.from({ length: n + 2 }, () => new Set()), segna = (g, e) => { for (const t in e) { occ[g].add(t); occ[g + 1].add(t); } };
  const libera = (g, e) => Object.keys(e).every(t => !occ[g].has(t)) && Object.keys(e).some(t => A.includes(t));
  const chiave = x => x.t.slice(0, 40);
  // l’umore della Borsa: muove tutti i titoli insieme
  for (let g = 0; g < n; g++) for (const t of A) add(g, t, 's', C.u[g] * (.8 + caso(s) * .4), C.clima?.[g] ? CLIMA[C.clima[g]].p : s.cap === 2 && g === 1 ? 'Dopo mesi di salita vendono tutti insieme: scende tutta la Borsa.' : C.u[g] < -.005 ? 'Oggi in Borsa molti vendono un po’ di tutto.' : C.u[g] > .005 ? 'Oggi in Borsa molti comprano un po’ di tutto.' : '');
  // i conti: annunciati prima, con un indizio in mezzo
  if (s.cap > 0) { const t = prendi(s, s.cap > 3 ? A.slice(0, 6) : A), g0 = dado(s, 2), ok = caso(s) < (s.cap === 5 ? .4 : .5), vero = caso(s) < .88 ? ok : !ok, I = INDIZI[t][ok ? 0 : 1]; N[g0].push({ k: 'attesa', q: 'conti', tt: t, t: `${dopo(g0 + 2, C)} ${TITOLI[t].n} presenta i conti. Tutti si aspettano un anno normale.`, p: 'Il prezzo conta già un anno normale. Si muoverà solo se i conti saranno diversi: cerca indizi prima di quel giorno.', e: {} }); N[g0 + 1].push({ k: 'indizio', q: I[0], tt: t, t: I[1], p: `Un indizio sui conti di domani: ${ok ? 'gli affari vanno meglio' : 'gli affari vanno peggio'} del previsto.`, e: { [t]: ok ? 1 : -1 } }); add(g0 + 1, t, 's', (ok ? 1 : -1) * .012, 'Un indizio sui conti.'); ag[g0 + 2][t] = 'conti'; const v = (vero ? 1 : -1) * 3 * PASSO, p = vero ? CONTI.su : CONTI.giu; add(g0 + 2, t, 's', v * .75, p); add(g0 + 3, t, 's', v * .25, p); segna(g0, { [t]: 1 }); segna(g0 + 1, { [t]: 1 }); segna(g0 + 2, { [t]: 1 }); }
  // il dividendo: si incassa, e il prezzo scende di altrettanto
  if (s.cap !== 5) { const gg = [3, 4, 3, 4, 3][s.cap], L1 = A.filter(t => !occ[gg].has(t)), t = L1.length ? prendi(s, L1) : null; if (t) { const d = [3, 4, 5][dado(s, 3)] / 100; N[gg - 1].push({ k: 'cedola', q: 'moneta', tt: t, t: `Domani ${TITOLI[t].n} paga il dividendo: ${round(d * 100)} lire ogni 100 di prezzo.`, p: 'Chi possiede il titolo incassa, ma il prezzo scende della stessa cifra. Comprare apposta non fa guadagnare.', e: {} }); ag[gg][t] = 'cedola:' + d; add(gg, t, 'a', Math.log(1 - d), `Ha pagato il dividendo: ${round(d * 100)} lire ogni 100 sono passate a chi possiede il titolo.`); } }
  for (let g = 0; g < n; g++) {
    if (C.clima?.[g]) N[g].unshift({ k: 'clima', ...CLIMA[C.clima[g]], e: {} });
    let giri = 0; while (N[g].length < C.per[g] && giri++ < 60) {
      const x = caso(s), voce = s.cap > 0 && x < .24 * L.voci, vecchia = !voce && s.cap > 1 && g > 1 && x < .24 * L.voci + .12;
      if (voce && !N[g].some(z => z.k === 'voce')) { const V = VOCI.filter(v => libera(g, v.e)); if (!V.length) continue; const v = prendi(s, V), t = Object.keys(v.e)[0], q = v.e[t] * (1.2 + caso(s) * .6) * PASSO; N[g].push({ k: 'voce', q: v.q, t: v.t, e: v.e, p: 'Era solo una voce. Il prezzo si era già mosso: senza una causa vera torna indietro.' }); add(g, t, 'a', q, 'Una voce senza prove.'); add(g, t, 's', -q * .55, 'La voce non trova conferme: il prezzo torna indietro.'); add(g + 1, t, 's', -q * .45, 'La voce non trova conferme: il prezzo torna indietro.'); segna(g, v.e); continue; }
      if (vecchia) { const o = N[g - 2].find(z => z.k === 'fatto' && !z.rip); if (o && !N[g].some(z => z.k === 'vecchia')) { o.rip = 1; N[g].push({ k: 'vecchia', q: o.q, e: o.e, t: 'Se ne parla ancora: ' + o.t[0].toLowerCase() + o.t.slice(1), p: 'Notizia vecchia di due giorni: il prezzo si era già mosso allora.' }); continue; } }
      let F = FATTI.filter(v => (!v.c || v.c.includes(s.cap)) && !s.usate[chiave(v)] && libera(g, v.e)); if (s.cap === 0 && g === 0) F = F.filter(v => Object.keys(v.e).length === 1 && Object.values(v.e)[0] > 1); if (!F.length) F = FATTI.filter(v => (!v.c || v.c.includes(s.cap)) && !s.usate[chiave(v)] && Object.keys(v.e).every(t => A.includes(t) && !N[g].some(z => t in z.e || z.tt === t) && !s_ag(ag, g, t))); if (!F.length) F = FATTI.filter(v => (!v.c || v.c.includes(s.cap)) && libera(g, v.e)); if (!F.length) break;
      const v = prendi(s, F); s.usate[chiave(v)] = 1; N[g].push({ k: 'fatto', q: v.q, t: v.t, e: v.e, p: v.p }); spinta(g, v.e, v.p, L.apre); segna(g, v.e);
    }
    // una notizia che arriva a metà seduta: si legge il giorno dopo
    if (s.cap > 0 && g < 4 && caso(s) < .16) { const F = FATTI.filter(v => (!v.c || v.c.includes(s.cap)) && Object.keys(v.e).length === 1 && !s.usate[chiave(v)] && libera(g, v.e) && libera(g + 1, v.e)); if (F.length) { const v = prendi(s, F), t = Object.keys(v.e)[0], q = v.e[t] * PASSO; s.usate[chiave(v)] = 1; add(g, t, 's', q * .5, 'Notizia arrivata a metà seduta. ' + v.t); add(g + 1, t, 's', q * .5, v.p); if (N[g + 1].length < C.per[g + 1]) N[g + 1].push({ k: 'fatto', q: v.q, t: v.t, e: v.e, p: v.p, tardi: 1 }); segna(g, v.e); segna(g + 1, v.e); } }
  }
  // chi si stanca legge meno: l’ordine è mescolato, tranne il clima che è in prima pagina
  for (const x of N) x.sort((a, b) => (b.k === 'clima') - (a.k === 'clima')), x.forEach((z, i) => { delete z.rip; if (i && x.length > 2 && i === 1 && caso(s) < .5) [x[1], x[2]] = [x[2], x[1]]; });
  // la soffiata di Folli: il fatto accade davvero il giorno dopo
  s.sof = null; const gs = { 2: 2, 3: 3, 4: 1 }[s.cap]; if (gs !== undefined) { const G = A.filter(t => !occ[gs + 1].has(t) && !occ[gs].has(t)), t = G.length ? prendi(s, G) : prendi(s, A), su = caso(s) < .6; s.sof = { g: gs, t, su }; const v = (su ? 1 : -1) * 3.4 * PASSO; add(gs + 1, t, 'a', v * .6, su ? 'Un gruppo svizzero compra una parte dell’azienda.' : 'L’azienda perde il suo socio più ricco.'); add(gs + 1, t, 's', v * .4, su ? 'Un gruppo svizzero compra una parte dell’azienda.' : 'L’azienda perde il suo socio più ricco.'); }
  for (let g = 0; g < n; g++) for (const t of A) add(g, t, 's', gauss(s) * .009, '');
  s.g = 0; s.m = m; s.not = N; s.ag = ag; s.port = {}; s.graf = Object.fromEntries(A.map(t => [t, avvio(s, t)])); s.att = []; s.chiama = null; s.spiato = 0; s.inizio = s.soldi; s.obb = s.cap === 5 ? round(s.soldi * .94 / 1e5) * 1e5 : round(s.soldi * L.obb / 1e5) * 1e5; s.salto = 0; mattina(s);
}
const s_ag = (ag, g, t) => ag[g][t];
const dopo = (g, C) => (C.g[g] || 'Venerdì').split(' ')[0];
// i giorni prima del capitolo, per avere un grafico da guardare
function avvio(s, t) { const p = s.prezzi[t], a = [p]; for (let i = 0; i < 9; i++) a.unshift(a[0] * exp(-gauss(s) * .012 - CAP[s.cap].u[0] * .3)); return a; }
// ---- la mattina
export const forzeDi = s => max(1, (s.en >= 70 ? 4 : s.en >= 45 ? 3 : s.en >= 25 ? 2 : 1) + (s.ruolo >= 2 ? 1 : 0) - (s.af < 25 ? 1 : 0));
export const leggibili = s => s.en >= 55 ? 3 : s.en >= 32 ? 2 : 1;
export const lette = s => s.not[s.g].slice(0, leggibili(s));
function mattina(s) {
  const A = attivi(s), g = s.g; s.forze = s.fmax = forzeDi(s); s.mosso = []; s.ape = {}; s.div = 0;
  for (const t of A) { const v = s.m[g][t].filter(x => x[0] === 'a').reduce((a, x) => a + x[1], 0); s.ape[t] = s.prezzi[t]; if (v) { s.prezzi[t] *= exp(v); s.graf[t].push(s.prezzi[t]); } const c = s.ag[g][t]; if (c?.startsWith('cedola') && s.port[t]) { const d = +c.split(':')[1], q = s.port[t] * s.ape[t] * d; s.soldi += q; s.div += q; } }
  // chi telefona: dal secondo giorno, su un titolo per cui oggi c’è qualcosa da capire
  s.chiama = null; if (s.salto) return; if (s.sof?.g === g) { s.chiama = { chi: 'folli', t: s.sof.t }; return; }
  if (s.cap || g) { if (caso(s) < (s.cap ? .72 : 1)) { const L = lette(s).filter(x => ['fatto', 'voce', 'indizio'].includes(x.k)).flatMap(x => Object.keys(x.e)).filter(t => A.includes(t)), t = L.length && caso(s) < .85 ? prendi(s, L) : prendi(s, A), k = Object.keys(CLIENTI).slice(0, 1 + min(3, s.cap ? s.cap + 1 : g > 2 ? 1 : 0)); s.chiama = { chi: prendi(s, k), t }; } }
}
export const valore = s => T.reduce((a, t) => a + (s.port[t] || 0) * s.prezzi[t], 0), patrimonio = s => s.soldi + valore(s), beni = s => patrimonio(s) + CASE[s.casa].p + AUTO[s.auto].p * .5;
export function compra(s, t, fr) { if (s.forze < 1) return 0; const q = min(s.soldi, fr >= 1 ? s.soldi : patrimonio(s) * fr); if (q < 1000) return 0; s.soldi -= q; s.port[t] = (s.port[t] || 0) + q * (1 - COMM) / s.prezzi[t]; s.forze--; s.mosso.push(t); spia(s, t, 1); return q; }
export function vendi(s, t, fr) { if (s.forze < 1 || !s.port[t]) return 0; const n = s.port[t] * fr, q = n * s.prezzi[t] * (1 - COMM); s.port[t] -= n; if (fr >= 1) delete s.port[t]; s.soldi += q; s.forze--; s.mosso.push(t); spia(s, t, 0); return q; }
const spia = (s, t, su) => { if (s.sa_ === s.cap && s.sof?.t === t && s.sof.g === s.g && !!su === s.sof.su) s.spiato = 1; };
export function rispondi(s, r) { const c = s.chiama; if (!c) return; if (c.chi === 'folli') { if (r === 'ascolta') s.sa_ = s.cap; s.chiama = null; return; } if (r === 'no') s.fid[c.chi] = max(0, s.fid[c.chi] - .5); else if (s.forze > 0) { s.forze--; s.att.push({ chi: c.chi, t: c.t, r, p: s.prezzi[c.t], g: min(4, s.g + 1) }); } s.chiama = null; }
export const compenso = (s, k) => round((90e3 + 90e3 * s.cap) * (.6 + s.fid[k] * .3) / 1e4) * 1e4;
// ---- la seduta: restituisce che cosa è successo, titolo per titolo
export function seduta(s) {
  const g = s.g, o = []; for (const t of attivi(s)) { const M = s.m[g][t].filter(x => x[0] === 's'), v = M.reduce((a, x) => a + x[1], 0), da = s.prezzi[t]; s.prezzi[t] = round(da * exp(v) * 100) / 100; s.graf[t].push(s.prezzi[t]); const tot = s.m[g][t].reduce((a, x) => a + x[1], 0), c = s.m[g][t].filter(x => x[2] && abs(x[1]) > .004 && x[1] * (abs(tot) > .004 ? tot : 1) > 0).sort((a, b) => abs(b[1]) - abs(a[1]))[0]; o.push({ t, da, a: s.prezzi[t], v: exp(v) - 1, tot: s.prezzi[t] / s.ape[t] - 1, p: c?.[2] || 'Piccoli movimenti, senza una causa.' }); }
  // chi ha avuto un consiglio richiama
  s.esiti = []; for (const c of s.att.filter(x => x.g <= g)) { const v = s.prezzi[c.t] / c.p - 1, ok = c.r === 'tieni' ? v > -.01 : v < .01; s.date++; if (ok) { const q = compenso(s, c.chi); s.soldi += q; s.giuste++; s.fid[c.chi] = min(5, s.fid[c.chi] + .5); s.esiti.push({ ...c, ok, v, q }); } else { s.fid[c.chi] = max(0, s.fid[c.chi] - 1); s.esiti.push({ ...c, ok, v }); } } s.att = s.att.filter(x => x.g > g);
  s.ris = o; return o;
}
// ---- la sera
export const SPECIALI = { '0:3': 'compleanno', '1:2': 'tennis', '2:3': 'recita', '3:1': 'tennis', '3:3': 'compleanno', '4:2': 'recita', '5:2': 'compleanno' };
export function sere(s) {
  const sp = SPECIALI[s.cap + ':' + s.g], a = s.cap === 0 ? s.g : 9, lav = s.cap === 0 ? (s.g === 4 ? 'cena' : 'ufficio') : ['ufficio', 'corso', 'cena', 'corso', 'cena'][s.g], w = lav === 'corso' && s.corso >= 3 ? 'ufficio' : lav;
  return ['riposo', sp === 'compleanno' || sp === 'recita' ? sp : 'famiglia', ...(a > 0 ? [sp === 'tennis' ? 'tennis' : 'palestra'] : []), ...(a > 1 ? [w] : [])];
}
export const invitato = s => { const k = Object.keys(CLIENTI).slice(0, min(4, 2 + s.cap)); return k.sort((a, b) => s.fid[a] - s.fid[b])[0]; };
export const EFF = { riposo: { en: 24, af: 2 }, famiglia: { en: 7, af: 17, sa: 1 }, compleanno: { en: 5, af: 30 }, recita: { en: 5, af: 28 }, palestra: { en: -3, sa: 13 }, tennis: { en: -5, sa: 11 }, ufficio: { en: -20, sa: -5, af: -3 }, corso: { en: -11, sa: -1, af: -2 }, cena: { en: -13, sa: -4, af: -2 } };
export const paga = s => 200e3 + 150e3 * s.cap;
export function sera(s, k) {
  const L = LIVELLI[s.liv], e = EFF[k], sp = SPECIALI[s.cap + ':' + s.g], prima = { en: s.en, sa: s.sa, af: s.af }, o = { k, prima }; const usate = s.fmax - s.forze;
  if (k === 'ufficio') { o.soldi = paga(s); s.soldi += o.soldi; } if (k === 'corso') { s.corso++; o.corso = s.corso; } if (k === 'cena' || k === 'tennis') { const c = k === 'tennis' ? 'merlo' : invitato(s); s.fid[c] = min(5, s.fid[c] + 1); o.chi = c; }
  s.en -= (18 - 3 * s.auto + usate * 2.5) * L.stanca; s.sa -= 3.8 * L.stanca; s.af -= 6; s.en += e.en || 0; s.sa += e.sa || 0; s.af += e.af || 0; if ((sp === 'compleanno' || sp === 'recita') && k !== sp) { s.af -= 14; o.mancato = sp; }
  s.sa = lim(s.sa); s.af = lim(s.af); const tetto = 45 + s.sa * .55; s.en += (13 + 3.5 * s.casa) * (.6 + .4 * s.af / 100); s.en = lim(s.en, 0, tetto);
  if (s.en < 9 || s.sa < 14) { o.malore = 1; s.malori++; s.salto = 1; s.en = 55; s.sa = min(100, s.sa + 18); o.costo = min(s.soldi, round(patrimonio(s) * .03 / 1e4) * 1e4); s.soldi -= o.costo; }
  o.ora = { en: s.en, sa: s.sa, af: s.af }; s.nott = o; return o;
}
// il giorno dopo; se chi gioca è in ospedale la giornata passa senza potere fare niente. Restituisce 'giorno' | 'malato' | 'fine'
export function domani(s) { if (s.g >= 4) { s.salto = 0; return 'fine'; } s.g++; const m = s.salto; mattina(s); s.salto = 0; if (m) { s.chiama = null; s.forze = 0; return 'malato'; } return 'giorno'; }
// ---- la fine del capitolo: si vende tutto, si fanno i conti
export const provvigioni = s => round(Object.keys(CLIENTI).slice(0, min(4, 2 + s.cap)).reduce((a, k) => a + s.fid[k], 0) * (28e3 + 22e3 * s.cap) / 1e4) * 1e4;
export function chiudi(s) {
  const v = valore(s); s.soldi += v * (1 - COMM); s.port = {}; const r = { cap: s.cap, inizio: s.inizio, borsa: 0, prov: provvigioni(s), spese: round((250e3 + 200e3 * s.cap) * (1 + .3 * s.casa) / 1e4) * 1e4 }; s.soldi += r.prov; s.soldi = max(0, s.soldi - r.spese);
  if (s.spiato && caso(s) < .55) { r.scoperto = 1; r.multa = round(s.soldi * .35 / 1e4) * 1e4; s.soldi -= r.multa; s.lettere++; s.spie++; for (const k in s.fid) s.fid[k] = 0; } else if (s.spiato) r.liscia = 1; s.spiato = 0;
  r.fine = s.soldi; r.obb = s.obb; r.ok = s.soldi >= s.obb; if (r.ok) { r.sale = s.ruolo < 3 && s.cap !== 5 && (s.cap !== 0 || 1) ? (s.promo = (s.promo || 0) + 1, s.promo === 1 || s.promo === 3 || s.promo === 4) : false; if (r.sale) s.ruolo++; if (s.lettere && !r.scoperto) s.lettere -= .5; } else s.lettere++;
  r.lettere = s.lettere; s.storia.push(r); s.ult = r; const L = LIVELLI[s.liv];
  if (s.spie > 1) s.esce = 'scandalo'; else if (s.lettere >= L.lettere) s.esce = r.scoperto ? 'scandalo' : 'licenza'; else if (s.cap === 5) s.esce = giudizio(s); return r;
}
export const giudizio = s => { const ricco = beni(s) >= LIVELLI[s.liv].meta, sa = s.sa >= 40, af = s.af >= 40; return ricco ? (sa && af ? 'socio' : sa ? 'solo' : 'malato') : sa && af ? 'serena' : 'daccapo'; };
// ---- fra un capitolo e l’altro: una cosa sola
export const offerte = s => [['casa', CASE[s.casa + 1]], ['auto', AUTO[s.auto + 1]], ['vacanza', { n: 'Due settimane al mare', p: round(max(4e5, s.soldi * .05) / 1e5) * 1e5, d: 'Con la famiglia: tornano energia, salute e affetti.' }]].filter(x => x[1]);
export function spendi(s, k) { const o = offerte(s).find(x => x[0] === k); if (!o || o[1].p > s.soldi * .75) return 0; s.soldi -= o[1].p; if (k === 'vacanza') { s.sa = lim(s.sa + 22); s.af = lim(s.af + 22); s.en = 100; } else s[k]++; return 1; }
export function avanti(s) { s.cap++; s.en = lim(s.en + 34, 0, 45 + s.sa * .55); s.sa = lim(s.sa + (60 - s.sa) * .25); s.af = lim(s.af + (55 - s.af) * .25); apri(s); }
// quanto si capisce di una notizia dopo i corsi: 1 quali titoli tocca, 2 se è una voce o una cosa vecchia, 3 quanto è forte
export const sapere = s => max(s.corso, LIVELLI[s.liv].aiuto);
