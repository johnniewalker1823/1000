// Problemi: posizioni nate da mani giocate davvero, tenute solo se il risolutore trova una sola giocata che riesce.
// Posto 0 = chi gioca. { k tipo, H mani, br briscola, d chi ha dichiarato, capo, tav, sol carte giuste, v prese di d con la soluzione, w con la migliore delle altre, g difficoltà }
import { risolvi, valuta, maschera, vince } from './solutore.js';
import { sm, lecite, mescola, rng } from './regole.js';
import { scarti, scartiMiz, istinto, stima, pericolo } from './mente.js';
export const TIPI = { dich: ['Il contratto', 'Dichiari tu: trova la carta che porta più prese.'], dife: ['La difesa', 'Vist a carte scoperte: ferma chi ha dichiarato.'], miz: ['Il mizer', 'Non prendere neanche una presa.'], cattura: ['La caccia', 'Fai prendere chi gioca il mizer.'], scarto: ['Lo scarto', 'Dodici carte: via le due che servono meno.'], conta: ['Quante prese', 'Guarda dieci carte e conta.'] };
export const semeDi = tav => tav.length ? sm(tav[0][1]) : -1;
export const possibili = (H, br, tav, g) => lecite(H[g], semeDi(tav), br);
// valore di ogni carta di chi tocca: [[carta, prese di d da qui alla fine]…]
export const valori = (P, H = P.H, tav = P.tav, g = 0) => valuta({ H: H.map(maschera), br: P.br, d: P.d, su: P.k === 'dich' || P.k === 'dife', capo: tav.length ? tav[0][0] : g, tav, tocca: g }, possibili(H, P.br, tav, g));
export const migliore = (P, g, V) => { const max = (g === P.d) === (P.k === 'dich' || P.k === 'dife'); return max ? Math.max(...V.map(x => x[1])) : Math.min(...V.map(x => x[1])); };
// sceglie per gli altri la carta che dà più filo da torcere: a pari valore, quella naturale
export function risponde(P, H, tav, g, r) { const V = valori(P, H, tav, g), b = migliore(P, g, V), L = V.filter(x => x[1] === b).map(x => x[0]); const n = istinto(finta(P, H, tav, g), r); return L.includes(n) ? n : L[0]; }
const finta = (P, H, tav, g) => ({ leg: possibili(H, P.br, tav, g), tu: g, ras: false, miz: P.k === 'miz' || P.k === 'cattura', dec: P.d, con: { t: P.br, l: 6 }, ba: tav, sto: [], tal: [], conv: 'soci', note: { [g]: H[g] } });
export function genera(tipo, r, ms = 4000) {
  const t0 = performance.now(), miz = tipo === 'miz' || tipo === 'cattura'; while (performance.now() - t0 < ms) {
    const x = mescola([...Array(32).keys()], r), dodici = x.slice(0, 12), d = tipo === 'dich' || tipo === 'miz' ? 0 : 1 + Math.floor(r() * 2); let br = -1, sn; if (miz) { const z = scartiMiz(dodici, 3)[Math.floor(r() * 3)]; if (z.v > 7 || z.v < 1) continue; sn = z.sn; } else { let b = null; for (let t = -1; t < 4; t++) { const z = scarti(dodici, t, 1)[0]; if (!b || z.v > b.v) b = z; } if (b.v < 5.6 || b.v > 8.6) continue; sn = b.sn; br = b.t; }
    const H = [[], [], []]; H[d] = dodici.filter(c => !sn.includes(c)); H[(d + 1) % 3] = x.slice(12, 22); H[(d + 2) % 3] = x.slice(22); const P = { k: tipo, H, br, d }; let capo = Math.floor(r() * 3), tav = [], tu = capo, prese = 0; const ferma = 3 + Math.floor(r() * 5);
    while (H[0].length > 2) {
      const n = Math.max(...H.map(h => h.length)), mio = tu === 0; if (n <= ferma + 1 && mio && n > 2) {
        const V = valori(P, H, tav, 0), b = migliore(P, 0, V), S = V.filter(q => q[1] === b).map(q => q[0]), al = V.filter(q => q[1] !== b).map(q => q[1]), gr = new Set(V.map(q => sm(q[0]))).size;
        if (al.length > 1 && S.length <= Math.max(1, V.length / 3) && uniti(S, H) && (tipo === 'miz' ? b === 0 : tipo === 'cattura' ? b > 0 && Math.max(...al) === 0 : n > 3)) { const w = d === 0 === !miz ? Math.max(...al) : Math.min(...al), nat = S.includes(istinto(finta(P, H, tav, 0), rng(1))); if (nat && r() < .75) { } else return { k: tipo, H: H.map(h => [...h].sort((a, b) => a - b)), br, d, capo, tav: tav.map(q => [...q]), sol: S, v: b, w, g: +(n + (nat ? 0 : 2) + gr * .5 + tav.length * -.3).toFixed(1) }; }
      }
      const c = r() < .6 ? istinto(finta(P, H, tav, tu), r) : (L => L[Math.floor(r() * L.length)])(possibili(H, br, tav, tu)); H[tu].splice(H[tu].indexOf(c), 1); tav.push([tu, c]); if (tav.length === 3) { const w = vince(tav, br); if (w === d) prese++; tav = []; capo = tu = w; if (miz && prese) break; } else tu = (tu + 1) % 3;
    }
  }
  return null;
}
// le soluzioni devono essere carte equivalenti: stesso seme, senza carte altrui in mezzo
function uniti(S, H) { if (S.some(c => sm(c) !== sm(S[0]))) return false; const a = Math.min(...S), b = Math.max(...S); for (const h of [H[1], H[2]]) if (h.some(c => c > a && c < b)) return false; return true; }
// esercizi con le mani degli altri coperte: la risposta giusta è la media di molte distribuzioni
export function generaMano(tipo, r, quante = 40) {
  for (;;) {
    const x = mescola([...Array(32).keys()], r), l = x.slice(0, 12); let b = null; for (let t = -1; t < 4; t++) { const z = scarti(l, t, 1)[0]; if (!b || z.v > b.v) b = z; } if (b.v < 5.2 || b.v > 8.4) continue; const resto = x.slice(12), W = Array.from({ length: quante }, () => { const p = mescola([...resto], r); return [maschera(p.slice(0, 10)), maschera(p.slice(10))]; });
    if (tipo === 'scarto') { const C = scarti(l, b.t, 12), m = maschera(l); for (const z of C) z.m = W.reduce((a, w) => a + risolvi({ H: [m & ~(1 << z.sn[0] | 1 << z.sn[1]), ...w], br: b.t, d: 0, su: true, capo: 0 }), 0) / quante; C.sort((a, b) => b.m - a.m); const S = C.filter(z => C[0].m - z.m < .13); if (S.length > 4 || C[0].m - C[C.length - 1].m < .5) continue; return { k: 'scarto', l: l.sort((a, b) => a - b), br: b.t, sol: S.map(z => z.sn), m: +C[0].m.toFixed(2), C: C.map(z => [z.sn, +z.m.toFixed(1)]), g: 5 + S.length * -.3 }; }
    const h = l.filter(c => !b.sn.includes(c)), T = W.map(w => risolvi({ H: [maschera(h), ...w], br: b.t, d: 0, su: true, capo: 0 })), m = T.reduce((a, x) => a + x, 0) / quante; if (Math.abs(m - Math.round(m)) > .25) continue; return { k: 'conta', l: h.sort((a, b) => a - b), br: b.t, m: +m.toFixed(1), n: Math.round(m), f: Array.from({ length: 11 }, (_, i) => T.filter(x => x === i).length), g: 5 };
  }
}
void stima; void pericolo;
