// La vita di chi studia: settimana, fatica, voglia, soldi, scuola, amicizie, eventi, esami e strade finali. Solo logica: le parole stanno in testi.js, le prove in prove.js.
import { BRANI } from './repertorio.js';
import { crea, sale, semi, cl, TIPI, DOTE, PESO, ORDINE } from './prove.js';
const { max, min, round, floor } = Math;
export const GIORNI = 6, GARE = [12, 15, 17, 19], ESAMI = [10, 14, 20], PERS = ['maestro', 'emma', 'tobia', 'livia', 'bruna', 'casa'];
const MAESTRI = { piano: 'brandi', violino: 'salis', tromba: 'ferrante' }; export const PRIMO = V => MAESTRI[V.str];
// attività: da che età, che cosa cambia ogni volta, quali prove prepara
export const ATT = {
  tecnica: [6, 'fatica+9 voglia-3 mano+4', { scala: 1 }], brano: [6, 'fatica+8 voglia-1 cuore+3', { espressione: .5 }], solfeggio: [6, 'fatica+6 voglia-3 tempo+2 orecchio+2 occhio+3', { ritmo: 1, orecchio: 1, lettura: 1 }],
  insieme: [8, 'fatica+6 voglia+3 tempo+2 orecchio+2 amici+.5', { espressione: 1, ritmo: .5, orecchio: .5 }], scuola: [6, 'scuola+10 fatica+6 voglia-2', {}], amici: [6, 'voglia+9 fatica-3 amici+.6', {}], casa: [6, 'fatica-17 voglia+4 casa+.6', {}],
  bottega: [11, 'bruna+1 voglia+4 fatica+3 orecchio+1', {}], piccoli: [16, 'soldi+7 cuore+3 maestro+.5 fatica+5 voglia+1', { espressione: .5 }], serate: [16, 'soldi+12 fatica+10 voglia+2 tempo+3 tobia+.4 scuola-3', { ritmo: .5 }],
};
// eventi: età da, a, condizione, effetti di ogni scelta, chi c'è, luogo. «!x» ricorda x, «frasi+2» studia il brano, «prova+1» aiuta la prossima prova
const EV = {
  finestra: [6, 9, 0, ['voglia+10 fatica-4 amici+1', 'frasi+2 mano+3 fatica+4'], 'tobia', 'aula'], nonna1: [6, 8, 0, ['casa+1 cuore+4 voglia+6 !nonna', 'casa+1 orecchio+4 voglia+7 !nonna !canta'], 'nonna', 'casa'],
  emma1: [7, 7, 0, ['emma+2 voglia+6', 'emma+2 tempo+3 voglia+5'], 'emma', 'corridoio'], gerardo1: [7, 10, 0, ['!chiave frasi+2 voglia+3', '!chiave cuore+4 voglia+4'], 'gerardo', 'corridoio'],
  vicino: [7, 10, 0, ['mano+3 voglia-3', 'frasi+2 voglia+5 casa+.5'], 'papa', 'casa'], tobia1: [8, 8, 0, ['tobia+2 tempo+5 scuola-4', 'scuola+3 tempo+2 tobia+1'], 'tobia', 'aula'],
  strumento: [9, 13, 0, ['soldi-9 bruna+2 mano+4 voglia+5', 'soldi-24 mano+7 voglia+9 !nuovo', 'soldi+3 orecchio+5 voglia-4'], 'papa', 'casa'], livia1: [9, 9, 0, ['livia+2 mano+4', 'frasi+4 fatica+12 voglia-4 !rivale'], 'livia', 'aula'],
  dino1: [8, 11, 0, ['casa+1 frasi+2 voglia+5', 'casa-1 frasi+1 !dinofoglio'], 'dino', 'casa'], quinti1: [9, 12, 0, ['orecchio+5 voglia+2 !onesto', 'orecchio+1 livia+.5 voglia-2'], 'quinti', 'aula'],
  pane: [9, 13, 0, ['casa+2 !pane soldi+5 fatica+6 tempo+2', 'frasi+2 casa+.5'], 'mamma', 'forno'], coro: [9, 13, 0, ['casa+1 cuore+5 occhio+3 fatica+4 !accompagna', 'fatica-5'], 'nonna', 'chiesa'], scherzo: [9, 13, 0, ['tobia+1.5 voglia+7 tempo+2', 'tobia-.5 maestro+1'], 'tobia', 'aula'],
  convitto: [11, 11, 0, ['amici+1.5 voglia+6', 'casa+2 voglia+4 emma+1', 'tempo+6 voglia+2'], 'emma', 'camera'], notte: [11, 14, 0, ['amici+1.5 voglia+9 fatica+8', 'fatica-14 scuola+3'], 'tobia', 'camera'], emma2: [10, 14, 0, ['emma+2 frasi+2 fatica+6', 'emma+.5 fatica-4'], 'emma', 'camera'],
  bruna1: [11, 14, 0, ['bruna+2 orecchio+5 voglia+4', 'bruna+3 voglia+3 !legno'], 'bruna', 'bottega'], livia2: [11, 15, 0, ['livia+2.5 voglia+4', 'frasi+2 livia+.5'], 'livia', 'corridoio'], calcio: [10, 13, 0, ['amici+1.5 voglia+9 mano-3', 'tobia+1.5 tempo+4 voglia+6'], 'tobia', 'cortile'],
  gruppo: [12, 16, 0, ['tobia+2.5 !banda voglia+10 soldi+3 fatica+6', 'frasi+4 tobia-.5 voglia-3'], 'tobia', 'piazza'], quinti2: [12, 15, 0, ['!autore orecchio+4 voglia+7', 'voglia-2'], 'quinti', 'aula'], papa1: [11, 15, 0, ['casa+2 voglia+10', 'casa+.5 voglia+2'], 'papa', 'autobus'],
  cuffie: [12, 16, 0, ['!autore emma+1.5 orecchio+6 voglia+5 fatica+5', 'scuola+4 emma-.3'], 'emma', 'camera'], neve: [11, 17, 0, ['cuore+6 voglia+6 amici+.5', 'fatica-9'], 'emma', 'sala'], sonno: [12, 17, V => V.fatica > 45, ['scuola+8 fatica-4', 'emma+1 scuola+4'], 'emma', 'aula'], spartito: [12, 18, 0, ['!autore occhio+5 cuore+3 voglia+4', 'orecchio+3 maestro+1 occhio+3'], 'quinti', 'biblioteca'],
  maestro: [14, 14, 0, ['=valsecchi mano+4', '=lauri tempo+4 !orchestra', '=primo voglia+5 maestro+1'], 'nuovi', 'sala'], tobia2: [14, 17, 0, ['tobia+2.5 voglia+4 fatica+4', 'tobia+2 voglia+3'], 'tobia', 'cortile'], emma3: [14, 18, 0, ['emma+2.5 cuore+3 voglia+3', 'emma-1.5 frasi+2 mano+4 fatica+6'], 'emma', 'sala'],
  alex1: [15, 18, 0, ['!alex voglia+11 fatica+2', 'cuore+3 voglia+2'], 'alex', 'sala'], alex2: [16, 19, V => V.flag.alex, ['voglia+11 fatica+8 !alexsi', 'cuore+5 voglia+4 !alexsi'], 'alex', 'piazza'], dino2: [13, 17, 0, ['casa+2 !dino cuore+3 voglia+4 !insegna', 'casa+.5 tempo+2'], 'dino', 'casa'],
  bruna2: [14, 18, 0, ['bruna+3.5 !legno voglia+6 fatica+4', 'frasi+2'], 'bruna', 'bottega'], livia3: [14, 18, 0, ['livia+3 orecchio+3 voglia+4', 'livia-1 maestro+.5'], 'livia', 'sala'], paura: [13, 20, 0, ['cuore+4 voglia+5 fatica-6', 'frasi+4 fatica+16', 'casa+1.5 voglia+6 fatica-5'], 'gerardo', 'corridoio'],
  borsa: [15, 18, V => V.scuola >= 50, ['!borsa soldi+26 maestro+.5', 'tobia+3 voglia+5'], 'quinti', 'aula'], matrimonio: [16, 19, 0, ['soldi+14 fatica+13 voglia+4 !banda', 'fatica-12 voglia+3'], 'tobia', 'collina'], nonna2: [15, 19, V => V.flag.nonna, ['casa+2.5 cuore+6 voglia+7', 'casa+1 voglia+3'], 'nonna', 'casa'],
  viaggio: [15, 19, 0, ['livia+2 voglia+6 !orchestra', 'tobia+2 tempo+4 voglia+7 !orchestra'], 'tobia', 'treno'], forno2: [15, 19, 0, ['casa+3 !pane fatica+16 soldi+9', 'casa+1 amici+1 voglia+3'], 'mamma', 'forno'], critica: [15, 19, 0, ['maestro+1 cuore+6', 'emma+1 voglia+7'], 'emma', 'corridoio'],
  vecchio: [16, 19, 0, ['maestro+2 cuore+4 voglia+7', 'maestro+1 voglia+4'], 'primo', 'sala'], emma4: [16, 19, V => V.rel.emma >= 3, ['!quartetto emma+2.5 cuore+4 orecchio+3 fatica+6', 'emma-.5 fatica-6'], 'emma', 'sala'], tobia3: [16, 19, V => V.rel.tobia >= 3, ['!banda tobia+2.5 orecchio+4 voglia+8 fatica+6', 'tobia+1 voglia+6'], 'tobia', 'piazza'],
  bruna3: [16, 19, V => V.rel.bruna >= 4, ['bruna+3 !legno voglia+5', 'bruna+.5 voglia+3'], 'bruna', 'bottega'], piccoli1: [15, 19, 0, ['!insegna cuore+4 voglia+6', '!insegna maestro+1 occhio+3 voglia+4'], 'sara', 'sala'], scienze: [16, 19, V => V.scuola >= 45, ['!studi scuola+8 orecchio+2', 'voglia+6'], 'prof', 'aula'],
  livia4: [17, 19, 0, ['livia+3 voglia+3', 'livia+1'], 'livia', 'autobus'], radio: [16, 19, 0, ['cuore+5 voglia+7', 'emma+2 voglia+8'], 'emma', 'sala'], polso: [13, 19, V => V.fatica > 55, ['fatica-28 orecchio+3 voglia-2', 'frasi+2 fatica+14 mano-3'], 'maestro', 'corridoio'], chiave: [18, 20, V => V.flag.chiave, ['voglia+7 cuore+3', 'voglia+6 !insegna'], 'gerardo', 'corridoio'],
  papa2: [13, 20, 0, ['casa+2 voglia+7', 'casa+1 cuore+3'], 'papa', 'sala'], leggio: [15, 19, 0, ['!orchestra mano+3 cuore+3 fatica+5', '!orchestra tempo+4 orecchio+4'], 'lauri', 'sala'],
  gara: [0, 0, 0, ['soldi-6 !gara', 'voglia+3 fatica-4 orecchio+2'], 'livia', 'atrio'], basta: [0, 0, 0, ['voglia+34 maestro+1 fatica-8', 'pausa voglia+48 fatica-40 !pausa', '!smette'], 'maestro', 'corridoio'], fermo: [0, 0, 0, ['pausa fatica-70 voglia+8 casa+1 mano-6', 'pausa fatica-52 occhio+7 orecchio+5 mano-5'], 'mamma', 'casa'],
  pagella: [0, 0, 0, ['emma+1 scuola+24 fatica+4', 'scuola+27 fatica+13'], 'mamma', 'casa'], retta: [0, 0, 0, ['soldi+24 fatica+16 casa+1', 'soldi+13 voglia-6'], 'papa', 'casa'],
};
export const EVENTI = Object.fromEntries(Object.entries(EV).map(([id, [da, a, se, eff, chi, luogo]]) => [id, { id, da, a, se, eff, chi, luogo }]));
const FISSI = { '7.0': 'emma1', '8.0': 'tobia1', '9.0': 'livia1', '11.0': 'convitto', '14.0': 'maestro' };

