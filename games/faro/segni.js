// La scrittura antica: un segno per ogni lettera. Le tavolette insegnano i segni uno alla volta; le iscrizioni si leggono un po' meglio a ogni segno trovato.
// ogni segno è un disegno di 5 righe per 5
const D = {
  A: '..#...#.#.#...#.....#####', B: '#####....#.####....######', C: '#####.#....#....#...#####', D: '#...##..#.###..#.#..#...#', E: '###....#..#####..#....###', F: '#.#.##.#.####..#....#....', G: '#####....#.##.#.#....####', H: '#...##.#.#..#..#.#.#.....',
  I: '..#....#..#.#.#..#....#..', L: '#....#....##...#.#..####.', M: '#.#.##.#.######..#....#..', N: '#######.#.#.#.#.#.....#..', O: '.###.#...##.#.##...#.###.', P: '#####..#.#..###..#....#..', Q: '.###.#.#.######.#...###..', R: '#...#.#.#...#....#...###.',
  S: '...#...#...###...#...#...', T: '#.#.#.###...#....#..#####', U: '#...##...##.#.##.#.#.#.#.', V: '#...#.#.#.#.#.#.###...#..', Z: '####....#..###..#....####' };
export const SEGNI = D, NOTI = ['S', 'O', 'L', 'E'];
export const STELE = [
  { t: 'La pietra del sole', f: 'IL SOLE TORNA A CHI LO ASPETTA', dopo: 'Le prime quattro lettere, S O L E, le insegnano a tutti i bambini dell’isola.' },
  { t: 'La pietra del gigante', f: 'IL GIGANTE SALTA LE SECCHE COL PALO', dopo: 'Una secca è un punto dove il fondo è alto e l’acqua è chiara.' },
  { t: 'La pietra nascosta', f: 'IL MAGO ERA IL GUARDIANO DEL FARO', dopo: 'Qualcuno l’ha murata qui, perché non si leggesse.' },
  { t: 'La pietra del molo', f: 'SE ALZA IL RAMPONE NON TIENE IL PALO', dopo: 'I pescatori ci passano la mano prima di uscire.' },
  { t: 'La pietra delle radici', f: 'IL GUARDIANO CADE DOVE IL PAVIMENTO CANTA', dopo: 'Sotto l’iscrizione è scolpito un sole a occhi chiusi.' },
  { t: 'Senza nome', f: 'HO LASCIATO ACCESA LA LANTERNA', dopo: 'La scrittura è fresca.' },
  { t: 'La pietra delle terme', f: 'LA STREGA VERA FA OMBRA', dopo: 'Il marmo è caldo, come se qualcuno ci fosse stato seduto.' },
  { t: 'La pietra della porta', f: 'HA CHIESTO AL FUOCO DI NON FINIRE', dopo: 'Sotto, una mano più piccola ha disegnato un faro.' },
];
export const legge = (f, S) => [...f].map(c => c === ' ' ? ' ' : S.includes(c) ? c : null); // null = segno ancora sconosciuto
export const quanto = (f, S) => { const L = [...f].filter(c => c !== ' '); return L.filter(c => S.includes(c)).length / L.length; };
