// Le trentasei persone fra cui si sorteggia la classe. Qui i dati e l’aspetto; le frasi stanno in testi.js.
// n nome · f 1 ragazza · tr [carattere certo, [uno di questi]] · su/giu materia forte e debole (L italiano, M matematica, I lingue) · ama · so scuola che sogna · ca scuola pensata a casa · fam p presente, s severa, a assente, t stanca
// aspetto: p pelle, h capelli, t taglio, a vestito, c colore, c2 secondo colore, len lentiggini, app apparecchio, occ occhiali già suoi, vi larghezza del viso
const P = { chiara: '#f6d0b0', rosa: '#f3c3a2', media: '#e2ab82', olivo: '#d19a6c', bruna: '#a86f45', scura: '#7a4b30' };
export const CAST = [
  ['amina', 'Amina', 1, 'spiega', ['gentile', 'gara'], 'M', 'L', 'scacchi', 'scientifico', 'economico', 't', { p: P.olivo, h: '#2b1c18', t: 'coda', a: 'felpa', c: '#2f7f86', vi: .96 }],
  ['andrei', 'Andrei', 0, 'calmo', ['spiega', 'solo'], 'M', 'L', 'motori', 'tecnico', 'scientifico', 't', { p: P.chiara, h: '#c9a05c', t: 'rasati', a: 'maglia', c: '#56657a', vi: 1.06 }],
  ['bianca', 'Bianca', 1, 'ansia', ['gara', 'spiega'], 'L', 'M', 'musica', 'musicale', 'classico', 's', { p: P.chiara, h: '#e3c07e', t: 'trecce', a: 'camicia', c: '#cfe0ee', c2: '#6f8fb5', vi: .93 }],
  ['bruno', 'Bruno', 0, 'prepot', ['voce', 'moto'], 'I', 'L', 'calcio', 'sportivo', 'tecnico', 'a', { p: P.rosa, h: '#5a3a22', t: 'cresta', a: 'felpa', c: '#a63a32', vi: 1.12 }],
  ['carlo', 'Carlo', 0, 'copia', ['buffo', 'voce'], 'L', 'M', 'cucina', 'alberghiero', 'economico', 'p', { p: P.rosa, h: '#8a4a26', t: 'scodella', a: 'righe', c: '#e8e0cc', c2: '#3f6f9a', vi: 1.16, len: 1 }],
  ['chiara', 'Chiara', 1, 'voce', ['gentile', 'copia'], 'I', 'M', 'cinema', 'linguistico', 'umane', 'p', { p: P.rosa, h: '#a5592c', t: 'mossi', a: 'maglia', c: '#e2a13a', vi: 1, app: 1 }],
  ['dalia', 'Dalia', 1, 'timido', ['sogna', 'occhi'], 'L', 'M', 'disegno', 'artistico', 'umane', 't', { p: P.media, h: '#33231d', t: 'tenda', a: 'felpa', c: '#7a6a9c', vi: .92 }],
  ['diego', 'Diego', 0, 'moto', ['buffo', 'voce'], 'M', 'L', 'calcio', 'sportivo', 'tecnico', 'p', { p: P.media, h: '#3a2418', t: 'spettinati', a: 'tuta', c: '#2e7d4f', c2: '#f1e9d2', vi: .98 }],
  ['elena', 'Elena', 1, 'gara', ['spiega', 'ansia'], 'L', 'I', 'libri', 'classico', 'scientifico', 's', { p: P.chiara, h: '#4a2f22', t: 'caschetto', a: 'camicia', c: '#f1ede2', c2: '#8a3d4a', vi: .95, occ: '#8a3d4a' }],
  ['enea', 'Enea', 0, 'sogna', ['solo', 'occhi'], 'I', 'M', 'stelle', 'scientifico', 'tecnico', 'p', { p: P.chiara, h: '#b8864c', t: 'lunghi', a: 'maglia', c: '#33506e', vi: .94 }],
  ['fatou', 'Fatou', 1, 'gentile', ['voce', 'calmo'], 'I', 'M', 'musica', 'umane', 'alberghiero', 't', { p: P.scura, h: '#1d1414', t: 'treccine', a: 'maglia', c: '#e2703a', vi: 1 }],
  ['filippo', 'Filippo', 0, 'buffo', ['sogna', 'copia'], 'L', 'M', 'cinema', 'artistico', 'classico', 's', { p: P.rosa, h: '#d6773a', t: 'ricci', a: 'camicia', c: '#8fb7a0', c2: '#f1e9d2', vi: .97, len: 1 }],
  ['gabriele', 'Gabriele', 0, 'ansia', ['occhi', 'spiega'], 'M', 'L', 'animali', 'agrario', 'economico', 's', { p: P.chiara, h: '#2f2320', t: 'riga', a: 'maglione', c: '#6f8a4e', vi: .92 }],
  ['ginevra', 'Ginevra', 1, 'prepot', ['gara', 'voce'], 'I', 'M', 'cinema', 'linguistico', 'classico', 'a', { p: P.rosa, h: '#e9cf97', t: 'lisci', a: 'giacca', c: '#29384f', c2: '#f3f0e8', vi: .94 }],
  ['hamza', 'Hamza', 0, 'moto', ['gentile', 'copia'], 'M', 'I', 'motori', 'tecnico', 'economico', 't', { p: P.olivo, h: '#1f1715', t: 'sfumati', a: 'tuta', c: '#34383f', c2: '#e0b23c', vi: 1.02 }],
  ['irene', 'Irene', 1, 'solo', ['sogna', 'spiega'], 'L', 'M', 'libri', 'classico', 'umane', 'p', { p: P.chiara, h: '#6b3f2a', t: 'raccolti', a: 'maglione', c: '#7c2f3f', vi: .95, occ: '#3b3b3b' }],
  ['ivan', 'Ivan', 0, 'solo', ['gara', 'occhi'], 'M', 'L', 'scacchi', 'tecnico', 'scientifico', 't', { p: P.chiara, h: '#8c8374', t: 'corti', a: 'felpa', c: '#4d5a3c', vi: 1.02 }],
  ['jacopo', 'Jacopo', 0, 'voce', ['moto', 'buffo'], 'L', 'M', 'calcio', 'economico', 'classico', 'p', { p: P.rosa, h: '#3a2a22', t: 'ciuffo', a: 'polo', c: '#3d6fb0', c2: '#f4f0e4', vi: 1, app: 1 }],
  ['leo', 'Leo', 0, 'timido', ['sogna', 'spiega'], 'M', 'L', 'stelle', 'scientifico', 'tecnico', 'p', { p: P.chiara, h: '#d9b877', t: 'scodella', a: 'maglia', c: '#8a9fc4', vi: .9, occ: '#3a5a8a' }],
  ['lucia', 'Lucia', 1, 'calmo', ['gentile', 'spiega'], 'L', 'M', 'natura', 'agrario', 'umane', 'p', { p: P.media, h: '#5c3722', t: 'treccia', a: 'salopette', c: '#4f6f96', c2: '#f0e6cf', vi: 1.02 }],
  ['marco', 'Marco', 0, 'copia', ['ansia', 'moto'], 'I', 'M', 'motori', 'tecnico', 'scientifico', 's', { p: P.media, h: '#4a3222', t: 'riga', a: 'felpa', c: '#c0832e', vi: 1.04 }],
  ['marta', 'Marta', 1, 'voce', ['spiega', 'gara'], 'L', 'M', 'animali', 'scientifico', 'linguistico', 'p', { p: P.rosa, h: '#7a3b20', t: 'coda', a: 'righe', c: '#f3efe2', c2: '#c0453a', vi: 1.02, len: 1 }],
  ['mei', 'Mei', 1, 'timido', ['gara', 'spiega'], 'M', 'L', 'disegno', 'artistico', 'economico', 't', { p: P.chiara, h: '#17151a', t: 'frangia', a: 'maglione', c: '#d9c7a0', vi: .97 }],
  ['nico', 'Nico', 0, 'buffo', ['gentile', 'moto'], 'I', 'L', 'cucina', 'alberghiero', 'tecnico', 'p', { p: P.media, h: '#241a17', t: 'ricci', a: 'maglia', c: '#d2543e', vi: 1.05 }],
  ['noemi', 'Noemi', 1, 'sogna', ['gentile', 'occhi'], 'L', 'M', 'natura', 'agrario', 'classico', 'p', { p: P.chiara, h: '#b5652f', t: 'mossi', a: 'salopette', c: '#5f7f4a', c2: '#f3e3b6', vi: .95, len: 1 }],
  ['omar', 'Omar', 0, 'calmo', ['timido', 'gentile'], 'L', 'I', 'calcio', 'umane', 'tecnico', 't', { p: P.bruna, h: '#1b1312', t: 'afro', a: 'tuta', c: '#2f5e9e', c2: '#f1e9d2', vi: 1.04 }],
  ['pietro', 'Pietro', 0, 'gara', ['spiega', 'prepot'], 'M', 'I', 'scacchi', 'scientifico', 'classico', 's', { p: P.rosa, h: '#2c211d', t: 'riga', a: 'camicia', c: '#e9eef2', c2: '#2f4e6f', vi: .96 }],
  ['rosa', 'Rosa', 1, 'gentile', ['copia', 'voce'], 'L', 'M', 'cucina', 'alberghiero', 'umane', 't', { p: P.media, h: '#2f1f1a', t: 'ricci', a: 'maglione', c: '#d98a96', vi: 1.12 }],
  ['samuele', 'Samuele', 0, 'timido', ['copia', 'occhi'], 'I', 'M', 'musica', 'musicale', 'tecnico', 'a', { p: P.olivo, h: '#2a1d18', t: 'lunghi', a: 'felpa', c: '#3a3a46', vi: .96, cuf: 1 }],
  ['sofia', 'Sofia', 1, 'ansia', ['sogna', 'gentile'], 'M', 'I', 'disegno', 'artistico', 'scientifico', 's', { p: P.rosa, h: '#6a4530', t: 'raccolti', a: 'maglia', c: '#8fc0b0', vi: .94 }],
  ['teresa', 'Teresa', 1, 'moto', ['gara', 'voce'], 'M', 'L', 'calcio', 'sportivo', 'scientifico', 'p', { p: P.media, h: '#c98f45', t: 'codacorta', a: 'tuta', c: '#a8324a', c2: '#f4efe0', vi: 1.02 }],
  ['tommaso', 'Tommaso', 0, 'sogna', ['copia', 'solo'], 'L', 'M', 'animali', 'agrario', 'scientifico', 'a', { p: P.rosa, h: '#a3703f', t: 'spettinati', a: 'maglione', c: '#a86a3a', vi: 1.02, len: 1 }],
  ['ugo', 'Ugo', 0, 'gentile', ['calmo', 'spiega'], 'M', 'I', 'motori', 'tecnico', 'umane', 'p', { p: P.chiara, h: '#5b4030', t: 'corti', a: 'polo', c: '#c7b23f', c2: '#2f4a3a', vi: 1.14, occ: '#2f6a5a' }],
  ['viola', 'Viola', 1, 'solo', ['prepot', 'gara'], 'I', 'L', 'musica', 'musicale', 'linguistico', 'a', { p: P.chiara, h: '#1e1a22', t: 'rasatolato', a: 'giacca', c: '#23232b', c2: '#7d4aa0', vi: .95 }],
  ['yasmin', 'Yasmin', 1, 'spiega', ['voce', 'calmo'], 'I', 'M', 'cinema', 'linguistico', 'economico', 's', { p: P.olivo, h: '#241815', t: 'velo', a: 'camicia', c: '#e7dfcf', c2: '#2f7a72', vi: .97 }],
  ['zoe', 'Zoe', 1, 'copia', ['voce', 'moto'], 'L', 'M', 'disegno', 'artistico', 'alberghiero', 'a', { p: P.bruna, h: '#3a2018', t: 'afro', a: 'giacca', c: '#e6b93e', c2: '#d1495b', vi: .98 }],
].map(([id, n, f, tr, poi, su, giu, ama, so, ca, fam, as]) => ({ id, n, f, tr: [tr, poi], su, giu, ama, so, ca, fam, as }));
export const PER = Object.fromEntries(CAST.map(x => [x.id, x]));
// coppie improbabili che funzionano: accanto, fanno bene a tutti e due
export const SCINTILLE = 'bruno.dalia filippo.irene bianca.hamza ginevra.ugo diego.leo nico.viola pietro.zoe chiara.ivan samuele.teresa andrei.sofia jacopo.mei marta.tommaso carlo.elena gabriele.omar marco.yasmin enea.rosa'.split(' ').map(x => x.split('.'));
// materia che serve di più nelle scuole
export const SERVE = { scientifico: 'M', classico: 'L', linguistico: 'I', artistico: '', musicale: '', umane: 'L', sportivo: '', tecnico: 'M', economico: 'M', alberghiero: '', agrario: '' };
