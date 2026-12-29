// Le sette notti: luogo, spiriti, chi aspetta in fondo. Le mappe nascono da un seme fisso, quindi sono sempre le stesse e si imparano; controllate da prova.mjs (si arriva sempre in cima).
import { rng } from '../../js/util.js';
export const LAR = 14, T = 16;
export const NOTTI = [
  { n: 'Il bosco di bambù', q: 'Prima notte', luogo: 'bosco', grande: 'tasso', gn: 'Ponpoko, il tamburo', seme: 3, righe: 92, sp: ['ombrello', 'ombrello', 'fuocofatuo', 'tasso'], acqua: [] },
  { n: 'Il villaggio senza luci', q: 'Seconda notte', luogo: 'villaggio', grande: 'lanterna', gn: 'Akari, la lanterna madre', seme: 11, righe: 96, sp: ['ombrello', 'lanterna', 'daruma', 'tasso'], acqua: [] },
  { n: 'Le risaie', q: 'Terza notte', luogo: 'risaie', grande: 'rospo', gn: 'Gama, il rospo del pozzo', seme: 27, righe: 100, sp: ['kappa', 'kappa', 'pesce', 'lanterna', 'fuocofatuo'], acqua: [24, 46, 70] },
  { n: 'Il cimitero sulla collina', q: 'Quarta notte', luogo: 'cimitero', grande: 'teschio', gn: 'Gasha, il digiuno', seme: 41, righe: 104, sp: ['ossa', 'ossa', 'fantasma', 'fuocofatuo', 'corvo'], acqua: [] },
  { n: 'Il passo della neve', q: 'Quinta notte', luogo: 'neve', grande: 'dama', gn: 'Fubuki, la dama bianca', seme: 58, righe: 104, sp: ['coniglio', 'coniglio', 'fantasma', 'corvo', 'muro'], acqua: [58] },
  { n: 'La nave che non arriva', q: 'Sesta notte', luogo: 'nave', grande: 'mare', gn: 'Umi, la testa del mare', seme: 73, righe: 108, sp: ['pesce', 'pesce', 'fantasma', 'ossa', 'kappa', 'muro'], acqua: [] },
  { n: 'Il castello degli oni', q: 'Settima notte', luogo: 'castello', grande: 're', gn: 'Il re degli oni', seme: 97, righe: 116, sp: ['oni', 'daruma', 'corvo', 'lanterna', 'muro', 'ossa'], acqua: [] },
];
export const ARENA = 21; // righe libere in cima
// celle: 0 libero, 1 pieno, 2 acqua, 3 si rompe. cose: ciò che si disegna sopra il terreno
export function mappa(i) {
  const L = NOTTI[i], r = rng(L.seme * 7919 + 5), R = L.righe, G = Array.from({ length: R }, () => new Uint8Array(LAR)), cose = [], ph = r() * 6, ph2 = r() * 6, nave = L.luogo === 'nave', cast = L.luogo === 'castello';
  const via = []; for (let y = 0; y < R; y++) { const k = y < ARENA || y > R - 9 ? 0 : 1, c = 6.500 + k * (Math.sin(y * .13 + ph) * 2.300 + Math.sin(y * .31 + ph2) * 1.100), w = y < ARENA ? 6 : y > R - 9 ? 5 : nave || cast ? 5 : 3.800 + Math.sin(y * .22 + ph2) * 1.200; via.push([c, w]); for (let x = 0; x < LAR; x++) if (Math.abs(x - c) > w) G[y][x] = 1; }
  // acqua: una fascia con un ponte
  const ponti = []; for (const y of L.acqua) { const b = Math.round(via[y][0]) - 1; for (let j = 0; j < 4; j++) for (let x = 0; x < LAR; x++) G[y + j][x] = x >= b && x < b + 3 ? 0 : 2; ponti.push([b, y]); }
  const libero = (x, y, w, h) => { for (let j = 0; j < h; j++) for (let k = 0; k < w; k++) if (y + j < ARENA || y + j > R - 7 || x + k < 0 || x + k >= LAR || G[y + j][x + k]) return false; return true; }, li = (x, y) => x >= 0 && y >= 0 && x < LAR && y < R && (!G[y][x] || G[y][x] === 3), due = (x, y) => li(x, y) && li(x + 1, y) && li(x, y + 1) && li(x + 1, y + 1), passa = () => { const v = new Set(), q = [[6, R - 4]]; while (q.length) { const [x, y] = q.pop(), k = y * LAR + x; if (v.has(k) || !due(x, y)) continue; if (y < ARENA) return true; v.add(k); q.push([x + 1, y], [x - 1, y], [x, y + 1], [x, y - 1]); } return false; };
  const TIPI = { bosco: [['roccia', 1, 1], ['toro', 1, 1], ['ceppo', 2, 1]], villaggio: [['casa', 4, 3], ['pozzo', 2, 2], ['toro', 1, 1], ['giara', 1, 1]], risaie: [['pozza', 3, 2], ['fascio', 1, 1], ['roccia', 1, 1], ['toro', 1, 1]], cimitero: [['lapide', 1, 1], ['lapide', 1, 1], ['lapide', 1, 1], ['toro', 1, 1], ['albero', 2, 2]], neve: [['pino', 2, 2], ['roccia', 1, 1], ['pupazzo', 1, 1]], nave: [['botte', 1, 1], ['casse', 2, 2], ['corda', 1, 1], ['albero', 2, 2]], castello: [['colonna', 1, 1], ['colonna', 1, 1], ['paravento', 3, 1], ['giara', 1, 1]] }[L.luogo];
  const ROMPE = { giara: 1, fascio: 1, pupazzo: 1, botte: 1, toro: 0 }; for (let y = ARENA + 2, n = 0; y < R - 9; y += 2 + (n++ % 3 ? 1 : 0)) for (let t = 0; t < 2; t++) { const [k, w, h] = r.pick(TIPI), x = r.int(1, LAR - w - 1); if (!libero(x, y, w, h)) continue; const v = k === 'pozza' ? 2 : ROMPE[k] ? 3 : 1; for (let j = 0; j < h; j++) for (let q = 0; q < w; q++) G[y + j][x + q] = v; if (!passa()) { for (let j = 0; j < h; j++) for (let q = 0; q < w; q++) G[y + j][x + q] = 0; continue; } cose.push({ k, x, y, w, h, rompe: v === 3 }); }
  // bordo del sentiero
  for (let y = 0; y < R; y++) for (let x = 0; x < LAR; x++) if (G[y][x] === 1 && !cose.some(c => x >= c.x && x < c.x + c.w && y >= c.y && y < c.y + c.h)) cose.push({ k: 'bordo', x, y, w: 1, h: 1 });
  // ondate: riga in cui partono, chi, quanti, da dove
  const O = []; let u = ''; for (let y = R - 13, n = 0; y > ARENA - 2; y -= r.int(4, 6), n++) { let k = r.pick(L.sp); if (k === u) k = r.pick(L.sp); u = k; const po = 1 - (y - ARENA) / (R - ARENA), q = { oni: 1, muro: 1 }[k] || 2 + Math.round(po * 1.700 + r() * .8); O.push({ y, k, n: q, da: { corvo: 'alto', pesce: 'lati', muro: 'alto', daruma: 'alto', oni: 'alto' }[k] || r.pick(['alto', 'alto', 'lati', 'giro']), premio: n % 3 === 1 }); }
  return { ...L, i, G, cose, ponti, O, R };
}
