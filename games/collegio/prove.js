// Le prove musicali: nascono da un livello 1-60 e da un seme, e il giudice confronta ciò che si suona con ciò che era scritto. Solo logica: qui niente disegni e niente suoni.
// Una prova: { tipo, str, bpm, bar, alza, T, min, N note da suonare, M note di chi accompagna, corsie altezze sullo strumento, W tolleranza in battiti, libera (senza tempo), len }
// Una nota: { b inizio, d durata, m altezza, g guida 0-2, v intensità voluta, art 's'|'t' corta o tenuta, f frase }
import { BRANI } from './repertorio.js';
const { min, max, abs, round, floor } = Math; export const cl = (v, a = 0, b = 1) => max(a, min(b, v));
export function semi(a) { a >>>= 0; const r = () => { a = (a + 0x6D2B79F5) | 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; r.di = L => L[floor(r() * L.length)]; r.fra = (x, y) => x + floor(r() * (y - x + 1)); return r; }
export const TIPI = ['scala', 'ritmo', 'orecchio', 'lettura', 'espressione'], DOTE = { scala: 'mano', brano: 'mano', ritmo: 'tempo', orecchio: 'orecchio', lettura: 'occhio', espressione: 'cuore' };
const MAG = [0, 2, 4, 5, 7, 9, 11], MIN = [0, 2, 3, 5, 7, 8, 10], ARM = [0, 2, 3, 5, 7, 8, 11];
export const brano = id => BRANI.find(b => b.id === id);
// quanto è difficile un brano: note al secondo nei punti fitti, ampiezza, alterazioni
export const peso = b => { const L = b.frasi.flatMap(f => f.N), s = 60 / b.bpm, D = L.map(n => n.d * s).sort((a, c) => a - c), fitte = D[floor(D.length * .15)], amp = max(...L.map(n => n.m)) - min(...L.map(n => n.m)), sc = (b.min ? MIN : MAG).map(x => (x + b.T) % 12), alt = new Set(L.map(n => n.m % 12).filter(x => !sc.includes(x))).size, neri = new Set(L.map(n => n.m % 12).filter(x => [1, 3, 6, 8, 10].includes(x))).size; return round(cl(9 / (fitte * 1) - 11 + amp * .6 + alt * 2 + neri, 3, 54)); };
export const PESO = Object.fromEntries(BRANI.map(b => [b.id, peso(b)])); export const ORDINE = BRANI.map(b => b.id).sort((a, b) => PESO[a] - PESO[b]);
// il livello di ogni abilità sale e scende da solo, come in js/sali.js: in fretta finché non si sbaglia, poi un passo alla volta
export function sale(L, q) { const ok = q >= .78; L.fila = ok ? (L.fila || 0) + 1 : 0; const p = L.l; L.l = cl(L.l + (ok ? L.tar ? L.fila > 2 ? 3 : 2 : [3, 4, 5, 7][min(3, L.fila - 1)] : q >= .6 ? 0 : q >= .42 ? -2 : -4), 1, 60); if (!ok) L.tar = 1; if (ok) L.max = max(L.max || 0, p); return L.l - p; }

const scala = (T, m, da, a) => { const S = m ? MIN : MAG, o = []; for (let x = da; x <= a; x++) if (S.includes((x - T + 120) % 12)) o.push(x); return o; };
const finestra = (l, bpm, o) => max(.085, (.215 - l * .0017) * (1 + .22 * (o.a || 0)) * (o.studio ? 1 + .06 * min(3, o.studio) : .75)) * bpm / 60;
// le altezze che si vedono sullo strumento: quelle del pezzo, più i gradi della scala in mezzo, mai più di dieci tasti bianchi
function corsie(N, T, m) { const L = N.map(n => n.m), lo = min(...L), hi = max(...L); return [...new Set([...L, ...scala(T, m, lo, hi)])].sort((a, b) => a - b); }

const CELLE = [[[1, 1, 1, 1]], [[1, 1, 2], [2, 1, 1], [1, 2, 1]], [[1, .5, .5, 1, 1], [.5, .5, 1, 2], [1, 1, .5, .5, 1]], [[.5, .5, .5, .5, 1, 1], [1, -1, 1, 1], [1, .5, .5, -1, 1]], [[1.5, .5, 1, 1], [1, 1.5, .5, 1], [2, 1.5, .5]], [[.5, 1, .5, 1, 1], [-.5, .5, 1, 1, 1], [1, .5, 1, .5, 1]], [[.25, .25, .5, 1, 1, 1], [1, .5, .25, .25, 1, 1], [.5, .25, .25, .5, .5, 1, 1]], [[.75, .25, .75, .25, 1, 1], [.5, 1, 1, .5, 1], [-.5, .5, -.5, .5, 1, 1]], [[1 / 3, 1 / 3, 1 / 3, 1, 1 / 3, 1 / 3, 1 / 3, 1], [.25, .5, .25, 1, .75, .25, 1], [1.5, 1.5, 1]], [[.25, .25, .25, .25, .5, 1, .5, 1], [-.25, .75, 1, .5, .25, .25, 1], [.75, .75, .5, .25, .25, .5, 1]]];
const FA = {
  scala(l, r, o) {
    const T = l < 10 ? 0 : r.di(l < 24 ? [0, 7, 5] : [0, 7, 5, 2, 10, 9]), m = l > 30 && r() < .4 ? 1 : 0, b0 = 60 + T > 66 ? 48 + T : 60 + T, S = l >= 40 && m ? ARM : m ? MIN : MAG, g = i => b0 + 12 * floor(i / 7) + S[((i % 7) + 7) % 7];
    let I = l < 5 ? [0, 1, 2, 3, 4] : l < 12 ? [0, 1, 2, 3, 4, 3, 2, 1, 0] : l < 22 ? [0, 1, 2, 3, 4, 5, 6, 7, 6, 5, 4, 3, 2, 1, 0] : r.di(l < 38 ? [[0, 2, 1, 3, 2, 4, 3, 5, 4, 6, 5, 7, 4, 2, 0], [0, 1, 2, 0, 1, 2, 3, 1, 2, 3, 4, 2, 3, 4, 5, 3, 0], [0, 2, 4, 7, 4, 2, 0, 1, 3, 5, 6, 5, 3, 1, 0]] : [[0, 1, 2, 3, 4, 5, 6, 7, 5, 6, 4, 5, 3, 4, 2, 3, 1, 2, 0], [0, 2, 4, 2, 1, 3, 5, 3, 2, 4, 6, 4, 3, 5, 7, 5, 4, 2, 0], [7, 6, 5, 4, 6, 5, 4, 3, 5, 4, 3, 2, 4, 3, 2, 1, 0]]);
    const nps = (.95 + l * .046) * (o.str === 'piano' ? 1 : .84), d = l < 12 ? 1 : .5, bpm = round(nps * d * 60), N = I.map((i, k) => ({ b: k * d, d: k === I.length - 1 ? 2 : d, m: g(i) })); return { T, min: m, bpm, bar: 4, N };
  },
  ritmo(l, r, o) {
    const giri = 3, N = [], M = []; for (let g = 0, b = 0; g < giri; g++) { const k = cl(floor(l / 6.2) + (g === 2 ? 0 : g - 1), 0, 9), C = r.di(CELLE[k]); let x = 0; for (const d of C) { if (d > 0) { M.push({ b: b + x, d, m: 67 }); N.push({ b: b + 4 + x, d, m: 67, g: 0 }); } x += abs(d); } b += 8; } return { T: 0, min: 0, bpm: round(62 + l * .75), bar: 4, N, M, unSuono: 1, eco: 1 };
  },
  orecchio(l, r, o) {
    const n = min(9, 2 + floor((l + 3) / 7)), m = l > 26 && r() < .45 ? 1 : 0, S = scala(0, m, 60, l < 8 ? 64 : l < 18 ? 67 : 72), salto = 1 + floor(l / 14), N = []; let i = r.di(l < 18 ? [0, min(2, S.length - 1)] : [0, 2, 4]); for (let k = 0; k < n; k++) { let x = S[i]; if (l > 42 && k && k < n - 1 && r() < .22) x += r() < .5 ? 1 : -1; N.push({ b: k, d: 1, m: cl(x, 59, 73) }); let j, z = 0; do { j = i + (r() < .5 ? -1 : 1) * r.fra(l < 6 ? 1 : k % 3 === 2 && l < 30 ? 0 : 1, salto); } while ((j < 0 || j >= S.length || j === i && l > 4 && r() < .8) && z++ < 40); i = cl(j, 0, S.length - 1); }
    return { T: 0, min: m, bpm: round(76 + l), bar: 4, N, libera: 1, ascolti: 2 + (o.studio ? 1 : 0) + ((o.a || 0) > .25 ? 1 : (o.a || 0) < -.35 ? -1 : 0), corsie: l > 42 ? undefined : S };
  },
  lettura(l, r, o) {
    const n = min(16, 4 + floor(l / 5)), T = l < 26 ? 0 : r.di([0, 7, 5]), S = scala(T, 0, l < 10 ? 60 : 59, l < 6 ? 65 : l < 16 ? 69 : 76), salto = 1 + floor(l / 11), D = l < 24 ? [1] : l < 40 ? [1, 1, 2, .5] : [1, .5, .5, 1.5]; let i = r.fra(0, S.length - 1), b = 0; const N = []; for (let k = 0; k < n; k++) { let d = r.di(D); if (d === .5 && b % 1 === 0 && k === n - 1) d = 1; N.push({ b, d: k === n - 1 ? 2 : d, m: S[i] }); b += d; let j, z = 0; do j = i + (r() < .5 ? -1 : 1) * r.fra(1, salto); while ((j < 0 || j >= S.length) && z++ < 30); i = cl(j, 0, S.length - 1); }
    return { T, min: 0, bpm: round(44 + max(0, l - 24) * 1.1), bar: 4, N, libera: l < 24 ? 1 : 0, corsie: S, nomi: l < 7 || (o.studio || 0) > 0 && l < 34 ? 1 : 0 };
  },
  espressione(l, r, o) {
    const B = brano(r.di(ORDINE.filter(k => PESO[k] <= max(11, l + 4)).slice(-9))), f = r.di(B.frasi), N = []; let fin = 0; for (const n of f.N) { if (n.b - f.da >= 12.1) break; N.push({ b: n.b - f.da, d: n.d, m: n.m }); fin = n.b - f.da + n.d; }
    const forme = l < 14 ? ['meta', 'atem'] : l < 34 ? ['cresce', 'cala', 'meta', 'onda'] : ['onda', 'cresce', 'accenti', 'eco'], F = r.di(forme); N.forEach((n, i) => { const u = n.b / fin; if (o.str === 'tromba') n.art = (F === 'meta' ? u < .5 : F === 'atem' ? u >= .5 : F === 'cresce' || F === 'cala' ? floor(n.b / 4) % 2 : F === 'onda' ? floor(n.b / 2) % 2 : i % 3 !== 1) ? 's' : 't'; else n.v = F === 'meta' ? u < .5 ? .22 : .82 : F === 'atem' ? u < .5 ? .82 : .22 : F === 'cresce' ? .15 + .75 * u : F === 'cala' ? .9 - .75 * u : F === 'onda' ? .15 + .75 * Math.sin(Math.PI * u) : F === 'accenti' ? n.b % B.bar < .01 ? .9 : .35 : floor(n.b / B.bar) % 2 ? .2 : .85; });
    return { T: B.T, min: B.min, bpm: round(B.bpm * cl(.58 + (l - PESO[B.id]) * .006, .45, .9) * (o.str === 'piano' ? 1 : .9)), bar: B.bar, alza: 0, N, guidaTutta: 1, titolo: B.titolo, da: B.id };
  },
  brano(l, r, o) {
    const B = brano(o.pezzo), e = l - PESO[B.id], N = [], M = []; B.frasi.forEach((f, k) => { const st = o.frasi?.[k] ?? 0; for (const n of f.N) { const x = (n.b - B.alza) % (B.bar > 8 ? 2 : B.bar), forte = abs(x) < .01 || n.d >= 2, batt = abs(x - round(x)) < .01 && n.d >= .5, mia = e > -9 ? 1 : e > -20 ? batt || n.d >= 1 : forte || n.d >= 1.5 && batt; (mia ? N : M).push({ b: n.b, d: n.d, m: n.m, f: k, st }); } });
    // chi suona solo le note portanti le tiene fino alla seguente
    return { T: B.T, min: B.min, bpm: round(B.bpm * cl(.78 + e * .012, .56, 1.04) * (o.str === 'piano' ? 1 : .92)), bar: B.bar, alza: B.alza, N, M, titolo: B.titolo, autore: B.autore, ridotto: M.length, len: B.len, pezzo: B.id, frasi: B.frasi.map((f, k) => ({ da: f.da, a: f.a, st: o.frasi?.[k] ?? 0 })) };
  },
};
export function crea(tipo, l, str, seme, o = {}) {
  l = cl(round(l), 1, 60); const r = semi(seme), P = { tipo, str, l, alza: 0, M: [], studio: o.studio || 0, ...FA[tipo](l, r, { ...o, str }) }; P.libera = P.libera || 0; P.corsie ??= corsie([...P.N, ...tipo === 'brano' && P.ridotto ? P.M : []], P.T, P.min); P.len ??= max(...P.N.map(n => n.b + n.d));
  if (P.unSuono) P.corsie = [64, 67, 71]; P.W = finestra(l, P.bpm, o); if (o.stanco) P.W *= 1 - .22 * o.stanco;
  // guida: 2 il posto si accende in anticipo, 1 solo quando è ora, 0 si legge e basta
  P.N.forEach((n, i) => { n.i = i; n.g ??= P.guidaTutta ? 2 : tipo === 'scala' ? l < 9 || P.studio && l < 30 ? 2 : P.studio ? 1 : 0 : tipo === 'brano' ? n.st ? l > 34 && n.st < 2 ? 1 : 2 : l < 12 ? 1 : 0 : 0; if (tipo === 'brano' && !n.st) n.W = P.W * .72; if (tipo === 'brano' && n.st > 1) n.W = P.W * 1.08; });
  if (tipo === 'orecchio') P.N[0].g = 2; P.armonia = P.tipo === 'brano' || P.tipo === 'espressione' ? armonia(P) : null; return P;
}
// accompagnamento nostro: per ogni battuta l’accordo della tonalità che contiene più note della melodia
export function armonia(P) {
  const G = P.min ? [[0, 3, 7], [5, 8, 0], [7, 11, 2], [8, 0, 3], [3, 7, 10]] : [[0, 4, 7], [5, 9, 0], [7, 11, 2], [9, 0, 4], [2, 5, 9]], T = P.T, L = [...P.N, ...P.M], o = [], bar = P.bar > 8 ? P.bar / 2 : P.bar, n = Math.ceil((P.len - P.alza - .01) / bar); let prima = -1;
  for (let k = 0; k < n; k++) { const a = P.alza + k * bar, z = a + bar; let best = 0, bs = -9; G.forEach((A, i) => { let s = i === 0 ? .35 : i > 2 ? -.35 : 0; if (i === prima) s += .1; if (k === 0 && i === 0 || k === n - 1 && i === 0) s += 1.2; for (const q of L) { const x = max(a, q.b), y = min(z, q.b + q.d); if (y > x) s += (y - x) * (A.includes((q.m - T + 120) % 12) ? 1 : -.7) * (abs(q.b - a) < .01 ? 1.5 : 1); } if (s > bs) { bs = s; best = i; } }); prima = best; o.push({ b: a, d: min(bar, P.len - a), A: G[best].map(x => (x + T) % 12) }); } return o;
}
// ---- il giudice. Tempi in battiti. on(b, m, v) = una nota comincia, off(b) = finisce
export class Giudice {
  constructor(P) { this.P = P; this.S = P.N.map(() => ({ st: 0, c: 0 })); this.extra = 0; this.k = 0; this.att = null; this.fila = 0; }
  W(n) { return n.W || this.P.W; }
  // nel tempo libero conta solo l'ordine
  on(b, m, v = .6) {
    const { P, S } = this; this._f = { extra: this.extra, fila: this.fila, j: -1, lib: P.libera }; if (P.libera) { if (this.k >= P.N.length) return null; const n = P.N[this.k], ok = n.m === m; S[this.k] = { st: ok ? 1 : 3, c: ok ? 1 : 0, m }; this.k++; return { n, ok, e: 0 }; }
    this.off(b); let j = -1, bd = 9; for (let i = 0; i < P.N.length; i++) { const n = P.N[i], w = this.W(n), D = abs(n.b - b); if (n.b > b + w * 1.01) break; if (D > w || S[i].st === 1) continue; const giusta = P.unSuono || n.m === m, k = D / w + (giusta ? 0 : 1.5) + (S[i].st ? .4 : 0); if (k < bd) { bd = k; j = i; } }
    if (j < 0) { this.extra++; this.fila = 0; return null; } const n = P.N[j], q = S[j]; this._f.j = j; this._f.q = { ...q }; const D = (b - n.b) / this.W(n), giusta = P.unSuono || n.m === m; if (!giusta) { if (q.st) { this.extra += .5; return null; } q.st = 3; q.c = .12; q.m = m; this.fila = 0; return { n, ok: false, e: D }; }
    const u = abs(D); q.c = (u < .45 ? 1 : 1 - (u - .45) * .75) * (q.st === 3 ? .6 : 1); q.st = 1; q.e = D; q.b = b; if (n.v !== undefined) { q.v = v; q.x = cl(1 - max(0, abs(v - n.v) - .14) * 2.6); } this.att = { j, b }; this.fila++; return { n, ok: true, e: D };
  }
  // la nota appena cominciata non era ancora quella: si torna a un attimo prima
  annulla() { const f = this._f; if (!f) return; this._f = null; if (f.lib) return this.togli(); this.extra = f.extra; this.fila = f.fila; this.att = null; if (f.j >= 0) this.S[f.j] = f.q; }
  off(b) { const a = this.att; if (!a) return; this.att = null; const n = this.P.N[a.j], q = this.S[a.j], h = cl((b - a.b) / n.d, 0, 1.6); q.h = h; }
  // intensità che continua a cambiare mentre l'arco si muove
  forza(v) { const a = this.att; if (!a) return; const n = this.P.N[a.j], q = this.S[a.j]; if (n.v === undefined) return; q.v = q.v === undefined ? v : q.v + (v - q.v) * .12; q.x = cl(1 - max(0, abs(q.v - n.v) - .14) * 2.6); }
  passa(b) { const { P, S } = this, o = []; if (P.libera) return o; for (; this.k < P.N.length; this.k++) { const n = P.N[this.k]; if (n.b + this.W(n) > b) break; if (!S[this.k].st) { S[this.k].st = 2; this.fila = 0; o.push(n); } } return o; }
  togli() { if (this.P.libera && this.k > 0) { this.k--; this.S[this.k] = { st: 0, c: 0 }; } }
  get finito() { return this.P.libera && this.k >= this.P.N.length; }
  una(i) { const { P, S } = this, n = P.N[i], q = S[i]; let c = q.c; if (q.st === 1 && P.str !== 'piano' && !P.libera) { const h = q.h ?? 1; if (n.art) { const x = n.art === 's' ? cl(1 - max(0, h - .55) * 2.6) : cl((h - .3) / .45); q.x = x; c = c * .35 + x * .65; } else if (n.d * 60 / P.bpm > .55) c = c * .78 + .22 * cl(h / .7); } if (q.st === 1 && n.v !== undefined) c = c * .35 + (q.x ?? 0) * .65; return c; }
  esito() { this.off(this.P.len); const { P, S } = this, n = P.N.length, L = S.map((_, i) => this.una(i)), t = L.reduce((a, x) => a + x, 0), q = cl((t - this.extra * .38) / n), g = S.filter(x => x.st === 1).length, F = P.frasi?.map((_, k) => { const X = L.filter((_, i) => P.N[i].f === k); return X.reduce((a, x) => a + x, 0) / max(1, X.length); }); const E = S.filter(x => x.e !== undefined).map(x => x.e), m = E.reduce((a, x) => a + x, 0) / max(1, E.length); return { q, giuste: g, n, extra: this.extra, frasi: F, anticipo: E.length > 3 && abs(m) > .3 ? Math.sign(m) : 0, stonate: S.filter(x => x.st === 3).length, perse: S.filter(x => x.st === 2 || !x.st).length }; }
}
