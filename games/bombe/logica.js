// Bombe: le regole, senza disegno. Lo stato m è un oggetto semplice (si salva com'è); le funzioni lo fanno avanzare.
// Campo di 11 colonne per 13 righe; le posizioni sono in caselle, con il centro sui numeri interi. Direzioni: 0 destra, 1 giù, 2 sinistra, 3 su.
export const LW = 11, LH = 13, N = LW * LH, DX = [1, 0, -1, 0], DY = [0, 1, 0, -1], MICCIA = 2.5, FIAMMA = .5, COMANDO = 7, NASTRO = 1.25, SCIVOLO = 5, TELE = .32, CALCIO = 7;
export const VUOTO = 0, PILASTRO = 1, CASSA = 2, BARILE = 3, BUCO = 4, MASSO = 5;
export const GHIACCIO = 5, PA = 6, PB = 7, CREPA = 8, BASSO = 9; // terreni; da 1 a 4 i nastri (direzione + 1)
export const MAREA = { giro: 15, su: 10 }, RICRESCE = 17, BUCA = 9, CADE = .34, TEMPO = 110;
export const OGGETTI = { rag: 'Fiamma più lunga', num: 'Una bomba in più', vel: 'Passo più svelto', cal: 'Calcio alle bombe', com: 'Detonatore' }, TETTO = { rag: 8, num: 6, vel: 4, cal: 1, com: 1 };
const { round, floor, ceil, abs, min, max, hypot } = Math;
export const cx = c => c % LW, cy = c => c / LW | 0, qui = p => round(p.y) * LW + round(p.x);
export const accanto = (c, d) => { const x = c % LW + DX[d], y = (c / LW | 0) + DY[d]; return x < 0 || y < 0 || x >= LW || y >= LH ? -1 : y * LW + x; };
export function caso(m) { let a = m.rs = (m.rs + 0x6D2B79F5) | 0, t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }
const R = (m, a, b) => a + floor(caso(m) * (b - a + 1)), mescola = (m, L) => { for (let i = L.length - 1; i > 0; i--) { const j = R(m, 0, i); [L[i], L[j]] = [L[j], L[i]]; } return L; };
// ---------- le arene: # pilastro, . posto da casse, _ sempre libero, ><^v nastri, * ghiaccio, a b passaggi, x crepe, ~ molo basso, o polvere da sparo
const T = '.#.#.#.#.#.', V = '...........';
export const ARENE = {
  giardino: { nome: 'Il giardino', regola: 'Le siepi bruciate ricrescono: un varco aperto non resta aperto.', mappa: [V, T, V, T, V, T, '....___....', T, V, T, V, T, V] },
  porto: { nome: 'Il porto', regola: 'Quando sale la marea il molo basso si allaga: lì si va piano e le micce si spengono.', mappa: [V, T, V, T, V, '~#~#~#~#~#~', '~~~~~~~~~~~', '~#~#~#~#~#~', V, T, V, T, V] },
  fabbrica: { nome: 'La fabbrica', regola: 'I nastri trascinano chi sta fermo, e anche le bombe.', mappa: [V, T, '..>>>>>>v..', '.#^#.#.#v#.', '..^.....v..', '.#^#.#.#v#.', '..^.....v..', '.#^#.#.#v#.', '..^.....v..', '.#^#.#.#v#.', '..^<<<<<<..', T, V] },
  castello: { nome: 'Il cortile del castello', regola: 'Le scale di pietra vanno sotto terra: si entra da una e si esce da quella dello stesso colore.', mappa: [V, T, V, '.#.a.#.b.#.', V, T, '...__#__...', T, V, '.#.b.#.a.#.', V, T, V] },
  lago: { nome: 'Il lago gelato', regola: 'Sul ghiaccio non ci si ferma e non si svolta: si scivola fino in fondo.', mappa: [V, T, V, T, '...*****...', '.#.*#*#*.#.', '...**#**...', '.#.*#*#*.#.', '...*****...', T, V, T, V] },
  miniera: { nome: 'La miniera', regola: 'Le assi rotte cedono appena le lasci. Dopo un po’ le rimettono.', mappa: [V, '.#.#...#.#.', '..x..#..x..', '.#.#...#.#.', 'x.........x', '.#.#x#x#.#.', '..x.....x..', '.#.#x#x#.#.', 'x.........x', '.#.#...#.#.', '..x..#..x..', '.#.#...#.#.', V] },
  polveriera: { nome: 'La polveriera', regola: 'I barili di polvere scoppiano se la fiamma li tocca, e una fila ne accende un’altra.', mappa: [V, T, '....o.o....', T, 'o...o.o...o', T, '..o.___.o..', T, 'o...o.o...o', T, '....o.o....', T, V] },
};
export const ORDINE = ['giardino', 'porto', 'fabbrica', 'castello', 'lago', 'miniera', 'polveriera'];
const SEGNI = { '>': 1, v: 2, '<': 3, '^': 4, '*': GHIACCIO, a: PA, b: PB, x: CREPA, '~': BASSO };
export const ANGOLI = [[0, 12], [10, 0], [10, 12], [0, 0]];
export const nuovoOmo = (i, x, y, o = {}) => ({ i, x, y, c: y * LW + x, dir: x < 5 ? 0 : 2, vd: -1, vd2: -1, mov: -1, sc: -1, te: null, pc: -1, rag: 2, num: 1, vel: 0, cal: 0, com: 0, vivo: true, mt: 0, cam: 0, inv: 0, ...o });
// una scacchiera nuova. o: { seme, densita, quanti, solo: {mostri, uscita, oggetti, kit} }
export function crea(ar, o = {}) {
  const m = { ar, ev: [], t: 0, rs: (o.seme ?? Math.random() * 1e9) | 0, b: Array(N).fill(0), s: Array(N).fill(0), sotto: {}, ogg: [], om: [], bo: [], mo: [], fi: Array(N).fill(0), fo: Array(N).fill(-1), fr: Array(N).fill(-1), rotte: [], ricr: {}, cre: {}, nb: 1, spi: [], cad: 0, tempo: o.tempo ?? TEMPO, clas: [], fine: null, finT: 0, solo: !!o.solo, usc: -1, aperta: false }, A = ARENE[ar], posti = [];
  A.mappa.forEach((r, y) => [...r].forEach((k, x) => { const c = y * LW + x; if (k === '#') m.b[c] = PILASTRO; else if (k === 'o') m.b[c] = BARILE; else if (SEGNI[k]) m.s[c] = SEGNI[k]; if (k === '.') posti.push(c); }));
  const ang = o.solo ? [ANGOLI[3]] : ANGOLI, vicino = c => ang.some(([x, y]) => abs(cx(c) - x) + abs(cy(c) - y) <= (o.solo ? 2 : 1)); mescola(m, posti);
  const P = posti.filter(c => !vicino(c)), casse = P.slice(0, round(P.length * (o.densita ?? .74))); for (const c of casse) m.b[c] = CASSA;
  if (o.solo) {
    const s = o.solo; m.om.push(nuovoOmo(0, 0, 0, s.kit)); const lon = casse.filter(c => cx(c) + cy(c) > 9); m.usc = lon[0]; const altre = casse.filter(c => c !== m.usc); (s.oggetti || []).forEach((k, i) => { if (altre[i] !== undefined) m.sotto[altre[i]] = k; });
    const lib = []; for (let c = 0; c < N; c++) if (!m.b[c] && !(m.s[c] === PA || m.s[c] === PB) && cx(c) + cy(c) > 6) lib.push(c); mescola(m, lib); let k = 0; for (const [tipo, n] of Object.entries(s.mostri)) for (let i = 0; i < n; i++) { let c = lib[k++ % lib.length], g = 0; while (g++ < 60 && m.mo.some(q => abs(cx(q.c) - cx(c)) + abs(cy(q.c) - cy(c)) < 2)) c = lib[k++ % lib.length]; m.mo.push({ id: m.mo.length, k: tipo, c, to: c, f: 0, d: R(m, 0, 3), hp: tipo === 'corazza' ? 2 : 1, inv: 0, x: cx(c), y: cy(c), vivo: true, mt: 0, og: 0 }); }
    for (const q of m.mo) { let n = 0; for (let d = 0; d < 4; d++) { const a = accanto(q.c, d); if (a >= 0 && m.b[a] === CASSA && a !== m.usc && n < 2) { m.b[a] = VUOTO; delete m.sotto[a]; n++; } else if (a >= 0 && !m.b[a]) n++; } }
    m.tempo = 1e9;
  } else {
    const q = o.quanti ?? 4; for (let i = 0; i < q; i++) { const [x, y] = ANGOLI[(i + (o.gira || 0)) % 4]; m.om.push(nuovoOmo(i, x, y)); }
    const n = round(casse.length * .46), sac = []; for (const [k, v] of [['rag', 9], ['num', 9], ['vel', 6], ['cal', 3], ['com', 2]]) for (let i = 0; i < v; i++) sac.push(k); mescola(m, sac); mescola(m, casse); for (let i = 0; i < n; i++) m.sotto[casse[i]] = sac[i % sac.length];
    // la spirale che stringe il campo: parte da un angolo a caso, in un verso a caso
    const spi = [], g = R(m, 0, 3), sp = R(m, 0, 1); let x0 = 0, y0 = 0, x1 = LW - 1, y1 = LH - 1; while (x0 <= x1 && y0 <= y1) { const a = []; for (let x = x0; x <= x1; x++) a.push([x, y0]); for (let y = y0 + 1; y <= y1; y++) a.push([x1, y]); if (y1 > y0) for (let x = x1 - 1; x >= x0; x--) a.push([x, y1]); if (x1 > x0) for (let y = y1 - 1; y > y0; y--) a.push([x0, y]); spi.push(...a); x0++; y0++; x1--; y1--; }
    m.spi = spi.map(([x, y]) => { if (g & 1) x = LW - 1 - x; if (g & 2) y = LH - 1 - y; if (sp) { x = LW - 1 - x; y = LH - 1 - y; } return y * LW + x; }).filter(c => m.b[c] !== PILASTRO);
  }
  return m;
}
export const vel = p => 3 + p.vel * .42, alta = (m, t = m.t) => m.ar === 'porto' && t % MAREA.giro >= MAREA.su;
export const cella = b => b.f < .5 ? b.c : b.to, scade = (m, k) => m.tempo + k * CADE; // quando cade il masso numero k
export const bombaIn = (m, c) => { for (const b of m.bo) if (cella(b) === c || b.to === c) return b; return null; };
export const chiusa = (m, c) => c < 0 || m.b[c] !== VUOTO;
const passaggio = (m, c) => m.s[c] === PA || m.s[c] === PB;
export function altro(m, c) { for (let i = 0; i < N; i++) if (i !== c && m.s[i] === m.s[c]) return i; return c; }
function solida(m, c, p) { if (chiusa(m, c)) return true; for (const b of m.bo) if (cella(b) === c && !b.sopra.includes(p.i) && qui(p) !== c) return true; return false; }
// ---------- camminare. Ogni omino sta sempre su una fila o su una colonna; chi svolta un po' prima o un po' dopo viene accompagnato nel corridoio
const libera = (m, p, d) => { // la casella dove porta la direzione d, o -1. Prima la più vicina, poi quella verso cui si stava andando
  const o = d % 2 === 0, l = o ? p.y : p.x, a = o ? p.x : p.y, r = round(l), s = d < 2 ? 1 : -1, off = l - r, av = s > 0 ? floor(a + 1e-6) + 1 : ceil(a - 1e-6) - 1, C = q => { const x = o ? av : q, y = o ? q : av; return x < 0 || y < 0 || x >= LW || y >= LH ? -1 : y * LW + x; };
  if (!solida(m, C(r), p) && (abs(off) < 1e-6 || !solida(m, o ? r * LW + round(a) : round(a) * LW + r, p))) return r; if (abs(off) > 1e-6) { const q = r + (off > 0 ? 1 : -1), verso = o ? (off > 0 ? 1 : 3) : (off > 0 ? 0 : 2); if ((p.mov < 0 || p.mov === verso || abs(off) > .4) && !solida(m, C(q), p) && !solida(m, o ? q * LW + round(a) : round(a) * LW + q, p)) return q; } return -1;
};
export const puo = (m, p, d) => libera(m, p, d) >= 0;
function sposta(m, p, d, dist, uno) {
  const o = d % 2 === 0, L = o ? 'y' : 'x', A = o ? 'x' : 'y', s = d < 2 ? 1 : -1, q = libera(m, p, d); if (q < 0) return 0; const tot = dist; const off = q - p[L]; if (abs(off) > 1e-6) { const k = min(dist, abs(off)); p[L] += k * (off > 0 ? 1 : -1); dist -= k; if (abs(p[L] - q) < 1e-6) p[L] = q; if (dist <= 1e-9 || uno && p[L] === q && abs(p[A] - round(p[A])) < 1e-6) return tot - dist; }
  for (let g = 0; g < 3 && dist > 1e-9; g++) { const t = s > 0 ? floor(p[A] + 1e-6) + 1 : ceil(p[A] - 1e-6) - 1, x = o ? t : q, y = o ? q : t; if (x < 0 || y < 0 || x >= LW || y >= LH || solida(m, y * LW + x, p)) break; const k = min(dist, abs(t - p[A])); p[A] += s * k; dist -= k; if (abs(p[A] - t) < 1e-6) { p[A] = t; if (uno) break; } } return tot - dist;
}
function guida(m, p) { // che direzione prendere davvero, date quella voluta e quella di riserva
  const d = p.vd; if (d < 0) return -1; const mv = p.mov; if (mv >= 0 && (mv - d) % 2 !== 0) { const o = d % 2 === 0, l = o ? p.y : p.x, off = (l - round(l)) * (mv < 2 ? 1 : -1); // appena passato il corridoio: fino a poco meno di mezza casella si torna indietro, oltre si va al prossimo
    if (off > .44) { const av = accanto(qui(p), mv), t = av >= 0 && !solida(m, av, p) ? accanto(av, d) : -1; if (t >= 0 && !solida(m, t, p)) return mv; } }
  if (puo(m, p, d)) return d; if (mv >= 0 && (mv - d) % 2 !== 0 && puo(m, p, mv)) { const c = qui(p), o = d % 2 === 0, l = o ? p.y : p.x, r = round(l), pre = (l - r) * (mv < 2 ? 1 : -1) < -1e-6 ? c : accanto(c, mv), t = pre >= 0 ? accanto(pre, d) : -1; if (t >= 0 && !solida(m, t, p)) return mv; } if (p.vd2 >= 0 && puo(m, p, p.vd2)) return p.vd2; return p.cal ? d : -1;
}
function cammina(m, p, dt) {
  if (p.te) { p.te.t -= dt; if (p.te.t <= TELE / 2 && !p.te.f) { p.te.f = 1; p.x = cx(p.te.a); p.y = cy(p.te.a); p.c = p.pc = p.te.a; m.ev.push({ k: 'esce', i: p.i, c: p.c }); } if (p.te.t <= 0) p.te = null; p.cam = 0; return; }
  let v = vel(p), c = qui(p), d, mosso = 0; const x0 = p.x, y0 = p.y; const s = m.s[c], sp = s >= PA && s <= PB;
  if (p.sc >= 0) { d = p.sc; mosso = sposta(m, p, d, max(v, SCIVOLO) * dt, true); const q = qui(p); if (!mosso || m.s[q] !== GHIACCIO && p.x === cx(q) && p.y === cy(q)) p.sc = -1; p.dir = d; }
  else {
    d = guida(m, p); if (s === BASSO && alta(m)) v *= .55; if (d >= 0) { if (s >= 1 && s <= 4) v += s - 1 === d ? NASTRO : (s + 1) % 4 === d ? -NASTRO : 0; const dopo = accanto(c, d), svolta = sp || dopo >= 0 && passaggio(m, dopo); mosso = sposta(m, p, d, v * dt, svolta); p.dir = p.vd >= 0 && !mosso ? p.vd : d; if (!mosso && p.cal) calcia(m, p, d); } else { p.dir = p.vd >= 0 ? p.vd : p.dir; if (s >= 1 && s <= 4) { d = s - 1; sposta(m, p, d, NASTRO * dt); } }
    if (mosso) { const dx = p.x - x0, dy = p.y - y0; p.mov = abs(dx) > abs(dy) ? (dx > 0 ? 0 : 2) : dy > 0 ? 1 : 3; if (p.vd >= 0) p.dir = p.mov; } else if (p.vd < 0) p.mov = -1; // il verso del passo vero, non quello chiesto: chi svolta in anticipo arriva fino al corridoio
    if (mosso && m.s[qui(p)] === GHIACCIO) p.sc = p.mov;
  }
  p.cam = mosso / dt; const n = qui(p); if (n !== p.c) { if (m.s[p.c] === CREPA && !m.cre[p.c]) m.cre[p.c] = m.t + .3; p.c = n; if (p.pc !== n) p.pc = -1; } if (passaggio(m, n) && p.pc !== n && abs(p.x - cx(n)) + abs(p.y - cy(n)) < .02) { p.te = { t: TELE, a: altro(m, n), f: 0 }; m.ev.push({ k: 'entra', i: p.i, c: n }); }
}
// ---------- bombe
export const puoMettere = (m, p, c = qui(p)) => p.vivo && !p.te && m.b[c] === VUOTO && !passaggio(m, c) && !bombaIn(m, c) && c !== (m.aperta ? m.usc : -1) && !(m.s[c] === BASSO && alta(m)) && m.bo.filter(b => b.i === p.i).length < p.num;
export function metti(m, i) { const p = m.om[i], c = qui(p); if (m.fine || !puoMettere(m, p, c)) return false; const b = { id: m.nb++, i, c, to: c, f: 0, d: -1, t: p.com ? COMANDO : MICCIA, com: p.com, rag: p.rag, sopra: m.om.filter(q => q.vivo && hypot(q.x - cx(c), q.y - cy(c)) < .95).map(q => q.i), n: m.t }; m.bo.push(b); m.ev.push({ k: 'posa', i, c }); return true; }
export function comanda(m, i) { let n = 0; for (const b of m.bo) if (b.i === i && b.com) { b.t = 0; n++; } return n; }
const occupata = (m, c, b) => chiusa(m, c) || passaggio(m, c) || m.bo.some(q => q !== b && (q.c === c || q.to === c)) || m.om.some(p => p.vivo && qui(p) === c && !(b.sopra.includes(p.i) && b.d < 0)) || m.mo.some(q => q.vivo && q.k !== 'pipistrello' && (q.c === c || q.to === c));
function calcia(m, p, d) { const c = accanto(qui(p), d); if (c < 0 || abs(p.x - round(p.x)) + abs(p.y - round(p.y)) > .02) return; const b = m.bo.find(q => q.c === c && q.f === 0 && q.d < 0), n = b ? accanto(c, d) : -1; if (b && n >= 0 && !occupata(m, n, b)) { b.d = d; b.da = p.i; m.ev.push({ k: 'calcio', i: p.i, c }); } }
function rotola(m, b, dt) {
  let k = dt; for (let g = 0; g < 4 && k > 1e-9; g++) {
    if (b.f === 0) { const s = m.s[b.c]; let d = b.d; if (d < 0 && s >= 1 && s <= 4) d = s - 1; if (d < 0) return; const n = accanto(b.c, d); if (n < 0 || occupata(m, n, b)) { b.d = -1; return; } b.to = n; b.v = b.d >= 0 ? CALCIO : NASTRO; }
    const q = min(k, (1 - b.f) / b.v); b.f += q * b.v; k -= q; if (b.f >= 1 - 1e-6) { b.c = b.to; b.f = 0; }
  }
}
export const dove = b => [cx(b.c) + (cx(b.to) - cx(b.c)) * b.f, cy(b.c) + (cy(b.to) - cy(b.c)) * b.f];
// le caselle che prende una croce di raggio r da c; f(casella, distanza, direzione) → true se la fiamma si ferma lì
function croce(c, r, f) { f(c, 0, -1); for (let d = 0; d < 4; d++) { let q = c; for (let k = 1; k <= r; k++) { q = accanto(q, d); if (q < 0 || f(q, k, d)) break; } } }
function scoppia(m, b0) {
  const P = [[cella(b0), b0.rag, b0.i, b0.i, b0.id]]; m.bo.splice(m.bo.indexOf(b0), 1); let n = 0;
  while (P.length) { const [c, r, chi, rad, id] = P.shift(); n++; m.ev.push({ k: 'scoppio', c, r, i: chi, n });
    croce(c, r, (q, k, d) => { const t = m.b[q]; if (t === PILASTRO || t === MASSO) return true; m.fi[q] = m.t + FIAMMA; m.fo[q] = chi; m.fr[q] = rad; m.fd ||= {}; m.fd[q] = [k, d, k === r, m.t, n]; const og = m.ogg.findIndex(o => o.c === q); if (og >= 0 && m.t - m.ogg[og].t > .3) { m.ogg.splice(og, 1); m.ev.push({ k: 'brucia', c: q }); }
      if (t === CASSA) { if (!m.rotte.some(x => x[0] === q)) m.rotte.push([q, m.t + FIAMMA, chi]); return true; } if (t === BARILE) { m.b[q] = VUOTO; P.push([q, 2, chi, rad, 0]); return true; } const j = m.bo.findIndex(x => cella(x) === q); if (j >= 0) { const x = m.bo[j]; m.bo.splice(j, 1); P.push([q, x.rag, x.i, rad, x.id]); } return false; }); }
}
export const brucia = (m, x, y) => { const X = round(x), Y = round(y), c = Y * LW + X; if (!(m.fi[c] > m.t)) return false; const ox = x - X, oy = y - Y; if (abs(ox) + abs(oy) < .42) return true; const v = accanto(c, abs(ox) > abs(oy) ? (ox > 0 ? 0 : 2) : oy > 0 ? 1 : 3); return v >= 0 && m.fi[v] > m.t; };
function fuori(m, p, da, inn, come) { p.vivo = false; p.mt = m.t; m.clas.push(p.i); m.ev.push({ k: 'fuori', i: p.i, da, inn, come });
  if (!m.solo) { const L = []; for (const [k, n] of [['rag', p.rag - 2], ['num', p.num - 1], ['vel', p.vel], ['cal', p.cal], ['com', p.com]]) for (let i = 0; i < n; i++) L.push(k); mescola(m, L); const lib = []; for (let c = 0; c < N; c++) if (!m.b[c] && !passaggio(m, c) && !(m.fi[c] > m.t) && !bombaIn(m, c) && !m.ogg.some(o => o.c === c) && !m.om.some(q => q.vivo && qui(q) === c)) lib.push(c); mescola(m, lib); L.slice(0, 3).forEach((k, i) => { if (lib[i] !== undefined) m.ogg.push({ c: lib[i], k, t: m.t }); }); } }
