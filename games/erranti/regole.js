// Le regole di un incontro. File puro: chi gioca e chi risponde usano lo stesso codice, niente caso, niente di nascosto.
// Tre posti per parte, uno di fronte all’altro. st = { S: [parte, parte], E: [fiato, fiato], L: a chi tocca, giro, reg, C: quanti in campo, R: dato della regola del luogo }
import { SPECIE, MOSSE, forza } from './specie.js';
export const MAXF = 6;
export const REGOLE = {
  '': ['Campo aperto', 'Nessuna regola particolare.'],
  marea: ['La marea', 'Un posto alla volta va sott’acqua, per tutti e due. Quando l’onda arriva, chi è lì perde 6. Le creature d’acqua e quelle in volo no.'],
  pale: ['Le pale', 'Ogni due giri la pala gira: la vostra fila scorre di un posto a destra, l’altra di un posto a sinistra.'],
  silenzio: ['Il silenzio', 'Nel bosco conta la pazienza: i colpi rapidi fanno 2 in meno, quelli preparati 4 in più.'],
  sete: ['La sete', 'Il fiato arriva piano: 2 a turno invece di 3. Ogni creatura in campo che non fa mosse ne rende 1.'],
  frana: ['La frana', 'Un posto è chiuso dai massi, per tutti e due. Ogni tre giri i massi si spostano.'],
  riflesso: ['Il riflesso', 'Dall’altra parte c’è la tua stessa squadra. Vince solo chi la usa meglio.'],
  schiera: ['La schiera', 'Tre in campo per parte, e 4 di fiato a turno. Nessun posto resta vuoto.'],
  gelo: ['Il gelo', 'Chi resta un turno intero senza muoversi né agire si raffredda e perde 4.'],
  prova: ['La prova', 'Difende la sua casa e colpisce con 2 in più. Reggi per otto giri con tutte e due le tue ancora in campo, e avrai la sua fiducia.'],
  capofila: ['La Capofila', 'Non va sfiancata. A fine turno resta davanti a lei senza averla colpita: la fiducia cresce di 1. Un colpo la fa scendere di 1.'],
};
const bestia = id => ({ id, v: SPECIE[id].v, p: -1, pr: null, g: 0, sp: 0, ca: 0, sc: 0, im: 0, ve: 0, se: 0, fa: 0, pa: 0, en: 0 });
export function nuovo(a, b, o = {}) {
  const C = o.reg === 'schiera' ? 3 : 2, P = C === 3 ? [0, 1, 2] : [0, 1], lato = (L, inv) => L.map((id, i) => { const c = bestia(id); if (i < C) c.p = inv ? 2 - P[i] : P[i]; return c; });
  const st = { S: [lato(a, 0), lato(b, 0)], E: [2, 3], L: 0, giro: 1, reg: o.reg || '', C, R: 0, fid: 0, colpita: 0, fine: null, max: o.max || 30 };
  if (o.reg === 'frana') { st.R = 2; } if (o.reg === 'marea') st.R = 1; if (o.reg === 'capofila' || o.reg === 'prova') { st.S[1][0].p = 1; if (o.reg === 'prova') st.S[1][0].v = Math.max(st.S[1][0].v, 48); } return st;
}
export const copia = st => ({ ...st, E: [st.E[0], st.E[1]], S: [st.S[0].map(c => ({ ...c })), st.S[1].map(c => ({ ...c }))] });
export const viva = c => c.v > 0, incampo = c => c.p >= 0 && c.v > 0;
export const chiE = (st, l, p) => st.S[l].find(c => c.p === p && c.v > 0) || null;
const chiuso = (st, p) => st.reg === 'frana' && st.R === p;
export const postiLiberi = (st, l) => [0, 1, 2].filter(p => !chiuso(st, p) && !chiE(st, l, p));
const vicina = (st, l, c) => st.S[l].some(q => q !== c && incampo(q) && Math.abs(q.p - c.p) === 1);
const via = (c) => { c.p = -1; c.pr = null; c.g = c.sp = c.ca = c.sc = c.im = c.se = 0; };
const conta = (st, l) => st.S[l].filter(viva).length;
const minimo = (st, l) => st.S[l].length >= 3 ? 1 : 0;
function controlla(st) { if (st.fine !== null) return; if (st.reg === 'prova') { if (conta(st, 0) < 2) st.fine = 1; else if (!conta(st, 1) || st.giro > 8) st.fine = 0; return; } if (st.reg === 'capofila') { if (conta(st, 0) <= minimo(st, 0)) st.fine = 1; else if (st.fid >= 6) st.fine = 0; return; } const a = conta(st, 0) <= minimo(st, 0), b = conta(st, 1) <= minimo(st, 1); if (a && b) st.fine = 1 - st.L; else if (a) st.fine = 1; else if (b) st.fine = 0; }
// quanto toglie un colpo: serve anche per far vedere l’effetto prima di toccare
export function quanto(st, l, c, m, z) {
  const M = MOSSE[m], s = SPECIE[c.id], t = SPECIE[z.id], q = forza(s.nat, t.nat); let d = M.d; if (!d) return { d: 0, q };
  if (s.i === 'mira' && M.k === 'p') d += 2; if (s.i === 'branco' && vicina(st, l, c)) d += 2; if (s.i === 'sola' && !vicina(st, l, c)) d += 2; if (s.i === 'caccia' && z.v * 2 < t.v) d += 3; if (st.reg === 'prova' && l === 1) d += 2; if (st.reg === 'silenzio') d += M.k === 'p' ? 4 : -2;
  d += c.ca; d = Math.round(Math.max(0, d) * q) + z.se - z.g - (t.i === 'scorza' ? 1 : 0); return { d: Math.max(0, d), q };
}
function togli(st, l, z, d, ev, o) { if (d <= 0) return; z.v = Math.max(0, z.v - d); ev?.push({ t: 'danno', l, z: st.S[l].indexOf(z), d, v: z.v, ...o }); if (!z.v) { if (SPECIE[z.id].i === 'dono') st.E[l] = Math.min(MAXF, st.E[l] + 2); z.pr = null; ev?.push({ t: 'ritira', l, z: st.S[l].indexOf(z), p: z.p }); z.p = -2; } }
const rompi = (st, l, z, ev) => { if (z.pr && z.v > 0 && SPECIE[z.id].i !== 'salda') { z.pr = null; ev?.push({ t: 'rotta', l, z: st.S[l].indexOf(z) }); } };
function sposta(st, l, z, p, ev, forzato) { const q = chiE(st, l, p), da = z.p; if (q) { q.p = da; if (forzato) rompi(st, l, q, ev); } z.p = p; ev?.push({ t: 'sposta', l, z: st.S[l].indexOf(z), da, a: p, con: q ? st.S[l].indexOf(q) : -1, forzato }); }
function colpisci(st, l, c, m, p, ev) {
  const o = 1 - l, M = MOSSE[m], f = M.f || {}; let z = chiE(st, o, p), mezzo = 1; if (!z && f.segue) { z = chiE(st, o, p - 1) || chiE(st, o, p + 1); mezzo = .5; } if (!z) { ev?.push({ t: 'vuoto', l: o, p }); return; }
  if (z.sc && !(f.scuote && !M.d)) { z.sc = 0; ev?.push({ t: 'schiva', l: o, z: st.S[o].indexOf(z) }); return; }
  let { d, q } = quanto(st, l, c, m, z); d = Math.ceil(d * mezzo); if (st.reg === 'capofila' && o === 1) st.colpita = 1; z.se = 0; ev?.push({ t: 'colpo', l: o, z: st.S[o].indexOf(z), d, q }); togli(st, o, z, d, ev, { q });
  if (M.k === 'r' && M.a === 'fronte') { const sp = z.sp + (SPECIE[z.id].i === 'spinosa' ? 2 : 0); if (sp) togli(st, l, c, sp, ev, { spine: 1 }); }
  if (z.v <= 0) return; if (q > 1) rompi(st, o, z, ev);
  if (f.scuote) rompi(st, o, z, ev); if (f.segno) z.se = f.segno; if (f.veleno) z.ve = f.veleno; if (f.impiglia) z.im = 1; if (f.stanca) { st.E[o] = Math.max(0, st.E[o] - 1); ev?.push({ t: 'stanca', l: o }); }
  if ((f.segno || f.veleno || f.impiglia)) ev?.push({ t: 'segno', l: o, z: st.S[o].indexOf(z), f });
  if (SPECIE[z.id].i === 'salda') return;
  if (f.spinge) { const L = [z.p - 1, z.p + 1].filter(x => x >= 0 && x < 3 && !chiuso(st, x)), a = L.find(x => !chiE(st, o, x)) ?? L[0]; if (a !== undefined) { rompi(st, o, z, ev); sposta(st, o, z, a, ev, 1); } }
  if (f.attira && c.p >= 0 && z.p !== c.p && !chiuso(st, c.p)) { rompi(st, o, z, ev); sposta(st, o, z, c.p, ev, 1); }
}
// posti toccati da una mossa, dato il posto scelto x
export const posti = (m, p, x) => { const a = MOSSE[m].a; return a === 'fronte' ? [p] : a === 'scelta' ? [x] : a === 'coppia' ? [x, x + 1] : a === 'lati' ? [p - 1, p + 1].filter(q => q >= 0 && q < 3) : a === 'tutti' ? [0, 1, 2] : []; };
// tutto quello che chi è di turno può fare adesso
export function azioni(st, l = st.L) {
  const A = [], E = st.E[l], S = st.S[l], ris = []; S.forEach((c, i) => { if (c.p === -1 && c.v > 0) ris.push(i); }); const n = S.filter(incampo).length, lib = postiLiberi(st, l);
  if (n < st.C && ris.length) for (const r of ris) for (const p of lib) A.push({ t: 'entra', r, p });
  S.forEach((c, k) => {
    if (!incampo(c)) return; const s = SPECIE[c.id];
    if (!c.fa) for (const m of s.m) { const M = MOSSE[m]; if (M.c > E) continue; if (M.f?.staffetta) { if (!c.im) for (const r of ris) A.push({ t: 'mossa', k, m, r }); continue; } if (M.a === 'scelta') { for (let x = 0; x < 3; x++) if (!chiuso(st, x) && (M.k === 'p' || chiE(st, 1 - l, x) && !(M.f?.attira && x === c.p && 0))) A.push({ t: 'mossa', k, m, x }); } else if (M.a === 'coppia') for (const x of [0, 1]) A.push({ t: 'mossa', k, m, x }); else if (M.a === 'fronte' || M.a === 'lati') { if (posti(m, c.p).some(p => chiE(st, 1 - l, p))) A.push({ t: 'mossa', k, m }); } else A.push({ t: 'mossa', k, m }); }
    const cp = s.i === 'agile' && !c.pa ? 0 : 1; if (!c.im && !c.pr && c.pa < 1 && E >= cp) for (let p = 0; p < 3; p++) if (p !== c.p && !chiuso(st, p) && (Math.abs(p - c.p) === 1 || s.i === 'volo' || chiuso(st, 1))) { const q = chiE(st, l, p); if (!q || !q.pr && !q.im) A.push({ t: 'passo', k, p }); }
    if (!c.im && !c.en && E >= 1) for (const r of ris) A.push({ t: 'cambio', k, r });
  });
  return A;
}
export function applica(st, a, ev) { // cambia st
  const l = st.L, S = st.S[l], c = S[a.k]; if (a.t === 'fine') return finisci(st, ev);
  if (a.t === 'entra') { const r = S[a.r]; r.p = a.p; r.en = 1; ev?.push({ t: 'entra', l, z: a.r, p: a.p }); return st; }
  if (a.t === 'passo') { st.E[l] -= SPECIE[c.id].i === 'agile' && !c.pa ? 0 : 1; c.pa++; sposta(st, l, c, a.p, ev); return st; }
  const cambia = (r, pronta) => { const p = c.p, e = S[r]; via(c); e.p = p; e.en = 1; e.fa = pronta || SPECIE[e.id].i === 'pronta' ? 0 : 1; e.pa = 0; ev?.push({ t: 'cambio', l, z: a.k, r, p }); };
  if (a.t === 'cambio') { st.E[l]--; cambia(a.r); return st; }
  const M = MOSSE[a.m], f = M.f || {}; st.E[l] -= M.c; c.fa = 1; ev?.push({ t: 'mossa', l, z: a.k, m: a.m, x: a.x, p: c.p });
  if (f.staffetta) { cambia(a.r, 1); return st; }
  if (M.k === 'p') { c.pr = { m: a.m, C: posti(a.m, c.p, a.x).filter(p => !chiuso(st, p)) }; ev?.push({ t: 'prepara', l, z: a.k, C: c.pr.C, m: a.m }); return st; }
  if (M.d) { for (const p of posti(a.m, c.p, a.x)) if (!chiuso(st, p)) { colpisci(st, l, c, a.m, p, ev); if (c.v <= 0) break; } c.ca = 0; if (f.passa && c.v > 0 && !c.im) { const L = postiLiberi(st, l).filter(p => Math.abs(p - c.p) === 1); if (L.length) sposta(st, l, c, L[0], ev); } }
  else for (const z of M.a === 'amici' ? S.filter(incampo) : [c]) { if (f.guardia) z.g = Math.max(z.g, f.guardia); if (f.spine) z.sp = f.spine; if (f.carica) z.ca = f.carica; if (f.schiva) z.sc = 1; if (f.cura) { const v = Math.min(SPECIE[z.id].v, z.v + f.cura) - z.v; z.v += v; z.ve = 0; ev?.push({ t: 'cura', l, z: S.indexOf(z), d: v, v: z.v }); } if (f.fiato) { st.E[l] = Math.min(MAXF, st.E[l] + f.fiato); ev?.push({ t: 'fiato', l, z: S.indexOf(z) }); } if (f.guardia || f.schiva || f.carica) ev?.push({ t: 'veste', l, z: S.indexOf(z), f }); }
  controlla(st); return st;
}
function finisci(st, ev) {
  const l = st.L, S = st.S[l]; // chi manca entra da solo
  for (;;) { const lib = postiLiberi(st, l), r = S.findIndex(c => c.p === -1 && c.v > 0); if (S.filter(incampo).length >= st.C || r < 0 || !lib.length) break; const p = lib.find(p => !st.S[1 - l].some(z => z.pr?.C.includes(p))) ?? lib[0]; S[r].p = p; ev?.push({ t: 'entra', l, z: r, p }); }
  if (st.reg === 'sete') { let n = 0; for (const c of S) if (incampo(c) && !c.fa) n++; if (n) { st.E[l] = Math.min(MAXF, st.E[l] + n); ev?.push({ t: 'fiato', l, z: -1, n }); } }
  if (st.reg === 'capofila') { if (l === 0) { const z = st.S[1][0]; if (st.colpita) st.fid = Math.max(0, st.fid - 1); else if (chiE(st, 0, z.p)) st.fid++; ev?.push({ t: 'fiducia', n: st.fid, giu: st.colpita }); } st.colpita = 0; controlla(st); if (st.fine !== null) return st; }
  if (st.reg === 'gelo') for (const c of S) if (incampo(c) && !c.fa && !c.pa && !c.en) togli(st, l, c, 4, ev, { gelo: 1 });
  for (const c of S) { c.im = 0; c.se = 0; } controlla(st); if (st.fine !== null) return st;
  if (l === 1) { // fine del giro: si muove il luogo
    if (st.reg === 'marea') { ev?.push({ t: 'onda', p: st.R }); for (const q of [0, 1]) { const c = chiE(st, q, st.R); if (c && SPECIE[c.id].nat !== 'acqua' && SPECIE[c.id].i !== 'volo') togli(st, q, c, 6, ev, { onda: 1 }); } st.R = [1, 2, 1, 0][st.giro % 4]; ev?.push({ t: 'marea', p: st.R }); }
    if (st.reg === 'pale' && st.giro % 2 === 0) { ev?.push({ t: 'pale' }); for (const q of [0, 1]) for (const c of st.S[q]) if (incampo(c)) { const da = c.p; c.p = (c.p + (q ? 2 : 1)) % 3; ev?.push({ t: 'sposta', l: q, z: st.S[q].indexOf(c), da, a: c.p, con: -1, insieme: 1 }); } }
    if (st.reg === 'frana' && st.giro % 3 === 0) { const da = st.R, a = (da + 1) % 3; for (const q of [0, 1]) { const c = chiE(st, q, a); if (c) { c.p = da; ev?.push({ t: 'sposta', l: q, z: st.S[q].indexOf(c), da: a, a: da, con: -1, insieme: 1 }); } } st.R = a; ev?.push({ t: 'frana', da, a }); }
    st.giro++; controlla(st); if (st.fine === null && st.giro > st.max) { const V = q => st.S[q].reduce((s, c) => s + Math.max(0, c.v), 0); st.fine = V(0) > V(1) ? 0 : 1; } if (st.fine !== null) return st;
  }
  // comincia l’altra parte
  const o = st.L = 1 - l, O = st.S[o]; st.E[o] = Math.min(MAXF, st.E[o] + (st.reg === 'sete' ? 2 : st.C === 3 ? 4 : 3)); ev?.push({ t: 'turno', l: o });
  for (const c of O) { c.g = c.sp = c.sc = 0; c.fa = c.pa = c.en = 0; if (c.p === -1 && c.v > 0 && SPECIE[c.id].i === 'riposo') c.v = Math.min(SPECIE[c.id].v, c.v + 3); }
  for (const c of [...O].filter(incampo).sort((a, b) => a.p - b.p)) if (c.pr && c.v > 0) { const { m, C } = c.pr; ev?.push({ t: 'arriva', l: o, z: O.indexOf(c), m, C }); c.pr = null; for (const p of C) if (!chiuso(st, p)) colpisci(st, o, c, m, p, ev); c.ca = 0; }
  for (const c of O) if (incampo(c)) { if (c.ve) { c.ve--; togli(st, o, c, 2, ev, { veleno: 1 }); } if (c.v > 0 && SPECIE[c.id].i === 'linfa' && c.v < SPECIE[c.id].v) { const d = Math.min(2, SPECIE[c.id].v - c.v); c.v += d; ev?.push({ t: 'cura', l: o, z: O.indexOf(c), d, v: c.v }); } }
  controlla(st); return st;
}
