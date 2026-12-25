// Prova «Musica a orecchio»: una frase composta sul momento, da ascoltare e riconoscere. Il grado decide lunghezza, melodia, armonia e linee.
import { genera, domande, suona, taci, stato, LINEE } from '../../js/orecchio.js';
import { icona, riga, battute, accendi } from '../amemoria/game.js';
export { suona, taci, stato, accendi };
const G = t => `<button class="tb c y" data-a="tutto" data-suona="tutto" data-testo="${t}" style="display:flex;gap:12px;align-items:center;justify-content:center;min-height:72px;font-size:20px;width:100%">${icona()}<span>${t}</span></button>`;
export const orecchio = {
  id: 'orecchio', n: 'Musica a orecchio', d: 'Ricordare quello che senti', come: 'Ascolti una frase musicale quante volte vuoi, finché c’è tempo. Poi la riconosci fra versioni quasi uguali e trovi la parte cambiata. Niente note scritte.',
  tec: ['Cantala sottovoce già al secondo ascolto: quello che canti lo ricordi.', 'Una frase è una domanda e una risposta: ricorda come finisce la prima metà e come finisce la seconda.', 'Con più linee, un ascolto per ognuna: prima la melodia, poi il basso, poi il resto.'],
  crea(r, g) { const p = genera(r, { bat: Math.min(8, 2 + Math.floor(g / 2.5)), mel: g > 12 ? 2 : g > 5 ? 1 : 0, arm: g > 15 ? 3 : g > 9 ? 2 : g > 3 ? 1 : 0, lin: g > 13 ? 4 : g > 7 ? 3 : g > 4 ? 2 : 1 }); return { p, tempo: Math.round(p.B.length * 240 / p.bpm * (g > 10 ? 3 : 4) + 6) }; },
  studio: d => `<div class="col" style="margin-block:auto;gap:14px">${battute(d.p.B.length)}<p class="dim" style="text-align:center">${d.p.lin.map(k => LINEE[k].replace(/^(Il |La |Gli |L’)/, '')).join(', ')}</p>${G('Ascolta')}</div>`,
  ferma: () => taci(), rivedi: () => G('Riascolta'),
  prova: (d, r, g) => domande(r, d.p, g > 12 ? 2 : g > 5 ? 1 : 0, 5).map(q => ({ ...q, k: 'suono', tipo: q.k, p: q.p || null })),
  domanda(q, s, av) { const f = s.fatto, st = i => f ? i === q.g ? 'm' : i === s.mia[0] ? 'r' : '' : '', T = `<p style="font-size:20px;min-height:54px">${q.t}</p>`, V = G('Ascolta la versione cambiata'); if (q.tipo === 'scegli') return T + `<div class="col" style="gap:12px">${q.o.map((_, i) => riga(i, 'ABC'[i], { c: st(i), off: f })).join('')}</div>` + av; if (q.tipo === 'ordine') return T + `<div class="col" style="gap:10px">${q.o.map((_, i) => { const p = s.mia.indexOf(i), g = q.g.indexOf(i); return riga(i, f ? `${g + 1}ª${p === g ? '' : `, avevi detto ${p + 1}ª`}` : p >= 0 ? `${p + 1}ª` : 'Tocca in ordine', { c: f ? p === g ? 'm' : 'r' : p >= 0 ? 'p' : '', off: f, a: 'tile' }); }).join('')}</div>` + av; return T + `<div class="col" style="gap:12px">${V}${q.tipo === 'battuta' ? battute(q.n, st, 'scelgo') : q.o.map((k, i) => `<button class="tb c ${st(i)}" data-a="scelgo" data-v="${i}">${LINEE[k]}</button>`).join('')}</div>` + av; },
};
