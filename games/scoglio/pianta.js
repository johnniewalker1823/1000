// L’isola tagliata a metà come una casa di bambola, gli oggetti e le mosse della ricostruzione. Disegno 1000×620.
import { attrezzi } from '../../js/luoghi.js'; import { attore, scuro, chiaro } from '../../js/attori.js'; import { cast } from './cast.js';
const { R, P, L, C, seq, caso } = attrezzi;
export const busto = (c, e) => attore(c, e, { pos: '' }).replace('viewBox="0 0 400 760"', 'viewBox="118 48 164 180"');
// dove stanno i posti (per i segni) e i passaggi fra l’uno e l’altro
export const POSTI = { finestrino: [52, 236], porta: [178, 246], botola: [112, 346], cucina: [232, 246], infermeria: [345, 372], cisterna: [122, 384], torretta: [480, 104], argano: [612, 248], scogliera: [738, 262], sentiero: [778, 398], darsena: [872, 486], mare: [950, 574] };
const NODI = { dispensa: [112, 262], cucina: [232, 262], studio: [345, 262], camera: [462, 262], torretta: [480, 112], infermeria: [345, 386], cisterna: [122, 392], uscio: [560, 262], argano: [612, 262], scogliera: [738, 262], sentiero: [778, 398], darsena: [866, 490], mare: [950, 566], finestrino: [30, 262], pozzo: [30, 392], botola: [112, 372] };
const VIE = 'dispensa-cucina cucina-studio studio-camera camera-torretta studio-infermeria camera-uscio uscio-argano argano-scogliera scogliera-sentiero sentiero-darsena darsena-mare finestrino-pozzo pozzo-cisterna botola-dispensa'.split(' ').map(x => x.split('-'));
export function via(a, b) { const Q = [[a]], v = new Set([a]); while (Q.length) { const p = Q.shift(), u = p.at(-1); if (u === b) return p.map(n => NODI[n]); for (const [x, y] of VIE) for (const [m, n] of [[x, y], [y, x]]) if (m === u && !v.has(n)) { v.add(n); Q.push([...p, n]); } } return [NODI[a], NODI[b]]; }
const CAVO = [[676, 186], [866, 440]];
const muro = '#d8c6a2', buio = '#4a3b34';
export function pianta({ pioggia, corrente = 1, alba } = {}) {
  const r = caso('isola'), cielo = alba ? ['#4a6a90', '#c79a8c'] : ['#0f1c38', '#2b466a'], mare = alba ? '#4f7488' : '#1c3a54', roccia = alba ? '#6f665e' : '#4c4a50', luce = (x, y, w, h) => corrente ? `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="url(#plu)"/>` : '';
  const stanza = (x, y, w, h, c) => R(x, y, w, h, c) + R(x, y + h - 9, w, 9, scuro(c, .45)) + luce(x, y, w, h);
  return `<defs><linearGradient id="pci" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${cielo[0]}"/><stop offset="1" stop-color="${cielo[1]}"/></linearGradient><radialGradient id="plu" cx=".5" cy="0" r="1"><stop offset="0" stop-color="#ffdf9a" stop-opacity=".55"/><stop offset="1" stop-color="#ffdf9a" stop-opacity="0"/></radialGradient></defs>${R(0, 0, 1000, 620, 'url(#pci)')}${pioggia || alba ? '' : seq(34, () => C((r() * 1000).toFixed(), (r() * 230).toFixed(), (1 + r() * 1.6).toFixed(1), '#fff', 'opacity=".6"'))}`
    // mare e roccia
    + R(780, 536, 220, 90, mare) + seq(9, i => L(`M${800 + i * 46 % 200} ${552 + i * 8}q14-7 28 0t28 0`, chiaro(mare, .4), 3, 'opacity=".6"')) + P('M0 300H770L790 340L772 372L806 410L790 446L822 478V524H918V560L880 620H0Z', roccia) + P('M770 300L790 340L772 372L806 410L790 446L822 478V524H870L850 620H760Z', scuro(roccia, .3)) + seq(16, i => { const x = 20 + r() * 720, y = 440 + r() * 160; return P(`M${x} ${y}l${30 + r() * 40}-14l34 18l-20 14z`, i % 2 ? scuro(roccia, .16) : chiaro(roccia, .08)); })
    + R(546, 294, 224, 12, chiaro(roccia, .35)) + seq(8, i => L(`M${574 + i * 26} 294v12`, scuro(roccia, .1), 2))
    // sentiero a gradoni, con il fango
    + L('M760 304L786 340L770 374L802 410L788 446L822 482L850 520', '#a9845a', 13, 'stroke-linejoin="round" stroke-linecap="round"') + L('M760 304L786 340L770 374L802 410L788 446L822 482L850 520', '#c7a274', 5, 'stroke-dasharray="7 9" stroke-linecap="round"')
    // darsena
    + P('M822 446L874 414L926 446Z', '#8a4438') + R(830, 446, 88, 78, '#6a4e3a') + R(838, 452, 72, 72, '#2f2723') + P('M842 516H900L888 532H852Z', '#e2d3b0') + P('M842 516H900L898 520H844Z', '#b5402f') + R(826, 524, 96, 8, '#8a6a4a') + seq(3, i => R(832 + i * 38, 530, 7, 34, '#5a4434'))
    // casa in sezione
    + P('M52 196L110 150H420L420 196Z', '#8a4a3c') + P('M52 196L110 150H420V160H104L62 196Z', '#a5604c') + R(60, 190, 482, 112, '#efe4cc') + stanza(70, 200, 94, 96, '#b39a72') + stanza(172, 200, 118, 96, '#d9b98a') + stanza(298, 200, 102, 96, '#8f9a86') + stanza(408, 200, 126, 96, '#a98a8c')
    // dispensa: scaffali, barattoli, torta; finestrino; botola inchiodata
    + L('M76 236H158M76 268H140', '#6a4a30', 5) + seq(4, i => R(82 + i * 18, 222, 12, 14, ['#a5443a', '#e2c27e', '#5a7a5a', '#c9d3d6'][i])) + P('M118 268v-16h24v16z', '#f3dfc0') + R(118, 250, 24, 5, '#c9566a') + R(52, 224, 20, 26, '#24344e') + R(92, 292, 40, 9, '#4a3222') + L('M98 296h.1M126 296h.1', '#dfe5ea', 5, 'stroke-linecap="round"') + R(162, 226, 12, 70, '#7a4e30') + C(171, 262, 3, '#e2c27e')
    // cucina: stufa e ganci con le tazze
    + R(182, 258, 34, 38, '#3a3634') + R(188, 272, 22, 14, corrente ? '#ff9a3a' : '#1f1c1c') + L('M199 258V200', '#3a3634', 8) + L('M222 214H284', '#6a4a30', 4) + seq(6, i => P(`M${224 + i * 10} 217h7v8h-7z`, ['#ffd166', '#8fd3e8', '#d3b0ea', '#ffb38a', '#a9d95c', '#ff8f6b'][i])) + R(238, 270, 46, 6, '#8a5f3f') + L('M244 276V296M278 276V296', '#6a4a30', 5)
    // studio: scrivania, libri
    + R(312, 210, 40, 28, '#5a3e2c') + seq(5, i => R(315 + i * 7, 214, 5, 22, ['#a5443a', '#e2c27e', '#5a7a8a', '#c9d3d6', '#7a5a8a'][i])) + R(352, 262, 42, 6, '#6a4630') + L('M358 268V296M388 268V296', '#6a4630', 5) + R(364, 252, 16, 10, '#f3ead6')
    // camera di Ottilia: letto, finestra
    + R(414, 268, 52, 14, '#5f7a8a') + R(414, 260, 14, 10, '#f3ead6') + R(412, 280, 56, 6, '#5a3e2c') + R(504, 222, 20, 32, '#24344e') + L('M514 222v32M504 238h20', '#6a4a30', 3)
    // torretta: scala, registro, radio, antenna
    + R(424, 58, 112, 136, '#efe4cc') + stanza(432, 66, 96, 74, '#9aa08e') + R(432, 146, 96, 50, '#c9b48e') + seq(6, i => R(436 + i * 14, 190 - i * 8, 16, 6, '#8a6a4a')) + P('M416 60L480 26L544 60Z', '#8a4a3c') + L('M480 26V2M468 8H492', '#c9d3d6', 4) + R(494, 104, 28, 20, '#3a4048') + C(502, 114, 4, corrente ? '#ffb34a' : '#666') + R(488, 124, 40, 5, '#6a4630') + R(438, 84, 18, 26, '#24344e')
    // infermeria sotto: vasca d’acqua di mare, gabbia
    + L('M330 300V330M360 300V330', '#efe4cc', 9) + seq(3, i => L(`M330 ${306 + i * 9}H360`, '#a98a62', 5)) + R(262, 326, 168, 102, '#efe4cc') + stanza(270, 334, 152, 88, '#8fb0a8') + R(278, 382, 58, 34, '#dfe8ea') + R(283, 388, 48, 24, '#3f8fa8') + L('M286 393q10-5 20 0t20 0', '#c9ecf2', 3) + R(384, 372, 30, 30, 'none', 'stroke="#5a5a52" stroke-width="3"') + seq(3, i => L(`M${391 + i * 8} 372V402`, '#5a5a52', 2)) + C(398, 394, 6, '#fff')
    // cisterna d’acqua dolce
    + P('M66 350Q66 330 90 330H154Q178 330 178 350V432H66Z', '#efe4cc') + P('M74 352Q74 338 92 338H152Q170 338 170 352V424H74Z', '#2f3a44') + R(74, 384, 96, 40, '#7fb4d6') + L('M80 390q11-5 22 0t22 0t22 0', '#dff1fa', 3) + R(112, 300, 18, 32, '#5a5048')
    // argano, freno a due mani, campana, cavo
    + R(584, 282, 60, 14, '#5a4434') + L('M676 300V180M676 226L644 296', '#6a4a30', 11) + C(614, 262, 22, '#3a4048') + C(614, 262, 14, '#8c9298') + L('M614 262L598 226M614 262L630 226', '#b5402f', 6, 'stroke-linecap="round"') + L('M614 248L676 186', '#2a2c30', 4) + L(`M${CAVO[0]}L${CAVO[1]}`, '#1c1e22', 4) + L('M866 440V456q0 8-8 6', '#2a2c30', 5) + P('M654 200q0-12 8-12t8 12l3 4h-22z', '#d9b45a')
    // reti per gli uccelli
    + L('M706 298V244M756 298V244', '#8a6a4a', 5) + seq(5, i => L(`M706 ${250 + i * 9}H756`, '#cfd8dc', 1.6, 'opacity=".7"')) + seq(6, i => L(`M${712 + i * 8} 246V288`, '#cfd8dc', 1.6, 'opacity=".7"'))
    + (corrente ? '' : R(60, 190, 482, 112, '#0a1022', 'opacity=".45"') + R(262, 326, 168, 102, '#0a1022', 'opacity=".45"')) + (pioggia ? `<g stroke="#cfe2ee" stroke-width="2" opacity=".4">${seq(46, () => { const x = r() * 1000, y = r() * 280; return `<path d="M${x.toFixed()} ${y.toFixed()}l-6 24"/>`; })}</g>` : '');
}
// oggetti 64×64
const S = d => `<svg viewBox="0 0 64 64" aria-hidden="true">${d}</svg>`, persona = (x, y, c) => C(x, y, 7, '#eec3a2') + P(`M${x - 9} ${y + 28}V${y + 14}q0-7 9-7t9 7v14z`, c);
const tazza = c => P('M12 20H44V42q0 10-10 10H22q-10 0-10-10z', c) + L('M44 26q12-2 11 9t-12 9', c, 5) + `<ellipse cx="28" cy="20" rx="16" ry="6" fill="${chiaro(c, .4)}"/><ellipse cx="28" cy="21" rx="12.500" ry="4" fill="#3f8fa8"/>`;
export const OGGETTI = {
  chiave: S(C(18, 32, 11, 'none', 'stroke="#e2c27e" stroke-width="6"') + L('M29 32H56M48 32v10M55 32v8', '#e2c27e', 6)), retino: S(L('M8 58L34 30', '#a9794c', 6, 'stroke-linecap="round"') + C(44, 20, 14, '#cfd8dc55', 'stroke="#e2d3b0" stroke-width="5"') + L('M34 14L54 28M36 26L52 12M44 8V32M32 20H56', '#fff', 1.6)),
  mani: S(P('M20 56V34L14 22q-1-6 5-5l7 11V10q4-6 8 0v14l1-17q5-5 8 0l-1 18l3-13q5-4 7 1l-3 22q-1 8-8 14v7z', '#eec3a2') + L('M26 30V24M34 28V22M42 30V25', '#cf9a83', 2)), cassa: S(P('M8 24H56V56H8Z', '#a9794c') + P('M8 24L16 16H48L56 24Z', '#c79a62') + L('M8 34H56M8 45H56M18 24V56M46 24V56', '#6a4630', 3) + L('M20 18L32 4L44 18', '#c9d3d6', 3) + C(32, 5, 4, '#c9d3d6')),
  pietra: S(P('M10 46L16 24L34 14L52 26L56 44L40 54H20Z', '#8c9298') + P('M16 24L34 14L52 26L34 32Z', '#b4bcc2') + P('M34 32L52 26L56 44L40 54Z', '#6d747a')), remo: S(L('M10 56L40 22', '#c9995c', 6, 'stroke-linecap="round"') + P('M36 24Q38 8 56 6Q58 24 42 30Z', '#b5402f') + L('M40 25L53 10', '#fff4e6', 2)),
  gambe: S(P('M18 34q-6-2-5-12q2-12 9-11t6 13q-1 6-3 10zM16 38h9q2 8-4 9t-5-9z', '#f3ead6') + P('M42 48q-6-2-5-12q2-12 9-11t6 13q-1 6-3 10zM40 52h9q2 8-4 9t-5-9z', '#f3ead6')), spalla: S(persona(30, 22, '#4a5a7a') + `<g transform="rotate(-82 36 26)">${persona(40, 14, '#5a4a66')}</g>` + L('M25 48L22 60M35 48L38 60', '#2c343e', 6)), corda: S(R(6, 6, 26, 22, '#efe4cc') + R(12, 11, 14, 12, '#24344e') + L('M19 18Q46 14 44 34', '#d9b98a', 4) + persona(44, 36, '#5a4a66')),
  altri: S(R(10, 6, 34, 52, '#7a4e30') + R(14, 10, 26, 44, '#8f6240') + R(26, 28, 30, 7, '#c9d3d6') + P('M34 46q2-12 10-13l12 2q4 4 0 7l-6 6z', '#eec3a2')), filo: S(R(16, 4, 34, 50, '#7a4e30') + R(20, 8, 26, 42, '#8f6240') + R(26, 24, 26, 6, '#c9d3d6') + L('M30 27Q6 34 26 56T56 58', '#fff4e6', 2.6)), porta: S(R(14, 6, 36, 52, '#7a4e30') + R(19, 11, 26, 18, '#8f6240') + R(19, 34, 26, 18, '#8f6240') + C(44, 32, 3, '#e2c27e')),
  finestrino: S(R(14, 14, 36, 36, '#efe4cc') + R(20, 20, 24, 24, '#4a6a90') + L('M32 20V44M20 32H44', '#7a4e30', 4)), botola: S(P('M8 42L20 22H56L46 42Z', '#7a4e30') + L('M22 40L32 24M34 40L44 24', '#5a3820', 3) + L('M16 38h.1M46 26h.1M42 38h.1M24 26h.1', '#dfe5ea', 5, 'stroke-linecap="round"')),
  tazze: S(tazza('#d3b0ea')), messaggio: S(R(18, 4, 28, 56, '#24282e', 'rx="6"') + R(22, 11, 20, 38, '#8fd3e8') + P('M24 16h16v11H31l-4 5v-5h-3z', '#fff') + L('M27 20h10M27 24h7', '#4a6a7a', 2) + C(32, 55, 2.6, '#8c9298')), acqua: S(P('M6 28H58L52 56H12Z', '#dfe8ea') + P('M10 34H54L50 52H14Z', '#3f8fa8') + L('M14 38q7-5 14 0t14 0t10 0', '#c9ecf2', 3) + C(26, 20, 4, '#8fd3e8') + C(38, 13, 5, '#8fd3e8') + C(44, 23, 3, '#8fd3e8'))
};
export const orologio = o => { const h = o % 24, a = h % 12 / 12 * 360; return S(C(32, 32, 27, '#f3ead6', 'stroke="#8a5f3f" stroke-width="5"') + seq(12, i => L('M32 10v5', '#6a5a4a', 2.6, `transform="rotate(${i * 30} 32 32)"`)) + L('M32 32V20', '#24282e', 5, `stroke-linecap="round" transform="rotate(${a} 32 32)"`) + L('M32 32V13', '#b5402f', 3, 'stroke-linecap="round"') + C(32, 32, 3, '#24282e')); };
export const candela = v => { const a = v ? 30 : 9; return `<svg viewBox="0 0 24 48" aria-hidden="true">${P(`M7 ${44 - a}h10v${a}H7z`, v ? '#f3ead6' : '#8f8a80')}${P('M3 44h18v3H3z', '#d9b45a')}${v ? P(`M12 ${40 - a}q-6-6 0-14q6 8 0 14z`, '#ffb33a') + P(`M12 ${40 - a}q-3-3 0-7q3 4 0 7z`, '#fff3c0') : L(`M12 ${44 - a}v-4`, '#444', 2)}</svg>`; };
// ---- la ricostruzione: chi si vede e che cosa fa, un gesto alla volta. passo: { id, punti, d (secondi) } oppure { id, vedi }
const pedina = (k, e = 'calmo') => { const c = cast[k]; return `<circle r="40" fill="${c.col}"/><clipPath id="pd${k}"><circle r="34"/></clipPath><g clip-path="url(#pd${k})"><circle r="34" fill="#3c5a5e"/><g transform="translate(-37 -36)">${busto(c, e).replace('<svg ', '<svg width="74" height="81" ')}</g></g>`; };
const ogg = (k, n = 64) => OGGETTI[k].replace('<svg ', `<svg x="${-n / 2}" y="${-n / 2}" width="${n}" height="${n}" `), ombra = `<circle r="34" fill="#10141c" stroke="#ff8a78" stroke-width="6"/>${P('M-14 16V-2q-3-12 5-10l3 8V-16q4-5 7 0v11l2-9q5-3 6 2l-2 14q-1 7-6 10v4z', '#8c9298')}`, goccia = L('M-30 4q10-10 20 0t20 0t20 0M-24 18q9-8 18 0t18 0', '#8fe0f5', 6, 'stroke-linecap="round"');
const lungo = p => p.slice(1).reduce((s, q, i) => s + Math.hypot(q[0] - p[i][0], q[1] - p[i][1]), 0), va = (id, a, b, v = 300) => { const punti = via(a, b); return { id, punti, d: Math.max(.35, lungo(punti) / v) }; };
export function copione(caso, p) {
  const A = [], T = [], m = (id, svg, n, vis = 1, dx = 0) => A.push({ id, svg, x: (NODI[n] || n)[0] + dx, y: (NODI[n] || n)[1], vis });
  const scende = () => [{ id: 'cas', vedi: 1 }, { id: 'cas', punti: CAVO, d: .75 }, { id: 'nun', giu: 1, d: .2 }, { id: 'cas', punti: [CAVO[1], CAVO[0]], d: 1.2 }];
  if (caso === 'torta') { const n = { porta: 'dispensa', finestrino: 'finestrino', botola: 'botola' }[p.dove]; m('chi', pedina(p.chi), n === 'dispensa' ? 'cucina' : n, 1); m('ogg', ogg(p.cosa), n, 0, n === 'finestrino' ? 26 : 0); if (n === 'dispensa') T.push(va('chi', 'cucina', 'dispensa')); T.push({ id: 'ogg', vedi: 1 }, { id: 'ogg', punti: [[NODI[n][0] + 20, NODI[n][1]], [130, 256]], d: .7 }, { d: .3 }); }
  if (caso === 'tetto') {
    const su = p.dove === 'torretta', fuo = p.dove === 'cisterna'; m('cor', pedina('corrado'), fuo ? 'finestrino' : 'studio'); m('chi', ombra, fuo ? 'cisterna' : p.dove, 0, -54); m('acq', goccia, p.dove, 0);
    T.push(va('cor', fuo ? 'finestrino' : 'studio', p.dove), { id: 'chi', vedi: 1 }, { id: 'acq', vedi: 1 }, { d: .7 }, { id: 'acq', vedi: 0 }); const s = fuo ? 'cisterna' : p.dove;
    if (!su) { if (p.come === 'corda') T.push({ id: 'cor', punti: [NODI[s], [570, NODI[s][1]], [570, 100], NODI.torretta], d: 1.6 }); else { const pz = fuo ? [...via('cisterna', 'finestrino'), ...via('studio', 'torretta')] : via(s, 'torretta'); T.push({ id: 'cor', punti: pz, d: lungo(pz) / 300, con: p.come === 'spalla' ? 'chi' : 0 }); } }
    m('cat', p.porta === 'corrado' ? ogg('altri', 50) : ogg(p.porta, 50), [548, 104], 0); T.push(p.come === 'spalla' || su ? { d: .1 } : { id: 'chi', vedi: 0 }, { id: 'cat', vedi: 1 }, { d: .4 });
  }
  if (caso === 'darsena') {
    m('nun', pedina('nunzio'), 'darsena'); if (p.chi !== 'nunzio') { m('chi', pedina(p.chi), 'camera'); T.push(va('chi', 'camera', p.dove, 340)); } m('cas', ogg('cassa'), CAVO[0], 0); m('ogg', ogg(p.cosa), p.dove, 0);
    if (p.cosa === 'cassa') T.push(...scende()); else { const a = NODI[p.dove], b = NODI.darsena; T.push({ id: 'ogg', vedi: 1 }, { id: 'ogg', punti: [[a[0], a[1] - 20], [(a[0] + b[0]) / 2 + 20, Math.min(a[1], b[1]) - 40], [b[0], b[1] - 20]], d: .8 }, { id: 'nun', giu: 1, d: .3 }); }
  }
  if (caso === 'mani') {
    m('nun', pedina('nunzio'), 'darsena'); m('cor', pedina('corrado'), 'infermeria', 0, 40); m('cas', ogg('cassa'), CAVO[0], 0); m('acq', goccia, 'infermeria', 0);
    const uno = (k, i) => (m('c' + i, pedina(k), 'studio', 0, 0), { id: 'c' + i, vedi: 1 });
    T.push(uno(p.tazze, 0), va('c0', 'studio', 'infermeria', 420)); m('taz', ogg('tazze', 54), 'cucina', 0, 10); T.push(va('c0', 'infermeria', 'cucina', 420), { id: 'taz', vedi: 1 }, { d: .3 }, { id: 'c0', vedi: 0 });
    T.push(uno(p.messaggio, 1), va('c1', 'studio', 'torretta', 420)); m('mes', ogg('messaggio', 54), 'torretta', 0, 56); T.push({ id: 'mes', vedi: 1 }, { d: .3 }, { id: 'c1', vedi: 0 });
    T.push(uno(p.acqua, 2), va('c2', 'studio', 'infermeria', 420), { id: 'cor', vedi: 1 }, { id: 'acq', vedi: 1 }, { d: .5 }, { id: 'acq', vedi: 0 }, { id: 'c2', vedi: 0 }, { id: 'cor', vedi: 0 });
    T.push(uno(p.cassa, 3), va('c3', 'studio', 'argano', 420), ...scende());
  }
  let t = 0; for (const x of T) { x.t = t; x.d ??= .12; t += x.d; } return { A, T, fine: t };
}
// dove sta ognuno al tempo t
export function posa({ A, T }, t) { const S = Object.fromEntries(A.map(a => [a.id, { x: a.x, y: a.y, vis: a.vis, giu: 0 }])); for (const x of T) { if (t < x.t) break; const o = S[x.id]; if (!o) continue; if (x.vedi !== undefined) o.vis = x.vedi; if (x.giu) o.giu = Math.min(1, (t - x.t) / x.d); if (x.punti) { let k = Math.min(1, (t - x.t) / x.d); k = k * k * (3 - 2 * k); let d = k * lungo(x.punti), i = 1; while (i < x.punti.length - 1) { const l = Math.hypot(x.punti[i][0] - x.punti[i - 1][0], x.punti[i][1] - x.punti[i - 1][1]); if (d <= l) break; d -= l; i++; } const [a, b] = [x.punti[i - 1], x.punti[i]], l = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1, q = Math.min(1, d / l); o.x = a[0] + (b[0] - a[0]) * q; o.y = a[1] + (b[1] - a[1]) * q; if (x.con) { S[x.con].x = o.x - 50; S[x.con].y = o.y; } } } return S; }
