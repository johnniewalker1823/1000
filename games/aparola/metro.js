// Dal testo segnato al tempo: legge le strofe, controlla da solo accenti, rime e battute, e dà la difficoltà. Nessuna pagina: si prova con node.
import { STROFE } from './strofe.js';
const { min, max, abs, round, floor } = Math, EPS = 1e-6;
const VOC = /[aeiouàèéìíòóùú]/i, pulita = s => s.replace(/[«»“”"!?.,;:()]/g, '');
// { righe, S: [{ s testo, t battito dal primo |, d quanto resta al colpo dopo, a 1 forte · .6 accento fuori dal battito · 0 debole, r riga, w parola, c continua la parola, n in quante parti è diviso il battito, k posto nel battito }], n battiti, lev }
export function leggi(v) {
  const S = [], B = v.replace(/-(?=[^\s|/])/g, '- ').split('|'); let riga = 0, w = 0, apre = true, dentro = false;
  B.forEach((b, i) => {
    const T = []; let a = 0; for (const q of b.replace(/\//g, ' / ').trim().split(/\s+/).filter(Boolean)) { if (q === '/') a++; else { T.push([q, a]); a = 0; } } const n = T.length || 1;
    T.forEach(([q, nl], k) => {
      riga += nl; if (q === '_') return; const c = /-$/.test(q), L = q.replace(/-$/, '').split('~'); let x = '', to = 0; const W = [];
      L.forEach((s, j) => { const segue = j === 0 && dentro; if (!segue) w++; const te = ton(s); W.push([w, te]); let u = s.replace(/\^/g, '').toLowerCase(); if (apre && !segue || /^«[A-ZÀ-Ú]/.test(s)) u = u.replace(/[a-zà-ú]/, m => m.toUpperCase()); apre = /[.!?]»?$/.test(s) || apre && !/[a-zà-ú]/i.test(s); x += (j ? ' ' : '') + u; dentro = false; to ||= te; });
      S.push({ s: x, t: i - 1 + k / n, n, k, W, r: riga, c: c ? 1 : 0 }); dentro = c;
    });
    if (a) riga += a;
  });
  const n = B.length - 1, P = {}; S.n = n; S.forEach((q, i) => { q.d = (S[i + 1]?.t ?? n) - q.t; q.lega = /’$/.test(q.s) && /^[aeiouhàèéìòù]/i.test(S[i + 1]?.s || '') ? 1 : 0; for (const [w, te] of q.W) (P[w] ??= []).push([q, te]); });
  for (const L of Object.values(P)) for (const [q, te] of L) { if (L.length === 1) q.mono = 1; else if (te) q.ton = 1; }
  for (const q of S) { q.a = q.k === 0 ? q.ton || q.mono ? 1 : .6 : anticipa(S, q) ? 1 : q.ton ? .6 : 0; }
  return { S, P, n, righe: riga + (S.length && S.at(-1).r === riga ? 1 : 0), lev: S[0]?.t < 0 ? S.filter(q => q.t < 0).length : 0 };
}
// tutta maiuscola, almeno una vocale: è la sillaba con l'accento («Il», «È» da sole non contano)
function ton(s) { const p = pulita(s).replace(/\^/g, '').replace(/^.*’(?=.)/, '').replace(/’/, ''); return /[AEIOUÀÈÉÌÒÙ]/.test(p) && p === p.toUpperCase(); }
const occupato = (S, t) => S.some(q => abs(q.t - t) < EPS), anticipa = (S, q) => { const z = floor(q.t + EPS) + 1; return q.k > 0 && z < S.n && (q.ton || q.mono) && !occupato(S, z) && !S.some(o => o.t > q.t + EPS && o.t < z - EPS); };
// quanto pesa un posto: il battito più delle sue parti; il primo e il terzo della battuta appena più degli altri
const peso = (q, S) => { const b = ((floor(q.t + EPS) % 4) + 4) % 4, P = []; const te = x => 5 + [.4, 0, .3, 0][((x % 4) + 4) % 4]; if (q.k === 0) P.push(te(b)); else { P.push(q.n % 2 === 0 && q.k === q.n / 2 ? 2 : 1); if (anticipa(S, q)) P.push(te(b + 1) + .6); if (q.n === 2 && !occupato(S, floor(q.t))) P.push(te(b)); } return P; };
// dalla vocale con l'accento dell'ultima parola in poi, senza guardare se è aperta o chiusa
export function rima(M, r) {
  const u = M.S.filter(q => q.r === r).at(-1), w = u.W.at(-1)[0], Z = M.P[w]; let i = Z.findIndex(z => z[1]); if (i < 0) i = 0;
  const c = Z.slice(i).map(([q], j) => { const p = q.s.split(' '); return pulita(p.length > 1 && i + j === Z.length - 1 && Z.length > 1 && q.W[0][0] === w ? p[0] : p.at(-1)).toLowerCase().replace(/^.*’(?=.)/, '').normalize('NFD').replace(/[\u0300-\u036f]/g, ''); });
  const m = /[aeiou].*/.exec(c[0]); c[0] = (m ? m[0] : c[0]).replace(/^[iu]+(?=[aeou])/, ''); return c.join('');
}
// che cosa non va in una strofa (gli articoli una, uno e la parola anche si appoggiano alla parola vicina: possono stare deboli),
// elenco vuoto se è a posto
export function esame(o) {
  const E = [], M = leggi(o.v), { S } = M; if (!S.length) return ['vuota']; if (M.n % 4) E.push(`${M.n} battiti: servono battute intere`); const nr = M.n / 4; if (M.righe !== nr) E.push(`${M.righe} righe in ${nr} battute`); if (M.righe !== o.r.length) E.push('righe e rime non tornano');
  if (/[a-zà-ú][A-ZÀ-Ú]|[A-ZÀ-Ú][a-zà-ú]{2}[A-ZÀ-Ú]/.test(o.v.replace(/[~’]/g, ' '))) E.push('maiuscole miste');
  for (const q of S) { if (!VOC.test(q.s) && !/^tic|toc/i.test(q.s)) E.push(`«${q.s}» non è una sillaba`); if (![1, 2, 3, 4].includes(q.n)) E.push(`${q.n} parti in un battito: «${q.s}»`); }
  for (const Z of Object.values(M.P)) { if (Z.length < 2) continue; const L = Z.map(z => z[0]), nome = L.map(q => q.s).join('-'), j = Z.findIndex(z => z[1]); if (Z.filter(z => z[1]).length !== 1) { E.push(`«${nome}»: serve un accento, e uno solo`); continue; } const T = peso(L[j], S); const ok = T.some(t => t >= 2 && L.every((q, i) => { if (i === j) return true; const p = peso(q, S), u = min(...p); return i > j ? u < t - EPS : abs(i - j) > 1 ? true : u < t - EPS; })); if (!ok && !/(^| )(u-n[ao]|an-che)( |$)/.test(nome)) E.push(`«${nome}»: l’accento non cade sul forte`); }
  for (let i = 0; i < M.righe; i++) { const R = S.filter(q => q.r === i); if (!R.length) { E.push(`riga ${i + 1} vuota`); continue; } const a = R[0].t, z = R.at(-1).t; if (a < i * 4 - 1 || z >= i * 4 + 4 || (a >= i * 4 + 3)) E.push(`riga ${i + 1} fuori dalla sua battuta`); }
  const G = {}; [...o.r].forEach((k, i) => { if (k !== 'X' && S.some(q => q.r === i)) (G[k] ??= []).push(rima(M, i)); }); for (const [k, L] of Object.entries(G)) { if (L.length < 2) E.push(`rima ${k} sola`); if (new Set(L).size > 1) E.push(`rima ${k}: ${L.join(' / ')}`); }
  return E;
}
// ---- quanto è difficile
export function misura(M, bpm) {
  const { S, n } = M, s = 60 / bpm, G = S.slice(1).map((q, i) => (q.t - S[i].t) * s), densa = S.length / (n * s), stretta = min(...G), F = figureDi(M); let cambi = 0, pr = 0; for (let b = 0; b < n; b++) { const k = S.filter(q => floor(q.t + EPS) === b)[0]?.n || 0; if (pr && k && k !== pr) cambi++; if (k) pr = k; }
  return densa * 5.2 + .9 / stretta + cambi * .35 + (F.has('levare') ? 3 : 0) + (F.has('controtempo') ? 4 : 0) + (F.has('terzine') ? 4 : 0) + (F.has('anticipi') ? 6 : 0) + (F.has('sedicesimi') ? 3 : 0);
}
export function figureDi(M) { const F = new Set(); for (const q of M.S) { if (q.n === 1) F.add('quarti'); if (q.n === 2) F.add('ottavi'); if (q.n === 3) F.add('terzine'); if (q.n === 4) F.add('sedicesimi'); if (q.n === 2 && q.k === 1 && !occupato(M.S, floor(q.t))) F.add('controtempo'); if (q.k && anticipa(M.S, q) && occupato(M.S, floor(q.t))) F.add('anticipi'); } if (M.lev) { F.add('levare'); F.delete('controtempo'); } for (let b = 0; b < M.n; b++) if (!M.S.some(q => floor(q.t + EPS) === b)) { F.add('pause'); break; } return F; }
export const prepara = o => { const M = leggi(o.v); return { ...o, M, d: misura(M, o.bpm) }; };
export const TUTTE = STROFE.map(prepara).sort((a, b) => a.d - b.d); TUTTE.forEach((o, i) => { o.posto = i; });
export const strofa = id => TUTTE.find(o => o.id === id);
export const testo = (M, r) => { let o = ''; for (const q of M.S) if (r === undefined || q.r === r) o += (o && !o.endsWith('~') ? '' : '') + q.s + (q.c || q.lega ? '' : ' '); return o.trim(); };
