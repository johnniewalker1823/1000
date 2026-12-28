// Affari e dispetti: le tre città. Il disegno di lettere è la pianta: ogni lettera è una casella della strada, due lettere vicine sono collegate.
// 1-8 lotti di una via · G piazzale · a-d aziende · B banca · E emporio · P punti · L luna park · N edicola · H ospedale · o incrocio · . terreno · ~ acqua · ^ monti · * alberi
const V = (n, col, p) => ({ n, col, p });
export const CITTA = [
  { id: 'porto', n: 'Portosale', d: 'Città di mare: due anelli e un viale in mezzo.', suolo: 'mare',
    pianta: ['..*.....~~', '.111P222.~', '.B..3..a.~', '.8..3..G.~', '.8PN3LE4.~', '.8..*..4.~', '.G..*..4.~', '.bL555HE.~', '.7..d..B.~', '.77Gc666.~', '..*....*~~'],
    vie: [V('Vicolo Reti', '#c98a4b', 160), V('Via dei Gelsi', '#5aa9d6', 200), V('Viale Centrale', '#8d6fd1', 400), V('Lungomare', '#2fa79b', 360), V('Corso Arena', '#e0689c', 300), V('Via Lanterna', '#e08a35', 240), V('Borgo Alto', '#6fae4e', 180), V('Salita Fornaci', '#d4574a', 260)],
    az: [
      { n: 'Traghetti Levante', c: '#3f86c9', f: 'nave', su: ['Apre la nuova linea per le isole', 'Le crociere fanno scalo in città'], giu: ['Mare grosso, corse annullate', 'Un traghetto resta fermo in cantiere'] },
      { n: 'Conserve Marelli', c: '#d8503c', f: 'barattolo', su: ['Pesca abbondante, si lavora di notte', 'Grande ordine dall’estero'], giu: ['Il prezzo della latta raddoppia', 'Un lotto di tonno ritirato dai negozi'] },
      { n: 'Cantieri Boa', c: '#8a6b4a', f: 'gru', su: ['Commessa per sei pescherecci', 'Il Comune rifà tutte le banchine'], giu: ['Sciopero ai cantieri', 'Una gru si guasta, lavori fermi'] },
      { n: 'Radio Faro', c: '#8b62b8', f: 'antenna', su: ['Il programma del mattino batte tutti', 'Arrivano nuovi inserzionisti'], giu: ['L’antenna cade per il vento', 'La voce più amata cambia radio'] }] },
  { id: 'valle', n: 'Valcervina', d: 'Città di montagna: la strada alta, la strada bassa e un passo che taglia.', suolo: 'monte',
    pianta: ['^^.....^^', '..111a22.', '*.G....2.', '.3B..LPE.', '.3...4..^', '.3N5544..', '.H.5..b..', '.6.B..GL.', '.6.c...7.', '.6E88d77.', '..*...*..'],
    vie: [V('Via del Ghiaccio', '#5aa9d6', 180), V('Contrada Nord', '#6fae4e', 220), V('Via dei Mulini', '#c98a4b', 260), V('Corso del Passo', '#8d6fd1', 380), V('Piazza Orologio', '#e0689c', 360), V('Via Segheria', '#e08a35', 200), V('Sponda del Lago', '#2fa79b', 320), V('Via Stazione', '#d4574a', 280)],
    az: [
      { n: 'Funivie Alte', c: '#3f86c9', f: 'funivia', su: ['Neve fino a valle, piste piene', 'Nuova cabina panoramica'], giu: ['Vento forte, impianti chiusi', 'Inverno senza neve'] },
      { n: 'Latteria Stella', c: '#d9a441', f: 'latte', su: ['Il formaggio vince un premio', 'I rifugi ordinano il doppio'], giu: ['Il latte rincara', 'Una cella frigorifera si rompe'] },
      { n: 'Miniera Pizzo Nero', c: '#6b6f7a', f: 'miniera', su: ['Trovata una vena ricca', 'Sale il prezzo dell’argento'], giu: ['Una galleria allagata', 'L’argento costa sempre meno'] },
      { n: 'Centrale del Lago', c: '#3fa56b', f: 'fulmine', su: ['Bacino pieno, turbine al massimo', 'Una città vicina compra energia'], giu: ['Siccità, il lago si abbassa', 'Una turbina in riparazione'] }] },
  { id: 'fiume', n: 'Rivalta', d: 'Città sul fiume: due rive e tre ponti.', suolo: 'fiume',
    pianta: ['.*..~..*.', '.111o222.', '.B.3~4.E.', '.8.3~4.G.', '.8.3~4.a.', '.8PNoLP5.', '.G.b~7.5.', '.H.6~7.5.', '.E.6~7.B.', '.dL6ocPG.', '..*.~.*..'],
    vie: [V('Via dei Tigli', '#6fae4e', 180), V('Riva Destra', '#5aa9d6', 220), V('Via Antica', '#d4574a', 380), V('Via dei Teatri', '#8d6fd1', 360), V('Viale Stadio', '#e08a35', 260), V('Le Concerie', '#c98a4b', 200), V('Lungofiume', '#2fa79b', 320), V('Colle San Vito', '#e0689c', 280)],
    az: [
      { n: 'Battelli Rivalta', c: '#3f86c9', f: 'nave', su: ['Le gite sul fiume sono esaurite', 'Due battelli nuovi in servizio'], giu: ['Il fiume è in secca', 'Un battello tocca il fondo'] },
      { n: 'Cartiera Lunga', c: '#d9a441', f: 'carta', su: ['Gli editori ordinano tonnellate di carta', 'Riapre il secondo impianto'], giu: ['La cellulosa rincara', 'Un macchinario bloccato'] },
      { n: 'Birrificio Chiusa', c: '#d8503c', f: 'boccale', su: ['La festa di primavera svuota le cantine', 'La birra scura vince un premio'], giu: ['Raccolto d’orzo scarso', 'Tappi difettosi, bottiglie ritirate'] },
      { n: 'Telefoni Ponte', c: '#8b62b8', f: 'antenna', su: ['Mille clienti nuovi in un mese', 'La linea arriva in tutte le valli'], giu: ['Guasto generale, linee mute', 'Un concorrente abbassa le tariffe'] }] },
];
const TIPO = { G: 'grande', B: 'banca', E: 'emporio', P: 'punti', L: 'luna', N: 'edicola', H: 'ospedale', o: 'incrocio' }, DIR = [[0, -1], [1, 0], [0, 1], [-1, 0]];
// dalla pianta alle caselle: { i, x, y, k tipo, v via, a azienda, p prezzo, vic vicine, lx ly il terreno accanto dove si costruisce }
export const MAPPE = CITTA.map(C => {
  const Q = C.pianta.map(r => [...r]), W = Math.max(...Q.map(r => r.length)), H = Q.length, N = [], id = {};
  Q.forEach((r, y) => r.forEach((c, x) => { if (/[1-8a-dGBEPLNHo]/.test(c)) { id[x + ',' + y] = N.length; N.push({ i: N.length, x, y, k: /\d/.test(c) ? 'lotto' : /[a-d]/.test(c) ? 'azienda' : TIPO[c], v: /\d/.test(c) ? +c - 1 : -1, a: /[a-d]/.test(c) ? c.charCodeAt() - 97 : -1 }); } }));
  for (const n of N) n.vic = DIR.map(([a, b]) => id[`${n.x + a},${n.y + b}`]).filter(j => j !== undefined);
  // ogni casella ha il suo terreno: prima i lotti e i piazzali, poi il resto, con scambi quando il posto è conteso
  const libero = (x, y) => Q[y]?.[x] !== undefined && /[.*]/.test(Q[y][x]), preso = {}, prova = (n, visti) => { for (const [a, b] of [[0, -1], [1, 0], [-1, 0], [0, 1]]) { const k = `${n.x + a},${n.y + b}`; if (!libero(n.x + a, n.y + b) || visti.has(k)) continue; visti.add(k); if (preso[k] === undefined || prova(N[preso[k]], visti)) { preso[k] = n.i; return true; } } return false; };
  for (const n of [...N].sort((a, b) => peso(b) - peso(a))) if (n.k !== 'incrocio') prova(n, new Set());
  for (const k in preso) { const [x, y] = k.split(',').map(Number); Object.assign(N[preso[k]], { lx: x, ly: y }); }
  const vie = C.vie.map((v, j) => ({ ...v, L: N.filter(n => n.v === j).map(n => n.i) })); for (const n of N) if (n.k === 'lotto') n.p = vie[n.v].p; else if (n.k === 'grande') n.p = 500;
  return { ...C, W, H, N, vie, osp: N.find(n => n.k === 'ospedale').i, terre: N.filter(n => n.p).map(n => n.i), decori: Q.flatMap((r, y) => r.map((c, x) => [x, y, c])).filter(([x, y, c]) => !/[1-8a-zA-Z]/.test(c) && preso[`${x},${y}`] === undefined) };
});
function peso(n) { return { lotto: 5, grande: 6, azienda: 4, ospedale: 3, banca: 3, emporio: 3, luna: 2, edicola: 1, punti: 0 }[n.k] ?? 0; }
