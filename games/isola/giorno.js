// Sabato 26 agosto 1989: i luoghi, le persone e il loro orario. Ogni tappa: [ora, luogo, condizione su ciò che è cambiato oggi]
export const h = (a, b = 0) => a * 60 + b;
export const LUOGHI = {
  molo: { n: 'Il molo', x: 800, y: 1930, posti: [[-28, 6], [28, -16], [28, 36], [-28, 56], [-28, -44], [28, -64], [28, 78], [-2, 92], [0, -84]] },
  piazza: { n: 'La piazza del porto', x: 800, y: 1690 }, bar: { n: 'Il bar di Gisella', x: 1090, y: 1712, posti: [[-56, 0], [70, 34], [16, 36], [-20, 62], [104, 8], [44, 74], [-84, 44]] },
  forno: { n: 'Il forno', x: 470, y: 1702 }, comune: { n: 'Il Comune', x: 620, y: 1510 }, medico: { n: 'L’ambulatorio', x: 984, y: 1492 }, chiesa: { n: 'La chiesa', x: 756, y: 1240 },
  ada: { n: 'La casa di Ada', x: 402, y: 1272 }, scuola: { n: 'La scuola vecchia', x: 1150, y: 1212 }, rimessa: { n: 'La rimessa delle barche', x: 1380, y: 1584 }, belvedere: { n: 'La panchina sul mare', x: 1400, y: 926, posti: [[-16, 6], [24, 8], [-52, 18], [58, 20], [0, 44]] },
  fonte: { n: 'La fonte', x: 860, y: 922 }, cimitero: { n: 'Il cimitero', x: 246, y: 992 }, cava: { n: 'La cava', x: 520, y: 684 }, chiusa: { n: 'La chiusa', x: 672, y: 376, posti: [[-18, 0], [22, 2], [60, 16], [-52, 18], [6, 32]] },
  prato: { n: 'Il prato alto', x: 1090, y: 566 }, faro: { n: 'Il faro', x: 1334, y: 366 }
};
// n nome, c chi è, col colore del nome, e l'aspetto per js/attori.js
export const GENTE = {
  ada: { n: 'Ada', m: 'Maestra in pensione. Ha in custodia l’orologio del campanile.', col: '#9fd3e0', f: 1, eta: 71, h: '#d8d4cc', t: 'raccolti', a: 'maglione', c: '#5f8292', go: 1, g: '#3c4654', oc: '#4a6f82', occ: '#6a4a3a', p: '#efc9ab' },
  bruno: { n: 'Bruno', m: 'Il sindaco. La festa delle lanterne l’ha inventata lui.', col: '#e8a3a0', eta: 58, h: '#8d857c', t: 'riga', a: 'giacca', c: '#3a4660', c2: '#efe9dc', cr: '#8a3a3a', baffi: 1, p: '#e3b08c' },
  teresa: { n: 'Teresa', m: 'La fornaia, madre di Elio.', col: '#f2b98a', f: 1, eta: 44, h: '#5a3a26', t: 'raccolti', a: 'grembiule', c: '#a5604a', c2: '#efe6d6', cap: 'fascia', cc: '#e9e2d4', p: '#eab894' },
  elio: { n: 'Elio', m: 'Dieci anni, sempre in giro.', col: '#ffd166', eta: 10, h: '#2f2018', t: 'spettinati', a: 'maglietta', c: '#d9a13a', g: '#4a5a74', p: '#e6b088' },
  ciro: { n: 'Ciro', m: 'Pescatore, padre di Marta.', col: '#8fb8e8', eta: 66, h: '#b9b2a8', t: 'corti', a: 'maglione', c: '#2f4a5e', cap: 'berretto', cc: '#23303e', barba: 1, p: '#d79a72' },
  marta: { n: 'Marta', m: 'Infermiera, figlia di Ciro.', col: '#a7d8a8', f: 1, eta: 28, h: '#7a4a28', t: 'coda', a: 'camicia', c: '#7fa08a', g: '#3c4a5c', oc: '#4f7f6a', p: '#f0c5a4' },
  lidia: { n: 'Lidia', m: 'Il medico dell’isola.', col: '#d6d0f0', f: 1, eta: 43, h: '#2a2022', t: 'caschetto', a: 'cappotto', c: '#e2ded4', c2: '#6a8fa5', g: '#3a3f4e', occ: 1, p: '#eec3a2' },
  nando: { n: 'Nando', m: 'Cavatore, finché c’era la cava.', col: '#d9a988', eta: 45, h: '#3b2a20', t: 'rasati', a: 'camicia', c: '#7a5a48', g: '#4a4640', barba: 1, p: '#d39a74' },
  livio: { n: 'Don Livio', m: 'Il parroco.', col: '#c9c2b4', eta: 63, h: '#a8a19a', t: 'stempiati', a: 'cappotto', c: '#41404e', c2: '#f4f0e6', p: '#eabf9f' },
  gisella: { n: 'Gisella', m: 'Il bar è suo, e la radio pure.', col: '#f09ab8', f: 1, eta: 46, h: '#a5482f', t: 'mossi', a: 'vestito', c: '#8a3f5a', c2: '#5e2a40', p: '#f3cdb2' },
  rocco: { n: 'Rocco', m: 'Comanda il traghetto. Dorme a terraferma.', col: '#8fc9f2', eta: 49, h: '#3a302a', t: 'ricci', a: 'divisa', c: '#2f4a6e', p: '#d8a27c' },
  ines: { n: 'Ines', m: 'Studia le rocce. È sull’isola da dieci giorni.', col: '#f2c46a', f: 1, eta: 26, h: '#1d1714', t: 'treccia', a: 'giacca', c: '#b5793a', c2: '#efe6d6', g: '#4a5548', p: '#c98f66' },
  vasco: { n: 'Vasco', m: 'Il guardiano del faro.', col: '#b7d0b0', eta: 78, h: '#e6e2da', t: 'stempiati', a: 'cappotto', c: '#5a6654', c2: '#d8cdb8', barba: 2, p: '#e0ab88' }
};
const sp = F => F.spostata, no = F => !F.spostata;
export const PROGRAMMA = {
  ada: [[0, 'ada'], [h(8, 30), 'forno'], [h(9, 10), 'chiesa'], [h(10, 15), 'ada'], [h(11, 30), 'cimitero'], [h(12, 30), 'ada'], [h(15), 'scuola'], [h(16, 30), 'ada'], [h(17, 45), 'chiesa'], [h(18, 50), 'piazza', no], [h(18, 50), 'prato', sp], [h(20, 5), 'cava', F => !F.elio]],
  bruno: [[0, 'comune'], [h(10), 'piazza'], [h(11), 'comune'], [h(12, 30), 'bar'], [h(14), 'comune'], [h(17, 15), 'molo', no], [h(17, 15), 'piazza', sp], [h(18), 'piazza'], [h(18, 40), 'prato', sp]],
  teresa: [[0, 'forno'], [h(9, 20), 'fonte'], [h(10, 30), 'forno'], [h(14, 40), 'fonte'], [h(15, 50), 'forno'], [h(18, 30), 'piazza', no], [h(18, 30), 'prato', sp]],
  elio: [[0, 'forno'], [h(8, 50), 'molo'], [h(9, 40), 'cava'], [h(11, 15), 'forno'], [h(14), 'scuola'], [h(16, 30), 'rimessa'], [h(17, 30), 'piazza'], [h(18, 40), 'prato', sp], [h(19, 40), 'cava', F => !F.elio], [h(20, 26), 'piazza', F => !F.elio && no(F)], [h(20, 26), 'prato', F => !F.elio && sp(F)]],
  ciro: [[0, 'rimessa'], [h(8, 20), 'molo'], [h(9, 40), 'bar'], [h(11), 'rimessa'], [h(18, 30), 'piazza', F => F.pace && no(F)], [h(18, 30), 'prato', F => F.pace && sp(F)], [h(19, 10), 'mare', F => !F.pace]],
  marta: [[0, 'medico'], [h(12, 30), 'bar'], [h(13, 20), 'medico'], [h(15, 20), 'belvedere'], [h(16), 'rimessa', F => F.pace], [h(17), 'molo', F => !F.pace], [h(17, 30), 'via', F => !F.pace], [h(18, 30), 'piazza', F => F.pace && no(F)], [h(18, 30), 'prato', F => F.pace && sp(F)]],
  lidia: [[0, 'medico'], [h(10), 'faro'], [h(12), 'medico'], [h(18, 30), 'piazza', no], [h(18, 30), 'prato', sp]],
  nando: [[0, 'cava'], [h(8, 30), 'bar'], [h(14), 'cimitero'], [h(15, 40), 'cava', F => !F.nando], [h(15, 40), 'chiusa', F => F.nando], [h(17, 30), 'bar', F => !F.nando], [h(18, 30), 'piazza', F => F.aperta && no(F)], [h(18, 30), 'prato', F => F.aperta && sp(F)]],
  livio: [[0, 'chiesa'], [h(11, 20), 'cimitero'], [h(12, 30), 'chiesa'], [h(18, 40), 'piazza'], [h(19, 40), 'chiesa'], [h(20), 'prato', F => F.suonata && sp(F)]],
  gisella: [[0, 'molo'], [h(7, 45), 'bar'], [h(15, 40), 'fonte'], [h(16, 40), 'bar'], [h(17, 10), 'molo', F => !F.rocco], [h(17, 50), 'bar'], [h(18, 50), 'piazza', no], [h(19, 50), 'bar'], [h(20), 'prato', F => F.suonata && sp(F)]],
  rocco: [[0, 'molo'], [h(8), 'piazza'], [h(8, 50), 'bar'], [h(9, 45), 'molo'], [h(12, 50), 'bar'], [h(14), 'molo'], [h(17, 30), 'via', F => !F.rocco], [h(17, 30), 'bar', F => F.rocco], [h(18, 40), 'piazza', F => F.rocco && no(F)], [h(18, 40), 'prato', F => F.rocco && sp(F)]],
  ines: [[0, 'cava'], [h(10), 'scuola'], [h(15, 40), 'comune'], [h(16, 25), 'scuola'], [h(17), 'molo', F => !F.ines], [h(17, 30), 'via', F => !F.ines], [h(18, 30), 'piazza', F => F.ines && no(F)], [h(18, 30), 'prato', F => F.ines && sp(F)]],
  vasco: [[0, 'faro'], [h(11), 'prato'], [h(13), 'faro'], [h(16), 'prato'], [h(17, 30), 'faro'], [h(18, 40), 'prato', sp], [h(19, 50), 'piazza', no]]
};
