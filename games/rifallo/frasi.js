// Le frasi da rifare. Tempi in sedicesimi (o terzine); ogni colpo: { t, k: famiglia, n: nota, d: durata in sedicesimi }.
import { SUONI } from '../beatbox/scuola.js';
const { round, floor, max, min } = Math;
export const FAM = { cassa: 'cassa', piatto: 'charleston', aperto: 'aperto', secco: 'pf', kappa: 'k', basso: 'labbra', tromba: 'tromba', papera: 'papera', goccia: 'goccia' };
export const COSE = { ritmo: 'Ritmo', basso: 'Basso', tromba: 'Tromba', misto: 'Misto' };
const RIF = Object.fromEntries(Object.entries(FAM).map(([k, id]) => [k, SUONI.find(s => s.id === id).rif]));
// il suono di un colpo, della durata giusta
export function colpo(c, passo) { const z = JSON.parse(JSON.stringify(RIF[c.k])); const s = c.d ? c.d * passo : 0; for (const w of z.strati) { if (c.n != null && w.n) { const g = c.n - z.strati.find(q => q.n).n; w.n0 = w.n; w.n += g; } if (s) { w.tiene = max(20, s * 1000 - (w.att || 0) - 55); w.coda = min(w.coda, 70); } delete w.n0; } return z; }
const SCALE = [[0, 3, 5, 7, 10], [0, 2, 4, 7, 9], [0, 2, 3, 5, 7, 8, 10]];
// L: 1-40. r: caso()
export function frase(L, cosa, r) {
  const battiti = L < 9 ? 4 : L < 24 ? 4 : 8, terz = L > 17 && r() < .22, div = terz ? 3 : 4, n16 = battiti * div, bpm = round(min(128, 76 + L * 1.15 + r() * 10)), sc = (L < 5 ? 2 : L < 12 ? 2 : 1), dens = min(.8, .34 + L * .011);
  let G = []; const pu = i => i % div === 0 ? 1 : i % div === div / 2 ? .75 : .5; const ok = i => terz ? 1 : i % sc === 0;
  const riempi = (quanti, vuoto = 0) => { const P = []; for (let i = 0; i < n16 - 1; i++) if (ok(i)) P.push([i, pu(i) * (.5 + r())]); P.sort((a, b) => b[1] - a[1]); const S = P.slice(0, quanti).map(p => p[0]); if (!S.includes(0)) S[S.length - 1] = 0; return [...new Set(S)].filter(i => i >= vuoto).sort((a, b) => a - b); };
  const quanti = max(3, min(L < 4 ? 4 : L < 9 ? 5 : 16, round(n16 / sc * dens)));
  if (cosa === 'ritmo' || cosa === 'misto') {
    for (const i of riempi(quanti)) { const b = i / div, forte = b % 4 === 2 || b % 2 === 1; let k = b % 2 === 1 ? 'secco' : b === 0 ? 'cassa' : r() < .42 ? 'cassa' : 'piatto'; if (L < 3) k = b % 2 >= 1 ? 'piatto' : 'cassa'; if (L > 10 && forte && r() < .35) k = 'kappa'; if (L > 12 && k === 'piatto' && r() < .22) k = 'aperto'; if (L > 22 && r() < .08) k = 'goccia'; G.push({ t: i, k }); }
    if (cosa === 'misto' && G.length > 3) { const k = L < 6 || r() < .5 ? 'basso' : r() < .7 ? 'tromba' : 'papera', j = max(1, G.length - (L > 14 ? 2 : 1)), t = G[j].t; G = G.slice(0, j); G.push({ t, k, d: max(2, min(6, n16 - t)), n: k === 'basso' ? 38 + floor(r() * 8) : k === 'tromba' ? 60 + floor(r() * 9) : 58 }); }
  } else {
    const S = SCALE[floor(r() * (L < 10 ? 2 : 3))], base = cosa === 'basso' ? 36 + floor(r() * 5) : 58 + floor(r() * 5), U = riempi(max(2, round(quanti * .75))).filter((v, i, A) => !i || v - A[i - 1] >= 2); let g = 0; const salto = L < 8 ? 1 : L < 20 ? 2 : 3;
    U.forEach((i, q) => { if (q) g = max(-1, min(S.length + (L > 20 ? 2 : 0), g + round((r() - .5) * 2 * salto + (r() < .5 ? .5 : -.5)))); const o = floor(g / S.length), nt = base + S[((g % S.length) + S.length) % S.length] + 12 * o, d = min((U[q + 1] ?? n16) - i, L < 10 ? 4 : 8); G.push({ t: i, k: cosa, n: nt, d: max(1.4, d * (r() < .3 ? .55 : .86)) }); });
  }
  return { bpm, div, battiti, G, passo: 60 / bpm / div };
}
// i tempi in secondi e i suoni pronti; vel: 1 normale, 0,7 lenta
export const tempi = (f, vel = 1) => f.G.map(c => c.t * f.passo / vel);
