// Cielo conteso, la logica: pianeti, navi, rotte, scontri, generatore di mappe e avversari. Niente disegno: si prova con node.
export const LW = 360, LH = 560, PASSO = 1 / 30, QUOTE = [.25, .5, 1];
// r produzione, d difesa (quante navi servono per abbatterne una a terra), c capienza, v velocità delle navi che partono da qui, t raggio dei cannoni oltre il bordo
export const TIPI = {
  vivo: { n: 'Mondo vivo', r: 1, d: 2, c: 1, v: 1, t: 0, s: 'Produzione normale.' },
  fucina: { n: 'Fucina', r: 1.8, d: 1, c: .9, v: 1, t: 0, s: 'Produce quasi il doppio, ma si difende male.' },
  bastione: { n: 'Bastione', r: .6, d: 3, c: 1, v: 1, t: 40, s: 'Produce poco. Si difende bene e spara alle navi nemiche dentro il cerchio.' },
  gigante: { n: 'Gigante', r: .75, d: 2, c: 1.7, v: 1.6, t: 0, s: 'Molto spazio. Le navi che partono da qui sono molto più veloci.' },
};
export let VEL = 19; export const velocita = v => { VEL = v; }; export const TIRO = 15, SCARTO = 4.3, LARGO = 13, CAMPO = 5; // CAMPO: ogni quanto è campionata una rotta
// dopo quattro minuti le difese a terra si logorano, fino a sparire al settimo: nessuna partita resta bloccata
export const USURA = [240, 420]; export const dif = (m, k) => 1 + (TIPI[k].d - 1) * (1 - Math.max(0, Math.min(1, (m.t - USURA[0]) / (USURA[1] - USURA[0]))));
const BR = .32; // ogni quanto spara un bastione
export function caso(m) { m.sd = (m.sd + 0x6D2B79F5) | 0; let t = Math.imul(m.sd ^ (m.sd >>> 15), 1 | m.sd); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }
const seme = s => { const q = { sd: s | 0 }, r = () => caso(q); r.int = (a, b) => a + Math.floor(r() * (b - a + 1)); r.pick = L => L[Math.floor(r() * L.length)]; return r; };

// ---------- mappe ----------
export const FORME = ['specchio', 'sole', 'corona', 'fronte', 'isole'];
function pianeta(x, y, r, k, o, n) { const T = TIPI[k]; return { x: +x.toFixed(1), y: +y.toFixed(1), r, k, o, n, cap: Math.round(r * 2.2 * T.c), rate: +(r / 30 * .85 * T.r).toFixed(3), sh: 0 }; }
// avv 1-3, forma, tipi ammessi. Mappe simmetriche: tutti partono pari. Chi gioca sta sempre in basso.
export function mappa(sd, { avv = 1, forma, tipi = ['vivo', 'fucina', 'bastione', 'gigante'], navi = null } = {}) {
  const r = seme(sd * 7919 + 13), N = avv + 1; forma ??= r.pick(FORME);
  const cx = LW / 2, cy = LH / 2, a = LW / 2 - 24, b = LH / 2 - 24, rot = r() < .5;
  const giri = N === 2 ? [(x, y) => [x, y], rot || forma === 'isole' ? (x, y) => [LW - x, LH - y] : (x, y) => [x, LH - y]]
    : N === 4 ? [(x, y) => [x, y], (x, y) => [LW - x, y], (x, y) => [x, LH - y], (x, y) => [LW - x, LH - y]]
      : [0, 1, 2].map(i => (x, y) => { const u = (x - cx) / a, v = (y - cy) / b, c = Math.cos(i * 2.0944), s = Math.sin(i * 2.0944); return [cx + (u * c - v * s) * a, cy + (u * s + v * c) * b]; });
  for (let tent = 0; tent < 400; tent++) {
    const P = [], S = []; let sole = null, ok = true;
    const libero = (x, y, q, L = P, gap = 31) => x > q + 13 && x < LW - q - 13 && y > q + 13 && y < LH - q - 13 && L.every(p => Math.hypot(p.x - x, p.y - y) > p.r + q + gap) && (!sole || Math.hypot(sole.x - x, sole.y - y) > sole.r + q + 31);
    const metti = (x, y, q, k, o, n) => { const G = giri.map(f => f(x, y)), nuovi = []; for (const [i, [X, Y]] of G.entries()) { if (!libero(X, Y, q) || !libero(X, Y, q, nuovi)) return false; nuovi.push(pianeta(X, Y, q, k, o === 'casa' ? i : -1, n)); } P.push(...nuovi); return true; };
    // centro
    if (forma === 'sole' || forma === 'corona' && r() < .5) sole = { x: cx, y: cy, r: forma === 'sole' ? r.int(38, 48) : 34 };
    // case
    let casa; if (N === 2) casa = [forma === 'isole' ? r.pick([70, LW - 70]) : cx + (r() - .5) * 150, LH - 66 - r() * 30]; else if (N === 4) casa = [62 + r() * 14, LH - 62 - r() * 30]; else casa = [cx + (r() - .5) * 40, LH - 58 - r() * 14];
    if (!metti(...casa, 25, 'vivo', 'casa', navi ?? 40)) continue;
    if (!sole && r() < .8) { const k = r.pick(tipi.filter(t => t !== 'vivo').concat(tipi.length < 2 ? ['vivo'] : [])) || 'vivo', q = k === 'gigante' ? 31 : 27; P.push(pianeta(cx, cy, q, k, -1, r.int(12, 20))); }
    // un vicino piccolo e poco difeso, poi un secondo
    const attorno = (d0, d1, q, k, n, o = -1) => { for (let i = 0; i < 60; i++) { const an = r() * 6.283, d = d0 + r() * (d1 - d0); if (metti(casa[0] + Math.cos(an) * d, casa[1] + Math.sin(an) * d, q, k, o, n)) return true; } return false; };
    ok = attorno(74, 104, r.int(16, 18), 'vivo', 14, 'casa') && attorno(84, 135, r.int(18, 21), r.pick(tipi.filter(t => t !== 'gigante')), r.int(5, 8)); if (!ok) continue;
    const vuole = N === 2 ? r.int(11, 14) : N === 3 ? r.int(13, 16) : r.int(15, 17);
    for (let i = 0; i < 300 && P.length < vuole; i++) {
      const k = r.pick(tipi), q = k === 'gigante' ? r.int(26, 31) : r.pick([16, 17, 19, 21, 23, 25]); let x = r() * LW, y = r() * LH;
      if (forma === 'corona') { const an = r() * 6.283, z = .5 + r() * .16; x = cx + Math.cos(an) * a * z * 1.3; y = cy + Math.sin(an) * b * z * 1.15; }
      if (forma === 'fronte' && r() < .6) y = cy + (r() - .5) * 150;
      if (forma === 'isole' && Math.abs(y - cy) < 60 && r() < .75) continue;
      metti(x, y, q, k, -1, Math.round(q * (.24 + r() * .44) + (k === 'fucina' ? 7 : 0) - (k === 'bastione' ? 2 : 0)));
    }
    if (P.length < vuole - 2) continue;
    const m = { t: 0, sd: sd | 0, N, forma, P, sole, F: [], id: 1, fuori: Array(N).fill(false), persi: Array(N).fill(0), presi: Array(N).fill(0), dom: 0, vince: null };
    geo(m); if (P.some((_, i) => i && !strada(m, 0, i))) continue;
    return m;
  }
  return mappa(sd + 100003, { avv, tipi, navi });
}

