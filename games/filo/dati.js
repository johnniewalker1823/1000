// Il filo della spada: numeri, nomi e stanze disegnate.
const P = Math.PI;
// i tre livelli: colpi che si reggono in una stanza, durata del respiro, quanto avvisano, quanti attaccano insieme
export const LIV = [
  { vita: 3, fiato: 3, avviso: 1.3, v: .84, insieme: 1, tiri: 1, pausa: 1.3, freccia: .9 },
  { vita: 2, fiato: 2.4, avviso: 1, v: 1, insieme: 2, tiri: 2, pausa: 1, freccia: 1 },
  { vita: 1, fiato: 1.7, avviso: .7, v: 1.2, insieme: 3, tiri: 3, pausa: .65, freccia: 1.25 },
];
// filo = lunghezza, torna = quanto ne torna al secondo, dono = quanto ne ridà ogni taglio, largo = quanto è larga la lama
export const LAME = {
  giunco: { n: 'Giunco', che: 'katana', d: 'La spada di casa. Un filo lungo che curva come vuoi.', filo: 440, torna: 105, dono: 34, largo: 7 },
  onda: { n: 'Onda', che: 'nodachi', d: 'Lama lunghissima: taglia anche chi sta un po’ di lato, ma il filo è più corto.', filo: 350, torna: 140, dono: 40, largo: 14 },
  rondini: { n: 'Rondini', che: 'due lame corte', d: 'Fili brevi, uno dietro l’altro: tornano in un attimo.', filo: 235, torna: 270, dono: 40, largo: 7 },
  fulmine: { n: 'Fulmine', che: 'spada da estrazione', d: 'Solo linee dritte. In cambio spezza gli scudi, anche di fronte.', filo: 480, torna: 150, dono: 40, largo: 9, dritta: true, spacca: true },
};
export const ORDINE = ['giunco', 'onda', 'rondini', 'fulmine'];
export const NEMICI = {
  fante: { n: 'Fante', d: 'Basta un taglio. Guarda dove alza la spada.', r: 16, v: 64, gira: 4, tiroL: 54, mezzo: .95, tc: .82, rec: .6, ri: .5, mente: 'mischia' },
  scudo: { n: 'Scudo', d: 'Davanti ferma la lama. Giragli attorno e prendilo di spalle.', r: 17, v: 48, gira: 1.9, tiroL: 52, mezzo: .85, tc: .92, rec: .65, ri: .6, mente: 'mischia', scudo: 1 },
  arciere: { n: 'Arciere', d: 'Incrocia la freccia con il filo: torna a chi l’ha tirata.', r: 16, v: 44, gira: 4, tc: 1.1, ri: .9, tiro: 1 },
  lancia: { n: 'Lancia', d: 'Mai andarle contro di punta: arriva di lato.', r: 16, v: 54, gira: 2.5, tiroL: 100, tc: .95, rec: .75, ri: .7, mente: 'mischia', lancia: 1 },
  insegna: { n: 'Insegna', d: 'Finché sta in piedi protegge chi ha attorno. Tagliala per prima.', r: 16, v: 40, gira: 4 },
  corazza: { n: 'Corazza', d: 'Il primo taglio apre i lacci, il secondo la abbatte.', r: 18, v: 42, gira: 2.6, tiroL: 66, mezzo: 1.25, tc: 1.05, rec: .8, ri: .7, mente: 'mischia', tagli: 2 },
  bomba: { n: 'Artificiere', d: 'Se cade, la sua bomba scoppia. Lontano da te, e vicino agli altri.', r: 16, v: 44, gira: 4, tc: 1, ri: 1.5, tiro: 1 },
  ombra: { n: 'Ombra', d: 'Sparisce nel fumo e ricompare vicino a te.', r: 15, v: 70, gira: 6, tiroL: 50, mezzo: .9, tc: .7, rec: .7, ri: .4 },
  gonzo: { n: 'Gonzō', di: 'il brigante', d: 'Carica a testa bassa: scansati, e colpiscilo quando sbatte. O di spalle.', r: 21, gira: 2, capo: [4, 5, 6] },
  sayo: { n: 'Sayo', di: 'l’arciera', d: 'Frecce a ventaglio, poi salta via. Le frecce tornano indietro.', r: 16, gira: 5, capo: [4, 5, 6], tiro: 1 },
  joken: { n: 'Jōken', di: 'il monaco', d: 'La lama gira attorno a lui: entra dal varco chiaro.', r: 19, gira: 3, capo: [4, 5, 6] },
  shino: { n: 'Shino', di: 'la sorella maggiore', d: 'Una para tutto mentre l’altra è scoperta. Poi si danno il cambio.', r: 16, gira: 5, capo: [2, 3, 3] },
  ren: { n: 'Ren', di: 'la sorella minore', d: 'Una para tutto mentre l’altra è scoperta. Poi si danno il cambio.', r: 16, gira: 5, capo: [2, 3, 3] },
  iwakage: { n: 'Iwakage', di: 'il signore del castello', d: 'Traccia un filo rosso, come te. Taglialo prima che parta.', r: 18, gira: 2.6, capo: [4, 6, 7] },
};
const r = (k, x, y, w, h) => ({ k, x, y, w, h }), c = (k, x, y, q) => ({ k, x, y, r: q });
const F = 'fante', S = 'scudo', A = 'arciere', L = 'lancia', I = 'insegna', C = 'corazza', B = 'bomba', O = 'ombra';
// ogni luogo: cinque stanze e un duello. o = ostacoli, q = chi c'è, r = chi arriva dopo (a ondate), nuovo = chi si incontra per la prima volta
export const LUOGHI = [
  { id: 'bambu', n: 'Il bosco di bambù', capo: 'gonzo', dice: 'Di qui non si passa. È casa mia.', cade: 'Va bene… passa pure.', stanze: [
    { n: 'Il sentiero', nuovo: F, attesa: 30, o: [], q: [[F, 170, 280], [F, 170, 170]], r: [[[F, 100, 22], [F, 240, 22]]] },
    { n: 'La curva', attesa: 30, o: [c('bambu', 170, 250, 34)], q: [[F, 90, 230], [F, 170, 130], [F, 250, 230]], r: [[[F, 24, 40], [F, 316, 40], [F, 170, 22]]] },
    { n: 'La radura', o: [c('roccia', 70, 300, 24), c('roccia', 275, 190, 26)], q: [[F, 100, 200], [F, 180, 120], [F, 230, 280]], r: [[[F, 24, 40], [F, 316, 40], [F, 22, 220]], [[F, 318, 310], [F, 170, 22], [F, 100, 22]]] },
    { n: 'Lo scudo', nuovo: S, o: [c('bambu', 60, 210, 28), c('bambu', 285, 210, 28)], q: [[S, 170, 200], [F, 80, 110], [F, 260, 110]], r: [[[S, 100, 22], [S, 240, 22]]] },
    { n: 'La frana', o: [r('tronco', 0, 236, 130, 26), r('tronco', 215, 236, 125, 26)], q: [[S, 170, 170], [F, 60, 130], [F, 280, 130]], r: [[[F, 24, 310], [F, 316, 310], [S, 170, 22]], [[S, 24, 420], [S, 316, 420]]] }] },
  { id: 'neve', n: 'Il villaggio nella neve', capo: 'sayo', dice: 'Ti vedo da tre colline. Avvicinati, se ci riesci.', cade: 'Il vento oggi era dalla tua parte.', stanze: [
    { n: 'La prima freccia', nuovo: A, o: [r('legna', 120, 200, 100, 34)], q: [[A, 170, 90], [F, 70, 230]], r: [[[A, 24, 40], [F, 316, 420], [S, 240, 22]]] },
    { n: 'La strada bianca', o: [c('pozzo', 170, 230, 30)], q: [[A, 60, 80], [A, 280, 80], [S, 170, 150]], r: [[[F, 22, 220], [F, 318, 220], [F, 170, 22]]] },
    { n: 'La lancia', nuovo: L, o: [r('carro', 40, 170, 70, 44), r('legna', 236, 290, 78, 32)], q: [[L, 180, 190], [F, 260, 110]], r: [[[L, 100, 22], [F, 318, 220]], [[L, 24, 420], [L, 316, 40]]] },
    { n: 'Il recinto', o: [r('siepe', 50, 150, 26, 130), r('siepe', 264, 150, 26, 130)], q: [[L, 170, 180], [A, 170, 60], [S, 100, 110]], r: [[[F, 24, 420], [F, 316, 420], [L, 170, 22]]] },
    { n: 'La piazza', o: [r('carro', 135, 215, 70, 44)], q: [[A, 40, 60], [A, 300, 60], [L, 90, 200], [L, 250, 200]], r: [[[S, 170, 22], [F, 22, 310], [F, 318, 310]], [[A, 100, 22], [L, 316, 420]]] }] },
  { id: 'tempio', n: 'Il tempio degli aceri', capo: 'joken', dice: 'La mia lama gira come la ruota. Trova il vuoto.', cade: 'Il vuoto… l’hai visto.', stanze: [
    { n: 'L’insegna', nuovo: I, o: [c('lanterna', 70, 250, 16), c('lanterna', 270, 250, 16)], q: [[I, 170, 110], [S, 110, 180], [F, 230, 180]], r: [[[I, 170, 22], [L, 22, 130], [F, 318, 130]]] },
    { n: 'Il giardino di sabbia', o: [c('roccia', 110, 220, 30), c('roccia', 245, 270, 22), c('roccia', 225, 130, 24)], q: [[I, 170, 180], [S, 60, 130], [F, 290, 200], [A, 170, 50]], r: [[[L, 24, 420], [L, 316, 420]]] },
    { n: 'La corazza', nuovo: C, o: [r('muretto', 0, 260, 100, 24), r('muretto', 240, 260, 100, 24)], q: [[C, 170, 190], [F, 80, 130], [S, 260, 130]], r: [[[C, 170, 22], [L, 24, 420], [F, 316, 420]]] },
    { n: 'Le due campane', o: [c('campana', 95, 235, 30), c('campana', 245, 235, 30)], q: [[C, 170, 160], [L, 60, 100], [L, 280, 100]], r: [[[A, 100, 22], [A, 240, 22], [S, 170, 448]]] },
    { n: 'La scalinata', o: [c('lanterna', 60, 330, 16), c('lanterna', 280, 330, 16), c('lanterna', 60, 180, 16), c('lanterna', 280, 180, 16)], q: [[I, 170, 80], [S, 120, 170], [S, 220, 170], [C, 170, 230]], r: [[[F, 22, 220], [L, 318, 220], [A, 170, 22]]] }] },
  { id: 'porto', n: 'Il porto delle lanterne', capo: 'shino', dice: 'Una guarda, l’altra colpisce.', cade: 'Basta così. Andiamo, sorella.', stanze: [
    { n: 'La miccia', nuovo: B, o: [c('botte', 80, 290, 22), c('botte', 262, 290, 22)], q: [[B, 170, 170], [S, 130, 140], [S, 212, 140], [F, 170, 100]], r: [[[B, 100, 22], [B, 240, 22], [L, 170, 22]]] },
    { n: 'Le casse', o: [r('cassa', 60, 200, 60, 50), r('cassa', 220, 200, 60, 50)], q: [[B, 170, 110], [S, 130, 150], [S, 210, 150], [A, 40, 60]], r: [[[F, 318, 220], [L, 22, 310], [B, 170, 22]]] },
    { n: 'L’ombra', nuovo: O, o: [c('botte', 170, 230, 24)], q: [[O, 90, 140], [L, 250, 140]], r: [[[O, 170, 22], [S, 22, 310]], [[O, 316, 40], [L, 24, 40]]] },
    { n: 'La rete', o: [r('cassa', 0, 180, 90, 40), r('cassa', 250, 280, 90, 40)], q: [[O, 170, 120], [B, 280, 110], [L, 170, 230]], r: [[[O, 24, 420], [C, 170, 22], [S, 318, 220]]] },
    { n: 'Il molo', o: [r('cassa', 130, 250, 80, 40), c('botte', 60, 160, 20), c('botte', 285, 160, 20)], q: [[I, 170, 80], [B, 100, 130], [C, 170, 190], [O, 260, 90]], r: [[[A, 24, 40], [A, 316, 40], [L, 318, 310], [S, 22, 310]]] }] },
  { id: 'castello', n: 'Il castello di Iwakage', capo: 'iwakage', dice: 'Anch’io traccio il filo. Vediamo chi lo spezza.', cade: 'Il filo… era il tuo.', stanze: [
    { n: 'Il corpo di guardia', o: [c('colonna', 90, 230, 16), c('colonna', 250, 230, 16)], q: [[L, 120, 180], [L, 220, 180], [A, 170, 60]], r: [[[C, 170, 22], [L, 22, 220], [S, 318, 220]]] },
    { n: 'La sala dei paraventi', o: [r('paravento', 50, 270, 110, 18), r('paravento', 180, 160, 110, 18)], q: [[O, 100, 90], [S, 230, 230], [S, 100, 220]], r: [[[O, 170, 22], [B, 24, 40], [L, 318, 310]]] },
    { n: 'La galleria', o: [c('colonna', 80, 320, 16), c('colonna', 260, 320, 16), c('colonna', 80, 180, 16), c('colonna', 260, 180, 16)], q: [[I, 170, 70], [C, 120, 150], [C, 220, 150], [A, 170, 120]], r: [[[L, 22, 220], [L, 318, 220], [O, 170, 22]]] },
    { n: 'L’armeria', o: [r('armadio', 0, 210, 110, 34), r('armadio', 230, 210, 110, 34)], q: [[B, 170, 150], [S, 130, 180], [S, 210, 180], [C, 170, 90]], r: [[[O, 24, 420], [A, 100, 22], [A, 240, 22]]] },
    { n: 'L’anticamera', o: [c('braciere', 170, 235, 22)], q: [[I, 170, 70], [C, 90, 170], [C, 250, 170], [L, 170, 160]], r: [[[A, 24, 40], [A, 316, 40], [O, 170, 448]], [[S, 22, 220], [S, 318, 220], [B, 170, 22]]] }] },
];
const ARENE = { gonzo: [c('roccia', 85, 170, 26), c('roccia', 262, 280, 26)], sayo: [r('legna', 70, 170, 74, 30), r('legna', 200, 285, 74, 30)], joken: [c('lanterna', 55, 235, 16), c('lanterna', 285, 235, 16)], shino: [c('botte', 170, 215, 22)], iwakage: [c('colonna', 60, 120, 16), c('colonna', 280, 120, 16), c('colonna', 60, 330, 16), c('colonna', 280, 330, 16)] };
export const duello = capo => ({ capo, attesa: 2.4, o: ARENE[capo], n: capo === 'shino' ? [['shino', 100, 130], ['ren', 240, 130]] : [[capo, 170, 130]] });
// la stanza i (0-4 disegnate, 5 duello) del luogo z
export function stanza(z, i) { const G = LUOGHI[z]; if (i === 5) return { ...duello(G.capo), titolo: G.capo === 'shino' ? 'Shino e Ren' : NEMICI[G.capo].n }; const s = G.stanze[i]; return { titolo: s.n, nuovo: s.nuovo, attesa: s.attesa ?? (s.nuovo ? 30 : 1), o: s.o, n: s.q, r: s.r }; }
// quale lama apre ogni luogo finito
export const APRE = ['onda', 'rondini', 'fulmine'];
