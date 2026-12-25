// I corpi in cui si può entrare: come si muovono, come attaccano, che cosa li ferma.
import { ARMI, rumore, clamp } from '../../js/lato.js';
const { min, max, hypot, abs, sin, cos, PI, atan2, random, sign } = Math;
Object.assign(ARMI, { tommy: { n: '', dan: .75, rit: .08, v: 340, sp: .15, vita: .75, s: 'mitra' }, silenziata: { n: '', dan: 2.6, rit: .34, v: 460, sp: .01, vita: 1, s: 'spillo', pas: 1 }, lama: { n: '', dan: 1, rit: .24, v: 310, vita: .55, s: 'lama', c: '#e8f0ff' }, anima: { n: '', dan: 1.5, rit: .5, v: 130, vita: 2.2, s: 'raggio', c: '#c08aff' } });
export const CORPI = {
  gangster: { n: 'Gangster', d: 'Mitra a tamburo: tanti colpi, poca mira', hp: 7, vel: 88, salto: 292, ai: 'mitra', k: 'mitra', s: { gc: '#5a5a6a', ga: '#44444f', te: 'cappello', tc: '#44444f', na: '#1a1a22', cravatta: '#a83a3a' } },
  sicario: { n: 'Sicario', d: 'Pistola silenziata: precisa, otto colpi per volta', hp: 5, vel: 98, salto: 296, ai: 'pistola', k: 'pistola', col: 8, s: { gc: '#2a2a34', ga: '#22222a', te: '', tc: '#c8b070', cravatta: '#1a1a22', occhiali: '#14161e' } },
  pugile: { n: 'Pugile', d: 'Incassa molto. Tre pugni di fila, il terzo stende', hp: 14, vel: 96, salto: 290, ai: null, s: { gc: '#d0a080', ga: '#a8323a', te: '', tc: '#2a1c14', pe: '#d0a080', cin: '#f0e8d8', larg: 1.2 } },
  ninja: { n: 'Ninja', d: 'Doppio salto, si arrampica sui muri, lancia lame', hp: 5, vel: 128, salto: 304, doppio: 1, muro: 1, ai: 'lama', s: { gc: '#2a3a5a', ga: '#22304a', te: 'passamontagna', tc: '#22304a', cin: '#a83a3a' } },
  commando: { n: 'Commando', d: 'Fucile. Su e attacca: granata. Giù: si sdraia', hp: 8, vel: 90, salto: 290, ai: 'fucile', k: 'fucile', s: { gc: '#5a6a3a', ga: '#4a5432', te: 'elmo', tc: '#4a5a32', cin: '#2a2a1a', zaino: '#3a4428' } },
  artificiere: { n: 'Artificiere', d: 'Lanciafiamme, e il fuoco non gli fa niente. Se muore, esplode', hp: 9, vel: 72, salto: 276, fuoco: 1, ai: 'fiamma', k: 'fiamma', s: { gc: '#a85a2a', ga: '#7a4424', te: 'casco', tc: '#a85a2a', zaino: '#d8c040' } },
  corazzata: { n: 'Guardia corazzata', d: 'Lo scudo para davanti finché non spari', hp: 10, vel: 64, salto: 270, ai: 'pompa', k: 'pompa', s: { gc: '#4a5a78', ga: '#38445c', te: 'elmo', tc: '#38445c', larg: 1.25 } },
  robot: { n: 'Robot', d: 'Laser. Gas, fuoco e fondali non lo toccano. Salta poco', hp: 16, vel: 70, salto: 250, fuoco: 1, gas: 1, pesa: 1, ai: 'laser', k: 'laser', s: { gc: '#9aa4b0', ga: '#7a8490', te: 'casco', tc: '#9aa4b0', larg: 1.3, sca: '#5a6470', pe: '#7a8490' } },
  medium: { n: 'Medium', d: 'I suoi colpi inseguono. Vede le porte nascoste', hp: 5, vel: 82, salto: 286, plana: 1, ai: 'anima', s: { gc: '#6a4a8a', ga: '#4a3464', te: 'cappuccio', tc: '#4a3464', mantello: '#4a3464' } },
  vampira: { n: 'Vampira', d: 'Tieni premuto Salta per volare. Il morso la cura, la luce la brucia', hp: 7, vel: 104, salto: 292, vola: 1, ai: null, s: { gc: '#7a1a2e', ga: '#22222a', te: 'lunghi', tc: '#1a1418', mantello: '#2a1420', pe: '#e8dce4' } },
  licantropo: { n: 'Licantropo', d: 'Il più veloce. Niente leve, niente armi', hp: 11, vel: 178, salto: 330, nl: 1, ai: null, s: { gc: '#6a5444', ga: '#54443a', te: 'lupo', tc: '#6a5444', pe: '#6a5444', larg: 1.2 } } };