// ---------- rotte ----------
const GEO = new WeakMap(), K = 12;
export function geo(m) {
  let q = GEO.get(m); if (q) return q; const O = [...m.P, ...(m.sole ? [m.sole] : [])], n = O.length, V = [];
  for (let i = 0; i < n; i++) for (let j = 0; j < K; j++) { const R = (O[i].r + LARGO) * 1.04 + .5, a = j / K * 6.28319 + i, x = O[i].x + Math.cos(a) * R, y = O[i].y + Math.sin(a) * R; if (x < 7 || y < 7 || x > LW - 7 || y > LH - 7) continue; let z = 0; O.forEach((o, h) => { if (Math.hypot(o.x - x, o.y - y) < o.r + LARGO) z |= 1 << h; }); V.push({ x, y, z }); }
  q = { O, V, E: new Map(), S: new Map(), D: null }; GEO.set(m, q); return q;
}
function taglia(O, x1, y1, x2, y2) { const dx = x2 - x1, dy = y2 - y1, l = dx * dx + dy * dy || 1; let z = 0; for (let h = 0; h < O.length; h++) { const o = O[h], t = Math.max(0, Math.min(1, ((o.x - x1) * dx + (o.y - y1) * dy) / l)), ex = x1 + dx * t - o.x, ey = y1 + dy * t - o.y, R = o.r + LARGO; if (ex * ex + ey * ey < R * R - .01) z |= 1 << h; } return z; }
// strada più corta da un punto a un pianeta, girando attorno a ciò che c'è in mezzo. escl: pianeta di partenza, che non fa da ostacolo
function cerca(m, x, y, b, escl = -1) {
  const { O, V, E } = geo(m), B = O[b], via = ~((1 << b) | (escl >= 0 ? 1 << escl : 0)); if (!(taglia(O, x, y, B.x, B.y) & via)) return [[x, y], [B.x, B.y]];
  const n = V.length, d = new Float64Array(n + 1).fill(1e9), da = new Int16Array(n + 1).fill(-1), fatto = new Uint8Array(n + 1);
  for (let i = 0; i < n; i++) if (!(V[i].z & via) && !(taglia(O, x, y, V[i].x, V[i].y) & via)) { d[i] = Math.hypot(V[i].x - x, V[i].y - y); }
  for (;;) {
    let u = -1; for (let i = 0; i <= n; i++) if (!fatto[i] && d[i] < 1e9 && (u < 0 || d[i] < d[u])) u = i; if (u < 0) return null; if (u === n) break; fatto[u] = 1; const p = V[u];
    if (!(taglia(O, p.x, p.y, B.x, B.y) & via)) { const z = d[u] + Math.hypot(p.x - B.x, p.y - B.y); if (z < d[n]) { d[n] = z; da[n] = u; } }
    for (let i = 0; i < n; i++) { if (fatto[i] || V[i].z & via) continue; const l = Math.hypot(V[i].x - p.x, V[i].y - p.y); if (d[u] + l >= d[i]) continue; const k = u < i ? u * 999 + i : i * 999 + u; let z = E.get(k); if (z === undefined) E.set(k, z = taglia(O, p.x, p.y, V[i].x, V[i].y)); if (z & via) continue; d[i] = d[u] + l; da[i] = u; }
  }
  const R = [[B.x, B.y]]; for (let i = da[n]; i >= 0; i = da[i]) R.push([V[i].x, V[i].y]); R.push([x, y]); return R.reverse();
}
// smussa e campiona a passo costante → { p: [x, y, …], L }
function liscia(R) {
  for (let k = 0; k < 3 && R.length > 2; k++) { const Q = [R[0]], lim = [8, 4, 2][k]; for (let i = 1; i < R.length - 1; i++) for (const j of [i - 1, i + 1]) { const [a, b] = [R[i], R[j]], l = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1, u = Math.min(.3, lim / l); Q.push([a[0] + (b[0] - a[0]) * u, a[1] + (b[1] - a[1]) * u]); } Q.push(R.at(-1)); R = Q; }
  const p = [], f = v => Math.round(v * 10) / 10; let resto = 0, L = 0; p.push(f(R[0][0]), f(R[0][1]));
  for (let i = 0; i < R.length - 1; i++) { const [a, b] = [R[i], R[i + 1]], l = Math.hypot(b[0] - a[0], b[1] - a[1]); let s = CAMPO - resto; while (s <= l) { p.push(f(a[0] + (b[0] - a[0]) * s / l), f(a[1] + (b[1] - a[1]) * s / l)); s += CAMPO; } resto = l - (s - CAMPO); L += l; }
  p.push(f(R.at(-1)[0]), f(R.at(-1)[1])); return { p, L };
}
export function strada(m, a, b) {
  const q = geo(m), k = a * 64 + b; let s = q.S.get(k); if (s) return s; const o = q.S.get(b * 64 + a);
  if (o) { const p = []; for (let i = o.p.length - 2; i >= 0; i -= 2) p.push(o.p[i], o.p[i + 1]); s = { p, L: o.L, inv: true }; } else { const R = cerca(m, m.P[a].x, m.P[a].y, b, a); if (!R) return null; s = liscia(R); }
  s.zone = m.P.map((z, i) => z.k === 'bastione' && i !== a ? conta(s.p, z) : 0); q.S.set(k, s); return s;
}
const conta = (p, z) => { let n = 0; for (let i = 0; i < p.length; i += 2) { const d = Math.hypot(p[i] - z.x, p[i + 1] - z.y); if (d < z.r + TIPI.bastione.t && d > z.r) n++; } return n * CAMPO; };
// punto e direzione a distanza s lungo una rotta
export function punto(f, s, o) { const n = f.p.length / 2 - 1, u = s / CAMPO, i = u < 0 ? 0 : u >= n - 1 ? n - 1 : u | 0, a = i * 2, x1 = f.p[a], y1 = f.p[a + 1], x2 = f.p[a + 2], y2 = f.p[a + 3], l = Math.sqrt((x2 - x1) ** 2 + (y2 - y1) ** 2) || 1, k = (s - i * CAMPO) / l; o.dx = (x2 - x1) / l; o.dy = (y2 - y1) / l; o.x = x1 + (x2 - x1) * k; o.y = y1 + (y2 - y1) * k; return o; }
const Z = {};
export const durata = (m, a, b) => { const s = strada(m, a, b); return Math.max(.3, (s.L - m.P[a].r - m.P[b].r * .9) / (VEL * TIPI[m.P[a].k].v)); };

