// node controlla.mjs: ogni schema ha un solo finale, i legami scritti ci sono tutti, e segnala parole vicine di significato non legate
import { SCHEMI } from './schemi.js'; import { legami, finali, piana, inpiu, chiave, BASE } from './regole.js'; import { TUTTE } from '../crittografate/vocabolario.mjs'; import { vicine } from '../../js/vicine.js';
const F = new Set(TUTTE), V = await vicine('it'), PM = new Map(V.w.map((w, i) => [piana(w), i])), sim = (a, b) => { const x = PM.get(piana(a)), y = PM.get(piana(b)); return x === undefined || y === undefined ? 0 : V.sim(x, y); }; let ko = 0, coppie = 0, piste = 0; const usi = {}, tipi = {};
for (const s of SCHEMI) {
  const W = [...s.c.flat(), s.z], no = []; if (new Set(W.map(piana)).size !== W.length) no.push('parola doppia'); for (const [a, b] of s.c) { coppie++; const k = chiave(a, b), L = legami(a, b); if (!BASE.has(k)) no.push(`${a}-${b} non è nell’elenco`); tipi[L[0]?.t] = (tipi[L[0]?.t] || 0) + 1; } for (const w of W) usi[w] = (usi[w] || 0) + 1;
  const u = finali(W, null, 3); if (u.R.length !== 1 || W[u.R[0][0]] !== s.z) no.push('finali: ' + u.R.length); if (u.E[W.length - 1].length) no.push(`${s.z} ha un legame con ${u.E[W.length - 1].map(i => W[i])}`); piste += u.E.reduce((a, x) => a + x.length, 0) / 2 - s.c.length;
  for (let i = 0; i < W.length; i++) for (let j = i + 1; j < W.length; j++) if (!legami(W[i], W[j]).length) { const a = piana(W[i]), b = piana(W[j]); if (F.has(a + b) || F.has(b + a)) no.push(`${W[i]}+${W[j]} forma una parola`); if (inpiu(a, b)) no.push(`${W[i]}/${W[j]} una lettera in più`); if (sim(a, b) > .42) no.push(`${W[i]}~${W[j]} vicine ${sim(a, b).toFixed(2)}`); }
  if (no.length) { ko++; console.log(s.id, no.join('; ')); }
}
console.log(SCHEMI.length, 'schemi,', coppie, 'coppie,', piste, 'false piste, da guardare', ko, JSON.stringify(tipi), 'parole usate più di 3 volte:', Object.entries(usi).filter(x => x[1] > 3).map(x => x.join(' ')).join(', '));
