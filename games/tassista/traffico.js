// La vita attorno al taxi: auto che rispettano strada, semafori e precedenze, furgoni in doppia fila, gente sulle strisce, vigili. Tutto messo dal gioco, su strade vere. Senza disegno.
import { giro } from './mappa.js';
const { min, max, abs, hypot, cos, sin, sqrt, floor, PI } = Math;
const TINTE = ['#d8dbe0', '#8e99a6', '#3c4654', '#b0413e', '#3f6fa8', '#e9e6dc', '#5f7f5a', '#22262e', '#c98a3a', '#7a5c86'];
export const QUANTE = { poco: 9, normale: 17, niente: 0 };
const caso = n => abs(sin(n * 91.3458 + 3.7) * 47453.5453) % 1;
export class Traffico {
  constructor(C, T, livello = 'poco', seme = 1) { Object.assign(this, { C, T, livello, n: QUANTE[livello] ?? 11, auto: [], pedoni: [], id: 1, u: seme % 2147483646 + 1, preso: new Map(), turno: new Map(), str: new Map(), t: 0, nv: 0, primo: true }); T.nuovoGiorno(seme, livello === 'normale' ? 2 : livello === 'niente' ? 0 : 1); this.seme = seme; }
  rnd() { return (this.u = this.u * 16807 % 2147483647) / 2147483647; }
  passo(dt, G, ora) {
    this.ora = ora; this.G = G; this.t += dt; if (!this.n || !(dt > 0)) return;
    this.nv -= dt; if (this.nv <= 0) { this.nv = .25; this.popola(G); }
    this.occupa(G); for (const a of this.auto) this.guida(a, dt); this.sciogli(dt); this.gente(dt);
  }
  // ---------- nascono lontano dagli occhi e spariscono quando sono lontane
  popola(G) {
    const { C, T } = this, c = cos(G.a), s = sin(G.a); this.auto = this.auto.filter(a => { const dx = a.x - G.x, dy = a.y - G.y, d = hypot(dx, dy), f = dx * c + dy * s; return !(d > 175 || f < -80 || a.via && !this.vista(f, -dx * s + dy * c) || a.vela > 1.4); });
    let giri = this.primo ? 60 : 5; while (this.auto.length < this.n && giri--) {
      const an = this.rnd() * 2 * PI, r = this.primo ? 30 + this.rnd() * 110 : 60 + this.rnd() * 90, x = G.x + cos(an) * r, y = G.y + sin(an) * r, dx = x - G.x, dy = y - G.y, f = dx * c + dy * s; if (!this.primo && (f < -70 || this.vista(f, -dx * s + dy * c))) continue;
      const q = C.accanto(x, y, 30, e => this.va(e)); if (!q) continue; const e = q.e, L = C.len[e]; let z = 2 * e + (this.rnd() < .5 ? 1 : 0); if (!C.puo(z)) z ^= 1; const S = min(L - 1, max(1, q.s)), si = z & 1 ? L - S : S; if (T.inIncrocio(e, S, 2)) continue; const p = C.punto(z, si); if (this.auto.some(a => hypot(a.x - p.x, a.y - p.y) < 16) || this.auto.reduce((t, a) => t + (a.v < 2 && hypot(a.x - p.x, a.y - p.y) < 45 ? 1 : 0), 0) > 1 || hypot(p.x - G.x, p.y - G.y) < 26) continue; if (T.furgoni(e).some(w => hypot(w.x - p.x, w.y - p.y) < 14)) continue;
      // chi nasce fuori vista non deve sbarrare la via al taxi stando fermo in curva: parte già in movimento
      const k = this.rnd(), pat = k < .07, a = { id: this.id++, A: [z], v: 6, tipo: pat ? 'pattuglia' : k < .2 ? 'furgone' : 'auto', col: pat ? '#24508f' : TINTE[floor(this.rnd() * TINTE.length)], l: k < .2 && !pat ? 2.5 : 2.1, h: k < .2 && !pat ? .98 : .88, fermo: 0, w: 0, gira: 0, fren: 0 }; this.strada(a, si); if (!a.P || a.P.length < 25) continue; this.posa(a); this.auto.push(a);
    }
    this.primo = false;
  }
  // la parte di strada che chi gioca può avere davanti agli occhi
  vista(f, l) { return f > -42 && f < 112 && abs(l) < 34 + max(0, f) * .5; }
  va(e) { const C = this.C; return C.ver[e] > 0 && C.cl[e] <= 5 && C.cl[e] > 0 && (C.ver[e] !== 3 || C.w[e] >= 5.2) && C.w[e] >= 3 && C.len[e] > 9; }
  // sceglie dove andare: sempre avanti, mai dove non si può, mai in un vicolo cieco
  strada(a, s) {
    const { C, T } = this; let l = -s; for (const z of a.A) l += C.len[z >> 1]; while (l < 230 && a.A.length < 26) { const z = a.A[a.A.length - 1], tutte = C.uscite(z).filter(o => o >> 1 !== z >> 1 && C.ver[o >> 1]), buone = tutte.filter(o => { const e = o >> 1; return e !== z >> 1 && C.ver[e] && C.cl[e] <= 5 && (C.ver[e] !== 3 || C.w[e] >= 4.8) && abs(C.curva(z, o)) < 2 && C.uscite(o).some(q => q >> 1 !== e && C.ver[q >> 1]); }), U = buone.length ? buone : tutte.filter(o => C.uscite(o).some(q => q >> 1 !== o >> 1)); if (!U.length) break; const pesi = U.map(o => (C.cl[o >> 1] < C.cl[z >> 1] ? 1.5 : 1) * (abs(C.curva(z, o)) < .5 ? 2.2 : 1) * (this.va(o >> 1) ? 1 : .25)); let r = this.rnd() * pesi.reduce((p, q) => p + q, 0), i = 0; while (i < U.length - 1 && (r -= pesi[i]) > 0) i++; a.A.push(U[i]); l += C.len[U[i] >> 1]; }
    a.P = T.tracciato(a.A, s); a.u = 0; a.inizio = []; a.P.forEach((p, i) => { a.inizio[p.k] ??= i; });
  }
  posa(a) { const P = a.P, i = max(0, min(P.length - 2, floor(a.u))), f = a.u - i, p = P[i], q = P[i + 1]; a.x = p.x + (q.x - p.x) * f; a.y = p.y + (q.y - p.y) * f; const an = p.a + giro(q.a - p.a) * f; a.gira = giro(an - (a.a ?? an)); a.a = an; a.k = p.k; a.s = p.s + (q.k === p.k ? (q.s - p.s) * f : f); }
  // ---------- incroci: passano insieme solo quelli che non si tagliano la strada; il taxi ha sempre la precedenza
  occupa(G) {
    const { C, T } = this; for (const [n, L] of this.preso) { const q = T.nodo(n), M = L.filter(o => { const a = o.a; if (a.via2) return false; const i = a.A.indexOf(o.o), d = hypot(a.x - q.x, a.y - q.y); if (!this.auto.includes(a) || i < 0) return false; if (a.k >= i) return d < q.zona + 3.2; return a.k >= i - 4 && !((a.v < .15 && a.perche || a.perche === 'rosso') && d > q.zona + 1.5); }); if (M.length) this.preso.set(n, M); else this.preso.delete(n); }
    for (const [n, a] of this.turno) if (!this.auto.includes(a) || a.perche !== 'incrocio' || (a.turno_ = (a.turno_ || 0) + 1 / 30) > 14) { this.turno.delete(n); a.turno_ = 0; }
    this.taxiN = -1; if (abs(G.v) > .15 || T.inIncrocio(G.e, G.luogo.s)) { const n = C.al(G.z), m = C.da(G.z), L = C.len[G.e] - G.s, q = T.nodo(n), p = T.nodo(m); if (q.incrocio && L < q.zona + 8 + G.v * 2.4) this.taxiN = n; else if (p.incrocio && G.s < p.zona + 3) this.taxiN = m; }
    // cortesia: a chi aspetta da un po' davanti a un incrocio si lascia il passo, ma non per sempre
    if (this.taxiN < 0) { const n = C.al(G.z), q = T.nodo(n), R = T.arresti(G.z).find(r => r.t === 0); if (q.incrocio && C.len[G.e] - G.s < T.soglia(G.z) + 7 && !(R && T.luce(R.n, R.f, this.ora)[0] !== 'v')) { this.cort = (this.cort || 0) + 1 / 30; if (this.cort > 7) this.taxiN = n; if (this.cort > 19) this.cort = -6; } else this.cort = 0; } else if (abs(G.v) > 1) this.cort = 0;
  }
  // chi va da z a o e chi va da z2 a o2 si tagliano la strada?
  taglia(z, o, z2, o2) { const C = this.C; if (z === z2) return false; if (o === o2 || abs(C.curva(z, o)) > 2) return true; const op = C.da(z2 ^ 1) === C.al(z) && abs(C.curva(z, z2 ^ 1)) < .7; if (op && C.curva(z, o) > -.6 && (o2 === undefined || C.curva(z2, o2) > -.6)) return false; return true; }
  // gli incroci attaccati fra loro si prendono tutti insieme, così nessuno resta fermo in mezzo
  catena(A, k, lungo) { const { C, T } = this, R = []; for (let i = k; i + 1 < A.length && R.length < 5; i++) { const n = C.al(A[i]), q = T.nodo(n); R.push({ n, z: A[i], o: A[i + 1], zona: q.zona, inc: q.incrocio }); let j = i + 1, l = C.len[A[j] >> 1]; const m = T.nodo(C.al(A[j])); if (!m.incrocio && l > 16) break; if (l - q.zona - m.zona > lungo * 2 + 2.6) break; } while (R.length > 1 && !R[R.length - 1].inc) R.pop(); return R; }
  // due vie sono allo stesso livello se si arriva dall'una all'altra in pochi passi: se si incrociano senza toccarsi una passa sopra
  piani(z, w) { const e = z >> 1, f = w >> 1; if (e === f) return true; const M = this.vic ||= new Map(); let S = M.get(e); if (!S) { const C = this.C; S = new Set([e]); let F = [[C.a[e], 0], [C.b[e], 0]]; const visti = new Set(); for (let h = 0; h < 4 && F.length; h++) { const N = []; for (const [n, l] of F) { if (visti.has(n)) continue; visti.add(n); for (const o of C.archi(n)) { S.add(o >> 1); const m = l + C.len[o >> 1]; if (m < 45) N.push([C.al(o), m]); } } F = N; } if (M.size > 900) M.clear(); M.set(e, S); } return S.has(f) && !this.scavalca(e, f); }
  scavalca(e, f) { const C = this.C; if (C.a[e] === C.a[f] || C.a[e] === C.b[f] || C.b[e] === C.a[f] || C.b[e] === C.b[f]) return false; const K = this.sc ||= new Map(), k = min(e, f) * 65536 + max(e, f); let r = K.get(k); if (r !== undefined) return r; const p = C.P[e], q = C.P[f]; r = false; for (let i = 2; i < p.length && !r; i += 2) for (let j = 2; j < q.length; j += 2) { const ax = p[i - 2], ay = p[i - 1], bx = p[i] - ax, by = p[i + 1] - ay, cx = q[j - 2] - ax, cy = q[j - 1] - ay, dx = q[j] - q[j - 2], dy = q[j + 1] - q[j - 1], D = bx * dy - by * dx; if (abs(D) < 1e-9) continue; const t = (cx * dy - cy * dx) / D, u = (cx * by - cy * bx) / D; if (t > 0 && t < 1 && u > 0 && u < 1) { r = true; break; } } if (K.size > 4000) K.clear(); K.set(k, r); return r; }
  uscitaPiena(a, o, zona) { for (const b of this.auto) if (b !== a && b.v < 2.5 && b.A[b.k] === o && b.s < zona + b.l + a.l * 2 + 1.2) return true; const G = this.G; return G.z === o && abs(G.v) < .4 && G.s < zona + 8; }
  // il pilota chiede: posso entrare nell'incrocio?
  libero(G, z, o, A, k) {
    if (A) { for (const c of this.catena(A, k, 2.25)) if (c.inc && !this.libero(G, c.z, c.o)) return false; return true; }
    const { C, T } = this, n = C.al(z), q = T.nodo(n); if (!q.incrocio) return true; for (const a of this.auto) { const d = hypot(a.x - q.x, a.y - q.y); if (d > 45 || !this.piani(z, a.A[a.k]) && !this.piani(o, a.A[a.k]) || a.v < .15 && d > q.zona + 2) continue; const i = a.A.findIndex((w, j) => j >= a.k && C.al(w) === n); if (d < q.zona + 2.4 && a.A[a.k] !== z && a.A[a.k] !== o) { const f = (q.x - a.x) * cos(a.a) + (q.y - a.y) * sin(a.a); if (f > -a.l - 1.5 && (i < 0 || this.taglia(z, o, a.A[i], a.A[i + 1]))) return false; } if (i < 0 || !a.A[i + 1]) continue; const w = a.A[i], luce = T.arresti(w).find(r => r.t === 0); if (luce && T.luce(luce.n, luce.f, this.ora)[0] !== 'v') continue; if (d < q.zona + 3 + a.v * 2.6 && a.v > 1 && a.perche !== 'taxi' && this.taglia(z, o, w, a.A[i + 1])) return false; }
    if ((this.preso.get(n) || []).some(h => !(h.a.v < .15 && h.a.perche === 'taxi') && this.taglia(z, o, h.z, h.o))) return false;
    return !this.auto.some(b => b.v < .4 && b.A[b.k] === o && b.s < q.zona + 7);
  }
  guida(a, dt) {
    const { C, T, G } = this; if (a.colpo > 0) a.colpo -= dt; const P = a.P; if (P.length - a.u < 70 && !a.fine) { const k = a.k; let A = a.A.slice(k), s = a.s; const x = a.x, y = a.y; const pri = { A: a.A, P: a.P, u: a.u, inizio: a.inizio }; a.A = A; this.strada(a, max(0, min(C.len[A[0] >> 1] - .2, s) - 9)); if (a.P.length < 12) { Object.assign(a, pri); a.fine = true; } else { let m = 1e9, j = 0; for (let i = 0; i < 16 && i < a.P.length; i++) { const d = hypot(a.P[i].x - x, a.P[i].y - y); if (d < m) { m = d; j = i; } } a.u = j; a.st = null; if (a.P.length < 70) a.fine = true; } }
    const Q = a.P, i = floor(a.u), e = a.A[a.k] >> 1; let v = min(12.5, C.limite(e) / 3.6 * .86), perche = ''; if (a.tipo === 'furgone') v *= .9; const ferma = (d, chi) => { const w = d < .3 ? 0 : sqrt(2 * 2.4 * (d - .3)); if (w < v) { v = w; perche = chi; } };
    for (let j = i; j < min(Q.length, i + 34); j++) { const l = Q[j].v * .92; v = min(v, sqrt(l * l + 2 * 2.4 * max(0, j - a.u))); } if (Q.length - 2 - a.u < 40) { a.via = 1; ferma(Q.length - 3 - a.u, 'fine'); }
    // righe d'arresto, incroci, strisce
    let d0 = -a.s; for (let k = a.k; k < a.A.length && d0 < 48; k++) {
      const z = a.A[k], L = C.len[z >> 1], n = C.al(z), q = T.nodo(n), R = T.arresti(z); let luce = false; for (const r of R) { const d = d0 + r.s - a.l - .5; if (r.t === 0) { luce = true; if (d < -1.5) continue; const [l] = T.luce(r.n, r.f, this.ora); if (l === 'r' || l === 'g' && d > a.v * a.v / 8) ferma(d, 'rosso'); } else if (r.t === 1 && d > -1.2 && a.st !== z) { ferma(d, 'stop'); if (d < 1 && a.v < .3) a.st = z; } }
      for (const c of T.strisce(z >> 1)) { const d = d0 + (z & 1 ? L - c.s : c.s) - a.l - 1.8; if (d > -1 && d < 34 && this.occupate(c, z)) ferma(d, 'pedoni'); }
      if (q.incrocio && k + 1 < a.A.length) {
        const o = a.A[k + 1], sg = T.soglia(z), riga = R.length ? min(L - sg - .4, R[R.length - 1].s) : L - sg - .4, d = d0 + riga - a.l; if (d > -1.5 && d < 9 + a.v * a.v / 4.6) {
          const H = this.preso.get(n) || [], io = H.some(h => h.a === a); if (!io) { const K = this.catena(a.A, k, a.l), F = K[K.length - 1]; let no = ''; for (const c of K) { if (!c.inc) continue; if (c.n === this.taxiN && G.z !== c.z && !(luce && T.arresti(G.z).length && !this.taglia(c.z, c.o, G.z))) { no = 'taxi'; break; } const t = this.turno.get(c.n); if (t && t !== a && t.A[t.k] !== z || (this.preso.get(c.n) || []).some(h => h.a !== a && this.taglia(c.z, c.o, h.z, h.o))) { no = 'incrocio'; break; } } if (!no && this.uscitaPiena(a, F.o, F.zona)) no = 'coda'; if (no === 'incrocio' && a.fermo > 9) no = ''; if (no === 'incrocio' && a.fermo > 3.5) for (const c of K) if (c.inc && !this.turno.has(c.n)) this.turno.set(c.n, a); if (no) ferma(d, no); else if (d < 4 + a.v * a.v / 4.6 && perche !== 'rosso' && perche !== 'stop') for (const c of K) if (c.inc) { const h = this.preso.get(c.n) || []; if (!h.some(x => x.a === a)) h.push({ a, z: c.z, o: c.o }); this.preso.set(c.n, h); } } } }
      d0 += L;
    }
    // chi c'è davanti
    const c = cos(a.a), s = sin(a.a), vede = (o, r, cerchi, chi, aspetta = 1.5) => { const dx = o.x - a.x, dy = o.y - a.y, f = dx * c + dy * s; if (f < -3.5 || dx * dx + dy * dy > 1500) return; const oc = cos(o.a), os = sin(o.a); for (let j = i; j < min(Q.length, i + 32); j += 1) for (const w of cerchi) { const X = o.x + oc * w - Q[j].x, Y = o.y + os * w - Q[j].y; if (X * X + Y * Y < r * r) { if (j - a.u < a.l * .4 && abs(w) > .1 && f < 1) return; ferma(max(0, j - a.u - a.l - aspetta), chi); return; } } };
    const mz = a.A[a.k]; for (const o of this.auto) if (o !== a && this.piani(mz, o.A[o.k])) { const g = abs(giro(o.a - a.a)); if (g > .9 && g < 2.7 && o.id > a.id && o.perche !== 'auto') continue; if (a.ignora === o.id) continue; const p0 = perche; vede(o, 1.72, [-1.25, 0, 1.25], 'auto'); if (perche === 'auto' && perche !== p0) a.chi = o.id; }
    if ((!a.colpo || a.colpo <= 0) && this.piani(mz, G.z)) vede(G, 1.85, [-1.4, 0, 1.4], 'taxi', 1.9);
    for (const p of this.pedoni) if (p.st === 'va') vede({ x: p.x, y: p.y, a: 0 }, 1.5, [0], 'pedoni', 1.2);
    if (a.colpo > 0) { v = 0; perche = 'colpo'; } const da = v < a.v ? max((v - a.v) / dt, -7.5) : min((v - a.v) / dt, 2.3); a.v = max(0, a.v + da * dt); a.fren = da < -.8 || a.v < .2 ? .25 : max(0, a.fren - dt); a.perche = perche; a.u = max(0, min(a.P.length - 2, a.u + a.v * dt)); a.w += a.v * dt; this.posa(a);
    a.fermo = a.v < .15 && !['rosso', 'taxi', 'pedoni', 'colpo', 'coda'].includes(perche) ? a.fermo + dt : 0; if (a.v > 3) a.ignora = 0;
    if (perche === 'auto' && a.v < .15) { const o = this.auto.find(o => o.id === a.chi); if (o && o.chi === a.id && o.perche === 'auto' && o.v < .15 && a.fermo > 2 && a.id < o.id) a.ignora = o.id; else if (o && abs(giro(o.a - a.a)) < .6 && o.v < .15 && !o.fermo) a.fermo = 0; else if (o && o.v < .15 && abs(giro(o.a - a.a)) > .5 && a.fermo > 2.5) a.ignora = o.id; }
    // muso contro muso con il taxi fermo: si torna indietro di qualche metro e si lascia passare
    if (perche === 'taxi' && a.v < .15 && abs(G.v) < .3 && abs(giro(G.a - a.a)) > .5) { a.muso = (a.muso || 0) + dt; if (a.muso > 2.2 && a.muso < 9 && !this.auto.some(b => b !== a && (b.x - a.x) * c + (b.y - a.y) * s < 0 && hypot(b.x - a.x, b.y - a.y) < a.l * 2 + 1.6)) { a.u = max(0, a.u - 1.3 * dt); this.posa(a); a.indietro = .2; } } else if (perche !== 'taxi') a.muso = 0; a.indietro = max(0, (a.indietro || 0) - dt);
    // incastro senza uscita (dietro ha altre auto): dopo un po' chi blocca il taxi se ne va
    a.stallo = perche === 'taxi' && a.v < .15 && abs(G.v) < .3 && abs(giro(G.a - a.a)) > .35 ? (a.stallo || 0) + dt : max(0, (a.stallo || 0) - dt); if (a.stallo > 11) a.vela = (a.vela || 0) + 2 * dt;
    if (a.fermo > 7 || a.muso > 12) a.via = 1;
    if (perche === 'fine' && a.v < .3) a.vela = (a.vela || 0) + dt; // arrivata: entra in un cortile
    // la freccia: dice dove si va, un po' prima di girare
    a.fr = 0; const j = min(Q.length - 1, i + 26), g = giro(Q[j].a - a.a); if (abs(g) > .55) a.fr = g > 0 ? 1 : -1;
  }
  // ---------- gente: aspetta sul bordo e attraversa quando chi arriva fa in tempo a fermarsi
  occupate(c, z) { const P = this.str.get(c.id); return !!P && P.some(p => p.st === 'va' && !p.oltre); }
  gente(dt) {
    const { C, T, G } = this; this.np = (this.np || 0) - dt; if (this.np <= 0) { this.np = .6; const max_ = this.livello === 'normale' ? 9 : 5; this.pedoni = this.pedoni.filter(p => hypot(p.x - G.x, p.y - G.y) < 125 && p.st !== 'fine'); this.elenca();
        if (this.pedoni.length < max_) { const E = [...C.strade(G.x - 85, G.y - 85, G.x + 85, G.y + 85)], K = []; for (const e of E) if (C.ver[e] && C.cl[e] < 7) for (const c of T.strisce(e)) if (!this.str.has(c.id)) { const p = C.punto(2 * e, c.s), d = hypot(p.x - G.x, p.y - G.y), dv = ((p.x - G.x) * cos(G.a) + (p.y - G.y) * sin(G.a)) / d; if (d > 30 && (dv > .3 || d > 45)) K.push([c, p]); }
          if (K.length) { const [c, p] = K[floor(this.rnd() * K.length)], n = this.rnd() < .3 ? 2 : 1, da = this.rnd() < .5 ? 1 : -1; for (let i = 0; i < n; i++) this.pedoni.push({ id: this.id++, c, e: c.e, s: c.s + (i - .3) * .8 + (this.rnd() - .5), da, lat: da * (T.hw(c.e) + 1 + i * .3), a0: p.a, st: 'attesa', t: 0, asp: .3 + this.rnd(), pas: 0, passo: 1.25 + this.rnd() * .35, tipo: floor(this.rnd() * 99), x: p.x, y: p.y }); this.elenca(); } } }
    for (const p of this.pedoni) {
      p.t += dt; const e = p.e, h = T.hw(e); if (p.st === 'attesa') { if (p.t > p.asp && this.sicuro(p, h)) { p.st = 'va'; p.t = 0; } if (p.t > 25) { p.st = 'andato'; p.t = 0; } } else if (p.st === 'va') { const v = p.passo * (p.corre ? 1.9 : 1); p.lat -= p.da * v * dt; p.pas += v * dt; p.oltre = p.lat * p.da < -h - .1; if (p.oltre) { p.st = 'andato'; p.t = 0; } p.corre = G.v > 4 && hypot(G.x - p.x, G.y - p.y) < 9; } else { p.s += (p.tipo & 1 ? 1 : -1) * p.passo * dt; p.pas += p.passo * dt; if (p.lat * p.da > 0 ? p.lat * p.da < h + 1.2 : p.lat * p.da > -h - 1.3) p.lat += (p.lat > 0 ? 1 : -1) * dt * .8; if (p.t > 14 || p.s < 1 || p.s > C.len[e] - 1) p.st = 'fine'; }
      const q = C.punto(2 * e, max(0, min(C.len[e], p.s))); p.x = q.x - sin(q.a) * p.lat; p.y = q.y + cos(q.a) * p.lat; p.a = p.st === 'andato' ? q.a + (p.tipo & 1 ? 0 : PI) : q.a - p.da * PI / 2;
      // mai investiti: chi si trova un'auto addosso fa un salto indietro
      const dx = p.x - G.x, dy = p.y - G.y, f = dx * cos(G.a) + dy * sin(G.a), l = -dx * sin(G.a) + dy * cos(G.a); if (f > -2.6 && f < 2.9 + abs(G.v) * .12 && abs(l) < 1.35) { const via = (l >= 0 ? 1 : -1) * (1.4 - abs(l)), X = p.x - sin(G.a) * via, Y = p.y + cos(G.a) * via; p.salto = .5; p.x = X; p.y = Y; const dl = -(X - q.x) * sin(q.a) + (Y - q.y) * cos(q.a), ds = (X - q.x) * cos(q.a) + (Y - q.y) * sin(q.a); p.lat = dl; p.s += ds; } else p.salto = max(0, (p.salto || 0) - dt);
    }
  }
  elenca() { this.str.clear(); for (const p of this.pedoni) if (p.st === 'attesa' || p.st === 'va') { const k = this.str.get(p.c.id); if (k) k.push(p); else this.str.set(p.c.id, [p]); } }
  sicuro(p, h) {
    const { C, T, G } = this, tempo = (2 * h + 2) / p.passo, e = p.e, L = C.len[e]; if (p.c.luce) { let ok = false, c = 0; for (const z of [2 * e, 2 * e + 1]) for (const r of T.arresti(z)) if (r.t === 0) { const s = z & 1 ? L - r.s : r.s; if (abs(s - p.c.s) > 16) continue; c++; const [l, da, manca] = T.luce(r.n, r.f, this.ora); if (l !== 'r' || manca < tempo + .5 || da < .8) return false; ok = true; } if (!ok) return false; }
    const q = C.punto(2 * e, p.c.s); for (const a of [G, ...this.auto]) { const dx = q.x - a.x, dy = q.y - a.y, d = hypot(dx, dy); if (d > 60) continue; const f = dx * cos(a.a) + dy * sin(a.a), v = max(0, a.v); if (d < 5.5) return false; if (f > 0 && v > .6 && d < v * v / 5.2 + v * 1.3 + 7) return false; } return true;
  }
  // per le regole e per il pilota
  get attraversa() { return this.pedoni.filter(p => p.st === 'va' && !p.oltre); }
  ostacoli(G) { const R = []; for (const a of this.auto) if (hypot(a.x - G.x, a.y - G.y) < 45 && this.piani(G.z, a.A[a.k])) for (const w of [-1.3, 0, 1.3]) R.push({ x: a.x + cos(a.a) * w, y: a.y + sin(a.a) * w, r: .72, contro: abs(giro(a.a - G.a)) > .5 }); for (const p of this.pedoni) if (p.st === 'va') R.push({ x: p.x, y: p.y, r: .5 }); return R; }
  // c'è qualcosa davanti che obbliga a passare di là?
  ingombro(G) { const c = cos(G.a), s = sin(G.a), F = o => { const dx = o.x - G.x, dy = o.y - G.y, f = dx * c + dy * s, l = -dx * s + dy * c; return f > -9 && f < 20 && l > -1.9 && l < 6; }; for (const a of this.auto) if (a.v < 1.5 && F(a) && this.piani(G.z, a.A[a.k])) return true; return this.T.attorno(G.x, G.y).E.some(e => this.C.ver[e] && this.T.furgoni(e).some(F)); }
  // due auto che finiscono una sull'altra (capita di rado, dove due vie si uniscono ad angolo stretto): la più nuova aspetta, l'altra passa; se resta incastrata se ne va
  sciogli(dt) { const L = this.auto; for (let i = 0; i < L.length; i++) for (let j = i + 1; j < L.length; j++) { const a = L[i], b = L[j], dx = a.x - b.x, dy = a.y - b.y, d2 = dx * dx + dy * dy; if (d2 > 4.8 || !this.piani(a.A[a.k], b.A[b.k])) continue; a.ignora = b.id; b.v = max(0, b.v - 7 * dt); b.sopra = (b.sopra || 0) + dt; if (b.sopra > 1.8) b.vela = (b.vela || 0) + 2 * dt; } for (const a of L) if (a.fermo > 14 && a.perche === 'auto') a.vela = (a.vela || 0) + 2 * dt; }
  // ---------- urti con il taxi: torna { botto, chi } solo se è colpa sua, cioè se era il taxi ad andare addosso più dell'altro
  urti(G) {
    let ev = null; const K = G.corpo || 1, c = cos(G.a), s = sin(G.a), prova = o => { const dx = o.x - G.x, dy = o.y - G.y; if (dx * dx + dy * dy > 30) return; const oc = cos(o.a), os = sin(o.a); let m = null; for (const p of [-1.4 * K, 0, 1.4 * K]) for (const q of [-o.l + .8, 0, o.l - .8]) { const nx = G.x + c * p - o.x - oc * q, ny = G.y + s * p - o.y - os * q, d = hypot(nx, ny), k = .84 * K + o.h - .1 - d; if (k > 0 && (!m || k > m.k)) m = { k, nx: nx / (d || 1), ny: ny / (d || 1), p }; } if (!m) return; const v = G.v, mia = -v * (c * m.nx + s * m.ny), sua = (o.indietro > 0 ? -1.3 : o.v) * (oc * m.nx + os * m.ny); G.colpo_ = null; G.respingi(m.nx, m.ny, min(.5, m.k + .01), m.p, 0, oc * o.v, os * o.v); if (!o.fermo_) { if (G.colpo_) o.colpo = 1.6; o.v *= .5; } if (G.colpo_ && mia > 1 && mia > sua && !(o.vela > 0) && !ev) ev = { ...G.colpo_, chi: o }; };
    for (const a of this.auto) if (this.piani(G.z, a.A[a.k])) prova(a); for (const e of this.T.attorno(G.x, G.y).E) if (this.C.ver[e]) for (const f of this.T.furgoni(e)) { f.fermo_ = 1; prova(f); } return ev;
  }
  // ---------- vigili: a un incrocio su otto, sempre lo stesso per tutta la giornata; e le pattuglie nel traffico
  vigile(n) { if (!this.n) return null; const k = (this.vg ||= new Map()); if (k.has(n)) return k.get(n); const q = this.T.nodo(n); let r = null; if (q.incrocio && q.F.length && caso(n + this.seme) < .125) { const f = q.F[floor(caso(n * 3 + this.seme) * q.F.length)], dx = f[0] - q.x, dy = f[1] - q.y, d = hypot(dx, dy) || 1; r = { x: f[0] + dx / d * 1.6, y: f[1] + dy / d * 1.6, a: Math.atan2(-dy, -dx), n }; if (this.T.bordo(r.x, r.y) < .2) r = null; } k.set(n, r); return r; }
  testimone(x, y) { for (const a of this.auto) if (a.tipo === 'pattuglia' && hypot(a.x - x, a.y - y) < 45) return 'pattuglia'; const C = this.C, v = new Set(); for (const e of C.strade(x - 45, y - 45, x + 45, y + 45)) if (C.ver[e]) { v.add(C.a[e]); v.add(C.b[e]); } for (const n of v) { const q = this.vigile(n); if (q && hypot(q.x - x, q.y - y) < 45) return 'vigile'; } return null; }
}
