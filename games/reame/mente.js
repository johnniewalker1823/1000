// Chi gioca col telefono. Guarda solo ciò che vedrebbe una persona al suo posto: la sua mano, le pile, di quali carte è fatto il suo mazzo (non in che ordine).
// Un piano è l'elenco delle carte da comprare in ordine di preferenza, con quante volerne: { L: [[codice, quante]], d, t } (d, t: da quante Contee rimaste in giù si comprano Feudi e Poderi).
// Prima di giocare il piano si cerca provando partite intere fra due piani: chi vince resta. Il livello è quante prove si fanno.
import { C } from './carte.js';
import { nuovo, Partita, tip } from './motore.js';
const T = (g, p) => g.s.pl[p], id = (g, u) => g.s.c[u];
export const BASE = { L: [['oro', 99], ['argento', 99]], d: 4, t: 2 };
const soldi = (g, p) => g.tutte(p).reduce((a, u) => a + (C[id(g, u)].m || C[id(g, u)].mv || 0), 0);
export function valore(g, k) { const d = C[k], P = g.resta('provincia'); if (k === 'rame') return 1; if (k === 'maledizione') return -1; if (d.v) return d.v; if (d.t.includes('T')) return d.c + (d.m > 1 ? .4 : 0); if (d.t === 'V') return P <= 4 ? d.c : k === 'provincia' ? 9 : d.c * .5 - 1; return d.c + .2; }
// quanto serve in mano, adesso o al prossimo turno
const inMano = (g, p, u, azioni = 1) => { const k = id(g, u), d = C[k]; if (d.t.includes('T')) return 1 + (d.m || 1) * 1.5; if (d.t.includes('A')) return azioni > 0 || d.e?.[1] ? 2.6 + d.c * .5 : .4; return k === 'maledizione' ? -1 : 0; };
export const brutte = (g, p, poco) => { const h = T(g, p).h; if (poco) return h.filter(u => inMano(g, p, u, g.s.chi === p ? g.s.az : 1) < 1); return daVia(g, p, h); };
function daVia(g, p, L) { let m = soldi(g, p); const R = []; for (const u of L) { const k = id(g, u); if (k === 'maledizione' || k === 'tenuta' && g.resta('provincia') > 2) R.push(u); } for (const u of L) if (id(g, u) === 'rame' && m > 7) { R.push(u); m--; } return R; }
const conta = (g, p, k) => g.tutte(p).reduce((a, u) => a + (id(g, u) === k), 0);
// chi comprerebbe che cosa, fra le pile ids. n: può anche non prendere niente
export function sceglie(g, p, piano, ids, n) {
  const s = g.s, P = Math.min(g.resta('provincia'), g.s.pile.colonia ? g.resta('colonia') : 99), io = g.punti(p), altri = Math.max(...s.pl.map((_, q) => q === p ? -99 : g.punti(q)));
  const chiude = k => ((k === 'provincia' || k === 'colonia') && g.resta(k) === 1) || g.resta(k) === 1 && g.vuote() >= 2, pv = k => { const c = C[k]; return typeof c.pv === 'function' ? c.pv([...g.tutte(p).map(u => id(g, u)), k]) : c.pv || 0; };
  let R = ids.filter(k => !(chiude(k) && io + pv(k) < altri)); const vince = ids.filter(k => chiude(k) && io + pv(k) > altri); if (vince.length) return vince.sort((a, b) => pv(b) - pv(a))[0]; if (!R.length) R = n ? [] : ids;
  const c = k => R.includes(k); if (c('platino') && P > 2) return 'platino'; if (c('colonia')) return 'colonia'; if (c('provincia') && (P <= 6 || soldi(g, p) >= 14)) return 'provincia'; if (P <= piano.d && c('ducato')) return 'ducato'; if (P <= piano.t && c('tenuta') && !c('oro')) return 'tenuta';
  for (const [k, q] of piano.L) if (c(k) && conta(g, p, k) < q) return k;
  if (n) return null; return R.sort((a, b) => valore(g, b) - valore(g, a))[0];
}
const MIO = { brutte, valore };
export function decide(g, d, piano) {
  const p = d.p, V = u => valore(g, id(g, u)), su = L => [...L].sort((a, b) => V(a) - V(b)), M = az => (a, b) => inMano(g, p, a, az) - inMano(g, p, b, az), ris = C[d.c]?.si, az = g.s.chi === p ? g.s.az : 1;
  if (ris?.[d.t]) { const r = ris[d.t](g, p, d, MIO); if (r !== undefined) return r; }
  switch (d.t) {
    case 'azione': { const pt = u => { const k = id(g, u), c = C[k], e = c.e || [0, 0]; if (c.no?.(g, p, u)) return -1; const lib = g.s.az > 1; return (e[1] ? 40 + e[1] * 6 + (e[0] || 0) * 3 : lib ? 30 : 0) + (c.ord || 0) + (k === piano.primo ? 2 : 0) + (c.v || c.c) + (e[0] || 0) * (lib || e[1] ? 1 : .6); }; const L = d.da.map(u => [pt(u), u]).sort((a, b) => b[0] - a[0]); return L[0][0] < 0 ? null : L[0][1]; }
    case 'compra': { const V = d.tes.length ? piano.L.find(([k, q]) => C[k].vieta && g.resta(k) && conta(g, p, k) < q) : 0; if (V) { const B = d.tes.filter(u => id(g, u) !== 'rame'); if (g.s.mon + B.reduce((a, u) => a + (C[id(g, u)].m || 0), 0) >= g.costo(V[0])) { if (g.s.mon >= g.costo(V[0]) && d.ids.includes(V[0])) return { k: V[0] }; if (B.length) return { u: B[0] }; } } if (d.tes.length) return { tutti: 1 }; const k = sceglie(g, p, piano, d.ids.filter(k => k !== 'rame' && k !== 'maledizione'), 1); return k ? { k } : null; }
    case 'mostra': return null;
    case 'ordina': return [...d.da].sort((a, b) => M(1)(b, a));
    case 'numero': return C[id(g, d.u)].t.includes('A') || C[id(g, d.u)].t.includes('T') ? 0 : d.max;
    case 'modo': return [...d.voci.keys()].slice(0, d.k);
    case 'si': if (d.per === 'incimaz') { const k = id(g, d.u); return !'VM'.includes(C[k].t[0]) && valore(g, k) > 2.9; } if (d.per === 'daparte') return g.s.az < 1; if (d.per === 'scartala') { const k = id(g, d.u), brutta = C[k].t === 'V' || k === 'maledizione' || k === 'rame'; return d.di === p ? brutta : !brutta; } if (d.per === 'eliminaper2') { const m = g.s.mon + T(g, p).h.reduce((a, u) => a + (C[id(g, u)].m || 0), 0); return m >= 6 && m < 8; } return true;
    case 'pila':
      if (d.per === 'vieta') { const m = d.di === undefined ? 0 : g.s.mon; return [...d.ids].filter(k => g.costo(k) <= Math.max(m, 5)).sort((a, b) => valore(g, b) - valore(g, a))[0] || d.ids[0]; }
      if (d.per === 'blocca') return d.ids.includes('provincia') && g.punti(p) < 6 ? [...d.ids].filter(k => !piano.L.some(x => x[0] === k) && k !== 'provincia' && g.costo(k) >= 4).sort((a, b) => valore(g, b) - valore(g, a))[0] || d.ids[0] : d.ids[0];
      if (d.per === 'rifila') return [...d.ids].sort((a, b) => valore(g, a) - valore(g, b))[0];
      if (d.per === 'nomina') { const n = {}; for (const u of T(g, p).m.length ? T(g, p).m : T(g, p).s) n[id(g, u)] = (n[id(g, u)] || 0) + 1; return Object.keys(n).filter(k => d.ids.includes(k)).sort((a, b) => n[b] - n[a])[0] || d.ids[0]; }
      if (d.per === 'eliminap') return [...d.ids].sort((a, b) => valore(g, b) - valore(g, a))[0];
      return sceglie(g, p, piano, d.ids, d.no);
    case 'carte': {
      const { da, min, max, per } = d, n = L => { L = L.slice(0, max); for (const u of su(da)) { if (L.length >= min) break; if (!L.includes(u)) L.push(u); } return L; };
      switch (per) {
        case 'elimina': return n(daVia(g, p, da));
        case 'cresci': { const val = u => { const c = g.costo(id(g, u)) + d.piu, k = sceglie(g, p, piano, g.pile(k => d.tes ? g.costo(k) <= c && tip(k, 'T') : C[d.c]?.giusto ? g.costo(k) === c : g.costo(k) <= c), 0); return (k ? valore(g, k) : 0) - V(u) - (id(g, u) === 'oro' && k !== 'provincia' ? 9 : 0); }, b = [...da].map(u => [val(u), u]).sort((a, b) => b[0] - a[0])[0]; return b[0] > 0 || min ? [b[1]] : []; }
        case 'perdopo': { const L = [...da].sort(M(1)), A = L.filter(u => C[id(g, u)].t[0] === 'A'); return [A.length > Math.max(az, 0) ? A.at(-1) : L[0]]; }
        case 'isola': return [[...da].sort((a, b) => (C[id(g, a)].t[0] === 'V' ? 0 : V(a) + 2) - (C[id(g, b)].t[0] === 'V' ? 0 : V(b) + 2))[0]];
        case 'vendi': { const B = brutte(g, p).filter(u => da.includes(u)), m = g.s.mon + T(g, p).h.reduce((a, u) => a + (C[id(g, u)].m || 0), 0), O = da.find(u => id(g, u) === 'oro'); return [m < 8 && m >= 5 && O !== undefined ? O : B[0] ?? su(da)[0]]; }
        case 'sviluppa': return [su(da)[0]];
        case 'riprendi': return su(da).reverse().slice(0, max);
        case 'rimescola': return da;
        case 'copia': return [su(da).at(-1)].filter(u => V(u) > 2.5);
        case 'scartaper': { const u = [...da].sort(M(1)).find(u => id(g, u) === 'rame'); return u === undefined ? [] : [u]; }
        case 'scartacresci': { const L = da.filter(u => 'VM'.includes(C[id(g, u)].t[0])).sort((a, b) => C[id(g, b)].c - C[id(g, a)].c); return L.slice(0, 1); }
        case 'scarta2v': { const L = da.filter(u => inMano(g, p, u, 1) < 1); return L.length >= 2 ? L.slice(0, 2) : []; }
        case 'allinizio': return [da[0]];
        case 'scarta': return n([...da].sort(M(1)).slice(0, min));
        case 'scarta?': return da.filter(u => inMano(g, p, u) < 1).slice(0, max);
        case 'cambia': return da.filter(u => inMano(g, p, u, az) < 1);
        case 'scarta2': { const L = da.filter(u => inMano(g, p, u, az) < 1); return L.length >= 2 ? L.slice(0, 2) : []; }
        case 'scartapersoldi': return da.filter(u => !C[id(g, u)].t.includes('T'));
        case 'incima': { const u = [...da].sort(M(1)).at(-1); return inMano(g, p, u) > 2 ? [u] : []; }
        case 'incima_': { const L = da.filter(u => tip(id(g, u), 'A')); return n(g.s.chi === p && g.s.az < 1 && L.length ? su(L).reverse().slice(0, min) : [...da].sort(M(0)).slice(0, min)); }
        case 'tripla': case 'doppia': { const w = u => { const c = C[id(g, u)], e = c.e || [0, 0]; return c.no?.(g, p, u) ? -1 : (e[1] ? 4 : 0) + (e[0] || 0) * 2 + (e[2] || 0) * 1.5 + c.c * .5; }, b = [...da].sort((a, b) => w(b) - w(a))[0]; return w(b) < 0 && !min ? [] : [b]; }
        case 'reagisci': { const u = da.find(u => !d.gia.includes(id(g, u))); return u === undefined ? [] : [u]; }
        case 'togliglielo': return [su(da).at(-1)];
        case 'tieni': return n(su(da).reverse().filter(u => V(u) > 1.5));
        case 'passa': return [su(da)[0]];
        case 'mostratipi': return [[...da].sort((a, b) => C[id(g, b)].t.length - C[id(g, a)].t.length)[0]];
        default: return n(su(da).slice(0, min));
      }
    }
  }
}
// una partita intera fra piani, senza fermarsi: torna l'esito
export function gioca(K, piani, z) { const s = nuovo({ K, np: piani.length, z, plat: K.plat }), g = new Partita(s), it = g.corri(); let x = it.next(); while (!x.done) x = it.next(decide(g, x.value, piani[x.value.p])); return { ...g.esito(), s }; }
// ricerca del piano: un passo = una partita. Chi la usa ne fa quante ne ha il tempo.
export class Ricerca {
  constructor(K, rnd, plat) { this.K = [...K]; this.K.plat = plat ?? K.plat; this.r = rnd; this.top = BASE; this.fatte = 0; this.bei = []; this.nuovo(); }
  nuovo() {
    const r = this.r, q = JSON.parse(JSON.stringify(this.top)), n = q.L.length, x = r();
    if (x < .6 || n < 3) { const k = this.K[Math.floor(r() * this.K.length)], i = q.L.findIndex(y => y[0] === k); if (i >= 0) q.L.splice(i, 1); q.L.splice(Math.floor(r() * (q.L.length + 1)), 0, [k, [1, 1, 2, 2, 3, 5, 8][Math.floor(r() * 7)]]); }
    else if (x < .75) { const J = q.L.map((y, i) => i).filter(i => this.K.includes(q.L[i][0])); if (J.length) q.L.splice(J[Math.floor(r() * J.length)], 1); }
    else if (x < .9) { const i = Math.floor(r() * n), [y] = q.L.splice(i, 1); q.L.splice(Math.floor(r() * n), 0, y); }
    else { q.d = 2 + Math.floor(r() * 5); q.t = 1 + Math.floor(r() * 3); }
    this.c = q; this.v = 0; this.n = 0;
  }
  passo() {
    const n = this.n++, z = Math.floor(this.r() * 2 ** 31), io = n % 2, e = gioca(this.K, io ? [this.top, this.c] : [this.c, this.top], z); this.fatte++; this.v += e.primi.length > 1 ? .5 : e.primi[0] === io;
    if (this.n === 8 && this.v < 4.5 || this.n === 16 && this.v < 9.5) return this.nuovo(); if (this.n >= 28) { if (this.v >= 16.5) { this.top = this.c; this.bei.push(this.c); } this.nuovo(); }
  }
}
