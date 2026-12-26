// I pezzi della corazza, nelle misure delle figure intere (400×760). Ogni pezzo: posto, raggio, disegno. Sotto c'è sempre la tuta di volo.
const { PI } = Math, TAU = PI * 2;
export const POSTI = { fianchi: [200, 482, 62], petto: [200, 340, 62], casco: [200, 92, 50], spS: [104, 284, 46], spD: [296, 284, 46], brS: [98, 505, 40], brD: [302, 505, 40] };
export const BOCCA = { fianchi: [200, 462], petto: [200, 332], casco: [200, 74], spS: [96, 262], spD: [304, 262], brS: [94, 580], brD: [306, 580] };
const lam = (g, m, x0, y0, x1, y1) => { const q = g.createLinearGradient(x0, y0, x1, y1); q.addColorStop(0, m[1]); q.addColorStop(.28, m[0]); q.addColorStop(1, m[2]); return q; };
const via = (g, d, f, s, w = 3) => { const p = new Path2D(d); if (f) { g.fillStyle = f; g.fill(p); } if (s) { g.strokeStyle = s; g.lineWidth = w; g.lineJoin = 'round'; g.lineCap = 'round'; g.stroke(p); } };
const spec = (g, k, f) => { g.save(); if (k === 'D') { g.translate(400, 0); g.scale(-1, 1); } f(); g.restore(); };
// st = stile 0-4: cambia sagoma e fregi
export function pezzo(g, k, C, st) {
  const m = C.m, o = m[2], l = m[1], T = (y0, y1, x0 = 120, x1 = 280) => lam(g, m, x0, y0, x1, y1);
  if (k === 'casco') {
    via(g, 'M140 150C124 74 158 44 200 44S276 74 260 150L272 196L250 214L247 150C250 118 236 104 200 100S150 118 153 150L150 214L128 196Z', T(44, 210), o); via(g, 'M154 112Q200 84 246 112L242 98Q200 72 158 98Z', l, o, 2);
    [() => via(g, 'M192 46L200 8L208 46L206 92H194Z', T(8, 92), o), () => { for (const s of ['S', 'D']) spec(g, s, () => via(g, 'M146 92Q104 66 100 18Q128 46 158 66Z', T(18, 92, 100, 160), o)); }, () => { for (const s of ['S', 'D']) spec(g, s, () => via(g, 'M136 130L96 104L104 128L92 140L134 162Z', T(104, 162, 90, 140), o)); }, () => via(g, 'M168 54L176 30H224L232 54L200 66Z', T(30, 66), o), () => { for (let i = -3; i < 4; i++) via(g, `M${200 + i * 15} ${52 + Math.abs(i) * 5}L${200 + i * 25} ${4 + Math.abs(i) * 11}L${209 + i * 15} ${52 + Math.abs(i) * 5}Z`, l, o, 2); }][st]();
  } else if (k === 'petto') {
    via(g, 'M136 268L176 256Q200 280 224 256L264 268C272 318 262 366 250 404L200 428L150 404C138 366 128 318 136 268Z', T(256, 428), o, 4); via(g, 'M200 288V424M146 300Q168 340 200 344Q232 340 254 300M152 378L200 398L248 378', 0, o, 3); via(g, 'M148 280Q160 326 192 336', 0, l, 4);
    [() => via(g, 'M200 300L226 326L200 366L174 326Z', o, l), () => via(g, 'M200 298q36 8 40 40q-24-4-40 24q-16-28-40-24q4-32 40-40z', o, l), () => via(g, 'M164 318H236L222 346H178Z', o, l), () => { via(g, 'M170 304H230V360H170Z', o, l); for (const x of [146, 254]) for (const y of [306, 352, 384]) via(g, `M${x - 4} ${y}a4 4 0 1 0 8 0a4 4 0 1 0-8 0`, l); }, () => { for (let i = 0; i < 12; i++) { const a = i * TAU / 12; via(g, `M200 332L${200 + Math.cos(a) * 44} ${332 + Math.sin(a) * 40}`, 0, l, 4); } }][st]();
  } else if (k === 'fianchi') {
    via(g, 'M138 424H262L272 452H128Z', T(420, 456), o, 4); via(g, 'M130 454L172 454L184 540L158 588L112 566Z', T(454, 588, 110, 190), o, 4); via(g, 'M270 454L228 454L216 540L242 588L288 566Z', T(454, 588, 210, 290), o, 4); via(g, 'M174 454H226L218 560L200 590L182 560Z', T(454, 590, 170, 230), o, 4); via(g, 'M140 470L166 470M260 470L234 470M184 470H216', 0, l, 4); if (st % 2) via(g, 'M126 530L176 522M274 530L224 522M186 530H214', 0, l, 3); via(g, 'M180 436h40v18l-20 14l-20-14z', o, l);
  } else {
    const L = k[2]; spec(g, L, () => {
      if (k.startsWith('sp')) { const D = ['M150 252Q92 226 60 272Q48 312 66 338L140 326Q152 290 150 252Z', 'M150 250Q110 214 56 232Q66 262 52 296Q62 330 84 342L142 326Q152 290 150 250Z', 'M152 250L84 230L42 254L70 272L50 296L82 304L72 330L142 324Z', 'M150 246H74L48 270V326L74 344L142 328Z', 'M152 250Q120 210 40 214Q66 238 50 254Q66 270 54 290Q72 300 66 336L142 326Z'][st]; via(g, D, T(220, 344, 50, 150), o, 4); via(g, 'M142 268Q104 254 80 282M142 296Q106 286 78 308', 0, l, 4); via(g, 'M78 262a18 18 0 1 0 36 0a18 18 0 1 0-36 0', o, l, 3); }
      else { via(g, 'M74 414L128 408L126 470L134 580L122 612H78L64 580L66 470Z', T(408, 612, 62, 136), o, 4); via(g, st % 2 ? 'M70 470L42 446L58 500L46 540L66 566Z' : 'M68 452L44 500L66 562Z', l, o, 3); via(g, 'M72 440L126 434M70 488L126 484M70 540L130 536', 0, l, 3); via(g, 'M78 580a16 16 0 1 0 32 0a16 16 0 1 0-32 0', o, l, 3); }
    });
  }
}
// crepe: cresce con il danno
export function crepe(g, k, d) { const [x, y, r] = POSTI[k]; g.strokeStyle = '#0a0610'; g.lineWidth = 3; g.lineCap = 'round'; for (let i = 0; i < Math.round(d * 7); i++) { const a = i * 2.4 + x, q = r * (.25 + (i * .37 % .5)); let X = x + Math.cos(a) * q * .4, Y = y + Math.sin(a) * q * .4; g.beginPath(); g.moveTo(X, Y); for (let j = 0; j < 4; j++) { X += Math.cos(a + Math.sin(j * 5 + i) * .9) * r * .24; Y += Math.sin(a + Math.sin(j * 5 + i) * .9) * r * .24; g.lineTo(X, Y); } g.stroke(); } }
