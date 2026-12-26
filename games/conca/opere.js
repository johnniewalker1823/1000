// Le sei Opere dei Magistri: stanze 13×9 bordo compreso. Quelle dei rompicapi sono state cercate e provate con il risolutore (vedi logica.js).
import { STANZE } from './rompicapi.js';
const m = s => s.trim().split(/\s+/), r = k => STANZE[k];
// nem_: la grata si apre quando non resta nessuno; cont: che cosa c'è nel forziere; serr: quale chiave apre la porta
export const OPERE = {
  c: { n: 'La Cava', b: 'cava', oggetto: 'mazzuolo', stanze: {
    '1,3': { n: 'Bocca della Cava', m: m(`
######.######
#..........##
#.##.....##.#
#.#.......#.#
#............
#.#.......#.#
#.##.....##.#
#...........#
######.######`), nem: [['predone', 3, 4], ['nottola', 9, 2]], ingresso: 1 },
    '2,3': { n: 'Il carico', m: r('c23'), cont: ['chiave', 'cerchio'] },
    '1,2': { n: 'La galleria', m: m(`
######C######
#...........#
#.##..#..##.#
#.#.......#.#
k.....#......
#.#.......#.#
#.##..#..##.#
#...........#
######.######`), nem: [['predone', 3, 2], ['fromba', 9, 2]], serr: { O: 'cerchio' } },
    '0,2': { n: 'Le due staffe', m: r('c02') },
    '0,1': { n: 'La stanza del mazzuolo', m: m(`
#############
#.###.......#
#.#T#.......#
#.#G#.......#
#...........C
#...........#
#.##.....##.#
#...........#
######.######`), nem: [['creta', 4, 5], ['creta', 8, 5]], nem_: 1, cont: ['ogg', 'mazzuolo'] },
    '1,1': { n: 'I pioli', m: r('c11'), serr: { N: 'quadro' } },
    '2,1': { n: 'I macigni', m: r('c21') },
    '2,2': { n: 'Il ripostiglio', m: r('c22'), cont: ['tav', 9] },
    '3,1': { n: 'La vena alta', m: m(`
#############
#..#.....#..#
#..C..T..C..#
#..#.....#..#
...#######..#
#...........#
#.##.....##.#
#...........#
#############`), nem: [['creta', 6, 6], ['fromba', 10, 2], ['nottola', 2, 2]], cont: ['chiave', 'quadro'] },
    '1,0': { n: 'Il Cavatore', m: m(`
#############
#...........#
#...........#
#...........#
#...........#
#...........#
#...........#
#...........#
######.######`), capo: 'cavatore', posCapo: [6, 2], molle: [[2, 2], [3, 2], [2, 3], [3, 3], [9, 2], [10, 2], [9, 3], [10, 3], [5, 5], [6, 5], [7, 5], [6, 6]] },
  } },
  r: { n: 'La Corderia', b: 'corderia', oggetto: 'rampino', stanze: {
    '2,3': { n: 'L’andito', m: m(`
######.######
#....#.#....#
#.##.....##.#
#...........#
.....#.#.....
#...........#
#.##.....##.#
#...........#
######.######`), nem: [['predone', 3, 3], ['predone', 9, 5]], ingresso: 1, porte: { E: '#' } },
    '1,3': { n: 'I contrappesi', m: r('r13') },
    '0,3': { n: 'Il deposito', m: m(`
#############
#T....#.....#
#..##.#.##..#
#..#.....#..#
#..#..#......
#..#.....#..#
#..##.#.##..#
#.....#.....#
#############`), nem: [['lancia', 4, 4], ['lancia', 8, 5], ['vespa', 2, 6]], cont: ['chiave', 'cerchio'] },
    '2,2': { n: 'Il pozzo delle funi', m: m(`
######k######
#.ooo...ooo.#
#.ooo...oo.I#
#.ooo...oo..#
..oooI..ooo..
#..oo..Iooo.#
#I.oo...ooo.#
#.ooo...ooo.#
######.######`), nem: [['nottola', 6, 2]], serr: { N: 'cerchio' } },
    '2,1': { n: 'La stanza del rampino', m: m(`
#############
#.###.......#
#.#T#.......#
#.#G#.......#
............#
##.........##
#..#.....#..#
#...........#
######.######`), nem: [['lancia', 3, 5], ['lancia', 9, 5], ['predone', 6, 5]], nem_: 1, cont: ['ogg', 'rampino'] },
    '1,1': { n: 'I vuoti', m: m(`
######k######
#..oo...oo..#
#..oo...oo..#
#I.oo...oo.I#
...ooI..oo...
#..oo..Ioo..#
#..oo...oo..#
#..oo...oo..#
######.######`), nem: [['nottola', 6, 5]], serr: { N: 'quadro' } },
    '0,1': { n: 'La balza', m: r('r01'), cont: ['tav', 10] },
    '1,2': { n: 'Casse e funi', m: r('r12') },
    '3,2': { n: 'La leva lontana', m: r('r32') },
    '3,1': { n: 'La gabbia', m: r('r31'), cont: ['chiave', 'quadro'] },
    '1,0': { n: 'La Filatrice', m: m(`
#############
#...........#
#.o.......o.#
#...........#
#....ooo....#
#...........#
#.o.......o.#
#...........#
######.######`), capo: 'filatrice', posCapo: [6, 3] },
  } },
  f: { n: 'La Fornace', b: 'fornace', oggetto: 'fiamma', stanze: {
    '1,3': { n: 'La rampa', m: m(`
######.######
#...........#
#..#..#..#..#
#..#..#..#..#
#............
#..#..#..#..#
#..#.....#..#
#...........#
######.######`), nem: [['brace', 3, 3], ['brace', 9, 3]], ingresso: 1 },
    '2,3': { n: 'Oltre il canale', m: r('f23'), cont: ['chiave', 'cerchio'] },
    '1,2': { n: 'Il crocevia', m: m(`
######k######
#...........#
#.###...###.#
#.#.......#.#
R.....#.....R
#.#.......#.#
#.###...###.#
#...........#
######.######`), nem: [['predone', 3, 1], ['fromba', 9, 1], ['brace', 6, 5]], serr: { N: 'cerchio' } },
    '1,1': { n: 'La stanza della fiamma', m: m(`
######k######
#.###.......#
#.#T#.......#
#.#G#.......#
#...........#
#..#.....#..#
#...........#
#...........#
######.######`), nem: [['brace', 3, 5], ['brace', 9, 5], ['creta', 6, 5]], nem_: 1, cont: ['ogg', 'fiamma'], serr: { N: 'quadro' } },
    '0,2': { n: 'La catasta', m: r('f02') },
    '0,1': { n: 'La stoppa unta', m: r('f01'), porte: { N: 'k' }, serr: { N: 'rombo' } },
    '0,0': { n: 'Il cassero', m: m(`
#############
#.....#.....#
#..T..#.....#
#.....R.....#
#######..#..#
#...........#
#..#.....#..#
#...........#
######.######`), nem: [['predone', 3, 5], ['predone', 9, 2], ['brace', 9, 6]], cont: ['chiave', 'quadro'] },
    '2,2': { n: 'I tre bracieri', m: r('f22') },
    '2,1': { n: 'I due guadi', m: r('f21'), cont: ['chiave', 'rombo'] },
    '3,2': { n: 'La cenere', m: r('f32'), cont: ['tav', 11] },
    '1,0': { n: 'Il Fuochista', m: m(`
#############
#...........#
#.mm.....mm.#
#.mm.....mm.#
#.....#.....#
#.mm.....mm.#
#.mm.....mm.#
#...........#
######.######`), capo: 'fuochista', posCapo: [6, 2] },
  } },
  g: { n: 'La Ghiacciaia', b: 'ghiaccio', oggetto: 'sale', stanze: {
    '1,3': { n: 'La scala di brina', m: m(`
######.######
#...........#
#..=====.#..#
#..=====....#
#..==#==.....
#..=====....#
#..=====.#..#
#...........#
######.######`), nem: [['lupo', 9, 2], ['lupo', 2, 2]], ingresso: 1 },
    '2,3': { n: 'La lastra', m: r('g23'), cont: ['chiave', 'cerchio'] },
    '1,2': { n: 'La vasca grande', m: m(`
######k######
#...........#
#.wwww.wwww.#
#.wwww.wwww.#
.....w.w.....
#.wwww.wwww.#
#.wwww.wwww.#
#...........#
######.######`), nem: [['fromba', 2, 1], ['lupo', 10, 1]], serr: { N: 'cerchio' } },
    '1,1': { n: 'La stanza del sale', m: m(`
######k######
#.###.......#
#.#T#.......#
#.#G#.......#
#...........#
#.=..#.#..=.#
#.=.......=.#
#...........#
######.######`), nem: [['lupo', 3, 5], ['lupo', 9, 5], ['lancia', 6, 5]], nem_: 1, cont: ['ogg', 'sale'], serr: { N: 'quadro' } },
    '0,2': { n: 'I due guadi freddi', m: r('g02') },
    '0,1': { n: 'La leva dell’acqua', m: r('g01') },
    '2,2': { n: 'Il pontile', m: r('g22') },
    '2,1': { n: 'I cubi', m: r('g21'), cont: ['chiave', 'quadro'] },
    '3,2': { n: 'Le lastre gemelle', m: r('g32') },
    '3,1': { n: 'In fondo al freddo', m: r('g31'), cont: ['tav', 12] },
    '1,0': { n: 'Il Luccio bianco', m: m(`
#############
#...........#
#..~~~~~~~..#
#.~~~~~~~~~.#
#.~~~~~~~~~.#
#.~~~~~~~~~.#
#..~~~~~~~..#
#...........#
######.######`), capo: 'luccio', posCapo: [6, 4] },
  } },
  t: { n: 'La Torre delle Voci', b: 'torre', oggetto: 'corno', stanze: {
    '1,3': { n: 'L’atrio', m: m(`
######.######
#...........#
#.##.....##.#
#.#.......#.#
.............
#.#.......#.#
#.##.....##.#
#...........#
######.######`), nem: [['occhio', 6, 4], ['lancia', 3, 3]], ingresso: 1 },
    '0,3': { n: 'Il guado del cappio', m: r('t03'), cont: ['chiave', 'cerchio'] },
    '1,2': { n: 'Il coro', m: m(`
######k######
#....#.#....#
#.##.....##.#
#S..........#
.S...#.#...S.
#S.........S#
#.##.....##S#
#....#.#....#
######.######`), nem: [['creta', 4, 2], ['nottola', 8, 6]], porte: { O: 'k' }, serr: { N: 'cerchio', O: 'rombo' } },
    '1,1': { n: 'La stanza del corno', m: m(`
######k######
#.###.......#
#.#T#.......#
#.#G#.......#
#...........#
#.#.......#.#
#.....#.....#
#...........#
######.######`), nem: [['lancia', 3, 5], ['creta', 9, 5], ['occhio', 6, 6], ['fromba', 9, 7]], nem_: 1, cont: ['ogg', 'corno'], serr: { N: 'quadro' } },
    '0,2': { n: 'Due voci', m: r('t02') },
    '0,1': { n: 'Tre voci', m: r('t01') },
    '0,0': { n: 'La lastra dei Muti', m: r('t00'), cont: ['chiave', 'quadro'] },
    '2,2': { n: 'Voci e pioli', m: r('t22') },
    '2,1': { n: 'L’eco sull’acqua', m: r('t21'), cont: ['chiave', 'rombo'] },
    '2,3': { n: 'Il sottoscala', m: r('t23'), cont: ['tav', 13] },
    '1,0': { n: 'Il Banditore', m: m(`
#############
#...........#
#...........#
#...........#
#.S...S...S.#
#...........#
#.....S.....#
#...........#
######.######`), capo: 'banditore', posCapo: [6, 1] },
  } },
  z: { n: 'La Grande Chiusa', b: 'chiusa', oggetto: 'scudo', stanze: {
    '1,4': { n: 'La soglia', m: m(`
######.######
#...........#
#..#.....#..#
#...........#
#.#...#...#.#
#...........#
#..#.....#..#
#...........#
######.######`), nem: [['creta', 4, 3], ['lancia', 8, 3], ['occhio', 6, 2]], ingresso: 1 },
    '1,3': { n: 'La sala dei pesi', m: m(`
######k######
#...........#
#.#.#...#.#.#
#...........#
......#......
#...........#
#.#.#...#.#.#
#...........#
######.######`), nem: [['predone', 3, 3], ['fromba', 9, 1], ['lupo', 9, 5]], serr: { N: 'cerchio' } },
    '0,3': { n: 'L’argano', m: r('z03'), cont: ['chiave', 'cerchio'] },
    '2,3': { n: 'Fuoco, sale, voce', m: r('z23'), cont: ['tav', 14] },
    '1,2': { n: 'La stanza dello scudo', m: m(`
######k######
#.###.......#
#.#T#.......#
#.#G#.......#
.............
#.#.......#.#
#.....#.....#
#...........#
######.######`), nem: [['creta', 3, 5], ['lancia', 9, 5], ['occhio', 6, 6], ['brace', 5, 7]], nem_: 1, cont: ['ogg', 'scudo'], serr: { N: 'quadro' } },
    '0,2': { n: 'Il primo raggio', m: r('z02') },
    '0,1': { n: 'Specchi', m: r('z01'), cont: ['chiave', 'rombo'] },
    '2,2': { n: 'Luce e Muti', m: r('z22') },
    '2,1': { n: 'Tutto insieme', m: r('z21'), cont: ['chiave', 'quadro'] },
    '3,2': { n: 'L’archivio', m: m(`
#############
#.#.#.#.#.#.#
#...........#
#...........#
C.....T.....#
#...........#
#...........#
#.#.#.#.#.#.#
#############`), cont: ['tav', 15], nem: [] },
    '1,1': { n: 'La camera di Ansaldo', m: m(`
######k######
#...........#
#..#.....#..#
#...........#
#....n......#
#...........#
#..#.....#..#
#...........#
######.######`), gente: { '5,4': 'ansaldo' }, serr: { N: 'rombo' }, nem: [] },
    '1,0': { n: 'Il Guardiano della Chiusa', m: m(`
#############
#...........#
#...........#
#...........#
#...........#
#...........#
#...........#
#...........#
######.######`), capo: 'guardiano', posCapo: [6, 2] },
  } },
};