// attacco di chi gioca; b.cd ricarica
export function attacca(t, b, I) {
  const C = CORPI[b.tipo], d = b.dir, y = b.y - (b.giu ? 9 : 21), su = I.y < 0 && !b.sca, a = su ? -PI / 2 + d * .18 : 0, dirA = q => d > 0 ? q : PI - q; const tiro = (k, o) => t.spara(k, b.x + (su ? d * 4 : d * 16), su ? b.y - 34 : y, su ? a : dirA(o || 0), 1);
  switch (b.tipo) {
    case 'gangster': tiro('tommy'); b.cd = .085; break;
    case 'sicario': b.colpi = (b.colpi ?? 8) - 1; tiro('silenziata'); b.cd = .3; if (b.colpi <= 0) { b.colpi = 8; b.cd = 1.4; b.ric = 1.4; rumore('carica', .3); } break;
    case 'ninja': for (const q of b.terra ? [0] : [-.18, .18]) t.spara('lama', b.x + d * 12, y, su ? a : dirA(q + (b.terra ? 0 : .15)), 1); b.cd = .22; break;
    case 'commando': if (su) { t.spara('granata', b.x + d * 8, b.y - 26, dirA(-.35), 1); b.cd = .85; } else { t.spara('fucile', b.x + d * 16, y, dirA(0), 1); b.cd = .42; } break;
    case 'artificiere': tiro('fiamma'); b.cd = .045; break;
    case 'corazzata': tiro('pompa'); b.cd = .55; b.scop = .45; break;
    case 'robot': tiro('laser'); b.cd = .2; break;
    case 'medium': t.spara('anima', b.x + d * 12, y, su ? a : dirA((random() - .5) * .5), 1); b.cd = .3; break;
    case 'pugile': b.serie = b.serT > 0 ? (b.serie + 1) % 3 : 0; b.serT = .6; mena(t, b, 26, b.serie === 2 ? 4.5 : 2, b.serie === 2); b.cd = b.serie === 2 ? .42 : .2; b.vx += d * 50; break;
    case 'vampira': if (mena(t, b, 24, 2.4)) { b.hp = min(b.mx, b.hp + .9); t.scint(b.x, b.y - 20, 4, '#ff5a7a', 60); } b.cd = .32; break;
    case 'licantropo': mena(t, b, 30, 3); b.cd = .24; b.vx += d * 90; break;
  }
}
export function mena(t, b, l, dan, forte) { b.pug = .13; rumore(b.tipo === 'pugile' ? 'pugno' : 'lama', .3); let p = 0; for (const e of [...t.E]) if (!e.morto && !e.inv && e.lato !== 1 && (e.x - b.x) * b.dir > -6 && abs(e.x - b.x) < l + e.w / 2 && b.y > e.y - e.h - 6 && b.y - 28 < e.y + 4) { p = 1; t.ferisci(e, dan, b.x, e.y - 18, 'mano'); if (!e.boss && !e.morto) { e.vx = b.dir * (forte ? 260 : 90); if (forte) e.vy = -140; e.rea0 = max(e.rea0 || 0, .35); } } for (let i = 0; i < 2; i++) { const cx = b.x + b.dir * 14, cy = b.y - 6 - i * 16; if (t.cel(cx, cy) === 6) { t.M.c[Math.floor(cy / 16) * t.M.w + Math.floor(cx / 16)] = 0; t.scint(cx, cy, 8, '#b08850'); rumore('botto', .2); } } return p; }
