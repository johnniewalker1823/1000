// China e fotografia: qualunque disegno (tela o svg) diventa una stampa in bianco e nero, con il tratteggio dove la luce manca.
// Il verde resta verde: è l'unico colore, e vuol dire che lì c'è qualcosa che non dovrebbe esserci.
export const caso = s => { let a = 9; for (const c of String(s)) a = Math.imul(a, 31) + c.charCodeAt(0) >>> 0; return () => { a = a + 0x6D2B79F5 >>> 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; };
export const tela = (w, h) => { const c = document.createElement('canvas'); c.width = w; c.height = h; return c; };
const CARTA = [233, 229, 218], NERO = [17, 18, 20];
// o.p passo del tratto · o.k forza del tratteggio · o.gr grana · o.vig bordi scuri · o.con contrasto
export function china(cv, o = {}) {
  const w = cv.width, h = cv.height, g = cv.getContext('2d', { willReadFrequently: true }), I = g.getImageData(0, 0, w, h), d = I.data, p = o.p || 5, k = o.k ?? .5, gr = o.gr ?? 16, vig = o.vig ?? .5, con = o.con ?? 1.12; let s = 1234567;
  for (let y = 0, i = 0; y < h; y++) for (let x = 0; x < w; x++, i += 4) {
    if (!d[i + 3]) continue; const r = d[i], v = d[i + 1], b = d[i + 2], ve = Math.max(0, v - Math.max(r, b) - 5); let L = (r * .33 + v * .5 + b * .17 - ve * .3) / 255; L = (L - .5) * con + .5;
    if (vig) { const a = x / w - .5, c = y / h - .5; L -= vig * Math.max(0, a * a + c * c - .16); } s = s * 16807 % 2147483647; const n = s / 2147483647 - .5;
    // tre ordini di tratto: nella mezza ombra uno, nell'ombra due, nel buio pieno
    const on = Math.sin(y * .021) * .8 + Math.sin(x * .017) * .8; let t = 0;
    if (L < .62) { const q = Math.abs(((x + y + on) % p + p) % p - p / 2) / (p / 2); t += (.62 - L) * 1.5 > q ? 1 : 0; }
    if (L < .36) { const q = Math.abs(((x - y * .82 + on + 9999) % p + p) % p - p / 2) / (p / 2); t += (.36 - L) * 2.1 > q ? .9 : 0; }
    L = Math.max(0, Math.min(1, L * (1 - k * .5 * t) - t * k * .06 + (1 - Math.min(1, t)) * k * .05 + n * gr / 255));
    const G = Math.min(1, ve / 70); for (let c = 0; c < 3; c++) { let q = NERO[c] + (CARTA[c] - NERO[c]) * L; if (G) q += ([70, 235, 140][c] * (.25 + L * .85) - q) * G; d[i + c] = q; }
  }
  g.putImageData(I, 0, 0); return cv;
}
