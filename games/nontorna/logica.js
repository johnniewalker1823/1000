// Regole senza disegno: punti, ipotesi da scartare, spiegazione da comporre. Si prova con node.
import A from './casi1.js'; import B from './casi2.js'; import D from './casi3.js';
export const CASI = [...A, ...B, ...D];
export const PROVE = 3, COSTO = { fatto: 8, errore: 12, prova: 20 }, PREMIO = 5, SERVONO = 2;
export const caselle = c => Object.entries(c.k).map(([n, [g, ...s]]) => ({ n, voci: [{ t: g, ok: 1 }, ...s.map(([t, f, p]) => ({ t, f, p }))] }));
// ordine delle voci sempre uguale per lo stesso caso, ma mai la giusta sempre prima
export const seme = s => { let a = 11; for (const x of s) a = a * 33 + x.charCodeAt(0) >>> 0; return () => (a = Math.imul(a ^ a >>> 15, 2246822519) + 0x9e3779b9 >>> 0) / 4294967296; };
export const mescola = (L, r) => { const A = L.map((x, i) => i); for (let i = A.length - 1; i > 0; i--) { const j = r() * (i + 1) | 0; [A[i], A[j]] = [A[j], A[i]]; } return A; };
export const inizio = c => ({ id: c.id, n: 1, via: c.i.map(() => 0), err: 0, prove: 0, scelte: caselle(c).map(() => -1), no: caselle(c).map(() => []), fine: 0 });
export const vale = s => Math.max(5, 80 + s.via.filter(Boolean).length * PREMIO - (s.n - 1) * COSTO.fatto - s.err * COSTO.errore - s.prove * COSTO.prova);
export const altroFatto = (c, s) => { if (s.n < c.f.length) s.n++; return s; };
// smentita: ok se il fatto indicato (0 = racconto) è fra quelli che la escludono
export function smentisci(c, s, i, f) { const ok = c.i[i][1].includes(f); if (ok) s.via[i] = f + 1; else s.err++; return ok; }
export const puoComporre = s => s.via.filter(Boolean).length >= SERVONO;
// propone: { ok } oppure { casella, voce } del primo pezzo che non regge; se il fatto che lo smentisce non era ancora scoperto, si scopre
export function proponi(c, s) { const K = caselle(c), i = K.findIndex((k, i) => !k.voci[s.scelte[i]].ok); if (i < 0) { s.fine = 1; return { ok: 1 }; } const v = K[i].voci[s.scelte[i]], nuovo = v.f > s.n; s.prove++; s.no[i].push(s.scelte[i]); s.scelte[i] = -1; if (nuovo) s.n = v.f; if (s.prove >= PROVE) s.fine = 2; return { i, v, nuovo }; }
export const stelle = p => p >= 75 ? 3 : p >= 50 ? 2 : 1;
