// Prove senza disegno: node games/sottovilla/prova.mjs [stile] [livello] [chi] [semi da-a] [opzioni JSON]
import { nuovo, Mondo } from './mondo.js';
import { Automa } from './automa.js';
import { STANZE } from './pianta.js';
export function partita(stile, liv, chi, seme, o = {}) {
  const pena = {}; o = { ...o, pena }; // chi muore impara: la volta dopo prova un altro giro
  let S = nuovo(chi, liv, seme), m = new Mondo(S), A = new Automa(m, stile, o), salva = JSON.stringify(S), morti = 0, tempo = 0, fer = 0, vog = 0, dove = {}, chiM = {}; const dt = o.dt || .05, max = o.max || 4 * 3600, log = o.log;
  while (tempo < max && !S.fine) {
    const c = A.muovi(dt); m.passo(dt, c); tempo += dt; const E = m.ev.splice(0);
    for (const e of E) { if (e.t === 'pagina') A.pagina(e); else if (e.t === 'riparo') salva = JSON.stringify(S); else if (log && ['nuova', 'chiave', 'risolto', 'leva', 'morte', 'scena'].includes(e.t)) console.log((tempo / 60).toFixed(1), S.p.st, e.t, e.st || e.ch || e.e || e.id || e.chi || '', 'hp', S.p.hp | 0, 'colpi', m.conta('colpi')); }
    if (S.morto) { morti++; if (A.meta && stile !== 'caso') pena[A.meta.c.id] = (pena[A.meta.c.id] || 0) + 1; chiM[S.morto] = (chiM[S.morto] || 0) + 1; dove[S.p.st] = (dove[S.p.st] || 0) + 1; if (morti >= (o.vite || 12)) break; const st = S.stat; S = JSON.parse(salva); S.stat.morti = st.morti; S.stat.colpi = Math.max(S.stat.colpi, 0); fer += m.fer || 0; vog += m.vog || 0; m = new Mondo(S); m.r = (() => { let a = seme * 97 + morti; const f = () => { a = (a * 16807 + 11) % 2147483647; return a / 2147483647; }; f.int = (x, y) => x + Math.floor(f() * (y - x + 1)); f.pick = L => L[Math.floor(f() * L.length)]; return f; })(); A = new Automa(m, stile, o); }
  }
  return { fine: S.fine || '', morti, min: +(tempo / 60).toFixed(1), t: +(S.t / 60).toFixed(1), colpi: S.stat.colpi, segno: S.stat.segno, giu: S.stat.giu, restano: m.conta('colpi'), hp: S.p.hp | 0, st: S.p.st, stanze: Object.keys(S.visto).length, fermo: +((fer + (m.fer || 0)) / (vog + (m.vog || 1)) * 100).toFixed(2), chiM, dove, k: Object.keys(S.k).join(), meta: A.meta?.c.id, S };
}
if (process.argv[1]?.endsWith('prova.mjs')) { const [, , stile = 'prudente', liv = 'medio', chi = 'I', semi = '1-1', o = '{}'] = process.argv, [a, b] = semi.split('-').map(Number), t0 = Date.now(); for (let s = a; s <= (b || a); s++) { const r = partita(stile, liv, chi, s, JSON.parse(o)); delete r.S; console.log(stile, liv, chi, s, JSON.stringify(r), ((Date.now() - t0) / 1000).toFixed(0) + 's'); } }

