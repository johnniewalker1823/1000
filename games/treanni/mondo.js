// La cittadina di Hamasaki: strade, piani, luoghi, chi si trova dove. Una persona è alta 100; l'orologio corre con i passi.
export const { min, max, abs, round, floor, hypot, sign } = Math, cl = (v, a = 0, b = 1) => max(a, min(b, v));
export const FINE = 4040, PASSI_MIN = 62, ORA0 = 15.5 * 60, CENA = 240; // il pomeriggio va dalle 15.30 alle 19.30
export const PIANI = [{ y: 0, a: 60, b: 3990 }, { y: -150, a: 140, b: 720 }, { y: -300, a: 140, b: 720 }, { y: -450, a: 140, b: 720 }, { y: -170, a: 1960, b: 2270 }];
// scale: [piano sotto, x, piano sopra, x]
export const SCALE = [[0, 385, 1, 475], [1, 385, 2, 475], [2, 385, 3, 475], [0, 1830, 4, 1975]];
export const LUOGHI = {
  aula: { l: 1, x: 250, n: 'L’aula' }, biblioteca: { l: 1, x: 610, n: 'La biblioteca' }, circolo: { l: 2, x: 250, n: 'La stanza del circolo' }, consiglio: { l: 2, x: 610, n: 'Il consiglio' }, tetto: { l: 3, x: 280, n: 'Il tetto' }, campo: { l: 0, x: 880, n: 'Il campo' }, cancello: { l: 0, x: 1050, n: 'Il cancello' },
  argine: { l: 0, x: 1400, n: 'L’argine' }, santuario: { l: 4, x: 2110, n: 'Il santuario' }, pescheria: { l: 0, x: 2420, n: 'La pescheria' }, libreria: { l: 0, x: 2600, n: 'La libreria' }, giochi: { l: 0, x: 2780, n: 'La sala giochi' }, ramen: { l: 0, x: 2960, n: 'Il ramen' }, conbini: { l: 0, x: 3150, n: 'Il conbini' }, stazione: { l: 0, x: 3400, n: 'La stazione' }, casa: { l: 0, x: 3870, n: 'Casa' }
};
// la strada fra due punti: elenco di tappe { l, x, y }
const catena = l => l === 4 ? [SCALE[3]] : SCALE.slice(0, l), salita = (l, su) => { const S = catena(l), O = []; for (const s of S) O.push({ l: s[0], x: s[1], y: PIANI[s[0]].y }, { l: s[2], x: s[3], y: PIANI[s[2]].y, sc: 1 }); if (su) return O; const R = O.map(o => ({ ...o, sc: 0 })).reverse(); R.forEach((o, i) => { if (i % 2) o.sc = 1; }); return R; };
export function strada(da, a) {
  const fin = { l: a.l, x: cl(a.x, PIANI[a.l].a, PIANI[a.l].b), y: PIANI[a.l].y }; if (da.l === a.l) return [fin];
  if (da.l < 4 && a.l < 4 && da.l && a.l) { const S = salita(max(da.l, a.l), 1).slice(min(da.l, a.l) * 2); if (a.l > da.l) return [...S, fin]; const R = S.map(o => ({ ...o, sc: 0 })).reverse(); R.forEach((o, i) => { if (i % 2) o.sc = 1; }); return [...R, fin]; }
  return [...da.l ? salita(da.l, 0) : [], ...a.l ? salita(a.l, 1) : [], fin];
}
export const lunga = (da, V) => { let s = 0, p = da; for (const q of V) { s += hypot(q.x - p.x, q.y - p.y); p = q; } return s; };
// avanza e di d lungo e.via; dice quanto si è mosso davvero
export function avanza(e, d) { let fatto = 0; while (e.via?.length && d > 1e-6) { const q = e.via[0], dx = q.x - e.x, dy = q.y - e.y, L = hypot(dx, dy); if (abs(dx) > .5) e.d = sign(dx); if (L <= d) { e.x = q.x; e.y = q.y; e.l = q.l; e.via.shift(); d -= L; fatto += L; } else { e.x += dx / L * d; e.y += dy / L * d; fatto += d; d = 0; } } return fatto; }
export const metti = (e, k) => { const p = LUOGHI[k] || k; e.l = p.l; e.x = p.x; e.y = PIANI[p.l].y; e.via = []; return e; };
// orario di ognuno: per giorno della settimana (0 lunedì … 4 venerdì) [[da minuto, luogo, spostamento]]. L'ultima voce è casa.
export const CASA = { haruka: { l: 0, x: 3985 }, ren: { l: 0, x: 3480 }, yui: { l: 4, x: 2230 }, daichi: { l: 0, x: 2390 }, sayaka: { l: 0, x: 3440 } };
const O = {
  haruka: [[[0, 'campo', 40], [70, 'argine', 60]], [[0, 'aula', 60], [45, 'argine', -60]], [[0, 'campo', 40], [70, 'argine', 60]], [[0, 'aula', 60], [45, 'argine', -60]], [[0, 'campo', 40], [70, 'argine', 60]]],
  ren: [[[0, 'biblioteca', 50]], [[0, 'tetto', 60]], [[0, 'biblioteca', 50]], [[0, 'aula', -40], [40, 'libreria', 30]], [[0, 'tetto', 60]]],
  yui: [[[0, 'consiglio', -60], [50, 'biblioteca', -30]], [[0, 'biblioteca', -40]], [[0, 'aula', 20], [40, 'argine', -110]], [[0, 'biblioteca', -40]], [[0, 'aula', 20], [40, 'argine', -110]]],
  daichi: [[[0, 'campo', -60]], [[0, 'campo', -60]], [[0, 'tetto', -40], [45, 'conbini', 40]], [[0, 'campo', -60]], [[0, 'tetto', -40], [45, 'conbini', 40]]],
  sayaka: [[[0, 'consiglio', 40]], [[0, 'biblioteca', 10]], [[0, 'consiglio', 40]], [[0, 'cancello', 30], [40, 'giochi', 30]], [[0, 'consiglio', 40]]]
};
const FINO = { haruka: [120, 100, 120, 100, 120], ren: [80, 65, 80, 110, 65], yui: [95, 70, 95, 70, 95], daichi: [80, 80, 100, 80, 100], sayaka: [100, 65, 100, 115, 100] };
export function dove(chi, wd, t) { if (t >= FINO[chi][wd]) return { p: CASA[chi], casa: 1, fino: CENA }; const L = O[chi][wd]; let i = 0; while (i + 1 < L.length && t >= L[i + 1][0]) i++; const [, k, s] = L[i], q = LUOGHI[k]; return { k, p: { l: q.l, x: q.x + s }, fino: FINO[chi][wd] }; }
export const AMICI = ['haruka', 'ren', 'yui', 'daichi', 'sayaka'];
// il calendario: dieci giorni per anno scolastico, da aprile a febbraio
export const MESI = [4, 5, 6, 7, 9, 10, 11, 12, 1, 2], GIORNO = [8, 20, 12, 5, 11, 17, 3, 9, 14, 18];
export const esame = i => [3, 7, 9].includes(i % 10), wd = i => i * 3 % 5, stagione = m => m === 4 ? 'fiori' : m < 9 && m > 4 ? 'estate' : m < 12 && m > 8 ? 'autunno' : 'inverno';
export const orario = t => { const m = ORA0 + floor(t); return `${floor(m / 60)}.${String(m % 60).padStart(2, '0')}`; };
