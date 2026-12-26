// Le regole del preferans, senza disegno. Stato JSON: lo usano il tavolo, le prove in node e la scuola.
// Fonti: ru.wikipedia.org «Преферанс» (procedure, convenzioni, vocabolario) ed en.wikipedia.org «Preferans» (tabella dei contratti, punteggi Soči, Leningrado, Rostov). Pagat ha solo l'elenco delle varietà.
import { vince } from './solutore.js';
export const sm = c => c >> 3, rg = c => c & 7, RN = ['7', '8', '9', '10', 'J', 'Q', 'K', 'A'], SM = ['picche', 'fiori', 'quadri', 'cuori'], SG = ['♠', '♣', '♦', '♥'], RNOME = ['sette', 'otto', 'nove', 'dieci', 'fante', 'donna', 're', 'asso'];
export const nomeC = c => `${RNOME[rg(c)]} di ${SM[sm(c)]}`;
// dichiarazioni: livello e seme in un numero, 0 = 6 picche … 24 = 10 senza briscola; il mizer sta fra 8 e 9; -1 = passo
export const MIZ = 14.5, liv = b => 6 + Math.floor(b / 5), brc = b => b % 5 === 4 ? -1 : b % 5, dic = (l, t) => (l - 6) * 5 + (t < 0 ? 4 : t);
export const nomeB = b => b === MIZ ? 'mizer' : b < 0 ? 'passo' : `${liv(b)} ${brc(b) < 0 ? 'senza briscola' : SM[brc(b)]}`;
export const valore = l => (l - 5) * 2, QUOTA = l => l === 6 ? 4 : l === 7 ? 2 : 1;
export const CONV = {
  soci: { n: 'Soči', ru: 'Сочи', g: 1, resp: 1, gent: 0, pulja: 10 },
  leningrado: { n: 'Leningrado', ru: 'Ленинград', g: 2, resp: .5, gent: 1, pulja: 20 },
  rostov: { n: 'Rostov', ru: 'Ростов', g: 1, resp: .5, gent: 0, pulja: 10, senzaGora: 1 },
};
export const rng = seed => { let a = seed | 0; return () => { a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; };
export const mescola = (l, r) => { for (let i = l.length - 1; i > 0; i--) { const j = Math.floor(r() * (i + 1)); [l[i], l[j]] = [l[j], l[i]]; } return l; };
// mano in vista: semi alternati per colore, carte alte prima
const ORD = [0, 2, 1, 3]; export const ordina = l => l.sort((a, b) => ORD[sm(a)] - ORD[sm(b)] || b - a);
export const foglioVuoto = n => ({ pu: Array.from({ length: n }, () => []), go: Array.from({ length: n }, () => []), vi: Array.from({ length: n }, () => Array.from({ length: n }, () => [])) });
export const ult = l => l.length ? l[l.length - 1] : 0;
export function partita({ n = 3, conv = 'soci', fine = 'g2', maz = 0 }) { return { n, conv, lung: fine, maz, mano: 0, F: foglioVuoto(n) }; }
// una mano nuova; mazzo si può dare già pronto (lezioni, prove): 32 carte, dieci a testa dalla prima mano e due al tallone
export function dai(s, r, mazzo) {
  if (s.mano) s.maz = (s.maz + 1) % s.n; s.mano++; const d = mazzo ? [...mazzo] : mescola([...Array(32).keys()], r); s.att = []; for (let i = 1; s.att.length < 3; i++) { const g = (s.maz + i) % s.n; if (s.n === 3 || g !== s.maz) s.att.push(g); }
  s.H = Array.from({ length: s.n }, () => []); s.att.forEach((g, i) => { s.H[g] = ordina(d.slice(i * 10, i * 10 + 10)); }); s.tal = d.slice(30); s.H0 = s.H.map(h => [...h]);
  Object.assign(s, { fase: 'asta', tu: s.att[0], log: [], fuori: [], alta: null, ha: {}, dec: null, con: null, sn: null, vis: null, ras: false, miz: false, ap: false, com: null, ba: [], capo: null, pr: Array(s.n).fill(0), sto: [], ris: null, H1: null }); return s;
}
export function dichiarazioni(s, g = s.tu) {
  const a = s.alta, h = s.ha[g], L = []; if (h === MIZ) return L; const due = s.fuori.length === 1 && s.att.filter(x => !s.fuori.includes(x)).length === 2;
  const pari = a && due && a.b !== MIZ && s.att.indexOf(g) < s.att.indexOf(a.g); for (let b = 0; b < 25; b++) if (!a || b > a.b || b === a.b && pari) L.push(b);
  if (h === undefined && (!a || a.b < MIZ)) L.push(MIZ); return L.sort((x, y) => x - y);
}
export function dichiara(s, b) {
  const g = s.tu; s.log.push([g, b]); if (b < 0) s.fuori.push(g); else { s.ha[g] = b; s.alta = { g, b }; }
  if (s.fuori.length === 3) { s.ras = true; s.fase = 'gioco'; s.con = { l: 0, t: -1 }; s.capo = s.tu = s.att[0]; s.fase = 'gioco'; return s; }
  if (s.alta && s.fuori.length === 2) { s.dec = s.alta.g; s.miz = s.alta.b === MIZ; s.fase = 'tallone'; s.tu = s.dec; return s; }
  let i = s.att.indexOf(g); do i = (i + 1) % 3; while (s.fuori.includes(s.att[i])); s.tu = s.att[i]; return s;
}
export function prendi(s) { s.H[s.dec].push(...s.tal); ordina(s.H[s.dec]); s.fase = 'scarto'; return s; }
export function scarta(s, l) { s.sn = [...l]; s.H[s.dec] = s.H[s.dec].filter(c => !l.includes(c)); s.H1 = s.H.map(h => [...h]); if (s.miz) { s.con = { l: 0, t: -1, m: 1 }; inizia(s); s.ap = s.tu !== s.dec; } else s.fase = 'contratto'; return s; }
export function contratto(s, b) { s.con = { b, l: liv(b), t: brc(b) }; const i = s.att.indexOf(s.dec); s.vis = { d: [s.att[(i + 1) % 3], s.att[(i + 2) % 3]], r: [null, null], log: [] }; s.fase = 'vist'; s.tu = s.vis.d[0]; return s; }
// risposte: 'V' vist, 'P' passo, 'M' mezzo vist (solo a 6 e a 7, dopo il passo dell'altro)
export function risposte(s) { const v = s.vis, i = v.d.indexOf(s.tu); return i === 1 && v.r[0] === 'P' && s.con.l < 8 && v.r[1] === null ? ['P', 'M', 'V'] : ['P', 'V']; }
export function rispondi(s, x) {
  const v = s.vis, i = v.d.indexOf(s.tu); v.log.push([s.tu, x]);
  if (v.r[1] === 'M') { if (x === 'V') v.r = ['V', 'P']; else return chiudi(s); } else { v.r[i] = x; if (i === 0) { s.tu = v.d[1]; return s; } if (x === 'M') { s.tu = v.d[0]; return s; } }
  const w = v.d.filter((_, k) => v.r[k] === 'V'); if (!w.length) return chiudi(s); if (w.length === 2) return inizia(s); s.tu = w[0]; s.fase = 'modo'; return s;
}
export function modo(s, aperta) { const v = s.vis, w = v.d[v.r.indexOf('V')]; s.com = aperta ? w : null; s.aperta = aperta; inizia(s); s.ap = aperta && s.tu !== s.dec; return s; }
function inizia(s) { s.fase = 'gioco'; s.capo = s.tu = s.att[0]; return s; }
const seScoperta = s => s.miz || s.com !== null;
// carta del tallone che dà il seme nelle prime due prese a passare (a Rostov il tallone resta coperto)
export const guida = s => s.ras && s.conv !== 'rostov' && s.sto.length < 2 ? s.tal[s.sto.length] : -1;
export const semeChiesto = s => { const t = guida(s); return t >= 0 ? sm(t) : s.ba.length ? sm(s.ba[0][1]) : -1; };
export function lecite(m, seme, br) { if (seme < 0) return m; const a = m.filter(c => sm(c) === seme); if (a.length) return a; const b = br >= 0 ? m.filter(c => sm(c) === br) : []; return b.length ? b : m; }
export const legali = s => lecite(s.H[s.tu], semeChiesto(s), s.con.t);
// chi decide per il posto g: a vist scoperto chi ha detto vist gioca anche le carte dell'altro
export const chiDecide = (s, g = s.tu) => s.com !== null && g !== s.dec ? s.com : g;
export function gioca(s, c) { const g = s.tu; s.H[g] = s.H[g].filter(x => x !== c); s.ba.push([g, c]); if (!s.ap && seScoperta(s)) s.ap = true; if (s.ba.length === 3) s.fase = 'presa'; else s.tu = s.att[(s.att.indexOf(g) + 1) % 3]; return s; }
export function chiPrende(s) { const w = vince(s.ba, s.con.t, guida(s), s.n === 4); return w < 0 ? s.maz : w; }
export function raccogli(s) { const w = chiPrende(s), T = guida(s); s.pr[w]++; s.sto.push({ t: s.ba, w, T }); s.ba = []; s.capo = s.tu = T >= 0 && s.sto.length <= 2 ? s.att[0] : w; s.fase = 'gioco'; if (s.sto.length === 10) chiudi(s); return s; }
// ---- i conti della mano: righe { k: pu | go | vi, g, su, v, p: perché }
export function righe(s) {
  const C = CONV[s.conv], R = [], altri = g => Array.from({ length: s.n }, (_, i) => i).filter(i => i !== g), pu = (g, v, p) => v && R.push({ k: 'pu', g, v, p }), vi = (g, su, v, p) => v && R.push({ k: 'vi', g, su, v: v * C.g, p }), go = (g, v, p) => { if (!v) return; if (C.senzaGora) altri(g).forEach(a => R.push({ k: 'vi', g: a, su: g, v: v * 5, p })); else R.push({ k: 'go', g, v: v * C.g, p }); };
  if (s.ras) {
    const A = s.att, m = Math.min(...A.map(g => s.pr[g])); if (C.senzaGora) { const W = A.filter(g => s.pr[g] === m); for (const w of W) for (const g of A) if (!W.includes(g)) vi(w, g, Math.round(5 * s.pr[g] / W.length), 'passare'); } else for (const g of Array(s.n).keys()) go(g, s.pr[g], 'passare');
    for (const g of A) if (!s.pr[g]) pu(g, 1, 'zero'); return R;
  }
  const d = s.dec; if (s.miz) { if (s.pr[d]) go(d, 10 * s.pr[d], 'mizer'); else pu(d, 10, 'mizer'); return R; }
  const { l } = s.con, V = valore(l), v = s.vis, w = v.d.filter((_, k) => v.r[k] === 'V');
  if (!w.length) { pu(d, V, 'contratto'); const h = v.d[v.r.indexOf('M')]; if (h !== undefined) vi(h, d, QUOTA(l) / 2 * V, 'mezzo'); return R; }
  const manca = Math.max(0, l - s.pr[d]), pres = 10 - s.pr[d]; if (!manca) pu(d, V, 'contratto'); else { go(d, V * manca, 'remiz'); altri(d).forEach(g => vi(g, d, V * manca, 'consolazione')); }
  if (w.length === 2) w.forEach(g => vi(g, d, s.pr[g] * V, 'prese')); else if (manca && C.gent) v.d.forEach(g => vi(g, d, pres * V / 2, 'prese')); else vi(w[0], d, pres * V, 'prese');
  const Q = QUOTA(l), corte = Math.max(0, Q - pres); if (corte) { if (w.length === 1) go(w[0], V * C.resp * corte, 'vist'); else if (Q === 1) go(w[1], V * C.resp, 'vist'); else w.forEach(g => go(g, V * C.resp * Math.min(corte, Math.max(0, Q / 2 - s.pr[g])), 'vist')); }
  return R;
}
export function chiudi(s) { s.ris = righe(s); s.fase = 'conti'; const F = s.F; for (const x of s.ris) { const L = x.k === 'vi' ? F.vi[x.g][x.su] : F[x.k][x.g]; L.push(ult(L) + x.v); } s.ap = true; return s; }
// saldo finale in vist: somma sempre zero
export function saldo(F, conv) {
  const n = F.pu.length, P = CONV[conv].pulja, b = F.pu.map((p, g) => ult(p) * P - ult(F.go[g]) * 10), m = b.reduce((a, x) => a + x, 0) / n;
  return b.map((x, g) => x - m + F.vi[g].reduce((a, l, j) => a + ult(l) - ult(F.vi[j][g]), 0));
}
// quanto vale una mano per ognuno, da sola
export function guadagni(s) { const F = foglioVuoto(s.n); for (const x of righe(s)) { const L = x.k === 'vi' ? F.vi[x.g][x.su] : F[x.k][x.g]; L.push(ult(L) + x.v); } return saldo(F, s.conv); }
export const LUNG = { g2: [2, 0], g4: [4, 0], p10: [0, 10], p20: [0, 20] };
export const finita = s => { const [g, p] = LUNG[s.lung] || LUNG.g2; return g ? s.mano >= g * s.n : s.F.pu.reduce((a, l) => a + ult(l), 0) >= p * s.n; };
// ---- quello che sa chi siede al posto g: qui dentro non c'è nessuna carta coperta altrui
export function vista(s, g) {
  const vede = x => x === g || s.ap && x !== s.dec && !s.ras || s.com === g && x !== s.dec, note = {}, quanti = {}; for (const x of s.att) { quanti[x] = s.H[x].length; if (vede(x)) note[x] = [...s.H[x]]; }
  const vuoti = {}; for (const x of s.att) vuoti[x] = []; const guarda = (ba, T) => { const q = T >= 0 ? sm(T) : sm(ba[0][1]); ba.forEach(([x, c]) => { if (sm(c) !== q) { if (!vuoti[x].includes(q)) vuoti[x].push(q); if (s.con.t >= 0 && sm(c) !== s.con.t && !vuoti[x].includes(s.con.t)) vuoti[x].push(s.con.t); } }); }; for (const p of s.sto) guarda(p.t, p.T); if (s.ba.length) guarda(s.ba, guida(s));
  const talNoto = s.ras ? s.conv === 'rostov' ? [] : s.tal.slice(0, Math.min(2, s.sto.length + 1)) : s.fase === 'asta' ? [] : [...s.tal];
  return { g, n: s.n, conv: s.conv, att: [...s.att], fase: s.fase, tu: s.tu, dec: s.dec, con: s.con && { ...s.con }, miz: s.miz, ras: s.ras, ap: s.ap, com: s.com, note, quanti, vuoti, tal: talNoto, sn: s.dec === g ? s.sn : null, ba: s.ba.map(x => [...x]), capo: s.capo, pr: [...s.pr], sto: s.sto.map(p => ({ ...p, t: p.t.map(x => [...x]) })), log: s.log.map(x => [...x]), alta: s.alta && { ...s.alta }, fuori: [...s.fuori], ha: { ...s.ha }, vis: s.vis && { d: [...s.vis.d], r: [...s.vis.r] }, dich: s.fase === 'asta' && s.tu === g ? dichiarazioni(s, g) : null, risp: s.fase === 'vist' && s.tu === g ? risposte(s) : null, leg: s.fase === 'gioco' && chiDecide(s) === g ? legali(s) : null };
}
