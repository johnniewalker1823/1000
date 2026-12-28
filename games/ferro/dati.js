// Palle, nemici, attacchi, zone e doni. Solo numeri e parole: qui si regola il gioco.
// L lunghezza in mano, m peso, r raggio, leva quanto in fretta le braccia la fanno girare, vmax velocità massima, lancio di quanto si allunga la catena quando si alza il dito
export const PALLE = {
  ferro: { n: 'Palla della prigione', d: 'La tua condanna. Equilibrata: gira presto e colpisce sodo.', L: 92, m: 1, r: 11, leva: 560, vmax: 940, lancio: 1.75 },
  maglio: { n: 'Maglio corto', d: 'Catena corta, ferro pesante. Sfonda gli scudi, ma se parte ti porta via.', L: 64, m: 2.3, r: 16, leva: 430, vmax: 700, lancio: 1.8 },
  sferza: { n: 'Sferza lunga', d: 'Palla piccola in fondo a una catena lunga. Arriva lontano, ma vuole spazio.', L: 134, m: .58, r: 8, leva: 700, vmax: 1080, lancio: 1.6 },
  chiodata: { n: 'Palla chiodata', d: 'Lanciata, si pianta dove arriva e la catena tesa fa inciampare. Tira per strapparla via.', L: 96, m: 1.05, r: 11, leva: 560, vmax: 930, lancio: 1.8, chiodi: 1 },
  gemelle: { n: 'Palle gemelle', d: 'Due catene insieme. Ti coprono dai due lati, ma ogni colpo è più debole.', L: 80, m: .66, r: 9, leva: 620, vmax: 900, lancio: 1.7, due: 1 },
  uncino: { n: 'Uncino', d: 'Aggancia chi colpisce: fallo girare e alza il dito per lanciarlo sugli altri.', L: 98, m: .9, r: 9, leva: 580, vmax: 900, lancio: 1.75, gancio: 1 },
};
export const ORDINE = ['ferro', 'maglio', 'sferza', 'chiodata', 'gemelle', 'uncino'];

