// Prove senza disegno: node games/seiteste/prova.mjs   (SOLO=1 solo i contenuti)
import { DOMANDE as D, BLITZ as B, MATERIE, pezzi, nudo } from './domande.js'; import { COSE } from '../../js/cose.js';
let ko = 0; const no = (x, ...a) => { ko++; if (ko < 90) console.log('NO', x, ...a); };
const visti = new Set(), G = {}, M = {}; let lunga = 0, lungaW = 0;
for (const d of D) {
  const q = nudo(d.q), P = pezzi(d.q).filter(x => x.n !== undefined), c = d.p[0]?.a; if (visti.has(q)) no('doppia', q); visti.add(q); (G[d.g] ??= 0, G[d.g]++); (M[d.m] ??= 0, M[d.m]++);
  if (!MATERIE[d.m]) no('materia', d.m, c); if (!(d.g >= 1 && d.g <= 3)) no('grado', c); if (d.p.length !== 4) no('piste', d.p.length, c); if (!d.s || !d.f || !d.c) no('manca spiegazione o fonte', c); if (d.ogg && !COSE[d.ogg]) no('figura che non c’è', d.ogg, c);
  if (P.length < 2 || P.length > 4) no('indizi', P.length, c); if (/[{}|]/.test(q)) no('graffe', q); if (!/\?/.test(q)) no('senza domanda', c);
  if (q.length > 262) no('testo lungo', q.length, c); for (const x of P) if (!x.n || x.n.length > 98) no('nota', x.n?.length, x.n); if (d.s.length > 170) no('spiegazione lunga', d.s.length, c);
  for (const p of d.p) { if (!p.w || p.w.length > 92) no('perché', p.w?.length, p.a); if (p.a.length > 40) no('risposta lunga', p.a.length, p.a); if (p !== d.p[0]) { if (!p.k || p.k.length > 112) no('incongruenza', p.k?.length, p.k); if (!p.n.length || p.n.some(n => !(n >= 0 && n < P.length))) no('indizio che non c’è', p.a, p.n); } }
  if (d.p.slice(1).every(p => p.a.length < c.length)) lunga++; if (d.p.slice(1).every(p => p.w.length < d.p[0].w.length)) lungaW++;
}
{ const { DENTRO, FOTO } = await import('./foto.js'); for (const d of D) { if (d.nera && !DENTRO[d.p[0].a]) no('scatola nera senza figura', d.p[0].a); if (d.foto && !FOTO[d.foto]) no('foto che non c’è', d.foto); } }
for (const b of B) { if (b.o.length !== 4 || new Set(b.o).size !== 4 || !b.s) no('blitz', b.q); if (b.q.length > 160) no('blitz lunga', b.q.length, b.q); if (b.o.some(x => x.length > 40)) no('blitz risposta lunga', b.o); }
console.log(`domande ${D.length} + blitz ${B.length} = ${D.length + B.length}; per grado ${JSON.stringify(G)}; per materia ${JSON.stringify(M)}`);
console.log(`la giusta è la più lunga nel ${Math.round(lunga / D.length * 100)}%, il suo perché è il più lungo nel ${Math.round(lungaW / D.length * 100)}% (a caso 25)`);
if (process.env.SOLO) process.exit(ko ? 1 : 0);