// ---------- ordini ----------
export const quante = (p, q) => Math.floor(p.n * q + .001);
export function manda(m, o, a, b, q) {
  const A = m.P[a], n = quante(A, q); if (a === b || A.o !== o || n < 1 || !m.P[b]) return null; const s = strada(m, a, b); A.n -= n; const col = n < 6 ? 2 : n < 16 ? 3 : n < 40 ? 4 : 5;
  const f = { id: m.id++, o, da: a, a: b, t0: m.t, v: VEL * TIPI[A.k].v, p: s.p, L: s.L, r0: A.r, n: [] };
  for (let i = 0; i < n; i++) { const c = i % col, w = (c - (col - 1) / 2) * SCARTO; f.n.push({ s: A.r * .5 - Math.floor(i / col) * 8.5 - Math.abs(c - (col - 1) / 2) * 2.4, w, k: caso(m) * .4, ex: 0, ey: 0, x: A.x, y: A.y, px: A.x, py: A.y, h: 0 }); }
  m.F.push(f); m.ev?.push(['parte', f]); return f;
}
// una flotta in viaggio cambia meta: serve a fingere, a tornare indietro, a tagliare la strada
export function devia(m, o, id, b) {
  const f = m.F.find(x => x.id === id); if (!f || f.o !== o || f.a === b || !m.P[b]) return null; const A = m.P[f.da], casa = A.o === o; const fuori = []; for (const n of f.n) if (n.s < f.r0 && casa) A.n++; else fuori.push(n); f.n = fuori; if (!fuori.length) { m.F = m.F.filter(x => x !== f); return null; }
  let x = 0, y = 0; for (const n of fuori) { x += n.x; y += n.y; } x /= fuori.length; y /= fuori.length; let v = fuori[0], md = 1e9; for (const n of fuori) { const d = Math.hypot(n.x - x, n.y - y); if (d < md) { md = d; v = n; } } x = v.x; y = v.y;
  const B = m.P[b]; let dentro = -1; geo(m).O.forEach((p, i) => { if (Math.hypot(p.x - x, p.y - y) < p.r + LARGO) dentro = i; }); const R = cerca(m, x, y, b, dentro) || [[x, y], [B.x, B.y]], s = liscia(R); if (s.p.length < 4) return null;
  const dx = R[1][0] - x, dy = R[1][1] - y, l = Math.hypot(dx, dy) || 1; fuori.sort((p, q) => ((q.x - x) * dx + (q.y - y) * dy) - ((p.x - x) * dx + (p.y - y) * dy)); const col = new Set(fuori.map(n => n.w)).size, W = [...new Set(fuori.map(n => n.w))].sort((a, c) => a - c), n0 = Math.floor((fuori.length - 1) / col); f.p = s.p; f.L = s.L; f.r0 = -1e9; f.da2 = f.da; f.a = b; f.t1 = m.t;
  // si mettono in fila da capo: la differenza fra dove sono e dove dovrebbero essere si riassorbe volando
  for (let i = 0; i < fuori.length; i += col) { const g = fuori.slice(i, i + col).sort((p, q) => ((p.x - x) * -dy + (p.y - y) * dx) - ((q.x - x) * -dy + (q.y - y) * dx)); g.forEach((n, j) => { n.w = W[j]; n.s = (n0 / 2 - i / col) * 8.5; punto(f, n.s, Z); n.ex = n.x - (Z.x - Z.dy * n.w); n.ey = n.y - (Z.y + Z.dx * n.w); }); }
  m.ev?.push(['devia', f]); return f;
}

