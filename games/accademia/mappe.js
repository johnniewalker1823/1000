// I luoghi. Misure in passi (1 passo = 1 quadretto). File puro.
// suolo: [tipo, x, y, w, h] dal basso verso l’alto · cose: [tipo, x, y, w, h, opzioni]: x, y, w, h è la base che non si attraversa
// porte: { x, y, w, h, a: mappa, px, py: dove si arriva, et: nome } · posti: nomi di punti
const E = (nome, o) => ({ nome, ...o });
export const MAPPE = {
  piazzale: E('Piazzale', {
    w: 22, h: 25, base: 'erba', suolo: [['ghiaia', 8.5, 6.8, 5, 18.2], ['ghiaia', 3, 7, 16, 3], ['ghiaia', 2, 15.8, 8, 2.4], ['ghiaia', 12, 11.4, 10, 3.2], ['tondo', 7.2, 9.6, 7.6, 7.4, 'ghiaia'], ['aiuola', 14.6, 15.6, 5, 1], ['aiuola', 14.6, 9.7, 5, .9]],
    cose: [['villa', 2.5, 3.6, 17, 3.2], ['palestraF', .6, 11, 6.4, 4.6], ['fontana', 9.6, 12, 2.8, 1.9], ['cipresso', 1.2, 7.6, .7, .5], ['cipresso', 20.2, 7.6, .7, .5], ['cipresso', 7.4, 20, .7, .5], ['cipresso', 14, 20, .7, .5], ['cipresso', 7.4, 23, .7, .5], ['cipresso', 14, 23, .7, .5], ['albero', 17.5, 18.4, 1, .7], ['albero', 19.4, 21.4, 1, .7], ['albero', 16.6, 22.4, 1, .7], ['albero', 1.6, 22.6, 1, .7], ['panchina', 6.9, 10.3, 1.7, .5], ['panchina', 13.5, 10.3, 1.7, .5], ['lampione', 8.1, 17.6, .3, .3], ['lampione', 13.6, 17.6, .3, .3], ['pulmino', 2.2, 19.4, 3.6, 1.5], ['siepe', 15, 10.6, 6.6, .5], ['siepe', 15, 14.9, 6.6, .5], ['tabellone', 17.4, 7.5, 2, .4]],
    porte: [{ x: 5, y: 6.7, w: 1.4, h: .7, a: 'foresteria', px: 8, py: 15.8, et: 'Foresteria' }, { x: 10.3, y: 6.7, w: 1.4, h: .7, a: 'ufficio', px: 5, py: 8.6, et: 'Direzione' }, { x: 15.6, y: 6.7, w: 1.4, h: .7, a: 'biblioteca', px: 7, py: 11.6, et: 'Biblioteca' }, { x: 3.1, y: 15.4, w: 1.5, h: .7, a: 'palestra', px: 8, py: 11.6, et: 'Palestra' }, { x: 21.2, y: 11.6, w: .8, h: 2.9, a: 'campi', px: 1.4, py: 17.2, et: 'Campi' }, { x: 9, y: 24.2, w: 4, h: .8, a: 'paese', px: 13, py: 2.4, et: 'Paese' }]
  }),
  campi: E('Campi', {
    w: 25, h: 33, base: 'erba', suolo: [['ghiaia', 0, 15.6, 25, 3], ['ghiaia', 11, 2, 3, 29], ['campo', 1.5, 3, 8.6, 12], ['campo', 15, 3, 8.6, 12], ['campo', 1.5, 19.4, 8.6, 12, 'centrale'], ['asfalto', 15, 21, 8.6, 9.5]],
    cose: [['reteC', 2.4, 8.8, 6.8, .25], ['reteC', 15.9, 8.8, 6.8, .25], ['reteC', 2.4, 25.2, 6.8, .25], ['muroN', 15.4, 20, 7.8, .7], ['recinto', 1, 2.2, 9.6, .3], ['recinto', 14.5, 2.2, 9.6, .3], ['casetta', 10.8, .3, 3.4, 1.7], ['sediaA', 9.55, 8.6, .6, .6], ['sediaA', 14.9, 8.6, .6, .6], ['gradinata', .1, 20.6, 1.1, 9.4], ['sediaA', 10, 25, .6, .6], ['panchina', 10.9, 6.2, .5, 1.6, { v: 1 }], ['panchina', 13.7, 11, .5, 1.6, { v: 1 }], ['lampione', 14.3, 19.3, .3, .3], ['lampione', 24, 19.3, .3, .3], ['cestone', 9.2, 13.6, .7, .5], ['cestone', 15.2, 13.6, .7, .5], ['cipresso', .4, .6, .7, .5], ['cipresso', 3.4, .6, .7, .5], ['cipresso', 6.4, .6, .7, .5], ['cipresso', 17.4, .6, .7, .5], ['cipresso', 20.4, .6, .7, .5], ['cipresso', 23.4, .6, .7, .5], ['albero', 11.9, 30.6, 1, .7], ['siepe', 15, 31.4, 9, .6]],
    porte: [{ x: 0, y: 15.7, w: .8, h: 2.8, a: 'piazzale', px: 20.4, py: 13, et: 'Piazzale' }]
  }),
  foresteria: E('Foresteria', {
    w: 16, h: 17, interno: '#dfc9a2', base: 'legno', suolo: [['piastrelle', 7.4, 2, 8.6, 7.2], ['tappeto', 1.6, 4.6, 3.6, 2.6, '#a5532f'], ['tappeto', 6, 11.4, 5, 3, '#3f6a6a']],
    cose: [['finestra', 1.4, 0, 1.6, 0], ['finestra', 4, 0, 1.6, 0], ['finestra', 9, 0, 1.6, 0], ['finestra', 13, 0, 1.6, 0], ['muro', 6.2, 2, .4, 4.4], ['muro', 0, 8.4, 4.4, .5], ['muro', 7, 9.2, 5.8, .5], ['letto', .5, 2.4, 1.7, 2.7, '#2f9a78'], ['letto', 4.2, 2.4, 1.7, 2.7, '#d9533a'], ['comodino', 2.6, 2.2, .9, .6], ['armadio', .3, 6.4, 1.8, .7], ['cucina', 8.2, 2.1, 7.4, .9], ['bancone', 9.2, 4.6, 5.6, .8], ['tavolo', 1.4, 10.6, 3, 1.2], ['tavolo', 12, 11.6, 3, 1.2], ['tavolo', 1.4, 13.8, 3, 1.2], ['divano', 6.6, 10.2, 3.4, .9], ['pianta', 14.8, 14.6, .7, .6], ['pianta', .4, 15.6, .7, .6]],
    porte: [{ x: 7.2, y: 16.3, w: 1.6, h: .7, a: 'piazzale', px: 5.7, py: 8.2, et: 'Piazzale' }]
  }),
  biblioteca: E('Biblioteca', {
    w: 14, h: 13, interno: '#7d8f72', base: 'legnoS', suolo: [['tappeto', 4.4, 6.2, 5.2, 3.4, '#7a3a34']],
    cose: [['scaffale', .4, 1.9, 3.4, .7], ['scaffale', 3.9, 1.9, 2.4, .7], ['schermo', 7.1, 1.6, 4, .4], ['scaffale', 11.6, 1.9, 2.1, .7], ['scaffale', .3, 5, 2.6, .7], ['scaffale', .3, 7.8, 2.6, .7], ['tavoloL', 5.6, 7, 2.9, 1.3], ['proiettore', 8.6, 4.3, .9, .6], ['scrivania', 11.2, 5.4, 2.2, .9], ['poltrona', 11.6, 8.6, 1.2, 1], ['pianta', .4, 11.6, .7, .6], ['pianta', 13, 11.6, .7, .6]],
    porte: [{ x: 6.2, y: 12.3, w: 1.6, h: .7, a: 'piazzale', px: 16.3, py: 8.2, et: 'Piazzale' }]
  }),
  ufficio: E('Direzione', {
    w: 10, h: 10, interno: '#b98f8a', base: 'legnoS', suolo: [['tappeto', 2.6, 4, 4.8, 3.4, '#4a3a58']],
    cose: [['finestra', 4, 0, 2, 0], ['bacheca', .5, 1.9, 2.6, .5], ['scaffale', 7, 1.9, 2.6, .7], ['scrivania', 3.4, 4.2, 3.2, 1], ['poltrona', 1.2, 6.4, 1.1, .9], ['pianta', 8.8, 7.6, .7, .6]],
    porte: [{ x: 4.2, y: 9.3, w: 1.6, h: .7, a: 'piazzale', px: 11, py: 8.2, et: 'Piazzale' }]
  }),
  palestra: E('Palestra', {
    w: 16, h: 13, interno: '#c9bda2', base: 'parquet', suolo: [['tappeto', 1, 8, 3.4, 2.4, '#2f62b0'], ['corsia', 5.4, 5.6, 9.8, 2]],
    cose: [['finestra', 5.4, 0, 1.8, 0], ['finestra', 8.4, 0, 1.8, 0], ['finestra', 11.4, 0, 1.8, 0], ['spalliera', .6, 1.7, 3.8, .4], ['manubri', 12.6, 2.2, 2.8, .6], ['panca', 10.6, 3.2, 1.5, .7], ['cono', 5.3, 5.2, .35, .3], ['cono', 5.3, 7.6, .35, .3], ['cono', 15, 5.2, .35, .3], ['cono', 15, 7.6, .35, .3], ['pallaM', 1.2, 5.4, .6, .5], ['pallaM', 2.1, 5.7, .6, .5], ['cestone', 14.4, 10.6, .7, .5], ['panchina', 10.4, 10.7, 2.4, .5]],
    porte: [{ x: 7.2, y: 12.3, w: 1.6, h: .7, a: 'piazzale', px: 3.85, py: 16.8, et: 'Piazzale' }]
  }),
  paese: E('Pietralba', {
    w: 26, h: 27, base: 'erba', suolo: [['pietra', 5, 5, 16, 14], ['pietra', 11.5, 0, 3, 6], ['asfalto', 17.6, 19.6, 7.8, 6.6, 'campetto'], ['pietra', 12, 18, 3, 7], ['acqua', 0, 23.4, 11, 3.6], ['ghiaia', 1, 21.8, 11, 1.4]],
    cose: [['casa', 1.2, 4.6, 4.8, 3, { c: '#d9a878', t: 'bottega' }], ['casa', 1, 10.4, 4.6, 3, { c: '#c98a68' }], ['casa', 20.4, 4.6, 4.8, 3, { c: '#e6cfa0', t: 'bar' }], ['casa', 20.6, 10.6, 4.6, 3, { c: '#d0b494' }], ['casa', 6.8, 2.6, 4, 2.6, { c: '#c7a58a' }], ['chiesa', 15.4, 2.4, 4.4, 2.8], ['fontana', 11.6, 10.6, 2.8, 1.9], ['casa', 1, 16.4, 4.6, 3, { c: '#e0c090' }], ['tavolino', 18.2, 8.6, 1, .8], ['tavolino', 18.8, 10.8, 1, .8], ['ombrellone', 17.6, 9.8, .3, .3], ['reteC', 18.2, 22.8, 6.6, .25], ['albero', 7.2, 16, 1, .7], ['albero', 16.6, 16, 1, .7], ['panchina', 8.6, 16.6, 1.8, .5], ['panchina', 4, 21.4, 1.8, .4], ['lampione', 6.4, 8.8, .3, .3], ['lampione', 17, 13.6, .3, .3], ['parapetto', 1, 23, 10.6, .3], ['fermata', 9.6, 6, .4, .3], ['pianta', 5.6, 7.9, .5, .4], ['recinto', 17.4, 19.2, 3, .3], ['recinto', 22.4, 19.2, 3.2, .3]],
    porte: [{ x: 11.6, y: 0, w: 2.8, h: .8, a: 'piazzale', px: 11, py: 23, et: 'Accademia' }, { x: 2.9, y: 7.4, w: 1.4, h: .7, a: 'bottega', px: 5, py: 8.6, et: 'Incordatrice' }]
  }),
  bottega: E('Bottega di Ines', {
    w: 10, h: 10, interno: '#8f98a8', base: 'legnoS', suolo: [['tappeto', 3, 5.8, 4, 2.4, '#5a4a7a']],
    cose: [['racchette', .5, 1.9, 4, .5], ['finestra', 6.6, 0, 2, 0], ['incordatrice', 5.6, 3.6, 1.2, .8], ['bancone', 2, 3.8, 3, .8, { k: 1 }], ['matasse', 7.6, 2, 1.9, .5], ['poltrona', 7.8, 6.6, 1.2, 1], ['stufa', .5, 6.4, 1, .8]],
    porte: [{ x: 4.2, y: 9.3, w: 1.6, h: .7, a: 'paese', px: 3.6, py: 8.8, et: 'Piazza' }]
  }),
  lago: E('Coppa dei Laghi', {
    w: 26, h: 24, base: 'erba', suolo: [['acqua', 0, 0, 26, 4.4], ['ghiaia', 0, 13.4, 26, 3], ['campo', 2, 17, 8.6, 6.8, 'mezzo'], ['campo', 15.4, 17, 8.6, 6.8, 'mezzo'], ['ghiaia', 11.6, 5.6, 3, 18.4], ['pontile', 12.2, 1.6, 1.8, 4.2]],
    cose: [['gazebo', 4, 7.6, 4.6, 2.4], ['gazebo', 17.4, 7.6, 4.6, 2.4, { c: '#3a6a8a' }], ['tabellone', 9.6, 11.6, 2, .4], ['bandiere', 1, 12.4, .3, .3], ['bandiere', 24.4, 12.4, .3, .3], ['bandiere', 15.2, 12.4, .3, .3], ['barca', 5, 1.6, 3, 1], ['barca', 19, 2, 3, 1], ['albero', 1.4, 5.4, 1, .7], ['albero', 23.6, 5.4, 1, .7], ['albero', 10, 5.6, 1, .7], ['panchina', 15.6, 5.8, 1.8, .5], ['pulmino', 20.4, 12, 3.6, 1.2], ['gradinata', 11, 17.6, .6, 5.6], ['gradinata', 14.6, 17.6, .6, 5.6]],
    porte: [{ x: 25.2, y: 13.6, w: .8, h: 2.6, a: 'piazzale', px: 6.5, py: 21.6, et: 'Pulmino per l’accademia', bus: 1 }]
  }),
  riviera: E('Accademia Riviera', {
    w: 24, h: 23, base: 'prato', suolo: [['lastre', 0, 11.6, 24, 3.4], ['lastre', 10.2, 5.6, 3.6, 17.4], ['campoB', 1.4, 15.8, 8, 7], ['campoB', 14.6, 15.8, 8, 7]],
    cose: [['vetri', 2.4, 3, 19.2, 2.8], ['palma', 1, 8, .5, .4], ['palma', 5.4, 9.4, .5, .4], ['palma', 18, 9.4, .5, .4], ['palma', 22.4, 8, .5, .4], ['manifesto', 6.8, 7.4, 2, .3], ['manifesto', 15.2, 7.4, 2, .3], ['panchina', 7.4, 10.6, 1.8, .4], ['panchina', 14.8, 10.6, 1.8, .4], ['tabellone', 11, 8.2, 2, .4], ['pulmino', 1, 12, 3.6, 1.2], ['reteC', 2, 19, 6.8, .25], ['reteC', 15.2, 19, 6.8, .25]],
    porte: [{ x: 0, y: 13.4, w: .8, h: 1.6, a: 'piazzale', px: 6.5, py: 21.6, et: 'Pulmino per l’accademia', bus: 1 }]
  })
};
export const muriDi = id => { const m = MAPPE[id], M = m.cose.filter(c => c[4] > 0).map(c => [c[1], c[2], c[3], c[4]]); if (m.interno) M.push([0, 0, m.w, 1.9]); for (const s of m.suolo) if (s[0] === 'acqua') M.push(...(id === 'lago' ? [[0, 0, 12.2, 4.4], [14, 0, 12, 4.4], [12.2, 0, 1.8, 1.8]] : [[s[1], s[2], s[3], s[4]]])); return M; };
// passaggi fra i luoghi, per la freccia
export const passaggio = (da, a, extra = []) => { if (da === a) return null; const D = { [da]: null }, F = [da]; while (F.length) { const k = F.shift(); for (const p of [...MAPPE[k].porte, ...(k === da ? extra : [])]) if (!(p.a in D)) { D[p.a] = D[k] || p; if (p.a === a) return D[p.a]; F.push(p.a); } } return null; };
