// Vespera, città libera sull'Adriatico: i luoghi che tornano in più casi, sempre allo stesso posto sulla pianta (1000×1000).
export const C = {
  studio: { n: 'Il tuo studio', sc: 'studio', pos: [430, 330], d: 'Terzo piano dell’Università. Il divano, la stufa, la bacheca di sughero lasciata dal professor Tavernari.' },
  biblioteca: { n: 'Biblioteca Universitaria', sc: 'biblioteca', pos: [510, 300], ore: [[8, 22]], forza: ['M', 2], d: 'Duecentomila volumi e una sola stufa.' },
  ospedale: { n: 'Ospedale civile', sc: 'corsia', pos: [700, 340], d: 'Corridoi lunghi, vetri alti. Non chiude mai.' },
  redazione: { n: 'Il «Faro», archivio', sc: 'archivio', pos: [560, 500], ore: [[7, 24]], forza: ['P', 1], d: 'Il quotidiano della città. Le annate vecchie stanno in cantina, legate con lo spago.' },
  gendarmeria: { n: 'Gendarmeria', sc: 'ufficio', pos: [470, 560], d: 'Il commissario Vidal riceve malvolentieri, ma riceve.' },
  asta: { n: 'Casa d’aste Sartorelli', sc: 'asta', pos: [610, 430], ore: [[9, 19]], forza: ['M', 2], d: 'Qui, il 4 ottobre, sono andate disperse le carte e le cose del professor Tavernari.' },
  palazzo: { n: 'Palazzo Lantieri', sc: 'salone', pos: [800, 170], ore: [[9, 23]], forza: ['C', 3], d: 'Sul colle, con tutte le finestre accese.' },
  porto: { n: 'Porto vecchio', sc: 'porto', pos: [250, 760], d: 'Gru, carbone, sirene. Di notte la nebbia sale dall’acqua.' },
  caffe: { n: 'Caffè Stella Polare', sc: 'caffe', pos: [470, 660], ore: [[7, 2]], forza: ['M', 1], d: 'Biliardo, giornali in quattro lingue, specchi anneriti.' },
};
const A = (a, k) => ({ ...a, ...k });
export const PERSONE = {
  livia: { n: 'Livia Sartorelli', ruolo: 'banditrice d’asta', a: { f: 1, eta: 52, h: 70, t: 'onde', v: 'collana', o: 0, n: 1.08, m: 1.02, oc: 1 } },
  vidal: { n: 'Commissario Vidal', ruolo: 'gendarmeria', a: { f: 0, eta: 51, h: 60, t: 'corti', v: 'divisa', cap: 'berretto', b: 'manubrio', l: 1.08, m: 1.14 } },
  lantieri: { n: 'Barone Corrado Lantieri', ruolo: 'benefattore della città', a: { f: 0, eta: 62, h: 205, t: 'riga', v: 'giacca', papillon: 1, n: 1.12, l: .94, m: .92, oc: 1, magro: 2 } },
};
export { A };
