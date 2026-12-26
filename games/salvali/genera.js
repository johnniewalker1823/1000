// Livelli sempre nuovi: il generatore posa pavimenti e ostacoli senza sapere come si passa; il risolutore cerca davvero una strada, e il livello si tiene solo se la trova. Gli attrezzi dati sono quelli della strada trovata, più qualche scorta nei livelli facili.
import { rng } from '../../js/util.js';
import { esegui } from './robot.js';
import { MESTIERI, SCALINO, Mondo } from './motore.js';
// ---------- risolutore: parte da ciò che va storto a chi è in testa e prova a rimediare lì
const mutila = l => ({ ...l, s: Object.fromEntries(MESTIERI.map(k => [k, 9])) });
function rimedi(w, e, d0) {
  const L = [], { x, y, d } = e, sol = (a, b) => w.sol(a, b), mat = (a, b) => w.mat(a, b); const trattieni = (P, fx) => { const [a, ...r] = P; return [a, ['ferma', fx, y, d], ...r, ['carica', fx, y, 0, { st: 'ferma', dopo: 70 }]]; };
  const scala = (x0, n) => Array.from({ length: n }, (_, i) => ['gradini', x0 + 28 * i * d, y - 14 * i, d, ...(i ? [{ st: 'finito' }] : [])]);
  if (e.k === 'muro') {
    let h = 0; while (h < 60 && sol(x + d, y - 1 - h)) h++; const v = mat(x + d, y - 7) || mat(x + d, y - 3); if (w.molle(v, d) && v) L.push([['avanti', x - 8 * d, y, d]]); if (v === 4 || v === 5) if (!w.molle(v, d)) { L.push([['carica', x, y, d]]); L.push([['carica', x, y, d], ['carica', x + 9 * d, y, d, { ty: 12 }]]); }
    if (h > SCALINO && h <= 42) { const n = Math.ceil(h / 14), P = scala(x + d - (2 * h + 4) * d, n); L.push(P, trattieni(P, x + d - (2 * h + 44) * d)); }
  } else if (e.k !== 'maglio') {
    let g = 1; while (g < 110 && !sol(x + d * g, y) && !sol(x + d * g, y + 3) && !sol(x + d * g, y - 3)) g++; for (let n = 1; n <= 3; n++) if (28 * n + 4 >= g) { const P = scala(x - d, n); L.push(P, trattieni(P, x - 41 * d)); break; }
  } else { const P = scala(x - 24 * d, 1); L.push(P, trattieni(P, x - 64 * d)); }
  // dove il pavimento si può bucare e sotto c'è posto per atterrare: si prova nel mezzo di ogni tratto buono
  const buono = a => { let k = 0; for (; k < 40; k++) { let c = 0; for (let i = -5; i <= 5; i++) { const v = mat(a + i, y + 3 + k); if (v === 2) return 0; if (v) c++; } if (!c) break; } if (k >= 40) return 0; let q = 0; while (q < 80 && !sol(a, y + 3 + k + q)) q++; return q < 80 && 3 + k + q <= 60 ? 1 : 0; };
  let da = -1; for (let a = 20; a < w.W - 19; a++) { const b = a < w.W - 20 && buono(a); if (b && da < 0) da = a; if (!b && da >= 0) { if (a - da > 6) for (const q of [1, -1]) { const m = da + a >> 1; L.push([['giu', m, y, q]]); } da = -1; } }
  return L;
}
export function* risolvi(l0, { max = 130, fondo = 6 } = {}) { // si ferma a ogni prova, così sul telefono non blocca il disegno
  const l = mutila(l0); let prove = 0; const visti = new Set();
  const giro = function* (S, liv) {
    if (prove >= max) return null; const chiave = JSON.stringify(S); if (visti.has(chiave)) return null; visti.add(chiave); prove++; yield prove; const w = esegui(l, S, { tetto: 5200, basta: true, pazienza: 1500 }); if (w.r.i < S.length) return null; if (w.salvi >= l.sal) return { sol: S }; if (liv >= fondo) return null;
    // chi ha fatto l'ultimo lavoro è quello in testa
    let t = 0, id = 0; S.forEach((s, i) => { if (s[0] !== 'carica' || s[4]?.st !== 'ferma') if (s[0] !== 'ferma') t = w.r.quando[i]; }); for (const [q, i, k] of w.log) if (k !== 'ferma' && q <= t && i >= 0) id = i;
    const E = []; for (const e of w.guai) if (e.id === id && e.t > t && !E.some(f => f.k === e.k && Math.abs(f.x - e.x) < 9 && f.d === e.d)) { E.push(e); if (E.length > 2) break; }
    if (!E.length) for (const e of w.guai) if (e.t > t && e.k !== 'muro') { E.push(e); break; }
    // il lavoro nuovo entra prima delle cariche che liberano chi ferma: quelle vanno sempre in coda
    const coda = S.filter(s => s[0] === 'carica' && s[4]?.st === 'ferma'), testa = S.filter(s => !coda.includes(s));
    for (const e of E) for (const P of rimedi(w, e)) { const c = P.filter(s => s[0] === 'carica' && s[4]?.st === 'ferma'); if (coda.length && c.length) continue; const r = yield* giro([...testa, ...P.filter(s => !c.includes(s)), ...coda, ...c], liv + 1); if (r) return r; }
    return null;
  };
  const r = yield* giro([], 0); return r && { ...r, prove };
}
// ---------- generatore
const NOMI = [['Galleria', 'Ramo', 'Vena', 'Pozzo'], ['Cripta', 'Navata', 'Portico', 'Cortile'], ['Crepaccio', 'Conca', 'Morena', 'Lago'], ['Fornace', 'Camino', 'Crogiolo', 'Colata'], ['Quartiere', 'Torre', 'Viale', 'Cisterna']], COME = ['di ponente', 'di levante', 'bassa', 'profonda', 'del ponte', 'dimenticata', 'dei sette passi', 'senza luce', 'vecchia', 'a gomito', 'della sete', 'del vento'];
export function bozza(seme, diff) { // diff 1…10
  const r = rng(seme * 7919 + diff * 13), zona = r.int(0, 4), nf = diff < 3 ? r.int(1, 2) : r.int(1, 3), liscio = zona === 1 || zona === 4, B = liscio ? 'b' : 's', liquido = zona === 3 ? 'F' : 'A', T = [], P = [], W = 20 * r.int(nf === 1 ? 24 : 21, nf === 1 ? Math.min(38, 27 + diff) : 28 + (diff >> 1)), Y = nf === 1 ? [140] : nf === 2 ? [82, 138] : [58, 110, 162], sp = 22;
  T.push(`${liscio ? 'K' : 'k'} ${nf === 1 ? 24 : Y[0] - 48}`); let d = 1, x = 40, posti = nf === 1 ? 2 + (diff + 1 >> 2) + (diff > 6 ? 1 : 0) : nf === 2 ? 1 + (diff > 3) + (diff > 7) : 1 + (diff > 6), conta = 0, uscita; const ultimo = nf - 1; P.push(`E44,${Y[0] - 46}`);
  for (let f = 0; f < nf; f++) {
    const y = Y[f], su = f ? Y[f - 1] + sp : 24, basso = f === ultimo; T.push(basso ? `${B} 0 ${y} ${W} ${200 - y}` : `${B} 0 ${y} ${W} ${sp}`); const da = f ? x : 84, fine = d > 0 ? W - 40 : 40, spazio = Math.abs(fine - da); let c = da + d * (f ? 34 : 20), n = Math.min(posti, Math.floor((spazio - 60) / 95));
    for (let i = 0; i < n; i++) {
      const passo = (Math.abs(fine - c) - (basso ? 50 : 90)) / (n - i); if (passo < 80) break; const q = Math.round(c + d * (40 + r() * Math.max(0, passo - 85))), alta = y - su, tipi = ['terra', 'terra']; if (diff > 2) tipi.push('freccia'); if (diff > 3) tipi.push('contro'); if (basso) { tipi.push('vuoto', 'vuoto'); if (alta > 80) tipi.push('gradino', 'gradino', 'vuotone', diff > 4 ? 'vuotone' : 'gradino'); } const k = r.pick(tipi), lar = r.int(18, 40), rett = (o, w, yy, h) => T.push(`${o} ${d > 0 ? q : q - w} ${yy} ${w} ${h}`); conta++;
      if (k === 'terra') { rett(B, lar, su - 6, alta + 10); c = q + d * lar; } else if (k === 'freccia') { rett(d > 0 ? 'd' : 'q', 20, su - 4, alta + 8); c = q + d * 20; } else if (k === 'contro') { rett(d > 0 ? 'q' : 'd', 16, su - 4, alta + 8); c = q + d * 16; }
      else if (k === 'gradino') { const h = r.int(12, 40); rett('h', 26, y - h, h + 10); c = q + d * 46; } else { const w = k === 'vuoto' ? r.int(18, 24) : r.int(36, 52); rett('x', w, y, 200 - y); P.push(`${liquido}${(d > 0 ? q : q - w) - 6},${Math.max(y + 34, 178)},${w + 12}`); T.push(`${B} ${(d > 0 ? q : q - w) - 6} 195 ${w + 12} 5`); c = q + d * (w + 46); }
    }
    if (basso) uscita = [fine, y]; else {
      // il passaggio al piano sotto: granito quasi dappertutto, libero solo in un tratto dopo gli ostacoli
      const lung = Math.abs(fine - c), libero = Math.max(26, Math.round(lung * (diff > 5 ? .3 : .55))), a = Math.round(c + d * (20 + r() * Math.max(0, lung - libero - 24))), sx = Math.min(a, a + d * libero), dx = Math.max(a, a + d * libero); T.push(`h 0 ${y + sp - 7} ${sx} 7`, `h ${dx} ${y + sp - 7} ${W - dx} 7`); x = a + (d * libero >> 1); if (r() < .5 || W - x < 160 && d > 0 || x < 160 && d < 0) d = -d;
    }
  }
  P.push(`U${uscita[0]},${uscita[1]}`); const n = 10 + diff + r.int(0, 4);
  const lg = k => P.filter(p => p[0] === k).map(p => p.slice(1).split(',').map(Number));
  return { nome: `${r.pick(NOMI[zona])} ${r.pick(COME)}`, zona, testo: 'Un livello nuovo: gli attrezzi bastano appena.', W, H: 200, n, sal: Math.max(1, Math.ceil(n * (diff < 4 ? .7 : diff < 8 ? .8 : .88))), r: 40, t: 420, s: {}, entrate: lg('E'), uscite: lg('U'), acque: [...lg('A').map(a => ['acqua', ...a]), ...lg('F').map(a => ['fuoco', ...a])], magli: [], terra: T.join('; '), sol: [], ostacoli: conta };
}
const usati = sol => sol.reduce((o, s) => { o[s[0]] = (o[s[0]] || 0) + 1; return o; }, {});
export function rifinisci(l, sol, diff, seme) { const r = rng(seme + 5), s = usati(sol); if (diff < 4) for (const k in s) if (k !== 'ferma') s[k]++; if (diff < 7 && r() < .6) { const k = r.pick(['gradini', 'giu', 'avanti', 'obliquo']); s[k] = (s[k] || 0) + 1; } l.s = s; l.sol = sol; return l; }
// un tentativo: null se la bozza non va (senza soluzione, o troppo facile per quel grado)
export function* tentativo(seme, diff) {
  const l = bozza(seme, diff); if (new Mondo(l).sol(l.uscite[0][0], l.uscite[0][1] - 3)) return null; const r = yield* risolvi(l); if (!r || r.sol.length < (diff < 3 ? 1 : diff < 6 ? 3 : 5) || new Set(r.sol.map(s => s[0])).size < (diff < 4 ? 1 : diff < 7 ? 2 : 3)) return null;
  rifinisci(l, r.sol, diff, seme); const w = esegui(l, l.sol); return w.salvi >= l.sal && w.r.i === l.sol.length ? l : null;
}
export function prova(seme, diff) { const g = tentativo(seme, diff); for (;;) { const x = g.next(); if (x.done) return x.value; } }
// un livello già risolto prima (pronti.js): si rifà la stessa bozza e le si dà la soluzione scritta
export const pronto = ([seme, diff, sol]) => rifinisci(bozza(seme, diff), sol, diff, seme);
