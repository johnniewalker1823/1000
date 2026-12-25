// Generatore di schemi di parole crociate. pool: parole; n: lato; r: caso. Restituisce { n, c: lettere o null per le nere } oppure null.
export function indice(pool) {
  const per = {}; for (const w of pool) (per[w.length] ??= []).push(w);
  const I = {}; for (const [k, L] of Object.entries(per)) { const N = L.length, B = (N + 31) >> 5, m = Array.from({ length: +k }, () => ({})); L.forEach((w, i) => { for (let p = 0; p < +k; p++) (m[p][w[p]] ??= new Uint32Array(B))[i >> 5] |= 1 << (i & 31); }); const tutti = new Uint32Array(B).fill(0xffffffff); if (N & 31) tutti[B - 1] = (1 << (N & 31)) - 1; I[k] = { L, B, m, tutti }; } return I;
}
const conta = b => { let c = 0; for (let v of b) { v -= (v >>> 1) & 0x55555555; v = (v & 0x33333333) + ((v >>> 2) & 0x33333333); c += Math.imul((v + (v >>> 4)) & 0x0f0f0f0f, 0x01010101) >>> 24; } return c; };
export function corse(c, n) { const S = []; for (const o of [1, 0]) for (let a = 0; a < n; a++) { let p = []; for (let b = 0; b <= n; b++) { const i = o ? a * n + b : b * n + a; if (b < n && c[i] !== null) p.push(i); else { if (p.length > 1) S.push({ o, p }); p = []; } } } return S; }
function trama(n, r, dens, maxL, lib = .5) {
  for (let t = 0; t < 200; t++) {
    const c = Array(n * n).fill(''), sim = r() < .75, tot = Math.round(n * n * dens); let g = 0, k = 0;
    while (k < tot && g++ < 400) { const i = r.int(0, n * n - 1), j = sim ? n * n - 1 - i : i; if (c[i] === null) continue; const v = q => { const x = q % n, y = q / n | 0; return [x && q - 1, x < n - 1 && q + 1, y && q - n, y < n - 1 && q + n].filter(z => z !== false && z !== 0 || z === 0 && q === 1 || z === 0 && q === n); }; if (v(i).some(z => c[z] === null)) continue; c[i] = c[j] = null; k += i === j ? 1 : 2; }
    for (let g = 0; g < 60; g++) { const l = corse(c, n).filter(s => s.p.length > maxL); if (!l.length) break; const s = r.pick(l), i = s.p[r.int(2, s.p.length - 3)]; c[i] = null; if (sim) c[n * n - 1 - i] = null; }
    if (corse(c, n).some(s => s.p.length > maxL)) continue; const S = corse(c, n), dentro = {}; for (const s of S) for (const i of s.p) dentro[i] = (dentro[i] || 0) + 1; if (c.some((x, i) => x !== null && !dentro[i])) continue; const sole = c.filter((x, i) => x !== null && dentro[i] === 1).length; if (sole > n * lib) continue;
    const vis = new Set(), st = [c.findIndex(x => x !== null)]; while (st.length) { const i = st.pop(); if (vis.has(i) || c[i] === null) continue; vis.add(i); const x = i % n; if (x) st.push(i - 1); if (x < n - 1) st.push(i + 1); if (i >= n) st.push(i - n); if (i < n * n - n) st.push(i + n); } if (vis.size === c.filter(x => x !== null).length) return c;
  }
  return null;
}
export function denso(I, n, r, { dens = .2, maxL = 7, ms = 2500, passiMax = 900, lib = .5, vieta = new Set() } = {}) {
  const fine = Date.now() + ms;
  while (Date.now() < fine) {
    const c = trama(n, r, dens + r() * .04, maxL, lib); if (!c) continue; const S = corse(c, n); if (S.some(s => !I[s.p.length])) continue; const per = {}; S.forEach((s, k) => s.p.forEach((i, q) => (per[i] ??= []).push([k, q]))); const usate = new Set(vieta), dom = S.map(s => I[s.p.length].tutti), fatto = S.map(() => 0); let passi = 0;
    const va = q => {
      if (q === S.length) return true; if (++passi > passiMax || Date.now() > fine) return false; let k = -1, m = 1e9; for (let i = 0; i < S.length; i++) if (!fatto[i]) { const x = conta(dom[i]); if (!x) return false; const v = x / (1 + S[i].p.length * .3); if (v < m) { m = v; k = i; } }
      const J = I[S[k].p.length], C = []; for (let b = 0; b < J.B; b++) for (let v = dom[k][b]; v; v &= v - 1) C.push(b * 32 + 31 - Math.clz32(v & -v)); r.shuffle(C); let provate = 0;
      for (const w of C) {
        const W = J.L[w]; if (usate.has(W)) continue; if (provate++ > 25) break; const vecchi = [], cel = []; let ok = true; fatto[k] = 1; usate.add(W);
        for (let p = 0; p < W.length && ok; p++) { const i = S[k].p[p]; if (c[i]) continue; cel.push(i); c[i] = W[p]; for (const [z, q2] of per[i]) if (z !== k && !fatto[z]) { const Z = I[S[z].p.length], M = Z.m[q2][W[p]]; vecchi.push([z, dom[z]]); if (!M) { ok = false; break; } const nd = new Uint32Array(Z.B); let qual = 0; for (let b = 0; b < Z.B; b++) qual |= nd[b] = dom[z][b] & M[b]; dom[z] = nd; if (!qual) { ok = false; break; } } }
        if (ok && va(q + 1)) return true; for (const [z, d] of vecchi.reverse()) dom[z] = d; for (const i of cel) c[i] = ''; fatto[k] = 0; usate.delete(W);
      }
      return false;
    };
    if (va(0)) return { n, c };
  }
  return null;
}
// schema a incastro libero: gruppi di parole incrociate, anche separati (serve al cinese)
export function sparso(pool, n, r, quante) {
  let best = null; const car = {}, tutte = new Set(pool); for (const w of pool) for (const x of new Set(w)) (car[x] ??= []).push(w);
  for (let t = 0; t < 30; t++) {
    const c = Array(n * n).fill(null), us = []; const va = (w, x, y, o, isola) => {
      let inc = 0, viva = 0; if (x < 0 || y < 0 || (o ? x + w.length > n : y + w.length > n)) return 0; const at = (a, b) => a < 0 || b < 0 || a >= n || b >= n ? null : c[b * n + a]; if (o ? at(x - 1, y) ?? at(x + w.length, y) : at(x, y - 1) ?? at(x, y + w.length)) return 0;
      for (let k = 0; k < w.length; k++) { const a = o ? x + k : x, b = o ? y : y + k, v = at(a, b); if (v === w[k]) { inc++; continue; } if (v) return 0; let run = w[k], p = 1; const [dx, dy] = o ? [0, 1] : [1, 0]; for (; at(a - dx * p, b - dy * p); p++) run = at(a - dx * p, b - dy * p) + run; for (p = 1; at(a + dx * p, b + dy * p); p++) run += at(a + dx * p, b + dy * p); if (run.length > 1) { if (!tutte.has(run) || us.includes(run)) return 0; viva++; } }
      return inc === w.length ? 0 : us.length ? inc ? inc + viva * 2 : isola ? .5 : 0 : .5;
    };
    const metti = (w, x, y, o) => { for (let k = 0; k < w.length; k++) c[(o ? y : y + k) * n + (o ? x + k : x)] = w[k]; us.push(w); }; const w0 = r.pick(pool.filter(w => w.length > 2 || pool.length < 200)); metti(w0, Math.max(0, (n - w0.length) >> 1), n >> 1, 1);
    let ferma = 0; for (let g = 0; g < 4000 && us.length < quante; g++) { if (++ferma > 260) { for (let k = 0; k < 60; k++) { const w = r.pick(pool), x = r.int(0, n - 1), y = r.int(0, n - 1), o = r() < .5 ? 1 : 0; if (!us.includes(w) && va(w, x, y, o, true) === .5) { metti(w, x, y, o); break; } } ferma = 0; } const L = c.map((v, i) => v ? i : -1).filter(i => i >= 0), i = r.pick(L), w = r.pick(car[c[i]] || []); if (!w || us.includes(w)) continue; const o = r() < .5 ? 1 : 0; let m = null; for (let k = 0; k < w.length; k++) if (w[k] === c[i]) { const x = i % n - (o ? k : 0), y = (i / n | 0) - (o ? 0 : k), v = va(w, x, y, o); if (v && (!m || v > m[0])) m = [v, x, y]; } if (m) { metti(w, m[1], m[2], o); ferma = 0; } }
    const xs = c.map((v, i) => v ? i % n : -1).filter(x => x >= 0), ys = c.map((v, i) => v ? i / n | 0 : -1).filter(x => x >= 0), voto = us.length + Math.min(Math.max(...xs) - Math.min(...xs), Math.max(...ys) - Math.min(...ys)) * .4 + corse(c, n).length; if (!best || voto > best.voto) best = { n, c, us, voto };
  }
  return best;
}
