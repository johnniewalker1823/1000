// Quanto conta giocare bene: node games/treanni/prova.mjs [partite]. Tre modi: attento, a caso, fermo (va subito a casa).
import * as M from './mondo.js'; import * as V from './vita.js'; import { PAROLE } from './parole.js'; import { rng } from '../../js/util.js';
const N = +process.argv[2] || 300, G = { attento: { ris: .9, sa: 1, p: .75 }, distratto: { ris: .6, sa: .6, p: .5 }, caso: { ris: .33, sa: 0, p: .35 }, fermo: { ris: .33, sa: 0, p: 0 } };
function partita(modo, seme) {
  const r = rng(seme), g = G[modo], v = V.nuova(1), quiz = k => { const f = v.par[k]?.f || 0, p = g.sa ? min(.97, .45 + f * .16 + g.sa * .14) : .25; return r() < p; }; let interrotti = 0;
  for (v.i = 0; v.i < 30; v.i++) {
    const d = v.i % 10; v.t = 0; if (v.i === 6) { v.soci = V.soci(v).length; v.chiuso = v.soci < V.SOCI; } if (d === 6 && !v.chiuso) v.mostre.push(M.cl(g.p + (r() - .5) * .3)); if (M.esame(v.i)) { const Q = V.compito(v, r); let ok = 0; for (const p of Q) { const o = quiz(p.k); ok += o; V.impara(v, p.k, o); } v.voti.push(ok / Q.length); } else for (const p of V.lezione(v)) V.impara(v, p.k, g.sa ? r() < .9 : r() < .25);
    if (modo === 'fermo') continue; const me = M.metti({}, 'aula'), va = p => { v.t += M.lunga(me, M.strada(me, p)) / 62; me.l = p.l; me.x = p.x; me.y = M.PIANI[p.l].y; }; let giri = 0;
    while (v.t < 175 && giri++ < 5) {
      const L = M.AMICI.filter(k => { const c = V.capitolo(v, k), q = M.dove(k, M.wd(v.i), v.t); return c >= 0 && !q.casa && (k !== 'sayaka' || c !== 1 || q.k === 'giochi'); }); const k = modo === 'caso' ? r() < .35 && L.length ? r.pick(L) : null : L.length && giri < 3 ? L.sort((a, b) => v.am[a].c - v.am[b].c + (r() - .5))[0] : null;
      if (k) { const q = M.dove(k, M.wd(v.i), v.t); va(q.p); const e = M.dove(k, M.wd(v.i), v.t); if (e.casa) continue; const via = M.lunga(me, M.strada(me, M.CASA[k])), a = v.am[k], n = Math.floor(via / 230) + 1; if (a.r + n >= 5) { v.t += (5 - a.r) * 230 / 62; V.rispondi(v, k, r() < g.ris); V.chiudi(v, k); } else { interrotti++; a.r += n; a.ult = v.i; } va(M.CASA[k]); continue; }
      if (modo !== 'caso' && v.t > 120) break; const l = r.pick(['circolo', 'biblioteca', 'ramen', 'giochi', 'argine']); va(M.LUOGHI[l]); if (l === 'circolo') v.t += 60; else if (l === 'ramen') { v.t += 75; v.turni = (v.turni || 0) + 1; } else if (l === 'biblioteca') { v.t += 40; for (const p of V.deboli(v, 6)) V.impara(v, p.k, quiz(p.k)); } else v.t += 15;
    }
  }
  return { ...V.conto(v), s: V.stelle(v), chiuso: v.chiuso ? 1 : 0, interrotti, st: V.strada_(v) };
}
const { min } = Math; for (const m in G) { const R = Array.from({ length: N }, (_, i) => partita(m, i + 1)), a = k => (R.reduce((x, y) => x + y[k], 0) / N).toFixed(2); console.log(m.padEnd(10), 'punti', a('p'), 'pieni', a('pieni'), 'metà', a('meta'), 'esami', a('e'), 'circolo chiuso', a('chiuso'), 'interrotti', a('interrotti'), 'stelle', [0, 1, 2, 3].map(s => (R.filter(x => x.s === s).length / N * 100).toFixed(0) + '%').join(' ')); }