// ---------- il tempo passa ----------
const TIR = .5; // probabilità che un colpo vada a segno
export function passa(m, dt = PASSO) {
  m.t += dt; const { P, F } = m, G = new Map(), cel = 16; let molti = false;
  for (const p of P) if (p.o >= 0 && p.n < p.cap) p.n = Math.min(p.cap, p.n + p.rate * dt);
  // chi è in volo e dove
  const chi = new Set(F.map(f => f.o)); molti = chi.size > 1; const T = P.filter(p => p.k === 'bastione' && p.o >= 0 && p.n >= 1);
  if (molti || T.length) for (const f of F) for (const n of f.n) { if (n.s < f.r0) continue; const k = ((n.x / cel) | 0) * 64 + ((n.y / cel) | 0); let L = G.get(k); if (!L) G.set(k, L = []); n.o = f.o; n.z = false; L.push(n); }
  if (T.length) for (const p of T) { p.sh -= dt; if (p.sh > 0) continue; const R = p.r + TIPI.bastione.t; let b, md = R * R; for (const f of F) if (f.o !== p.o) for (const n of f.n) { if (n.s < f.r0 || n.z) continue; const d = (n.x - p.x) ** 2 + (n.y - p.y) ** 2; if (d < md) { md = d; b = n; } } if (b) { b.z = true; p.sh = BR; m.ev?.push(['cannone', p, b]); } }
  for (const f of F) {
    const B = P[f.a], fine = f.L - B.r * .9, ult = new Map(); // ult: chi sta davanti, corsia per corsia
    for (const n of f.n) {
      let nem = null; const vis = n.s >= f.r0;
      if (vis && molti) { let md = TIRO * TIRO; const cx = (n.x / cel) | 0, cy = (n.y / cel) | 0; for (let i = cx - 1; i <= cx + 1; i++) for (let j = cy - 1; j <= cy + 1; j++) { const L = G.get(i * 64 + j); if (L) for (const e of L) if (e.o !== f.o) { const d = (e.x - n.x) ** 2 + (e.y - n.y) ** 2; if (d < md) { md = d; nem = e; } } } }
      n.k -= dt; if (nem && n.k <= 0) { n.k = .35 + caso(m) * .4; const va = caso(m) < TIR; if (va) nem.z = true; m.ev?.push(['colpo', n, nem, va, f.o]); }
      const v = f.v * (nem ? .22 : 1); n.vv = (n.vv ?? v) + (v - (n.vv ?? v)) * Math.min(1, dt * 6); let s = n.s + n.vv * dt; const d = ult.get(n.w); if (d !== undefined && s > d - 5) s = Math.max(n.s, d - 5); ult.set(n.w, s); n.s = s;
      if (n.ex || n.ey) { const e = Math.exp(-dt * 2.2); n.ex *= e; n.ey *= e; if (Math.abs(n.ex) + Math.abs(n.ey) < .15) n.ex = n.ey = 0; }
      punto(f, s, Z); const k = Math.min(1, Math.max(.15, (s - (f.r0 > 0 ? f.r0 * .7 : -99)) / 26)), w = n.w * k; n.px = n.x; n.py = n.y; let x = Z.x - Z.dy * w + n.ex, y = Z.y + Z.dx * w + n.ey;
      if (n.ex || n.ey) for (const o of geo(m).O) { if (o === B) continue; const q = Math.hypot(x - o.x, y - o.y), R = o.r + 4; if (q < R && q > .1) { x = o.x + (x - o.x) / q * R; y = o.y + (y - o.y) / q * R; } }
      const mx = x - n.px, my = y - n.py, md = mx * mx + my * my; if (md > 7 && f.r0 < 0) { const l = 2.6 / Math.sqrt(md); x = n.px + mx * l; y = n.py + my * l; } n.x = x; n.y = y;
      if (s >= fine && !n.z) { n.z = true; n.arr = true; }
    }
  }
  // arrivi e perdite, dopo che tutti hanno mosso
  for (const f of F) {
    let via = false; for (const n of f.n) {
      if (!n.z) continue; via = true; if (!n.arr) { m.persi[f.o]++; m.ev?.push(['cade', n, f.o]); continue; }
      const B = P[f.a]; if (B.o === f.o) { B.n++; continue; } m.persi[f.o]++; B.n -= 1 / dif(m, B.k); if (B.o >= 0) m.persi[B.o] += 1 / dif(m, B.k); m.ev?.push(['urto', n, B, f.o]);
      if (B.n < 0) { const prima = B.o; B.o = f.o; B.n = 0; B.sh = 1; m.presi[f.o]++; m.ev?.push(['preso', B, prima, f.o]); }
    } if (via) f.n = f.n.filter(n => !n.z);
  }
  if (F.some(f => !f.n.length)) m.F = F.filter(f => f.n.length);
  if (((m.t / dt) | 0) % 15 === 0) esito(m);
}
export const forze = m => { const f = Array(m.N).fill(0); for (const p of m.P) if (p.o >= 0) f[p.o] += p.n; for (const x of m.F) f[x.o] += x.n.length; return f; };
export const resa = m => { const f = Array(m.N).fill(0); for (const p of m.P) if (p.o >= 0) f[p.o] += p.rate; return f; };
function esito(m) {
  if (m.vince !== null) return; const f = forze(m), pr = resa(m);
  for (let i = 0; i < m.N; i++) if (!m.fuori[i] && !pr[i] && !m.F.some(x => x.o === i)) { m.fuori[i] = true; m.ev?.push(['fuori', i]); }
  const vivi = m.fuori.map((x, i) => i).filter(i => !m.fuori[i]); if (vivi.length === 1) { m.vince = vivi[0]; return; }
  // resa: chi domina nettamente per dieci secondi ha vinto
  const tot = f.reduce((a, b) => a + b, 0) + pr.reduce((a, b) => a + b, 0) * 20, capo = vivi.reduce((a, b) => f[a] + pr[a] * 20 > f[b] + pr[b] * 20 ? a : b); m.dom = f[capo] + pr[capo] * 20 > tot * .88 ? m.dom + .5 : 0; if (m.dom >= 10) { m.vince = capo; m.resa = true; }
}

