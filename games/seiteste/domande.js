// Le domande: testi in d1…d5 e blitz.js, qui si leggono.
// # materia grado [figura] [foto=…] [suono=…] [nera]   la figura è una di js/cose.js e sta al centro del tavolo
// testo con {indizio|che cosa se ne ricava}: gli indizi si toccano, sono numerati nell’ordine
// = risposta giusta | perché, a voce di chi la propone
// - pista sbagliata | perché | indizi che la smentiscono | l’incongruenza
// > spiegazione      @ voce di Wikipedia (en: inglese) | parole con cui è stata controllata
import d1 from './d1.js'; import d2 from './d2.js'; import d3 from './d3.js'; import d4 from './d4.js'; import d5 from './d5.js'; import b from './blitz.js';
export const MATERIE = { natura: 'Natura', scienza: 'Scienza', storia: 'Storia', arte: 'Arte e cinema', musica: 'Musica', parole: 'Parole', luoghi: 'Luoghi', cose: 'Cose di ogni giorno' };
const tagli = s => s.split('|').map(x => x.trim());
export function leggi(t) {
  return t.split(/\n(?=# )/).map(x => x.trim()).filter(x => x[0] === '#').map(x => {
    const L = x.split('\n').map(y => y.trim()).filter(Boolean), [, m, g, ...o] = L[0].split(' '), d = { m, g: +g, q: L[1], p: [], s: '', f: '' };
    for (const y of o) { const [k, v] = y.split('='); if (v) d[k] = v; else if (k === 'nera') d.nera = 1; else d.ogg = k; }
    for (const y of L.slice(2)) { const r = tagli(y.slice(1)); if (y[0] === '=') d.p.unshift({ a: r[0], w: r[1] }); else if (y[0] === '-') d.p.push({ a: r[0], w: r[1], n: r[2].split(',').map(n => n - 1), k: r[3] }); else if (y[0] === '>') d.s = r[0]; else if (y[0] === '@') { d.f = r[0]; d.c = r.slice(1).join('|'); } }
    return d;
  });
}
// il testo diviso in pezzi: { t } oppure { t, n nota, i numero dell’indizio }
export const pezzi = q => { let i = 0; return q.split(/(\{[^}]*\})/).filter(Boolean).map(x => { if (x[0] !== '{') return { t: x }; const [t, n] = x.slice(1, -1).split('|'); return { t, n, i: i++ }; }); };
export const nudo = q => pezzi(q).map(x => x.t).join('');
export const DOMANDE = [d1, d2, d3, d4, d5].flatMap(leggi);
export const BLITZ = b.trim().split('\n').map(x => { const [q, a, b1, b2, b3, s, ...f] = tagli(x), [v, c = ''] = f.join('|').split('~').map(y => y.trim()); return { q, o: [a, b1, b2, b3], s, f: v, c }; });
