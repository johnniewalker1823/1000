// Controlla ogni ricettario di ricette.js e gioca tutto da solo. Uso: node games/fornelli/prova.mjs [id ricettario]
import RIC from './ricette.js'; import * as L from './logica.js'; import { FIGURE, PIATTI } from './figure.js'; import { rng } from '../../js/util.js';
let male = 0; const no = t => { male++; console.log('NO ', t); }, R = RIC.filter(x => !process.argv[2] || x.id === process.argv[2]), visti = new Set();
const fig = new Set(FIGURE);
for (const ric of R) {
  let bivi = 0, scelte = 0; for (const p of ric.piatti) {
    if (visti.has(p.id)) no(`${p.id}: due piatti con lo stesso nome`); visti.add(p.id); L.controlla(p, ric.fonti, [...fig]).forEach(no); if (!PIATTI.includes(p.vede?.f)) no(`${p.id}: piatto «${p.vede?.f}» sconosciuto`); bivi += p.bivi.length; scelte += p.bivi.reduce((a, b) => a + b.s.length, 0);
    for (const t of JSON.stringify(p).matchAll(/"([^"]{40,})"/g)) if (/\b(sei (bravo|pronto|sicuro)|bravo|brava)\b/i.test(t[1])) no(`${p.id}: testo rivolto al maschile o femminile: ${t[1].slice(0, 60)}`);
    for (const x of p.passi) if (x.t.length > 190) no(`${p.id}/${x.id}: testo lungo ${x.t.length}`);
  }
  const usate = JSON.stringify(ric.piatti); for (const f in ric.fonti) if (!usate.includes(`"${f}"`)) no(`fonte «${f}» mai usata`);
  console.log(`${ric.nome}: ${ric.piatti.length} piatti, ${bivi} bivi, ${scelte} scelte, ${Object.keys(ric.fonti).length} fonti`);
}
// ogni cottura riesce a chi segue i segnali, e va male a chi tocca a caso
const T = Object.fromEntries(RIC.flatMap(x => x.piatti).map(p => [p.id, p])), caso = [], bene = [], premi = [];
for (const p of R.flatMap(x => x.piatti)) for (const x of p.passi) if (x.c) for (let i = 0; i < 40; i++) {
  const r = rng(i * 77 + x.id.length), c = x.c; let s = L.nuovaCottura(c, 0), n = 0, m; if (c.f === null) s.f = null; while ((m = L.mossaCottura(c, s))[0] !== 'pronto' && n++ < 40) m[0] === 'fuoco' ? s.f = m[1] : m[0] === 'mescola' ? L.mescola(c, s) : L.scalda(c, s, m[1], r); const v = L.giudica(c, s).v; bene.push(v); if (v < .7) no(`${p.id}/${x.id}: chi fa bene prende ${v.toFixed(2)}`); if (n > 16) no(`${p.id}/${x.id}: ${n} tocchi sono troppi`);
  s = L.nuovaCottura(c, 0); s.f = c.f === null ? null : r.int(0, 3); for (let j = r.int(2, 9); j--;) r() < .3 ? L.mescola(c, s) : L.scalda(c, s, 1, r); caso.push(L.giudica(c, s).v);
  s = L.nuovaCottura(c, 0); if (c.f !== null) s.f = 3; for (let j = 12; j--;) L.scalda(c, s, 1, r); premi.push(L.giudica(c, s).v);
}
const m = a => a.reduce((x, y) => x + y, 0) / a.length; console.log(`cotture: bene ${m(bene).toFixed(2)}, a caso ${m(caso).toFixed(2)}, tenendo premuto ${m(premi).toFixed(2)}`); if (m(caso) > .45) no('a caso si cucina troppo bene'); if (m(premi) > .15) no('basta tenere premuto');
// dosi a occhio
{ const A = [], B = []; for (let i = 0; i < 400; i++) { const r = rng(i), x = { g: 0, q: 100, n: 0, toll: .2 }; let k, n = 0; while ((k = L.mossaVersa(x))[0] === 'versa' && n++ < 40) L.versa(x, k[1], r); A.push(L.votoDose(x)); const y = { g: 0, q: 100, n: 0, toll: .2 }; for (let j = r.int(1, 9); j--;) L.versa(y, r.pick(['tanto', 'tanto', 'poco', 'filo']), r); B.push(L.votoDose(y)); } console.log(`dosi a occhio: bene ${m(A).toFixed(2)}, a caso ${m(B).toFixed(2)}`); if (m(A) < .97 || m(B) > .5) no('dosi a occhio'); }
// una campagna intera, giornata per giornata, fino a sapere tutto
for (const seme of [1, 2, 3, 4, 5, 6]) {
  const r = rng(seme), c = L.nuovaCampagna('prova', R), tipi = {}, bivi = new Set(); let g = 0, fatti = 0; while (g < 90) { const G = L.giornata(c, T, r); if (!G.length) break; g++; const v = []; let ult = ''; for (const a of G) { tipi[a.k] = (tipi[a.k] || 0) + 1; fatti++; const p = T[a.p]; if (!p) no(`${a.k}: piatto ${a.p}`); if (a.opz) { if (new Set(a.opz).size !== a.opz.length) no(`${a.k} ${a.p}: risposte doppie ${a.opz.join(' / ')}`); if (typeof a.ok === 'number' && !(a.ok >= 0 && a.ok < a.opz.length)) no(`${a.k} ${a.p}: nessuna risposta giusta`); if (a.opz.length < 2) no(`${a.k} ${a.p}: una risposta sola`); if (a.opz.some(x => x === undefined || /NaN|undefined|null/.test(x))) no(`${a.k} ${a.p}: ${a.opz}`); } if (a.k === 'prevedi') { c.visti.push([a.p, a.b, a.s].join('/')); bivi.add([a.p, a.b, a.s].join('/')); } if (!['scheda', 'dosi', 'passo', 'servito'].includes(a.k)) v.push([a.p, r() < .85 ? 1 : 0, p.passi.find(x => x.id === a.passo)?.tec]); ult = a.k; } L.impara(c, v, T); if (Object.keys(c.noti).length === c.ordine.length && Object.values(c.noti).every(x => x.forza >= 4)) break; }
  const forze = Object.values(c.noti).map(x => x.forza); if (seme === 1) console.log(`campagna: ${g} giornate, ${fatti} attività (${(fatti / g).toFixed(1)} al giorno), bivi visti ${bivi.size}, tipi ${JSON.stringify(tipi)}`); if (Object.keys(c.noti).length !== c.ordine.length || forze.some(x => x < 3)) no(`campagna ${seme}: dopo ${g} giornate le forze sono ${forze}`);
}
// ogni versione d'autore e ogni scelta dà ingredienti, assi e passi sensati
for (const p of R.flatMap(x => x.piatti)) for (const v of [{}, ...p.autori.map(a => a.v), ...p.bivi.flatMap(b => b.s.map(s => ({ [b.id]: s.id })))]) { const I = L.ingredienti(p, v, p.porz * 2); if (I.some(x => x.q !== null && !(x.q > 0)) || !I.length) no(`${p.id}: ingredienti ${JSON.stringify(v)}`); if (Object.values(L.assi(p, v)).some(x => !(x >= 0 && x <= 6))) no(`${p.id}: assi`); }
for (const p of R.flatMap(x => x.piatti)) for (const q of p.chieste) for (const [b, s] of q.ok) if (!L.effetti(p, {}, { [b]: s }).length) no(`${p.id}: «${q.t}» → ${b}/${s} non cambia niente`);
console.log(male ? `${male} cose da sistemare` : 'tutto a posto'); process.exit(male ? 1 : 0);