// ---------- previsione: la stessa che vede chi gioca ----------
// arrivi in un pianeta: [quando, di chi, quante]
export function arrivi(m, b, vede = () => true) { const L = []; for (const f of m.F) if (f.a === b && vede(f)) { let s = 0; for (const n of f.n) s += n.s; const t = (f.L - m.P[b].r * .9 - s / f.n.length) / f.v; L.push([Math.max(0, t), f.o, f.n.length]); } return L.sort((a, c) => a[0] - c[0]); }
// com'è il pianeta fra T secondi → { o, n }, più il minimo di navi raggiunto mentre resta di chi è adesso
export function prevedi(m, b, T, A = arrivi(m, b), n0 = m.P[b].n) {
  const B = m.P[b], d = dif(m, B.k); let o = B.o, n = n0, t = 0, min = n, cade = null; const cresci = a => { if (o >= 0 && n < B.cap) n = Math.min(B.cap, n + B.rate * (a - t)); t = a; };
  for (const [a, c, q] of A) { if (a > T) break; cresci(a); if (c === o) n += q; else { n -= q / d; if (n < 0) { if (cade === null) cade = [a, -n * d]; o = c; n = -n * d; } } if (o === B.o) min = Math.min(min, n); }
  cresci(T); return { o, n, min: cade ? 0 : min, cade };
}
// navi che i bastioni nemici abbattono lungo la strada
export const pedaggio = (m, o, a, b, v) => { let n = 0; const s = strada(m, a, b); for (let i = 0; i < m.P.length; i++) if (s.zone[i] && m.P[i].o >= 0 && m.P[i].o !== o) n += s.zone[i] / v / BR; return n; };

// ---------- avversari ----------
// ogni: secondi fra un pensiero e l'altro; mano: secondi per ogni trascinamento; ritardo: dopo quanto si accorge di una flotta
// err: quanto sbaglia le stime; marg: navi in più per sicurezza; difende, aspetta (somma più pianeti), devia, finte
export const LIV = {
  facile: { ogni: 6.5, mano: 1.1, ritardo: 3, err: .4, marg: .1, fonti: 1, difende: .25, pigro: .4, prud: .1, antic: 0, retro: .95 },
  medio: { ogni: 3.4, mano: .7, ritardo: 1.4, err: .15, marg: .18, fonti: 3, difende: .85, pigro: .08, prud: .8, antic: .2, retro: .8, vista: 20, rami: 4, tl: 5, giro: 8, cv: .01 },
  difficile: { ogni: 1.5, mano: .4, ritardo: .7, err: .05, marg: .2, fonti: 5, difende: 1, pigro: 0, devia: true, finte: .05, evac: true, vista: 20, rami: 8, tl: 4, giro: 6, cv: .02, prud: .5, antic: .2, retro: .8 },
};
// livello intermedio per la campagna: x da 0 (facile) a 2 (difficile)
export function livello(x) { const L = [LIV.facile, LIV.medio, LIV.difficile], i = Math.min(1, Math.max(0, Math.floor(x))), k = Math.min(1, Math.max(0, x - i)), a = L[i], b = L[i + 1], o = {}; for (const c of new Set([...Object.keys(a), ...Object.keys(b)])) o[c] = typeof (a[c] ?? b[c]) === 'boolean' ? (k > .5 ? b[c] : a[c]) || false : (a[c] ?? 0) + ((b[c] ?? 0) - (a[c] ?? 0)) * k; o.fonti = Math.round(o.fonti); o.rami = Math.round(o.rami || 0); o.vista = k > .5 || !a.vista && !b.vista ? b.vista || 0 : a.vista || 0; return o; }

