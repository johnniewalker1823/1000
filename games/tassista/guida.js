// La corsa: dove va il taxi, che cosa si sceglie agli incroci, quanto ci si è allontanati. Senza disegno.
import { giro } from './mappa.js';
const { min, max, abs, hypot } = Math;
export const VEL = { svelto: 15, piano: 4.5 };
export class Guida {
  constructor(C, z, s, o = {}) { Object.assign(this, { C, z, s, v: 0, va: false, piano: false, scelta: [], strada: [[z, s, 0]], km: 0, ferma: !!o.ferma, attende: 0 }); const p = C.punto(z, s); this.x = p.x; this.y = p.y; this.a = p.a; }
  get e() { return this.z >> 1; }
  // da dove si è nel verso del capo a
  get luogo() { return { e: this.e, s: this.z & 1 ? this.C.len[this.e] - this.s : this.s }; }
  // la strada che si prende da sé tirando dritto, oppure null se non è chiara
  dritta(z) {
    const C = this.C, U = C.uscite(z); if (U.length < 2) return U[0] ?? null; const L = U.map(o => [o, abs(C.curva(z, o)) - (C.nm[o >> 1] && C.nm[o >> 1] === C.nm[z >> 1] ? .3 : 0)]).sort((a, b) => a[1] - b[1]);
    return L[0][1] < .8 && L[1][1] - L[0][1] > .22 ? L[0][0] : null;
  }
  prossimo() { const U = this.C.uscite(this.z); if (this.scelta.length) { if (U.includes(this.scelta[0])) return this.scelta[0]; this.scelta = []; } if (U.length === 1) return U[0]; return this.ferma ? null : this.dritta(this.z); }
  // si tocca una strada che si vede: il taxi ci va, se si può. Torna 'ok', 'dritto', 'no' (non ci si arriva da qui) o null
  tocca(x, y, raggio = 130) {
    const C = this.C, q = C.accanto(x, y, 13, e => C.ver[e]); if (!q) { const p = C.accanto(x, y, 9); return p ? 'pedoni' : null; }
    if (q.e === this.e) { const l = this.luogo.s, av = this.z & 1 ? q.s < l : q.s > l; if (!av) return 'dietro'; this.scelta = []; this.va = true; return 'dritto'; }
    // ricerca breve sugli archi, dal punto in cui si è
    const D = new Map([[this.z, C.len[this.e] - this.s]]), P = new Map(), Q = [[C.len[this.e] - this.s, this.z]], fatti = new Set(); let fine = null, m = 1e9;
    while (Q.length) { Q.sort((a, b) => b[0] - a[0]); const [d, z] = Q.pop(); if (fatti.has(z) || d > raggio * 2.4 || d > m) continue; fatti.add(z); for (const o of C.uscite(z)) { if (o === (z ^ 1)) continue; const L = C.len[o >> 1], g = abs(C.curva(z, o)) * 4; if (o >> 1 === q.e) { const f = d + g + (o & 1 ? L - q.s : q.s); if (f < m) { m = f; fine = [o, z]; } } if (d + g + L < (D.get(o) ?? 1e9)) { D.set(o, d + g + L); P.set(o, z); Q.push([d + g + L, o]); } } }
    if (!fine || m > raggio * 2.4) return 'no'; const S = [fine[0]]; let z = fine[1]; while (z !== this.z && S.length < 60) { S.unshift(z); z = P.get(z); } this.scelta = S; this.va = true; return 'ok';
  }
  inverti() { if (!this.C.puo(this.z ^ 1)) return false; const L = this.C.len[this.e]; this.z ^= 1; this.s = L - this.s; this.v = 0; this.scelta = []; this.strada.push([this.z, this.s, this.km]); return true; }
  // torna 'incrocio' quando si ferma in attesa di una scelta
  passo(dt) {
    const C = this.C; let ev = null; dt = min(dt, .06); const L = C.len[this.e], resta = L - this.s, pr = this.prossimo(); let vm = this.va ? (this.piano ? VEL.piano : VEL.svelto * [1.25, 1.2, 1.12, 1.05, 1, .9, .8, .7][C.cl[this.e]]) : 0;
    if (this.va) { if (pr === null) vm = min(vm, max(.8, (resta - 6) * 1.1)); else { const c = abs(C.curva(this.z, pr)); if (c > .4) vm = min(vm, max(4.6, 4.6 + (resta - 4) * .8)); } }
    this.v += Math.max(-24 * dt, min(9 * dt, vm - this.v)); if (this.v < .05 && !this.va) this.v = 0; let d = this.v * dt;
    if (pr === null && this.va && resta <= 6.5) { this.v = 0; d = 0; if (!this.attende) { this.attende = 1; ev = 'incrocio'; } } else if (pr !== null) this.attende = 0;
    this.s += d; this.km += d;
    let k = 0; while (this.s >= C.len[this.e] && k++ < 8) { const o = this.scelta.length ? this.prossimo() : k > 1 ? this.prossimo() : pr; if (o === null) { this.s = C.len[this.e] - .01; break; } this.s -= C.len[this.e]; this.z = o; if (this.scelta[0] === o) this.scelta.shift(); this.strada.push([o, 0, this.km]); ev = 'gira'; }
    // la macchina taglia dolcemente le curve: segue un punto un po' più avanti
    const p = C.punto(this.z, this.s), la = this.davanti(5), ta = Math.atan2(la.y - p.y, la.x - p.x) || p.a; const lato = C.ver[this.e] === 3 ? min(2.4, 1.5 + .1 * (7 - C.cl[this.e])) : 0, tx = p.x - Math.sin(ta) * lato, ty = p.y + Math.cos(ta) * lato, f = 1 - Math.exp(-dt * 7);
    this.x += (tx - this.x) * f; this.y += (ty - this.y) * f; if (hypot(tx - this.x, ty - this.y) > 25) { this.x = tx; this.y = ty; } this.a += giro(ta - this.a) * (1 - Math.exp(-dt * (this.v > .3 ? 5 : 3))); return ev;
  }
  davanti(m) { const C = this.C; let z = this.z, s = this.s + m, i = 0, S = this.scelta.slice(); while (s > C.len[z >> 1] && i++ < 12) { const o = S.length ? S.shift() : C.uscite(z).length === 1 ? C.uscite(z)[0] : this.ferma ? null : this.dritta(z); if (o === null || o === undefined) { s = C.len[z >> 1]; break; } s -= C.len[z >> 1]; z = o; } return C.punto(z, s); }
}
// il primo punto in cui ci si è allontanati dalla strada buona: { i, z, buono, preso }
export function errore(C, strada, meta, D) {
  for (let i = 1; i < strada.length; i++) { const z = strada[i - 1][0], o = strada[i][0]; if (o === (z ^ 1)) continue; const m = C.migliore(z, D); if (!m || m[0] === o) continue; const suo = D.get(o) ?? 1e9; if (z >> 1 === meta.e) continue; if (suo - (D.get(m[0]) ?? 0) > 90 || suo > m[1] + 90) return { i, z, buono: m[0], preso: o }; } return null;
}
// le strade percorse, senza ripetizioni
export const percorse = strada => [...new Set(strada.map(x => x[0] >> 1))];
// spiegazione a parole di un percorso, come la darebbe una persona
const ORD = ['', 'prima', 'seconda', 'terza', 'quarta', 'quinta', 'sesta', 'settima', 'ottava'];
export function spiega(C, archi, meta, dest) {
  const P = [], nome = z => C.via(z >> 1), lato = c => c > 0 ? 'destra' : 'sinistra'; let k = 0; const via0 = nome(archi.find(z => nome(z)) ?? archi[0]); if (archi.length > 1 && archi[1] === (archi[0] ^ 1)) { P.push('Per prima cosa girati: devi andare dall’altra parte.'); archi = archi.slice(1); } if (via0) P.push(`Parti su ${via0}.`);
  let cont = { destra: 0, sinistra: 0 }, su = nome(archi[0]), tratto = 0;
  for (let i = 0; i < archi.length - 1; i++) {
    const z = archi[i], o = archi[i + 1], c = C.curva(z, o), U = C.uscite(z); tratto += C.len[z >> 1]; const altre = U.filter(u => u !== o), cambia = nome(o) && nome(o) !== su;
    if (abs(c) > .62 && (U.length > 1 || abs(c) > 1)) { const l = lato(c), stessi = U.filter(u => abs(C.curva(z, u)) > .62 && lato(C.curva(z, u)) === l).length; if (U.length > 1) { const n = cont[l] + 1, come = tratto < 25 ? `Subito a ${l}` : n < 9 ? `La ${ORD[n]} a ${l}` : `Vai avanti a lungo, poi a ${l}`; P.push(come + (nome(o) ? `: ${nome(o)}.` : '.')); cont = { destra: 0, sinistra: 0 }; su = nome(o) || su; tratto = 0; continue; } }
    else if (cambia && abs(c) <= .62) { let l = 0, j = i + 1, torna = false; for (; j < archi.length && l < 160; j++) { if (nome(archi[j]) === su) { torna = true; break; } if (j < archi.length - 1 && abs(C.curva(archi[j], archi[j + 1])) > .62) break; l += C.len[archi[j] >> 1]; } if (torna) continue;  P.push(tratto > 60 ? `Sempre dritto: la strada diventa ${nome(o)}.` : `Dritto, su ${nome(o)}.`); su = nome(o); cont = { destra: 0, sinistra: 0 }; tratto = 0; continue; }
    const visti = new Set(); for (const u of altre) { const d = C.curva(z, u); if (abs(d) > .62) visti.add(lato(d)); } for (const l of visti) cont[l]++;
  }
  P.push(`${dest} è su ${C.via(meta.e) || 'questa strada'}${meta.lato ? `, sulla ${meta.lato}` : ''}.`); return P;
}
