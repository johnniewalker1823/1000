// Dalle posizioni alle note: figure di accompagnamento, basso che cammina, voci che rispondono. Ogni figura passa dal controllo di suonabile.js. File puro.
import { CORDE, TIPI, cerca, diCasa, pcs } from './accordi.js'; import { U, LN, LI, accA, fineAcc, cima, corde, altreCorde } from './progetto.js'; import { modi, modiT, aggiusta, esamina, scegliCorda } from './suonabile.js';
const { max, min, abs, floor, ceil } = Math, mod = x => (x % 12 + 12) % 12;
export const FIGURE = [
  ['blocco', 'Blocco', 'Tutte le note insieme, quando cambia l’accordo.'],
  ['bassoacc', 'Basso e accordo', 'Il basso sui battiti forti, l’accordo sugli altri.'],
  ['alternato', 'Basso alternato', 'Il pollice alterna due bassi, le altre dita suonano in mezzo.'],
  ['arpeggio', 'Arpeggio', 'Le note dell’accordo una dopo l’altra, dal basso in su.'],
  ['onda', 'A onda', 'L’arpeggio sale e torna giù.'],
  ['terzine', 'A terzine', 'Arpeggio con tre note per battito.'],
  ['levare', 'In levare', 'Il basso tiene, l’accordo risponde fra un battito e l’altro.'],
  ['cammina', 'Basso che cammina', 'Un basso a ogni battito, che va verso l’accordo dopo.'],
  ['guida', 'Terza e settima', 'Solo le due note che dicono che accordo è. Senza settima, la terza e la quinta.'],
  ['risposta', 'Voce che risponde', 'Quando la melodia tiene, una voce interna si muove.'],
  ['solo', 'Solo melodia', 'Sotto non suona niente.'],
];
export const nomeF = f => FIGURE.find(x => x[0] === f)?.[1] || '';
// tre modi diversi di riempire lo stesso tratto: la figura si sceglie accordo per accordo, secondo quanto corre la melodia
const fitta = s => s.att / max(1, (s.e - s.s) / U) > .8, lunga = s => s.e - s.s >= 2 * U;
export const STILI = [
  ['calmo', 'Calmo', 'Poche note: terza e settima, e una voce che risponde quando la melodia si ferma.', s => fitta(s) || !lunga(s) ? 'guida' : 'risposta'],
  ['mosso', 'Con il basso che si muove', 'Il basso cammina da un accordo all’altro. Dove la melodia corre, resta basso e accordo.', s => fitta(s) || !lunga(s) ? 'bassoacc' : 'cammina'],
  ['arpeggiato', 'Arpeggiato', 'Le note dell’accordo scorrono sotto la melodia. Dove corre, un blocco.', (s, j) => fitta(s) || !lunga(s) ? 'blocco' : j % 2 ? 'onda' : 'arpeggio'],
];
const pulita = p => p.f ? { f: [...p.f], ...(p.d ? { d: p.d } : {}), barre: p.barre || null } : { s: [...p.s], d: [...p.d] };
export const comoda = p => p.f ? modi(p.f).length > 0 : ['s', 'd'].every(h => !p[h].length || modiT(p[h], h).length > 0);
export const posComode = (str, a, mel, prima, o) => cerca(str, a, mel, prima, o).filter(comoda);
// posizioni con la melodia dentro o al basso invece che in cima
export function altrove(str, a, mel, prima, o) { if (mel == null) return []; const R = [], V = new Set(); for (const alto of str === 'chitarra' ? [null, mel + 3, mel + 4, mel + 5, mel + 7, mel + 8, mel + 9, mel + 12] : [mel + 3, mel + 4, mel + 5, mel + 7, mel + 8, mel + 9, mel + 12]) { if (alto != null && !pcs(a).includes(mod(alto))) continue; for (const p of cerca(str, a, alto, prima, { ...o, limite: 40 })) { const M = p.f ? p.f.map((t, c) => t < 0 ? -1 : CORDE[c] + t).filter(m => m >= 0) : [...p.s, ...p.d], kk = M.join() + (p.f || ''); if (!M.includes(mel) || max(...M) === mel || V.has(kk) || !comoda(p)) continue; V.add(kk); R.push({ ...p, dove: min(...M) === mel ? 'b' : 'm' }); } } return R.sort((x, y) => x.facile - y.facile).slice(0, 5); }
// un accordo a blocco diventa note scritte: si sente uguale, ma ogni nota si può toccare
export function apri(d, str, a, fino, come = 'm') {
  const [kp, kn, kl] = LN[str], i = d.acc.indexOf(a); if (i < 0 || a.r < 0 || a[kl]) return; d.acc[i] = { ...a, [kl]: come }; const p = a[kp]; if (!p) return; const g = !!p.f, f = min(fineAcc(d, d.acc[i]), max(fino, a.b + U)), me = d.mel.find(q => q.b === a.b)?.m, N = g ? p.f.map((t, c) => ({ t, c, m: CORDE[c] + t })).filter(x => x.t >= 0) : [...p.s.map(m => ({ m, h: 's' })), ...p.d.map(m => ({ m, h: 'd' }))]; const lo = min(...N.map(x => x.m)), R = g ? corde(d, d[kn]) : null;
  for (const x of N) { if (x.m === me) continue; let e = f; if (g) for (const q of d.mel) if (q.b > a.b && q.b < e && R.get(q) === x.c) e = q.b; d[kn].push({ b: a.b, d: e - a.b, m: x.m, v: x.m === lo ? 'b' : 'i', ...(g ? { c: x.c, r: 1 } : { h: x.h }) }); }
}
// tutti gli accordi che suonano fra a e z diventano note scritte
export function libera(d, str, a, z, fino = z) { const kl = LN[str][2]; for (const x of [...d.acc]) if (x.b < z && fineAcc(d, x) > a && x.r >= 0) { if (!x[kl]) apri(d, str, x, fino); else if (x[kl] !== 'm') d.acc = d.acc.map(q => q === x ? { ...x, [kl]: 'm' } : q); } }
// toglie le note scritte del tratto; gli accordi interi tornano a suonare a blocco
export function richiudi(d, str, a, z) { const [, kn, kl] = LN[str]; taglia(d, kn, a, z); d.acc = d.acc.map(x => { if (!x[kl]) return x; const f = fineAcc(d, x), dentro = x.b >= a && (f <= z || !d[kn].some(n => n.b >= z && n.b < f)); if (!dentro) return x; const y = { ...x }; delete y[kl]; return y; }); }
const taglia = (d, kn, a, z) => { d[kn] = d[kn].flatMap(n => n.b >= z || n.b + n.d <= a ? [n] : n.b < a ? [{ ...n, d: a - n.b }] : []); };
// fra le posizioni comode, quella da cui si arriva meglio anche alle note della melodia che vengono dopo
function perTratto(d, str, x, f, L) { if (str !== 'chitarra' || L.length < 2) return L[0]; const M = d.mel.filter(n => n.b > x.b && n.b < f).map(n => n.m); let R = L[0], b = 1e9; for (const p of L.slice(0, 10)) { const T = p.f.filter(t => t > 0), lo = min(...T, 99), hi = max(...T, 0); let q = p.c; if (T.length) for (const m of M) q += min(4, ...altreCorde(m).map(([, t]) => t === 0 ? .3 : max(0, lo - 1 - t, t - max(hi, lo + 3)))) * .5; if (q < b) { b = q; R = p; } } return R; }
// ---- una figura su un tratto. tipo: nome di figura, oppure funzione (pezzo, numero) → nome. o: { bar, ton, mani, sec, fino }
export function figura(d, str, a, z, tipo, o) {
  const [kp, kn, kl] = LN[str], g = str === 'chitarra', bar = o.bar || 4, fino = o.fino ?? z; let messe = 0, senza = 0;
  { let pi = accA(d, a - 1)?.[kp] || null; d.acc = d.acc.map((x, j) => { if (x.r < 0 || x.b >= z || (d.acc[j + 1]?.b ?? 1e9) <= a) return x; if (x[kp]) { pi = x[kp]; return x; } const m = cima(d, x, d.acc[j + 1]?.b), p = perTratto(d, str, x, d.acc[j + 1]?.b ?? z, posComode(str, x, m, pi, { mani: o.mani })) || cerca(str, x, null, pi, { mani: o.mani }).find(comoda); if (!p) { senza++; return x; } messe++; pi = pulita(p); return { ...x, [kp]: pi }; }); }
  const S = []; for (const x of d.acc) { const f = fineAcc(d, x); if (x.b >= z || f <= a || x.r < 0 || !x[kp]) continue; const s = max(a, x.b), e = min(z, f); S.push({ x, s, e, tutto: x.b >= a && (f <= z || z >= fino), att: d.mel.filter(n => n.b >= s && n.b < e).length }); } if (!S.length) return { messe, senza, note: 0, corrette: 0 };
  S.forEach((s, j) => { s.f = typeof tipo === 'function' ? tipo(s, j) : tipo; }); const segna = new Map();
  for (const s of S) if (!s.tutto && !s.x[kl]) apri(d, str, d.acc.find(q => q.b === s.x.b), fino); taglia(d, kn, a, z);
  const N = [], prima = { basso: null, guida: null }; S.forEach((s, j) => { s.dopo = S[j + 1] || (accA(d, s.e)?.b === s.e ? { x: accA(d, s.e) } : null); segna.set(s.x.b, s.tutto ? s.f : 'm'); if (s.f === 'blocco' && s.tutto) return; scrivi(d, str, s, N, prima, { ...o, bar }); });
  d.acc = d.acc.map(x => { const t = segna.get(x.b); if (!t) return x; const y = { ...x }; if (t === 'blocco') delete y[kl]; else y[kl] = t; return y; }); d[kn].push(...N); d[kn].sort((x, y) => x.b - y.b || x.m - y.m); const nuove = new Set(N), corrette = aggiusta(d, str, a, z, { sec: o.sec, tocca: n => n.b >= a && n.b < z }); void nuove; return { messe, senza, note: d[kn].filter(n => n.b >= a && n.b < z).length, corrette };
}
// di che cosa è fatta la mano per quell'accordo: un basso, le voci in mezzo, un secondo basso
function mano(d, str, s, quante = 9) {
  const x = s.x, p = x[LN[str][0]], me = d.mel.find(n => n.b <= s.s && n.b + n.d > s.s)?.m ?? cima(d, x, s.e), I = TIPI[x.q], b5 = I.includes(7) ? 7 : I.includes(6) ? 6 : I.includes(8) ? 8 : 0;
  if (p.f) {
    const V = p.f.map((t, c) => ({ t, c, m: CORDE[c] + t })).filter(q => q.t >= 0), canto = V.findLast(q => q.m === me), X = V.filter(q => q !== canto).sort((q, r) => q.m - r.m); let basso = X[0] || null, dentro = X.slice(1); if (basso && basso.m >= 57 && dentro.length < 2) { dentro = X; basso = null; } dentro = dentro.slice(-quante); let altro = null, bc = 1e9; const D = p.f.map((t, c) => dentro.some(q => q.c === c) ? t : -1); if (basso) for (const [i, w] of [[b5, 0], [0, .6], [I.includes(4) ? 4 : 3, 1.2]]) for (let c = 0; c < 3; c++) for (let t = 0; t < 13; t++) { const m = CORDE[c] + t; if (m === basso.m || mod(m - x.r) !== i || m >= (dentro[0]?.m ?? 99)) continue; const F = [...D]; const urta = F[c] >= 0; F[c] = t; if (!modi(F).length) continue; const q = w + abs(t - basso.t) * .22 + (urta ? 3 : 0) + abs(m - basso.m) * .05; if (q < bc) { bc = q; altro = { t, c, m }; } } return { basso, dentro, altro, me, g: 1 };
  }
  const top = p.d.includes(me) ? me : null, d1 = p.d.filter(m => m !== top).map(m => ({ m, h: 'd' })), s1 = p.s.map(m => ({ m, h: 's' })); let basso = s1[0] || null, dentro = [...s1.slice(1).filter(q => q.m !== me), ...d1]; if (!basso && dentro.length > 2) { basso = { ...dentro[0] }; dentro = dentro.slice(1); } dentro = dentro.sort((p, q) => p.m - q.m).slice(-quante); let altro = null; if (basso) { const c = [basso.m + b5, basso.m - 12 + b5, basso.m + 12].find(m => b5 && m >= 36 && m <= 57 && m < (dentro.find(q => q.h === 'd')?.m ?? 99)); if (c) altro = { m: c, h: 's' }; } return { basso, dentro, altro, me, alti: dentro.length ? dentro : s1.slice(1) };
}
const NOTA = (q, b, d, v, o) => ({ b, d, m: q.m, v, ...(q.c != null ? { c: q.c } : { h: q.h }), ...o });
function scrivi(d, str, s, N, prima, o) {
  const { s: a, e: z, f, x } = s, bar = o.bar * U, g = str === 'chitarra', H = mano(d, str, s, g ? { alternato: 2, bassoacc: 3, levare: 3 }[f] : 9), { basso, dentro, altro } = H, su = [...dentro].sort((p, q) => p.m - q.m), batt = []; for (let t = a; t < z; t = floor(t / U) * U + U) batt.push(t); const metti = (q, b, dd, v, op) => { if (q && dd > 0 && b < z) N.push(NOTA(q, b, min(dd, z - b), v, op)); }, canta = t => d.mel.some(n => n.b === t), inizio = [a, ...batt.filter(t => t > a && t % bar === 0)], fineB = t => min(z, ...inizio.filter(q => q > t)), insieme = (t, dd, op) => su.forEach(q => { if (!d.mel.some(n => n.b === t && n.m === q.m)) metti(q, t, dd, 'i', op); });
  if (f === 'solo') return; if (f === 'blocco') { metti(basso, a, z - a, 'b', g ? { r: 1 } : {}); insieme(a, z - a, g ? { r: 1 } : {}); return; }
  if (f === 'bassoacc') { const forti = o.bar === 4 ? [0, 2] : o.bar === 6 ? [0, 3] : [0], B = batt.filter(t => t === a || t % U === 0 && forti.includes(t % bar / U)); B.forEach((t, i) => metti(i % 2 && altro ? altro : basso, t, (B[i + 1] ?? z) - t, 'b')); for (const t of batt) if (!B.includes(t)) insieme(t, U); if (batt.length === B.length) insieme(a, z - a); return; }
  if (f === 'alternato') { batt.forEach((t, i) => metti(i % 2 && altro ? altro : basso, t, (batt[i + 1] ?? z) - t, 'b')); let k = 0; for (const t of batt) if (su.length && t % U === 0 && t + 6 < z && !(t === a && z - a > U)) { const q = su[su.length - 1 - k++ % su.length]; if (!canta(t + 6)) metti(q, t + 6, 6, 'i'); } if (!k) insieme(a, z - a); return; }
  if (['arpeggio', 'onda', 'terzine'].includes(f)) {
    const p = f === 'terzine' ? 4 : 6; let L = g ? su : mancina(x, basso, su, H.me); if (!L.length) L = su; if (basso) inizio.forEach(t => metti(basso, t, fineB(t) - t, 'b', g ? {} : { d: min(fineB(t) - t, p), s: 1 })); const giro = f === 'onda' && L.length > 2 ? [...L, ...L.slice(1, -1).reverse()] : f === 'onda' && L.length === 2 ? [L[0], L[1]] : L; let k = 0; for (let t = ceil(a / p) * p; t < z; t += p) { if (basso && inizio.includes(t)) { k = 0; continue; } const q = giro[k++ % giro.length]; if (q && !d.mel.some(n => n.b === t && (n.m === q.m || abs(n.m - q.m) < 3 && !g))) metti(q, t, p, 'i', { s: 1 }); } return;
  }
  if (f === 'levare') { inizio.forEach(t => metti(basso, t, fineB(t) - t, 'b')); for (const t of batt) if (t % U === 0 && t + 6 < z) insieme(t + 6, 6, g && su.length > 1 ? { r: -1 } : {}); if (z - a < U) insieme(a, z - a); return; }
  if (f === 'cammina') { passi(x, basso, s, batt, o, str, d).forEach((q, i) => metti(q, batt[i], (batt[i + 1] ?? z) - batt[i], 'b')); const G = guida(d, str, s, prima, basso ? basso.m + 2 : 50); for (const t of inizio) { G.forEach(q => metti(q, t, min(U, z - t), 'i')); if (fineB(t) - t >= 3 * U) G.forEach(q => metti(q, t + U + 6, 6, 'i')); } return; }
  if (f === 'guida') { guida(d, str, s, prima).forEach(q => metti(q, a, z - a, 'i')); return; }
  if (f === 'risposta') {
    const L = d.mel.filter(n => n.b >= a && n.b < z), vuoti = []; let da = a; for (const n of [...L, { b: z, d: 0 }]) { if (n.b - da >= 2 * U) vuoti.push([da + U, n.b]); da = max(da, n.b); } const primo = vuoti[0]?.[0] ?? z; inizio.forEach(t => metti(basso, t, fineB(t) - t, 'b')); const due = su.slice(-2); due.forEach(q => { if (!d.mel.some(n => n.b === a && n.m === q.m)) metti(q, a, primo - a, 'i'); }); if (!due.length) return;
    const sc = scala(o.ton, x); let cur = due.at(-1).m; for (const [t0, t1] of vuoti) { const me = d.mel.find(n => n.b <= t0 && n.b + n.d > t0)?.m ?? H.me ?? 99, passo = t1 - t0 >= 2 * U ? U : 6, n = min(4, floor((t1 - t0) / passo)), giu = cur - 2 * n > 50 && (cur > 57 || cur + 2 * n >= me); let m = cur; for (let i = 0; i < n; i++) { let q = m; for (let w = 0; w < 3; w++) { q += giu ? -1 : 1; if (sc.includes(mod(q))) break; } if (q >= me || q < 48) break; m = q; metti(str === 'chitarra' ? conCorda(q, due) : { m: q, h: q < 55 ? 's' : 'd' }, t0 + i * passo, passo, 'i'); } cur = m; } return;
  }
}
const scala = (k, x) => { const S = k ? (k.min ? [0, 2, 3, 5, 7, 8, 10] : [0, 2, 4, 5, 7, 9, 11]).map(i => mod(k.pc + i)) : [], P = pcs(x); return [...new Set([...S.filter(q => P.includes(q) || !P.some(r => mod(q - r) === 1 && !S.includes(r))), ...P])]; };
const conCorda = (m, vicino) => { const t = vicino.filter(q => q.t > 0).map(q => q.t), ma = t.length ? t.reduce((a, b) => a + b) / t.length : 2; let R = null, b = 1e9; for (const [c, f] of altreCorde(m)) { const q = (f ? abs(f - ma) : 1) + (c < 2 ? 2 : 0); if (q < b) { b = q; R = { m, c, t: f }; } } return R; };
// la mano sinistra che arpeggia da sola: fondamentale, quinta, ottava, decima
function mancina(x, basso, su, me) { if (!basso) return su; const I = TIPI[x.q], b5 = [7, 6, 8].find(i => I.includes(i)), t = [3, 4].find(i => I.includes(i)), B = basso.m, r = mod(B - x.r), L = r ? [] : [b5, 12, t && 12 + t].filter(Boolean).map(i => B + i).filter(m => m < (me ?? 99) - 1 && m < 64); return L.length > 1 ? L.map(m => ({ m, h: 's' })) : su; }
// terza e settima (o quinta), vicine a quelle di prima e sotto la melodia
function guida(d, str, s, prima, sopraBasso) {
  const x = s.x, I = TIPI[x.q], t = [3, 4, 5, 2].find(i => I.includes(i)), se = [10, 11, 9].find(i => I.includes(i) && i !== t) ?? [7, 6, 8].find(i => I.includes(i)), M = d.mel.filter(n => n.b < s.e && n.b + n.d > s.s).map(n => n.m), me = min(...M, 79), g = str === 'chitarra'; let R = null, b = 1e9;
  for (let p = sopraBasso ? max(50, sopraBasso) : 48; p < me - 1; p++) for (let q = p + 1; q < min(me, p + 12); q++) { const P = [mod(p - x.r), mod(q - x.r)]; if (!(P.includes(t) && P.includes(se))) continue; const base = (prima.guida ? abs(p - prima.guida[0]) + abs(q - prima.guida[1]) : abs(p - 55) * .4 + abs(q - 60) * .4) + (q - p < 3 ? 2 : 0); if (!g) { if (base < b) { b = base; const h = q - p <= 9 && me - p <= 14 ? 'd' : 's'; R = [{ m: p, h }, { m: q, h: me - q <= 12 ? 'd' : 's' }]; } continue; } const F0 = x.g?.f?.filter(y => y > 0) || [], ma = F0.length ? F0.reduce((y, w) => y + w) / F0.length : 4, canto = d.mel.find(n => n.b <= s.s && n.b + n.d > s.s)?.m; for (const [c, f] of altreCorde(p)) for (const [c2, f2] of altreCorde(q)) { if (c2 === c || c < 1 || c2 > 4 || sopraBasso && c < 2) continue; const F = [-1, -1, -1, -1, -1, -1]; F[c] = f; F[c2] = f2; let k = base + abs(f - ma) * .5 + abs(f2 - ma) * .5 + abs(c2 - c - 1) * .5; if (canto != null) { let ok = false; for (const [c3, f3] of altreCorde(canto)) if (F[c3] < 0) { const G = [...F]; G[c3] = f3; if (modi(G).length) { ok = true; break; } } if (!ok) k += 20; } if (!modi(F).length) continue; if (k < b) { b = k; R = [{ m: p, c, t: f }, { m: q, c: c2, t: f2 }]; } } }
  if (R) prima.guida = R.map(q => q.m); return R || [];
}
// il basso che cammina: parte dal basso dell'accordo, passa per la scala, arriva a mezzo tono o a un tono dall'accordo dopo
function passi(x, basso, s, batt, o, str, d) {
  if (!basso) return batt.map(() => null); const g = str === 'chitarra', lo = g ? CORDE[0] : 34, hi = g ? 54 : 55, n = batt.length, sc = scala(o.ton, x), PC = pcs(x), dop = s.dopo?.x, rd = dop?.r >= 0 ? (dop.bs ?? dop.r) : x.bs ?? x.r, pd = dop?.[LN[str][0]], pdm = pd ? pd.f ? min(...pd.f.map((t, c) => t < 0 ? 999 : CORDE[c] + t)) : pd.s[0] : null; let m0 = basso.m; while (m0 > (g ? hi : 50)) m0 -= 12; while (m0 < lo) m0 += 12; let arrivo = null; for (let m = lo; m <= hi; m++) if (mod(m) === rd) { const q = abs(m - m0) + (m === m0 ? 5 : 0) + (pdm != null && m !== pdm ? 2 : 0); if (arrivo == null || q < arrivo[1]) arrivo = [m, q]; } const z = arrivo[0];
  // con la melodia che suona in quel momento la mano ci arriva?
  const Rm = g ? corde(d, []) : null, canta = g ? batt.map(t => { const n = d.mel.find(q => q.b <= t && q.b + q.d > t); return n && Rm.get(n) >= 0 ? [Rm.get(n), n.m - CORDE[Rm.get(n)]] : null; }) : null, insieme = (i, c, t) => { const F = [-1, -1, -1, -1, -1, -1]; if (canta[i]) { if (canta[i][0] === c) return false; F[canta[i][0]] = canta[i][1]; } F[c] = t; return modi(F).length > 0; }, arriva = g ? (i, m) => altreCorde(m).some(([c, t]) => c < 3 && insieme(i, c, t)) : null;
  // si prova ogni cammino breve e si tiene il più liscio
  let R = [m0], b = 1e9; const va = (L, c) => { if (c >= b) return; const i = L.length; if (i === n) { const u = abs(L.at(-1) - z), k = c + (n === 1 ? 0 : u === 1 ? 0 : u === 2 ? .3 : u === 5 || u === 7 ? 1.2 : 3 + u * .2); if (k < b) { b = k; R = L; } return; } const u = L.at(-1), ul = i === n - 1; for (let m = max(lo, u - 7); m <= min(hi, u + 7); m++) { if (m === u) continue; const pc = mod(m), dentro = PC.includes(pc), sca = sc.includes(pc); if (!dentro && !sca && !(ul && abs(m - z) === 1)) continue; const w = abs(m - u); let k = dentro ? 0 : sca ? .35 : .5; k += w <= 2 ? 0 : w <= 4 ? .35 : .9; if (i > 1 && (m - u) * (u - L[i - 2]) < 0) k += .45; if (L.includes(m)) k += 1.1; if (arriva && !arriva(i, m)) k += 6; if (m === z && ul) k += 2; if ((batt[i] % (o.bar * U)) / U === 2 && !dentro) k += .4; va([...L, m], c + k); } }; va([m0], 0); if (n === 1) R = [m0];
  if (!g) return R.map(m => ({ m, h: 's' })); const T = x.g?.f?.filter(t => t > 0) || [], ma = T.length ? T.reduce((p, q) => p + q) / T.length : 2; let uf = null; return R.map((m, i) => { if (!i && m === basso.m) { uf = basso.t; return basso; } let q = null, qc = 1e9; for (const [c, t] of altreCorde(m)) { if (c > 2) continue; const k = (t ? abs(t - ma) : .8) + (uf != null && t ? abs(t - uf) * .3 : 0) + c * .1 + (t > 12 ? 5 : 0) + (insieme(i, c, t) ? 0 : 8); if (k < qc) { qc = k; q = { m, c, t }; } } uf = q?.t ?? uf; return q; });
}
// ---- tre arrangiamenti dello stesso tratto, ognuno su una copia
export const copiaD = d => Object.fromEntries([...LI.map(k => [k, [...(d[k] || [])]])]);
export function riempi(d, str, a, z, o) { return STILI.map(([id, n, w, f]) => { const D = copiaD(d), r = figura(D, str, a, z, f, o); return { id, n, w, d: D, ...r, no: esamina(D, str, a, z, { sec: o.sec }).filter(p => p.b >= a && p.g > 1).length }; }); }
// rifare la figura quando cambia l'accordo o la posizione sotto; le note ritoccate a mano non si toccano
export function rifai(d, str, b, o) { const kl = LN[str][2], x = accA(d, b); if (!x || !x[kl] || x[kl] === 'm') return false; figura(d, str, x.b, min(fineAcc(d, x), o.fino), x[kl], o); return true; }
// scrivere una nota libera: il basso è una voce sola, le interne possono essere più d'una
export function mettiLibera(d, str, n, fino) {
  const kn = LN[str][1]; libera(d, str, n.b, n.b + 1, fino); if (str === 'chitarra' && n.c == null) { const c = scegliCorda(n.v === 'b' ? { ...d, ng: d.ng.filter(x => x.v !== 'b' || x.b + x.d <= n.b || x.b >= n.b + n.d) } : d, n); if (c == null) return null; n = { ...n, c }; } if (str === 'tasti' && !n.h) n = { ...n, h: n.v === 'b' || n.m < 55 ? 's' : 'd' };
  d[kn] = d[kn].flatMap(x => { const stessa = n.v === 'b' && x.v === 'b' || x.m === n.m && (str === 'tasti' || x.c === n.c); if (!stessa || x.b + x.d <= n.b || x.b >= n.b + n.d) return [x]; return x.b < n.b ? [{ ...x, d: n.b - x.b }] : []; }); d[kn].push(n); return n;
}
void diCasa;
