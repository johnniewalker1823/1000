// Scontri nuovi: un numero dà sempre lo stesso scontro. Quelli dell'elenco sono già stati risolti dal controllo (prova_caso.mjs).
import { rng } from '../../js/util.js';
import * as R from './regole.js';
import { SEMI } from './semi.js';
export const NCASO = SEMI.length, TEMA = ['bosco', 'cortile', 'fucina', 'locanda', 'porto', 'teatro', 'prigione', 'fuga', 'capitano', 'cattedrale'];
const E = Object.keys(R.EROI);
export function genera(seme, gr) { // gr 0-1 quanto è difficile
  const r = rng(seme), M = Array.from({ length: 8 }, () => Array(6).fill('.')), ob = r.pick(['tutti', 'tutti', 'tutti', 'esci', 'intatti', 'capo']), simm = r() < .6, put = (c, n, y0, y1) => { for (let k = 0; k < n; k++) { const x = r.int(0, simm ? 2 : 5), y = r.int(y0, y1); if (M[y][x] === '.') { M[y][x] = c; if (simm && M[y][5 - x] === '.') M[y][5 - x] = c; } } };
  put('#', r.int(1, 3), 0, 6); put('~', r.int(1, 4), 0, 6); if (r() < .6) put('s', 1, 2, 5); if (r() < .5) put('o', 1, 2, 5); if (ob === 'esci') { const x = r.int(0, 3); for (let k = 0; k < 3; k++) M[0][x + k] = 'E'; }
  const eroi = r.shuffle([...E]).slice(0, 3); eroi.forEach((_, k) => { for (let q = 0; q < 40; q++) { const x = r.int(0, 5), y = r.int(6, 7); if ('.#~'.includes(M[y][x])) { M[y][x] = String(k + 1); return; } } }); const pool = ['g', 'g', 'a', 'c', 'r', ...(gr > .15 ? ['b', 'a', 'r'] : []), ...(gr > .35 ? ['k', 't'] : [])], n = 3 + Math.round(gr * 3) + (r() < .4 ? 1 : 0); if (ob === 'capo') pool.push('g'); let t = 0; for (let k = 0; k < n; k++) for (let q = 0; q < 40; q++) { const x = r.int(0, 5), y = r.int(0, 4); if (M[y][x] !== '.') continue; let c = ob === 'capo' && !k ? 'p' : r.pick(pool); if (c === 't') { if (t) c = 'g'; t = 1; } M[y][x] = c; break; }
  const F = []; for (let k = 0; k < r.int(1, 1 + Math.round(gr * 3)); k++) { const i = r() < .7 ? r.int(0, 5) : r.pick([12, 17, 18, 23, 24, 29]); if (!'#~E'.includes(M[Math.floor(i / 6)][i % 6])) F.push([r.int(2, 3), r.pick(['guardia', 'mastino', 'alabarda', 'archibugio']), i]); }
  return { id: 'caso', eroi, ob: ob === 'intatti' ? 'resisti' : ob, turni: ob === 'intatti' ? 4 : ob === 'esci' ? 6 : 5, tema: TEMA[r.int(0, TEMA.length - 1)], m: M.map(a => a.join('')), x: { rinf: F, ...(ob === 'intatti' ? { intatti: 1 } : {}), ...(ob === 'capo' ? { capo: 'capitano' } : {}) } }; }
export const crea = n => n < SEMI.length ? genera(SEMI[n][0], SEMI[n][1]) : genera(90000 + n, .5 + n % 5 / 10);
