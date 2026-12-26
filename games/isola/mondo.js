// L'isola e il suo giorno: geografia, strade, orari, chi va dove e perché. Niente disegno: si prova con node (prova.mjs).
import { LUOGHI, GENTE, PROGRAMMA, h } from './giorno.js';
import * as T from './trama.js';
export { LUOGHI, GENTE, h };
export const W = 1600, HH = 2140, INIZIO = 420, FINE = 1260, PASSO = 52, MIO = 92;
const { hypot, abs, max, min, floor, round } = Math;
export const ore = t => `${floor(t / 60)}:${String(floor(t % 60)).padStart(2, '0')}`;

// ---------- terra, muri, strade
export const COSTA = [[180, 1800], [330, 1836], [520, 1808], [640, 1850], [756, 1856], [756, 2030], [850, 2030], [850, 1856], [980, 1864], [1150, 1842], [1270, 1856], [1330, 1780], [1400, 1722], [1486, 1690], [1545, 1560], [1562, 1400], [1540, 1200], [1522, 1000], [1534, 820], [1484, 640], [1502, 450], [1470, 280], [1380, 190], [1200, 168], [1040, 216], [860, 150], [640, 128], [430, 168], [270, 280], [180, 450], [130, 650], [100, 850], [88, 1050], [130, 1250], [108, 1450], [130, 1640]];
// edifici: x centro, y base della facciata, w larghezza, d profondità
export const EDIFICI = [
  { k: 'forno', x: 440, y: 1660, w: 150, d: 72 }, { k: 'bar', x: 1112, y: 1665, w: 176, d: 72 }, { k: 'comune', x: 600, y: 1465, w: 172, d: 80 }, { k: 'medico', x: 1004, y: 1448, w: 142, d: 72 }, { k: 'chiesa', x: 812, y: 1192, w: 140, d: 104 }, { k: 'torre', x: 706, y: 1192, w: 58, d: 52 }, { k: 'ada', x: 366, y: 1230, w: 124, d: 62 }, { k: 'scuola', x: 1186, y: 1166, w: 164, d: 72 }, { k: 'rimessa', x: 1416, y: 1532, w: 150, d: 72 }, { k: 'faro', x: 1384, y: 322, w: 62, d: 46 }, { k: 'casafaro', x: 1296, y: 322, w: 96, d: 52 }, { k: 'capanno', x: 398, y: 640, w: 84, d: 42 },
  { k: 'casa', x: 786, y: 1442, w: 112, d: 56, c: 1 }, { k: 'casa', x: 1262, y: 1548, w: 100, d: 56, c: 2 }, { k: 'casa', x: 236, y: 1600, w: 112, d: 56, c: 3 }, { k: 'casa', x: 268, y: 1450, w: 104, d: 56, c: 0 }, { k: 'casa', x: 1040, y: 1310, w: 96, d: 52, c: 3 }, { k: 'casa', x: 262, y: 1758, w: 96, d: 52, c: 2 }, { k: 'casa', x: 1230, y: 1360, w: 104, d: 54, c: 1 }];
