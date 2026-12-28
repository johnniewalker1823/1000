// Le forme del foglio. Ogni mappa dice, per un punto fra -1 e 1, se è foglio (0), fuori (1) o ostacolo (2). Coordinate: x a destra, y in basso.
const { hypot, atan2, cos, sin, PI, abs, max } = Math, E = (x, y, a, b, r, s = r) => hypot((x - a) / r, (y - b) / s) < 1;
export const MAPPE = {
  tondo: { n: 'Il tondo', lato: 212, f: (x, y) => hypot(x, y) < 1 ? 0 : 1 },
  piazza: { n: 'La piazza', lato: 196, f: (x, y) => { const q = max(abs(x), abs(y)); if (q > 1 || hypot(max(0, abs(x) - .78), max(0, abs(y) - .78)) > .22) return 1; return E(x, y, 0, 0, .13) || [[-.52, -.52], [.52, -.52], [-.52, .52], [.52, .52]].some(p => abs(x - p[0]) < .085 && abs(y - p[1]) < .085) ? 2 : 0; } },
  ciambella: { n: 'La ciambella', lato: 226, f: (x, y) => { const d = hypot(x, y); return d > 1 ? 1 : d < .34 ? 2 : 0; } },
  laghi: { n: 'I laghi', lato: 218, f: (x, y) => { const a = atan2(y, x), d = hypot(x, y); if (d > .9 + .07 * cos(3 * a + .6) + .03 * sin(5 * a)) return 1; return E(x, y, -.4, -.3, .17, .13) || E(x, y, .42, -.18, .1, .2) || E(x, y, -.08, .47, .22, .1) || E(x, y, .05, -.62, .09) ? 2 : 0; } },
  clessidra: { n: 'La clessidra', lato: 232, f: (x, y) => { if (abs(y) > .98) return 1; const m = .3 + .62 * (1 - cos(PI * Math.min(1, abs(y) / .72))) / 2, t = abs(y) > .72 ? Math.sqrt(max(0, 1 - ((abs(y) - .72) / .26) ** 2)) : 1; return abs(x) < m * t ? 0 : 1; } },
};
export const NOMI = Object.keys(MAPPE);
// griglia con un margine di quadretti fuori tutt'attorno
export function foglio(id, k = 1) { const m = MAPPE[id] || MAPPE.tondo, L = Math.round(m.lato * k / 2) * 2, n = L + 8, W = new Uint8Array(n * n).fill(1); for (let y = 4; y < n - 4; y++) for (let x = 4; x < n - 4; x++) W[y * n + x] = m.f((x + .5 - n / 2) / (L / 2), (y + .5 - n / 2) / (L / 2)); return { n, W }; }
