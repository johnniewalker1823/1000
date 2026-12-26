// Chi gioca da solo, per le prove: usa solo ciò che si vede (il pensiero, l'agitazione, com'è andata prima), mai il carattere.
import { saputo, lontano } from './motore.js';
const PRIMA = { vicino: ['insieme:scherzo', 'vicino:piano', 'loda:piano'], stanco: ['limite:piano', 'vicino:piano', 'limite:piano'], paura: ['vicino:piano', 'loda:piano', 'insieme:piano'], dasolo: ['lascia:piano', 'loda:piano', 'loda:scherzo'], vergogna: ['vicino:piano', 'chiedi:piano', 'vicino:piano'], geloso: ['loda:piano', 'vicino:piano', 'insieme:scherzo'], provoca: ['limite:piano', 'limite:scherzo', 'limite:deciso'], nonriesce: ['insieme:piano', 'loda:scherzo', 'vicino:piano'], mostra: ['loda:piano', 'insieme:scherzo', 'loda:scherzo'] };
export function attento(s) {
  const o = s.o, e = o?.e; if (!e || o.fai || e.fase !== 'vivo' || e.pausa > 0 || e.lascia) return null; s.sa ??= {};
  for (const x of e.g) if (!x.v) { x.v = 1; const k = e.b + '>' + x.g + ':' + x.t; s.sa[k] = (s.sa[k] || 0) + x.sat - x.fer * 1.4; const q = '*>' + x.g + ':' + x.t; s.sa[q] = (s.sa[q] || 0) + (x.sat - x.fer * 1.4 - .35) * .3; }
  if (e.prova > 0) return e.prova < 8 ? ['limite', 'piano'] : null; if (s.en < 20 && !(o.fiato > 0) && e.ar < .6) return ['fiato']; if (o.fiato > 0) return null; if (!e.q && !saputo(s) && e.t < 30) return lontano(o) && !e.segue && !o.io.via?.length ? ['vai'] : null; if (e.q && e.visto < 4.5) return lontano(o) && !o.io.via?.length ? ['vai'] : null; if (e.ar > .55 && e.t < 27) return null; if (e.lim && !e.tenuto && !e.ceduto) return null;
  const b = saputo(s) || e.q ? e.b : 'vicino', L = PRIMA[b].filter(x => !e.g.some(y => y.g + ':' + y.t === x)); const v = x => (s.sa[b + '>' + x] || 0) + (s.sa['*>' + x] || 0) - PRIMA[b].indexOf(x) * .12 - ((s.rip[x.split(':')[0]] || 0) > 2.2 ? .25 : 0); if (!L.length) return null; const m = L.sort((a, c) => v(c) - v(a))[0].split(':'); return m;
}
const ogni = f => (s, r) => { const e = s.o?.e; if (!e || s.o.fai || e.fase !== 'vivo' || e.pausa > 0) return null; return f(s, e, r); };
export const casuale = ogni((s, e, r) => r() < .012 ? [r.pick(['vicino', 'chiedi', 'insieme', 'loda', 'limite', 'lascia']), r.pick(['piano', 'scherzo', 'deciso'])] : null);
export const severo = ogni((s, e, r) => e.t < 2 || e.n > 1 && !e.prova ? null : [e.q ? 'chiedi' : r() < .7 || e.prova ? 'limite' : 'chiedi', 'deciso']);
export const permissivo = ogni((s, e, r) => e.t < 3 || e.n > 0 || e.lascia ? null : r() < .55 ? ['lascia', 'piano'] : [r.pick(['vicino', 'loda']), r.pick(['piano', 'scherzo'])]);
export const assente = () => null;
export const spazio = ogni((s, e) => e.t < 6 || e.lascia ? null : e.n < 1 && ['provoca', 'stanco'].includes(e.b) && saputo(s) ? ['limite', 'piano'] : saputo(s) ? e.b === 'dasolo' || e.b === 'nonriesce' ? ['lascia', 'piano'] : ['chiedi', 'piano'] : null);
export const giocoso = ogni((s, e, r) => s.o.fiato > 0 ? null : s.en < 22 && e.ar < .7 ? ['fiato'] : e.t < 5 || e.ar > .6 && e.t < 24 || e.n > 1 && !e.prova ? null : [e.prova ? 'limite' : e.b === 'provoca' && saputo(s) ? 'limite' : r.pick(['insieme', 'insieme', 'loda', 'chiedi']), 'scherzo']);