// oggetti che occupano posto: x, y centro, mezza larghezza e mezza profondità
export const INGOMBRI = [[860, 872, 54, 18], [1178, 536, 26, 12], [1400, 884, 34, 8], [640, 262, 150, 66], [1490, 1612, 50, 26], [210, 926, 16, 8], [264, 920, 16, 8], [318, 928, 16, 8], [300, 556, 26, 8], [700, 726, 46, 12], [470, 738, 20, 8], [590, 756, 20, 8], [352, 712, 20, 8]];
export const STRADE = [[[800, 1990], [802, 1860], [800, 1700]], [[800, 1700], [640, 1706], [470, 1704]], [[800, 1700], [950, 1716], [1090, 1716], [1250, 1690], [1380, 1584]], [[770, 1660], [690, 1570], [620, 1512]], [[840, 1650], [910, 1550], [984, 1492]], [[620, 1512], [690, 1400], [700, 1310], [756, 1240]], [[984, 1492], [910, 1420], [880, 1320], [756, 1240]], [[620, 1512], [480, 1420], [430, 1340], [402, 1272]], [[402, 1272], [580, 1262], [756, 1240]], [[984, 1492], [1120, 1440], [1140, 1320], [1150, 1212]], [[756, 1240], [930, 1236], [1150, 1212]], [[1380, 1584], [1490, 1440], [1450, 1250], [1424, 1100], [1400, 926]], [[1150, 1212], [1290, 1090], [1400, 926]], [[906, 1232], [936, 1130], [900, 1010], [860, 922]], [[1150, 1212], [1040, 1060], [860, 922]], [[860, 922], [700, 830], [520, 684]], [[860, 922], [990, 760], [1090, 566]], [[1400, 926], [1280, 740], [1090, 566]], [[1090, 566], [1230, 440], [1334, 366]], [[1090, 566], [890, 430], [672, 376]], [[520, 684], [400, 540], [470, 420], [672, 376]], [[402, 1272], [290, 1130], [246, 992]], [[246, 992], [340, 830], [520, 684]]];
// salti di roccia: dove passa una strada c'è un varco
export const SALTI = [[[104, 1356], [240, 1340], [420, 1366], [560, 1362], [720, 1376], [880, 1364], [960, 1350]], [[92, 1080], [250, 1062], [420, 1090], [600, 1074], [690, 1062]], [[1000, 1090], [1120, 1072], [1300, 1100], [1536, 1084]], [[800, 800], [960, 822], [1120, 790], [1300, 812], [1530, 790]], [[230, 600], [330, 520], [470, 500], [600, 520], [740, 600], [800, 700]], [[300, 480], [420, 390], [560, 366], [620, 380]]];
export const CAVA = [[210, 640], [240, 520], [330, 410], [480, 350], [640, 356], [770, 440], [830, 580], [820, 730], [700, 800], [520, 790], [330, 770]];
export const dentro = (P, x, y) => { let c = false; for (let i = 0, j = P.length - 1; i < P.length; j = i++) { const [a, b] = P[i], [e, f] = P[j]; if (b > y !== f > y && x < (e - a) * (y - b) / (f - b) + a) c = !c; } return c; };
const segm = (x, y, [a, b], [c, d]) => { const u = c - a, v = d - b, t = max(0, min(1, ((x - a) * u + (y - b) * v) / (u * u + v * v || 1))); return hypot(x - a - u * t, y - b - v * t); };
export const linea = (P, x, y) => { let m = 1e9; for (let i = 1; i < P.length; i++) m = min(m, segm(x, y, P[i - 1], P[i])); return m; };
export const strada = (x, y) => STRADE.reduce((m, P) => min(m, linea(P, x, y)), 1e9);
export const orlo = (x, y) => linea([...COSTA, COSTA[0]], x, y);
export const suEdificio = (x, y, m = 0) => EDIFICI.find(e => abs(x - e.x) < e.w / 2 + m && y > e.y - e.d - m && y < e.y + m);
export const ALBERI = (() => { let a = 991; const r = () => (a = (a * 16807) % 2147483647) / 2147483647, L = [], P = Object.values(LUOGHI); for (let k = 0; k < 5200 && L.length < 190; k++) { const x = 100 + r() * 1440, y = 170 + r() * 1660; if (!dentro(COSTA, x, y) || orlo(x, y) < 26 || strada(x, y) < 46 || suEdificio(x, y - 10, 40) || (suEdificio(x, y - 60, 30) && r() < .8) || dentro(CAVA, x, y) || linea([...CAVA, CAVA[0]], x, y) < 24 || hypot((x - 800) / 2.1, y - 1712) < 112 || hypot((x - 1096) / 1.5, y - 1735) < 84) continue; if (P.some(p => hypot(p.x - x, p.y - y) < 96) || SALTI.some(s => linea(s, x, y) < 34) || INGOMBRI.some(q => abs(x - q[0]) < q[2] + 34 && abs(y - q[1]) < q[3] + 44)) continue; if (x > 930 && x < 1300 && y > 470 && y < 700) continue; if (L.some(q => hypot(q.x - x, q.y - y) < 40 + r() * 34)) continue; L.push({ x: round(x), y: round(y), k: y > 1380 ? r() < .55 ? 'ulivo' : 'cespuglio' : x < 440 && y > 860 && y < 1060 ? 'cipresso' : r() < .52 ? 'pino' : r() < .5 ? 'ulivo' : 'cespuglio', s: .8 + r() * .4 }); } return L.sort((p, q) => p.y - q.y); })();

