// Prove senza disegno: node games/alfabeto/prova.mjs — definizioni, contenuti delle prove, partite simulate (caso, comune, bravo, chi non tocca niente)
import * as R from './regole.js'; import { rng } from '../../js/util.js'; import { carica } from '../../js/parole.js';
const { DEFINIZIONI: D, G, PROVE, LIVELLI, LETTERE } = R; let ko = 0; const no = (x, ...a) => { if (ko++ < 60) console.log('NO', x, ...a); };
const nudo = s => s.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, ''), rad = w => nudo(w).slice(0, Math.max(4, nudo(w).length - 3)), voc = await carica('it');
// parole vere che il vocabolario dell'app non ha (straniere, forme rare o oltre le 12 lettere, che non contiene)
const N = {}, viste = new Set(), def = new Set(); let lunga = 0; const fuori = [];
for (const d of D) {
  (N[d.l] ??= [0, 0, 0])[d.g - 1]++; const T = [d.w, ...d.s], k = d.l + d.w; if (viste.has(k)) no('doppia nella stessa lettera', d.l, d.w); viste.add(k); if (def.has(nudo(d.d))) no('stessa definizione', d.d); def.add(nudo(d.d));
  if (new Set(T.map(nudo)).size !== 4) no('scelte uguali', T); for (const w of T) { if (d.c ? !nudo(w).includes(d.l) : nudo(w)[0] !== d.l) no('lettera', d.l, w); if (w.length < 13 && !voc.ha(nudo(w))) fuori.push(w); }
  if (d.d.length > 80) no('lunga', d.d); if (nudo(d.d).split(/[^a-z]+/).some(p => p.length > 3 && nudo(d.w).length > 3 && p.startsWith(rad(d.w)))) no('radice nella definizione', d.w, d.d); if (d.s.every(x => x.length < d.w.length)) lunga++;
}
console.log(`definizioni: ${D.length}; la giusta è la più lunga nel ${(lunga / D.length * 100).toFixed(0)}% (a caso sarebbe 25); fuori dal vocabolario dell’app: ${[...new Set(fuori)].join(", ")}`);
console.log('per lettera (gradi 1/2/3 = totale):', Object.entries(N).map(([l, a]) => `${l.toUpperCase()} ${a.join('/')}=${a[0] + a[1] + a[2]}`).join('  ')); console.log('per grado:', [0, 1, 2].map(g => Object.values(N).reduce((s, a) => s + a[g], 0)).join(' '), ' «contiene»:', D.filter(d => d.c).length, ' da comporre con le lettere:', D.filter(d => R.semplice(d.w)).length);
if (D.length < 3000) no('meno di tremila'); for (const l of LETTERE) if (!N[l] || N[l].some(n => n < 40)) no('poche', l, N[l]);
for (const l of LETTERE) if (D.filter(d => d.l === l && R.semplice(d.w)).length < 40) no('poche da comporre', l);
for (const g of G.gabbie) { if (g.v.length !== 6) no('gabbia', g.f); for (const v of g.v) if (!voc.ha(v.i + g.f)) no('gabbia', v.i + g.f); }
for (const v of G.verbi) if (v.s.length !== 5 || v.i.length !== 4 || v.s.includes(v.w)) no('verbo', v.w); if (new Set(G.rare.map(x => x.w)).size !== G.rare.length || new Set(G.dove.map(x => x.w)).size !== G.dove.length) no('doppie nelle prove');
// toccare in fila, dall'alto in basso, non deve aiutare: la domanda numero n non sta mai più spesso del caso nella casella n (r.shuffle rimescola sul posto: chi lo usa deve copiare)
{ const N = 6000, r = rng(77), c = { gabbie: 0, rare: 0, dove: 0, verbo: 0 }, at = { gabbie: 1 / 6, rare: 1 / 8, dove: 1 / 9, verbo: 1 / 6 };
  for (let i = 0; i < N; i++) { const g = R.fai.gabbie(r)[0], a = R.fai.rare(r), d = R.fai.dove(r), v = R.fai.verbo(r)[0]; c.gabbie += g.o.indexOf(g.q[0]) === 0; c.rare += a.v[0] === a.q[0]; c.dove += d.q[0] === 0; c.verbo += v.o[0] === G.verbi[v.i].w; }
  for (const k in c) if (Math.abs(c[k] / N - at[k]) > .03) no('si vince toccando in fila', k + ' ' + c[k] / N); console.log('prima domanda nella prima casella:', Object.entries(c).map(([k, x]) => `${k} ${(100 * x / N).toFixed(1)}%`).join(', ')); }
