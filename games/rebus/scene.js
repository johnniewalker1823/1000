// Come si chiede la scena a chi disegna: la usano il gioco e gli strumenti che hanno fatto il pacchetto iniziale.
import { COSE } from './dati.js';
const en = (r, w) => (r.c?.[w] || COSE[w])[2];
export const STILE = 'Single-panel puzzle illustration in the style of a mid-20th-century European puzzle magazine: fine black ink line drawing with careful cross-hatching and soft grey wash on warm off-white paper, realistic proportions, clear composition, natural daylight.';
export const REGOLE = 'plain uncluttered background. Absolutely no letters, no numbers, no writing, no signs, no signatures anywhere.';
// le cose da riconoscere, in ordine: { i: chiave, ruolo: 'cosa' | 's' | 'o', en }
export const cose = r => r.k.flatMap((k, i) => k[3] ? [{ i, ruolo: 's', en: k[3].en[0] }, ...(k[3].en[1] ? [{ i, ruolo: 'o', en: k[3].en[1] }] : [])] : [{ i, ruolo: 'cosa', en: en(r, k[1]) }]);
export function descrizione(r) {
  const S = / night|moon/.test(r.en) ? STILE.replace('natural daylight', 'clear moonlight') : STILE, v = r.k[0][3]; // nei rebus di relazione chi fa e la cosa si toccano
  if (v) return `${S} Scene: ${r.en}. ${v.en[1] ? `On the left: ${v.en[0]}. To the right: ${v.en[1]}. The person and the object take part in the same single action, which must be obvious at first glance; both are very large and fully visible, the person on the left and the object on the right` : `In the centre: ${v.en[0]}. The action must be obvious at first glance; the figures are very large, fully visible, standing apart from each other from left to right`}; nothing else in the picture competes with them; ${REGOLE}`;
  const C = cose(r), n = C.length, dove = n === 1 ? ['In the centre'] : n === 2 ? ['On the left', 'On the right'] : ['On the far left', 'In the centre', 'On the far right'];
  return `${S} Scene: ${r.en}. ${C.map((c, j) => `${dove[j]}: ${c.en}.`).join(' ')} ${n === 1 ? 'The subject is very large, fully visible and instantly recognisable, and nothing else in the picture competes with it' : `The ${n === 2 ? 'two' : 'three'} subjects are large, fully visible, well separated from left to right without overlapping, and instantly recognisable; nothing else in the picture competes with them`}; ${REGOLE}`;
}
// domanda per il modello che guarda la figura
export const domanda = r => `This drawing is the picture of an Italian rebus. For each subject below, tell where it is and whether anyone would recognise it at first sight.\n${cose(r).map((c, j) => `${j + 1}. ${c.en}`).join('\n')}\nGive one entry per subject, in the same order. x0, y0, x1, y1 are the tight bounding box, as fractions from 0 to 1 of the image width and height (x from the left, y from the top). seen = false if it is missing, wrong, or wrong in number. clear = false if it could be mistaken for something else; say what in problem, in Italian, otherwise leave problem empty. text = true if the image contains any letters, digits or writing anywhere.`;
const N = { type: 'number' }, B = { type: 'boolean' }, S = { type: 'string' };
export const SCHEMA = { type: 'object', additionalProperties: false, required: ['subjects', 'text'], properties: { text: B, subjects: { type: 'array', items: { type: 'object', additionalProperties: false, required: ['x0', 'y0', 'x1', 'y1', 'seen', 'clear', 'problem'], properties: { x0: N, y0: N, x1: N, y1: N, seen: B, clear: B, problem: S } } } } };
// dalla risposta ai riquadri del gioco; guai = perché la figura non va
export function leggi(r, o) {
  const C = cose(r), guai = [], p = []; if (o.text) guai.push('ci sono scritte'); if (o.subjects?.length !== C.length) return { p: null, guai: ['risposta incompleta'] };
  const M = Math.max(...o.subjects.flatMap(q => [q.x0, q.y0, q.x1, q.y1])), d = M > 100 ? 1000 : M > 1.5 ? 100 : 1, t = x => Math.min(1, Math.max(0, x / d)), a = x => Math.round(x * 1000) / 1000;
  C.forEach((c, j) => { const q = o.subjects[j], x = t(q.x0), y = t(q.y0), b = [a(x), a(y), a(t(q.x1) - x), a(t(q.y1) - y)]; if (!q.seen) guai.push(`manca: ${c.en}`); else if (!q.clear) guai.push(`poco chiaro: ${q.problem || c.en}`); if (b[2] < .03 || b[3] < .03) guai.push(`riquadro da rivedere: ${c.en}`); if (c.ruolo === 'cosa') p[c.i] = b; else (p[c.i] ??= {})[c.ruolo] = b; });
  const X = C.map(c => { const b = c.ruolo === 'cosa' ? p[c.i] : p[c.i][c.ruolo]; return b[0] + b[2] / 2; }); if (X.some((x, j) => j && x <= X[j - 1] + .04)) guai.push('le cose non sono in ordine da sinistra a destra'); return { p, guai };
}
