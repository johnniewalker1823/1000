// t terra, c cane, m minacce {k,x,y,n quante,t quando}, p pericoli fermi [x0,y0,x1,y1,'acqua'], z dove non si disegna, o oggetti, ink inchiostro, T secondi
const ape = (x, y, n = 8, t = .3, o = {}) => ({ k: 'ape', x, y, n: n + 3, t, sp: 26, ogni: .1, ...o }), sas = (x, t, o = {}) => ({ k: 'sasso', x, y: -30, t, sp: 0, ...o }), fre = (x, y, vx, t, o = {}) => ({ k: 'freccia', x, y, vx, t, lato: 1, sp: 0, ...o }), lav = (x, y, n, t = .4, o = {}) => ({ k: 'lava', x, y, n, t, sp: 24, ogni: .07, ...o });
export const LIV = [
  { nome: 'Il primo sciame', k: 'Fai una cupola che tocchi terra', t: [[[-20, 520], [410, 520]]], c: [195, 500], m: [ape(60, 160, 6)], ink: 420 },
  { nome: 'Sul gradino', k: 'Le api girano intorno', t: [[[-20, 560], [110, 560], [110, 450], [280, 450], [280, 560], [410, 560]]], c: [195, 430], m: [ape(330, 140, 8)], ink: 420 },
  { nome: 'Piove pietra', k: 'La linea pesa: appoggiala bene', t: [[[-20, 540], [410, 540]]], c: [195, 520], m: [sas(195, .6), sas(175, 1.5), sas(220, 2.4)], ink: 420, T: 5 },
  { nome: 'La buca', k: 'Un coperchio', t: [[[-20, 440], [140, 440], [140, 560], [250, 560], [250, 440], [410, 440]]], c: [195, 540], m: [ape(60, 140, 9), sas(200, 2.5)], ink: 320 },
  { nome: 'Frecce', k: 'Vengono da sinistra, e basse', t: [[[-20, 520], [410, 520]]], c: [250, 500], m: [fre(-40, 490, 460, .5), fre(-40, 480, 470, 1.1), fre(-40, 495, 480, 1.7), fre(-40, 470, 480, 2.3), fre(-40, 490, 500, 2.9)], ink: 360, T: 5 },
  { nome: 'Appeso', k: 'Se la mensola cede, cade in acqua', t: [[[-20, 400], [110, 400]], [[280, 400], [410, 400]]], c: [195, 350], p: [[-20, 570, 410, 660, 'acqua']], ink: 420, T: 4, m: [] },
  { nome: 'In salita', k: 'Tende a rotolare', t: [[[-20, 420], [130, 440], [300, 540], [410, 545]]], c: [165, 440], m: [ape(300, 120, 8)], ink: 420 },
  { nome: 'Due alveari', k: 'Da tutte e due le parti', t: [[[-20, 520], [410, 520]]], c: [195, 500], m: [ape(40, 180, 7), ape(350, 180, 7)], ink: 420 },
  { nome: 'La colata', k: 'Falla scorrere da un lato', t: [[[-20, 540], [330, 540]]], c: [195, 520], m: [lav(195, 100, 30)], ink: 440, T: 6 },
  { nome: 'La trave', k: 'È in bilico sul perno', t: [[[-20, 580], [410, 580]]], o: [[[[60, 420], [330, 420]], 0, [195, 420]]], c: [195, 396], p: [[-20, 560, 410, 580]], m: [sas(320, 1), sas(330, 2)], ink: 460, T: 4 },
  { nome: 'Il pozzo', k: 'Le api entrano dall’alto e dal buco', t: [[[60, 300], [60, 560], [330, 560], [330, 470]], [[330, 390], [330, 300]]], c: [195, 540], m: [ape(195, 100, 8), ape(380, 430, 5, .6)], ink: 460 },
  { nome: 'Masso', k: 'Uno solo, ma grande', t: [[[-20, 540], [410, 540]]], c: [195, 520], m: [sas(195, .8, { r: 38 })], ink: 440, T: 5 },
  { nome: 'La gola', k: 'Rotolano giù dalla china', t: [[[-20, 250], [150, 420], [160, 540], [410, 540]]], c: [240, 520], m: [{ k: 'sasso', x: 20, y: 200, t: .5, r: 15, sp: 0 }, { k: 'sasso', x: 20, y: 200, t: 1.4, r: 18, sp: 0 }, { k: 'sasso', x: 20, y: 200, t: 2.3, r: 15, sp: 0 }], ink: 420, T: 7 },
  { nome: 'Lo scoglio', k: 'Sciame sull’acqua: non farlo cadere', t: [[[130, 480], [260, 480], [260, 600]]], c: [195, 460], p: [[-20, 560, 130, 660, 'acqua'], [260, 560, 410, 660, 'acqua']], m: [ape(50, 120, 9), ape(340, 200, 5, 1.2)], ink: 440 },
  { nome: 'Pioggia fitta', k: 'Dura parecchio', t: [[[-20, 540], [410, 540]]], c: [195, 520], m: [...Array(9)].map((_, i) => sas(150 + (i * 53) % 95, .5 + i * .55, { r: 13 })), ink: 460, T: 7 },
  { nome: 'Tiro incrociato', k: 'Frecce da destra e da sinistra', t: [[[-20, 520], [410, 520]]], c: [195, 500], m: [fre(-40, 490, 470, .5), fre(430, 490, -470, .9), fre(-40, 475, 480, 1.4), fre(430, 480, -480, 1.8), fre(-40, 495, 500, 2.4), fre(430, 495, -500, 2.8)], ink: 420, T: 5 },
  { nome: 'La cesta', k: 'Qui sopra non puoi disegnare', t: [[[-20, 560], [410, 560]]], c: [195, 330], z: [[90, 60, 300, 310]], p: [[-20, 540, 410, 560]], ink: 520, T: 5, m: [ape(40, 480, 3, 1.5)] },
  { nome: 'Doppia colata', k: 'Un tetto non basta: scola', t: [[[60, 540], [330, 540]]], c: [195, 520], m: [lav(110, 100, 24), lav(280, 100, 24)], ink: 480, T: 6.5 },
  { nome: 'Sopra e sotto', k: 'Pietre, e poi le api', t: [[[-20, 540], [410, 540]]], c: [195, 520], m: [sas(195, .5), sas(180, 1.2), ape(60, 120, 7, 2.2)], ink: 440, T: 8 },
  { nome: 'Il ponte rotto', k: 'Reggilo, e tienilo al coperto', t: [[[-20, 420], [140, 420]], [[250, 420], [410, 420]]], c: [195, 380], p: [[-20, 590, 410, 660, 'acqua']], m: [ape(195, 90, 6, 1.4)], ink: 560, T: 7 },
  { nome: 'Frana', k: 'Tante, piccole e grandi', t: [[[-20, 300], [110, 470], [130, 550], [410, 550]]], c: [240, 530], m: [...[13, 20, 15, 24, 13].map((r, i) => ({ k: 'sasso', x: 10, y: 240, t: .4 + i * .8, r, sp: 0 })), sas(250, 3.2, { r: 18 })], ink: 460, T: 8 },
  { nome: 'Tre alveari', k: 'Una casa intera', t: [[[-20, 540], [410, 540]]], c: [195, 520], m: [ape(40, 200, 7), ape(350, 200, 7), ape(195, 60, 7, .8)], ink: 420, T: 8 },
  { nome: 'La cengia', k: 'Stretta: la linea scivola', t: [[[150, 460], [245, 460], [245, 640]]], c: [197, 440], p: [[-20, 600, 150, 660], [245, 600, 410, 660]], m: [ape(60, 100, 7), sas(230, 2.2)], ink: 460, T: 7 },
  { nome: 'Temporale', k: 'Tutto insieme', t: [[[-20, 540], [410, 540]]], c: [195, 520], m: [sas(170, .5), ape(350, 140, 6, 1), fre(-40, 508, 480, 1.8), sas(220, 2.6, { r: 20 }), fre(430, 505, -480, 3.2), lav(195, 80, 12, 4)], ink: 460, T: 8 }
];
