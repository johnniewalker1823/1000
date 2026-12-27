// La vita dai 9 ai 18 anni: anni, allenamenti, partite, fatti, scelte, finali. Solo logica.
import * as Z from './scene.js'; import { semi, cl } from './campo.js'; const { min, max, round, floor } = Math;
export const ANNI = [9, 10, 11, 12, 13, 14, 15, 16, 17, 18];
// che cosa succede ogni anno, in ordine. e fatto · a allenamento · p partita [avversaria, forza, chi guarda] · c il corpo
export const PROGRAMMA = {
  9: [['e', 'campetto'], ['a', 'dosare'], ['p', 'amici', -.5, ['nonno']], ['e', 'compagno'], ['a', 'muro'], ['p', 'oratorio', -.3, ['nonno', 'mamma']]],
  10: [['e', 'barsotti'], ['a', 'triangolo'], ['p', 'aurora', -.3, ['nonno', 'papa']], ['e', 'compiti'], ['p', 'virtus', -.1, ['nonno', 'papa']], ['p', 'montelago', 0, ['nonno', 'mamma']]],
  11: [['e', 'rete'], ['a', 'smarca'], ['p', 'aurora', -.2, ['papa', 'nonno']], ['p', 'rocca', -.2, ['papa', 'nonno']], ['e', 'errore'], ['p', 'montelago', .1, ['papa', 'irma']], ['e', 'valenti']],
  12: [['a', 'lancio'], ['p', 'aurora', -.1, ['nonno', 'mamma']], ['p', 'rocca', 0, ['nonno', 'irma']], ['e', 'provino'], ['a', 'giro'], ['p', 'prova', .1, ['irma', 'elena']], ['e', 'esito']],
  13: [['e', 'corpo'], ['a', 'leggi'], ['p', 'virtus', .1, ['papa', 'elena']], ['e', 'casa'], ['p', 'portovento', .15, ['irma', 'nonno']], ['p', 'rocca', .1, ['mamma', 'nonno']]],
  14: [['e', 'panchina'], ['a', 'spazio'], ['p', 'rocca', .1, ['elena', 'nonno']], ['e', 'scuola'], ['p', 'valserena', .2, ['irma', 'papa']], ['p', 'virtus', .15, ['mamma', 'nonno']]],
  15: [['a', 'tre'], ['p', 'portovento', .15, ['irma', 'mamma']], ['e', 'ginocchio'], ['p', 'aurora', .2, ['nonno', 'elena']], ['p', 'rocca', .2, ['nonno', 'papa']], ['e', 'nonno']],
  16: [['e', 'serpieri'], ['a', 'mira'], ['p', 'virtus', .25, ['serpieri', 'irma']], ['e', 'fascia'], ['p', 'valserena', .3, ['irma', 'papa']], ['p', 'portovento', .3, ['serpieri', 'mamma']]],
  17: [['e', 'lista'], ['p', 'rocca', .3, ['irma', 'serpieri']], ['e', 'maturita'], ['p', 'portovento', .35, ['elena', 'nonno']], ['p', 'valserena', .35, ['irma', 'papa']]],
  18: [['e', 'ultima'], ['p', 'finale', .4, ['irma', 'nonno', 'mamma', 'papa']], ['e', 'strade']],
};
// Le risposte di ogni fatto: che cosa muovono. amico, mister, scuola, casa, fretta (papà che grida), agente, male (il ginocchio), piccoli (insegnare), quaderno (guardare)
export const FATTI = {
  campetto: [{ amico: 1 }, { nonno: 1 }], compagno: [{ amico: 1, piccoli: 1 }, { amico: -1, mister: 0 }, { quaderno: 1 }], barsotti: [{ mister: 1 }, { mister: -1, amico: 1 }], compiti: [{ scuola: 1 }, { scuola: -1, amico: 1 }],
  rete: [{ fretta: -2, casa: 1 }, { fretta: 0, casa: -1 }, { fretta: -1, nonno: 1 }], errore: [{ amico: 1, piccoli: 1 }, { amico: -1 }, { mister: 1, quaderno: 1 }], valenti: [{ rivale: 1 }, { rivale: -1 }],
  provino: [{ amico: 1 }, { amico: -1 }], esitono: [{ mister: 1, quaderno: 1 }, { amico: 1 }], listano: [{ quaderno: 1 }, { casa: 1 }], esito: [{ via: 1, amico: -1 }, { via: 0, amico: 1 }], corpog: [{ quaderno: 1 }, { mister: 1 }, { male: 1 }], corpo: [{ quaderno: 1 }, { mister: 1 }, { male: 1 }], casa: [{ casa: 1 }, { casa: -1 }],
  panchina: [{ mister: 1, quaderno: 1 }, { mister: -1 }, { amico: 1, piccoli: 1 }], scuola: [{ scuola: 1, mister: 0 }, { scuola: -1, mister: 1 }], ginocchio: [{ fermo: 1, casa: 1 }, { male: 2, mister: 1 }], nonno: [{ nonno: 1, piccoli: 1 }, { nonno: -1 }],
  serpieri: [{ agente: 1 }, { casa: 1 }, { quaderno: 1 }], fascia: [{ piccoli: 2 }, { mister: 1 }], lista: [{ amico: 1 }, { rivale: 1 }], maturita: [{ scuola: 2, mister: -1 }, { scuola: 0, mister: 1 }], ultima: [{ amico: 1 }, { nonno: 1 }],
};
// la telefonata e la lista dipendono da come si è giocato davvero
export function fatto(v, id) { const [a] = SOGLIE[v.liv]; if (id === 'esito') return (v.par.at(-1)?.m ?? 0) >= a ? id : 'esitono'; if (id === 'lista') return valore(v) >= a ? id : 'listano'; if (id === 'corpo' && v.cresce === 'presto') return 'corpog'; return id; }
export const SQUADRA = v => v.via ? 'montelago' : 'sanrocco';
export function nuova({ liv = 1, sesso = 'm', aspetto = 0, seme = 1 } = {}) { return { liv, sesso, aspetto, seme, eta: 9, i: 0, f: { amico: 0, mister: 0, scuola: 0, casa: 0, nonno: 0, rivale: 0, agente: 0, male: 0, piccoli: 0, quaderno: 0, fretta: 0, via: 0, fermo: 0 }, cresce: semi(seme)() < .6 ? 'tardi' : 'presto', ruolo: 'mezzo', prova: { difesa: [], mezzo: [], fascia: [], punta: [] }, V: [], es: {}, storia: [], par: [], dette: [] }; }
export const tappa = v => PROGRAMMA[v.eta]?.[v.i] || null;
export function avanti(v) { v.i++; if (v.i >= PROGRAMMA[v.eta].length) { if (v.eta < 18) { v.eta++; v.i = 0; return 'anno'; } } return null; }
// una risposta cambia le cose; quelle che si vedono in campo le dice effetti()
export function scegli(v, id, k) { const r = FATTI[id][k], base = id.replace(/^(esito|lista)no$/, '$1').replace('corpog', 'corpo'); if (r) for (const q in r) v.f[q] = cl((v.f[q] || 0) + r[q], -3, 4); v.storia.push([v.eta, base, k]); }
export const haScelto = (v, id) => v.storia.find(x => x[1] === id)?.[2];
// ---- che cosa cambia in campo. Ogni effetto ha la sua frase (x.nome)
export function effetti(v, chi = []) { const f = v.f, O = []; if (f.amico >= 2) O.push('cerca'); if (f.amico <= -1) O.push('ignora'); if (f.fretta > -1 && chi.includes('papa') && v.eta >= 10) O.push('grida'); if (f.mister >= 2) O.push('fiducia'); if (f.mister <= -1) O.push('panca'); if (f.scuola <= -1 && v.eta >= 13) O.push('stanco'); if (f.male >= 2 && v.eta >= 15) O.push('male'); if (v.eta >= 12 && v.cresce === 'tardi' && v.eta <= 15) O.push('piccolo'); if (v.cresce === 'presto' && v.eta >= 11 && v.eta <= 14) O.push('grande'); if (chi.includes('nonno') && f.nonno >= 1) O.push('nonno'); return O; }
export function condizioni(v, chi = []) { const E = effetti(v, chi), h = k => E.includes(k); return { cerca: h('cerca') ? 1.6 : h('ignora') ? .3 : 1, duro: 1, pensa: h('grida') ? 1.7 : h('nonno') ? .8 : 1, lento: (h('stanco') ? .95 : 1) * (h('male') ? .92 : 1), quante: 7 + (h('fiducia') ? 1 : 0) - (h('panca') ? 2 : 0) }; }
// ---- la partita: una fila di azioni, col minuto. Il resto del tempo lo giocano gli altri
export function partita(v, avv, forza, chi, o = {}) {
  const r = semi(v.seme * 31 + v.eta * 977 + v.i * 53 + (o.n || 0) * 7919), R = Z.RUOLI[o.ruolo || v.ruolo], c = condizioni(v, chi), n = o.quante || c.quante, F = Z.C_regole(v.eta), dur = F.tempi * F.min, L = [], K = Object.keys(R), libero = v.eta <= 12 && !o.ruolo; let prima = null, sc = r() < .5 ? 'uno' : 'linea';
  for (let k = 0; k < n; k++) { let t; if (libero && v.eta <= 11) { const T = ['palla', 'fascia', 'limite', 'dietro', 'ricevi', 'uno', 'linea', 'contro']; t = T[(floor(r() * 3) + k * 3 + v.i) % T.length]; } else { let s = K.reduce((a, q) => a + R[q], 0) * r(); for (const q of K) if ((s -= R[q]) <= 0) { t = q; break; } } if (t === prima) t = K[(K.indexOf(t) + 1 + floor(r() * (K.length - 1))) % K.length]; if (k === 2 && !L.some(x => Z.DIF.includes(x.t))) t = sc; if (k === n - 1 && Z.DIF.includes(t)) t = R.limite ? 'limite' : R.ricevi ? 'ricevi' : 'palla'; if (t === 'punizione' && v.eta < 12) t = 'limite'; prima = t; const m = max(1, round((k + .25 + r() * .6) / n * dur)); L.push({ t, m, s: floor(r() * 1e9) }); }
  return { avv, forza, chi, dur, L, k: 0, gol: [0, 0], esiti: [], minuto: 0, tra: r() * 1e9 | 0 };
}
// opzioni per costruire un’azione di questa partita
export function perScena(v, P, x) { const c = condizioni(v, P.chi); return { eta: v.eta, seme: x.s, liv: v.liv, forza: P.forza, ruolo: v.ruolo, cresce: v.cresce, cerca: c.cerca, lento: c.lento, alta: v.eta >= 11 && !!v.es.lancio || P.libera, effetto: !!v.es.giro || P.libera, duro: c.duro }; }
// i minuti fra un’azione e l’altra: le due squadre segnano secondo la loro forza
export function frattanto(v, P, a) { const r = semi(P.tra + P.k * 131), dt = max(0, a - P.minuto) / P.dur, q = [-.45, 0, .3][v.liv] + P.forza * .7, G = []; for (const t of [0, 1]) if (r() < dt * (t ? .75 + q * .7 : .72 - q * .35)) { P.gol[t]++; G.push([t, round(P.minuto + (a - P.minuto) * r())]); } P.minuto = a; return G; }
export function registra(v, P, tipo, e, V, rigore) { const x = P.L[P.k]; if (e === 'gol') P.gol[0]++; if (e === 'subito') P.gol[1]++; if (e === 'fallomio' && rigore) P.gol[1]++; P.esiti.push({ t: tipo, e, v: +V.v.toFixed(3), s: V.scelte === undefined ? null : +V.scelte.toFixed(2), c: V.corse ?? null, d: V.difesa ?? null, io: V.io || 0 }); const R = { uno: 'difesa', linea: 'difesa', rientro: 'difesa', uscita: 'difesa', palla: 'mezzo', ricevi: 'mezzo', fascia: 'fascia', contro: 'fascia', dietro: 'punta', limite: 'punta' }[tipo]; if (R) v.prova[R].push(+V.v.toFixed(2)); P.k++; }
export const media = L => L.length ? L.reduce((a, b) => a + b, 0) / L.length : null;
export function chiudi(v, P) { const m = media(P.esiti.map(x => x.v)) ?? .4, s = media(P.esiti.filter(x => x.s !== null).map(x => x.s)), c = media(P.esiti.filter(x => x.c !== null).map(x => x.c)), d = media(P.esiti.filter(x => x.d !== null).map(x => x.d)); const O = { eta: v.eta, avv: P.avv, gol: P.gol, m: +m.toFixed(3), s, c, d, miei: P.esiti.filter(x => x.io).length, chi: P.chi }; v.par.push(O); v.V.push(O.m); return O; }
// il quaderno di chi osserva: fino a tre cose viste davvero in questa partita
export function appunti(P, O) { const L = []; if (O.s !== null) L.push(O.s > .74 ? 'q.scelte3' : O.s > .52 ? 'q.scelte2' : 'q.scelte1'); if (O.c !== null) L.push(O.c > .6 ? 'q.corse3' : O.c > .3 ? 'q.corse2' : 'q.corse1'); if (O.d !== null) L.push(O.d > .68 ? 'q.difesa3' : O.d > .4 ? 'q.difesa2' : 'q.difesa1'); if (P.esiti.some(x => x.e === 'fuorigioco')) L.push('q.fg'); if (O.miei > 1) L.push('q.gol'); return L.slice(0, 3); }
// il ruolo scoperto: quello in cui le azioni sono andate meglio (con abbastanza prove)
export function ruoloScoperto(v) { const L = Object.entries(v.prova).map(([k, a]) => [k, a.length >= 3 ? media(a) + ({ difesa: -.06, mezzo: .04, fascia: 0, punta: .02 })[k] : 0]).sort((a, b) => b[1] - a[1]); return L.map(x => x[0]); }
// ---- quanto vale chi gioca: contano gli ultimi anni
export function valore(v) { const L = v.par; let s = 0, w = 0; for (const p of L) { const k = p.eta < 12 ? .4 : p.eta < 15 ? 1 : 1.8; s += p.m * k; w += k; } return w ? s / w : 0; }
export const SOGLIE = [[.53, .60], [.545, .61], [.555, .625]];
// le strade aperte a diciott’anni
export const FINALI = ['prima', 'provincia', 'studio', 'piccoli', 'quaderno', 'campetto', 'mani', 'valigie'];
export function strade(v) { const f = v.f, q = valore(v), [a, b] = SOGLIE[v.liv], O = [], fresco = v.par.slice(-4), s = media(fresco.filter(x => x.s !== null).map(x => x.s)) ?? 0; if (q >= b && f.male < 2) O.push('prima'); if (q >= a) O.push('provincia'); if (f.agente >= 1) O.push('valigie'); if (f.scuola >= 1) O.push('studio'); if (f.male >= 2) O.push('mani'); if (f.quaderno >= 2 || s > .78) O.push('quaderno'); if (f.piccoli >= 2) O.push('piccoli'); if (f.amico >= 1 || !O.length) O.push('campetto'); return O.length > 1 ? O : [...new Set([...O, 'campetto', 'studio'])].slice(0, 2); }
export function stelle(v, fine) { const q = valore(v), [a, b] = SOGLIE[v.liv]; return q >= b ? 3 : q >= a ? 2 : q >= a - .09 ? 1 : 0; }
