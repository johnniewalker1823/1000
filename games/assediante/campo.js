// Regole dell'assedio, senza disegno: lo stesso calcolo serve alla partita vera e a chi attacca, che prova gli assalti nella testa prima di sceglierne uno.
export const LX = 9, LY = 12, PORTE = [[1, 0], [7, 0]], MURA = [4, 11], DT = .1;
export const GENTE = {
  fante: { n: 'Fanti', hp: 30, v: 1.05, ar: 0, c: 3, d: 1, r: .24, t: 'Tanti e deboli. Affollano chi colpisce uno alla volta.' },
  scudo: { n: 'Scudati', hp: 58, v: .85, ar: 6, c: 7, d: 1, r: .27, t: 'Lo scudo toglie 6 a ogni colpo: le frecce fanno poco.' },
  cavallo: { n: 'Cavalieri', hp: 46, v: 2.1, ar: 1, c: 7, d: 2, r: .3, t: 'Velocissimi: passano prima che i colpi lenti arrivino.' },
  ariete: { n: 'Ariete', hp: 380, v: .55, ar: 2, c: 22, d: 5, r: .42, t: 'Lento ed enorme. Se arriva, fa molti danni.' },
  medico: { n: 'Cerusico', hp: 52, v: .95, ar: 0, c: 9, d: 1, r: .25, t: 'Cura chi gli sta vicino finché resta in piedi.' },
  scala: { n: 'Scalatori', hp: 44, v: .95, ar: 0, c: 7, d: 1, r: .25, t: 'Scavalcano tutto e vanno dritti alle mura: il percorso non li ferma.' } };
// d danno, p pausa fra i colpi, g gittata, a raggio dello scoppio, m gittata minima
export const TORRI = {
  arco: { n: 'Arcieri', c: 10, d: 8, p: .5, g: 2.6, t: 'Colpi rapidi e leggeri su uno alla volta. Gli scudi li fermano.' },
  balestra: { n: 'Balista', c: 17, d: 34, p: 1.9, g: 3.7, t: 'Un dardo pesante che ne trapassa tre in fila. Lenta.' },
  bombarda: { n: 'Bombarda', c: 20, d: 24, p: 2.2, g: 3.4, a: 1.05, m: 1.3, t: 'Scoppia su un gruppo. Non colpisce chi è troppo vicino, e manca chi corre.' },
  pece: { n: 'Pece', c: 12, d: 3, p: .5, g: 1.6, t: 'Rallenta chi passa vicino, e brucia un poco.' },
  tamburo: { n: 'Tamburo', c: 15, g: 1.5, t: 'Le torri attaccate colpiscono più in fretta. Da solo non fa niente.' },
  muro: { n: 'Palizzata', c: 2, t: 'Non colpisce: allunga la strada.' },
  roccia: { n: 'Roccia', c: 0, t: 'Non si può costruire qui, e nemmeno passare.' },
  granaio: { n: 'Granaio', c: 18, t: 'Rende monete a ogni assalto, per tutta la partita. Intanto quelle monete non difendono.' } };
