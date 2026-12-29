// Ingredienti, condimenti, paesi e giurie. Sapori: dolce, salato, acido, amaro, sapido, croccante (0-5), da crudo, cotto, dorato, bruciato
export const ASSI = ['dolce', 'salato', 'acido', 'amaro', 'sapido', 'croccante'], NASSI = ['Dolce', 'Salato', 'Acido', 'Amaro', 'Sapido', 'Croccante'], CASSI = ['#e88a3a', '#6a9ac8', '#d8c020', '#5a8a4a', '#a8582e', '#c89a50'];
// n nome, p prezzo, t secondi per cuocere un lato a fuoco medio, forma, col [crudo, cotto, dorato], obb: crudo non si mangia
const I = (n, p, t, forma, col, v, o = {}) => ({ n, p, t, forma, col, v, ...o });
export const ING = {
  patate: I('Patate', 1, 7, 'cubo', ['#f0dc98', '#ecca70', '#cf8f34'], [[0, 0, 0, 1, 0, 2], [1, 0, 0, 0, 1, 0], [1, 0, 0, 0, 1.5, 4.5]], { obb: 1 }),
  cipolla: I('Cipolla', 1, 5, 'anello', ['#f4ead2', '#efd9a0', '#c98a3a'], [[1, 0, 1, 1, 0, 3], [3, 0, 0, 0, 1, 0], [4.5, 0, 0, .3, 2, 1]]),
  carota: I('Carote', 1, 6, 'fetta', ['#f08a34', '#e87a24', '#c8601a'], [[2, 0, 0, 0, 0, 3.5], [4, 0, 0, 0, 0, 1], [4.8, 0, 0, 0, .5, 1]]),
  funghi: I('Funghi', 2, 4, 'fungo', ['#e8d8c0', '#b8906a', '#8a5a34'], [[0, 0, 0, 0, 1, 1], [0, 0, 0, 0, 3.4, 0], [0, .5, 0, 0, 5, 1.4]]),
  pomodori: I('Pomodori', 1, 4, 'spicchio', ['#e23a2a', '#cc2e20', '#9e2416'], [[1.5, 0, 3, 0, 1.5, 0], [2, 0, 2.4, 0, 3, 0], [3.4, 0, 1.4, 0, 4, 0]]),
  peperoni: I('Peperoni', 2, 5, 'listello', ['#d83a24', '#c83a28', '#8f2a1c'], [[2, 0, .5, .5, 0, 3.5], [3.2, 0, 0, 0, 1, 1], [4.2, 0, 0, .8, 1.5, 0]]),
  zucchine: I('Zucchine', 1, 4, 'fetta', ['#cfe0a0', '#b8cc7a', '#a8883a'], [[1, 0, 0, .5, 0, 2.4], [1.6, 0, 0, 0, 1, 0], [1.6, 0, 0, .8, 2, 2]]),
  melanzane: I('Melanzane', 1, 6, 'fetta', ['#eee6cc', '#c8b088', '#8f6a3c'], [[0, 0, 0, 4, 0, 1], [0, 0, 0, 2, 1, 0], [1, 0, 0, 1.4, 3, 1]], { obb: 1 }),
  cicoria: I('Cicoria', 1, 3, 'foglia', ['#4f9a40', '#3f7a34', '#4a5a24'], [[0, 0, 0, 3.4, 0, 3], [0, 0, 0, 3, .8, 0], [0, 0, 0, 4, 1.4, 2]]),
  pane: I('Pane', 1, 4, 'fettina', ['#f2dfb4', '#e6c078', '#b87430'], [[1, 1, 0, 0, 0, 1], [1, 1, 0, 0, .6, 3.4], [1, 1, 0, .6, 1.4, 5]]),
  formaggio: I('Formaggio', 2, 3, 'cubo', ['#f0b84a', '#f4c860', '#cf8a30'], [[.5, 2, .5, 0, 2.4, 0], [.5, 2.2, 0, 0, 3.4, 0], [.5, 2.8, 0, .4, 4.4, 3]]),
  pecorino: I('Pecorino', 2, 3, 'cubo', ['#f6eccc', '#f4dc9c', '#d0a050'], [[0, 4.4, .4, 0, 3, 0], [0, 4.6, 0, 0, 3.6, 0], [0, 5, 0, .5, 4.6, 3]]),
  guanciale: I('Guanciale', 3, 4, 'listello', ['#e88a80', '#d07058', '#9a4a2c'], [[0, 3, 0, 0, 2, 0], [0, 3.6, 0, 0, 3.4, 1], [.4, 4.2, 0, .4, 4.6, 5]], { obb: 1 }),
  uova: I('Uova', 1, 4, 'uovo', ['#f8f0dc', '#fdfaf0', '#d8a848'], [[0, .4, 0, 0, 1, 0], [0, .5, 0, 0, 2.6, 0], [0, .6, 0, .8, 3, 2.4]], { obb: 1 }),
  pesce: I('Pesce', 3, 5, 'filetto', ['#f0c8b8', '#f6ece0', '#d8a050'], [[.5, 1, 0, 0, 1, 0], [1, 1.4, 0, 0, 3, 0], [1, 1.8, 0, .4, 4, 3.4]], { obb: 1 }),
  gamberi: I('Gamberi', 3, 3, 'gambero', ['#c8b0a8', '#f08a60', '#d8602c'], [[1, 1, 0, 0, 1, 0], [2.8, 1.6, 0, 0, 3.4, 1.4], [2.4, 1.8, 0, .8, 4, 2.4]], { obb: 1 }),
  mandorle: I('Mandorle', 2, 4, 'mandorla', ['#e0b88a', '#cf9a60', '#9a6430'], [[1.5, 0, 0, .5, 0, 4], [2, 0, 0, .5, 1, 5], [2, 0, 0, 2, 1.6, 5]]),
  trota: I('Trota di torrente', 0, 5, 'filetto', ['#f2b8a0', '#f8dcc8', '#dc9a4c'], [[.5, 1, 0, 0, 1, 0], [1.4, 1, 0, 0, 4, 0], [1.4, 1.2, 0, .2, 5, 4]], { obb: 1, raro: 1 }),
  tartufo: I('Tartufo', 0, 5, 'fetta', ['#5a4434', '#4a3628', '#3a281c'], [[0, 0, 0, .8, 5, 1], [0, 0, 0, 1.4, 4, 0], [0, 0, 0, 2.4, 3, 0]], { raro: 1 }) };
