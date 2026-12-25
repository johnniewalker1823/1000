// Prova «Musica a orecchio»: una frase composta sul momento, da ascoltare e risuonare a memoria. Il grado decide lunghezza, melodia, armonia e linee.
import { genera, suona, taci, stato, LINEE } from '../../js/orecchio.js';
import { icona, battute, accendi } from '../amemoria/game.js';
export { suona, taci, stato, accendi };
const G = t => `<button class="tb c y" data-a="tutto" data-suona="tutto" data-testo="${t}" style="display:flex;gap:12px;align-items:center;justify-content:center;min-height:72px;font-size:20px;width:100%">${icona()}<span>${t}</span></button>`;
export const orecchio = {
  id: 'orecchio', n: 'Musica a orecchio', d: 'Ricordare quello che senti', come: 'Ascolti una frase musicale quante volte vuoi, finché c’è tempo. Poi la risuoni a memoria sui tasti, una parte alla volta. Niente note scritte.',
  tec: ['Cantala sottovoce già al secondo ascolto: quello che canti lo ricordi.', 'Una frase è una domanda e una risposta: ricorda come finisce la prima metà e come finisce la seconda.', 'Con più linee, un ascolto per ognuna: prima la melodia, poi il basso, poi il resto.'],
  crea(r, g) { const p = genera(r, { bat: Math.min(8, 1 + Math.floor(g / 2.5)), mel: g > 12 ? 2 : g > 5 ? 1 : 0, arm: g > 15 ? 3 : g > 9 ? 2 : g > 3 ? 1 : 0, lin: g > 13 ? 4 : g > 7 ? 3 : g > 4 ? 2 : 1 }); return { p, tempo: Math.round(p.B.length * 240 / p.bpm * (g > 10 ? 3 : 4) + 6) }; },
  studio: d => `<div class="col" style="margin-block:auto;gap:14px">${battute(d.p.B.length)}<p class="dim" style="text-align:center">${d.p.lin.map(k => LINEE[k].replace(/^(Il |La |Gli |L’)/, '')).join(', ')}</p>${G('Ascolta')}</div>`,
  ferma: () => taci(), rivedi: () => G('Riascolta'),
  // la melodia sempre, e un'altra parte se ce n'è
  prova: (d, r) => ['mel', ...(d.p.lin.length > 1 ? [r.pick(d.p.lin.slice(1))] : [])].map(linea => ({ k: 'suono', linea, t: `Rifai ${LINEE[linea][0].toLowerCase()}${LINEE[linea].slice(1)}` })),
  prepara(q, s, t) { s.rf = t.rif.prepara(t.r, s.dati[s.k].p, q.linea || 'mel', {}); },
  domanda: (q, s, av, t) => t.rif.html() + (s.fatto ? av : ''),
};