const Q = 20, NX = W / Q, NY = floor(HH / Q), COSTO = new Float32Array(NX * NY);
{ for (let j = 0; j < NY; j++) for (let i = 0; i < NX; i++) { const x = i * Q + 10, y = j * Q + 10, s = strada(x, y); let c = s < 26 ? 1 : s < 50 ? 1.7 : 2.6; if (!dentro(COSTA, x, y) || orlo(x, y) < 13) c = 0; if (suEdificio(x, y, 9)) c = 0; if (s > 34 && SALTI.some(p => linea(p, x, y + 4) < 19)) c = 0; if (INGOMBRI.some(q => abs(x - q[0]) < q[2] + 8 && abs(y - q[1]) < q[3] + 8)) c = 0; if (c && ALBERI.some(t => t.k !== 'cespuglio' && hypot(t.x - x, t.y - y) < 15)) c = 0; COSTO[j * NX + i] = c; } }
// si tiene solo la terra che si raggiunge dal molo
{ const v = new Uint8Array(NX * NY), P = [floor(1700 / Q) * NX + floor(800 / Q)]; v[P[0]] = 1; while (P.length) { const c = P.pop(); for (const d of [1, -1, NX, -NX]) { const n = c + d; if (n >= 0 && n < NX * NY && !v[n] && COSTO[n]) { v[n] = 1; P.push(n); } } } for (let i = 0; i < NX * NY; i++) if (!v[i]) COSTO[i] = 0; }
const cel = (x, y) => max(0, min(NY - 1, floor(y / Q))) * NX + max(0, min(NX - 1, floor(x / Q)));
export const libero = (x, y) => x >= 0 && y >= 0 && x < W && y < HH && COSTO[cel(x, y)] > 0;
export function vicino(x, y) { if (libero(x, y)) return [x, y]; let b, m = 1e9; for (let i = 0; i < NX * NY; i++) if (COSTO[i]) { const a = i % NX * Q + 10, c = floor(i / NX) * Q + 10, d = hypot(a - x, c - y); if (d < m) { m = d; b = [a, c]; } } return b; }
const retta = (a, b) => { const n = Math.ceil(hypot(b[0] - a[0], b[1] - a[1]) / 6); for (let i = 1; i < n; i++) if (!libero(a[0] + (b[0] - a[0]) * i / n, a[1] + (b[1] - a[1]) * i / n)) return false; return true; };
const G = new Float32Array(NX * NY), DA = new Int32Array(NX * NY), memo = new Map();
export function via(x0, y0, x1, y1) {
  [x0, y0] = vicino(x0, y0); [x1, y1] = vicino(x1, y1); const s = cel(x0, y0), e = cel(x1, y1), kk = s * 100000 + e; let C = memo.get(kk);
  if (!C) { G.fill(1e9); G[s] = 0; DA[s] = -1; const H = [[0, s]], ex = e % NX, ey = floor(e / NX), push = v => { let i = H.push(v) - 1; while (i) { const p = i - 1 >> 1; if (H[p][0] <= v[0]) break; H[i] = H[p]; i = p; } H[i] = v; }, pop = () => { const r = H[0], v = H.pop(); if (H.length) { let i = 0; for (;;) { let c = i * 2 + 1; if (c >= H.length) break; if (c + 1 < H.length && H[c + 1][0] < H[c][0]) c++; if (H[c][0] >= v[0]) break; H[i] = H[c]; i = c; } H[i] = v; } return r; }; const chiusi = new Uint8Array(NX * NY);
    while (H.length) { const [, c] = pop(); if (chiusi[c]) continue; chiusi[c] = 1; if (c === e) break; const cx = c % NX, cy = floor(c / NX); for (let dy = -1; dy < 2; dy++) for (let dx = -1; dx < 2; dx++) { if (!dx && !dy) continue; const nx = cx + dx, ny = cy + dy; if (nx < 0 || ny < 0 || nx >= NX || ny >= NY) continue; const n = ny * NX + nx; if (!COSTO[n] || (dx && dy && (!COSTO[cy * NX + nx] || !COSTO[ny * NX + cx]))) continue; const g = G[c] + (dx && dy ? 1.414 : 1) * (COSTO[n] + COSTO[c]) / 2; if (g < G[n]) { G[n] = g; DA[n] = c; push([g + hypot(nx - ex, ny - ey), n]); } } }
    C = []; for (let c = e; c >= 0; c = DA[c]) C.push([c % NX * Q + 10, floor(c / NX) * Q + 10]); C.reverse(); memo.set(kk, C); if (memo.size > 700) memo.delete(memo.keys().next().value); }
  const P = [[x0, y0], ...C.slice(1, -1), [x1, y1]], R = [P[0]]; let i = 0; while (i < P.length - 1) { let j = min(P.length - 1, i + 5); while (j > i + 1 && !retta(P[i], P[j])) j--; R.push(P[j]); i = j; } return R;
}
export const lungo = P => P.reduce((s, p, i) => i ? s + hypot(p[0] - P[i - 1][0], p[1] - P[i - 1][1]) : 0, 0);
// dove sta ciascuno in un luogo: ognuno ha il suo posto, sempre lo stesso
const GIRO = [[0, 0], [-52, 8], [52, 10], [-26, 42], [32, 44], [-88, 34], [88, 38], [0, 78], [-60, 76], [62, 80], [-112, 70], [112, 74], [0, 112], [-60, 110], [60, 112]], POSTI = {};
for (const l in LUOGHI) { const P = LUOGHI[l], c = (P.posti || GIRO).map(([a, b]) => { const s = l === 'piazza' || l === 'prato' ? 1.32 : 1; return [P.x + a * s, P.y + b * (s > 1 ? 1.12 : 1) - (l === 'piazza' ? 24 : 0)]; }).filter(q => libero(...q)); POSTI[l] = c; }
const chiVa = {}; for (const id in PROGRAMMA) for (const [, l] of PROGRAMMA[id]) if (LUOGHI[l] && !(chiVa[l] ??= []).includes(id)) chiVa[l].push(id);
const IDS = Object.keys(GENTE);
export function posto(id, l) { const L = POSTI[l]; let k = (chiVa[l] || []).indexOf(id); if (k < 0) k = (chiVa[l] || []).length + IDS.indexOf(id) % 3; return L[k % L.length]; }
const DURATA = {}; export const viaggio = (a, b) => DURATA[a + '>' + b] ??= lungo(via(LUOGHI[a].x, LUOGHI[a].y, LUOGHI[b].x, LUOGHI[b].y)) / PASSO;

