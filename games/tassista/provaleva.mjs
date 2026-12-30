// La guida da corsa (leva.js) provata con una persona simulata: vede con un ritardo, la mano è imprecisa, muove un dito solo.  node games/tassista/provaleva.mjs [seme] [corse] [ritardo] [imprecisione]
import { readFileSync } from 'node:fs';
const q = new URL('.', import.meta.url).pathname, { Citta } = await import(q + 'mappa.js'), { Terreno } = await import(q + 'terreno.js'), { Guida } = await import(q + 'guida.js'), { Regole } = await import(q + 'regole.js'), { Leva, R } = await import(q + 'leva.js');
let seme = +process.argv[2] || 1; const N = +process.argv[3] || 30, RIT = +(process.argv[4] ?? .22), IMP = +(process.argv[5] ?? .18), rnd = () => (seme = (seme * 16807) % 2147483647) / 2147483647, giro = a => Math.atan2(Math.sin(a), Math.cos(a));
const f = readFileSync, RR = new URL('../../citta/roma/', import.meta.url).pathname, b = n => { const x = f(RR + n); return x.buffer.slice(x.byteOffset, x.byteOffset + x.length); }, C = new Citta(JSON.parse(f(RR + 'citta.json')), b('strade.bin'), b('dettagli.bin')); C.regole(b('regole.bin')); const T = new Terreno(C), PRESA = +(process.env.PRESA ?? .2), t0 = Date.now();
let n = 0, arr = 0, urti = 0, forti = 0, km = 0, tt = 0; const inf = {}, casi = [];
for (let i = 0; n < N && i < N * 6 && Date.now() - t0 < 50000; i++) {
  const x = 9000 + rnd() * 7000, y = 8000 + rnd() * 6500, k = e => C.ver[e] && C.cl[e] < 7 && !(C.fl[e] & 1) && C.len[e] > 40, a = C.accanto(x, y, 60, k), c = C.accanto(x + rnd() * 1400 - 700, y + rnd() * 1400 - 700, 60, k); if (!a || !c || a.e === c.e) continue;
  const meta = { e: c.e, s: c.s, x: c.x, y: c.y }, D = C.mancante(meta), z = C.puo(2 * a.e) ? 2 * a.e : 2 * a.e + 1, s = z & 1 ? C.len[a.e] - a.s : a.s, p0 = C.percorso(z, s, meta, D); if (!p0 || p0.archi.some((o, j) => p0.archi[j + 1] === (o ^ 1))) continue; n++;
  const G = new Guida(C, T, z, s, { assist: PRESA > 0 }), Rg = new Regole(C, T), L = new Leva(), dt = 1 / 30, L0 = p0.archi.reduce((u, o) => u + C.len[o >> 1], 0); G.presa = PRESA; Object.assign(G, { agile: true, mis: .86, corpo: .66 }); let t = 0, ok = false, P = T.tracciato(p0.archi, Math.max(0, s - 4)), via = 0, fermo = 0, dietro = 0, fatti = []; const coda = []; L.misura(360, 640, 68); L.down({ id: 1, x: 180, y: 420 });
  while (t < 60 + L0 / 2) {
    t += dt; if (G.e === meta.e && Math.abs((G.z & 1 ? C.len[G.e] - G.s : G.s) - meta.s) < 9) { ok = true; break; }
    let bi = via, bd = 1e9; for (let j = Math.max(0, via - 6); j < Math.min(P.length, via + 30); j++) { const d = Math.hypot(P[j].x - G.x, P[j].y - G.y); if (d < bd) { bd = d; bi = j; } } via = bi; if (bd > 25) { const p = C.percorso(G.z, G.s, meta, D); if (!p) break; P = T.tracciato(p.archi, Math.max(0, G.s - 4)); via = 0; fatti.push('fuori rotta'); continue; }
    // guarda avanti, più lontano se va forte, e punta la leva da quella parte
    const q = P[Math.min(P.length - 1, via + Math.round(4 + G.v * .75))], al = giro(Math.atan2(q.y - G.y, q.x - G.x) - G.a), lon = P[Math.min(P.length - 1, via + Math.round(5 + G.v * 1.9))], cu = Math.abs(giro(lon.a - G.a)); coda.push([al, cu]); const [A, U] = coda.length > RIT / dt ? coda.shift() : [0, 0];
    if (fermo > 1.2 && !dietro) { dietro = 1.3; } if (dietro > 0) { dietro -= dt; if (dietro <= 0) { dietro = 0; fermo = 0; } }
    if ((t / dt | 0) % 4 === 0) { const e = () => (rnd() - .5) * 2 * IMP, X = dietro ? -Math.sign(A) * .6 : Math.max(-1, Math.min(1, A * 1.7 + e())), Y = dietro ? -.9 : U > .5 ? .1 + e() : .95 + e(); L.d.x0 = 180; L.d.y0 = 420; L.move({ id: 1, x: 180 + X * R, y: 420 - Y * R }); }
    const m = L.passo(dt, G.v, C.limite(G.e) / 3.6), ev = G.passo(dt, m); if (ev) { urti++; if (ev.botto > 3) forti++; fatti.push('urto ' + ev.botto.toFixed(1)); } for (const o of Rg.passo(dt, G, { ora: 0, attraversa: [], ingombro: false })) if (!/rosso|stop|pedoni/.test(o.k)) { inf[o.k] = (inf[o.k] || 0) + 1; fatti.push(o.k); }
    fermo = Math.abs(G.v) < .3 && !dietro ? fermo + dt : dietro ? fermo : 0; }
  km += G.km; tt += t; if (ok) arr++; if (!ok || fatti.length > 2) casi.push(`#${i} ${L0 | 0} m ${ok ? '' : 'NON ARRIVATO '}${fatti.slice(0, 6).join(', ')}`);
}
console.log(`presa ${PRESA}: ${n} corse, arrivate ${arr}, urti per km ${(urti / km * 1000).toFixed(1)} (forti ${(forti / km * 1000).toFixed(2)}), media ${(km / tt * 3.6).toFixed(0)} km/h`, inf); if (process.env.V) console.log(casi.slice(0, 14).join('\n'));
