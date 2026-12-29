// Corse viste da dietro: strada a segmenti con curve, dossi, paesaggio, auto e sterzo (pollice o inclinazione).
import { Base, C, text, clamp } from './base.js';
import { store } from './store.js';
import { Levetta } from './levetta.js';
const SL = 200, VISTA = 150, CAM = 1400, CARRO = 1000, ZC = 1700; // lunghezza di un segmento, segmenti visibili, altezza camera, mezza strada, distanza dell'auto
export { SL, CARRO, C, text, clamp };
export const TEMI = {
  costa: { cielo: ['#3a9ad0', '#bfe6e8'], monti: ['#5fa8b8', '#3f8a96'], mare: '#2f8fb4', erba: ['#d9c07a', '#d0b56c'], via: ['#5b5e63', '#565960'], cord: ['#f6ecd6', '#e0563c'], piante: ['palma', 'palma', 'ombrellone', 'cespuglio'] },
  bosco: { cielo: ['#6fb4d8', '#d8ecd8'], monti: ['#4f8a78', '#356a58'], erba: ['#4f8f4a', '#498744'], via: ['#5a5c60', '#55575b'], cord: ['#f6ecd6', '#d0452f'], piante: ['pino', 'pino', 'albero', 'cespuglio'] },
  tramonto: { cielo: ['#3a2358', '#ff9a5a'], monti: ['#8a3f6a', '#5a2a55'], sole: '#ffd977', erba: ['#a8623f', '#9e5a3a'], via: ['#4c4450', '#48404c'], cord: ['#ffc233', '#5a2a55'], piante: ['palma', 'cactus', 'roccia'] },
  deserto: { cielo: ['#4aa0c8', '#f4dca8'], monti: ['#d08a55', '#b06a40'], erba: ['#dcae6a', '#d4a460'], via: ['#6a6460', '#645e5a'], cord: ['#f6ecd6', '#8a5030'], piante: ['cactus', 'cactus', 'roccia'] },
  neve: { cielo: ['#7fa0b8', '#e4eef0'], monti: ['#b8ccd8', '#8aa6b8'], erba: ['#eef4f4', '#e2ecee'], via: ['#7f8a92', '#79848c'], cord: ['#d0452f', '#f6ecd6'], piante: ['pinoneve', 'pinoneve', 'roccia'] },
  citta: { cielo: ['#16203a', '#4a4a78'], monti: ['#26304e', '#1a2238'], palazzi: true, erba: ['#3a4248', '#363e44'], via: ['#3c3e46', '#383a42'], cord: ['#ffc233', '#22262e'], piante: ['palazzo', 'palazzo', 'lampione'], notte: true },
  notte: { cielo: ['#060c18', '#1c2c40'], monti: ['#101c28', '#0c1620'], luna: true, erba: ['#1a3228', '#172e24'], via: ['#2c3036', '#292d33'], cord: ['#c8c0b0', '#7a2a20'], piante: ['pinoscuro', 'pinoscuro', 'roccia'], notte: true },
  campagna: { cielo: ['#5aa8dc', '#f0ecc8'], monti: ['#8ab070', '#6a9858'], erba: ['#a8b84e', '#a0b048'], via: ['#626468', '#5d5f63'], cord: ['#f6ecd6', '#4a6a8a'], piante: ['cipresso', 'cipresso', 'balla', 'cespuglio'] },
  orbita: { cielo: ['#0a0a24', '#3a2a6a'], monti: ['#2a2458', '#1c1840'], palazzi: true, erba: ['#181838', '#141432'], via: ['#4a5470', '#444e6a'], cord: ['#5fe0b0', '#2a4a7a'], piante: ['torre', 'torre'], notte: true },
  magma: { cielo: ['#2a0c10', '#b8442a'], monti: ['#5a1c1a', '#3a1214'], erba: ['#4a2018', '#ae4420'], via: ['#4a4248', '#443c42'], cord: ['#ffc233', '#ff5a3c'], piante: ['roccia', 'torre'] },
};
// figure ai lati: [larghezza, altezza in unità strada, disegno su quadro 100×100 con base in basso]
const P = (g, d, c) => { g.fillStyle = c; g.fill(new Path2D(d)); }, cer = (g, x, y, r, c) => { g.fillStyle = c; g.beginPath(); g.arc(x, y, r, 0, 7); g.fill(); };
const FIG = {
  palma: [900, 1700, g => { P(g, 'M47 100q-4-40 4-66l5 1q-6 30-1 65z', '#8a5a34'); for (const d of ['M52 36Q30 14 6 34q24-6 46 4z', 'M52 36Q72 12 96 34q-24-6-44 4z', 'M52 36Q36 4 18 8q22 8 34 30z', 'M52 36Q66 2 86 8 64 14 52 38z', 'M52 36Q28 34 18 58q14-16 34-18z', 'M52 36q26 0 32 24-12-18-32-20z']) P(g, d, '#2f8a4a'); }],
  pino: [800, 1500, g => { P(g, 'M45 100V82h10v18z', '#6a4428'); P(g, 'M50 2L20 44h12L12 66h14L6 88h88L74 66h14L68 44h12z', '#2c6a44'); P(g, 'M50 2L50 88h44L74 66h14L68 44h12z', '#24583a'); }],
  pinoneve: [800, 1500, g => { FIG.pino[2](g); P(g, 'M50 2L34 25q16 8 32 0zM30 48l-14 17q34 9 68 0L70 48q-20 8-40 0z', '#eef4f4'); }], pinoscuro: [800, 1500, g => { P(g, 'M45 100V82h10v18z', '#0a1410'); P(g, 'M50 2L20 44h12L12 66h14L6 88h88L74 66h14L68 44h12z', '#10241c'); }],
  albero: [1000, 1300, g => { P(g, 'M44 100l2-36h8l2 36z', '#6a4428'); cer(g, 34, 46, 24, '#3f8a44'); cer(g, 66, 46, 24, '#37803e'); cer(g, 50, 28, 26, '#4a9a4e'); }], cipresso: [360, 1500, g => { P(g, 'M44 100V86h12v14z', '#6a4428'); P(g, 'M50 0Q20 50 26 90h48Q80 50 50 0z', '#2f6a40'); }],
  cespuglio: [700, 380, g => { cer(g, 26, 72, 26, '#4a8a44'); cer(g, 72, 72, 26, '#428040'); cer(g, 50, 52, 32, '#549a4c'); P(g, 'M0 72h100v28H0z', '#468842'); }], cactus: [420, 900, g => { P(g, 'M42 100V14q8-14 16 0v86zM42 66H26q-10 0-10-10V38q6-8 12 0v14h14zM58 56h12V34q6-8 12 0v22q0 12-12 12H58z', '#4a8a4c'); }],
  roccia: [800, 520, g => { P(g, 'M2 100L16 44 44 14l30 14 24 72z', '#8a7a6c'); P(g, 'M44 14l30 14 24 72H54z', '#6e6056'); }], balla: [520, 420, g => { cer(g, 50, 52, 48, '#d8b050'); g.strokeStyle = '#a88030'; g.lineWidth = 5; for (const r of [36, 24, 12]) { g.beginPath(); g.arc(50, 52, r, 0, 7); g.stroke(); } }],
  ombrellone: [600, 700, g => { P(g, 'M48 20h4v80h-4z', '#f6ecd6'); P(g, 'M4 46Q50-20 96 46z', '#e0563c'); P(g, 'M34 46Q40 4 50 12 60 4 66 46z', '#f6ecd6'); }], lampione: [340, 1500, g => { P(g, 'M46 100V8h34v5H52v87z', '#5a6470'); cer(g, 78, 16, 9, '#ffe9a8'); }],
  palazzo: [1700, 2900, g => { P(g, 'M8 100V10h84v90z', '#232a44'); for (let y = 0; y < 11; y++) for (let x = 0; x < 6; x++) if ((x * 7 + y * 5) % 3) P(g, `M${15 + x * 12.4} ${16 + y * 7.6}h7v4h-7z`, (x + y) % 4 ? '#ffd977' : '#5a6890'); }], torre: [500, 2400, g => { P(g, 'M34 100L42 6h16l8 94z', '#3a3a70'); for (let i = 0; i < 8; i++) P(g, `M42 ${14 + i * 11}h16v3H42z`, i % 2 ? '#5fe0b0' : '#6cc4ff'); }],
  frecciad: [700, 620, g => { P(g, 'M20 100V60h6v40zM74 100V60h6v40z', '#888'); P(g, 'M0 8h100v56H0z', '#f6ecd6'); P(g, 'M12 16h16l18 20-18 20H12l18-20zM52 16h16l18 20-18 20H52l18-20z', '#d0452f'); }], frecciag: [700, 620, g => { g.translate(100, 0); g.scale(-1, 1); FIG.frecciad[2](g); }],
  arco: [2700, 1500, g => { P(g, 'M0 100V6h5v94zM95 100V6h5v94z', '#d0d4d8'); P(g, 'M0 6h100v20H0z', '#f6ecd6'); for (let i = 0; i < 20; i++) for (let j = 0; j < 4; j++) if ((i + j) % 2) P(g, `M${i * 5} ${6 + j * 5}h5v5h-5z`, '#1a1e22'); }], controllo: [2700, 1500, g => { P(g, 'M0 100V6h5v94zM95 100V6h5v94z', '#d0d4d8'); P(g, 'M0 6h100v20H0z', '#ffc233'); g.fillStyle = '#0d2526'; g.font = '800 15px Display,sans-serif'; g.textAlign = 'center'; g.fillText('CONTROLLO', 50, 21.5); }],
  gente: [1100, 480, g => { P(g, 'M0 64h100v36H0z', '#c8ccd0'); for (let i = 0; i < 11; i++) { const x = 5 + i * 9; P(g, `M${x - 4} 64v-18q4-6 8 0v18z`, ['#d0452f', '#3f7ab0', '#e0ac30', '#3f9a6a', '#8a68b8'][i % 5]); cer(g, x, 36, 4.5, ['#f0c8a0', '#a8704a', '#d9a074'][i % 3]); } }], tronco: [900, 300, g => { P(g, 'M10 40h80v50H10z', '#7a5030'); cer(g, 88, 65, 25, '#c89a68'); cer(g, 88, 65, 14, '#a87a48'); }],
  cassa: [330, 330, g => { P(g, 'M4 4h92v92H4z', '#ffc233'); P(g, 'M12 12h76v76H12z', '#d08a20'); g.fillStyle = '#fff6d8'; g.font = '800 74px Display,sans-serif'; g.textAlign = 'center'; g.fillText('?', 50, 77); }], moneta: [170, 220, g => { cer(g, 50, 50, 46, '#d08a20'); cer(g, 50, 50, 36, '#ffd84a'); }],
  buccia: [260, 200, g => { P(g, 'M50 20q8 0 10 14l30 48q-22 10-34-24 0 34-8 38-8-4-6-38-14 34-36 24l32-48q2-14 12-14z', '#ffd84a'); P(g, 'M45 12h10v14H45z', '#7a5a20'); }], rampa: [1100, 200, g => { P(g, 'M6 100L14 10h72l8 90z', '#e0a030'); P(g, 'M30 84l20-24 20 24H58L50 74l-8 10zM34 50l16-20 16 20H56l-6-8-6 8z', '#fff6d8'); }],
  birillo: [170, 280, g => { P(g, 'M40 0h20l22 90h12v10H6V90h12z', '#ff6a2a'); P(g, 'M31 36h38l5 20H26z', '#f6ecd6'); }], transenna: [1000, 360, g => { P(g, 'M10 100V30h6v70zM84 100V30h6v70z', '#888'); P(g, 'M0 10h100v34H0z', '#f6ecd6'); P(g, 'M0 44l20-34h16L16 44zM36 44l20-34h16L52 44zM72 44l20-34h8v20l-8 14z', '#d0452f'); }],
};
export const TINTE = ['#e0452f', '#3f86d0', '#f0b428', '#3fa86a', '#8a5ac0', '#e87ab0', '#e8e4d8', '#30383e'];
const scur = (c, k = .7) => '#' + [1, 3, 5].map(i => Math.round(parseInt(c.slice(i, i + 2), 16) * k).toString(16).padStart(2, '0')).join('');
// veicoli visti da dietro, quadro 100×80 con le ruote a y=80; pie = inclinazione della carrozzeria
const VEI = {
  sportiva: [470, (g, c, p) => { ruote(g, 6, 78, 17, 24); g.save(); g.transform(1, 0, -p * .1, 1, p * 7, 0); P(g, 'M22 40L32 18h36l10 22z', scur(c, .8)); P(g, 'M28 38l7-15h30l7 15z', '#1c2a38'); P(g, 'M6 42q4-6 14-6h60q10 0 14 6l2 24q-2 6-8 6H12q-6 0-8-6z', c); P(g, 'M10 56h80v10H10z', scur(c, .55)); P(g, 'M10 44h20v8H10zM70 44h20v8H70z', '#ff4a3a'); P(g, 'M40 55h20v9H40z', '#f0ead8'); P(g, 'M8 32h84v5H8z', scur(c, .7)); g.restore(); }],
  berlina: [470, (g, c, p) => { ruote(g, 9, 77, 14, 20); g.save(); g.transform(1, 0, -p * .1, 1, p * 7, 0); P(g, 'M18 38L28 8h44l10 30z', c); P(g, 'M24 36l8-23h36l8 23z', '#223240'); P(g, 'M8 38h84l2 30q0 5-6 5H12q-6 0-6-5z', c); P(g, 'M10 58h80v8H10z', scur(c, .65)); P(g, 'M10 42h15v10H10zM75 42h15v10H75z', '#e8402f'); P(g, 'M39 46h22v9H39z', '#f0ead8'); g.restore(); }],
  furgone: [540, (g, c, p) => { ruote(g, 8, 78, 14, 16); g.save(); g.transform(1, 0, -p * .08, 1, p * 6, 0); P(g, 'M8-26q0-6 6-6h72q6 0 6 6v98H8z', c); P(g, 'M16-20h31v26H16zM53-20h31v26H53z', '#223240'); P(g, 'M49-28h2v98h-2z', scur(c, .6)); P(g, 'M10 40h9v16h-9zM81 40h9v16h-9z', '#e8402f'); P(g, 'M38 50h24v9H38z', '#f0ead8'); g.restore(); }],
  camion: [640, (g, c, p) => { ruote(g, 8, 72, 20, 16); P(g, 'M2-62h96V66H2z', c); P(g, 'M8-56h41V58H8zM51-56h41V58H51z', scur(c, .86)); P(g, 'M2 60h96v9H2z', '#33383c'); P(g, 'M6 61h14v6H6zM80 61h14v6H80z', '#ff4a3a'); }],
  polizia: [480, (g, c, p) => { VEI.berlina[1](g, '#e4e8ec', p); g.save(); g.transform(1, 0, -p * .1, 1, p * 7, 0); P(g, 'M7 46h86v8H7z', '#2a5ab0'); P(g, 'M30 1h20v8H30z', '#ff3a3a'); P(g, 'M50 1h20v8H50z', '#3a7aff'); g.restore(); }],
  rally: [470, (g, c, p) => { VEI.berlina[1](g, c, p); g.save(); g.transform(1, 0, -p * .1, 1, p * 7, 0); P(g, 'M12 4h76v6H12zM26 8h4v8h-4zM70 8h4v8h-4z', scur(c, .7)); P(g, 'M44 8h12v64H44z', '#f6ecd6'); P(g, 'M39 46h22v9H39z', '#f0ead8'); g.restore(); }],
  kart: [360, (g, c, p) => { ruote(g, 0, 78, 22, 30); g.save(); g.transform(1, 0, -p * .16, 1, p * 11, 0); P(g, 'M18 56h64v16H18z', '#2a3034'); P(g, 'M26 34h48l5 28H21z', c); P(g, 'M32 6q18-10 36 0l6 34H26z', scur(c, .75)); cer(g, 50, -8, 19, c); P(g, 'M31-6h38v7q-19 8-38 0z', '#1c2428'); P(g, 'M46-26h8v36h-8z', '#f6ecd6'); P(g, 'M30 60h12v10H30zM58 60h12v10H58z', '#9aa4a8'); g.restore(); }],
  astro: [560, (g, c, p) => { P(g, 'M14 74h72v4H14z', '#0005'); g.save(); g.translate(50, 44); g.rotate(p * .2); g.translate(-50, -44); P(g, 'M50 16L4 48l-2 14 24 2h48l24-2-2-14z', c); P(g, 'M50 16L30 62h40z', scur(c, .7)); P(g, 'M40 26q10-14 20 0l3 14H37z', '#bfe6f4'); cer(g, 26, 56, 8, '#ffc233'); cer(g, 74, 56, 8, '#ffc233'); cer(g, 26, 56, 4, '#fff'); cer(g, 74, 56, 4, '#fff'); P(g, 'M4 30h5v30H4zM91 30h5v30h-5z', scur(c, .55)); g.restore(); }],
};
function ruote(g, a, b, w, h) { g.fillStyle = '#16191c'; g.beginPath(); g.roundRect(a, 80 - h, w, h, 4); g.roundRect(b, 80 - h, w, h, 4); g.fill(); }
const cache = new Map(), tela = (k, w, h, fn) => { let c = cache.get(k); if (!c) { c = document.createElement('canvas'); c.width = w; c.height = h; fn(c.getContext('2d')); cache.set(k, c); } return c; };
export const figura = k => tela('f' + k, 160, 160 * Math.min(2, Math.max(.6, FIG[k][1] / FIG[k][0])), g => { g.scale(1.6, g.canvas.height / 100); FIG[k][2](g); });
export const vei = (t, c, p = 0) => tela(`v${t}${c}${p}`, 220, 280, g => { g.scale(2, 2); g.translate(5, 60); const f = t.at(-1) === 'F', u = f ? t.slice(0, -1) : t; VEI[u][1](g, c, p); if (f) { if (u === 'camion') { P(g, 'M10-44h78v40H10z', '#223240'); P(g, 'M22 24h54v24H22z', '#33383c'); } const [y, w, h] = { sportiva: [44, 20, 8], berlina: [42, 15, 10], furgone: [40, 9, 16], camion: [58, 15, 10] }[u] || [42, 15, 10]; P(g, `M9 ${y}h${w}v${h}H9zM${91 - w} ${y}h${w}v${h}h-${w}z`, '#fff3c4'); } });
export const largo = t => (VEI[t] || VEI[t.slice(0, -1)])[0];

