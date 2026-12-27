// Regole degli scacchi cinesi e valutazione della posizione.
// Fonti lette: en.wikipedia.org/wiki/Xiangqi (mosse, fiume, palazzo, generali, stallo, scacco e caccia perpetui); regole asiatiche della caccia come le applica Fairy-Stockfish (github.com/fairy-stockfish), che dà anche i conteggi di prova delle mosse.
import { Ricerca, rnd32, MATTO } from './ricerca.js';
export * from './ricerca.js';
export const SOL = 1, CON = 2, ELE = 3, CAV = 4, CAN = 5, CAR = 6, GEN = 7, FUORI = 99;
export const LET = '.PABNCRK', VAL = [0, 100, 200, 205, 420, 460, 950, 0];
export const INIZIO = 'rnbakabnr/9/1c5c1/p1p1p1p1p/9/9/P1P1P1P1P/1C5C1/9/RNBAKABNR w';
// punti: riga * 16 + colonna, con un bordo di guardia tutto attorno
export const P = (x, y) => (y + 2) * 16 + x + 3, px = s => (s & 15) - 3, py = s => (s >> 4) - 2, nome = s => 'abcdefghi'[px(s)] + (10 - py(s)), leggiP = t => P('abcdefghi'.indexOf(t[0]), 10 - +t.slice(1));
export const PUNTI = []; for (let y = 0; y < 10; y++) for (let x = 0; x < 9; x++) PUNTI.push(P(x, y));
export const da = m => m & 255, a = m => m >> 8 & 255, mossa = (f, t) => f | t << 8;
const ORT = [-16, 1, 16, -1], DIA = [-17, -15, 17, 15], dentro = new Uint8Array(256), pal = new Uint8Array(256); for (const s of PUNTI) { dentro[s] = 1; if (px(s) > 2 && px(s) < 6 && (py(s) < 3 || py(s) > 6)) pal[s] = 1; }
export const palazzo = s => !!pal[s], oltre = (s, w) => w > 0 ? py(s) < 5 : py(s) > 4;
const rn = rnd32(987654321), Z1 = Array.from({ length: 16 }, () => Int32Array.from({ length: 256 }, rn)), Z2 = Array.from({ length: 16 }, () => Int32Array.from({ length: 256 }, rn)), ZT = [rn(), rn()];
// valore del posto, visto dal rosso (riga 9 = la propria base)
const PST = Array.from({ length: 8 }, () => new Int16Array(256)); for (const s of PUNTI) {
  const x = px(s), y = py(s), c = 4 - Math.abs(x - 4), av = 9 - y;
  PST[SOL][s] = av < 5 ? (av === 4 ? 12 : 0) + (x === 4 ? 16 : x === 2 || x === 6 ? 6 : 0) : av === 9 ? 10 + c * 6 : 82 + c * 17 + (av === 7 ? 22 : av === 8 ? 18 : av === 6 ? 14 : 0) + (av > 6 && c > 2 ? 26 : 0);
  PST[CAV][s] = c * 7 + Math.min(av, 7) * 6 - 30 + (av > 5 && av < 9 ? 10 : 0) - (av === 9 ? 18 : 0) + ((x === 2 || x === 6) && av === 8 ? 26 : 0) - (av === 1 && x === 4 ? 34 : 0) - (x === 0 || x === 8 ? 12 : 0) - (av === 0 ? 8 : 0);
  PST[CAN][s] = (x === 4 && av > 1 && av < 7 ? 18 : 0) + (av === 2 ? 8 : 0) + (av === 9 ? 10 + (4 - c) * 6 : 0) + (av === 0 ? 4 : 0) + (av > 6 && av < 9 ? -6 : 0) + ((x === 3 || x === 5) && av > 1 ? 4 : 0);
  PST[CAR][s] = (av === 0 ? -14 : 0) + (av > 3 ? 12 : 0) + (av > 6 ? 8 : 0) + (x === 3 || x === 5 ? 12 : x === 4 ? 10 : x === 0 || x === 8 ? -6 : 2);
  PST[CON][s] = av === 1 ? 8 : av === 2 ? -8 : 0; PST[ELE][s] = x === 4 ? 12 : x === 0 || x === 8 ? -10 : av === 4 ? -4 : 0; PST[GEN][s] = av === 0 ? x === 4 ? 8 : 0 : av === 1 ? -22 : -44;
}
const RICETTE = { 1: [[[7, 6, 6], [7, 2, 3]], [[7, 5, 5, 2], [7, 2, 2, 3]], [[7, 4, 5], [7, 2, 2, 3]], [[7, 6], [7, 2, 6]], [[7, 1, 1, 4], [7, 3, 2]], [[7, 4, 6], [7, 2, 2, 3, 6]]], 2: [[[7, 6, 6], [7, 2, 3, 3]], [[7, 6, 4], [7, 2, 2, 4]], [[7, 6, 5], [7, 2, 2, 4]], [[7, 4, 5, 2], [7, 2, 2, 3]], [[7, 4, 4, 1], [7, 2, 2, 3]], [[7, 5, 1, 1], [7, 2, 2]], [[7, 6, 1], [7, 2, 2, 5]]], 3: [[[7, 6, 4], [7, 2, 2, 3, 4]], [[7, 4, 5, 2], [7, 2, 2, 3, 3]], [[7, 6, 5], [7, 2, 2, 3, 3, 4]], [[7, 4, 4, 1], [7, 2, 2, 3, 3]], [[7, 5, 1, 1, 2], [7, 2, 2, 3]], [[7, 6, 1, 1], [7, 2, 2, 5, 3]]] };
RICETTE[4] = RICETTE[3]; for (const k in RICETTE) RICETTE[k] = RICETTE[k].map(([rosso, nero]) => ({ rosso, nero }));
export class Motore extends Ricerca {
  constructor(fen = INIZIO) { super(); this.stalloVince = true; this.b = new Int8Array(256); this.set(fen); }
  set(fen) { const b = this.b; b.fill(FUORI); for (const s of PUNTI) b[s] = 0; const [p, t] = fen.split(' '); p.split('/').forEach((r, y) => { let x = 0; for (const q of r) if (q >= '1' && q <= '9') x += +q; else { const k = '.pabncrk'.indexOf(q.toLowerCase().replace('e', 'b').replace('h', 'n')); b[P(x++, y)] = q === q.toUpperCase() ? k : -k; } }); this.t = t === 'b' ? -1 : 1; this.H = []; this.conta(); return this; }
  fen() { const R = []; for (let y = 0; y < 10; y++) { let o = '', v = 0; for (let x = 0; x < 9; x++) { const p = this.b[P(x, y)]; if (!p) { v++; continue; } o += (v || '') + (p > 0 ? LET[p] : LET[-p].toLowerCase()); v = 0; } R.push(o + (v || '')); } return R.join('/') + (this.t > 0 ? ' w' : ' b'); }
  conta() { this.h1 = this.t > 0 ? 0 : ZT[0]; this.h2 = this.t > 0 ? 0 : ZT[1]; this.v = 0; this.grossi = [0, 0]; this.K = [0, 0]; for (const s of PUNTI) if (this.b[s]) this.metti(this.b[s], s, 1); }
  metti(p, s, v) { const k = p > 0 ? p : -p, i = p > 0 ? k : k + 8; this.h1 ^= Z1[i][s]; this.h2 ^= Z2[i][s]; this.v += (p > 0 ? v : -v) * (VAL[k] + PST[k][p > 0 ? s : 222 - s]); if (k === GEN) { if (v > 0) this.K[p > 0 ? 0 : 1] = s; } else if (k > 3) this.grossi[p > 0 ? 0 : 1] += v; }
  // il punto s è sotto tiro del colore w? (come per un generale: conta anche il generale di fronte)
  attaccata(s, w) {
    if (!s) return false; const b = this.b; for (let i = 0; i < 4; i++) { const d = ORT[i]; let t = s + d, n = 0; while (b[t] !== FUORI) { const p = b[t] * w; if (p) { if (!n) { if (p === CAR || p === GEN && (d === 16 || d === -16)) return true; if (p === SOL && t === s + d && (d === 16 * w || (d === 1 || d === -1) && oltre(t, w))) return true; n = 1; } else { if (p === CAN) return true; break; } } t += d; } }
    for (let i = 0; i < 4; i++) { const d = DIA[i], l = s + d; if (b[l] !== 0) continue; const dx = d === -15 || d === 17 ? 1 : -1, dy = d > 0 ? 16 : -16; if (b[l + dx] * w === CAV || b[l + dy] * w === CAV) return true; } return false;
  }
  scacco(w = this.t) { return this.attaccata(this.K[w > 0 ? 0 : 1], -w); }
  // esercizi e problemi: la stessa posizione vista dall'altra parte, e le mosse scritte (h3e3)
  static get INIZIO() { return INIZIO; } // quali pezzi mettere in tavola per creare un problema di matto in n
  static ricette(n) { return RICETTE[n]; }
  static get VUOTA() { return '9/9/9/9/9/9/9/9/9/9 w'; } static specchio(s) { return 222 - s; } get RE_() { return GEN; }
  static capovolgi(f) { const [p, t] = f.split(' '); return p.split('/').reverse().map(r => [...r].reverse().map(q => q === q.toUpperCase() ? q.toLowerCase() : q.toUpperCase()).join('')).join('/') + (t === 'w' ? ' b' : ' w'); }
  scrivi(m) { return nome(da(m)) + nome(a(m)); } leggi(t) { const q = /^([a-i]\d+)([a-i]\d+)$/.exec(t); return q ? mossa(leggiP(q[1]), leggiP(q[2])) : 0; } punto(t) { return leggiP(t); } nomeP(s) { return nome(s); }
  // punti dove un pezzo del rosso può trovarsi
  posti(k) { return PUNTI.filter(s => k === GEN || k === CON ? pal[s] && py(s) > 6 && (k === GEN || (px(s) === 4) === (py(s) === 8)) : k === ELE ? ((py(s) === 9 || py(s) === 5) && (px(s) === 2 || px(s) === 6) || py(s) === 7 && px(s) % 4 === 0) : k === SOL ? py(s) < 7 && !(py(s) > 4 && px(s) % 2) : true); }
  *pezzi() { for (const s of PUNTI) if (this.b[s]) yield s; }
  togli(s) { const p = this.b[s]; if (!p) return; this.metti(p, s, -1); this.b[s] = 0; } rimetti(p, s) { this.b[s] = p; this.metti(p, s, 1); }
  // punti raggiungibili dal pezzo in s; cb(t, presa)
  dove(s, cb) {
    const b = this.b, p = b[s], w = p > 0 ? 1 : -1, k = p * w, pr = t => { const q = b[t]; if (q !== FUORI && q * w <= 0) cb(t, q); };
    if (k === SOL) { pr(s - 16 * w); if (oltre(s, w)) { pr(s - 1); pr(s + 1); } } else if (k === CON) { for (const d of DIA) if (pal[s + d]) pr(s + d); } else if (k === GEN) { for (const d of ORT) if (pal[s + d]) pr(s + d); } else if (k === ELE) { for (const d of DIA) if (b[s + d] === 0 && dentro[s + 2 * d] && !oltre(s + 2 * d, w)) pr(s + 2 * d); }
    else if (k === CAV) { for (const d of ORT) if (b[s + d] === 0) { const l = d === 1 || d === -1 ? 16 : 1; pr(s + 2 * d + l); pr(s + 2 * d - l); } }
    else for (const d of ORT) { let t = s + d; while (b[t] === 0) { cb(t, 0); t += d; } if (b[t] === FUORI) continue; if (k === CAR) { if (b[t] * w < 0) cb(t, b[t]); } else { t += d; while (b[t] === 0) t += d; if (b[t] !== FUORI && b[t] * w < 0) cb(t, b[t]); } }
  }
  genera(solo) { const M = [], b = this.b, w = this.t; for (let i = 0; i < 90; i++) { const s = PUNTI[i]; if (b[s] * w > 0) this.dove(s, (t, q) => { if (q || !solo) M.push(s | t << 8); }); } return M; }
  fa(m) { const b = this.b, f = m & 255, t = m >> 8 & 255, p = b[f], x = b[t]; this.H.push({ m, x, h1: this.h1, h2: this.h2, v: this.v, sc: undefined }); if (x) this.metti(x, t, -1); this.metti(p, f, -1); this.metti(p, t, 1); b[f] = 0; b[t] = p; this.h1 ^= ZT[0]; this.h2 ^= ZT[1]; const w = this.t; this.t = -w; if (this.attaccata(this.K[w > 0 ? 0 : 1], -w)) { this.disfa(); return false; } return true; }
  disfa() { const z = this.H.pop(), b = this.b, f = z.m & 255, t = z.m >> 8 & 255, p = b[t]; b[f] = p; b[t] = z.x; this.t = -this.t; if (z.x) { const k = z.x > 0 ? z.x : -z.x; if (k > 3 && k < 7) this.grossi[z.x > 0 ? 0 : 1]++; if (k === GEN) this.K[z.x > 0 ? 0 : 1] = t; } if (p === GEN) this.K[0] = f; else if (p === -GEN) this.K[1] = f; this.h1 = z.h1; this.h2 = z.h2; this.v = z.v; }
  passa() { this.H.push({ m: 0, x: 0, h1: this.h1, h2: this.h2, v: this.v, sc: false, nulla: 1 }); this.t = -this.t; this.h1 ^= ZT[0]; this.h2 ^= ZT[1]; } ripassa() { const z = this.H.pop(); this.t = -this.t; this.h1 = z.h1; this.h2 = z.h2; }
  reale(x) { return x === GEN || x === -GEN; } puoPassare() { return this.grossi[this.t > 0 ? 0 : 1] > 0; }
  peso(m) { const x = this.b[m >> 8 & 255]; if (!x) return 0; const p = this.b[m & 255]; return VAL[x > 0 ? x : -x] * 16 - (VAL[p > 0 ? p : -p] >> 2) + 9000; }
  via(m) { return m & 65535; } guadagno(m) { const x = this.b[m >> 8 & 255], k = x > 0 ? x : -x; return VAL[k] + (k === SOL ? 90 : 0); }
  // posizione tornata: 1 pari, 2 perde chi ha appena mosso, 3 perde chi muove adesso (scacchi senza fine)
  rip(ply) { const H = this.H, n = H.length; let io = true, lui = true; for (let i = n - 1; i >= 0 && n - i < 60; i--) { const z = H[i]; if (z.x || z.nulla) return 0; const mia = (n - i) % 2 === 1; if (z.sc === undefined) z.sc = this.scaccoDopo(i); if (mia) { if (!z.sc) lui = false; } else { if (!z.sc) io = false; if (z.h1 === this.h1 && z.h2 === this.h2) return lui && !io ? 2 : io && !lui ? 3 : 1; } } void ply; return 0; }
  // la mossa numero i della storia dava scacco? si torna indietro a guardare
  scaccoDopo(i) { const S = []; while (this.H.length > i + 1) { S.push(this.H[this.H.length - 1]); this.disfa(); } const r = this.scacco(); while (S.length) { const z = S.pop(); this.fa(z.m); this.H[this.H.length - 1].sc = z.sc; } return r; }
  valuta() {
    const b = this.b; let v = this.v, a0 = 0, a1 = 0, n0 = 0, n1 = 0; const k0 = this.K[0], k1 = this.K[1];
    for (let i = 0; i < 90; i++) {
      const s = PUNTI[i], p = b[s]; if (!p) continue; const w = p > 0 ? 1 : -1, k = p * w; if (k === CON || k === ELE) { if (w > 0) n0++; else n1++; continue; } if (k < CAV || k === GEN) continue;
      if (k === CAV) { let m = 0; for (let j = 0; j < 4; j++) if (b[s + ORT[j]] === 0) m++; v += w * (m * 9 - 24); const g = w > 0 ? k1 : k0, d = Math.abs((g & 15) - (s & 15)) + Math.abs((g >> 4) - (s >> 4)); if (d < 5) { if (w > 0) a0 += 1; else a1 += 1; } }
      else if (k === CAR) { let m = 0; for (let j = 0; j < 4; j++) { let t = s + ORT[j]; while (b[t] === 0) { m++; t += ORT[j]; } } v += w * (m * 4 - 30); if (w > 0 ? py(s) < 4 : py(s) > 5) { if (w > 0) a0 += 2; else a1 += 2; } }
      else { const g = w > 0 ? k1 : k0; if ((g & 15) === (s & 15)) { let n = 0; const d = g > s ? 16 : -16; for (let t = s + d; t !== g; t += d) if (b[t]) n++; if (!n) v += w * 95; else if (n === 2) v += w * 16; if (w > 0) a0++; else a1++; } else if (g >> 4 === s >> 4) { if (w > 0) a0++; else a1++; } }
    }
    // meno difensori attorno al generale, più pesa chi attacca
    v += a0 * (4 - n1) * 9 - a1 * (4 - n0) * 9 + (a0 > 2 ? 20 : 0) - (a1 > 2 ? 20 : 0); return (this.t > 0 ? v : -v) + 6;
  }
  // risposte che a chi comincia sfuggono: cannoni, cavalli all'indietro o di lato, carri da lontano
  nascosta(m) { const f = m & 255, t = m >> 8 & 255, k = Math.abs(this.b[f]), w = this.t; if (!this.b[t]) return false; const dy = ((t >> 4) - (f >> 4)) * -w, dx = Math.abs((t & 15) - (f & 15)); return k === CAN || k === CAV || k === ELE || k === CAR && (dy < 0 || dx + Math.abs(dy) > 3); }
  // ---- caccia: quali pezzi di chi muove adesso sono appena finiti sotto tiro, senza difesa. Né generale né soldati cacciano; il soldato che non ha passato il fiume non conta
  cacciati() {
    const z = this.H[this.H.length - 1]; if (!z || z.nulla) return []; const w = -this.t, f = z.m & 255, t = z.m >> 8 & 255, R = [], ora = this.minacce(w); this.disfa(); const prima = new Set(this.minacce(w).map(q => q[0] * 256 + q[1])); this.fa(z.m); const u = this.H[this.H.length - 2], fuggito = u && !u.nulla ? u.m >> 8 & 255 : -1;
    for (const [s, q] of ora) { if (prima.has((s === t ? f : s) * 256 + q) && !(s === t && q === fuggito)) continue; const k = Math.abs(this.b[s]), x = Math.abs(this.b[q]); if (x === k && this.tocca(q, s)) continue; if ((k === CAV || k === CAN) && x === CAR || (k === ELE || k === CON) && x > 3 || !this.difeso(s, q)) R.push(q); } return [...new Set(R)];
  }
  minacce(w) { const b = this.b, R = []; for (const s of PUNTI) { const k = b[s] * w; if (k <= 0 || k === SOL || k === GEN) continue; this.dove(s, (t, q) => { if (q && Math.abs(q) !== GEN && !(Math.abs(q) === SOL && !oltre(t, -w))) R.push([s, t]); }); } return R; }
  tocca(f, t) { let r = false; this.dove(f, x => { if (x === t) r = true; }); return r; }
  // se il pezzo in s prende in q, lo si può riprendere?
  difeso(s, q) { const t0 = this.t, w = this.b[s] > 0 ? 1 : -1; this.t = w; if (!this.fa(mossa(s, q))) { this.t = t0; return true; } let r = false; for (const m of this.genera(true)) if (a(m) === q && this.fa(m)) { r = true; this.disfa(); break; } this.disfa(); this.t = t0; return r; }
  // la posizione è tornata per la terza volta? { v: 1 perde chi ha appena mosso, -1 perde chi muove, 0 pari; come: 'scacchi' | 'caccia' | '' }
  perpetuo(n = 3) {
    const H = this.H, I = []; for (let i = H.length - 2; i >= 0; i -= 2) { if (H[i].x || H[i + 1].x || H[i].nulla) break; if (H[i].h1 === this.h1 && H[i].h2 === this.h2) I.push(i); } if (I.length < n - 1) return null; const i0 = I[n - 2], S = []; let sIo = true, sLui = true, cIo = null, cLui = null;
    // all'indietro lungo il giro: chi ha dato sempre scacco, e quali pezzi (seguiti mentre scappano) sono sempre stati inseguiti
    const segui = (C, m) => C && C.map(q => q === a(m) ? da(m) : q); while (H.length > i0) { const mia = S.length % 2 === 0, sc = this.scacco(), c = this.cacciati(), m = H[H.length - 1].m; if (mia) { if (!sc) sIo = false; cIo = cIo ? cIo.filter(q => c.includes(q)) : c; cLui = segui(cLui, m); } else { if (!sc) sLui = false; cLui = cLui ? cLui.filter(q => c.includes(q)) : c; cIo = segui(cIo, m); } S.push(m); this.disfa(); }
    while (S.length) this.fa(S.pop()); if (sIo || sLui) return sIo && sLui ? { v: 0, come: 'scacchi' } : { v: sIo ? 1 : -1, come: 'scacchi' }; const A = cIo?.length > 0, B = cLui?.length > 0; if (A || B) return A && B ? { v: 0, come: 'caccia' } : { v: A ? 1 : -1, come: 'caccia' }; return { v: 0, come: '' };
  }
  povera() { for (const s of PUNTI) { const k = Math.abs(this.b[s]); if (k === SOL && !(py(s) === (this.b[s] > 0 ? 0 : 9)) || k > 3 && k < 7) return false; } return true; }
  // mosse di fila senza prese né soldati avanzati
  calma() { let n = 0; for (let i = this.H.length - 1; i >= 0 && !this.H[i].x; i--) n++; return n; }
  // null se si continua; altrimenti { v: chi vince (1 rosso, -1 nero, 0 pari), come }
  esito() { const w = this.t; if (!this.haMosse()) return { v: -w, come: this.scacco() ? 'matto' : 'stallo' }; const p = this.perpetuo(); if (p) return { v: p.v * w, come: p.v ? p.come : 'ripetuta' }; if (this.povera()) return { v: 0, come: 'pochi' }; if (this.calma() >= 120) return { v: 0, come: 'calma' }; return null; }
}
export { MATTO as MATTO_ };