export function nuova(str, seme, liv = 'medio', aspetto = {}) {
  const r = semi(seme), l = { facile: 2, medio: 5, difficile: 14 }[liv] || 5, d = Object.keys(DOTE).filter(k => k !== 'brano').map(k => DOTE[k]), doti = {}; for (const k of d) doti[k] = round((r() * .6 - .3) * 100) / 100;
  return { str, seme, liv, ...aspetto, anno: 6, meta: 1, turno: 0, doti, liv0: l, livelli: Object.fromEntries([...TIPI, 'brano'].map(t => [t, { l: t === 'brano' ? l + 3 : l }])), fatica: 12, voglia: 70, soldi: 36, scuola: 58, rel: { maestro: 1, emma: 0, tobia: 0, livia: 0, bruna: 0, casa: 2 }, flag: {}, conta: {}, visti: [], ag: ['brano', 'tecnica', 'scuola', 'amici', 'solfeggio', 'casa'], prep: {}, prova: 0, maestro: PRIMO({ str }), pezzo: null, frasi: [], suonati: [], voti: [], premi: 0, esami: {}, compito: 'scala', ultimi: [], pause: 0 };
}
const rnd = (V, k) => semi(V.seme * 31 + V.turno * 977 + k * 7919);
export const eta = V => V.anno, disponibili = V => Object.keys(ATT).filter(a => ATT[a][0] <= V.anno);
// tre brani fra cui scegliere, vicini a ciò che si sa fare
export function proposte(V) { const l = V.livelli.brano.l + 5, L = ORDINE.filter(b => !V.suonati.includes(b)), D = L.sort((a, b) => Math.abs(PESO[a] - l) - Math.abs(PESO[b] - l)).slice(0, 3); return D.sort((a, b) => PESO[a] - PESO[b]); }
export function prendi(V, id) { V.pezzo = id; V.frasi = BRANI.find(b => b.id === id).frasi.map(() => 0); }
const limiti = V => { V.fatica = cl(V.fatica, 0, 100); V.voglia = cl(V.voglia, 0, 100); V.scuola = cl(V.scuola, 0, 100); V.soldi = min(120, V.soldi); for (const k in V.doti) V.doti[k] = cl(V.doti[k], -.4, 1); for (const k in V.rel) V.rel[k] = cl(V.rel[k], -3, 14); };
export function studiaBrano(V, n) { for (; n > 0; n--) { let j = -1; V.frasi.forEach((f, i) => { if (f < 2 && (j < 0 || f < V.frasi[j])) j = i; }); if (j < 0) return; V.frasi[j]++; } }
export function applica(V, s, r = rnd(V, 3)) {
  const dur = { facile: .88, medio: 1, difficile: 1.12 }[V.liv] || 1;
  for (const x of s.split(' ')) { if (!x) continue; if (x[0] === '!') { const k = x.slice(1); V.flag[k] = (V.flag[k] || 0) + 1; continue; } if (x[0] === '=') { if (x !== '=primo') { V.maestro = x.slice(1); V.rel.maestro = 1; V.flag.cambio = 1; } continue; } if (x === 'pausa') { V.saltaLezione = 1; V.pause++; continue; }
    const [, k, v] = x.match(/^([a-z]+)([+-][\d.]+)$/), n = +v; if (k === 'frasi') studiaBrano(V, n); else if (k === 'amici') { const c = r.di(V.anno < 9 ? ['emma', 'tobia'] : ['emma', 'tobia', 'livia']); V.rel[c] += n; } else if (k in V.doti) V.doti[k] += n / 100; else if (k in V.rel) V.rel[k] += n; else if (k === 'fatica') V.fatica += n > 0 ? n * dur : n; else if (k === 'voglia' && n > 0 && n > 3) V.voglia += n * .8; else V[k] += n; }
  limiti(V);
}
// una settimana, un giorno alla volta: ritorna che cosa è cambiato
export function giorno(V, a) { const p = { fatica: V.fatica, voglia: V.voglia, soldi: V.soldi, scuola: V.scuola }; applica(V, ATT[a][1], rnd(V, V.gg = (V.gg || 0) + 1)); if (a === 'brano') studiaBrano(V, 2); for (const t in ATT[a][2]) V.prep[t] = (V.prep[t] || 0) + ATT[a][2][t]; V.conta[a] = (V.conta[a] || 0) + 1; return { fatica: round(V.fatica - p.fatica), voglia: round(V.voglia - p.voglia), soldi: round(V.soldi - p.soldi), scuola: round(V.scuola - p.scuola) }; }
export function chiudi(V) { V.fatica -= 12; V.voglia -= 14; V.scuola -= V.anno < 11 ? 9 : 11; V.soldi += V.anno < 11 ? 0 : V.esami[14] === 0 ? 0 : -3; const st = V.ag.filter(a => ['tecnica', 'brano', 'solfeggio', 'insieme'].includes(a)).length; if (!st) { for (const k in V.doti) V.doti[k] -= .04; V.rel.maestro -= .6; } V.ore = (V.ore || 0) + st; limiti(V); }
export function evento(V) {
  const F = V.flag, C = V.conta, ok = id => !V.visti.includes(id), da = (k, n) => V.turno - (C['ult_' + k] ?? -99) >= n; if (V.fatica >= 88 && da('fermo', 9)) return 'fermo'; if (V.voglia <= 6 && da('basta', 3)) return 'basta'; if (V.soldi < 0 && da('retta', 4)) return 'retta'; if (V.scuola < 14 && da('pagella', 4)) return 'pagella';
  if (V.meta === 0 && GARE.includes(V.anno)) return 'gara'; const f = FISSI[V.anno + '.' + V.meta]; if (f && ok(f)) return f; if (V.anno === 14 && ok('maestro')) return 'maestro';
  if (rnd(V, 12)() < .22) return null; const L = Object.values(EVENTI).filter(e => e.a && e.da <= V.anno && e.a >= V.anno && ok(e.id) && !Object.values(FISSI).includes(e.id) && (!e.se || e.se(V))); if (!L.length) return null; const r = rnd(V, 11), W = L.map(e => 1 + (e.se ? 2.5 : 0) + (e.a === V.anno ? .8 : 0) + max(0, V.rel[e.chi] || 0) * .18).map((w, i) => (V.gia || []).includes(L[i].id) ? w * .2 : w); let x = r() * W.reduce((a, b) => a + b, 0); for (let i = 0; i < L.length; i++) if ((x -= W[i]) <= 0) return L[i].id; return L[0].id;
}
export function scegli(V, id, k) { if (!V.visti.includes(id)) V.visti.push(id); V.conta['ult_' + id] = V.turno; applica(V, EVENTI[id].eff[k]); (V.scelte ||= {})[id] = k; if (id === 'gara') V.gara = k === 0; }
const aiuto = (V, t) => ({ a: V.doti[DOTE[t]], stanco: cl((V.fatica - 60) / 40) });
export const seLezione = V => !V.saltaLezione;
export function lezione(V) { const t = V.compito; return { tipo: t, l: V.livelli[t].l, str: V.str, seme: V.seme + V.turno * 101, o: { studio: V.prep[t] >= 1 ? min(3, floor(V.prep[t])) : 0, ...aiuto(V, t) } }; }
export const fai = p => crea(p.tipo, p.l, p.str, p.seme, p.o);
// ciò che resta dopo una lezione: il commento di chi insegna e un consiglio preso da com'è andata davvero
export function dopoLezione(V, p, e) {
  const q = e.q, st = p.o.studio > 0, mosso = sale(V.livelli[p.tipo], q); V.ultimi.push([p.tipo, round(q * 100)]); if (V.ultimi.length > 12) V.ultimi.shift(); V.voglia += q >= .78 ? 5 : q >= .6 ? 2 : q >= .4 ? -1 : -5; V.rel.maestro += st ? q >= .6 ? .5 : .3 : q >= .78 ? .1 : -.35; limiti(V);
  return { voce: 'm.' + V.maestro + '.' + (q >= .93 && st ? 'si2' : q >= .78 ? 'si' : q >= .55 ? 'cosi' : st ? 'no' : 'zero'), consiglio: consiglio(V, p, e), mosso };
}
export function consiglio(V, p, e) { const P = p.tipo; if (e.q >= .93) return 'c.bello'; if (p.o.stanco > .4) return 'c.stanco'; if (e.extra > e.n * .25) return 'c.troppe'; if (e.stonate > e.n * .2) return 'c.stonate'; if (P === 'espressione' && e.giuste > e.n * .7) return p.str === 'tromba' ? 'c.lunghe' : 'c.forza'; if (e.anticipo) return e.anticipo < 0 ? 'c.presto' : 'c.tardi'; if (e.perse > e.n * .2) return 'c.perse'; return P === 'brano' && p.o.frasi?.some(f => !f) ? 'c.vuota' : e.q >= .78 ? 'c.bello' : 'c.perse'; }
export const tipoSerata = V => ESAMI.includes(V.anno) ? V.anno === 20 ? 'diploma' : 'esame' : V.gara ? 'concorso' : 'saggio';
export const brano = V => ({ tipo: 'brano', l: V.livelli.brano.l, str: V.str, seme: V.seme + V.turno, o: { pezzo: V.pezzo, frasi: V.frasi.slice(), ...aiuto(V, 'brano') } });
export const provaEsame = V => { const t = V.anno === 10 ? 'scala' : V.anno === 14 ? 'orecchio' : 'lettura'; return { tipo: t, l: V.livelli[t].l, str: V.str, seme: V.seme + V.turno * 101 + 7, o: { studio: V.prep[t] >= 1 ? 1 : 0, ...aiuto(V, t) } }; };
export const voto = q => round((4 + 6 * cl((q - .38) / .58)) * 2) / 2;
// quanto si sa suonare davvero, 0-60: i livelli raggiunti nelle prove
export const arte = V => { const L = V.livelli; return (['scala', 'ritmo', 'orecchio', 'lettura', 'espressione'].reduce((a, t) => a + L[t].l, 0) / 5 * .55 + L.brano.l * .45); };
export function rivali(V) { const r = rnd(V, 21), b = 7.7 + (V.anno - 12) * .12; return [['livia', round(min(9.5, b + .4 + r() * 1.3) * 2) / 2], ...[['riva', 0], ['neri', .1], ['pietro', -.2], ['costa', .2]].sort(() => r() - .5).slice(0, 2).map(([n, d]) => [n, round((b - .9 + d + r() * 1.7) * 2) / 2])]; }
// tre voti della giuria: note, tempo ed espressione insieme, poi il coraggio del brano
export function giuria(V, e) { const r = rnd(V, 23), g = voto(e.q), c = cl((PESO[V.pezzo] - 12) / 40), k = .5 * c - .2; return [0, 1, 2].map(i => round(cl(g + k + (r() - .5) * .8, 4, 10) * 2) / 2); }
export function dopoSerata(V, q, extra = {}) {
  const t = tipoSerata(V), v = voto(q); V.voti.push([V.anno, v, V.pezzo, t]); if (!V.suonati.includes(V.pezzo)) V.suonati.push(V.pezzo); V.voglia += q >= .78 ? 12 : q >= .55 ? 5 : -4; V.rel.casa += .3; let k = q >= .78 ? 'v.bene' : q >= .5 ? 'v.medio' : 'v.male';
  if (t === 'concorso') { const R = rivali(V), io = extra.voto, posto = 1 + R.filter(x => x[1] > io).length; V.posto = posto; if (posto === 1) { V.premi++; V.voglia += 8; V.soldi += 15; k = 'v.vinto'; } else k = 'v.nonvinto'; if (V.scelte?.livia2 === 0 || V.rel.livia > 2) V.rel.livia += .5; }
  if (t === 'esame' || t === 'diploma') { const ok = v >= 6; V.esami[V.anno] = ok ? 1 : 0; V.votoEsame = v; k = ok ? 'v.esok' : 'v.esno'; V.voglia += ok ? 6 : -8; if (V.anno === 20) k = q >= .78 ? 'v.bene' : q >= .5 ? 'v.medio' : 'v.male'; } sale(V.livelli.brano, q); V.gara = false; limiti(V); return { k, v };
}
export function avanza(V) { V.turno++; V.gg = 0; V.saltaLezione = 0; V.prep = {}; if (V.meta) { V.anno++; V.meta = V.anno === 20 ? 1 : 0; V.pezzo = null; } else V.meta = 1; const r = rnd(V, 5), U = V.ultimi.slice(-3).map(x => x[0]); V.compito = r.di(TIPI.filter(t => !U.includes(t))); V.ag = V.ag.filter(a => ATT[a][0] <= V.anno); return V.anno > 20; }
// le strade aperte alla fine: nascono da quello che si è fatto, e l'ultima parola è di chi gioca
export function strade(V) {
  const F = V.flag, R = V.rel, C = V.conta, A = arte(V), o = [], n = k => C[k] || 0; if (F.smette) return ['ritorno'];
  if (A >= 36 && V.esami[20] && (V.premi >= 2 || V.votoEsame >= 9) && (V.ore || 0) >= 72) o.push('solista'); if (A >= 26 && V.esami[20] && V.esami[14] && (n('insieme') >= 16 || F.orchestra >= 2 && n('insieme') >= 6) && (V.ore || 0) >= 60) o.push('orchestra');
  if (F.quartetto && R.emma >= 5) o.push('quartetto'); if (n('piccoli') * .7 + (F.insegna || 0) * 1.3 >= 3 && R.maestro >= 3) o.push('insegna'); if (R.bruna >= 8 && F.legno) o.push('liutaio'); if (F.banda && R.tobia >= 6) o.push('piazza'); if (F.autore >= 2 || F.autore && V.livelli.orecchio.l >= 26) o.push('autore'); if ((F.pane || 0) >= 1 && R.casa >= 9) o.push('forno'); if (V.scuola >= 58 && (F.studi || n('scuola') >= 32)) o.push('studi'); if (V.pause >= 2) o.push('ritorno'); o.push('sempre'); return o;
}
export function epilogo(V) { const R = V.rel, o = []; for (const [k, s] of [['emma', 5], ['tobia', 5], ['livia', 4], ['maestro', 4], ['casa', 6]]) o.push([k, R[k] >= s ? 'si' : 'no', R[k] - s]); if (R.bruna >= 5) o.push(['bruna', 'si', 1]); return o; }
export function stelle(V) { const A = arte(V) - V.liv0, L = epilogo(V).filter(x => x[1] === 'si').length, p = cl(A / 34) + min(1, L * .22) + cl((V.voglia - 15) / 60) * .5 + min(.5, strade(V).length * .1) - (V.flag.smette ? .5 : 0) - (A < 2 ? .7 : 0); return p >= 2.15 ? 3 : p >= 1.2 ? 2 : 1; }
