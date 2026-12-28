// Le prove, senza disegno: si generano e si controllano con node (prova.mjs).
import { SERIE, vale, punti } from './serie.js';
import { FATTI } from './fatti.js';
import { EPISODI } from './episodi.js';
export { SERIE, vale, punti, FATTI, EPISODI };
export const FINE = 2025.96, cl = (x, a, b) => Math.max(a, Math.min(b, x)), anno = x => Math.floor(x + 1e-6);
// da che livello compare una serie: prima le cose di casa, poi quelle dei giornali
export const DAL = { fumetto: 1, spesa: 1, canone: 1, nati: 2, petrolio: 5, morti: 6, aumenti: 8, case: 9, oro: 11, borsa: 13, lira: 16, usa: 19, yen: 22, tasso: 25 };
const chiave = f => f.a + (f.m ? '-' + String(f.m).padStart(2, '0') : '') + ' ' + f.d, PER = new Map(FATTI.map(f => [chiave(f), f]));
for (const e of EPISODI) { if (e.e) e.f0 = PER.get(e.e)?.i ?? null; e.y = anno(e.x); }
// fatti che spiegano davvero la forma del grafico (gli altri sono solo dello stesso momento)
const CAUSE = 'folla pompa pace apiedi incendi balconi edicola euro dollaro tv influenza vittoria bombe attentato radio onda trincea missili'.split(' ');
export const causa = e => e.f0 != null && (CAUSE.includes(FATTI[e.f0].d.split(':')[0]) || e.s === 'nati' && FATTI[e.f0].d === 'voto');
// ---------- quanto è lunga la linea del tempo, quanto si può sbagliare
export const tempo = l => [l < 10 ? 1950 : l < 25 ? 1920 : l < 40 ? 1900 : 1871, 2025];
export const scarto = l => l > 55 ? 0 : Math.max(1, Math.round(7 - l / 8));
export const punteggio = (c, y) => { const d = Math.abs(y - c.y); return d <= c.tol ? 1 : d <= Math.max(1, c.tol * 2) ? .5 : 0; };
// la forma dopo il taglio: +1 sale, 0 resta, -1 scende, misurata su quello che si vede
const verso = (s, a, [p, q], lim) => { const P = punti(s, a, Math.max(p, q)).map(x => x[1]), r = Math.max(...P) - Math.min(...P); if (!r) return 0; const d = (vale(s, q) - vale(s, p)) / r; return d > lim ? 1 : d < -lim ? -1 : 0; };
// ogni taglio: v = come va dopo, t = come andava prima. Si pescano a parte, così né «continua uguale» né «torna indietro» è una scorciatoia
export const TAGLI = EPISODI.flatMap(e => [e.d, ...(e.k || [])].filter(Boolean).map(d => ({ e, d, v: verso(SERIE[e.s], e.a, d, .2), t: verso(SERIE[e.s], e.a, [d[0] - 1.5, d[0]], .12) })));
export const testo = e => { const s = SERIE[e.s], x0 = vale(s, e.a); return e.c.replace(/\{v(?::([\d.]+))?\}/g, (_, t) => s.f(vale(s, t ? +t : e.x), t ? +t : e.x, x0)); };
const pesca = (r, L, V) => { const n = L.filter(e => !V.has(e.i)); return r.pick(n.length ? n : L); };
// un episodio per decennio a caso, così la risposta non cade più spesso in un punto della linea del tempo
function tira(r, L, V) { const n = L.filter(e => !V.has(e.i)), Q = n.length ? n : L, D = [...new Set(Q.map(e => Math.floor(e.y / 10)))]; const d = r.pick(D); return r.pick(Q.filter(e => Math.floor(e.y / 10) === d)); }
const DELTA = { '-3': 'Tre anni prima', '-2': 'Due anni prima', '-1': 'L’anno prima', 0: 'Lo stesso anno', 1: 'L’anno dopo', 2: 'Due anni dopo', 3: 'Tre anni dopo' };
export const quando = (f, y) => DELTA[f.a - y] || '';
// due avvenimenti vicini: prima uno meno noto, poi uno più noto
export function vicini(r, e) { const F = r.shuffle(FATTI.filter(f => Math.abs(f.a - e.y) <= 3)).sort((a, b) => Math.abs(a.a - e.y) - Math.abs(b.a - e.y)), noto = [...F].sort((a, b) => a.f - b.f || Math.abs(a.a - e.y) - Math.abs(b.a - e.y))[0], altro = F.find(f => f !== noto && f.f >= noto.f && f.d !== noto.d) || F.find(f => f !== noto); return [altro.i, noto.i]; }
// ---------- le prove
export const TIPI = [['anno', 1], ['ordine', 3], ['due', 5], ['punto', 9], ['dopo', 12]];
export function genera(r, l, V = new Set(), ultimo = '') {
  const T = TIPI.filter(([k, d]) => l >= d && k !== ultimo || k === 'anno').map(t => t[0]), P = T.flatMap(k => k === 'anno' && ultimo !== 'anno' ? [k, k] : [k]);
  for (let g = 0; g < 40; g++) { const c = FA[r.pick(P)](r, l, V); if (c) return { l, ...c }; } return { l, ...FA.anno(r, l, V) };
}
const aperte = l => EPISODI.filter(e => DAL[e.s] <= l && !e.solo);
export const FA = {
  // in che anno siamo?
  anno(r, l, V) { const R = tempo(l), L = aperte(l).filter(e => e.y >= R[0]), e = tira(r, L, V); return { k: 'anno', e: e.i, y: e.y, R, tol: scarto(l), F: vicini(r, e) }; },
  // dal più vecchio al più nuovo
  ordine(r, l) {
    const n = l < 16 ? 3 : l < 36 ? 4 : 5, gap = l < 8 ? 14 : l < 16 ? 9 : l < 26 ? 5 : l < 40 ? 3 : l < 52 ? 2 : 1, da = l < 10 ? 1945 : l < 25 ? 1920 : 1870, F = r.shuffle(FATTI.filter(f => f.a >= da && f.t.length <= 62 && f.f <= (l < 10 ? 1 : l < 28 ? 2 : 3))), S = [], ampio = gap * (l < 26 ? 4 : 6), c = r.pick(F).a;
    for (const f of F) if (S.length < n && Math.abs(f.a - c) <= ampio && S.every(s => Math.abs(s.a - f.a) >= gap && s.d !== f.d)) S.push(f); if (S.length < n) return null;
    return { k: 'ordine', L: S.map(f => f.i), ok: [...S].sort((a, b) => a.x - b.x).map(f => f.i) };
  },
  // quale grafico è quello del momento disegnato?
  due(r, l, V) {
    const n = l < 20 ? 2 : l < 40 ? 3 : 4, gap = l < 12 ? 12 : l < 24 ? 8 : l < 40 ? 6 : 4, W = 12, q = r.int(4, 8), sta = e => { const s = SERIE[e.s]; return e.x - q >= s.da - .02 && e.x + W - q <= s.a + .02; }, A = aperte(l).filter(e => e.f0 != null && sta(e)), e = pesca(r, A, V); if (!e) return null;
    const O = [e]; for (const x of r.shuffle(EPISODI.filter(x => x.s === e.s && sta(x)))) if (O.length < n && O.every(o => Math.abs(o.x - x.x) >= gap)) O.push(x); if (O.length < n) return null;
    const M = r.shuffle(O); return { k: 'due', e: e.i, f: e.f0, q, W, O: M.map(o => o.i), ok: M.indexOf(e) };
  },
  // a che punto del grafico è successo?
  punto(r, l, V) {
    const n = l < 22 ? 3 : l < 38 ? 4 : 5, W = l < 22 ? 24 : l < 38 ? 20 : 18, A = aperte(l).filter(e => causa(e)), k = r.int(0, n - 1), alto = r.int(0, n - 1); if (!A.length) return null;
    // il posto giusto (primo, secondo…) e quanto è alto (il più alto, il secondo…) si scelgono prima: né la posizione né la forma dicono la risposta
    for (let q = 0; q < 900; q++) {
      const e = q < 200 ? pesca(r, A, V) : r.pick(A), s = SERIE[e.s], x = FATTI[e.f0].x, t = s.passo === 1 ? FATTI[e.f0].a + .5 : x, a = Math.max(s.da, Math.min(t - W * (.08 + .84 * r()), Math.min(FINE, s.a) - W)), b = a + W; if (t < a + W * .04 || t > b - W * .04) continue;
      const D = [t], sp = W * (n > 4 ? .13 : .15); for (let g = 0; g < 60 && D.length < n; g++) { let y = a + W * (.05 + .9 * r()); if (s.passo === 1) y = Math.round(y - .5) + .5; if (y >= a && y <= b && D.every(d => Math.abs(d - y) >= sp)) D.push(y); }
      D.sort((p, q) => p - q); if (D.length === n && D[k] === t && (q > 800 || D.filter(d => vale(s, d) > vale(s, t)).length === alto)) return { k: 'punto', e: e.i, f: e.f0, a, b, D, ok: k, date: l < 16 ? 1 : 0 };
    } return null;
  },
  // e poi che cosa è successo?
  dopo(r, l, V) { const v = r.pick([1, 0, -1]), t = r.pick([1, 0, -1]), A = TAGLI.filter(x => DAL[x.e.s] <= Math.max(l, 16) && x.v === v && x.t === t); if (!A.length) return null; const n = A.filter(x => !V.has(x.e.i)), x = r.pick(n.length > 1 ? n : A); return { k: 'dopo', e: x.e.i, d: x.d, ok: v, F: vicini(r, { ...x.e, y: anno(x.d[0]) }) }; },
};
// quanti gettoni restano: si parte da quattro, ogni finestra aperta ne costa uno
export const GETTONI = 4, premio = (v, h) => v > .7 ? GETTONI - h : v > .4 ? Math.max(1, Math.floor((GETTONI - h) / 2)) : 0;
export const giudicaOrdine = (c, L) => { let inv = 0; for (let i = 0; i < L.length; i++) for (let j = i + 1; j < L.length; j++) if (c.ok.indexOf(L[i]) > c.ok.indexOf(L[j])) inv++; return inv === 0 ? 1 : inv === 1 ? .5 : 0; };