// sec: quanto sapore dà un secondo di mano, in un piatto da quattro pezzi
export const COND = { sale: { n: 'Sale', a: [0, 1.5, 0, 0, .2, 0], col: '#fff', p: 0 }, limone: { n: 'Limone', a: [0, 0, 1.5, .1, 0, 0], col: '#f4e04a', p: 3 }, miele: { n: 'Miele', a: [1.5, 0, 0, 0, 0, 0], col: '#e8a020', p: 3 }, erbe: { n: 'Erbe amare', a: [0, 0, 0, 1.5, .4, 0], col: '#4a8a3a', p: 3 }, mielebosco: { n: 'Miele di bosco', a: [1.7, 0, 0, .15, .3, 0], col: '#a85a14', p: 0, raro: 1 } };
// giurie: [chi, [asse, minimo, massimo], …]. Il massimo 9 vuol dire «più ce n’è, meglio è»
export const PAESI = {
  montelera: { n: 'Montelera', tema: ['formaggio', 'pecorino'], nt: 'il formaggio', g: [['ottavio', ['croccante', 0, 1.6], ['sapido', 2.6, 9]], ['ines', ['amaro', 0, .5], ['acido', 1, 3]], ['beppo', ['dolce', 1.8, 9], ['salato', 0, 2.2]]], v: ['patate', 'cipolla', 'carota', 'formaggio', 'pecorino', 'uova', 'funghi', 'limone'], raro: 'trota' },
  mulino: { n: 'Borgo Mulino', tema: ['pane'], nt: 'il pane', g: [['marta', ['croccante', 3.2, 9], ['amaro', 0, .6]], ['gigi', ['dolce', 2.6, 9], ['salato', 0, 1.4]], ['zoe', ['acido', 1.4, 2.8], ['sapido', 1.6, 9]]], v: ['pane', 'uova', 'mandorle', 'zucchine', 'carota', 'formaggio', 'pomodori', 'miele'], raro: 'mielebosco' },
  porto: { n: 'Porto Chiaro', tema: ['pesce', 'gamberi', 'trota'], nt: 'il pesce', g: [['nadia', ['acido', 1.8, 9], ['dolce', 0, 1.8]], ['corrado', ['salato', 2.2, 9], ['croccante', 2.2, 9]], ['lea', ['amaro', .8, 2.4], ['sapido', 2.4, 9]]], v: ['pesce', 'gamberi', 'patate', 'zucchine', 'cicoria', 'pane', 'limone'] },
  selva: { n: 'La Selva', tema: ['funghi', 'tartufo'], nt: 'i funghi', g: [['bruna', ['sapido', 3.6, 9], ['acido', 0, .3]], ['tullio', ['amaro', 2.2, 3.4], ['dolce', 0, .7]], ['fosco', ['croccante', 3, 9], ['salato', 1.4, 2.8]]], v: ['funghi', 'cicoria', 'guanciale', 'mandorle', 'uova', 'pane', 'erbe'], raro: 'tartufo' },
  valle: { n: 'Valle Rossa', tema: ['pomodori'], nt: 'il pomodoro', g: [['rocco', ['acido', 0, .8], ['dolce', 3.2, 9]], ['mina', ['salato', 1.8, 3], ['croccante', 0, .9]], ['elvio', ['sapido', 2.8, 9], ['amaro', 0, .6]]], v: ['pomodori', 'peperoni', 'melanzane', 'cipolla', 'pecorino', 'zucchine', 'miele'] },
  corte: { n: 'La Rocca', tema: [], nt: '', g: [['re', ['croccante', 3.2, 9], ['sapido', 3, 9], ['dolce', 0, .9], ['amaro', 1, 2.4]]], v: ['patate', 'formaggio', 'guanciale', 'pane', 'funghi', 'uova', 'cicoria', 'limone', 'erbe'] } };
export const STRADE = [['montelera', 'mulino', 1], ['montelera', 'selva', 1], ['mulino', 'valle', 1], ['mulino', 'corte', 1], ['selva', 'corte', 1], ['valle', 'porto', 1], ['porto', 'corte', 1]];
