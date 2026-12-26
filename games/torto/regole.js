// La logica, senza disegno: quali cause escono e quanti punti valgono.
export const N = 6, ESITO = 3, MOTIVO = 3, RIPENSA = 1, CHIEDI = 1, TETTO = N * (ESITO + MOTIVO);
// prima le cause mai viste; due facili, due medie, due insidiose, e se di un tipo non ce ne sono più si prende dagli altri. In ordine di difficoltà
export function scegli(r, L, viste, n = N) {
  const nuove = r.shuffle(L.filter(c => !viste.includes(c.id))), vecchie = r.shuffle(L.filter(c => viste.includes(c.id))), out = [];
  const prendi = (P, d) => { const i = P.findIndex(c => (!d || c.d === d) && !out.includes(c)); if (i >= 0) out.push(P[i]); return i >= 0; };
  for (const d of [1, 2, 3]) for (let i = 0; i < n / 3; i++) prendi(nuove, d);
  while (out.length < n && prendi(nuove)); while (out.length < n && prendi(vecchie));
  return out.sort((a, b) => a.d - b.d);
}
export const punti = k => Math.max(0, (k.giusto ? ESITO + (k.mot === 0 ? MOTIVO : 0) : k.rip === 0 ? RIPENSA : 0) - k.chi.length * CHIEDI);
export const stelle = p => p >= TETTO * .86 ? 3 : p >= TETTO * .7 ? 2 : p >= TETTO * .48 ? 1 : 0;
