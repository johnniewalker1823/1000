// Regole di Gaokao, senza disegno: le ore, l'energia, il sonno, i compiti, l'esame, le domande di ammissione. Si prova a migliaia con node.
import { rng } from '../../js/util.js';
import * as C from './compiti.js'; import { GIORNI, UNI } from './testi.js';
const { max, min, round, floor } = Math; export const N = GIORNI.length, cl = (x, a = 0, b = 100) => max(a, min(b, x));
export const LIV = { facile: { via: 3, tardi: .85, esa: -6 }, medio: { via: 6, tardi: 1, esa: 0 }, difficile: { via: 10, tardi: 1.15, esa: 6 } };
export const g = v => GIORNI[v.g], ore = m => `${String(floor(m / 60) % 24).padStart(2, '0')}:${String(m % 60).padStart(2, '0')}`;
export function nuova(io, livello = 'medio') { const v = { io, lv: livello, g: 0, ora: 0, en: 80, deb: 1, sal: 75, ami: 50, cas: 60, ser: 60, L: {}, noti: {}, err: [], scelta: null, f: { y: 0, x: 0, s: 0, n: 0, corso: 0, copia: 0 }, sto: [], ris: {}, seme: floor(Math.random() * 1e9) }; for (const s in C.MATERIE) v.L[s] = { l: LIV[livello].via, fila: 0, tar: 0, max: 0 }; giorno(v); return v; }
export const materie = v => v.scelta ? ['mat', v.scelta.p, 'cin', v.scelta.e[0], 'ing', v.scelta.e[1]] : ['mat', 'fis', 'cin', 'sto', 'ing'];
export function applica(v, t) { for (const p of (t || '').split(/[ ,]/).filter(Boolean)) { const [, k, n] = /^([a-z]+)([+-]\d+)$/.exec(p); if (k === 'ora') v.ora = max(18 * 60 - 60, v.ora + +n); else if (k === 'ene') v.en = cl(v.en + +n); else if (k in v.f) v.f[k] += +n; else v[k] = cl(v[k] + +n); } }
// comincia un giorno: energia dal sonno, compiti per domani
export function giorno(v) {
  const G = g(v), M = materie(v), k = v.g * 3; v.ora = G.f ? 15 * 60 : G.vigilia ? 17 * 60 : 18 * 60; v.en = cl(round((G.f || G.vigilia ? 92 : 80) - v.deb * 6 - (v.sal < 40 ? 12 : 0) - (v.ser < 25 ? 8 : 0) - (v.mal ? 20 : 0) + (G.ene || 0)), 12, 100);
  v.due = G.vigilia ? [] : [0, 1, 2].map(i => M[(k + i) % M.length]); v.tot = v.due.length; v.fatto = {}; v.min = 0; v.msg = 0; v.vid = 0;
}
// ---------- quanto costa una cosa, prima di farla
export const lento = v => v.en >= 55 ? 18 : v.en >= 30 ? 23 : 30;
const notte = v => v.ora >= 22 * 60 + 30 ? 1.6 : 1;
export const costoD = v => round(4.6 * notte(v) * LIV[v.lv].tardi * 10) / 10;
export const ATT = {
  foglio: { m: v => 3 * lento(v), e: v => -3 * costoD(v) }, errori: { m: v => min(3, v.err.length) * lento(v), e: v => -min(3, v.err.length) * costoD(v) },
  cena: { m: () => 40, e: () => 9, x: 'cas+6 ser+1' }, esci: { m: () => 45, e: () => -3, x: 'sal+6 ser+4' }, riposo: { m: () => 25, e: () => 13, x: 'ser+1' }, video: { m: () => 40, e: v => v.vid ? -4 : 2, x: 'ser+3' },
  serale: { m: () => 160, e: () => -18, x: 'ami+4' }, corso: { m: () => 120, e: () => -12, x: 'cas-1' }, sp: { m: v => g(v).sp[2], e: () => -3 }, msg: { m: () => 10, e: () => 0 },
};
// perché adesso non si può (o vuoto)
export function blocco(v, k) {
  const G = g(v), F = v.fatto; if (v.ora >= 25 * 60 + 30) return 'È troppo tardi: resta solo il letto.';
  if (k === 'cena') return F.cena ? 'Hai già cenato.' : v.ora < 17 * 60 + 30 ? 'Si cena dalle 17:30.' : v.ora > 20 * 60 + 45 ? 'La cucina è chiusa: si cenava fino alle 20:45.' : '';
  if (k === 'esci') return F.esci ? 'Per oggi basta così.' : v.ora > 22 * 60 ? 'Dopo le 22 non si esce.' : v.mal ? 'Con il raffreddore si resta in casa.' : '';
  if (k === 'riposo') return F.riposo ? 'Un altro riposo toglie il sonno di stanotte.' : ''; if (k === 'errori') return v.err.length ? '' : 'Il quaderno è vuoto: nessun errore da rifare.';
  if (k === 'serale') return v.ora > 18 * 60 ? 'Lo studio in aula comincia alle 18.' : F.cena ? 'Hai già lasciato la scuola.' : ''; if (k === 'corso') return F.corso ? 'Il corso di oggi è finito.' : v.ora > 20 * 60 ? 'Il corso chiude alle 20.' : '';
  if (k === 'sp') return !G.sp ? 'Stasera no.' : F.sp ? 'Già fatto: è stata una bella sera.' : v.ora > 22 * 60 + 15 ? 'Ormai è tardi per questo.' : ''; if (k === 'msg') return v.msg ? 'Hai già risposto.' : ''; return '';
}
export const cePosto = (v, k) => k === 'serale' ? !g(v).f && !g(v).vigilia && g(v).a > 1 : k === 'corso' ? !!g(v).f && v.f.corso > 0 && g(v).a > 1 : k === 'sp' ? !!g(v).sp : true;
// passa il tempo; se l'energia finisce ci si addormenta sul quaderno
export function passa(v, m, e) { v.ora += round(m); v.en = cl(v.en + e); if (v.en <= 0) v.crollo = 1; }
export function fai(v, k) { const a = ATT[k]; passa(v, a.m(v), a.e(v)); applica(v, a.x); if (k === 'sp') applica(v, g(v).sp[3]); if (k === 'video') v.vid++; v.fatto[k] = 1; }
export const domande = (v, k) => k === 'serale' ? 6 : k === 'corso' ? 4 : k === 'errori' ? min(3, v.err.length) : 3;
// ---------- i compiti
export const caso = v => { v.seme = (v.seme * 48271 + 11) % 2147483647; const r = rng(v.seme); r(); return r; };
export function foglio(v, k, s) {
  const r = caso(v), Q = [], n = domande(v, k), via = []; if (k === 'errori') return { k, Q: v.err.slice(0, n).map(q => ({ ...q, rif: 1 })), i: 0, ok: 0 };
  const S = k === 'serale' ? [...v.due.slice(0, 2), ...materie(v)].slice(0, 2) : [s]; let nuovi = k === 'corso' ? 2 : 1;
  for (let i = 0; i < n; i++) { const m = S[floor(i / 3) % S.length], q = C.scegli(r, m, round(v.L[m].l), { noti: v.noti, nuovi, via: via.slice(-2) }); if (!v.noti[q.a] && !via.includes(q.a)) nuovi--; via.push(q.a); Q.push({ ...q, s: m }); }
  return { k, s: S[0], S, Q, i: 0, ok: 0 };
}
// una risposta: il livello sale e scende da solo, come in js/sali.js (passi più lunghi finché non si sbaglia)
export function rispondi(v, F, ok) {
  const q = F.Q[F.i], s = q.s, L = v.L[s], n = v.noti[q.a] ||= [0, 0]; n[1]++; if (ok) { n[0]++; F.ok++; } v.sto.push([v.g, s, q.a, q.l, ok ? 1 : 0]);
  if (q.rif) { v.err = v.err.filter(e => e.d !== q.d || e.a !== q.a); if (ok) { L.l = cl(L.l + 1, 1, 60); v.ser = cl(v.ser + 1); } else v.err.push({ a: q.a, l: q.l, d: q.d, s }); }
  else if (ok) { L.fila++; L.max = max(L.max, q.l); L.l = cl(L.l + (L.tar ? L.fila > 3 ? 2 : 1 : [2, 3, 4, 5][min(3, L.fila - 1)]), 1, 60); } else { L.fila = 0; L.tar = 1; L.l = cl(L.l - 2, 1, 60); v.err.push({ a: q.a, l: q.l, d: q.d, s }); if (v.err.length > 24) v.err.shift(); }
  const min0 = F.k === 'serale' ? 160 / 6 : F.k === 'corso' ? 30 : lento(v), e = F.k === 'serale' || F.k === 'corso' ? 3 : costoD(v); passa(v, min0, -e); v.min += min0;
}
export function chiudiFoglio(v, F) { if (F.k === 'errori') return; for (const s of F.k === 'corso' ? [F.s] : F.S) { const i = v.due.indexOf(s); if (i >= 0) v.due.splice(i, 1); } if (F.k === 'serale') { v.ora = round(v.ora / 5) * 5; v.fatto.serale = 1; applica(v, 'ami+4'); } if (F.k === 'corso') { v.fatto.corso = 1; applica(v, 'cas-1'); } }
// ---------- la notte: quello che si è vissuto oggi pesa sulle settimane intorno
export function dormi(v) {
  const G = g(v), dopo = GIORNI[v.g + 1], sveglia = (dopo && dopo.f ? 8 * 60 : 6 * 60 + 40) + 24 * 60, h = max(0, (sveglia - v.ora) / 60 - (v.crollo ? 1 : 0)), R = { h: round(h * 10) / 10, crollo: v.crollo, manca: v.due.length, ami: v.ami, cas: v.cas, ser: v.ser, sal: v.sal };
  v.deb = cl(v.deb * .55 + (8 - h) * .9, 0, 8); v.sal = cl(v.sal + (h >= 7.5 ? 1 : h >= 6.5 ? -2 : h >= 5.5 ? -7 : -12)); applica(v, `ami-9 cas-9 ser-${v.min > 230 ? 13 : 9}`);
  if (v.due.length) applica(v, `cas-${v.due.length * 3} ser-${v.due.length * 2}`); v.so = (v.so || 0) + h; v.ns = (v.ns || 0) + 1; if (v.ora >= 24 * 60) v.cas = cl(v.cas - 2);
  R.t = []; v.mal = 0; if (v.sal < 24 && !G.vigilia) { v.mal = 1; v.sal = cl(v.sal + 16); R.t.push('malato'); } else if (R.manca) R.t.push('manca'); else if (h < 6) R.t.push('poco'); if (v.ser < 22) R.t.push('vuoto'); else if (v.ami < 20) R.t.push('soli'); else if (v.cas < 22) R.t.push('casa'); if (!R.t.length) R.t.push(h >= 7.4 ? 'bene' : 'cosi'); R.t = R.t.slice(0, 2); v.crollo = 0; return R;
}
export function domani(v) { v.g++; if (v.g < N) giorno(v); }
// ---------- l'esame: 7, 8 e 9 giugno. [materia, minuti veri, domande, punti]
export const prove = v => [['cin', 150, 6, 150], ['mat', 120, 6, 150], [v.scelta.p, 75, 5, 100], ['ing', 120, 6, 150], [v.scelta.e[0], 75, 4, 100], [v.scelta.e[1], 75, 4, 100]], giornoEsame = i => i < 2 ? 0 : i < 4 ? 1 : 2;
export const stanchezza = v => v.deb * .055 + max(0, 50 - v.sal) * .009 + max(0, 50 - v.ser) * .007 + max(0, 30 - v.ami) * .004 + max(0, 30 - v.cas) * .004;
const SCALA = { 6: [8, 16, 25, 34, 43, 52], 5: [8, 18, 29, 40, 52], 4: [10, 22, 34, 48] };
export function prova(v, i) {
  const [s, T, n, p] = prove(v)[i], r = caso(v), via = [], Q = SCALA[n].map(l => { const q = C.scegli(r, s, cl(l + LIV[v.lv].esa, 1, 58), { noti: {}, nuovi: 9, via }); via.push(q.a); return { ...q, s }; });
  return { i, s, T, resta: T, per: max(5, round(T / n * .84 * (1 + stanchezza(v)))), p: p / n, Q, R: Q.map(() => null), q: 0 };
}
export function consegna(E, k, ok) { if (E.R[k] !== null || E.resta < E.per) return; E.R[k] = ok ? 1 : 0; E.resta -= E.per; }
export const finita = E => E.resta < E.per || E.R.every(x => x !== null);
// materie a scelta: il punteggio parte da 30, come nel punteggio di rango (qui semplificato)
export const punti = E => { const n = E.R.filter(x => x === 1).length, x = n * E.p; return E.i >= 4 ? round(30 + x * .7) : round(x); };
export const totale = v => Object.values(v.ris).reduce((a, x) => a + x, 0);
// ---------- le domande: tre università in ordine; vale la prima la cui linea di quest'anno è sotto i punti
export function linee(v) { const r = rng(v.seme + 77); r(); return Object.fromEntries(Object.keys(UNI).map(k => [k, k === 'mestiere' ? 260 : UNI[k][0] + r.int(-13, 13)])); }
export const manca = (v, k) => UNI[k][3].filter(s => !materie(v).includes(s));
export function ammessa(v, lista, L = linee(v)) { const p = totale(v); return lista.find(k => p >= L[k]) || null; }
export const recupero = v => totale(v) >= 200 ? 'mestiere' : null;
export const vita = v => round((v.ami + v.cas + v.ser + v.sal) / 4);
export const stelle = (v, u) => { const q = totale(v) / 750 * 60 + vita(v) * .4; return !u ? q > 52 ? 1 : 0 : q >= 73 ? 3 : q >= 56 ? 2 : 1; };
