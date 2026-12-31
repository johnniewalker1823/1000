// node games/lupi/prova.mjs [partite]: partite intere giocate da sole. Chi vince, e quanto conta ragionare.
import * as R from './regole.js'; import * as M from './mente.js'; import { compagnia } from './gente.js';
export function partita(z, n, o = {}) {
  const s0 = { z }, C = compagnia(s0, n), s = R.nuova({ nomi: C.map(c => c.n), psi: C.map((c, i) => o.psi?.[i] || c.psi), z: s0.z, ruolo: o.ruolo, scoperte: o.scoperte }); s.auto = 1; const caos = o.caso === 1;
  for (let g = 0; g < 30 && !s.fine; g++) {
    const V = M.scelteNotte(s); if (caos) { const r = s.r[0], L = R.vivi(s).filter(x => x); if (r === 'veggente') V.guarda = R.pesca(s, L); if (r === 'guardia') V.protegge = R.pesca(s, L); }
    R.notte(s, V); if (s.fine) break;
    while (!M.giornoFinito(s)) { let d = M.discorso(s); if (!d) break; if (caos && d.a === 0) d = { a: 0, t: 'accusa', b: R.pesca(s, R.vivi(s).filter(x => x)), f: null }; o.pre?.(s, d); M.ascolta(s, d); }
    M.chiudi(s); for (const i of R.ordine(s)) R.accusa(s, i, caos && i === 0 ? R.pesca(s, R.vivi(s).filter(x => x)) : M.indica(s, i)); M.giravolte(s);
    for (const i of s.ind) { const d = M.arringa(s, i); o.pre?.(s, d); M.ascolta(s, d); } s.parl = {};
    const B = {}; for (const i of R.giurati(s)) B[i] = caos && i === 0 ? R.pesca(s, s.ind) : M.ballotta(s, i); R.condanna(s, B);
  }
  return s;
}
if (!process.argv[1]?.endsWith('prova.mjs')) { /* usato da altri */ } else if (process.argv[2] === 'conta') { // chi ragiona contro chi va a caso, stesso posto e stesso ruolo: node prova.mjs conta 8 paesano 400
  const [, , , n, ruolo, N] = process.argv, acuto = { occhio: 1, memoria: 1, voti: 1, parole: 1, fede: .6, gregge: 0, coraggio: .8, lingua: .9, lupo: 'cinico' }, q = o => { let v = 0, h = 0, t = 0; for (let k = 0; k < +N; k++) { const s = partita(k * 7919 + 77, +n, { ruolo, ...o }); v += R.vince(s, 0); for (const f of s.L) if (f.a === 0 && f.t === 'nom') { t++; h += s.r[f.b] === 'lupo'; } } return Math.round(v / N * 100) + '% (indica un lupo ' + Math.round(h / t * 100) + '%)'; };
  console.log(n, ruolo, 'a caso', q({ caso: 1 }), 'uno della compagnia', q({}), 'ragiona', q({ psi: [acuto] }));
} else {
  const N = +process.argv[2] || 300, pc = x => Math.round(x * 100), t0 = Date.now();
  for (const n of [8, 9, 10, 11, 12]) { let p = 0, g = 0; for (let k = 0; k < N; k++) { const s = partita(k * 7919 + n, n); p += s.fine === 'paese'; g += s.gi; } console.log(n, 'giocatori: vince il paese', pc(p / N) + '%', 'giorni', (g / N).toFixed(1), (Date.now() - t0) + ' ms'); }
  // quanto spesso succede ogni gesto, per tarare LR
  const Q = {}, B = {}; for (let k = 0; k < N * 2; k++) { const n = 8 + k % 5, s = partita(k * 104729 + 5, n), W = R.lupi(s), l = x => W.includes(x) ? 1 : 0; for (const f of s.L) { if (f.t === 'bal') { if (l(f.b) !== l(f.c)) { const q = B[l(f.a)] ||= [0, 0]; q[l(f.b)]++; } continue; } if (!M.LR[f.t] || f.f) continue; const q = Q[f.t] ||= [0, 0, 0, 0]; q[l(f.a) * 2 + (f.b >= 0 ? l(f.b) : 0)]++; } }
  for (const t in Q) console.log(t, Q[t].join(' ')); console.log('ballottaggio lupo contro umano: umani', B[0], 'lupi', B[1]);
}