console.log(`prove: ${G.gabbie.length} gabbie con ${G.gabbie.length * 6} parole, ${G.rare.length} parole rare, ${G.dove.length} di «Dov’era?», ${G.verbi.length} verbi, ${G.coppie.length} coppie`);
// chi gioca. sa: per grado; t: secondi a risposta; m: bravura nelle prove
const CHI = { fermo: null, caso: { sa: [0, 0, 0], t: 1.1, m: 0, osa: 1 }, comune: { sa: [.95, .8, .5], t: 5, m: .8, osa: .55 }, bravo: { sa: [.99, .94, .8], t: 4, m: .93, osa: .5 }, tempo: { sa: [0, 0, 0], t: 99, m: 0, osa: 0 } };
function prova(r, k, lv, c) { if (!c || c.t > 60) return 0; const P = PROVE[k], T = P.t?.[lv], a = c.m, caso = !a; const ok = n => r() < a + (1 - a) / n; let t = 0, p = 0;
  if (k === 'gabbie') { while ((t += caso ? 1 : 3.4) < T && p < P.max) for (let n = 6; n > 5; n--) p = Math.max(0, p + (ok(6) ? 1 : -1)); return p; }
  if (k === 'rare') { let s = 0, sa = a; while (s < 8 && (t += caso ? 1 : 3.2) < T) { if (r() < sa * .85 + (1 - sa * .85) / (8 - s)) { s++; p = Math.max(p, s); } else { s = 0; t += 1.5; sa = Math.min(.97, sa + (caso ? 0 : .06)); } } return p; }
  if (k === 'dove') { let e = 0; for (let i = 0; i < P.q && e < P.err && (t += caso ? 1 : 3.6) < T; i++) { if (r() < a * .72 + (1 - a * .72) / (9 - i)) p++; else e++; } return p; }
  if (k === 'verbo') { for (let i = 0; i < 3; i++) { if (caso) { p += r() < 1 / 6 ? 4 : 0; continue; } for (let q = 0; q < 4; q++) if (r() < [.25, .45, .8, .97][q] * (.6 + a * .45)) { p += r() < .92 ? 4 - q : 0; break; } } return p; }
  let e = 0; for (let i = 0; i < P.q && e < P.err && (t += caso ? 1 : 3) < T; i++) { if (ok(2)) p++; else e++; } return p; }
function puntata(r, lv, nome, giorno, sola) { const c = CHI[nome], lui = r.pick(Object.keys(R.INDOLE)), L = LIVELLI[lv]; let a = L.base, b = L.base; if (sola) { a += R.SOLA; b += R.SOLA; } else for (const k of r.shuffle(Object.keys(PROVE)).slice(0, 4)) { const s = R.secondi(prova(r, k, lv, c), R.provaLui(r, lv, lui, k, giorno).reduce((x, y) => x + y, 0)); a += s.io; b += s.lui; }
  const q = R.ruota(r, lv), I = R.nuovaRuota(q, a), U = R.nuovaRuota(R.ruota(r, lv, new Set(), new Set(q)), b); let io = giorno > 1, n = 0;
  while ((R.viva(I) || R.viva(U)) && n++ < 900) { const X = io ? I : U; if (!R.viva(X)) { io = !io; continue; } let e; if (!io) e = R.risponde(r, lv, lui, U, giorno); else if (!c) e = { st: 'tempo', t: I.oro }; else { const d = D[I.q[I.p]], poi = I.st[I.p] === 'passo', t = c.t * (.7 + .7 * r()) * (poi ? .7 : 1); e = t >= I.oro ? { st: 'tempo' } : { t, st: r() < (poi ? c.sa[d.g - 1] * .35 : c.sa[d.g - 1]) ? 'si' : c.osa > r() || poi ? r() < (c.m ? .38 : .25) ? 'si' : 'no' : 'passo' }; }
    if (e.st === 'tempo') { X.oro = 0; io = !io; continue; } X.oro -= e.t; if (!R.segna(X, e.st)) io = !io; }
  if (n >= 900) no('ruota che non finisce', nome, lv); if (nome === 'fermo' && a > L.base + (sola ? R.SOLA : 0)) no('chi sta fermo guadagna secondi'); return { v: R.verdetto(I, U, giorno > 1).vinto, a, b, gi: R.giuste(I), gu: R.giuste(U), pieno: R.giuste(I) === 21 }; }
const n = 3000; for (const sola of [0, 1]) for (let lv = 0; lv < 3; lv++) for (const nome of Object.keys(CHI)) { const r = rng(77 + lv); let v = 0, s = { a: 0, b: 0, gi: 0, gu: 0, p: 0 }; for (let i = 0; i < n; i++) { const e = puntata(r, lv, nome, 1 + i % 4, sola); v += e.v; for (const k of ['a', 'b', 'gi', 'gu']) s[k] += e[k] / n; s.p += e.pieno; }
  console.log(`${sola ? 'solo ruota' : 'puntata   '} ${LIVELLI[lv].nome.padEnd(9)} ${nome.padEnd(7)} vince ${(v / n * 100).toFixed(1).padStart(5)}%  secondi ${s.a.toFixed(0)}/${s.b.toFixed(0)}  giuste ${s.gi.toFixed(1)}/${s.gu.toFixed(1)}  ruota piena ${(s.p / n * 100).toFixed(1)}%`);
  if ((nome === 'fermo' || nome === 'tempo') && v) no('si vince senza rispondere', nome, lv); if (nome === 'caso' && v / n > .02) no('si vince a caso', lv, v / n); if (nome === 'bravo' && v / n < .5) no('il bravo perde troppo', lv); }
// lettere senza ripetizioni: le definizioni mai viste escono prima
{ const r = rng(5), V = new Set(); let p = 0; while (p < 100) { const q = R.ruota(r, p % 3, V); if (q.some(i => V.has(i))) break; if (new Set(q.map(i => D[i].w)).size !== 21) no('parola ripetuta nella ruota'); q.forEach(i => V.add(i)); p++; } console.log(`ruote di fila senza rivedere una definizione, cambiando livello: ${p}`); if (p < 40) no('si ripete presto', p); }
console.log(ko ? `${ko} PROBLEMI` : 'tutto a posto'); process.exit(ko ? 1 : 0);