export class Strada extends Base {
  constructor(api, tema = 'bosco') {
    super(api); this.seg = []; this.z = 0; this.x = 0; this.v = 0; this.vmax = 11000; this.acc = 4200; this.y = 0; this.tema = TEMI[tema]; this.auto = []; this.st = 0; this.scia = 0; this.par = 0; this.colp = 0; this.salto = 0; this.vy = 0; this.pp = []; this.mio = ['sportiva', TINTE[0]]; this.sterza = 2.5; this.centr = .3; this.fuori = false; this.anello = false;
    const c = this.A.ctx; this.mg = c.createGain(); this.mg.gain.value = 0; this.mf = c.createBiquadFilter(); this.mf.frequency.value = 500; this.mo = [0, 9].map(d => { const o = c.createOscillator(); o.type = 'sawtooth'; o.detune.value = d; o.frequency.value = 50; o.connect(this.mf); o.start(); return o; }); this.mf.connect(this.mg); this.mg.connect(this.bus);
    if (api.opt.guida === 'inclina') { this.gy = e => { if (e.gamma === null) return; const a = screen.orientation?.angle ?? 0, k = a === 90 ? e.beta : a === 270 ? -e.beta : e.gamma; this.tilt = clamp(k / 24, -1, 1); }; addEventListener('deviceorientation', this.gy); }
  }
  close() { if (this.gy) removeEventListener('deviceorientation', this.gy); this.mo.forEach(o => { try { o.stop(); } catch {} }); }
  suonafondo(m, vol = .32) { if (!store.get('sottofondo', false)) return; const r = this.r; this.startSong(`gen:${m}:${[0, 0, 0, 0].map(() => r.int(1, 46000)).join(':')}`, { loop: true, delay: .4, count: 0 }); this.pl.out.gain.value *= vol; }
  // costruzione: tratto(quanti segmenti, curva, dislivello)
  tratto(n, cu = 0, dy = 0, o = {}) { const e = Math.max(4, Math.round(n * .3)), y0 = this.seg.at(-1)?.y || 0, m = n + 2 * e; for (let i = 0; i < m; i++) { const k = i < e ? (i / e) ** 2 : i >= e + n ? 1 - ((i - e - n) / e) ** 2 : 1, q = i / m; this.seg.push({ i: this.seg.length, c: cu * k, y: y0 + dy * (q * q * (3 - 2 * q)), og: [], w: 1, ...o }); } }
  arreda(da = 0, a = this.seg.length, fitto = 3) { const r = this.r; for (let i = da; i < a; i++) { const s = this.seg[i]; if (i % fitto === 0) for (const l of [-1, 1]) if (r() < .55) { const k = r.pick(this.tema.piante); s.og.push({ k, x: l * (s.w + (k === 'palazzo' ? 1.35 : .55) + r() * 2.2), deco: 1 }); } if (Math.abs(s.c) > 3.4 && i % 7 === 0) s.og.push({ k: s.c > 0 ? 'frecciad' : 'frecciag', x: s.c > 0 ? -s.w - .5 : s.w + .5, deco: 1 }); } }
  S(i) { const n = this.seg.length; if (this.anello) return this.seg[((i % n) + n) % n]; while (i >= this.seg.length - 2 && this.genera) this.genera(); return this.seg[clamp(i, 0, this.seg.length - 1)]; }
  get lung() { return this.seg.length * SL; }
  // sterzo: la leva nasce sotto il pollice, in qualunque punto libero, e lo segue; tirata indietro frena, dove il gioco ha un freno
  get lev() { return this.lev_ ||= new Levetta(62, 0); }
  get dito() { return this.lev.d ? this.lev.d.id : null; } get dx() { return this.lev.x; }
  touch(p) { this.lev.down(p); }
  move(p) { this.lev.move(p); }
  lift(p) { this.lev.up(p); this.tenuti?.delete(p.id); }
  cancel() { this.lev.libera(); this.tenuti?.clear(); }
  get tira() { const { x, y } = this.lev; return y < -.62 && -y > Math.abs(x) * .9; }
  tieni(nome, x, y, w, h, o) { this.tenuti ||= new Map(); if (nome === 'Freno') this.haFreno = true; this.btn(nome, x, y, w, h, p => this.tenuti.set(p.id, nome), { ...o, bg: this.preme(nome) ? C.ink : o?.bg }); }
  preme(n) { return !!this.tenuti && [...this.tenuti.values()].includes(n) || n === 'Freno' && this.bot === undefined && this.tira; }
  get volante() { if (this.bot !== undefined) return this.bot; if (this.now < this.kt) return this.kx; return clamp((this.dito != null ? this.dx : 0) * 1.15 + (this.tilt || 0), -1, 1); }
  // un passo di guida. o: freno, limite, presa
  guida(dt, o = {}) {
    const s = this.S(Math.floor(this.z / SL)), k = this.v / 11000, lim = (o.max ?? this.vmax) * (this.fuori && !this.salto && !o.erba ? .42 : 1);
    if (o.freno) this.v -= 9000 * dt * (o.fr || 1); else if (this.v < lim) this.v += (o.acc ?? this.acc) * dt * clamp(1.25 - this.v / lim * .9, .2, 1); else this.v -= Math.min(this.v - lim, (this.fuori ? 9000 : 3500) * dt); this.v = Math.max(0, this.v);
    this.st += (this.volante - this.st) * Math.min(1, dt * 11); const pre = (o.presa ?? 1) * (this.salto > 0 ? .25 : 1); this.x += this.st * dt * this.sterza * Math.min(1, k * 1.5) * pre; this.x -= dt * 2 * k * k * s.c * this.centr * (o.centr ?? 1) * (this.salto > 0 ? .3 : 1); this.x = clamp(this.x, -s.w - 1.5, s.w + 1.5);
    this.fuori = Math.abs(this.x) > s.w * 1.03 || Math.abs(this.x) < (s.iso || 0); this.z += this.v * dt; if (this.anello && this.z >= this.lung) { this.z -= this.lung; this.giro_?.(); } this.par += s.c * k * dt * .55; this.colp = Math.max(0, this.colp - dt);
    if (this.salto > 0 || this.vy > 0) { this.salto += this.vy * dt; this.vy -= 5200 * dt; if (this.salto <= 0) { this.salto = 0; this.vy = 0; this.api.buzz(20); this.play('tamburo', 0, 0, .2, .5); } }
    if (this.fuori && this.v > 2500 && !this.salto) this.polvere(1); this.mg.gain.setTargetAtTime(this.over ? 0 : .035 + k * .03, this.ct, .05); this.mf.frequency.setTargetAtTime(260 + k * 900, this.ct, .05); const mar = (k * 3.4) % 1, f = 46 + mar * 46 + k * 62; this.mo.forEach(x => x.frequency.setTargetAtTime(f, this.ct, .04)); return s;
  }
  polvere(n, c) { const t = this.tema; for (let i = 0; i < n && this.pp.length < 90; i++) this.pp.push({ x: this.W / 2 + (Math.random() < .5 ? -1 : 1) * this.pw * .4, y: this.py, vx: (Math.random() - .5) * 90 - this.st * 90, vy: -30 - Math.random() * 90, l: 1, r: 3 + Math.random() * 6, c: c || t.erba[1] }); }
  // urto con ogg o auto: true se il rettangolo del giocatore tocca
  tocca(z, x, w, dz = 260) { let d = z - this.z; if (this.anello) { const L = this.lung; d = ((d + L / 2) % L + L) % L - L / 2; } return Math.abs(d) < dz && Math.abs(x - this.x) < (w / 2 + largo(this.mio[0]) / 2 * .82) / CARRO; }
  dz(z) { let d = z - this.z; if (this.anello) { const L = this.lung; d = ((d + L / 2) % L + L) % L - L / 2; } return d; }
  // auto guidate dal telefono: seguono la corsia, rallentano in curva e si scansano
  muovi(dt, a) {
    const s = this.S(Math.floor(a.z / SL)), t = a.vt * (1 - Math.abs(s.c) * (a.cu ?? .035)); a.v += clamp(t - a.v, -6000 * dt, (a.ac || 3000) * dt); a.fermo > 0 && (a.fermo -= dt, a.v *= 1 - 2.5 * dt);
    if (a.scansa !== false && (a.tk = (a.tk || Math.random() * .3) - dt) <= 0) { a.tk = .25; const die = -this.dz(a.z), passa = die > -400 && die < 3600 && this.v > a.v - 300; let best = a.xt ?? a.x; // chi viene superato tiene la sua linea: niente scarti a caso addosso a chi passa
      for (const b of this.auto) { if (b === a) continue; let d = b.z - a.z; if (this.anello) { const L = this.lung; d = ((d + L / 2) % L + L) % L - L / 2; } if (d > 0 && d < 2600 && b.v < a.v + 400 && Math.abs(b.x - a.x) < .5) best = b.x > 0 ? b.x - .62 : b.x + .62; } const d = -this.dz(a.z); if (d > 0 && d < 2000 && this.v < a.v && Math.abs(this.x - a.x) < .5) best = this.x > 0 ? this.x - .62 : this.x + .62; if (passa && Math.abs(best - this.x) < Math.abs(a.x - this.x)) best = a.x; a.xt = clamp(best + (!passa && Math.random() < .2 ? (Math.random() - .5) * .5 : 0), -s.w * .82, s.w * .82); if (s.iso && Math.abs(a.xt) < s.iso + .2) a.xt = Math.sign(a.xt || 1) * (s.iso + .4); }
    const dx = clamp((a.xt ?? a.x) - a.x, -dt * (a.sx || .9), dt * (a.sx || .9)); a.x += dx; a.p = Math.abs(dx) > dt * .4 ? Math.sign(dx) : s.c > 2.5 ? 1 : s.c < -2.5 ? -1 : 0; a.z += a.v * dt; if (this.anello && a.z >= this.lung) { a.z -= this.lung; a.giri = (a.giri || 0) + 1; }
  }
  cielo() {
    const { g, W, H } = this, t = this.tema, hz = this.hz; const k = 'cielo' + t.cielo + Math.round(hz), gr = this.gr?.k === k ? this.gr.g : (this.gr = { k, g: g.createLinearGradient(0, 0, 0, hz) }, this.gr.g.addColorStop(0, t.cielo[0]), this.gr.g.addColorStop(1, t.cielo[1]), this.gr.g); g.fillStyle = gr; g.fillRect(0, 0, W, hz + 40);
    if (t.sole) { cer(g, W / 2 - ((this.par * 60) % W) * .2, hz - 40, W * .2, t.sole); g.fillStyle = t.cielo[1]; for (let i = 0; i < 4; i++) g.fillRect(0, hz - 46 + i * 15, W, 2 + i * 1.5); } if (t.luna) cer(g, W * .72, hz * .4, 20, '#e8e4d0'); if (t.notte) { g.fillStyle = '#fff8'; for (let i = 0; i < 26; i++) g.fillRect((i * 97) % W, (i * 53) % (hz * .75), 1.6, 1.6); }
    t.monti.forEach((c, j) => { g.fillStyle = c; const o = -this.par * W * (.5 + j * .5), st = t.palazzi ? 26 : 34; g.beginPath(); g.moveTo(0, hz + 40); for (let x = -st; x <= W + st; x += st) { const q = Math.floor((x - o) / st), xx = q * st + o + st, h = (24 + j * -6) + (Math.sin(q * 1.7 + j * 2) + Math.sin(q * .63 + j)) * (t.palazzi ? 22 : 15); if (t.palazzi) { g.lineTo(xx, hz - h); g.lineTo(xx + st, hz - h); } else g.lineTo(xx, hz - h); } g.lineTo(W + st, hz + 40); g.fill(); });
    if (t.mare) { g.fillStyle = t.mare; g.fillRect(0, hz - 9, W, 50); }
  }
  dipingi(o = {}) {
    const { g, W, H } = this, t = this.tema, f = this.f = clamp(W, H * .5, H * .82), hz = this.hz = H * (W > H ? .36 : .36) + (this.pitch || 0), n0 = this.z - ZC * .55, base = Math.floor(n0 / SL), fr = n0 / SL - base, S0 = this.S(base), S1 = this.S(base + 1), cy = CAM + S0.y + (S1.y - S0.y) * fr + this.salto * .5, cx = this.x * CARRO, Z0 = ZC * .45, V = o.vista || VISTA;
    this.cielo(); g.fillStyle = t.erba[1]; g.fillRect(0, hz + 28, W, H); let x = 0, dx = -S0.c * fr, maxy = H + 5, prev = null; const pr = this.pr ||= [], ind = Math.floor(n0 / SL); pr.length = 0;
    for (let i = 0; i <= V; i++) { const s = this.S(base + i), Z = Math.max(40, (i - fr) * SL + Z0), k = f / Z, X = W / 2 + (x * 1 - cx) * k, Y = Math.round(hz + (cy - s.y) * k); pr.push({ s, k, X, Y, clip: maxy, Z }); if (prev && prev.Y > Y && Y < maxy) {
        const y1 = Math.min(maxy, prev.Y), al = (Math.floor((base + i) / 3)) & 1, q = this.anello ? ((base + i) % this.seg.length + this.seg.length) % this.seg.length : base + i; g.fillStyle = s.erba?.[al] || t.erba[al]; g.fillRect(0, Y, W, y1 - Y); const w1 = prev.s.w * CARRO * prev.k, w2 = s.w * CARRO * k, r1 = w1 * .09 / s.w, r2 = w2 * .09 / s.w, A = prev.X, B = X, Y1 = prev.Y; const quad = (a1, b1, a2, b2, c) => { g.fillStyle = c; g.beginPath(); g.moveTo(a1, Y1); g.lineTo(b1, Y1); g.lineTo(b2, Y); g.lineTo(a2, Y); g.fill(); };
        if (!s.nocord) quad(A - w1 - r1, A + w1 + r1, B - w2 - r2, B + w2 + r2, t.cord[al]); quad(A - w1, A + w1, B - w2, B + w2, s.arrivo ? (al ? '#f6ecd6' : '#1a1e22') : s.via || t.via[al]);
        if (prev.Y - Y > .8 && !s.arrivo) { if (!al && !s.nolinee) { const L = o.corsie || 3; for (let l = 1; l < L; l++) { const a = -1 + 2 * l / L; quad(A + a * w1 - w1 * .014, A + a * w1 + w1 * .014, B + a * w2 - w2 * .014, B + a * w2 + w2 * .014, l === s.dop ? '#ffc233' : '#f6ecd6'); } } for (const z of s.fasce || []) quad(A + z.a * w1, A + z.b * w1, B + z.a * w2, B + z.b * w2, z.c[al]); }
        if (s.iso) { const a = s.iso * CARRO * prev.k, b = s.iso * CARRO * k; quad(A - a - r1, A + a + r1, B - b - r2, B + b + r2, t.cord[al]); quad(A - a, A + a, B - b, B + b, t.erba[al]); } maxy = Math.max(-5, Math.min(maxy, Y)); }
      x += dx; dx += s.c; prev = pr.at(-1); }
    if (o.nebbia) { const gr = g.createLinearGradient(0, hz - 60, 0, hz + (H - hz) * o.nebbia); gr.addColorStop(0, o.coln || t.cielo[1]); gr.addColorStop(.35, o.coln || t.cielo[1]); gr.addColorStop(1, (o.coln || t.cielo[1]) + '00'); this.neb = gr; }
    // auto per segmento
    const L = this.seg.length, per = this.per ||= new Map(); per.clear(); for (const a of this.auto) { let d = Math.floor(a.z / SL) - base; if (this.anello) d = ((d % L) + L) % L; if (d >= 0 && d < V) { const q = per.get(d); q ? q.push(a) : per.set(d, [a]); } } const mioI = Math.floor((this.z - base * SL) / SL); let fatto = false; const mio = () => { fatto = true; this.disegnaMio(g, o); };
    for (let i = V - 1; i >= 1; i--) {
      if (i === mioI) { if (o.nebbia && !o.dopo) this.vela(); } const p = pr[i], q = pr[i + 1] || p, s = p.s; if (o.nebbia && i === Math.min(V - 2, 60)) { g.globalAlpha = 1; }
      for (const b of s.og) { if (b.via) continue; const F = b.fig || FIG[b.k], w = F[0] * p.k * (b.sc || 1), h = F[1] * p.k * (b.sc || 1); if (h < 2) continue; const x = p.X + b.x * CARRO * p.k; if (x + w < 0 || x - w > W) continue; const y = p.Y - (b.alto || 0) * p.k; this.sprite(figura(b.k), x - w / 2, y - h, w, h, p.clip); }
      const as = per.get(i); if (as) for (const a of as.sort((m, n) => n.z - m.z)) { const e = clamp(a.z / SL - Math.floor(a.z / SL), 0, 1), k = p.k + (q.k - p.k) * e, Y = p.Y + (q.Y - p.Y) * e, x = p.X + (q.X - p.X) * e + a.x * CARRO * k, w = largo(a.t) * k; if (w < 2) continue; a.sx_ = x; a.sy_ = Y; a.sw_ = w; const im = vei(a.t, a.c, a.p || 0); if (a.gira) { g.save(); g.translate(x, Y); g.scale(Math.cos(a.gira * 9), 1); g.drawImage(im, -w * 1.1 / 2, -w * 1.4, w * 1.1, w * 1.4); g.restore(); } else { g.fillStyle = '#0004'; g.beginPath(); g.ellipse(x, Y, w * .52, w * .09, 0, 0, 7); g.fill(); this.sprite(im, x - w * .55, Y - w * 1.4 - (a.alto || 0) * k, w * 1.1, w * 1.4, p.clip); } a.sopra?.(g, x, Y, w); }
      if (i === mioI) mio();
    }
    if (!fatto) mio(); for (const q of this.pp) { q.l -= this.dt * 2; q.x += q.vx * this.dt; q.y += q.vy * this.dt; q.r += this.dt * 12; if (q.l > 0) { g.globalAlpha = q.l * .6; cer(g, q.x, q.y, q.r, q.c); } } g.globalAlpha = 1; this.pp = this.pp.filter(q => q.l > 0); this.lev.disegna(g, this.dt, this.haFreno && this.tira ? '#ff7a5c' : '#ffc233');
  }
  vela() { const { g, W, H } = this; g.fillStyle = this.neb; g.fillRect(0, 0, W, H); }
  sprite(im, x, y, w, h, clip) { const c = clip - y; if (c <= 0) return; if (c >= h) this.g.drawImage(im, x, y, w, h); else this.g.drawImage(im, 0, 0, im.width, im.height * c / h, x, y, w, c); }
  disegnaMio(g, o) {
    const { W, H } = this, [t, c] = this.mio, k = this.f / (ZC * .55 + ZC * .45), Y = this.py = this.hz + CAM * k, w = this.pw = largo(t) * k, tre = this.v > 500 && this.fuori ? Math.sin(this.now * 60) * 2 : 0, y = Y - this.salto * k * .5 + tre, p = this.colp > 0 ? 0 : this.st > .35 ? 1 : this.st < -.35 ? -1 : 0; this.px = W / 2; g.fillStyle = '#0005'; g.beginPath(); g.ellipse(W / 2, Y, w * .52, w * .09, 0, 0, 7); g.fill(); g.save(); g.translate(W / 2, y); if (this.gira > 0) g.scale(Math.cos(this.gira * 11), 1); else if (this.der) { const q = this.angolo ?? 1; g.transform(1, this.der * .1 * q, -this.der * .16 * q, 1, 0, 0); g.scale(1 - .1 * q, 1); } if (this.lampeggia && Math.floor(this.now * 14) % 2) g.globalAlpha = .4; g.drawImage(vei(t, c, p), -w * .55, -w * 1.4, w * 1.1, w * 1.4); this.sulMio?.(g, w); g.restore(); g.globalAlpha = 1;
  }
  kmh(vm = 300) { const v = Math.round(this.v / 11000 * vm); text(this.g, v, this.W - 60, 78, 36, C.ink, 'right'); text(this.g, 'km/h', this.W - 18, 82, 15, C.ink, 'right', 700); }
  // guida automatica per le prove
  pilota(xt = 0) { const s = this.S(Math.floor(this.z / SL) + 4); this.bot = clamp((xt - this.x) * 3 + s.c * this.centr * .8, -1, 1); }
}
// pubblico ai lati, traguardo
export const GUIDA = { id: 'guida', label: 'Sterzo', values: [['dito', 'Col pollice'], ['inclina', 'Inclinando il telefono']] };
