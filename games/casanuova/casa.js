// La casa in numeri, senza disegno: misure, cambiamenti di ogni notte, metro, fotografie. Tutto in centimetri, x dal muro di fuori di sinistra (faccia interna).
export const INT = 1100, FUORI = 1180, TRAM = 10, SPESSO = 40, PIANO = 306, ALTO = 280;
export const PIANI = { terra: ['cucina', 'ingresso', 'soggiorno'], primo: ['genitori', 'scala', 'bice'], sopra: ['lavanderia', 'scalasu', 'studio'] };
export const STANZE = {
  cucina: { p: 'terra', w: 430, n: 'Cucina' }, ingresso: { p: 'terra', w: 250, n: 'Ingresso' }, soggiorno: { p: 'terra', w: 400, n: 'Soggiorno' },
  genitori: { p: 'primo', w: 410, w36: 360, n: 'Camera vostra' }, scala: { p: 'primo', w: 250, w36: 230, n: 'Pianerottolo' }, bice: { p: 'primo', w: 420, w36: 300, n: 'Camera di Bice' },
  lavanderia: { p: 'sopra', w: 340, n: 'Lavanderia' }, scalasu: { p: 'sopra', w: 250, n: 'Scale di sopra' }, studio: { p: 'sopra', w: 490, n: 'Studio' }
};
// ciò che è attaccato alla casa. a..b = dove può stare qualunque cosa succeda ai muri; y = altezza da terra; n = quanti pezzi, u = largo un pezzo; pia = c'è sulla pianta del notaio
export const COSE = {
  finC: { s: 'cucina', t: 'finestra', x: 150, w: 100, y: 95, h: 120, a: 28, b: 372, n1: 'la finestra', pia: 1 }, mensC: { s: 'cucina', t: 'mensola', x: 45, w: 80, y: 160, h: 34, a: 28, b: 372, n1: 'la mensola' }, termC: { s: 'cucina', t: 'termo', x: 164, n: 9, u: 8, y: 10, h: 62, a: 28, b: 372, n1: 'il termosifone', nn: 'elementi' },
  ganci: { s: 'ingresso', t: 'ganci', x: 500, n: 4, u: 22, y: 165, h: 16, a: 498, b: 632, n1: 'l’attaccapanni', nn: 'ganci' }, gradT: { s: 'ingresso', t: 'gradini', x: 0, w: 0, n: 18, y: 0, h: 0, n1: 'la scala', nn: 'gradini', pia: 1 },
  finS: { s: 'soggiorno', t: 'finestra', x: 780, w: 110, y: 90, h: 130, a: 758, b: 930, n1: 'la finestra', pia: 1 }, termS: { s: 'soggiorno', t: 'termo', x: 846, n: 10, u: 8, y: 10, h: 62, a: 758, b: 930, n1: 'il termosifone', nn: 'elementi' }, camino: { s: 'soggiorno', t: 'camino', x: 950, w: 100, y: 0, h: 112, a: 935, b: 1072, n1: 'il camino' },
  finG: { s: 'genitori', t: 'finestra', x: 95, w: 95, y: 95, h: 120, a: 28, b: 236, n1: 'la finestra', pia: 1 }, armG: { s: 'genitori', t: 'armuro', x: 242, w: 84, n: 2, y: 0, h: 205, a: 238, b: 332, n1: 'l’armadio a muro', nn: 'ante' }, nicG: { s: 'genitori', t: 'nicchia', x: 38, w: 44, y: 118, h: 48, a: 28, b: 90, n1: 'la nicchia', via: 1 },
  finP: { s: 'scala', t: 'finestra', x: 480, w: 55, y: 175, h: 72, a: 448, b: 572, n1: 'la finestra', pia: 1 }, gradP: { s: 'scala', t: 'gradini', x: 0, w: 0, n: 18, y: 0, h: 0, n1: 'la scala', nn: 'gradini', pia: 1 },
  finB: { s: 'bice', t: 'finestra', x: 714, w: 80, y: 100, h: 115, a: 708, b: 812, n1: 'la finestra', pia: 1 }, mensB: { s: 'bice', t: 'mensola', x: 822, w: 56, y: 158, h: 34, a: 816, b: 882, n1: 'la mensola' }, termB: { s: 'bice', t: 'termo', x: 816, n: 7, u: 8, y: 10, h: 62, a: 806, b: 884, n1: 'il termosifone', nn: 'elementi' },
  lucL: { s: 'lavanderia', t: 'lucernario', x: 60, w: 70, y: 175, h: 70, a: 28, b: 282, n1: 'il lucernario', pia: 1 }, tubi: { s: 'lavanderia', t: 'tubi', x: 225, n: 4, u: 11, y: 0, h: 275, a: 215, b: 282, n1: 'i tubi', nn: 'tubi' }, nicL: { s: 'lavanderia', t: 'nicchia', x: 150, w: 44, y: 120, h: 48, a: 28, b: 212, n1: 'la nicchia', via: 1 },
  finA: { s: 'scalasu', t: 'lucernario', x: 440, w: 56, y: 170, h: 70, a: 408, b: 542, n1: 'il lucernario', pia: 1 },
  lucS: { s: 'studio', t: 'lucernario', x: 720, w: 80, y: 170, h: 75, a: 668, b: 860, n1: 'il lucernario', pia: 1 }, armS: { s: 'studio', t: 'armuro', x: 900, w: 120, n: 3, y: 0, h: 90, a: 870, b: 1072, n1: 'l’armadietto a muro', nn: 'ante' }, mensS: { s: 'studio', t: 'mensola', x: 925, w: 80, y: 150, h: 34, a: 870, b: 1072, n1: 'la mensola' }, nicS: { s: 'studio', t: 'nicchia', x: 680, w: 44, y: 60, h: 48, a: 668, b: 760, n1: 'la nicchia', via: 1 }
};
export const MURATA = { x: 970, w: 80, y: 100, h: 115 };
// quote di ogni notte e grandezza dei sorteggi
export const LIV = { facile: { q: [20, 22, 22, 22, 22, 22, 20, 20, 20], d: [26, 42], n: [1, 1], toll: 5, tempo: 180 }, medio: { q: [12, 14, 18, 20, 22, 24, 26, 27, 27], d: [16, 26], n: [1, 2], toll: 3, tempo: 150 }, difficile: { q: [9, 9, 12, 17, 22, 26, 30, 32, 33], d: [9, 15], n: [2, 2], toll: 2, tempo: 130 } };
// sorte ripetibile, salvata nello stato
export function sorte(o) { const r = () => { o.z = (o.z + 0x6d2b79f5) | 0; let t = Math.imul(o.z ^ o.z >>> 15, 1 | o.z); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; r.int = (a, b) => a + Math.floor(r() * (b - a + 1)); r.pick = L => L[Math.floor(r() * L.length)]; return r; }

export const largo = c => c.n && c.u ? c.n * c.u : c.w;
export function nuovaCasa(seme) { const C = { z: seme | 0, w: {}, f: {}, mob: {}, dif: [], storia: [] }; for (const k in STANZE) C.w[k] = STANZE[k].w; for (const k in COSE) { const { x, w, n, via } = COSE[k]; C.f[k] = { x, ...(COSE[k].u ? {} : { w }), ...(n ? { n } : {}), ...(via ? { via: 1 } : {}) }; } return C; }
export const cosa = (C, k) => { const c = { ...COSE[k], ...C.f[k] }; if (!C.f[k].via) delete c.via; c.w = largo(c); return c; };
// dove stanno i muri di una stanza
export function muri(C, k, W = C.w) { const P = PIANI[STANZE[k].p]; let x = 0; for (const s of P) { if (s === k) return [x, x + W[s]]; x += W[s] + TRAM; } }
// quanto manca al primo piano perché la somma torni: 0 all'inizio, 190 alla fine (180 di stanza + 10 di tramezzo)
export const manca = (C, W = C.w) => INT - 2 * TRAM - PIANI.primo.reduce((a, s) => a + W[s], 0);
export const inStanza = (C, s) => Object.keys(COSE).filter(k => COSE[k].s === s && !C.f[k].via);
// tutto sta dentro i suoi muri e niente si sovrappone
export function regge(C) {
  for (const k in COSE) { const c = cosa(C, k); if (c.via || c.t === 'gradini') continue; const [l, r] = muri(C, c.s); if (c.x < l + 24 || c.x + c.w > r - 24) return k + ' fuori dai muri'; for (const j of inStanza(C, c.s)) if (j > k) { const d = cosa(C, j); if (d.t !== 'gradini' && c.x < d.x + d.w + 3 && d.x < c.x + c.w + 3 && c.y < d.y + d.h && d.y < c.y + c.h) return k + ' sopra ' + j; } }
  for (const p of ['terra', 'sopra']) if (PIANI[p].reduce((a, s) => a + C.w[s], 0) !== INT - 2 * TRAM) return p + ' non torna'; const m = manca(C); return m < 0 || m > 190 ? 'primo: manca ' + m : '';
}
const segna = (C, g, id, tipo, da, a) => { const v = C.dif.find(x => x.id === id && x.tipo === tipo); if (v) { v.a = a; v.g = g; if (v.a === v.da) C.dif.splice(C.dif.indexOf(v), 1); } else C.dif.push({ g, id, tipo, da, a }); C.storia.push({ g, id, tipo, da, a }); };
// quanto dista una cosa dai due muri della sua stanza
export const distanze = (C, k) => { const c = cosa(C, k), [l, r] = muri(C, c.s); return [c.x - l, r - c.x - c.w]; };
export const stanzaDi = id => id.startsWith('muro:') ? id.slice(5) : COSE[id].s;
// una notte. vissute = stanze dove la sera si è parlato; tutto = gli si lascia prendere le sue misure. Restituisce che cosa è cambiato.
export function notte(C, lv, g, vissute = [], tutto = false) {
  const r = sorte(C), L = LIV[lv], n0 = C.storia.length, P = PIANI.primo, prima = {}; for (const s in STANZE) prima[s] = muri(C, s);
  const togli = (s, d) => { const da = C.w[s]; C.w[s] -= d; segna(C, g, 'muro:' + s, 'muro', da, C.w[s]); };
  if (tutto) { for (const s of P) if (C.w[s] !== STANZE[s].w36) togli(s, C.w[s] - STANZE[s].w36); }
  else {
    for (const s of P) { const persi = STANZE[s].w - C.w[s]; if (vissute.includes(s) && persi) togli(s, persi <= 9 ? -persi : -r.int(5, 6)); }
    let q = L.q[Math.min(g, 9) - 1]; const giri = P.length; for (let i = 0; i < giri && q > 0; i++) { let A = P.filter(s => !vissute.includes(s) && C.w[s] - STANZE[s].w36 >= 6 && !C.storia.slice(n0).some(x => x.id === 'muro:' + s)); if (g === 1) A = A.filter(s => s === 'bice'); if (!A.length) break; let t = r() * A.reduce((a, s) => a + C.w[s] - STANZE[s].w36, 0), s = A.at(-1); for (const x of A) { t -= C.w[x] - STANZE[x].w36; if (t < 0) { s = x; break; } } const cap = C.w[s] - STANZE[s].w36, d = Math.min(q, cap) >= cap - 5 ? cap : Math.min(q, cap); togli(s, d); q -= d; if (q < 6) break; }
  }
  // le prove che fa nelle altre stanze: una alla volta, mai due volte di fila la stessa cosa
  const quanti = g === 1 ? 1 : r.int(...L.n), ieri = C.storia.filter(x => x.g === g - 1).map(x => x.id), oggi = new Set(g === 1 ? ['bice'] : []); let fatti = 0;
  for (let giri = 0; giri < 200 && fatti < quanti; giri++) {
    const copia = JSON.stringify([C.w, C.f, C.dif, C.storia]), m = r(); let id;
    if (m < .2 && g > 1) { const p = r.pick(['terra', 'sopra']), [a, b] = r.pick([[0, 1], [1, 2]]).map(i => PIANI[p][i]), d = r.int(...L.d) * (r() < .5 ? -1 : 1), A = C.w[a], B = C.w[b]; if (oggi.has(a) || oggi.has(b) || Math.abs(muroVia(C, p, a, d)) > 30) continue; C.w[a] += d; C.w[b] -= d; segna(C, g, 'muro:' + a, 'muro', A, C.w[a]); segna(C, g, 'muro:' + b, 'muro', B, C.w[b]); if (!regge(C)) { oggi.add(a); oggi.add(b); fatti++; continue; } }
    else {
      id = r.pick(Object.keys(COSE)); const c = cosa(C, id), s = c.s; if (oggi.has(s) || ieri.includes(id) || C.dif.some(x => x.id === id)) continue;
      if (c.t === 'nicchia') { if (!c.via || g < 3) continue; delete C.f[id].via; segna(C, g, id, 'nuova', 0, 1); }
      else if (c.t === 'gradini') { if (g < 4) continue; const n = c.n === 18 ? r.pick([17, 19]) : 18; C.f[id].n = n; segna(C, g, id, 'conta', c.n, n); }
      else if (c.n && r() < .6) { const n = c.n + (Math.abs(c.n + 1 - COSE[id].n) > 1 || r() < .4 ? -1 : 1); if (Math.abs(n - COSE[id].n) > 1) continue; C.f[id].n = n; segna(C, g, id, 'conta', c.n, n); }
      else if (c.t === 'finestra' && r() < .35) { const d = r.int(...L.d) * (r() < .5 ? -1 : 1), w = c.w + d; if (w < 50 || w > 140) continue; C.f[id].w = w; segna(C, g, id, 'larga', c.w, w); }
      else { const d = r.int(...L.d) * (r() < .5 ? -1 : 1), x = c.x + d; C.f[id].x = x; const [l, d2] = muri(C, s), [l0, r0] = prima[s]; if (Math.abs(x - l - (c.x - l0)) >= L.d[0] * .6 && Math.abs(d2 - x - (r0 - c.x)) >= L.d[0] * .6) segna(C, g, id, 'posto', c.x, x); else { [C.w, C.f, C.dif, C.storia] = JSON.parse(copia); continue; } }
      const k = cosa(C, id); if (k.t === 'gradini' || k.x >= k.a && k.x + k.w <= k.b) if (!regge(C)) { oggi.add(s); fatti++; continue; }
    }
    const v = JSON.parse(copia); [C.w, C.f, C.dif, C.storia] = v;
  }
  // il rumore umano: sedie, giochi, scatole
  for (const m of ['sediaC', 'sediaC2', 'scatole', 'poltrona', 'giochi', 'cesta', 'sediaS', 'libri', 'scarpe']) if (r() < .45) C.mob[m] = r.int(-22, 22);
  return C.storia.slice(n0);
}
const muroVia = (C, p, a, d) => { const P = PIANI[p], i = P.indexOf(a); let x = 0, y = 0; for (let j = 0; j <= i; j++) { x += C.w[P[j]]; y += STANZE[P[j]].w; } return x + d - y; };
// ---- metro: i punti fra cui si può tirare
export function punti(C, s) {
  if (s === 'fuori') return puntiFuori(C); const [l, r] = muri(C, s), L = [{ id: 'sx', n: 'il muro di sinistra', x: l, y: 26 }, { id: 'dx', n: 'il muro di destra', x: r, y: 26 }];
  for (const k of inStanza(C, s)) { const c = cosa(C, k); if (c.t === 'gradini') continue; const y = Math.min(c.y + c.h / 2, 210); if (c.w < 60) L.push({ id: k + '.m', k, n: 'il centro: ' + c.n1, x: c.x + c.w / 2, y }); else L.push({ id: k + '.s', k, n: 'il bordo sinistro: ' + c.n1, x: c.x, y }, { id: k + '.d', k, n: 'il bordo destro: ' + c.n1, x: c.x + c.w, y }); } return L;
}
// da fuori la casa si vede allo specchio: la x cresce da destra a sinistra, ma i numeri sono gli stessi
export function puntiFuori(C) { const L = [{ id: 'angS', n: 'un angolo della casa', x: -SPESSO, y: PIANO + 40 }, { id: 'angD', n: 'l’altro angolo della casa', x: INT + SPESSO, y: PIANO + 40 }]; for (const k of ['finG', 'finP', 'finB']) { const c = cosa(C, k); L.push({ id: k + '.m', k, n: 'il centro: la finestra', x: c.x + c.w / 2, y: PIANO + 140 }); } L.push({ id: 'mur.m', k: 'mur', n: 'il centro del segno sull’intonaco', x: MURATA.x + MURATA.w / 2, y: PIANO + 140 }); return L; }
export const tira = (C, s, a, b) => { const P = punti(C, s), A = P.find(p => p.id === a), B = P.find(p => p.id === b); return A && B ? Math.round(Math.abs(A.x - B.x)) : null; };
// quanto misurerebbe sulla pianta del notaio
let PN; export const pianta = () => PN ??= nuovaCasa(1);
export const tiraPianta = (s, a, b) => { const v = [a, b].every(p => p === 'sx' || p === 'dx' || p.startsWith('ang') || COSE[p.split('.')[0]]?.pia); return v ? tira(pianta(), s, a, b) : null; };
export const alzata = n => (PIANO / n).toFixed(1).replace('.', ',');
export const metri = c => (c / 100).toFixed(2).replace('.', ',') + ' m';
// ---- fotografie: basta conservare lo stato delle cose di quella stanza
export function scatta(C, s, g) { const f = {}; for (const k in COSE) if (COSE[k].s === s) f[k] = { ...C.f[k] }; const mob = { ...C.mob }; return { s, g, w: { ...C.w }, f, mob }; }
// che cosa è diverso fra una foto e adesso (serve alle prove, non a chi gioca)
export function diverse(F, C) { const D = []; for (const k in F.f) { const a = F.f[k], b = C.f[k]; if (a.via !== b.via || a.x !== b.x || a.w !== b.w || a.n !== b.n) D.push(k); } if (F.w[F.s] !== C.w[F.s]) D.push('muro:' + F.s); return D; }
