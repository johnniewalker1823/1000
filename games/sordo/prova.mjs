// node games/sordo/prova.mjs            misura gli scontri con giocatori automatici
// node games/sordo/prova.mjs leggi id   stampa le risposte con il loro valore, per rileggerle
import { GENTE, ORDINE, Duello, MODI, BASE, vale, LIVELLI } from './duello.js';
const arg = process.argv.slice(2);
if (arg[0] === 'leggi') { for (const id of arg.slice(1)) { const p = GENTE[id]; console.log('==', p.n); for (const b of p.battute) { console.log(`\n[${b.st}${b.K ? ' K' : ''}] ${b.g} ${b.t}`); for (const x of b.r) console.log(`  ${{ 1: '+', 0: '0', '-1': '−' }[vale(p, b.st, x.m)]} ${x.m}${x.de ? '*' : ''}${x.pa ? '!' : ''}: ${x.t} → ${x.r}`); } } process.exit(); }
let male = 0; const err = (...a) => { male++; console.log('!', ...a); };
export const modiPer = i => { const m = [...BASE]; for (const id of ORDINE.slice(0, i)) { const k = GENTE[id].impara?.[0]; if (k && k !== 'premi') m.push(k); } return m; };
const premiPer = i => ORDINE.slice(0, i).some(id => GENTE[id].impara?.[0] === 'premi');
ORDINE.forEach((id, i) => { const p = GENTE[id], M = modiPer(i); if (!p) return err('manca', id);
  for (const k of ['vrep', 'vno', 'trep', 'tno', 'via', 'dai']) if (!p[k]) err(id, 'senza', k); if (p.vuole?.length !== 4 || p.teme?.length !== 4 || p.gia.length !== 2 || p.cose.length !== 3) err(id, 'elenchi'); if (Object.keys(p.fini).length !== 4) err(id, 'fini'); if (!p.battute.some(b => b.uno) || !p.battute.some(b => b.K)) err(id, 'prima o contro');
  for (const b of p.battute) { const v = b.r.map(x => vale(p, b.st, x.m)); if (b.r.length !== 4 && b.r.length !== 5 && b.r.length !== 6) err(id, b.g, b.r.length); if (!v.includes(1)) err(id, 'nessuna passa', b.st, b.g); if (!v.includes(-1) && v.filter(x => !x).length < 2) err(id, 'troppo facile', b.st, b.g); if (b.r.filter(x => MODI[x.m].v[b.st] > 0).length > 3) err(id, 'tre passano', b.st, b.g); for (const x of b.r) { if (!M.includes(x.m)) err(id, 'modo non ancora imparato', x.m, b.g); if (x.de && vale(p, b.st, x.m) < 1) err(id, 'desiderio che non passa', x.m, b.g); } if (new Set(b.r.map(x => x.m)).size !== b.r.length) err(id, 'modo doppio', b.g); } });