export class Mente {
  constructor(io, L, sd = 1) { this.io = io; this.L = L; this.C = []; this.t = 0; this.g = { sd: sd * 31 + io }; this.tp = 1.5 + this.r() * 2; this.umore = 'neutro'; }
  r() { return caso(this.g); }
  // chiamata a ogni passo: pensa ogni tanto, e dà un ordine alla volta come una mano sola
  vivi(m, dt) {
    if (m.fuori[this.io] || m.vince !== null) return; this.t += dt; this.tm = (this.tm || 0) - dt; const { L } = this;
    if (this.C.length) { if (this.tm <= 0) { const c = this.C.shift(); this.fai(m, c); this.tm = L.mano; } return; }
    if (this.t < this.tp) return; this.tp = this.t + L.ogni * (.7 + this.r() * .6); if (this.r() < L.pigro) return; this.C = this.pensa(m) || [];
  }
  fai(m, c) { const { io } = this, P = m.P; if (c.f) { const f = m.F.find(x => x.id === c.f); if (f) devia(m, io, c.f, c.b); return; } if (P[c.a].o !== io) return; const f = manda(m, io, c.a, c.b, c.q); if (f && c.poi !== undefined) this.finta = { f: f.id, b: c.poi, t: this.t + durata(m, c.a, c.b) * .45 }; }
  pensa(m) {
    const { io } = this, w = 1 - Math.max(0, Math.min(1, (m.t - USURA[0]) / (USURA[1] - USURA[0]))), L = w === 1 ? this.L : { ...this.L, prud: this.L.prud * (.25 + .75 * w), antic: this.L.antic * w, marg: this.L.marg * (.4 + .6 * w), giro: (this.L.giro || 99) + (1 - w) * 12, cv: (this.L.cv || 0) * w }, P = m.P, mio = P.map((p, i) => i).filter(i => P[i].o === io), vede = f => f.o === io || m.t - (f.t1 ?? f.t0) > L.ritardo, A = P.map((_, i) => arrivi(m, i, vede)), st = v => v * (1 + (this.r() - .5) * 2 * L.err);
    if (this.finta) { const q = this.finta; if (!m.F.some(f => f.id === q.f)) this.finta = null; else if (this.t >= q.t) { this.finta = null; return [{ f: q.f, b: q.b }]; } }
    const nem = P.map((p, i) => i).filter(i => P[i].o >= 0 && P[i].o !== io), lib = P.map(() => 0), pericolo = [];
    for (const i of mio) {
      const p = P[i], v = prevedi(m, i, 60, A[i]); if (v.cade) { pericolo.push([v.cade[0], i, v.cade[1]]); continue; }
      let min = nem.length ? Math.max(0, ...nem.map(e => st(P[e].n) * .5 / dif(m, p.k) * Math.exp(-durata(m, e, i) / 5))) : 0; min *= L.prud; lib[i] = Math.max(0, Math.min(p.n, v.min) - min);
    }
    const quota = (i, x) => { for (const q of QUOTE) if (quante(P[i], q) >= x) return q; return 0; }, max = i => { let z = 0; for (const q of QUOTE) if (quante(P[i], q) <= lib[i] + .5) z = quante(P[i], q); return z; };
    // 1. difendere chi sta per cadere, se si arriva in tempo
    pericolo.sort((a, b) => P[b[1]].rate - P[a[1]].rate); this.umore = pericolo.length ? 'incerto' : 'pensa';
    for (const [t, i, manca] of pericolo) { if (L.vista || this.r() > L.difende) continue; const S = mio.filter(j => j !== i && max(j) > 0 && durata(m, j, i) < t + 1).sort((a, b) => durata(m, a, i) - durata(m, b, i)), O = []; let serve = manca / dif(m, P[i].k) * (1 + L.marg) + 2; for (const j of S) { if (serve <= 0 || O.length >= L.fonti) break; const x = Math.min(max(j), Math.max(1, serve)), q = quota(j, x); if (!q) continue; O.push({ a: j, b: i, q }); serve -= quante(P[j], q); } if (serve <= 0 && O.length) return O;
      if (L.evac && t < 4 && P[i].n > 6) { const c = [...mio.filter(j => j !== i && !pericolo.some(q => q[1] === j)), ...P.map((p, j) => j).filter(j => P[j].o < 0 && P[j].n * dif(m, P[j].k) < P[i].n)].sort((a, b) => durata(m, i, a) - durata(m, i, b))[0]; if (c !== undefined) return [{ a: i, b: c, q: 1 }]; } }
    // 2. flotte che non servono più: tornano o cambiano meta
    if (L.devia) for (const f of m.F) if (f.o === io && P[f.a].o !== io) { const v = prevedi(m, f.a, 90, A[f.a]); if (v.o !== io && f.n.length > 3) { let b = -1, md = 1e9; let x = f.n[0].x, y = f.n[0].y; for (let i = 0; i < P.length; i++) { if (i === f.a) continue; const d = Math.hypot(P[i].x - x, P[i].y - y), buono = P[i].o === io || prevedi(m, i, d / f.v, A[i]).n * dif(m, P[i].k) * 1.15 + 2 < f.n.length; if (buono && d - (P[i].o === io ? 0 : 60) < md) { md = d - (P[i].o === io ? 0 : 60); b = i; } } const res = (f.L - f.n[0].s); if (b >= 0 && res > 25) return [{ f: f.id, b }]; } }
    // 3. attaccare: per ogni bersaglio, i pianeti più vicini che insieme bastano
    let best = null; const cand = []; const pro = mio.filter(i => max(i) > 0);
    for (let b = 0; b < P.length; b++) {
      const B = P[b], d = dif(m, B.k), fin = prevedi(m, b, 90, A[b]); if (fin.o === io) continue; if (B.o === io && !fin.cade) continue; const S = pro.filter(i => i !== b).sort((x, y) => durata(m, x, b) - durata(m, y, b)).slice(0, L.fonti); let T = 0, somma = 0; const O = [];
      for (const i of S) { if (O.length && durata(m, i, b) > durata(m, O[0].a, b) + (L.giro || 99)) break;
        T = Math.max(T, durata(m, i, b) + O.length * L.mano + .6); const v = prevedi(m, b, T, A[b]); if (v.o === io) break; let serve = (v.o < 0 ? v.n * d * (1 + (this.r() - .3) * L.err) + 1 : st(v.n) * d * (1 + L.marg) + 2) + pedaggio(m, io, i, b, VEL * TIPI[P[i].k].v);
        if (v.o >= 0) { for (const e of nem) if (e !== b && P[e].o === v.o && durata(m, e, b) + L.ritardo < T) serve += st(P[e].n) * L.antic; }
        const avanza = max(i), x = Math.min(avanza, Math.ceil(serve - somma)); const q = quota(i, x); if (!q) continue; O.push({ a: i, b, q }); somma += quante(P[i], q);
        if (somma >= serve) { const guad = (B.rate * (v.o >= 0 ? 1.7 : 1) + (B.k === 'gigante' ? .25 : B.k === 'bastione' ? .2 : 0)) * 45 + (v.o >= 0 ? v.n * .5 : 0), pt = guad / (v.n * d + 8) / (1 + T / (L.tl || 9)) * (1 + (this.r() - .5) * L.err); const c = { pt, O: [...O], b, T, v }; cand.push(c); if (!best || pt > best.pt) best = c; break; }
      }
    }
    if (L.vista) {
      const D = geo(m).D ??= P.map((_, i) => P.map((_, j) => i === j ? 0 : durata(m, i, j))), base = [], altri = P.map((p, i) => i).filter(i => P[i].o === io && lib[i] < P[i].n); for (let i = 0; i < P.length; i++) for (const [t, o, n] of A[i]) base.push([t, o, n, i]);
      cand.sort((x, y) => y.pt - x.pt); const C = [{ O: [] }, ...cand.slice(0, L.rami)], dif = this.difese(m, mio, pericolo, A); C.push(...dif);
      for (const c of cand.slice(0, L.pieni || 0)) if (c.O.some(x => x.q < 1)) C.push({ ...c, O: c.O.map(x => ({ ...x, q: 1 })), pieno: true }); const M = this.avanti(m, mio, nem); if (M) C.push({ O: [M] });
      let top = null; for (const c of C) { let v = guarda(m, io, D, base, c.O, L.vista, L.mano) + (c.O.length ? 0 : .4); for (const x of c.O) v -= (L.cv || 0) * quante(P[x.a], x.q) * D[x.a][x.b]; if (!top || v > top.v) top = { v, c }; }
      best = top.c; if (!best.O.length) return []; best.pt ??= 1; if (!best.b) return best.O;
    }
    if (best && best.pt > (L.soglia ?? .22)) { this.umore = 'sicuro';
      if (L.finte && nem.length > 2 && this.r() < L.finte * 2 && best.O.length === 1) { const c = best.O[0], z = nem.filter(e => e !== c.b).sort((x, y) => durata(m, c.a, x) - durata(m, c.a, y))[0]; if (z !== undefined && durata(m, c.a, z) < 7) return [{ a: c.a, b: z, q: c.q, poi: c.b }]; }
      // chi sta più lontano parte per primo
      return best.O.sort((x, y) => durata(m, y.a, y.b) - durata(m, x.a, x.b)); }
    // 4. portare avanti le navi ferme nelle retrovie
    if (L.fonti > 1) { const c = this.avanti(m, mio, nem, lib); if (c) return [c]; }
    return [];
  }
  avanti(m, mio, nem, lib) {
    const P = m.P, L = this.L; if (!nem.length) return null; const fr = i => Math.min(...nem.map(e => durata(m, e, i))); let c = null;
    for (const i of mio) { if (P[i].n < P[i].cap * L.retro || lib && lib[i] < P[i].n * .5) continue; const v = mio.filter(j => j !== i && fr(j) < fr(i) - 1.2 && P[j].n < P[j].cap * 1.6).sort((x, y) => durata(m, i, x) + fr(x) * .8 - durata(m, i, y) - fr(y) * .8)[0]; if (v !== undefined && (!c || P[i].n > P[c.a].n)) c = { a: i, b: v, q: .5 }; } return c;
  }
  // tutte le difese possibili di chi sta per cadere, anche in parte, e la fuga
  difese(m, mio, pericolo) {
    const P = m.P, C = []; for (const [t, i, manca] of pericolo.slice(0, 3)) { const S = mio.filter(j => j !== i && P[j].n >= 4).sort((a, b) => durata(m, a, i) - durata(m, b, i)), O = []; let serve = manca / dif(m, P[i].k) * 1.15 + 1; for (const j of S.slice(0, this.L.fonti)) { if (serve <= 0) break; let q = 1; for (const x of QUOTE) if (quante(P[j], x) >= serve) { q = x; break; } O.push({ a: j, b: i, q }); serve -= quante(P[j], q); } if (O.length) C.push({ O }); if (S[0] !== undefined && t < 5) C.push({ O: [{ a: i, b: S[0], q: 1 }] }); } return C;
  }
}
// Sguardo avanti: una partita in piccolo, senza navi una per una, dove tutti giocano in modo semplice per `vista` secondi. Dice quanto conviene una mossa.
function guarda(m, io, D, base, O, vista, mano) {
  const Q = m.P, n = Q.length, o = new Int8Array(n), k = new Float64Array(n), d = Q.map(p => dif(m, p.k)), F = base.map(x => [...x]); for (let i = 0; i < n; i++) { o[i] = Q[i].o; k[i] = Q[i].n; }
  O.forEach((c, i) => { const x = Math.floor(k[c.a] * c.q); k[c.a] -= x; F.push([D[c.a][c.b] + i * mano, io, x, c.b]); }); const dt = 1.5;
  for (let t = dt, g = 0; t <= vista; t += dt, g++) {
    for (let i = 0; i < n; i++) if (o[i] >= 0 && k[i] < Q[i].cap) k[i] += Q[i].rate * dt;
    for (let i = F.length - 1; i >= 0; i--) if (F[i][0] <= t) { const [, c, x, b] = F[i]; F.splice(i, 1); if (o[b] === c) k[b] += x; else { k[b] -= x / d[b]; if (k[b] < 0) { o[b] = c; k[b] = -k[b] * d[b]; } } }
    for (let c = 0; c < m.N; c++) { if ((g + c) % 2) continue; let bp = 0, ba = -1, bb = -1; // una mossa ogni tre secondi a testa: la più redditizia
      for (let a = 0; a < n; a++) { if (o[a] !== c || k[a] < 8) continue; for (let b = 0; b < n; b++) { if (o[b] === c || b === a) continue; let arr = 0; for (const f of F) if (f[3] === b) arr += f[1] === c ? f[2] : 0; const T = D[a][b], serve = (k[b] + (o[b] >= 0 ? Q[b].rate * T : 0)) * d[b] + 1.5; if (arr > serve || k[a] + arr < serve) continue; const p = Q[b].rate * (o[b] >= 0 ? 1.7 : 1) / (serve + 4) / (1 + T / 9); if (p > bp) { bp = p; ba = a; bb = b; } } }
      if (ba >= 0) { const x = Math.floor(k[ba]); k[ba] -= x; F.push([t + D[ba][bb], c, x, bb]); } }
  }
  const f = new Float64Array(m.N); for (let i = 0; i < n; i++) if (o[i] >= 0) f[o[i]] += k[i] + Q[i].rate * 40; for (const x of F) f[x[1]] += x[2]; let alt = 0; for (let i = 0; i < m.N; i++) if (i !== io) alt = Math.max(alt, f[i]); return f[io] - (m.N > 2 ? .6 : 1) * alt;
}
// giocatori di prova
export class Ingordo { constructor(io, sd) { this.io = io; this.g = { sd }; this.t = 1.5; } vivi(m, dt) { this.t -= dt; if (this.t > 0) return; this.t = 1.6; const P = m.P, a = P.map((p, i) => i).filter(i => P[i].o === this.io).sort((x, y) => P[y].n - P[x].n)[0]; if (a === undefined || P[a].n < 8) return; const b = P.map((p, i) => i).filter(i => P[i].o !== this.io).sort((x, y) => P[x].n + durata(m, a, x) * 2 - P[y].n - durata(m, a, y) * 2)[0]; if (b !== undefined) manda(m, this.io, a, b, 1); } }
export class Caso { constructor(io, sd) { this.io = io; this.g = { sd }; this.t = 1.5; } vivi(m, dt) { this.t -= dt; if (this.t > 0) return; this.t = 1.6; const P = m.P, M = P.map((p, i) => i).filter(i => P[i].o === this.io); if (!M.length) return; manda(m, this.io, M[Math.floor(caso(this.g) * M.length)], Math.floor(caso(this.g) * P.length), QUOTE[Math.floor(caso(this.g) * 3)]); } }

