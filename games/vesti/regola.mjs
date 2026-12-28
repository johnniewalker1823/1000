// La domanda dice la regola: qui la si rilegge da capo, senza usare il giudizio del gioco, e si controlla che ogni scelta sia giusta se e solo se la rispetta.
// node games/vesti/regola.mjs [prove per livello]
import * as Q from './prove.js'; import * as H from './armonia.js'; import { pc } from '../incima/verita.mjs';
const NOTE = { '': [0, 4, 7], m: [0, 3, 7], 7: [0, 4, 7, 10], maj7: [0, 4, 7, 11], m7: [0, 3, 7, 10], m7b5: [0, 3, 6, 10] }, C = [40, 45, 50, 55, 59, 64], mod = x => ((x % 12) + 12) % 12, N = +process.argv[2] || 20;
const suoni = p => (p.f ? p.f.map((t, i) => t < 0 ? -1 : C[i] + t).filter(m => m >= 0) : [...p.s, ...p.d]).sort((a, b) => a - b);
let n = 0, scelte = 0, male = 0, vuote = 0; const no = (...x) => { if (male++ < 12) console.log('NO', ...x); };
for (const str of ['chitarra', 'tasti']) for (let l = 1; l <= 54; l++) for (let s = 0; s < N; s++) {
  const E = Q.prova('vesti', l, str, s * 977 + l * 13); if (!E) { vuote++; continue; } n++; const P = E.P, kp = str === 'chitarra' ? 'g' : 'k';
  for (const b of E.buchi) { const a = P.acc[b], t = a.b, mel = (P.mel.find(x => x.b <= t && x.b + x.d > t) || P.mel.find(x => x.b >= t))?.m; let si = 0, ko = 0; const visti = new Set();
    E.opz[b].forEach((o, j) => { scelte++; const v = Q.giudica({ ...E, buchi: [b], scelte: { [b]: j } }, str), g = !!v.S[b].v, et = `L${l} ${str} ${JSON.stringify(o)} mel ${mel}`; let ok; if (E.tipo === 'pos') { const S = suoni(o); ok = S.at(-1) === mel && (E.v === 3 || mod(S[0]) === a.r); } else { const q = NOTE[o.q]; if (!q) return no('accordo sconosciuto', et); ok = q.includes(mod(mel - o.r)) && (!E.ruoli || H.ruolo(o, P.ton) === E.ruoli[b]); }
      if (ok !== g) no('giudizio diverso dalla domanda', et, v.S[b].F.join()); if (E.tipo === 'pos') { const S = suoni(o), D = [...v.S[b].F[0].matchAll(/il ([a-z]+[♯♭]*)|fa ([a-z]+[♯♭]*)\./gi)].map(m => pc((m[1] || m[2]).toLowerCase())); if (!D.length || !D.every(x => [mod(S[0]), mod(S.at(-1)), mod(mel), a.r].includes(x))) no('nota detta male', et, v.S[b].F[0]); }
      else { const f = v.S[b].F[0], m = f.match(/è fatto di (.+): il (\S+) /), t = NOTE[o.q].map(x => mod(o.r + x)); if (m ? m[1].split(/, | e /).map(pc).join() !== t.join() || pc(m[2]) !== mod(mel) : !/^Il \S+ c’è, ma .+: qui serviva/.test(f) || pc(f.match(/^Il (\S+)/)[1]) !== mod(mel)) no('nota detta male', et, f); }
      if (/undefined|NaN/.test(v.S[b].F.join())) no('testo', v.S[b].F.join()); g ? si++ : ko++; const c = JSON.stringify(o); if (visti.has(c)) no('doppione', et); visti.add(c); });
    if (!si) no('nessuna risposta giusta', l, str, E.seme); if (!ko) no('nessuna sbagliata', l, str, E.seme); }
  const F = Q.messa({ ...E, scelte: Q.soluzione(E, str) }, str); F.acc.forEach((a, i) => { if (a.r < 0) return; const m = Q.melDi(F, i); if (a[kp] && m != null && suoni(a[kp]).at(-1) !== m) no('melodia non in cima nella soluzione', l, str, E.seme, i); });
}
console.log(`${n} prove, ${scelte} scelte, ${vuote} senza prova, ${male} da correggere`); process.exitCode = male || vuote ? 1 : 0;
