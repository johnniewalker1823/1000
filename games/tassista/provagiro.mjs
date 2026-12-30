// Quanto è facile girarsi in strada: una persona tiene il dito da una parte, e se si trova un muro davanti tira indietro.  node games/tassista/provagiro.mjs [prove] [ritardo]
import { readFileSync } from 'node:fs';
const q = new URL('.', import.meta.url).pathname, { Citta } = await import(q + 'mappa.js'), { Terreno } = await import(q + 'terreno.js'), { Guida } = await import(q + 'guida.js'), { Leva, R } = await import(q + 'leva.js');
let seme = 5; const N = +process.argv[2] || 150, RIT = +(process.argv[3] ?? .25), rnd = () => (seme = (seme * 16807) % 2147483647) / 2147483647, giro = a => Math.atan2(Math.sin(a), Math.cos(a));
const RR = new URL('../../citta/roma/', import.meta.url).pathname, b = n => { const x = readFileSync(RR + n); return x.buffer.slice(x.byteOffset, x.byteOffset + x.length); }, C = new Citta(JSON.parse(readFileSync(RR + 'citta.json')), b('strade.bin'), b('dettagli.bin')); C.regole(b('regole.bin')); const T = new Terreno(C), G0 = { strette: [], medie: [], larghe: [] };
for (let n = 0; n < N;) {
  const a = C.accanto(9000 + rnd() * 7000, 8000 + rnd() * 6500, 60, e => C.ver[e] && C.cl[e] < 7 && !(C.fl[e] & 1) && C.len[e] > 40); if (!a) continue; n++; const z = C.puo(2 * a.e) ? 2 * a.e : 2 * a.e + 1, G = new Guida(C, T, z, C.len[a.e] / 2), L = new Leva(); if (Guida.prototype.passoAgile) Object.assign(G, { agile: true, mis: .86, corpo: .66 }); else G.brio = 1.5; G.assist = true; G.presa = .2;
  L.misura(360, 640, 68); L.down({ id: 1, x: 180, y: 420 }); const a0 = G.a, dt = 1 / 30; let t = 0, fermo = 0, dietro = 0, manovre = 0, pos = [], lato = G.lat > 0 ? -1 : 1; while (t < 25 && Math.cos(G.a - a0) > -.9) {
    t += dt; pos.push([G.v, giro(G.a - a0)]); const [v, g] = pos[Math.max(0, pos.length - 1 - Math.round(RIT / dt))]; if (dietro > 0) { dietro -= dt; } else { fermo = Math.abs(v) < .35 && t > .8 ? fermo + dt : 0; if (fermo > .25) { dietro = 1; fermo = 0; manovre++; } }
    L.d.x0 = 180; L.d.y0 = 420; L.move({ id: 1, x: 180 + (dietro > 0 ? -lato : lato) * R * .75, y: 420 + (dietro > 0 ? R * .7 : -R * .15) }); G.passo(dt, L.passo(dt, G.v, 13)); }
  (C.w[a.e] < 5 ? G0.strette : C.w[a.e] < 8 ? G0.medie : G0.larghe).push([t, manovre]);
}
for (const k in G0) { const L = G0[k].map(x => x[0]).sort((a, b) => a - b); if (L.length) console.log(k, L.length, 'metà entro', L[L.length >> 1].toFixed(1), 's, nove su dieci entro', L[Math.floor(L.length * .9)].toFixed(1), 's, manovre', (G0[k].reduce((u, x) => u + x[1], 0) / L.length).toFixed(2)); }
