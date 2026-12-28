// Stanze generate per «Senza fine». Lo stesso numero dà sempre la stessa stanza: così ognuna si prova prima (prova.mjs) e quelle non superate non si usano (semi.js).
import { semina, libero, Mondo, BORDI } from './regole.js';
import { duello, LUOGHI, NEMICI } from './dati.js';
const { hypot, min, max, floor } = Math;
export const COSTO = { fante: 1, scudo: 1.7, arciere: 1.5, lancia: 1.8, insegna: 1.6, corazza: 2.3, bomba: 1.8, ombra: 2.2 };
const DA = { fante: 0, scudo: 1, arciere: 2, lancia: 4, insegna: 6, bomba: 8, corazza: 9, ombra: 11 };
const COSE = [['roccia', 'bambu', 'tronco'], ['pozzo', 'legna', 'carro'], ['lanterna', 'roccia', 'muretto'], ['botte', 'botte', 'cassa'], ['colonna', 'braciere', 'paravento']];
export const OGNI = 7, SEMI = 24, FONDO = 49; // ogni quante stanze un duello; quante stanze diverse per ogni passo; da qui in poi non cresce più
export const zona = n => floor(n / OGNI) % 5;
function ostacoli(r, z) { // disposizioni simmetriche o a zigzag, sempre con larghi passaggi
  const [a, b, c] = COSE[z], T = (k, x, y, q) => ({ k, x, y, r: q }), R = (k, x, y, w, h) => ({ k, x, y, w, h }), q = a === 'lanterna' || a === 'colonna' ? 16 : 24, y = 170 + r.int(0, 90), h = c === 'paravento' ? 18 : c === 'tronco' || c === 'muretto' ? 25 : 40;
  return [() => [], () => [T(a, 95, y, q), T(a, 245, y, q)], () => [T(b, 170, y + 10, 25)], () => [R(c, 0, y, 105, h), R(c, 235, y, 105, h)], () => [R(c, 130, y, 80, h)], () => [T(a, 80, 160, q), T(a, 260, 160, q), T(a, 80, 300, q), T(a, 260, 300, q)], () => [R(c, 30, 170, 95, h), R(c, 215, 285, 95, h)], () => [T(b, 80, y, 22), R(c, 200, y + 40, 90, h)]][r.int(0, 7)]();
}
export function genera(n, seme) {
  while (n >= FONDO + OGNI) n -= OGNI; const z = zona(n), foga = min(1.5, n / 35); if (n % OGNI === OGNI - 1) { const G = LUOGHI[z]; return { ...duello(G.capo), foga, titolo: G.capo === 'shino' ? 'Shino e Ren' : NEMICI[G.capo].n }; }
  const r0 = semina(seme * 7919 + n * 104729 + 17), r = Object.assign(() => r0(), { int: (a, b) => a + floor(r0() * (b - a + 1)), pick: L => L[floor(r0() * L.length)] });
  for (let volta = 0; ; volta++) {
    const O = ostacoli(r, z), K = Object.keys(COSTO).filter(k => DA[k] <= n), tema = r.pick(K), L = []; let s = 2.6 + n * .3 + r() * .8; while (s > .7 && L.length < 11) { let k = r() < .35 ? tema : r.pick(K); if (COSTO[k] > s + .3) k = 'fante'; if (k === 'insegna' && L.includes('insegna')) k = 'fante'; if (L.filter(x => x === k).length > 2 && k !== 'fante') k = 'fante'; L.push(k); s -= COSTO[k]; }
    if (L.every(k => k === 'insegna')) L.push('fante'); const prima = min(L.length, 3 + floor(n / 9)), posti = [], ok = (x, y) => libero(O, x, y, 19) && posti.every(p => hypot(p[0] - x, p[1] - y) > 44) && hypot(x - 170, y - 410) > 150;
    L.sort((a, b) => (b === 'insegna') - (a === 'insegna')); for (const k of L.slice(0, prima)) for (let i = 0; i < 60; i++) { const x = r.int(26, 314), y = r.int(30, 330); if (ok(x, y)) { posti.push([x, y, k]); break; } }
    if (posti.length < prima) continue; const st = { o: O, n: posti.map(([x, y, k]) => [k, x, y]), r: [], attesa: 1, foga }, B = BORDI.filter(([x, y]) => libero(O, x, y, 16)); const M = new Mondo({ stanza: { o: O, n: [] } }); // tutti devono poter arrivare
    if (st.n.some(([, x, y]) => M.campo[floor(y / 17) * 20 + floor(x / 17)] > 1e5) && volta < 30) continue;
    for (let i = prima; i < L.length; i += 3) { const V = B.slice(), W = []; for (const k of L.slice(i, i + 3)) { const b = V.splice(floor(r() * V.length), 1)[0]; W.push([k, b[0], b[1]]); } st.r.push(W); } return st;
  }
}
