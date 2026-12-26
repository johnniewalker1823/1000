// Mette insieme il mondo e le Opere: di ogni stanza dà la griglia col bordo, gli avversari, la gente e le stanze vicine.
import { MONDO, passaggi, INGRESSI } from './mondo.js';
import { OPERE } from './opere.js';
const W = 13, H = 9, M = new Map(), VIC = [[0, -1], [1, 0], [0, 1], [-1, 0]], PORTA = [6, 4 * W + 12, 8 * W + 6, 4 * W], S = 'NESO';
export const INIZIO = { st: 'm3,4', x: 4.5, y: 4.6 };
const dentro = c => '#hToD'.includes(c);
export function stanza(id) {
  if (M.has(id)) return M.get(id); const z = id[0], k = id.slice(1), [x, y] = k.split(',').map(Number); let R;
  if (z === 'm') {
    const q = MONDO[k]; if (!q) return null; const g = Array.from({ length: H }, () => Array(W).fill('#')), P = passaggi(x, y); q.m.forEach((r, j) => [...r].forEach((c, i) => { g[j + 1][i + 1] = c; }));
    P.forEach((L, l) => { for (const [i, c] of L) { const [a, b] = VIC[l], v = MONDO[(x + a) + ',' + (y + b)]?.m; if (!v) continue; const mio = l === 0 ? q.m[0][i - 1] : l === 2 ? q.m[6][i - 1] : l === 1 ? q.m[i - 1][10] : q.m[i - 1][0], suo = l === 0 ? v[6][i - 1] : l === 2 ? v[0][i - 1] : l === 1 ? v[i - 1][0] : v[i - 1][10]; if (dentro(mio) || dentro(suo)) continue; const X = l === 1 ? 12 : l === 3 ? 0 : i, Y = l === 0 ? 0 : l === 2 ? 8 : i; g[Y][X] = c !== '.' ? c : mio === ',' && suo === ',' || mio === ',' && suo !== 'r' ? ',' : mio === 'r' && suo === 'r' ? 'r' : '.'; } });
    // i sentieri non si spezzano in diagonale
    for (let y = 0; y < H - 1; y++) for (let x = 0; x < W; x++) if (g[y][x] === ',') for (const e of [-1, 1]) if (g[y + 1][x + e] === ',' && g[y][x + e] !== ',' && g[y + 1][x] !== ',') { if (g[y + 1][x] === '.') g[y + 1][x] = ','; else if (g[y][x + e] === '.') g[y][x + e] = ','; }
    const gente = {}; for (const p in q.gente || {}) { const [a, b] = p.split(',').map(Number); gente[(b + 1) * W + a + 1] = q.gente[p]; }
    R = { n: q.n, b: q.b, righe: g.map(r => r.join('')), nem: (q.nem || []).map(([t, a, b]) => [t, a + 1, b + 1]), gente, cont: q.cont, x, y }; const e = INGRESSI[k]; if (e) { const j = g.findIndex(r => r.includes('D')), i = g[j].indexOf('D'); R.ingressi = { [j * W + i]: e }; R.soglia = [i + .5, j + 1.6]; } R.arrivo = [6.5, 4.5];
  } else {
    const O = OPERE[z], q = O?.stanze[k]; if (!q) return null; const g = q.m.map(r => [...r]); if (g.length !== H || g.some(r => r.length !== W)) throw Error('misura ' + id);
    const serr = {}; for (let l = 0; l < 4; l++) { const i = PORTA[l], X = i % W, Y = i / W | 0, e = l === 2 && q.ingresso; if (e) { g[Y][X] = '.'; continue; } const v = O.stanze[(x + VIC[l][0]) + ',' + (y + VIC[l][1])]; const mia = q.porte?.[S[l]] || g[Y][X]; if (!v) { g[Y][X] = '#'; continue; } const op = PORTA[(l + 2) % 4], sua = v.porte?.[S[(l + 2) % 4]] || v.m[op / W | 0][op % W]; let c = mia === '#' || sua === '#' ? '#' : mia === 'k' || sua === 'k' ? 'k' : mia === 'G' ? 'G' : sua === 'G' ? 'j' : mia === 'C' || sua === 'C' ? 'C' : mia === 'R' || sua === 'R' ? 'R' : '.'; if (c === 'k') { serr[i] = q.serr?.[S[l]] || v.serr?.[S[(l + 2) % 4]]; if (!serr[i]) throw Error('serratura ' + id); } g[Y][X] = c; }
    const gente = {}; for (const p in q.gente || {}) { const [a, b] = p.split(',').map(Number); gente[b * W + a] = q.gente[p]; }
    const righe = g.map(r => r.join('')), T = righe.join(''); R = { n: q.n, op: O.n, b: O.b, righe, nem: q.nem || [], nem_: q.nem_, cont: q.cont?.[0] === 'chiave' ? ['chiave', z + q.cont[1]] : q.cont, capo: q.capo, posCapo: q.posCapo, molle: q.molle?.map(([a, b]) => b * W + a), gente, serr: Object.fromEntries(Object.entries(serr).map(([i, s]) => [i, z + s])), porteG: T.includes('G'), condiz: /[OFfK]/.test(T), x, y, arrivo: [6.5, 7.6, 0], ingresso: z + Object.keys(O.stanze).find(j => O.stanze[j].ingresso), primo: !!q.ingresso };
    if (q.ingresso) { const e = Object.keys(INGRESSI).find(j => INGRESSI[j].a === id), w = stanza('m' + e); R.uscita = { lato: 2, st: 'm' + e, x: w.soglia[0], y: w.soglia[1] }; }
  }
  R.id = id; R.zona = z; R.puzzle = /[OFKBXZSLVPNMTI=w]/.test(R.righe.join('')) && z !== 'm' || /[BXZS]/.test(R.righe.join('')); M.set(id, R); return R;
}
export function vicinaDi(id, l) { const [x, y] = id.slice(1).split(',').map(Number), v = id[0] + (x + VIC[l][0]) + ',' + (y + VIC[l][1]); return stanza(v) ? v : null; }
export const TUTTE = () => [...Object.keys(MONDO).map(k => 'm' + k), ...Object.keys(OPERE).flatMap(z => Object.keys(OPERE[z].stanze).map(k => z + k))];
export { OPERE, MONDO, INGRESSI };
