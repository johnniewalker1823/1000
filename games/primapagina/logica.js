// Regole di «Chi sale, chi scende»: dalle notizie alle conseguenze, lungo la rete delle cause. Niente disegno: si prova a migliaia con node.
import { NODI, LEGAMI } from './rete.js';
import { NOTIZIE } from './notizie.js';
export { NODI, LEGAMI, NOTIZIE };
export const DA = {}, ARCO = {}; for (const [da, a, z, sp, su, giu, lento] of LEGAMI) { const e = { da, a, z, sp, su, giu, lento: !!lento }; (DA[da] ||= []).push(e); ARCO[da + '>' + a] = e; }
export const BENI = Object.keys(NODI).filter(k => NODI[k][0] !== 'f'), nomeDi = k => NODI[k][1], zone = k => NODI[k][3].split(' ');
// «Il caffè costa di più», «Bar Tazzalta guadagna di meno», «Piove quasi ogni giorno»
export const dice = (k, v) => { const [sp, nome, x] = NODI[k]; return sp === 'f' ? x[v > 0 ? 0 : 1] : sp === 'm' ? `${x} ${v > 0 ? 'di più' : v < 0 ? 'di meno' : 'come prima'}` : v ? `${nome} guadagna ${v > 0 ? 'di più' : 'di meno'}` : `${nome} non si muove`; };
// effetti con due facce, che la rete non misura: non si chiedono mai (chi ripara i tetti lavora di più ma paga di più il legno; con la benzina a poco si gira di più e si ripara di più)
const DUBBI = { petrolio: ['offic', 'usate', 'clima'], tempeste: ['edile'], cantieri: ['edile', 'cavi'], caldo: ['treni', 'autob', 'autoe', 'bici', 'trattori', 'edile'], freddo: ['treni'], tassi: ['viaggi', 'giocatt', 'gioielli'], moneta: ['aerei'], dacasa: ['giochi', 'usate', 'offic'] };
// cose che toccano un po' tutto: non si dà mai per scontato che restino ferme
const LARGHE = new Set(['petrolio', 'gas', 'luce', 'noli', 'navi', 'camion', 'scatole']);
const MAX = 6, TEMPO = new Set(['gelo', 'secco', 'vento', 'pioggia', 'neve']), FUORI = new Set(['campo', 'miniera', 'monte', 'mare', 'fabbrica', 'bosco', 'strada']);
// tutte le strade da una notizia a ogni cosa: { bene: [[passi]] }, passo = { da, a, v, f, sp, lento }
const memo = new Map();
export function strade(x) {
  const q = x.k + '|' + x.t + x.u.map(y => y[0] + y[1]); if (memo.has(q)) return memo.get(q); const S = {};
  const va = p => { const u = p.at(-1); (S[u.a] ||= []).push(p); if (p.length >= MAX) return; for (const e of DA[u.a] || []) { if (p.some(y => y.a === e.a) || u.sp === 'c' && NODI[u.a][0] === 'a' && e.sp === 'd') continue; const v = u.v * e.z; va([...p, { da: u.a, a: e.a, v, f: u.v > 0 ? e.su : e.giu, sp: e.sp, lento: e.lento }]); } };
  for (const [a, v, f] of x.u) if (v) va([{ da: null, a, v, f, sp: 'n' }]); for (const k in S) S[k].sort((a, b) => a.length - b.length); memo.set(q, S); return S;
}
const zoneMemo = new Map();
function vicino(x, k) { // la notizia potrebbe toccare questa cosa anche senza una strada scritta?
  const q = x.k + '|' + x.t + x.u.map(y => y[0] + y[1]); let Z = zoneMemo.get(q); if (!Z) { Z = new Set(); for (const [a] of x.u) { zone(a).forEach(z => Z.add(z)); for (const e of DA[a] || []) zone(e.a).forEach(z => Z.add(z)); } if (x.tt) Z.add('tutto'); const [l, m] = x.f.split(' '); if (TEMPO.has(m) && FUORI.has(l)) ['campi', 'cibo', 'viaggi', 'casa', 'energia', 'svago'].forEach(z => Z.add(z)); zoneMemo.set(q, Z); } return Z.has('tutto') || LARGHE.has(k) || zone(k).some(z => Z.has(z));
}
// effetto di una sola notizia su un bene: { v, via } oppure null se non si può dire con sicurezza
export function effetto(x, k) {
  if (x.no) return { v: 0, m: 'niente' }; if (x.at) return { v: 0, m: x.u[0][0] === k || ARCO[x.u[0][0] + '>' + k] ? 'atteso' : 'lontano' };
  if (x.x?.includes(k)) return null; const P = strade(x)[k]; if (!P) return vicino(x, k) ? null : { v: 0, m: 'lontano' }; const v = P[0].at(-1).v; if (P.some(p => p.at(-1).v !== v) || P.some(p => p.some((e, i) => DUBBI[e.a]?.includes(k) && i < p.length - 1))) return null; return { v, via: P[0], P };
}
// effetto di tutta la pagina. o: { q: 'oggi' | 'poi', m: { bene: merce di cui ha il magazzino pieno } }
export function esito(N, k, o = {}) {
  const annullate = new Set(N.filter(x => x.di).map(x => x.di)); let v = 0, via = null, da = -1, m = 'lontano', vie = [];
  for (const [i, x] of N.entries()) {
    if (x.di || annullate.has(x.k)) { const a = x.di ? NOTIZIE.find(y => y.k === x.di) : x, e = effetto(a, k); if (e === null || e.v) m = 'annulla'; continue; } const e = effetto(x, k); if (o.q === 'poi' && x.b) { if (!e || e.v) m = 'passata'; continue; } if (!e) return null; if (!e.v) { if (e.m === 'atteso' || e.m === 'niente' && x.cit?.includes(k)) m = e.m; continue; }
    if (o.q === 'oggi' && e.P.some(p => p.some(y => y.lento))) return null; if (v && e.v !== v) return null; v = e.v; vie.push([i, e.via]); if (!via || e.via.length < via.length) { via = e.via; da = i; }
  }
  if (v && o.q === 'oggi' && o.m?.[k]) { return { v: 0, m: 'scorta', via, da, vie, avr: v }; } if (!v) return { v: 0, m, da: -1 }; return { v, via, da, vie };
}
// può avere il magazzino pieno solo chi è toccato soltanto dal costo di quella merce
export function scortaDi(N, k) { if (NODI[k][0] !== 'a') return null; let g = null; for (const x of N) { if (x.no || x.at) continue; const e = effetto(x, k); if (!e) return null; if (!e.v) continue; if (x.b) return null; for (const p of e.P) { const u = p.at(-1); if (u.sp !== 'c' || NODI[u.da]?.[0] !== 'm' || ['noli', 'luce', 'gas'].includes(u.da) || g && g !== u.da) return null; g = u.da; } } return g; }
// ---------- che cosa si chiede a ogni livello
export function regole(l) {
  return { n: l < 6 ? 2 : l < 18 ? 3 : l < 40 ? [3, 4] : 4, lega: l < 8 ? 1 : l < 20 ? 2 : 3, almeno: l < 12 ? 0 : l < 32 ? 2 : 3, zeri: l < 10 ? 0 : l < 20 ? 1 : 2, vuota: l < 14 ? 0 : .28, due: l < 22 ? 0 : l < 40 ? .4 : .6, attese: l < 26 ? 0 : .28, tempo: l < 34 ? 0 : .35, smentita: l < 46 ? 0 : .22, tre: l < 50 ? 0 : .4, inversa: l < 30 ? 0 : .2, catena: l < 18 ? 0 : .2 };
}
// spazio che i titoli occupano nella pagina: tre notizie insieme devono restare leggibili anche su un telefono piccolo
export const alta = N => { const a = N.length > 2 ? 25 : 20, b = N.length > 2 ? 30 : 26, h = N.length > 2 ? 17 : 19; return N.reduce((t, x) => t + Math.ceil(x.t.length / a) * h + Math.ceil(x.s.length / b) * 17, 0); };
const pari = (a, b) => a.k !== b.k && !a.u.some(([n]) => b.u.some(([m]) => m === n));
const vere = L => L.filter(x => !x.no && !x.at && !x.di && !x.b);
function candidati(N, R, o) {
  const C = { 1: [], '-1': [], 0: [] }; for (const k of BENI) { const e = esito(N, k, o); if (!e) continue; if (e.v && e.via.length - 1 > R.lega) continue; if (!e.v && e.m === 'scorta' && e.via.length - 1 > R.lega) continue; C[e.v].push([k, e]); } return C;
}
// una pagina con le sue cose da assegnare. L = notizie in ordine di preferenza (prima quelle mai viste)
export function pagina(r, l, L, forza = {}) {
  const R = { ...regole(l), ...forza }, V = vere(L), n = Array.isArray(R.n) ? r.pick(R.n) : R.n; let giro = 0;
  for (const prima of [...V, ...V]) {
    giro++; if (l < 26 && prima.sor) continue; const N = [prima], o = {}; const altra = P => { const c = P.find(x => N.every(y => pari(x, y)) && alta([...N, x]) <= (N.length > 1 ? 210 : 176)); if (c) N.push(c); return c; };
    const tempo = r() < R.tempo, max = tempo ? 2 : 3; let sm = 0;
    if (!tempo && r() < R.smentita) { const s = r.shuffle(L.filter(x => x.di)).find(x => { const a = NOTIZIE.find(y => y.k === x.di); return a && pari(a, prima) && alta([prima, a, x]) <= 210; }); if (s) { N.push(NOTIZIE.find(y => y.k === s.di), s); sm = 1; } }
    if (tempo) { o.q = r() < .5 ? 'oggi' : 'poi'; o.m = {}; if (r() < (o.q === 'poi' ? .75 : .3)) altra(L.filter(x => x.b)); }
    if (N.length < max && !sm && r() < R.due) altra(V.slice(giro)); if (N.length < max && r() < R.attese) altra(L.filter(x => x.at)); if (N.length < max && r() < R.vuota) altra(L.filter(x => x.no)); if (N.length < max && R.tre && r() < R.tre && !sm) altra(V.slice(giro + 5));
    if (tempo) { const K = r.shuffle([...BENI]).filter(k => { const g = scortaDi(N.filter(x => !x.di && !N.some(y => y.di === x.k)), k); return g && (o.m['#'] = g); }).slice(0, 9); delete o.m['#']; for (const k of K) o.m[k] = scortaDi(N.filter(x => !x.di && !N.some(y => y.di === x.k)), k); }
    const C = candidati(N, R, o); for (const v in C) r.shuffle(C[v]);
    // gli immobili che insegnano qualcosa vengono prima di quelli che non c'entrano
    C[0].sort((a, b) => (a[1].m === 'lontano') - (b[1].m === 'lontano') || (N.some(x => x.cit?.includes(b[0])) - N.some(x => x.cit?.includes(a[0])))); if (r() < .3) r.shuffle(C[0]);
    // versi scelti prima delle cose: quasi mai tutti uguali
    let W = null; for (let t = 0; t < 14 && !W; t++) { const z = R.zeri && r() < (N.some(x => x.no || x.at || x.di || x.b) || o.q === 'oggi' && Object.keys(o.m).length ? .9 : .5) ? r.int(1, Math.min(R.zeri, n - 1)) : 0, w = Array.from({ length: n }, (_, i) => i < z ? 0 : r() < .5 ? 1 : -1), D = new Set(w); if (D.size < 2 && r() < .9) continue; if ([1, -1, 0].every(v => w.filter(x => x === v).length <= C[v].length)) W = w; } if (!W) continue;
    const lung = e => e[1].via ? e[1].via.length - 1 : 0, T = []; for (const v of [1, -1, 0]) { const q = W.filter(x => x === v).length; if (!q) continue; let P = C[v]; if (v && R.almeno && P.some(e => lung(e) >= R.almeno)) P = [...P.filter(e => lung(e) >= R.almeno).slice(0, l < 45 ? 1 : l < 53 ? 2 : 3), ...P].filter((e, i, A) => A.indexOf(e) === i); T.push(...P.slice(0, q)); }
    if (R.almeno && r() > .2 && !T.some(e => lung(e) >= Math.min(R.almeno, giro > V.length ? 0 : giro > V.length * .6 ? 1 : 9))) continue; if (N.length > 1 && !sm && !N.some(x => x.no || x.at || x.b) && !N.every((x, i) => T.some(e => e[1].vie?.some(y => y[0] === i)))) continue;
    r.shuffle(T); const ord = r.shuffle(N.map((_, i) => i)); if (sm) { const a = ord.findIndex(i => N[i].di), b = ord.findIndex(i => N.some(y => y.di === N[i].k)); if (a < b) [ord[a], ord[b]] = [ord[b], ord[a]]; } const NN = ord.map(i => N[i]);
    const M = o.m ? Object.fromEntries(Object.entries(o.m).filter(([k]) => T.some(e => e[0] === k))) : null; return { k: 'pag', l, N: NN, T: T.map(e => e[0]), q: o.q || null, m: M, z: R.zeri ? 1 : 0, ok: T.map(e => esito(NN, e[0], { q: o.q, m: M || {} })) };
  }
  return null;
}
// si vede che cosa si è mosso: quale notizia lo spiega?
export function inversa(r, l, L) {
  const R = regole(l), V = vere(L).filter(x => l > 40 || !x.sor); for (const x of [...V, ...V]) {
    const C = candidati([x], R, {}), A = r.shuffle([...C[1], ...C[-1]]); if (A.length < 3 || !C[1].length || !C[-1].length) continue; const T = [C[1][r.int(0, C[1].length - 1)], C[-1][r.int(0, C[-1].length - 1)]]; for (const e of A) if (T.length < (l > 44 ? 4 : 3) && !T.includes(e)) T.push(e); r.shuffle(T);
    const falsa = y => { if (y.k === x.k) return 0; let c = 0, ug = 0; for (const [k, e] of T) { const f = effetto(y, k); if (f && f.v !== e.v) c++; else if (f?.v === e.v) ug++; } return c ? 1 + ug + (T.some(([k]) => strade(y)[k]) ? 1 : 0) : 0; };
    const F = r.shuffle([...V]).map(y => [falsa(y), y]).filter(y => y[0] > 1), opp = F.find(([, y]) => y.u[0][0] === x.u[0][0]), S = []; if (opp && r() < .7) S.push(opp[1]); for (const [, y] of F.sort((a, b) => b[0] - a[0]).slice(0, 12).sort(() => r() - .5)) if (S.length < 2 && S.every(z => z.u[0][0] !== y.u[0][0]) && y.u[0][0] !== x.u[0][0]) S.push(y); if (S.length < 2) continue;
    const O = r.shuffle([x, ...S]); return { k: 'inv', l, O, g: O.indexOf(x), T: T.map(e => e[0]), ok: T.map(e => esito([x], e[0])) };
  } return null;
}
// le strade di pezzi che arrivano davvero in fondo
export function reggono(x, P, t, v, n) { const out = []; const va = (S, u) => { if (S.length === n) { const e = ARCO[u[0] + '>' + t]; if (e && u[1] * e.z === v) out.push(S); return; } P.forEach((p, i) => { if (S.includes(i)) return; if (!u ? x.u.some(([a, w]) => a === p[0] && w === p[1]) : ARCO[u[0] + '>' + p[0]] && u[1] * ARCO[u[0] + '>' + p[0]].z === p[1]) va([...S, i], p); }); }; va([], null); return out; }
// la catena da mettere in ordine: i passaggi mescolati, con qualche intruso
export function catena(r, l, L) {
  const R = regole(l), V = vere(L).filter(x => !x.sor), meno = l < 28 ? 2 : 3, tot = l < 24 ? 3 : l < 40 ? 4 : 5; for (const x of [...V, ...V]) {
    const C = candidati([x], { ...R, lega: 3 }, {}), A = r.shuffle([...C[1], ...C[-1]]).filter(([, e]) => e.via.length - 1 >= meno && e.via.length - 1 <= 3); for (const [t, e] of A) {
      const via = e.via, veri = via.slice(0, -1).map(p => [p.a, p.v]), P = [...veri], alt = r.shuffle([...veri.map(([a, v]) => [a, -v]), ...Object.entries(strade(x)).filter(([k]) => k !== t && !veri.some(p => p[0] === k)).slice(0, 14).map(([k, q]) => [k, q[0].at(-1).v])]); for (const p of alt) if (P.length < Math.max(tot, veri.length + 1) && !P.some(q => q[0] === p[0] && q[1] === p[1])) P.push(p); if (P.length <= veri.length) continue;
      r.shuffle(P); const G = reggono(x, P, t, e.v, veri.length); if (G.length !== 1) continue; return { k: 'cat', l, N: [x], t, v: e.v, P, n: veri.length, g: G[0], via };
    }
  } return null;
}
export function prova(r, l, L) { const R = regole(l), x = r(); return (x < R.catena ? catena(r, l, L) : x < R.catena + R.inversa ? inversa(r, l, L) : null) || pagina(r, l, L); }
// voto da 0 a 1: ciò che si è dato per sicuro pesa il doppio. A = posizioni da -2 a 2
// salendo di livello un dubbio sbagliato si perdona sempre meno
export const rigore = l => 1 + Math.max(0, l - 25) / 35 * 1.6;
export function giudica(c, A) { let g = 0, t = 0; c.ok.forEach((e, i) => { const a = A[i] ?? 9, p = Math.max(1, Math.abs(a)); t += a === 9 ? 1 : p; if (a !== 9 && Math.sign(a) === e.v) g += p; }); return (g / t) ** rigore(c.l); }
// ---------- pagine create con l'AI: devono parlare di cose che la rete conosce
const LUOGHI = ['campo', 'porto', 'strada', 'palazzo', 'stalla', 'miniera', 'fabbrica', 'mare', 'citta', 'monte', 'bosco', 'stazione', 'aeroporto', 'casa', 'negozio', 'laboratorio'], METEO = ['sole', 'gelo', 'nebbia', 'fuoco', 'pioggia', 'secco', 'vento', 'notte', 'neve'];
export function valida(x, gia = NOTIZIE) {
  if (!x || typeof x !== 'object' || typeof x.t !== 'string' || typeof x.s !== 'string' || !Array.isArray(x.u) || x.u.length < 1 || x.u.length > 2 || typeof x.f !== 'string') return null; const t = x.t.trim(), s = x.s.trim(); if (t.length < 8 || t.length > 56 || s.length < 12 || s.length > 115 || /[<>]/.test(t + s) || gia.some(y => y.t.toLowerCase() === t.toLowerCase())) return null;
  const u = []; for (const q of x.u) { if (!Array.isArray(q) || !NODI[q[0]] || ![1, -1].includes(q[1]) || typeof q[2] !== 'string' || q[2].length < 10 || q[2].length > 110 || /[<>]/.test(q[2]) || u.some(y => y[0] === q[0])) return null; u.push([q[0], q[1], q[2].trim()]); }
  if (/prezz[oi] (sal|scend|alle stelle|croll)|rincar/i.test(t + s)) return null; const f = x.f.split(' '), y = { k: 'ai' + t.toLowerCase().replace(/[^a-zà-ú0-9]+/g, '').slice(0, 24), t, s, u, f: `${LUOGHI.includes(f[0]) ? f[0] : 'citta'} ${METEO.includes(f[1]) ? f[1] : 'sole'} ${NODI[f[2]] ? f[2] : u[0][0]}` }; const S = strade(y); for (const [a, v] of u) if (S[a].some(p => p.at(-1).v !== v)) return null; if (Object.keys(S).length < 2) return null; return y;
}
export const LUOGHI_AI = LUOGHI, METEO_AI = METEO;