// ---------- campagna: 40 cieli, sempre gli stessi per tutti ----------
export const CIELI = ['La Rada', 'Il Timone', 'La Lancetta', 'Il Setaccio', 'La Brace', 'Il Nodo', 'La Chiusa', 'Il Mantice', 'La Vedetta', 'Il Guado', 'La Ghiera', 'Il Bilanciere', 'La Soglia', 'Il Pettine', 'La Falce', 'Il Crogiolo', 'La Spola', 'Il Rostro', 'La Fibbia', 'Il Pendolo', 'La Gora', 'Il Vomere', 'La Lanterna', 'Il Cardine', 'La Cote', 'Il Telaio', 'La Chiglia', 'Il Morso', 'La Ruota', 'Il Fanale', 'La Tenaglia', 'Il Varco', 'La Sartia', 'Il Maglio', 'La Volta', 'Il Gorgo', 'La Corona nera', 'Il Vaglio', 'La Lama', 'L’ultimo faro'];
export function missione(i) {
  const avv = i < 6 ? 1 : i % 5 === 4 ? 3 : i % 5 === 2 ? 2 : 1, tipi = i < 2 ? ['vivo'] : i < 4 ? ['vivo', 'fucina'] : i < 6 ? ['vivo', 'fucina', 'bastione'] : ['vivo', 'fucina', 'bastione', 'gigante'];
  return { sd: 1000 + i * 37, avv, tipi, forma: i < 2 ? 'fronte' : FORME[(i * 3 + (i / 5 | 0)) % 5], forza: i < 2 ? 0 : Math.min(avv === 3 ? 1.45 : 2, i / 39 * 2 + .06), nome: CIELI[i] };
}
// chi ragiona bene coi tempi di una mano umana: serve nelle prove
export const UMANO = { ...LIV.difficile, ogni: 2.4, mano: .8, ritardo: .9, finte: 0 };