export const forza = l => [0, 1, 2.15, 4.6][l], costo = (k, l) => TORRI[k].c * [1, 1, 2][l], RENDE = l => [0, 5, 10, 20][l];
const I = (x, y) => y * LX + x, OTTO = [[1, 0], [-1, 0], [0, 1], [0, -1]];
export class Campo {
  // T: torri [{k, x, y, l}]
  constructor(T = []) { this.T = T.map(t => ({ ...t, w: 0, f: 0 })); this.strada(); this.G = []; this.coda = []; this.t = 0; this.presi = 0; this.uccisi = 0; this.ev = null; this.max = 0; this.n0 = 0; this.pr = 0; }
  strada() { const D = this.D = new Int16Array(LX * LY).fill(-1), occ = this.occ = new Uint8Array(LX * LY); for (const t of this.T) occ[I(t.x, t.y)] = 1; const Q = [MURA]; D[I(...MURA)] = 0; for (const [x, y] of Q) for (const [i, j] of OTTO) { const a = x + i, b = y + j; if (a < 0 || b < 0 || a >= LX || b >= LY || occ[I(a, b)] || D[I(a, b)] >= 0) continue; D[I(a, b)] = D[I(x, y)] + 1; Q.push([a, b]); } this.ok = PORTE.every(p => D[I(...p)] >= 0); this.ritmo(); }
  ritmo() { for (const t of this.T) { t.b = 1; for (const q of this.T) if (q.k === 'tamburo' && q !== t && Math.abs(q.x - t.x) < 2 && Math.abs(q.y - t.y) < 2) t.b = Math.max(t.b, [1, 1.35, 1.65, 2][q.l]); t.pq = TORRI[t.k].g ? (TORRI[t.k].g + (t.l - 1) * .25) ** 2 : 0; } }
  // la cella dopo, sempre la stessa a parità di strada (così il conto di chi attacca è esatto)
  verso(x, y) { let b = this.D[I(x, y)], r = null; for (let k = 0; k < 4; k++) { const [i, j] = OTTO[(k + x + y) % 4], a = x + i, c = y + j; if (a < 0 || c < 0 || a >= LX || c >= LY) continue; const d = this.D[I(a, c)]; if (d >= 0 && d < b) { b = d; r = [a, c]; } } return r; }
  percorso(p) { const L = [p]; let q = p; while ((q = this.verso(...q))) L.push(q); return L; }
  // gruppi [{k, n, p: porta, t: ritardo}]
  assalto(A, m = 1) { for (const g of A) { const e = GENTE[g.k], sp = { fante: .42, scudo: .7, cavallo: .5, ariete: 2.4, medico: .9, scala: .7 }[g.k]; for (let i = 0; i < g.n; i++) this.coda.push({ k: g.k, p: g.p, at: g.t + i * sp, hp: e.hp * m, h0: e.hp * m }); } this.coda.sort((a, b) => a.at - b.at); this.n0 += A.reduce((a, g) => a + g.n, 0); return this; }
  get finito() { return !this.coda.length && !this.G.length; }
  colpo(e, d, f = 1) { e.hp -= Math.max(1, d - GENTE[e.k].ar) * f; if (e.hp <= 0 && !e.via) { e.via = 1; this.uccisi++; this.pr += e.avv || 0; this.ev?.push({ t: 'giu', x: e.x, y: e.y, k: e.k }); } }
  passo() {
    const dt = DT; this.t += dt; while (this.coda.length && this.coda[0].at <= this.t) { const c = this.coda.shift(), [x, y] = PORTE[c.p]; this.G.push({ ...c, x, y: y - .5, cx: x, cy: y, le: 0, id: this.id = (this.id || 0) + 1, dst: this.D[I(x, y)], d0: this.D[I(x, y)] }); }
    for (const e of this.G) { e.ox = e.x; e.oy = e.y; const E = GENTE[e.k]; let v = E.v * (e.le > this.t ? e.lf : 1) * dt; if (e.k === 'scala') { const dx = MURA[0] - e.x, dy = MURA[1] - e.y, d = Math.hypot(dx, dy); e.dst = d; if (d <= v + .1) { this.entra(e); continue; } e.x += dx / d * v; e.y += dy / d * v; e.avv = 1 - d / 11.5; continue; } while (v > 0) { const dx = e.cx - e.x, dy = e.cy - e.y, d = Math.abs(dx) + Math.abs(dy); if (d > v) { e.x += Math.sign(dx) * Math.min(v, Math.abs(dx)); e.y += Math.sign(dy) * Math.min(v, Math.abs(dy)); break; } e.x = e.cx; e.y = e.cy; v -= d; const n = this.verso(e.cx, e.cy); if (!n) { this.entra(e); break; } [e.cx, e.cy] = n; } if (!e.via) { e.dst = this.D[I(e.cx, e.cy)] + Math.abs(e.cx - e.x) + Math.abs(e.cy - e.y); e.avv = Math.max(0, 1 - e.dst / (e.d0 + 1)); } if (e.k === 'medico') for (const f of this.G) if (f !== e && !f.via && f.hp < f.h0 && (f.x - e.x) ** 2 + (f.y - e.y) ** 2 < 2.3) f.hp = Math.min(f.h0, f.hp + f.h0 * .07 * dt + .4 * dt); }
    this.G = this.G.filter(e => !e.via);
    for (const t of this.T) { const K = TORRI[t.k]; if (!K.d) continue; t.w -= dt * t.b; if (t.w > 0 || !this.G.length) continue; const f = forza(t.l);
      if (t.k === 'pece') { let c = 0; const lf = [1, .55, .45, .36][t.l]; for (const e of this.G) if (!e.via && (e.x - t.x) ** 2 + (e.y - t.y) ** 2 < t.pq) { c = 1; if (!(e.le > this.t) || e.lf > lf) e.lf = lf; e.le = this.t + .65; e.hp -= 3 * f * K.p; if (e.hp <= 0) this.colpo(e, 0); } if (c) t.w = K.p; continue; }
      let b = null; for (const e of this.G) { if (e.via) continue; const d = (e.x - t.x) ** 2 + (e.y - t.y) ** 2; if (d > t.pq || K.m && d < K.m * K.m) continue; if (!b || e.dst < b.dst) b = e; } if (!b) { t.w = 0; continue; } t.w = K.p; t.mx = b.x; t.my = b.y; t.f = this.t;
      if (t.k === 'arco') { this.colpo(b, K.d, f); this.ev?.push({ t: 'freccia', a: t, x: b.x, y: b.y }); }
      else if (t.k === 'balestra') { const dx = b.x - t.x, dy = b.y - t.y, d = Math.hypot(dx, dy) || 1, L = Math.sqrt(t.pq) + .4; let np = 3; for (const e of this.G) { if (e.via || !np) continue; const s = ((e.x - t.x) * dx + (e.y - t.y) * dy) / d, w = Math.abs((e.x - t.x) * dy - (e.y - t.y) * dx) / d; if (s > 0 && s < L && w < .34) np--, this.colpo(e, K.d, f); } this.ev?.push({ t: 'dardo', a: t, x: t.x + dx / d * L, y: t.y + dy / d * L }); }
      else { /* la palla vola: cade dove il bersaglio era */ const d = Math.hypot(b.x - t.x, b.y - t.y), z = { x: b.x, y: b.y, at: this.t + .25 + d * .13, d: K.d, f, a: K.a }; (this.V ||= []).push(z); this.ev?.push({ t: 'palla', a: t, x: b.x, y: b.y, d: z.at - this.t }); } }
    if (this.V?.length) { for (const z of this.V) if (z.at <= this.t) { z.fa = 1; for (const e of this.G) if (!e.via && (e.x - z.x) ** 2 + (e.y - z.y) ** 2 < z.a * z.a) this.colpo(e, z.d, z.f); this.ev?.push({ t: 'scoppio', x: z.x, y: z.y }); } this.V = this.V.filter(z => !z.fa); }
    this.G = this.G.filter(e => !e.via);
  }
  entra(e) { e.via = 1; const d = GENTE[e.k].d; this.presi += d; this.pr += 1; this.ev?.push({ t: 'dentro', x: e.x, y: e.y, d }); }
  // gioca tutto fino in fondo: danni alle mura, e quanto lontano sono arrivati in media
  prova(A, m) { this.assalto(A, m); let n = 0; while (!this.finito && n++ < 1200) this.passo(); return this.presi * 10 + this.pr / Math.max(1, this.n0); }
}
export const sipuo = (T, x, y) => { if (x < 0 || y < 0 || x >= LX || y >= LY || T.some(t => t.x === x && t.y === y) || PORTE.some(p => p[0] === x && p[1] === y) || MURA[0] === x && MURA[1] === y) return false; return new Campo([...T, { k: 'muro', x, y, l: 1 }]).ok; };
// quanto può spendere chi attacca (B) e quanto sono robusti i suoi (m): col passare delle ondate meno folla e più veterani
export const forze = (n, gr) => { const e = (14 + 6 * n + 1.1 * n * n + .06 * n * n * n) * (1 + (.8 + (gr - 1) * .13) * Math.min(1, n / 8)), v = Math.max(1, (e / 110) ** .72); return { B: Math.round(e / v), m: (1 + n * .045) * v }; };
export const rocce = (r, n = 6) => { const T = []; for (let i = 0; T.length < n && i < 200; i++) { const x = r.int(0, LX - 1), y = r.int(1, LY - 2); if (sipuo(T, x, y)) T.push({ k: 'roccia', x, y, l: 1 }); } return T; };
export const paga = n => 17 + n * 2, interesse = o => Math.min(6, Math.floor(o / 10));
// un'idea d'assalto: uno, due o tre reparti fra le due porte
export function idea(r, B, st = {}) { const K = Object.keys(GENTE), pesi = K.map(k => st[k] || 1), tot = pesi.reduce((a, b) => a + b, 0), pesca = () => { let z = r() * tot; for (let i = 0; i < K.length; i++) if ((z -= pesi[i]) < 0) return K[i]; return K[0]; }, n = r.pick([1, 2, 2, 3]), A = []; let re = B, porta = r.int(0, 1); const insieme = r() < .5; for (let i = 0; i < n; i++) { const q = i === n - 1 ? re : Math.round(re * (.3 + r() * .4)), k = pesca(), c = Math.floor(q / GENTE[k].c); if (!c) continue; re -= c * GENTE[k].c; if (r() < .35) { const a = Math.ceil(c / 2); A.push({ k, n: a, p: porta, t: i * (insieme ? .3 : 3) }); if (c > a) A.push({ k, n: c - a, p: 1 - porta, t: i * (insieme ? .3 : 3) }); } else A.push({ k, n: c, p: porta, t: i * (insieme ? .3 : 3) }); if (r() < .4) porta = 1 - porta; } const f = Math.floor(re / 3); if (f > 0) A.push({ k: 'fante', n: f, p: porta, t: 1 }); return A.length ? A : [{ k: 'fante', n: Math.max(1, Math.floor(B / 3)), p: porta, t: 0 }]; }
export const offerte = (r, n) => { const K = ['arco', 'arco', 'balestra', 'bombarda', 'pece', 'tamburo', 'granaio'], L = []; while (L.length < 4) { const k = r.pick(K); if (L.filter(x => x === k).length < 2 && !(k === 'tamburo' && n < 2)) L.push(k); } return L; };
