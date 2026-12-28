// Le regole della partita, uguali per tutti: chi muove, chi lascia la scia, chi chiude, chi viene tagliato. Nessun disegno.
import { rng, clamp } from '../../js/util.js';
import { Terra } from './terra.js';
import { foglio } from './mappe.js';
import { CARATTERI } from './personaggi.js';
import { Testa } from './testa.js';
const { cos, sin, hypot, PI, min, max, abs, sqrt, floor } = Math;
export const V = 19, GIRO = 8.5, RT = 2, RS = 1.15; // quadretti al secondo, radianti al secondo, raggio della pedina, mezza larghezza della scia
export const FORMATO = { tempo: 1, squadre: 1, sempre: .86, tutto: .72 }, QUANTI = { tempo: 6, squadre: 5, sempre: 5, tutto: 4 }, VITE = [4, 2, 2], VITESQ = [5, 4, 4], META = .5; /* «Tutto il foglio»: chi viene tagliato da chi gioca non rientra più; META è quanto foglio bisogna avere, allora, per prendersi il resto */
export const COMPAGNI = [.5, .45, .4], PARTE = .1; // PARTE: a squadre si vince solo se chi gioca ha preso di persona almeno questo pezzo di foglio. i compagni di squadra prendono meno degli avversari: la partita la decide chi gioca
export const giro = a => { a %= PI * 2; return a > PI ? a - PI * 2 : a < -PI ? a + PI * 2 : a; };
export const DURATA = 180, MEM = 64, CASA = 7, SICURO = 7; // SICURO: gli ultimi quadretti di scia che non fanno male a chi li ha appena lasciati
const seg2 = (px, py, ax, ay, bx, by) => { const dx = bx - ax, dy = by - ay, l = dx * dx + dy * dy, t = l ? clamp(((px - ax) * dx + (py - ay) * dy) / l, 0, 1) : 0, x = px - ax - dx * t, y = py - ay - dy * t; return x * x + y * y; };
export class Mondo {
  // o: { modo: tempo | tutto | sempre | squadre, lv: 0-2, mappa, seme, chi: indici dei caratteri (facoltativo), v: velocità (per le prove) }
  constructor(o) {
    this.o = o; this.modo = o.modo; this.lv = o.lv; this.v = o.v || V; this.r = rng(o.seme); const F = foglio(o.mappa, FORMATO[o.modo]); this.T = new Terra(F.n, F.W); this.di = o.modo === 'squadre' ? new Uint8Array(F.n * F.n) : null; /* a squadre: chi ha preso ogni quadretto */ this.n = F.n; this.t = 0; this.tic = 0; this.ev = []; this.P = []; this.fine = null; this.fogli = 0; this.vite = o.modo === 'tutto' ? VITE[o.lv] : o.modo === 'sempre' ? 1 : o.modo === 'squadre' ? VITESQ[o.lv] : 0; // 0 = si rientra sempre
    const sq = o.modo === 'squadre', quanti = o.quanti ?? QUANTI[o.modo], S = o.chi || this.scegli(quanti);
    this.P.push(this.pedina(0, -1, 1)); S.forEach((k, i) => this.P.push(this.pedina(i + 1, k, sq ? (i < 2 ? 1 : 2) : i + 2)));
    for (const p of this.P) { p.testa = p.k < 0 ? null : new Testa(p, CARATTERI[p.k], this.livelloDi(), floor(this.r() * 1e9)); this.compagno(p); this.nasci(p, true); } this.ev.length = 0;
  }
  // sempre qualcuno che dà la caccia e qualcuno di prudente; gli altri a caso
  scegli(q) { const A = this.r.shuffle(CARATTERI.map((_, i) => i)), a = A.find(i => CARATTERI[i].caccia > .6), b = A.find(i => CARATTERI[i].prudenza >= 1.15 && i !== a), R = [a, b, ...A.filter(i => i !== a && i !== b)].slice(0, q); return this.r.shuffle(R); }
  livelloDi() { return this.modo === 'sempre' ? min(2.4, this.lv + (this.fogli * .5) + this.t / 400) : this.lv; }
  pedina(id, k, t) { return { id, k, t, x: 0, y: 0, a: 0, mira: null, w: 0, vivo: false, tx: [], ty: [], lung: 0, box: null, ultimo: 60, tagli: 0, cadute: 0, presi: 0, max: 0, rinasce: 0, attesa: 0, da: -1, hx: new Float32Array(MEM), hy: new Float32Array(MEM), hl: new Int16Array(MEM), stato: 'casa' }; }
  compagno(p) { if (this.modo === 'squadre' && p.k >= 0 && p.t === 1) p.testa.calma(COMPAGNI[this.lv]); }
  get io() { return this.P[0]; }
  quota(t) { return this.T.area[t] / this.T.tot; }
  amici(p, q) { return p.t === q.t; }
  // com'è andata a chi gioca, a partita finita
  get vinta() { const F = this.fine, io = this.io; return !!F && !F.perso && (!!F.pieno || this.classifica()[0].t === io.t) && (this.modo !== 'squadre' || io.presi / this.T.tot >= PARTE); }
  classifica() { const V = new Map(); for (const p of this.P) { const v = V.get(p.t); if (v) v.push(p); else V.set(p.t, [p]); } return [...V].map(([t, L]) => ({ t, L, q: this.quota(t) })).sort((a, b) => b.q - a.q || a.t - b.t); }
  // un posto per cominciare: lontano dagli altri, meglio se libero. forza = si può nascere anche sopra il territorio di qualcuno
  posto(p, forza) {
    let b, bv = -1e9; for (let k = 0; k < 90; k++) { const x = 5 + this.r() * (this.n - 10), y = 5 + this.r() * (this.n - 10); if (this.T.aria(x, y) < CASA + 2.5) continue; let d = 70, occ = 0; for (const q of this.P) { if (q === p || !q.vivo) continue; d = min(d, hypot(q.x - x, q.y - y) * (this.amici(p, q) ? .7 : 1)); for (let i = 0; i < q.tx.length; i += 6) d = min(d, hypot(q.tx[i] - x, q.ty[i] - y) * 1.3); } for (let i = 0; i < 17; i++) { const a = i * 2.4, r = i ? CASA * sqrt(i / 16) + 1 : 0; if (this.T.di(x + cos(a) * r, y + sin(a) * r)) occ++; } if (occ && !forza || d < 14) continue; const v = d - occ * 3; if (v > bv) { bv = v; b = [x, y]; } } return b;
  }
  // a squadre si rientra sul foglio della propria squadra, senza pezzi in regalo: altrimenti cadere di continuo farebbe guadagnare
  daiSuoi(p) { const T = this.T; let b, bv = 13; for (let k = 0; k < 400; k++) { const x = 5 + this.r() * (this.n - 10), y = 5 + this.r() * (this.n - 10); if (T.di(x, y) !== p.t || T.aria(x, y) < RT + 1) continue; let ok = true, d = 70; for (let i = 0; i < 8 && ok; i++) ok = T.di(x + cos(i * PI / 4) * 3, y + sin(i * PI / 4) * 3) === p.t; if (!ok) continue; for (const q of this.P) if (q !== p && q.vivo) d = min(d, hypot(q.x - x, q.y - y) * (this.amici(p, q) ? 1.6 : 1)); if (d > bv) { bv = d; b = [x, y]; } } return b; }
  nasci(p, prima) {
    const suoi = this.modo === 'squadre' && !prima && this.T.area[p.t] ? this.daiSuoi(p) : null, b = suoi || this.posto(p, this.modo !== 'tutto' || p.k < 0); if (!b) return false; [p.x, p.y] = b; p.vivo = true; p.tx = []; p.ty = []; p.lung = 0; p.box = null; p.a = p.mira = this.r() * PI * 2 - PI; p.w = 0; p.nato = this.t; p.stato = 'casa'; p.hx.fill(p.x); p.hy.fill(p.y); p.hl.fill(0); const prima_ = this.P.map(q => this.T.area[q.t]); const celle = suoi ? [] : this.T.disco(p.x, p.y, CASA, p.t); this.firma(p, celle); if (p.testa && this.modo === 'sempre') p.testa.livello(this.livelloDi()); p.testa?.nata(this); this.ev.push({ t: 'nasce', p, x: p.x, y: p.y, prima, celle }); this.vuoti(p, prima_); return true;
  }
  firma(p, celle) { if (this.di) for (const i of celle) this.di[i] = p.id + 1; }
  // a squadre chi cade perde solo quello che ha preso di persona
  perde(p) { if (!this.di) return this.T.togli(p.t); const T = this.T, L = []; for (let i = 0; i < T.chi.length; i++) if (T.chi[i] === p.t && this.di[i] === p.id + 1) { T.dai(i, 0); L.push(i); } return L; }
  // chi resta senza neanche un quadretto è fuori, anche se non è stato tagliato
  vuoti(da, prima) { this.P.forEach((q, i) => { if (q.vivo && q.t !== da.t && prima[i] && !this.T.area[q.t]) this.cade(q, da, 'chiuso'); }); }
  cade(p, da, modo) {
    if (!p.vivo) return; p.vivo = false; p.cadute++; p.da = da ? da.id : -1; p.modo = modo; const q0 = this.quota(p.t), celle = this.perde(p); this.ev.push({ t: 'cade', p, da, modo, x: p.x, y: p.y, q: q0, tx: p.tx, ty: p.ty, celle }); if (this.di && !this.T.area[p.t]) for (const q of this.P) if (q.vivo && q.t === p.t && !q.tx.length) this.cade(q, da, 'chiuso'); if (da && da !== p) { da.tagli++; da.testa?.festa(); p.testa?.offesa(da, 1); }
    p.tx = []; p.ty = []; p.lung = 0; p.box = null; p.fuori = false; p.attesa = p.k < 0 ? 2.6 : 3.5 + this.r() * 3; p.rinasce = this.t + p.attesa; if (this.modo === 'tutto' && da === this.io ) p.rinasce = Infinity;
    if (p.k < 0 && this.vite && !--this.vite) this.fine = { perso: true, t: this.t };
  }
  muovi(p, dt) {
    if (p.mira !== null) { const d = giro(p.mira - p.a), g = GIRO * dt; p.w = clamp(d, -g, g); p.a = giro(p.a + p.w); } const T = this.T, l = this.v * dt; let ok = false;
    for (let k = 0; k <= 18 && !ok; k++) for (const s of k ? [1, -1] : [1]) { const a = p.a + s * k * PI / 24, x = p.x + cos(a) * l, y = p.y + sin(a) * l, w = T.aria(x, y); if (w > RT * .85 || w > T.aria(p.x, p.y) + 1e-4) { p.x = x; p.y = y; if (k > 1) p.a = giro(p.a + s * min(k * PI / 24, GIRO * dt)); ok = true; break; } }
    const h = this.tic % MEM; p.hx[h] = p.x; p.hy[h] = p.y;
  }
  passo(dt) {
    if (this.fine) return; this.t += dt; this.tic++; const P = this.P, T = this.T, N = P.length, da0 = this.tic % N;
    for (const p of P) if (p.vivo) { p.testa?.pensa(this, dt); this.muovi(p, dt); } else if (this.t >= p.rinasce) if (!this.nasci(p)) p.rinasce = this.t + 1.5;
    // chi è uscito allunga la scia, chi è tornato chiude: prima si chiude, poi si guarda chi è stato tagliato, così chi arriva a casa è salvo
    for (let k = 0; k < N; k++) {
      const p = P[(k + da0) % N]; if (!p.vivo) continue; const casa = T.di(p.x, p.y) === p.t; p.fuori = !casa;
      if (casa) { if (p.tx.length) { p.tx.push(p.x); p.ty.push(p.y); const prima = P.map(q => T.area[q.t]), r = T.chiudi(p.tx, p.ty, p.t, RS); p.ultimo = p.lung; p.presi += r.n; this.firma(p, r.celle); this.ev.push({ t: 'chiude', p, x: p.x, y: p.y, n: r.n, da: r.da, celle: r.celle, box: r.box, tx: p.tx, ty: p.ty, lung: p.lung }); p.tx = []; p.ty = []; p.lung = 0; p.box = null; for (const q of P) if (q.t !== p.t && r.da[q.t] > 60) q.testa?.offesa(p, r.da[q.t] / 900); this.vuoti(p, prima); } }
      else { const m = p.tx.length; if (!m) { p.tx.push(p.x - cos(p.a) * .8, p.x); p.ty.push(p.y - sin(p.a) * .8, p.y); p.box = [p.x, p.y, p.x, p.y]; this.ev.push({ t: 'esce', p }); } else { const d = hypot(p.x - p.tx[m - 1], p.y - p.ty[m - 1]); if (d > .8) { p.tx.push(p.x); p.ty.push(p.y); p.lung += d; const b = p.box; b[0] = min(b[0], p.x); b[1] = min(b[1], p.y); b[2] = max(b[2], p.x); b[3] = max(b[3], p.y); } } }
      p.hl[this.tic % MEM] = p.tx.length; p.max = max(p.max, this.quota(p.t));
    }
    const giu = []; for (const p of P) { if (!p.vivo) continue; for (const q of P) if (q.vivo && q.tx.length && (p === q || !this.amici(p, q)) && this.tocca(p, q)) giu.push([q, p, p === q ? 'sé' : 'scia']); }
    for (let i = 0; i < N; i++) for (let j = i + 1; j < N; j++) { const p = P[i], q = P[j]; if (!p.vivo || !q.vivo || this.amici(p, q) || hypot(p.x - q.x, p.y - q.y) > RT * 1.6) continue; const a = !p.fuori, b = !q.fuori; if (a && b) continue; if (!a) giu.push([p, q, 'testa']); if (!b) giu.push([q, p, 'testa']); }
    for (const [q, p, m] of giu) this.cade(q, m === 'sé' ? null : p, m);
    if (!this.P[0].vivo && this.fine) return; const io = this.P[0];
    if ((this.modo === 'tempo' || this.modo === 'squadre') && this.t >= (this.o.durata || DURATA)) this.fine = { t: this.t };
    else if (this.modo === 'tutto' && io.vivo && this.quota(io.t) >= META && this.P.every(p => p === io || p.rinasce === Infinity && !p.vivo)) this.fine = { pieno: true, soli: true, t: this.t }; // nessuno può più fermare chi gioca: il resto si riempie da sé
    else if (this.quota(io.t) > .9985) { if (this.modo === 'sempre') this.nuovoFoglio(); else this.fine = { pieno: true, t: this.t }; }
  }
  // senza fine: riempito il foglio se ne prende uno bianco, e gli altri sono più svegli
  nuovoFoglio() { this.fogli++; this.T.chi.fill(0); this.T.area.fill(0); for (const p of this.P) { p.vivo = false; p.tx = []; p.ty = []; } this.ev.push({ t: 'foglio' }); for (const p of this.P) { if (p.testa) p.testa.livello(this.livelloDi()); if (!this.nasci(p, true)) p.rinasce = this.t + 2; } }
  // la testa di p sta sulla scia di q? Conta la striscia disegnata, non un riquadro
  tocca(p, q) {
    const b = q.box, R = RS + (p === q ? .1 : .55); if (!b || p.x < b[0] - R || p.x > b[2] + R || p.y < b[1] - R || p.y > b[3] + R) return false; const X = q.tx, Y = q.ty, n = X.length; let fine = n - 1; if (p === q) { let l = 0; while (fine > 0 && l < SICURO) { l += hypot(X[fine] - X[fine - 1], Y[fine] - Y[fine - 1]); fine--; } } for (let i = 0; i < fine; i++) if (abs(X[i] - p.x) < 3 && abs(Y[i] - p.y) < 3 && seg2(p.x, p.y, X[i], Y[i], X[i + 1], Y[i + 1]) < R * R) return true; return false;
  }
  // ---------- partita a metà
  salva() { const c = x => Math.round(x * 100) / 100; return { o: this.o, t: c(this.t), fogli: this.fogli, vite: this.vite, terra: this.T.scrivi(), di: this.di ? this.T.scrivi(this.di) : undefined, P: this.P.map(p => ({ k: p.k, t: p.t, x: c(p.x), y: c(p.y), a: c(p.a), v: p.vivo ? 1 : 0, tx: p.tx.map(c), ty: p.ty.map(c), l: c(p.lung), b: p.box, u: c(p.ultimo), ta: p.tagli, ca: p.cadute, pr: p.presi, m: p.max, r: p.rinasce === Infinity ? -1 : c(p.rinasce), d: p.da, mo: p.modo, ira: p.testa?.ira })) }; }
  static riprendi(s) { const M = new Mondo({ ...s.o, chi: s.P.slice(1).map(p => p.k), seme: (s.o.seme + Math.round(s.t * 10)) >>> 0 }); M.o.seme = s.o.seme; if (!M.T.leggi(s.terra)) return null; if (M.di && !(s.di && M.T.leggi(s.di, M.di))) for (let i = 0; i < M.di.length; i++) M.di[i] = 0; M.t = s.t; M.fogli = s.fogli; M.vite = s.vite; s.P.forEach((q, i) => Object.assign(M.P[i], { t: q.t, x: q.x, y: q.y, a: q.a, mira: q.a, vivo: !!q.v, tx: q.tx, ty: q.ty, lung: q.l, box: q.b, ultimo: q.u, tagli: q.ta, cadute: q.ca, presi: q.pr, max: q.m, rinasce: q.r < 0 ? Infinity : q.r, attesa: 2.6, da: q.d, modo: q.mo, fuori: q.tx.length > 0 })); for (const p of M.P) { p.hx.fill(p.x); p.hy.fill(p.y); p.hl.fill(p.tx.length); if (p.testa) { p.testa.nata(M); const v = s.P[p.id].ira; if (v) p.testa.ira = v; p.testa.livello(M.livelloDi()); M.compagno(p); } } M.ev.length = 0; return M; }
}