// forma: cono, linea, cerchio (davanti), giro (tutto attorno). su = quanto si vede arrivare, giu = quanto resta scoperto dopo
export const ATT = {
  botta: { forma: 'cono', r: 44, ap: .95, su: .6, giu: .7, danno: 1 },
  spada: { forma: 'cono', r: 46, ap: 1.05, su: .65, giu: .7, danno: 1 },
  lancia: { forma: 'linea', r: 86, w: 11, su: .5, giu: .75, danno: 1 },
  freccia: { forma: 'mira', su: .95, giu: .5, danno: 1 },
  sasso: { forma: 'mira', su: .6, giu: .6, danno: 1, sasso: 1 },
  mazza: { forma: 'cerchio', r: 40, avanti: 40, su: .95, giu: 1.5, danno: 2, ferma: .45 },
  carica: { forma: 'corsa', w: 20, su: .85, giu: .7, danno: 1, v: 410 },
  // comandanti
  schianto: { forma: 'cerchio', r: 62, avanti: 56, su: .85, giu: 1.35, danno: 2, pianta: 1 },
  spazza: { forma: 'cono', r: 96, ap: 1.45, su: .7, giu: .8, danno: 1 },
  asce: { forma: 'lancio', n: 3, su: .6, giu: .7, danno: 1 },
  salto: { forma: 'balzo', r: 54, su: .75, giu: 1.1, danno: 2 },
  giro: { forma: 'giro', r: 100, su: .95, giu: 1.25, danno: 2 },
  affondo: { forma: 'corsa', w: 16, su: .6, giu: .95, danno: 1, v: 430, lung: 210 },
  palla: { forma: 'palla', su: 2.1, giu: 2.1, danno: 1 },
};
export const NEMICI = {
  palo: { n: 'Palo', vita: .3, v: 0, r: 11, M: 3, punti: 10, fisso: 1 },
  sgherro: { n: 'Sgherro', vita: .5, v: 98, r: 11, M: 1.1, punti: 50, att: 'botta', gitt: 38 },
  scudo: { n: 'Fante con scudo', vita: .5, v: 74, r: 12, M: 1.5, punti: 90, att: 'spada', gitt: 40, scudo: 1, volta: 2.6 },
  lancia: { n: 'Lanciere', vita: .45, v: 96, r: 11, M: 1.1, punti: 80, att: 'lancia', gitt: 74, sta: 172 },
  arciere: { n: 'Arciere', vita: .35, v: 74, r: 10, M: 1, punti: 80, att: 'freccia', gitt: 330, sta: 235 },
  cavallo: { n: 'Cavaliere', vita: .6, v: 165, r: 17, M: 2.6, punti: 130, att: 'carica', gitt: 340, sta: 240 },
  corazza: { n: 'Uomo d’arme', vita: 1.45, v: 60, r: 14, M: 2.6, punti: 170, att: 'mazza', gitt: 58, duro: .7 },
  // comandanti: duro = quanto passa un colpo quando sono in guardia
  carceriere: { n: 'Morgante, il carceriere', capo: 1, vita: 3.6, v: 72, r: 18, M: 5, punti: 800, duro: .4, att: ['schianto', 'spazza'], gitt: 84 },
  brigante: { n: 'Rocco Spaccalegna', capo: 1, vita: 4.4, v: 108, r: 15, M: 3.4, punti: 900, duro: .45, att: ['asce', 'salto', 'spazza'], gitt: 190, chiama: ['sgherro', 'arciere'] },
  capitano: { n: 'Capitano Ugolino', capo: 1, vita: 4.8, v: 96, r: 15, M: 3.4, punti: 1000, duro: .4, att: ['affondo', 'giro', 'spazza'], gitt: 150, chiama: ['lancia', 'scudo'] },
  siniscalco: { n: 'Il siniscalco Manfredo', capo: 1, vita: 5, v: 190, r: 19, M: 5, punti: 1100, duro: .55, att: ['carica'], gitt: 400, sta: 230, monta: 1, chiama: ['lancia', 'arciere'] },
  fabbro: { n: 'Mastro Brando', capo: 1, vita: 4.6, v: 78, r: 17, M: 6, punti: 1200, duro: .4, att: ['palla', 'spazza'], gitt: 170, chiama: ['corazza'] },
  barone: { n: 'Il barone Guelfo', capo: 1, vita: 6.4, v: 104, r: 16, M: 4, punti: 1500, duro: .35, att: ['affondo', 'schianto', 'giro'], gitt: 130, scudo: 1, volta: 4, chiama: ['scudo', 'lancia', 'arciere'] },
};
const rett = (x, y, w, h, o = {}) => ({ x, y, w, h, ...o }), M = { alto: 1 }, F = { basso: 1, vita: 1, k: 'palizzata' };
const col = (x, y, r = 17, vita = 3) => ({ x, y, r, alto: 1, k: 'colonna', vita }), botte = (x, y) => ({ x, y, r: 13, basso: 1, k: 'botte', vita: 1 }), cassa = (x, y) => rett(x - 14, y - 14, 28, 28, { basso: 1, k: 'cassa', vita: 1 });
// La strada verso il castello. ondate: chi arriva, in ordine
export const ZONE = [
  { id: 'cortile', n: 'Il cortile della prigione', t: 'Il barone Guelfo ha rubato il trono e ti ha messo in catene. Stanotte la catena si è staccata dal muro.', W: 620, H: 760, luce: 'notte', suolo: 'pietra', capo: 'carceriere',
    cose: [col(180, 230), col(440, 230), col(180, 530), col(440, 530), botte(70, 90), botte(98, 72), botte(550, 690), cassa(552, 86), cassa(70, 680), botte(310, 96)], fosse: [], fuochi: [{ x: 60, y: 380, r: 17 }, { x: 560, y: 380, r: 17 }], ghiaccio: [],
    ondate: [['sgherro', 'sgherro', 'sgherro'], ['sgherro', 'sgherro', 'sgherro', 'sgherro', 'sgherro'], ['scudo', 'sgherro', 'sgherro', 'sgherro'], ['scudo', 'scudo', 'arciere', 'sgherro', 'sgherro']] },
  { id: 'bosco', n: 'Il campo dei briganti', t: 'La strada passa nel bosco. I briganti di Rocco la tengono per conto del barone.', W: 700, H: 760, luce: 'tramonto', suolo: 'bosco', capo: 'brigante',
    cose: [{ ...col(150, 200, 20, 5), k: 'albero' }, { ...col(560, 170, 20, 5), k: 'albero' }, { ...col(120, 560, 20, 5), k: 'albero' }, { ...col(590, 590, 20, 5), k: 'albero' }, rett(230, 300, 90, 12, F), rett(400, 300, 90, 12, F), rett(230, 470, 90, 12, F), rett(400, 470, 90, 12, F), botte(350, 120), botte(376, 136), cassa(330, 660), botte(640, 400)], fosse: [], fuochi: [{ x: 360, y: 388, r: 24 }], ghiaccio: [],
    ondate: [['sgherro', 'sgherro', 'sgherro', 'arciere'], ['arciere', 'arciere', 'sgherro', 'sgherro', 'sgherro'], ['sgherro', 'sgherro', 'sgherro', 'sgherro', 'scudo', 'scudo'], ['arciere', 'arciere', 'scudo', 'scudo', 'sgherro', 'sgherro']] },
  { id: 'pozzi', n: 'Il villaggio dei pozzi', t: 'I lancieri del capitano Ugolino hanno svuotato il villaggio. I pozzi sono aperti: attenzione a dove metti i piedi.', W: 720, H: 760, luce: 'giorno', suolo: 'terra', capo: 'capitano',
    cose: [rett(4, 4, 186, 146, { ...M, k: 'casa' }), rett(530, 4, 186, 146, { ...M, k: 'casa' }), rett(4, 610, 186, 146, { ...M, k: 'casa' }), rett(530, 610, 186, 146, { ...M, k: 'casa' }), botte(210, 130), cassa(516, 640), botte(360, 380), rett(300, 90, 120, 12, F), rett(300, 660, 120, 12, F)], fosse: [{ x: 220, y: 290, r: 32 }, { x: 500, y: 290, r: 32 }, { x: 220, y: 480, r: 32 }, { x: 500, y: 480, r: 32 }], fuochi: [], ghiaccio: [],
    ondate: [['lancia', 'lancia', 'sgherro', 'sgherro'], ['lancia', 'lancia', 'scudo', 'sgherro', 'sgherro'], ['arciere', 'lancia', 'lancia', 'scudo', 'sgherro'], ['corazza', 'lancia', 'lancia', 'sgherro', 'sgherro']] },
  { id: 'lago', n: 'Il lago gelato', t: 'Il ponte è caduto. Resta il ghiaccio, e la cavalleria del siniscalco lo conosce bene.', W: 800, H: 760, luce: 'neve', suolo: 'neve', capo: 'siniscalco',
    cose: [col(260, 250, 22, 6), col(540, 250, 22, 6), col(260, 510, 22, 6), col(540, 510, 22, 6), cassa(90, 90), botte(710, 660), botte(690, 690)].map(o => o.k === 'colonna' ? { ...o, k: 'roccia' } : o), fosse: [{ x: 400, y: 380, r: 30 }], fuochi: [], ghiaccio: [{ x: 400, y: 380, rx: 300, ry: 270 }],
    ondate: [['cavallo', 'sgherro', 'sgherro', 'sgherro'], ['cavallo', 'cavallo', 'lancia', 'sgherro'], ['cavallo', 'arciere', 'scudo', 'sgherro', 'sgherro'], ['cavallo', 'cavallo', 'lancia', 'arciere', 'sgherro', 'sgherro']] },
  { id: 'fucina', n: 'La fucina', t: 'Qui si forgiano le catene del regno. Le ha fatte tutte mastro Brando, anche la tua.', W: 680, H: 780, luce: 'fucina', suolo: 'ferro', capo: 'fabbro',
    cose: [col(200, 260), col(480, 260), col(200, 540), col(480, 540), cassa(66, 70), cassa(66, 100), botte(620, 80), botte(610, 710), rett(290, 170, 100, 26, { ...M, k: 'incudine' }), rett(290, 590, 100, 26, { ...M, k: 'incudine' })], fosse: [{ x: 84, y: 250, r: 32, lava: 1 }, { x: 596, y: 540, r: 32, lava: 1 }], fuochi: [{ x: 340, y: 90, r: 22 }, { x: 340, y: 700, r: 22 }], ghiaccio: [],
    ondate: [['corazza', 'sgherro', 'sgherro'], ['corazza', 'scudo', 'sgherro', 'sgherro'], ['corazza', 'lancia', 'sgherro', 'corazza'], ['corazza', 'sgherro', 'sgherro', 'arciere', 'corazza']] },
  { id: 'castello', n: 'La sala del trono', t: 'La principessa Isotta è prigioniera nella torre. Fra te e la chiave c’è soltanto il barone.', W: 680, H: 820, luce: 'sala', suolo: 'marmo', capo: 'barone',
    cose: [col(150, 200, 18, 4), col(530, 200, 18, 4), col(150, 400, 18, 4), col(530, 400, 18, 4), col(150, 600, 18, 4), col(530, 600, 18, 4), rett(280, 104, 120, 34, { ...M, k: 'trono' }), cassa(60, 760), botte(620, 762)], fosse: [], fuochi: [{ x: 180, y: 90, r: 17 }, { x: 500, y: 90, r: 17 }, { x: 340, y: 330, r: 20 }], ghiaccio: [],
    ondate: [['scudo', 'scudo', 'lancia', 'arciere'], ['corazza', 'lancia', 'arciere', 'sgherro', 'sgherro'], ['cavallo', 'cavallo', 'scudo', 'arciere', 'sgherro'], ['corazza', 'corazza', 'cavallo', 'lancia', 'arciere', 'sgherro']] },
];
// Quello che si sceglie fra un'ondata e l'altra: ogni cosa dà e toglie
export const DONI = {
  pane: { n: 'Pane e vino', d: 'Riprendi due punti di vita.', usa: 1 },
  lunga: { n: 'Anelli in più', d: 'La palla arriva più lontano, ma ci mette di più a girare.' },
  corta: { n: 'Anelli in meno', d: 'La palla gira subito, ma arriva meno lontano.' },
  chiodi: { n: 'Stivali chiodati', d: 'La palla ti trascina meno e il ghiaccio tiene. Cammini più piano.' },
  leggeri: { n: 'Calzari leggeri', d: 'Cammini più in fretta. La palla ti trascina di più.' },
  maglia: { n: 'Cotta di maglia', d: 'Ferma il primo colpo di ogni ondata. Pesa: cammini più piano.' },
  pece: { n: 'Pece e torce', d: 'Si accendono altri fuochi. La palla che li attraversa si arroventa.', usa: 1 },
  sfida: { n: 'Suona il corno', d: 'Alla prossima ondata arriva più gente, e i punti valgono doppio.', usa: 1 },
};
