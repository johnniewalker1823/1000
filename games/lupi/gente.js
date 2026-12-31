// Le persone della compagnia: come ragionano, come mentono, come parlano. Niente si legge in faccia: si capisce da ciò che fanno.
import { caso, pesca, mischia } from './regole.js';
export const NOMI = ['Rosa', 'Bruno', 'Elsa', 'Dino', 'Carla', 'Nando', 'Ines', 'Tullio', 'Marta', 'Gino', 'Livia', 'Sandro', 'Greta', 'Oscar', 'Nives', 'Fausto', 'Alba', 'Remo', 'Dora', 'Ivo'];
export const LUPO = { ombra: 'parla poco e segue la maggioranza', cinico: 'se il compagno è spacciato, lo vota anche lui', fedele: 'non vota mai il compagno', impostore: 'si finge veggente' };
export const TONI = ['secco', 'caldo', 'pignolo', 'focoso', 'timido', 'allegro'];
const d = (s, a, b) => Math.round((a + caso(s) * (b - a)) * 100) / 100;
export const psiche = s => { const x = caso(s); return { occhio: d(s, .3, .95), memoria: d(s, .5, .95), voti: x < .5 ? d(s, .8, 1.2) : d(s, .3, .7), parole: x < .5 ? d(s, .3, .7) : d(s, .8, 1.2), fede: d(s, .2, .9), gregge: d(s, .05, .75), coraggio: d(s, .1, .95), lingua: d(s, .15, .95), lupo: pesca(s, Object.keys(LUPO)), tono: pesca(s, TONI) }; };
export const compagnia = (s, n) => { const N = mischia(s, NOMI).slice(0, n); return N.map((n, i) => { const altri = mischia(s, N.filter(x => x !== n)), psi = psiche(s); if (caso(s) < .7) psi.anti = altri[0]; if (caso(s) < .6) psi.amico = altri[1]; return { n, psi }; }); };
const vuoto = () => ({ p: 0, l: 0, bl: 0, co: 0, um: 0, si: 0, no: 0, ce: {} });
// dopo ogni partita, a carte scoperte, resta scritto che cosa ha fatto ognuno: lo leggono tutti, anche gli altri giocatori
export function impara(st, s) {
  s.nomi.forEach((n, i) => { const q = st[n] ||= vuoto(), l = s.r[i] === 'lupo'; q.p++; if (l) { q.l++; if (s.L.some(f => f.a === i && f.t === 'dic')) q.bl++; if (s.L.some(f => f.a === i && !f.f && (f.t === 'nom' || f.t === 'acc') && s.r[f.b] === 'lupo')) q.co++; } else if (s.r[i] !== 'indemoniato') { q.um++; for (const f of s.L) if (f.a === i && f.t === 'nom') s.r[f.b] === 'lupo' ? q.si++ : q.no++; }
    for (const f of s.L) if (f.a === i && f.t === 'acc') { const b = s.nomi[f.b]; q.ce[b] = (q.ce[b] || 0) + 1; } });
}