// ---------- il giorno
export class Mondo {
  constructor(s) {
    if (s) Object.assign(this, s); else { this.g = 1; this.K = {}; this.V = {}; this.U = {}; this.foto = {}; this.D = {}; this.giri = 1; this.finali = []; }
    this.vie = {}; this.ev = []; if (!this.S) this.alba();
  }
  json() { const { g, K, V, U, foto, D, giri, finali, S } = this; return { g, K, V, U, foto, D, giri, finali, S }; }
  get t() { return this.S.t; } get F() { return this.S.F; } get P() { return this.S.P; } get io() { return this.S.io; }
  alba() { const P = {}; for (const id of IDS) { const l = PROGRAMMA[id][0][1], [x, y] = posto(id, l); P[id] = { x, y, l, arr: true }; } this.S = { t: INIZIO, F: {}, P, io: { x: 800, y: 1920 }, Z: [], app: {}, S: {}, lav: 0, lui: 0, atti: [] }; this.vie = {}; this.scatta(); }
  nuovoGiorno() { this.g++; this.giri++; this.alba(); this.sa('ricomincia'); if (this.g >= 3) this.sa('disegno'); }
  scatta() { this.foto[floor(this.t / 60)] = { g: this.g, s: JSON.stringify(this.S) }; }
  riparti(o) { const f = this.foto[o]; if (!f) return false; this.S = JSON.parse(f.s); this.vie = {}; this.giri++; this.ev = []; return true; }
  // quello che si sa resta; il resto no
  sa(k) { if (!T.FATTI[k] || this.K[k]) return false; this.K[k] = this.g; this.ev.push(['fatto', k]); if (['ada1', 'ada2', 'ada3'].every(x => this.K[x])) this.sa('ada_tre'); return true; }
  k(k) { return !!this.K[k]; } f(k) { return !!this.F[k]; } ha(z) { return this.S.Z.includes(z); }
  prendi(z) { if (!this.ha(z)) { this.S.Z.push(z); this.ev.push(['preso', z]); } } lascia(z) { this.S.Z = this.S.Z.filter(q => q !== z); }
  segna(f, v = true) { if (this.F[f] === undefined) { this.F[f] = v; if (T.ATTI[f]) this.S.atti.push([round(this.t), T.ATTI[f]]); } }
  // che cosa vorrebbe fare adesso questa persona
  tappa(id) {
    const a = this.S.app[id]; if (a && this.t >= a.da && this.t < a.a) return a.l; let r; for (const [q, l, se] of PROGRAMMA[id]) { if (q > this.t) break; if (!se || se(this.F, this)) r = l; } return r;
  }
  presente(id) { const p = this.P[id]; return p.l !== 'via' && p.l !== 'mare' && !p.via; }
  visibile(id) { const p = this.P[id]; return !p.via && !(id === 'ada' && p.l === 'cava' && p.y < 1010) && !(id === 'ada' && this.F.ada_su); }
  verso(id, x, y) { const p = this.P[id]; this.vie[id] = via(p.x, p.y, x, y).slice(1); }
  muovi(id, l) {
    const p = this.P[id]; if (p.l === l && (p.arr || this.vie[id])) return; const [x, y] = l === 'via' ? [840, 1985] : l === 'mare' ? [1436, 1628] : posto(id, l); p.l = l; p.arr = false; this.verso(id, x, y);
  }
  avanti_(p, v, d) { while (d > 0 && v.length) { const [x, y] = v[0], q = hypot(x - p.x, y - p.y); if (q <= d) { p.x = x; p.y = y; d -= q; v.shift(); } else { p.dx = (x - p.x) / q; p.dy = (y - p.y) / q; p.x += p.dx * d; p.y += p.dy * d; d = 0; } } return !v.length; }
  // la mia strada
  vado(x, y) { const m = via(this.io.x, this.io.y, x, y); this.mia = m.slice(1); return m.at(-1); }
  passo(dt) {
    const S = this.S; if (S.finito) return; const o0 = floor(S.t / 60); S.t = min(FINE, S.t + dt);
    if (this.mia?.length) this.avanti_(this.io, this.mia, MIO * dt);
    for (const id of IDS) { const p = this.P[id]; if (p.via) continue; const l = this.tappa(id); if (l !== p.l || (!p.arr && !this.vie[id])) this.muovi(id, l); if (!p.arr) { const cor = (id === 'elio' && l !== 'cava') || S.t > 1190 || S.t - (this.F.suonata || 1e9) > 0 ? 1.45 : 1; if (this.avanti_(p, this.vie[id], PASSO * cor * dt)) { p.arr = true; if (l === 'via' || l === 'mare') p.via = l; } } }
    // si vede chi è vicino: gli orari finiscono nel taccuino da soli
    for (const id of IDS) { const p = this.P[id]; if (this.visibile(id) && p.arr && LUOGHI[p.l] && hypot(p.x - this.io.x, p.y - this.io.y) < 330) { const V = this.V[id] ??= {}, m = floor(S.t / 30) * 30; if (V[m] !== p.l) V[m] = p.l; } }
    this.fatti(dt); if (floor(S.t / 60) !== o0 && S.t < FINE) this.scatta(); if (S.t >= FINE) S.finito = true;
  }
  insieme(a, b) { const p = this.P[a], q = this.P[b]; return p.arr && q.arr && p.l === q.l && LUOGHI[p.l] ? p.l : null; }
  fatti(dt) {
    const S = this.S, F = this.F, t = S.t;
    if (!F.pace && !F.lite && (F.ciro_sa || F.marta_sa) && this.insieme('ciro', 'marta') && t < 1050) { S.pa = (S.pa || 0) + dt; if (S.pa > 4) { this.segna('pace'); this.ev.push(['scena', 'pace']); } }
    if (F.manovella && !F.aperta && F.rocco && this.P.nando.arr && this.P.nando.l === 'chiusa' && this.P.rocco.arr && this.P.rocco.l === 'chiusa') { S.lav += dt; if (S.lav > 24) { this.segna('aperta', t); this.ev.push(['scena', 'aperta']); S.app.rocco = null; } }
    if (F.giacca_detta && !F.rocco && this.P.rocco.arr && this.P.rocco.l === 'forno') { S.gi = (S.gi || 0) + dt; if (S.gi > 3) { this.segna('rocco'); S.app.rocco = { l: 'bar', da: t, a: t + 50 }; this.ev.push(['scena', 'biglietto']); } }
    if (F.lidia && !F.lidia_comune && this.P.lidia.l === 'comune' && this.P.lidia.arr) this.segna('lidia_comune');
    if (t > 1228 && !F.elio) F.ada_su = true;
    if (F.ada_su && !F.bianco && this.io.y < 1010 && this.io.y > 560 && this.io.x < 760) { F.bianco = true; if (this.sa('bianco')) this.ev.push(['scena', 'bianco']); }
  }
  appuntamento(id, l, ora) { const v = viaggio(this.P[id].l in LUOGHI ? this.P[id].l : 'piazza', l); this.S.app[id] = { l, da: max(this.t, ora - v), a: max(ora, this.t + v) + 45 }; this.S.atti.push([round(this.t), `${GENTE[id].n}: ${LUOGHI[l].n.toLowerCase()} alle ${ore(ora)}`]); return ora < this.t - 1 ? 'passata' : ora < this.t + v - 6 ? 'tardi' : 'bene'; }
  // chi è al riparo quando la cava viene giù
  salvo(id) { const p = this.P[id]; if (p.via === 'via') return true; if (p.via === 'mare') return false; if (id === 'ada' && this.F.ada_su) return false; return p.x > 850 && p.y < 930; }
  salvi() { return IDS.filter(id => this.salvo(id)); }
  vicini(r = 74) { return IDS.filter(id => this.visibile(id)).map(id => [hypot(this.P[id].x - this.io.x, this.P[id].y - this.io.y), id]).filter(q => q[0] < r).sort((a, b) => a[0] - b[0]).map(q => q[1]); }
  // ---------- parole
  da(k) { return !!this.S.S[k]; }
  esito(r, chiave) { if (chiave) { this.S.S[chiave] = 1; r.gia = !!this.U[chiave]; this.U[chiave] = 1; } if (r.k) for (const k of [].concat(r.k)) this.sa(k); if (r.f) for (const f of [].concat(r.f)) this.segna(f); if (r.z) this.prendi(r.z); if (r.via) this.lascia(r.via); r.fai?.(this); return r; }
  parla(id) { const p = this.P[id], L = T.DETTI[id] || []; for (const [i, d] of L.entries()) { const c = id + i; if (this.da(c) || (d.da && this.t < d.da) || (d.a && this.t >= d.a) || (d.dove && ![].concat(d.dove).includes(p.arr ? p.l : '-')) || (d.se && !d.se(this))) continue; return this.esito({ ...d }, c); } const B = T.SOLITE[id].filter(b => !b.se || b.se(this)), b = B[(this.S.S['n' + id] = (this.S.S['n' + id] || 0) + 1) % B.length]; return { t: b.t || b }; }
  racconta(id, k) { const L = (T.RISPOSTE[id] || {})[k]; for (const [i, d] of [].concat(L || []).entries()) if (!d.se || d.se(this)) return this.esito({ ...d }, `r${id}${k}${i}`); return { t: T.NIENTE[id], vuoto: true }; }
  guarda(o) { for (const [i, d] of T.OGGETTI[o].d.entries()) if (!d.se || d.se(this)) return this.esito({ ...d }, `o${o}${i}`); return { t: ['Niente di nuovo.'] }; }
  oggetti() { return Object.entries(T.OGGETTI).filter(([, o]) => !o.se || o.se(this)); }
  suona() { const prima = this.F.suonata; if (this.t >= 1200) { if (!prima) { this.segna('suonata', round(this.t)); } this.sa('io_campana'); return 'ora'; } return 'presto'; }
  codice(v) { if (String(v) !== '1952') return false; this.prendi('lettera'); this.sa('lettera'); return true; }
  mossa(v) { if (v !== 'alfiere g5') return false; this.prendi('chiave'); this.sa('mossa'); return true; }
  fineGiorno() { this.sa('crollo'); if (this.F.torre) this.sa('io_campana'); else this.sa('campana9'); if (this.io.y < 930) this.sa('frana'); }
  // le tre domande: una risposta sbagliata si ripensa domani
  rispondi(q, r, prove = []) { const d = T.DOMANDE[q]; if (this.D[q] === 'ok' || this.D[q] === this.g + '/' + this.giri) return null; const ok = d.ok === r && (!d.prove || (prove.length === d.prove && prove.every(p => d.buone.includes(p)))); if (ok) { this.D[q] = 'ok'; this.sa(d.k); } else this.D[q] = this.g + '/' + this.giri; return ok; }
  aperta(q) { return this.D[q] === 'ok' ? 'ok' : this.D[q] === this.g + '/' + this.giri ? 'domani' : T.DOMANDE[q].se(this) ? 'si' : null; }
  // come finisce il giorno
  finale() { const S = this.salvi(), io = this.io, torre = !!this.F.torre, tutti = S.length === IDS.length; if (tutti && torre && this.F.addio && this.F.suonata) return 'domenica'; if (tutti && torre && this.F.suonata) return 'campana'; if (tutti && io.x > 850 && io.y < 930) return 'festa'; return null; }
}