// ---------- i nemici del percorso
export const PASSO = { topo: 1.4, granchio: 1.8, lupo: 1.5, pipistrello: 1.1, corazza: 1.2 }, CORSA = 2.6;
function strada(m, q, mete) { const D = new Int16Array(N).fill(-1), F = [q]; D[q] = 0; while (F.length) { const c = F.shift(); if (c === mete) break; for (let d = 0; d < 4; d++) { const n = accanto(c, d); if (n >= 0 && D[n] < 0 && !chiusa(m, n) && !bombaIn(m, n)) { D[n] = D[c] + 1; F.push(n); } } } return D; }
const varco = (m, q, n) => n >= 0 && !(m.b[n] === PILASTRO || m.b[n] === MASSO || q.k !== 'pipistrello' && (m.b[n] || bombaIn(m, n))) && !m.mo.some(x => x !== q && x.vivo && (x.to === n || x.c === n) && x.k !== 'pipistrello' && q.k !== 'pipistrello');
function scelta(m, q) {
  const p = m.om[0], pc = qui(p), L = [0, 1, 2, 3].filter(d => varco(m, q, accanto(q.c, d))), die = (q.d + 2) % 4; q.corre = 0; if (!L.length) return -1;
  if (q.k === 'granchio') return L.includes(q.d) ? q.d : L.includes(die) ? die : L[R(m, 0, L.length - 1)];
  if (q.k === 'lupo' && p.vivo) for (const d of L) { let c = q.c; for (let k = 0; k < 9; k++) { c = accanto(c, d); if (!varco(m, q, c)) break; if (c === pc) { if (!q.vede) m.ev.push({ k: 'vede', id: q.id }); q.vede = 1; q.corre = 1; return d; } } } q.vede = 0;
  if (q.k === 'corazza' && p.vivo) { const D = strada(m, pc, q.c), h = D[q.c]; if (h > 0 && h < 7) { const L2 = L.filter(d => D[accanto(q.c, d)] === h - 1); if (L2.length) return L2[0]; } }
  if (q.k === 'pipistrello' && p.vivo && caso(m) < .3) { const v = L.filter(d => { const n = accanto(q.c, d); return abs(cx(n) - p.x) + abs(cy(n) - p.y) < abs(q.x - p.x) + abs(q.y - p.y); }); if (v.length) return v[R(m, 0, v.length - 1)]; }
  const A = L.filter(d => d !== die); if (L.includes(q.d) && caso(m) < .6) return q.d; return A.length ? A[R(m, 0, A.length - 1)] : die;
}
function nemico(m, q, dt) {
  if (!q.vivo) return; if (q.inv > 0) q.inv -= dt; let k = dt * (m.fv || 1); for (let g = 0; g < 3 && k > 1e-9; g++) { if (q.f === 0) { const d = scelta(m, q); if (d < 0) { q.cam = 0; break; } q.d = d; q.to = accanto(q.c, d); } else if (!varco(m, q, q.to) && q.f < .5) { [q.c, q.to] = [q.to, q.c]; q.f = 1 - q.f; q.d = (q.d + 2) % 4; } const v = q.corre ? CORSA : PASSO[q.k], z = min(k, (1 - q.f) / v); q.f += z * v; k -= z; q.cam = v; if (q.f >= 1 - 1e-6) { q.c = q.to; q.f = 0; } }
  q.x = cx(q.c) + (cx(q.to) - cx(q.c)) * q.f; q.y = cy(q.c) + (cy(q.to) - cy(q.c)) * q.f;
  if (q.inv <= 0 && brucia(m, q.x, q.y)) { q.hp--; q.inv = 1; m.ev.push({ k: 'colpito', id: q.id, hp: q.hp }); if (q.hp <= 0) { q.vivo = false; q.mt = m.t; } }
  const p = m.om[0]; if (q.vivo && p.vivo && p.inv <= 0 && !p.te && hypot(p.x - q.x, p.y - q.y) < .58) fuori(m, p, -2, -2, 'preso');
}
// ---------- un passo di tempo
export function passo(m, dt) { avanza(m, dt); const e = m.ev; m.ev = []; return e; }
function avanza(m, dt) {
  if (m.fine) { m.t += dt; for (const b of m.bo) rotola(m, b, dt); spegni(m); return; } const era = alta(m); m.t += dt; const t = m.t, su = alta(m); if (m.ar === 'porto' && su !== era) m.ev.push({ k: su ? 'marea' : 'scende' });
  for (const p of m.om) if (p.vivo) { if (p.inv > 0) p.inv -= dt; cammina(m, p, dt); }
  for (const b of m.bo) { rotola(m, b, dt); const [bx, by] = dove(b), c = cella(b); b.sopra = m.om.filter(p => p.vivo && (qui(p) === c || b.sopra.includes(p.i) && hypot(p.x - bx, p.y - by) < .95)).map(p => p.i); b.t -= dt; }
  if (su) for (const b of [...m.bo]) if (m.s[cella(b)] === BASSO) { m.bo.splice(m.bo.indexOf(b), 1); m.ev.push({ k: 'spenta', c: cella(b) }); }
  for (;;) { const b = m.bo.find(b => b.t <= 0); if (!b) break; scoppia(m, b); }
  // assi che cedono
  for (const k in m.cre) { const c = +k; if (m.b[c] === VUOTO && t >= m.cre[k]) { if (m.om.some(p => p.vivo && (qui(p) === c || hypot(p.x - cx(c), p.y - cy(c)) < .7)) || m.mo.some(q => q.vivo && (q.c === c || q.to === c))) continue; m.b[c] = BUCO; m.cre[k] = t + BUCA; m.ev.push({ k: 'cede', c }); const b = bombaIn(m, c); if (b) m.bo.splice(m.bo.indexOf(b), 1); const o = m.ogg.findIndex(o => o.c === c); if (o >= 0) m.ogg.splice(o, 1); } else if (m.b[c] === BUCO && t >= m.cre[k]) { m.b[c] = VUOTO; delete m.cre[k]; } else if (m.b[c] === MASSO) delete m.cre[k]; }
  // siepi che ricrescono
  for (const k in m.ricr) if (t >= m.ricr[k]) { const c = +k; if (m.b[c] !== VUOTO) delete m.ricr[k]; else if (m.om.some(p => p.vivo && hypot(p.x - cx(c), p.y - cy(c)) < 1) || m.mo.some(q => q.vivo && (q.c === c || q.to === c)) || bombaIn(m, c) || m.fi[c] > t || c === m.usc || m.ogg.some(o => o.c === c)) m.ricr[k] = t + 1.5; else { m.b[c] = CASSA; delete m.ricr[k]; m.ev.push({ k: 'ricresce', c }); } }
  // il campo che si stringe
  while (m.cad < m.spi.length && t >= scade(m, m.cad)) { const c = m.spi[m.cad++]; m.b[c] = MASSO; m.ev.push({ k: 'masso', c }); delete m.sotto[c]; const o = m.ogg.findIndex(o => o.c === c); if (o >= 0) m.ogg.splice(o, 1); for (const b of [...m.bo]) if (cella(b) === c || b.to === c) m.bo.splice(m.bo.indexOf(b), 1); for (const p of m.om) if (p.vivo) { if (qui(p) === c) fuori(m, p, -1, -1, 'masso'); else if (hypot(p.x - cx(c), p.y - cy(c)) < 1) { p.x = round(p.x); p.y = round(p.y); } } }
  for (const p of m.om) if (p.vivo && p.inv <= 0 && brucia(m, p.x, p.y)) { const c = qui(p); fuori(m, p, m.fo[c], m.fr[c], 'fiamma'); }
  spegni(m); for (const q of m.mo) nemico(m, q, dt);
  for (const p of m.om) if (p.vivo && !p.te) { const c = qui(p), i = m.ogg.findIndex(o => o.c === c); if (i >= 0 && hypot(p.x - cx(c), p.y - cy(c)) < .45) { const k = m.ogg[i].k; m.ogg.splice(i, 1); p[k] = min(TETTO[k], p[k] + 1); m.ev.push({ k: 'prende', i: p.i, og: k, c }); } }
  if (m.solo) { if (!m.aperta && m.b[m.usc] === VUOTO && !m.mo.some(q => q.vivo)) { m.aperta = true; m.ev.push({ k: 'aperta' }); } const p = m.om[0]; if (!p.vivo) { if (t - p.mt > 1.1) m.fine = { vince: -1 }; } else if (m.aperta && qui(p) === m.usc && hypot(p.x - cx(m.usc), p.y - cy(m.usc)) < .3) m.fine = { vince: 0 }; }
  else { const V = m.om.filter(p => p.vivo); if (V.length < 2) { m.finT ||= t; if (t - m.finT > .75) m.fine = { vince: V.length ? V[0].i : -1 }; } }
}
function spegni(m) { const t = m.t; if (m.rotte.length) m.rotte = m.rotte.filter(([c, q]) => { if (t < q) return true; if (m.b[c] === CASSA) { m.b[c] = VUOTO; if (m.sotto[c]) { m.ogg.push({ c, k: m.sotto[c], t }); delete m.sotto[c]; } else if (m.ar === 'giardino' && c !== m.usc) m.ricr[c] = t + RICRESCE; } return false; }); }
// ---------- che cosa succederà: per ogni casella quando brucia, da quando ci si passa e quando si chiude (tempi da adesso)
// o: { bombe: elenco creduto, chi: per chi si guarda (i detonatori degli altri sono sempre una minaccia), ciechi: Set di bombe di cui non si vede la catena, senzaCom }
export function previsione(m, o = {}) {
  const per = new Array(N).fill(null), apre = new Float64Array(N), chiude = new Float64Array(N).fill(Infinity), t0 = m.t, letale = (c, a, b) => { (per[c] ||= []).push([a, b]); }, buca = {}; const muro = (c, t) => { const k = m.b[c]; return k === PILASTRO || k === MASSO; };
  for (let c = 0; c < N; c++) { const k = m.b[c]; if (k === PILASTRO || k === MASSO || k === CASSA || k === BARILE) apre[c] = Infinity; else if (k === BUCO) apre[c] = (m.cre[c] || 0) - t0; if (m.fi[c] > t0) letale(c, 0, m.fi[c] - t0); }
  for (const [c, t] of m.rotte) { buca[c] = t - t0; apre[c] = t - t0; } for (const k in m.cre) if (m.b[k] === VUOTO) chiude[k] = max(0, m.cre[k] - t0); for (const k in m.ricr) { const t = m.ricr[k] - t0; if (t < 5) chiude[k] = max(.05, t); }
  for (let k = m.cad; k < m.spi.length; k++) { const t = scade(m, k) - t0; if (t > 5) break; letale(m.spi[k], max(0, t - .12), Infinity); chiude[m.spi[k]] = max(0, t); }
  const dove_ = (b, t, segna) => { const T1 = t; if (b.d < 0 && b.f === 0 && !(m.s[b.c] >= 1 && m.s[b.c] <= 4)) return b.c; let c = b.c, to = b.to, f = b.f, d = b.d, v = b.v || CALCIO, ult = f < .5 ? c : to, da = 0; for (let g = 0; g < 60 && t > 0; g++) { if (f === 0) { const s = m.s[c]; let q = d; if (q < 0 && s >= 1 && s <= 4) q = s - 1; if (q < 0) { segna?.(c, da, T1); return c; } to = accanto(c, q); if (to < 0 || chiusa(m, to) && !(buca[to] < t) || passaggio(m, to) || d >= 0 && B.some(x => x !== b && !x.via && x.c === to)) { if (d < 0) { segna?.(c, da, T1); return c; } d = -1; continue; } v = d >= 0 ? CALCIO : NASTRO; } const z = min(t, (1 - f) / v); if (segna && f < .5 && f + z * v >= .5) { const k = T1 - t + (.5 - f) / v; segna(ult, da, k); ult = to; da = k; } f += z * v; t -= z; if (f >= 1 - 1e-6) { c = to; f = 0; } } const u = f < .5 ? c : to; segna?.(u, da, T1); return u; };
  const B = (o.bombe || m.bo).map(b => ({ ...b, t: max(0, b.t) })); if (m.ar === 'porto') for (const b of B) { const dt = MAREA.su - t0 % MAREA.giro; if (m.s[b.c] === BASSO && dt >= 0 && dt < b.t) { b.via = 1; } }
  const bar = {}; if (!o.senzaCom && o.chi !== undefined) for (const b of B) if (b.com && b.i !== o.chi && !b.via) croce(cella(b), b.rag, c => { if (muro(c)) return true; letale(c, .12, b.t + .2); return m.b[c] === CASSA || m.b[c] === BARILE; });
  for (;;) { let b = null; for (const x of B) if (!x.via && (!b || x.t < b.t)) b = x; if (!b) break; b.via = 1; const t = b.t, P = [[dove_(b, t), b.rag, b]]; b.scoppia = t; while (P.length) { const [c, r, bb] = P.shift(); if (bb) { const o0 = bb.c; if (bb.d < 0 && bb.f === 0 && !(m.s[o0] >= 1 && m.s[o0] <= 4)) { if (!m.b[o0]) apre[o0] = max(apre[o0], t); } else dove_(bb, t, (z, a, e) => letale(z, max(0, a - .25), e)); } croce(c, r, q => { if (muro(q)) return true; if (m.b[q] === CASSA && !(buca[q] < t)) { letale(q, t, t + FIAMMA); if (buca[q] === undefined) { buca[q] = t + FIAMMA; apre[q] = t + FIAMMA; } return true; } if (m.b[q] === BARILE && !(bar[q] <= t)) { bar[q] = t; buca[q] = t; apre[q] = t + FIAMMA; P.push([q, 2, null]); return true; } letale(q, t, t + FIAMMA); for (const x of B) if (!x.via && !(x.nasce > t) && !(o.ciechi?.has(x.id)) && dove_(x, t) === q) { x.via = 1; x.scoppia = t; P.push([q, x.rag, x]); } return false; }); } }
  for (const c in per) if (per[c]?.length > 1) per[c].sort((a, b) => a[0] - b[0]); return { per, apre, chiude, B, buca };
}
// quante casse apre (o già condannate) una bomba messa in c
export function resa(m, c, r, D) { let casse = 0; const L = []; croce(c, r, q => { const k = m.b[q]; if (k === PILASTRO || k === MASSO) return true; L.push(q); if (k === CASSA) { if (!(D && D.buca[q] !== undefined)) casse++; return true; } if (k === BARILE) { if (!(D && D.buca[q] !== undefined)) casse += .5; return true; } return false; }); return { casse, L }; }
