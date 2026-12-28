// Chi gioca da solo: serve per i rivali, per l'obiettivo e per le prove. Vede solo quello che si vede sullo schermo, e con ritardo.
import { rng } from '../../js/util.js';
import { prezzo, Seduta } from './mercato.js';
const TITOLI = ['notizia', 'conti', 'voce']; // da leggere: ci vuole un po' di più
// legge le cause elencate in sa (null = tutte). rit = [da, a] secondi di ritardo, err = quante ne sbaglia o ne perde
export function lettore(sa, seme, { rit = [.25, .4], err = .06, leggere = .45 } = {}) {
  const r = rng(seme), M = new Map(); let vuole = 0, poi = null, tp = 0;
  return (S, c) => {
    const t = S.t, G = S.G; let m = null, meglio = 9;
    for (const q of G.M) { if (sa && !sa.includes(q.k)) continue; let o = M.get(q); if (!o) M.set(q, o = { r: rit[0] + r() * (rit[1] - rit[0]) + (TITOLI.includes(q.k) ? leggere : 0), no: r() < err, f: (r() - .5) * .5, u: rit[0] + r() * (rit[1] - rit[0]) }); if (o.no || t < q.t + o.r || t > q.a - .1 + o.f) continue; const d = Math.max(0, q.da - t); if (d < .75 && d < meglio && q.a - t > .45 && (d > 0 || q.A * (q.a - t) / (q.a - q.da) > 1.3)) { meglio = d; m = q; } }
    let v = m ? m.s : 0; if (v < 0 && !G.g.scop) v = 0; if (v !== vuole) { if (poi !== v) { poi = v; tp = t + .08; } if (t >= tp) vuole = v; } else poi = null; return vuole;
  };
}
// compra quando sale, vende quando scende (e al contrario, se si può)
export function insegue(seme, soglia = .5, fin = .8) { const r = rng(seme), C = []; let v = 0; return S => { const t = S.t, x = prezzo(S.G, t), d = (x - prezzo(S.G, t - fin)) * 100, w = d > soglia ? 1 : d < -soglia ? (S.G.g.scop ? -1 : 0) : d * v < -.1 ? 0 : v; C.push([t + .25 + r() * .15, w]); while (C.length && C[0][0] <= t) v = C.shift()[1]; return v; }; }
// compra quando è appena sceso, sperando che rimbalzi
export function contrario(seme) { const f = insegue(seme, .9, 1.2); return S => { const v = f({ G: { ...S.G, g: { scop: true } }, t: S.t }); return v < 0 ? 1 : 0; }; }
export function acaso(seme) { const r = rng(seme); let v = 0, tp = 0; return S => { if (S.t > tp) { tp = S.t + .8 + r() * 4; v = r() < .5 ? 0 : S.G.g.scop && r() < .5 ? -1 : 1; } return v; }; }
export const PILOTI = {
  fermo: () => () => 0, dentro: () => () => 1, sotto: () => () => -1, caso: acaso, insegue: s => insegue(s), insegue2: s => insegue(s, .25, .4), contrario,
  discreto: (s, prima) => lettore([prima], s, { rit: [.35, .55], err: .15 }), medio: (s, prima, lista) => lettore(lista.slice(0, Math.max(1, Math.ceil(lista.length * .6))), s, { rit: [.35, .55], err: .15 }), bravo: s => lettore(null, s),
};
export function gioca(G, soldi, f, lev = 1) { const S = new Seduta(G, soldi); S.io.lev = lev; while (!S.fine) S.passo(1 / 30, f(S, S.io)); return S.io; }
// Obiettivo: una parte di quello che guadagna, su questa stessa giornata, chi legge tutto con un ritardo da persona. Sempre più di quanto si farebbe tenendo giù il dito tutto il giorno, anche a debito
export function obiettivo(G, soldi, k) {
  const R = [1, 2, 3].map(i => gioca(G, soldi, lettore(null, G.seme + i, { rit: [.3, .45], err: .1 })).soldi / soldi - 1).sort((a, b) => a - b)[1]; let q = Math.max(.03, R * k);
  for (const v of G.g.scop ? [1, -1] : [1]) for (let l = 1; l <= (G.g.deb || 1); l++) q = Math.max(q, (gioca(G, soldi, () => v, l).soldi / soldi - 1) * 1.12); return { bravo: R, meta: Math.round(soldi * q / 50) * 50 };
}