// ---- le partite: chi legge e pensa deve vincere, chi tocca a caso, segue sempre qualcuno o tace deve perdere
if (!process.env.SOLO) {
  const DOMANDE = D, R = await import('./regole.js'), { SQUADRA, ORDINE } = await import('./squadra.js'); let x = 7; const r = () => (x = x * 16807 % 2147483647) / 2147483647; r.int = (a, b) => a + Math.floor(r() * (b - a + 1)); r.pick = L => L[Math.floor(r() * L.length)]; r.shuffle = L => { for (let i = L.length - 1; i > 0; i--) { const j = Math.floor(r() * (i + 1)); [L[i], L[j]] = [L[j], L[i]]; } return L; };
  // la discussione con le regole vere: P proposte, prova(p, i) obietta, alla fine una risposta
  const tavolo = (k, lv) => { const P = R.proposte(k, lv, r), via = []; let miss = R.LIVELLI[lv].ob; return { P, via, get miss() { return miss; }, no(p, i) { if (!miss || via.includes(p)) return null; if (R.smentisce(k, p, i)) { via.push(p); for (const y of P) if (y.p === p) y.p = R.ripensa(k, y.id, via, r); return true; } miss--; return false; } }; };
  const magg = P => { const c = [0, 0, 0, 0]; for (const y of P) c[y.p]++; const m = Math.max(...c); return r.pick([0, 1, 2, 3].filter(p => c[p] === m)); };
  // chi ragiona è un modello, non una persona: vede l'incongruenza di ogni pista con probabilità v, e fra quelle che non sa scartare tira a indovinare
  const ragiona = v => (k, lv) => { const T = tavolo(k, lv), chiaro = [1, 2, 3].filter(p => r() < v - (DOMANDE[k].g - 2) * .08); for (const p of chiaro) T.no(p, DOMANDE[k].p[p].n[0]); const resta = [0, 1, 2, 3].filter(p => !T.via.includes(p) && T.P.some(y => y.p === p)); return r.pick(resta); };
  const M = {
    silenzio: () => -1, 'tocca a caso': (k, lv) => r.pick(tavolo(k, lv).P).p, 'a caso, con obiezioni a caso': (k, lv) => { const T = tavolo(k, lv), n = R.indizi(k).length; for (let g = 0; g < 12 && T.miss; g++) T.no(r.pick(T.P).p, r.int(0, n - 1)); return r.pick(T.P.filter(y => !T.via.includes(y.p))).p; },
    maggioranza: (k, lv) => magg(tavolo(k, lv).P), 'chi sembra più sicuro': (k, lv) => { const P = tavolo(k, lv).P, m = Math.max(...P.map(y => y.u)); return r.pick(P.filter(y => y.u === m)).p; }, 'chi conosce la materia': (k, lv) => r.pick(tavolo(k, lv).P.filter(y => SQUADRA[y.id].forte.includes(DOMANDE[k].m))).p,
    ...Object.fromEntries(ORDINE.map(id => ['sempre ' + SQUADRA[id].n, (k, lv) => tavolo(k, lv).P.find(y => y.id === id).p])), 'ragiona così così (60%)': ragiona(.6), 'ragiona (85%)': ragiona(.85) };
  for (const [n, f] of Object.entries(M)) { const o = [0, 1, 2].map(lv => { let g = 0, d = 0, v = 0; const N = 1500; for (let t = 0; t < N; t++) { const s = R.nuova(lv, r); let fin = 0; while (!fin) { const { k } = R.gira(s, r); s.usate.push(k); const b = s.buste[k]; if (b === 'b' || b === 's') { const p = n === 'silenzio' ? 0 : n.startsWith('ragiona') ? (n.includes('85') ? .85 : .65) : .25; fin = R.punto(s, r() < p && r() < p && r() < p); } else { const ok = f(R.pesca(s, r), lv) === 0; d++; g += ok; fin = R.punto(s, ok); } } v += s.io > s.loro; } return [g / d, v / N]; });
    console.log(n.padEnd(30), o.map(([a, b]) => `risposte ${Math.round(a * 100)}%  partite ${Math.round(b * 100)}%`).join('  |  ')); const mass = n.startsWith('ragiona (') ? 1 : n.startsWith('ragiona') ? 1 : n === 'chi conosce la materia' ? .4 : .25; if (o.some(q => q[1] > mass)) no('vince troppo', n); if (n === 'silenzio' && o.some(q => q[1])) no('il silenzio vince'); if (n === 'ragiona (85%)' && o.some(q => q[1] < .7)) no('ragionare non basta'); }
}
process.exit(ko ? 1 : 0);