// chi legge riconosce lo stato quasi sempre, e indovina il desiderio secondo gli indizi raccolti
const caso = (L, r) => L[Math.floor(r() * L.length)];
export const TIPI = {
  caso: (d, r) => { const a = d.risposte().map(x => ['r', x.i]); if (d.puoDire()) for (const i of [0, 1, 2, 3]) if (!d.s.noV.includes(i)) a.push(['d', i]); if (d.premibile()) for (const i of [0, 1, 2, 3]) a.push(['p', i]); if (d.puoPromettere()) a.push(['o']); return caso(a, r); },
  fisso: m => (d, r) => { if (d.puoDire()) return ['d', caso([0, 1, 2, 3].filter(i => !d.s.noV.includes(i)), r)]; const L = d.risposte(), x = L.find(y => y.m === m) || caso(L, r); return ['r', x.i]; },
  duro: (d, r) => { if (d.premibile()) return ['p', caso([0, 1, 2, 3], r)]; const L = d.risposte().sort((a, b) => vale(d.p, d.b.st, a.m) - vale(d.p, d.b.st, b.m)); return ['r', L[0].i]; },
  mani: (d, r) => { if (d.puoDire()) return ['d', caso([0, 1, 2, 3].filter(i => !d.s.noV.includes(i)), r)]; const V = d.risposte().map(x => [MODI[x.m].v[d.b.st] + r() * .5, x.i]).sort((a, b) => b[0] - a[0]); return ['r', V[0][1]]; },
  legge: (bravo = .85) => (d, r) => { const s = d.s; if (d.puoDire()) { const pr = Math.min(.95, .4 + s.indizi.v * .14); return ['d', r() < pr ? 0 : caso([1, 2, 3].filter(i => !s.noV.includes(i)).concat(s.noV.length === 3 ? [0] : []), r) ?? 0]; } const L = d.risposte(); if (r() > bravo) return ['r', caso(L, r).i]; const V = L.map(x => { const e = d.effetto(x); return [e.v - e.t * .4 + r() * .8, x.i]; }).sort((a, b) => b[0] - a[0]); return ['r', V[0][1]]; }
};
export function gioca(d, f, r) { while (!d.s.esito) { const [k, i] = f(d, r); k === 'r' ? d.rispondi(i) : k === 'd' ? d.dici(i) : k === 'p' ? d.premi(i) : d.prometti(); } return d; }
if (!arg.length) {
  const N = 300; for (const liv of Object.keys(LIVELLI)) { const out = {}; for (const [n, f] of [['a caso', TIPI.caso], ...Object.keys(MODI).slice(0, 4).map(m => ['sempre ' + m, TIPI.fisso(m)]), ['urta e preme', TIPI.duro], ['guarda solo le mani', TIPI.mani], ['legge', TIPI.legge()], ['legge benissimo', TIPI.legge(1)]]) { let v = 0, tot = 0, tu = 0, min = [2, '']; ORDINE.forEach((id, i) => { let w = 0; for (let k = 0; k < N; k++) { const d = gioca(new Duello(GENTE[id], { livello: liv, modi: modiPer(i), premi: premiPer(i), promesse: n === 'a caso' ? 0 : 3 }), f, Math.random); tot++; tu += d.s.n; if (d.s.esito !== 'perso') w++; } v += w; if (w / N < min[0]) min = [w / N, id]; }); out[n] = `${Math.round(v / tot * 100)}% (${(tu / tot).toFixed(1)} battute; peggio ${min[1]} ${Math.round(min[0] * 100)}%)`; } console.log(liv, out); }
  console.log('scontri', ORDINE.length, 'battute', ORDINE.reduce((a, i) => a + GENTE[i].battute.length, 0), 'frasi da scegliere', ORDINE.reduce((a, i) => a + GENTE[i].battute.reduce((q, b) => q + b.r.length, 0), 0), male ? male + ' difetti' : 'dati a posto');
}
// il viaggio intero: 22 scontri di fila, con i giorni che passano
if (!arg.length || arg[0] === 'viaggio') {
  const { Viaggio } = await import('./viaggio.js'), { SCENE, capiti, pieghe } = await import('./trama.js'), N = 200;
  for (const livello of Object.keys(LIVELLI)) for (const [n, f, premia] of [['a caso', TIPI.caso], ['sempre chiedi', TIPI.fisso('chiedi')], ['sempre taci', TIPI.fisso('taci')], ['urta e preme', TIPI.duro], ['solo le mani', TIPI.mani], ['legge', TIPI.legge()], ['legge benissimo', TIPI.legge(1)]]) {
    const F = {}; let tappe = 0, perse = 0, bat = 0, pg = 0; for (let k = 0; k < N; k++) { const v = new Viaggio(livello), r = Math.random; let giri = 0; while (v.S.fase !== 'finale') { if (++giri > 200) throw new Error('viaggio senza fine'); const d = gioca(v.duello(r), f, r); bat += d.s.n; if (d.s.esito === 'perso') { perse++; if (v.tornabile()) { v.torna(); continue; } } if (v.chiudi() === 'scena') { const s = SCENE[ORDINE[v.S.i]].s; if (s) v.scegli(premia !== undefined ? premia : Math.floor(r() * s.length)); v.avanza(); } JSON.parse(JSON.stringify(v.S)); } F[v.S.fin] = (F[v.S.fin] || 0) + 1; tappe += v.S.i + 1; pg += pieghe(v.S); }
    console.log(livello, '·', n, Object.entries(F).sort((a, b) => b[1] - a[1]).map(([k, x]) => `${k} ${Math.round(x / N * 100)}%`).join(' '), `· arriva alla tappa ${(tappe / N).toFixed(1)} di 22 · scontri persi ${(perse / N).toFixed(1)} · battute ${(bat / N).toFixed(0)} · piegati ${(pg / N).toFixed(1)}`);
  }
}
