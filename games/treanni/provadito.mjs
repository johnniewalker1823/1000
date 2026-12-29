// Le prove col dito, giocate da una persona simulata (ritardo e mano che trema) e da chi tocca a caso: node games/treanni/provadito.mjs
globalThis.window ??= globalThis; globalThis.localStorage ??= { getItem: () => null, setItem() { } }; globalThis.document ??= { createElement: () => ({ style: {}, getContext: () => g }), addEventListener() { }, querySelector: () => null };
const { PROVE, fitto } = await import('./prove.js'); const { rng } = await import('../../js/util.js');
const nul = () => g, g = new Proxy(nul, { get: (t, k) => k === Symbol.toPrimitive ? () => 0 : g, set: () => true, apply: () => g }), W = 360, H = 560, dt = 1 / 60, { hypot, abs, floor } = Math;
const nn = r => (r() + r() + r() - 1.5) * 1.2; // errore, circa ±1
const BOT = {
  arco(p, s, r) { if (p.fin || p.vola) return; if (!p.p) { p.giu(180, 400); s.t = 0; s.x = 180; s.y = 400; return; } s.t += dt; const m = p.mira(), c = [p.b[0] + p.dr[0], p.b[1] + p.dr[1]]; s.x -= c[0] * .05 + nn(r) * .3; s.y -= c[1] * .05 + nn(r) * .3; p.muovi(s.x, s.y); if (s.t > 2.4 && hypot(...c) < 12) p.su(); },
  pennello(p, s, r) { if (p.fin || p.pausa || p.k >= p.S.length) return; if ((s.a = (s.a || .5) - dt) > 0) return; const X = q => [p.ox + (q[0] + nn(r) * 2.5) * p.q, p.oy + (q[1] + nn(r) * 2.5) * p.q], F = fitto(p.S[p.k], 16), o = [nn(r) * 5, nn(r) * 5]; F.forEach((q, i) => p[i ? 'muovi' : 'giu'](...X([q[0] + o[0], q[1] + o[1]]))); p.su(); s.a = .4; },
  foto(p, s, r) { if (p.fin || p.fl) return; const d = (p.qx - p.sx) * p.lato; if (d < p.v * nn(r) * .12 + .005) p.giu(); },
  ramen(p, s, r) { if (p.fin || p.sb || p.ve > 0) return; if ((s.a = (s.a || .4) - dt) > 0) return; s.a = .45; let k = p.ord[p.mio.length]; if (r() < .02 * p.ord.length) k = r.int(0, 5); p.giu((k % 3 + .5) * W / 3, p.by + (floor(k / 3) + .5) * p.bh); },
  gru(p, s, r) { if (p.st === 'su') { s.o = r.pick(p.og).x + nn(r) * .016; p.giu(); } else if (p.st === 'va' && p.x >= s.o) p.su(); },
  staffetta(p, s, r) { if (p.go || p.at || p.fin) { s.e = undefined; return; } s.e ??= .04 + nn(r) * [.1, .1, .16][p.dif]; if (p.a.x > p.nastro + s.e * p.va) p.giu(); },
  corridoio(p, s, r) { s.c ??= []; s.c.push(p.fase); const v = s.c[Math.max(0, s.c.length - 16)]; if (v === 'buio' && !p.tie) p.giu(); if (v !== 'buio' && p.tie) p.su(); }
};
const CASO = (p, s, r) => { if (r() < .03) p.giu(r() * W, r() * H); if (r() < .05) { p.muovi(r() * W, r() * H); p.su(); } }, FERMO = () => { };
const giro = (k, dif, f, n = 14) => { let t = 0, sec = 0; for (let i = 0; i < n; i++) { const r = rng(i * 7 + dif + 1), p = new PROVE[k](r, dif, { st: 'estate' }), s = {}; let q = 0; while (p.esito === null && q++ < 3000) { p.disegna(g, W, H, dt); f(p, s, r); } t += p.esito ?? 0; sec += q * dt; } return [(t / n * 100).toFixed(0), (sec / n).toFixed(0) + 's']; };
for (const k of process.argv[2] ? [process.argv[2]] : Object.keys(PROVE)) console.log(k.padEnd(11), [0, 1, 2].map(d => `livello ${d}: attento ${giro(k, d, BOT[k]).join(' ')}, a caso ${giro(k, d, CASO)[0]}, fermo ${giro(k, d, FERMO, 1)[0]}`).join(' | '));
process.exit(0);
