// Specie, prede, mari, livelli e obiettivi di Pinna. Solo numeri e parole: niente disegno, niente regole.
export const TAGLIE = [0, 70, 200, 400, 700]; // crescita che serve per ogni taglia
export const SCALA = [.62, .78, .96, 1.16, 1.38];
// vel nuotata, scatto moltiplicatore, gira curva massima, presa quanto poco scivola di lato, fame, urto contro gli scafi, pelle danni presi, bocca raggio del morso
export const SPECIE = {
  grigio: { n: 'Grigio', d: 'Fa tutto bene. Con questo si impara.', vel: 255, scatto: 1.72, gira: 4.3, presa: 4.2, fame: 1, urto: 1, pelle: 1, bocca: 1, fiato: 1, c: ['#6f8796', '#4a6070', '#eef3f0'] },
  volpe: { n: 'Volpe', d: 'Coda lunghissima: una curva stretta è una frustata che stordisce il branco.', vel: 262, scatto: 1.66, gira: 4.9, presa: 3.4, fame: 1.04, urto: .7, pelle: 1.12, bocca: .86, fiato: 1.05, coda: 1, c: ['#5b6fa8', '#3b4a80', '#e6ecf6'] },
  martello: { n: 'Martello', d: 'Gira quasi sul posto e sente chi si nasconde: razze, murene, mine. Salta poco.', vel: 236, scatto: 1.58, gira: 6, presa: 6, fame: .92, urto: .95, pelle: 1, bocca: 1.35, fiato: 1, senso: 1, c: ['#8a8468', '#625d47', '#f4efdc'] },
  mako: { n: 'Saetta', d: 'Velocissimo, salta altissimo. Curve larghe e fame continua.', vel: 300, scatto: 1.84, gira: 3.8, presa: 3.6, fame: 1.06, urto: .9, pelle: 1.06, bocca: 1.05, fiato: 1.15, c: ['#2f7fb5', '#1c5486', '#f2f7f8'] },
  toro: { n: 'Toro', d: 'Pesante e duro: rovescia le barche al primo colpo. Scatta poco.', vel: 240, scatto: 1.6, gira: 3.7, presa: 4.4, fame: 1.06, urto: 1.9, pelle: .78, bocca: 1.02, fiato: .8, c: ['#8d6f5e', '#634a3e', '#f3e7da'] },
};
// come si apre ogni specie: conta = quale conto, n = quanto, t = parole
export const APRE = {
  volpe: { conta: 'pesci', n: 250, t: 'Mangia 250 pesci in tutto' },
  mako: { conta: 'uccelli', n: 12, t: 'Prendi 12 gabbiani al volo in tutto' },
  martello: { conta: 'capi', n: 2, t: 'Batti due grandi creature' },
  toro: { conta: 'barche', n: 12, t: 'Rovescia 12 barche in tutto' },
};
// tg taglia che serve per mangiarla, cibo, cresce, pt punti, v andatura, vf fuga, r raggio, m morsi
export const PREDE = {
  sardina: { n: 'Sardina', tg: 1, cibo: 3.4, cresce: 2, pt: 10, v: 70, vf: 285, r: 9, banco: 1 }, castagnola: { n: 'Castagnola', tg: 1, cibo: 4.2, cresce: 2.6, pt: 12, v: 46, vf: 225, r: 11, banco: 1 },
  aringa: { n: 'Aringa', tg: 1, cibo: 3.8, cresce: 2.3, pt: 11, v: 74, vf: 290, r: 10, banco: 1 }, lanterna: { n: 'Pesce lanterna', tg: 1, cibo: 3.9, cresce: 2.4, pt: 12, v: 58, vf: 262, r: 9, banco: 1 },
  sgombro: { n: 'Sgombro', tg: 2, cibo: 7, cresce: 5, pt: 25, v: 105, vf: 345, r: 14, banco: 1 },
  gabbiano: { n: 'Gabbiano', tg: 1, cibo: 13, cresce: 8, pt: 80, v: 95, vf: 150, r: 14 }, calamaro: { n: 'Calamaro', tg: 2, cibo: 13, cresce: 9, pt: 50, v: 60, vf: 400, r: 17 },
  razza: { n: 'Razza', tg: 2, cibo: 15, cresce: 10, pt: 60, v: 80, vf: 235, r: 24 }, tartaruga: { n: 'Tartaruga', tg: 3, cibo: 24, cresce: 18, pt: 110, v: 60, vf: 150, r: 26, m: 2 },
  tonno: { n: 'Tonno', tg: 3, cibo: 26, cresce: 20, pt: 130, v: 150, vf: 430, r: 27 }, foca: { n: 'Foca', tg: 3, cibo: 28, cresce: 20, pt: 140, v: 120, vf: 360, r: 28 },
  luna: { n: 'Pesce luna', tg: 4, cibo: 50, cresce: 30, pt: 220, v: 34, vf: 80, r: 44, m: 3 },
  barracuda: { n: 'Barracuda', tg: 4, cibo: 30, cresce: 26, pt: 200, v: 125, vf: 250, r: 32, caccia: 1, danno: 13, corsa: 560 }, vipera: { n: 'Pesce vipera', tg: 4, cibo: 30, cresce: 26, pt: 200, v: 105, vf: 230, r: 30, caccia: 1, danno: 13, corsa: 520 },
  murena: { n: 'Murena', tg: 4, cibo: 26, cresce: 18, pt: 160, v: 0, vf: 0, r: 15, danno: 15 },
  palla: { n: 'Pesce palla', male: 11, v: 34, vf: 60, r: 17 }, medusa: { n: 'Medusa', male: 9, v: 16, vf: 16, r: 20 },
};
export const BARCHE = { lancia: { n: 'Barca con la rete', lung: 116, alt: 20, m: 1, pt: 250, costo: 1.6, gente: 2, casse: 7, v: 62 }, arpione: { n: 'Barca con l’arpione', lung: 158, alt: 26, m: 2, pt: 450, costo: 2.4, gente: 2, casse: 9, v: 84 }, vedetta: { n: 'Motovedetta', lung: 200, alt: 30, m: 3, pt: 800, costo: 3.6, gente: 3, casse: 10, v: 104 } };
export const CAPI = {
  tigre: { n: 'La vecchia tigre', d: 'Schiva la carica, poi mordi la coda.', vita: 9, r: 40, lung: 260, v: 185, corsa: 640, punta: .95, rec: 2.2, danno: 22, serie: 1, pt: 3000 },
  ostinata: { n: 'Il peschereccio Ostinata', d: 'Colpisci da sotto le lamiere arancioni.', vita: 6, lung: 420, alt: 46, v: 58, pt: 3500, barca: 1 },
  orca: { n: 'L’orca del pack', d: 'Dopo la carica, mordi di fianco.', vita: 11, r: 48, lung: 300, v: 215, corsa: 690, punta: .9, rec: 2, danno: 26, serie: 1, sotto: 1, pt: 4000 },
  spada: { n: 'Il re dei pesci spada', d: 'Tre stoccate di fila, poi tocca a te.', vita: 10, r: 32, lung: 280, v: 230, corsa: 820, punta: .62, rec: 2.6, danno: 19, serie: 3, pt: 4000 },
  kraken: { n: 'Il calamaro gigante', d: 'Mordi i tentacoli tesi. Poi il corpo.', vita: 5, r: 70, lung: 300, v: 40, pt: 5000, braccia: 4, danno: 15, punta: 1.15 },
};
// prof fondale medio, onda quanto varia, banchi [specie, quanti branchi, pesci per branco], soli [specie, quanti], nemici = che cosa arriva con l'allerta
export const MARI = {
  barriera: { n: 'La barriera', d: 'Acqua chiara, coralli, tartarughe.', prof: 640, onda: 170, stelle: 0, banchi: [['castagnola', 8, 11], ['sardina', 5, 18], ['sgombro', 3, 9]], soli: [['tartaruga', 5], ['razza', 5], ['gabbiano', 8], ['palla', 7], ['medusa', 3], ['murena', 4], ['barracuda', 2]], nemici: ['lancia', 'sub', 'barracuda', 'arpione'], capo: 'tigre' },
  porto: { n: 'Il porto', d: 'Barche ovunque, mine vecchie, gabbiani.', prof: 540, onda: 70, stelle: 2, banchi: [['sardina', 9, 17], ['sgombro', 6, 9]], soli: [['gabbiano', 13], ['razza', 5], ['calamaro', 5], ['medusa', 5], ['mina', 6], ['tonno', 3], ['tartaruga', 2]], nemici: ['lancia', 'arpione', 'sub', 'lancia', 'vedetta'], capo: 'ostinata' },
  ghiaccio: { n: 'I ghiacci', d: 'Lastre da sfondare, foche che ci salgono sopra.', prof: 880, onda: 190, stelle: 4, ghiacci: 1, banchi: [['aringa', 10, 18], ['sgombro', 5, 9]], soli: [['foca', 8], ['calamaro', 6], ['medusa', 6], ['gabbiano', 5], ['razza', 4], ['luna', 1]], nemici: ['sub', 'arpione', 'barracuda', 'vedetta'], capo: 'orca' },
  largo: { n: 'Il mare aperto', d: 'Tanto spazio, tonni veloci, salti lunghi.', prof: 1350, onda: 220, stelle: 7, banchi: [['sardina', 9, 24], ['sgombro', 8, 10]], soli: [['tonno', 8], ['luna', 4], ['calamaro', 5], ['gabbiano', 10], ['medusa', 9], ['tartaruga', 4], ['barracuda', 3]], nemici: ['barracuda', 'lancia', 'arpione', 'sub', 'vedetta'], capo: 'spada' },
  fossa: { n: 'La fossa', d: 'Buio, luci vive, qualcosa di enorme sul fondo.', prof: 1300, onda: 620, stelle: 10, buio: 1, banchi: [['lanterna', 14, 15], ['sgombro', 5, 9]], soli: [['calamaro', 9], ['vipera', 4], ['medusa', 9], ['mina', 4], ['luna', 2], ['murena', 4], ['tonno', 3], ['gabbiano', 4]], nemici: ['vipera', 'sub', 'arpione', 'vipera', 'vedetta'], capo: 'kraken' },
};
// fame al secondo e quanto cresce, danni, mira degli arpioni (quanto anticipano), avviso prima del colpo, allerta di partenza e crescita al secondo
export const LIVELLI = [
  { fame: 1.95, tf: 270, danno: .7, mira: .45, avviso: 1.25, base: .6, cresce: .022, tetto: 6, vitaCapo: .8 },
  { fame: 2.25, tf: 280, danno: 1, mira: .75, avviso: 1, base: 1.2, cresce: .031, tetto: 8.5, vitaCapo: 1 },
  { fame: 2.5, tf: 270, danno: 1.3, mira: 1, avviso: .78, base: 2, cresce: .042, tetto: 11, vitaCapo: 1.25 },
];
// obiettivi brevi: conta = quale numero della partita, n = quanto
export const OBIETTIVI = {
  pesci: { t: n => `Mangia ${n} pesci`, conta: 'pesci', n: [45, 60, 70], ico: 'pesce' }, serie: { t: n => `Mangia ${n} prede di fila senza pause`, conta: 'serieMax', n: [12, 16, 20], ico: 'serie' },
  uccelli: { t: n => `Prendi ${n} gabbiani al volo`, conta: 'uccelli', n: [2, 3, 4], ico: 'gabbiano', no: ['fossa', 'ghiaccio'] }, barche: { t: n => `Rovescia ${n} barche`, conta: 'barche', n: [2, 3, 4], ico: 'barca' },
  tuffi: { t: n => `Fai ${n} tuffi puliti, di muso`, conta: 'tuffi', n: [5, 7, 9], ico: 'tuffo' }, volo: { t: n => `Resta in aria ${n.toLocaleString('it-IT')} secondi in un salto`, conta: 'aria', n: [.9, 1.1, 1.1], ico: 'salto' },
  sub: { t: n => `Fai scappare ${n} sub`, conta: 'sub', n: [2, 3, 4], ico: 'sub' }, taglia: { t: n => `Cresci fino alla taglia ${n}`, conta: 'taglia', n: [4, 4, 5], ico: 'cresce' },
  grosse: { t: n => `Mangia ${n} prede grosse`, conta: 'grosse', n: [4, 6, 8], ico: 'tartaruga' }, ghiaccio: { t: n => `Sfonda il ghiaccio ${n} volte`, conta: 'ghiaccio', n: [4, 6, 8], ico: 'ghiaccio', solo: 'ghiaccio' },
};
