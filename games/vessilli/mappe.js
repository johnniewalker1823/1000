// Le valli: generate a caso o disegnate. Ogni mappa → { w, h, ter, tr, rocche }. Solo dati, niente disegno.
const PRATO = 0, MONTE = 1, ACQUA = 2, PALUDE = 3, BORGO = 4, TORRE = 6;
export const caso = s => { let a = s >>> 0; const r = () => { a = (a + 0x6D2B79F5) | 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; r.int = (x, y) => x + Math.floor(r() * (y - x + 1)); return r; };
const vic = (i, w, h) => { const x = i % w, y = i / w | 0, R = []; if (y) R.push(i - w); if (x < w - 1) R.push(i + 1); if (y < h - 1) R.push(i + w); if (x) R.push(i - 1); return R; };
const duro = t => t === MONTE || t === ACQUA;
export function distanze(ter, w, h, da) { const D = new Int16Array(w * h).fill(-1); D[da] = 0; const Q = [da]; for (let k = 0; k < Q.length; k++) for (const j of vic(Q[k], w, h)) if (D[j] < 0 && !duro(ter[j])) { D[j] = D[Q[k]] + 1; Q.push(j); } return D; }
// le rocche si raggiungono fra loro senza dover abbattere un borgo o una torre?
export function aperte(ter, w, h, rocche) { const D = distanze(ter.map(t => t === BORGO || t === TORRE ? MONTE : t), w, h, rocche[0]); return rocche.every(i => D[i] >= 0); }
export const MAPPE = {
  caso: { nome: 'Sempre nuova' }, fiume: { nome: 'Tre ponti' }, lago: { nome: 'Attorno al lago' }, croce: { nome: 'Le quattro valli' }, passi: { nome: 'I passi alti' }, palude: { nome: 'La grande palude' },
};
// le mappe disegnate sono uguali per tutti: ogni quarto è lo specchio degli altri
function disegnata(k, r, quanti) {
  const w = 14, h = 18, ter = new Uint8Array(w * h), tr = new Int32Array(w * h), metti = (x, y, t, q = 0) => { for (const [a, b] of [[x, y], [w - 1 - x, y], [x, h - 1 - y], [w - 1 - x, h - 1 - y]]) { ter[a + b * w] = t; tr[a + b * w] = q; } };
  if (k === 'fiume') { for (let x = 0; x < 7; x++) if (x !== 2) metti(x, 8, x === 6 ? PRATO : ACQUA); for (const [x, y] of [[0, 5], [4, 5], [5, 5], [6, 2], [3, 0], [4, 3], [0, 3]]) metti(x, y, MONTE); metti(5, 7, TORRE, 12); metti(0, 7, BORGO, 28); metti(6, 4, BORGO, 24); metti(5, 1, BORGO, 22); }
  if (k === 'lago') { for (let y = 5; y < 9; y++) for (let x = 3; x < 7; x++) if (Math.hypot((x - 6.5) / 3.4, (y - 8.5) / 3.6) < 1) metti(x, y, ACQUA); for (const [x, y] of [[2, 6], [0, 5], [4, 3], [6, 1], [3, 0], [6, 3]]) metti(x, y, MONTE); metti(0, 8, TORRE, 12); metti(6, 4, BORGO, 26); metti(1, 7, BORGO, 24); metti(5, 0, BORGO, 22); }
  if (k === 'croce') { for (let y = 0; y < 9; y++) if (y !== 3 && y !== 8) metti(6, y, MONTE); for (let x = 0; x < 7; x++) if (x !== 2 && x !== 6) metti(x, 8, MONTE); for (const [x, y] of [[3, 3], [4, 6], [0, 5]]) metti(x, y, MONTE); metti(6, 8, TORRE, 14); metti(5, 7, BORGO, 28); metti(5, 1, BORGO, 22); metti(0, 7, BORGO, 24); }
  if (k === 'passi') { for (let x = 0; x < 7; x++) { if (x !== 5) metti(x, 5, MONTE); if (x !== 1) metti(x, 7, MONTE); } for (const [x, y] of [[3, 2], [6, 0], [4, 4]]) metti(x, y, MONTE); metti(0, 6, TORRE, 12); metti(6, 6, BORGO, 24); metti(0, 4, BORGO, 22); metti(0, 8, BORGO, 28); }
  if (k === 'palude') { for (let y = 4; y < 9; y++) for (let x = 2; x < 7; x++) if (Math.hypot((x - 6.5) / 4.6, (y - 8.5) / 4) < 1) metti(x, y, PALUDE); for (const [x, y] of [[0, 5], [4, 3], [6, 1], [3, 0], [4, 7], [1, 7]]) metti(x, y, MONTE); metti(6, 8, BORGO, 20); metti(0, 8, TORRE, 12); metti(6, 3, BORGO, 24); metti(5, 0, BORGO, 22); }
  const A = 2 + 2 * w, B = w - 3 + 2 * w, C = 2 + (h - 3) * w, D = w - 3 + (h - 3) * w, R = quanti === 2 ? r() < .5 ? [C, B] : [D, A] : [C, D, A, B]; if (quanti === 4) for (let i = 3; i > 0; i--) { const j = r.int(0, i);[R[i], R[j]] = [R[j], R[i]]; } return { w, h, ter, tr, rocche: R };
}
function generata(r, quanti) {
  const w = quanti === 2 ? 12 : 15, h = quanti === 2 ? 16 : 19, n = w * h; let meglio = null;
  for (let giro = 0; giro < 60; giro++) {
    const ter = new Uint8Array(n), tr = new Int32Array(n); let m = Math.round(n * (.13 + r() * .07)); // catene di monti, non sassi sparsi
    while (m > 0) { let i = r.int(0, n - 1), l = r.int(1, 5); while (l-- && m > 0) { if (!ter[i]) { ter[i] = MONTE; m--; } const V = vic(i, w, h); i = V[r.int(0, V.length - 1)]; } }
    if (r() < .4) { let i = r.int(0, n - 1); for (let l = r.int(5, 9); l--;) { ter[i] = ACQUA; const V = vic(i, w, h); i = V[r.int(0, V.length - 1)]; } } if (r() < .35) { let i = r.int(0, n - 1); for (let l = r.int(5, 10); l--;) { if (!ter[i]) ter[i] = PALUDE; const V = vic(i, w, h); i = V[r.int(0, V.length - 1)]; } }
    // le conche chiuse si riempiono di monti
    let D = null, tanti = 0; for (let k = 0; k < 6; k++) { const i = r.int(0, n - 1); if (duro(ter[i])) continue; const d = distanze(ter, w, h, i), c = d.reduce((s, v) => s + (v >= 0), 0); if (c > tanti) { tanti = c; D = d; } } if (!D || tanti < n * .7) continue; for (let i = 0; i < n; i++) if (D[i] < 0 && !duro(ter[i])) ter[i] = MONTE;
    // le rocche: lontane fra loro, con spazio attorno, e con la stessa terra più vicina a ognuna
    const liberi = []; for (let i = 0; i < n; i++) { const x = i % w, y = i / w | 0; if (ter[i] === PRATO && x > 0 && y > 0 && x < w - 1 && y < h - 1 && vic(i, w, h).filter(j => ter[j] === PRATO).length >= 3) liberi.push(i); } if (liberi.length < 20) continue;
    for (let k = 0; k < 40; k++) {
      const R = []; for (let q = 0; q < quanti; q++) R.push(liberi[r.int(0, liberi.length - 1)]); if (new Set(R).size < quanti) continue; let man = 99; for (let a = 0; a < quanti; a++) for (let b = 0; b < a; b++) man = Math.min(man, Math.abs(R[a] % w - R[b] % w) + Math.abs((R[a] / w | 0) - (R[b] / w | 0))); if (man < (quanti === 2 ? 11 : 9)) continue;
      const V = R.map(i => distanze(ter, w, h, i)), c = R.map(() => 0); for (let i = 0; i < n; i++) if (V[0][i] >= 0) { let b = 0, pari = 0; for (let q = 1; q < quanti; q++) if (V[q][i] < V[b][i]) { b = q; pari = 0; } else if (V[q][i] === V[b][i]) pari = 1; if (!pari) c[b]++; }
      const vicino = V.map(d => d.reduce((s, v) => s + (v > 0 && v <= 5), 0)), s = (Math.max(...c) - Math.min(...c)) / n * 3 + (Math.max(...vicino) - Math.min(...vicino)) / 14 - man * .02; if (!meglio || s < meglio.s) meglio = { s, w, h, ter, tr, rocche: R, V };
    }
    if (meglio && giro > 14 && meglio.s < .05) break;
  }
  const { ter, tr, rocche, V } = meglio, usa = i => ter[i] === PRATO && !rocche.includes(i), apre = i => vic(i, w, h).filter(j => !duro(ter[j]) && ter[j] !== BORGO).length >= 2;
  const metti = (L, t, q) => { L = L.filter(i => usa(i) && apre(i)); if (!L.length) return; const i = L[r.int(0, L.length - 1)]; ter[i] = t; tr[i] = q; if (!aperte(ter, w, h, rocche)) { ter[i] = PRATO; tr[i] = 0; } }, tutte = Array.from({ length: n }, (_, i) => i), min = i => Math.min(...V.map(d => d[i]));
  const g = r.int(22, 28); rocche.forEach((_, q) => { metti(tutte.filter(i => V[q][i] >= 4 && V[q][i] <= 6 && V.every((d, z) => z === q || d[i] > V[q][i] + 1)), BORGO, g); }); for (let k = 0; k < (quanti === 2 ? 2 : 4); k++) metti(tutte.filter(i => min(i) >= 6), BORGO, r.int(24, 34)); for (let k = 0; k < 2; k++) metti(tutte.filter(i => min(i) >= 5), TORRE, 12);
  return { w, h, ter, tr, rocche };
}
export function crea(k, seme, quanti) { const r = caso(seme); return k && k !== 'caso' && MAPPE[k] ? disegnata(k, r, quanti) : generata(r, quanti); }
// da un disegno a lettere: . prato, m monte, ~ acqua, p palude, b borgo, t torre, R la tua rocca, E F G quelle degli altri, r e f g caselle già loro
export function daLettere(righe, { borgo = 25, torre = 12, truppe = {} } = {}) {
  const h = righe.length, w = righe[0].length, ter = new Uint8Array(w * h), tr = new Int32Array(w * h), rocche = [], dati = [], T = { m: MONTE, '~': ACQUA, p: PALUDE, b: BORGO, t: TORRE }, N = 'REFG', P = 'refg';
  righe.forEach((s, y) => [...s].forEach((c, x) => { const i = x + y * w; if (T[c]) { ter[i] = T[c]; tr[i] = c === 'b' ? borgo : c === 't' ? torre : 0; } if (N.includes(c)) { rocche[N.indexOf(c)] = i; tr[i] = truppe[c] || 1; } if (P.includes(c)) { dati.push([i, P.indexOf(c)]); tr[i] = truppe[c] || 1; } })); return { w, h, ter, tr, rocche, dati };
}
