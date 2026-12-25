// Regole del Go per la pagina. Casella i = y * n + x. 1 = nero, 2 = bianco.
export const LETT = 'ABCDEFGHJKLMNOPQRST';
export class Go {
  constructor(n, pos) { this.n = n; this.b = new Uint8Array(n * n); this.H = []; this.pres = [0, 0, 0]; this.st = []; if (pos) this.metti(pos); this.st.push(this.fir()); }
  // pos: righe di testo con X (nero), O (bianco), . (vuoto); gli spazi non contano
  metti(pos) { [...pos.replace(/[^XO.]/g, '')].forEach((c, i) => { this.b[i] = c === 'X' ? 1 : c === 'O' ? 2 : 0; }); }
  fir() { return String.fromCharCode(...this.b); } testo() { return [...this.b].map(c => '.XO'[c]).join(''); }
  vicini(i) { const n = this.n, x = i % n, L = []; if (x) L.push(i - 1); if (x < n - 1) L.push(i + 1); if (i >= n) L.push(i - n); if (i < n * n - n) L.push(i + n); return L; }
  gruppo(i) { const c = this.b[i], P = [i], V = new Set(P), R = new Set(); while (P.length) for (const q of this.vicini(P.pop())) if (!this.b[q]) R.add(q); else if (this.b[q] === c && !V.has(q)) { V.add(q); P.push(q); } return { P: [...V], R: [...R] }; }
  // prova una mossa senza farla: null se vietata, altrimenti { b, pr } con i prigionieri
  prova(i, c) { if (this.b[i]) { this.perche = 'occupata'; return null; } const g = Object.assign(Object.create(Go.prototype), { n: this.n, b: this.b.slice() }), pr = []; g.b[i] = c; for (const q of this.vicini(i)) if (g.b[q] === 3 - c) { const z = g.gruppo(q); if (!z.R.length) for (const p of z.P) { g.b[p] = 0; pr.push(p); } } if (!pr.length && !g.gruppo(i).R.length) { this.perche = 'suicidio'; return null; } if (this.st.includes(g.fir())) { this.perche = 'ko'; return null; } return { b: g.b, pr }; }
  fa(i, c) { if (i < 0) { this.H.push([-1, c]); this.st.push(this.fir()); return []; } const r = this.prova(i, c); if (!r) return null; this.b = r.b; this.pres[c] += r.pr.length; this.H.push([i, c]); this.st.push(this.fir()); return r.pr; }
  nome(i) { return i < 0 ? 'passa' : LETT[i % this.n] + (this.n - Math.floor(i / this.n)); }
  // conteggio, date le pietre morte: { chi[i]: 1, 2 o 0 (neutro), cinese: [n, b], giapponese: [n, b] }
  conta(morte = []) { const N = this.n * this.n, M = new Set(morte), b = this.b.map((c, i) => M.has(i) ? 0 : c), chi = new Uint8Array(N), V = new Uint8Array(N), G = Object.assign(Object.create(Go.prototype), { n: this.n, b }); for (let i = 0; i < N; i++) { if (b[i]) { chi[i] = b[i]; continue; } if (V[i]) continue; const P = [i], Z = [i]; V[i] = 1; let m = 0; while (P.length) for (const q of G.vicini(P.pop())) if (b[q]) m |= b[q]; else if (!V[q]) { V[q] = 1; P.push(q); Z.push(q); } if (m === 1 || m === 2) for (const z of Z) chi[z] = m; } const cin = [0, 0], gia = [this.pres[1], this.pres[2]]; for (let i = 0; i < N; i++) if (chi[i]) { cin[chi[i] - 1]++; if (!b[i]) gia[chi[i] - 1]++; if (M.has(i)) gia[2 - this.b[i]]++; } return { chi, cinese: cin, giapponese: gia }; }
}
// ---- il motore lavora fuori dalla pagina
let lav, nid = 0, qui = null; const att = new Map();
export function pensaGo(q) { return new Promise(ok => { if (lav === undefined) { try { lav = new Worker(new URL('./gopensa.js', import.meta.url), { type: 'module' }); lav.onmessage = e => { att.get(e.data.id)?.[0](e.data.r); att.delete(e.data.id); }; lav.onerror = e => { e.preventDefault?.(); lav = null; for (const [f, q] of att.values()) interno(q).then(f); att.clear(); }; } catch { lav = null; } } if (!lav) return interno(q).then(ok); const id = ++nid; att.set(id, [ok, q]); lav.postMessage({ ...q, id }); }); }
const interno = async q => { qui ||= await import('./gopensa.js'); return qui.esegui({ ...q, ms: Math.min(q.ms || 300, 300) }); };
