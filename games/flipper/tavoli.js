// I quattro tavoli: geometria (sponde, funghetti, bersagli, rampe, corsie, luci). Le missioni stanno in regole.js, il disegno in disegno.js.
import { Banco } from './fisica.js';
const { PI } = Math, SU = -PI / 2;

// 1 · FRONTIERA: legno, pochi salti, tanti bersagli da abbattere, una ferrovia di filo.
function frontiera(o) {
  const b = new Banco().fondo(o);
  // corsia di sinistra che sale e scarica nelle tre corsie alte
  b.seg(48, 318, 48, 200); b.arco(200, 200, 152, PI, PI * 1.235); b.porta(69, 69, 93, 93, .7, -.7);
  b.gira(14, 285, 44, 285, 'mulino'); b.sensore(14, 240, 44, 240, 'salita'); b.sensore(88, 92, 66, 70, 'cima'); b.sequenza('orbita', 'salita', 'cima');
  for (const x of [139, 173, 207]) b.seg(x, 82, x, 108, { k: 'guida', sp: 3.5, m: 'gomma' });
  ['alta1', 'alta2', 'alta3'].forEach((t, i) => b.sensore((i ? 110 : 102) + i * 34, 97, 134 + i * 34, 97, t));
  b.fungo(118, 168, 'botte'); b.fungo(196, 158, 'botte'); b.fungo(154, 222, 'botte');
  // quattro taglie sulla sinistra, tre carri a destra
  b.cadono(70, 346, 123, 307, 4, 'taglia'); b.seg(63, 339, 117, 300, { k: 'guida' }); b.palo(66, 346, 4); b.palo(125, 304, 4); b.linea([[48, 318], [63, 339]]); b.seg(48, 258, 118, 299, { k: 'guida' });
  b.cadono(349, 416, 349, 350, 3, 'carro'); b.palo(352, 345, 5); b.palo(352, 421, 5); b.linea([[355, 424], [335, 470], [355, 482]], { k: 'guida' }); b.linea([[13, 412], [33, 470], [13, 482]], { k: 'guida' });
  // ferrovia: sale a destra, attraversa, scende nella corsia di rientro a sinistra
  b.rampa([[258, 322, 0], [266, 262, 16], [272, 190, 34], [250, 128, 44], [190, 116, 44], [110, 126, 42], [62, 180, 40], [54, 270, 34], [56, 380, 24], [52, 500, 8]], 'ferrovia');
  // ufficio dello sceriffo: buca in alto a destra, sotto una tettoia
  b.seg(318, 284, 318, 214); b.linea([[318, 214], [336, 190], [358, 178]]); b.buca(337, 222, 'sceriffo', -60, 230, { vmax: 1400 });
  b.fisso(154, 292, 178, 286, 'stella1'); b.fisso(184, 286, 208, 292, 'stella2'); b.linea([[152, 289], [181, 272], [210, 289]], { k: 'guida', m: 'gomma' });
  b.luce('orbita', 30, 372, SU); b.luce('taglia', 116, 348, -2.2); b.luce('ferrovia', 252, 366, -1.45); b.luce('carro', 318, 392, 0); b.luce('sceriffo', 334, 326, SU); b.luce('stella', 179, 322, SU); b.luce('botte', 156, 262, SU); b.luce('alta', 156, 128, SU);
  return b.fatto();
}
// 2 · GRAN PREMIO: anello esterno completo e due sopraelevate che si incrociano; si gioca di corsa.
function granpremio(o) {
  const b = new Banco().fondo({ alta: 492, ...o });
  b.seg(48, 318, 48, 200); b.arco(184, 200, 136, PI, 2 * PI); b.seg(320, 200, 320, 318);
  b.gira(324, 285, 354, 285, 'contagiri'); b.sensore(14, 262, 44, 262, 'curvaS'); b.sensore(324, 240, 354, 240, 'curvaD'); b.sensore(184, 14, 184, 60, 'rettilineo'); b.sequenza('anelloS', 'curvaS', 'rettilineo'); b.sequenza('anelloD', 'curvaD', 'rettilineo');
  // l'uscita di ogni sopraelevata porta alla paletta opposta
  b.rampa([[104, 304, 0], [98, 240, 18], [108, 168, 38], [150, 112, 46], [220, 98, 46], [284, 130, 44], [308, 210, 40], [314, 320, 30], [320, 420, 20], [316, 512, 8]], 'rampaS');
  b.rampa([[264, 304, 0], [270, 240, 18], [260, 168, 38], [218, 112, 46], [148, 98, 46], [84, 130, 44], [60, 210, 40], [54, 320, 30], [48, 420, 20], [52, 512, 8]], 'rampaD');
  for (const s of [1, -1]) b.linea([[184 - s * 171, 402], [184 - s * 151, 468], [184 - s * 171, 480]], { k: 'guida' });
  // bersagli dei meccanici fra le corsie e le rampe
  b.seg(48, 318, 52, 342); b.fisso(54, 344, 80, 326, 'mecc1'); b.seg(82, 324, 85, 314); b.seg(320, 318, 316, 342); b.fisso(314, 344, 288, 326, 'mecc2'); b.seg(286, 324, 283, 314);
  // al centro la buca dei box, tre gomme sopra
  b.fungo(140, 196, 'gomma', 17); b.fungo(228, 196, 'gomma', 17); b.fungo(184, 150, 'gomma', 17); b.buca(184, 262, 'box', 80, 280, { vmax: 1100 });
  b.linea([[164, 250], [166, 234], [184, 224], [202, 234], [204, 250]], { m: 'gomma', k: 'gomma' });
  b.fisso(130, 300, 150, 292, 'segn1'); b.fisso(238, 300, 218, 292, 'segn2'); for (const s of [1, -1]) b.linea([48, 128, 152].map((x, i) => [184 - s * (184 - x), [212, 268, 290][i]]), { k: 'guida' });
  b.luce('anelloS', 30, 366, SU); b.luce('anelloD', 338, 366, SU); b.luce('rampaS', 107, 348, SU); b.luce('rampaD', 261, 348, SU); b.luce('box', 184, 306, SU); b.luce('mecc', 72, 362, SU); b.luce('mecc2', 296, 362, SU); b.luce('segn1', 146, 318, SU); b.luce('segn2', 222, 318, SU); b.luce('gomma', 184, 196, SU);
  return b.fatto();
}
// 3 · ABISSI: tutto storto, una terza paletta in alto a destra che tira di traverso verso il relitto.
function abissi(o) {
  const b = new Banco().fondo(o);
  // grotta delle meduse in alto a sinistra, corrente che gira a destra e scende sulla terza paletta
  b.linea([[46, 300], [46, 200]]); b.arco(200, 200, 154, PI, PI * 1.62);
  b.sensore(14, 262, 42, 262, 'correnteA'); b.sensore(180, 14, 180, 44, 'correnteB'); b.sequenza('corrente', 'correnteA', 'correnteB'); b.gira(14, 300, 42, 300, 'elica');
  b.paletta(344, 318, -1, 48, { giu: .62, su: -.35 }); b.linea([[358, 240], [350, 306]], { k: 'guida' });
  b.fungo(300, 150, 'medusa', 17); b.fungo(250, 118, 'medusa', 17); b.fungo(246, 178, 'medusa', 17); b.fungo(300, 218, 'medusa', 15);
  b.linea([[13, 402], [33, 468], [13, 480]], { k: 'guida' });
  // relitto: imbocco stretto a sinistra, si raggiunge dalla terza paletta o di rimbalzo
  b.buca(82, 236, 'relitto', 110, 280, { vmax: 1500 }); b.seg(64, 288, 64, 200); b.seg(46, 176, 114, 214); b.palo(115, 215, 4);
  // forzieri che cadono, cinque perle, campana al centro
  b.cadono(64, 374, 64, 294, 4, 'perla'); b.linea([[46, 300], [55, 288], [64, 288]]); b.linea([[55, 288], [55, 370], [64, 378]]);
  b.rampa([[150, 330, 0], [156, 270, 16], [166, 200, 34], [170, 120, 46], [200, 74, 48], [270, 66, 46], [330, 110, 42], [346, 200, 36], [344, 300, 30], [326, 410, 20], [316, 505, 8]], 'canale');
  b.buca(216, 262, 'campana', 0, 280, { vmax: 1100 }); b.linea([[196, 256], [200, 236], [218, 228], [234, 238], [237, 256]], { m: 'gomma', k: 'gomma' });
  b.fisso(262, 298, 280, 284, 'corallo1'); b.fisso(284, 281, 303, 270, 'corallo2'); b.linea([[259, 298], [272, 274], [304, 264]], { k: 'guida' });
  b.luce('corrente', 30, 400, SU); b.luce('perla', 88, 350, PI); b.luce('relitto', 104, 250, PI); b.luce('canale', 146, 374, SU); b.luce('campana', 214, 304, SU); b.luce('corallo', 278, 306, -1.1); b.luce('medusa', 274, 148, SU);
  return b.fatto();
}
// 4 · VILLA CORVINA: una casa al centro con il portone da abbattere, una campana (palla prigioniera), una scala a chiocciola.
function villa(o) {
  const b = new Banco().fondo({ alta: 486, ...o });
  b.seg(320, 312, 320, 214); b.arco(200, 200, 152, PI * 1.5, PI * 1.86); b.linea([[320, 214], [334, 137]]);
  b.gira(324, 290, 354, 290, 'corridoio'); b.sensore(324, 240, 354, 240, 'corrA'); b.sensore(210, 14, 210, 44, 'corrB'); b.sequenza('giardino', 'corrA', 'corrB'); b.porta(168, 12, 168, 46, -1, 0);
  // la casa
  b.linea([[140, 270], [140, 196], [184, 158], [228, 196], [228, 256]], { k: 'casa' }); b.cadono(144, 273, 224, 260, 3, 'portone'); b.buca(184, 214, 'cantina', 180, 280, { vmax: 1500 }); b.palo(140, 274, 4.5); b.palo(228, 260, 4.5);
  // lanterne in alto a sinistra, soffitta
  b.fungo(100, 130, 'lanterna', 17); b.fungo(152, 100, 'lanterna', 17); b.fungo(90, 196, 'lanterna', 17); b.buca(36, 150, 'soffitta', 40, 280, { vmax: 340 }); 
  b.rampa([[92, 330, 0], [84, 270, 16], [70, 210, 32], [80, 160, 42], [120, 150, 48], [136, 190, 50], [108, 226, 48], [66, 214, 44], [34, 250, 38], [30, 330, 28], [44, 420, 18], [52, 505, 8]], 'scala');
  // candele: tre a sinistra e tre a destra
  b.fisso(24, 356, 24, 334, 'candela1'); b.fisso(24, 390, 24, 368, 'candela2'); b.linea([[13, 326], [24, 330]]); b.linea([[24, 394], [13, 402]]); b.linea([[13, 412], [33, 468], [13, 480]], { k: 'guida' });
  b.fisso(122, 306, 136, 292, 'candela3'); b.linea([[118, 306], [122, 284], [140, 262]], { k: 'guida' }); b.seg(140, 256, 68, 296, { k: 'guida' }); b.seg(140, 262, 140, 290, { k: 'guida' });
  // campana: palla prigioniera in un canale stretto, si colpisce per spingerla contro il battaglio
  b.seg(262, 340, 262, 246, { k: 'guida' }); b.seg(290, 340, 290, 246, { k: 'guida' }); b.fisso(264, 244, 288, 244, 'rintocco'); b.linea([[261, 244], [276, 230], [291, 244]], { k: 'guida' }); b.palo(263, 344, 4.5); b.palo(289, 344, 4.5); b.prig.push([276, 338]);
  b.fisso(350, 430, 350, 408, 'candela4'); b.linea([[355, 402], [349, 406]]); b.linea([[349, 432], [335, 470], [355, 482]], { k: 'guida' });  
  b.luce('giardino', 338, 370, SU); b.luce('scala', 97, 372, SU); b.luce('portone', 184, 296, SU); b.luce('cantina', 184, 240, SU); b.luce('rintocco', 274, 376, SU); b.luce('soffitta', 50, 172, -2.4); b.luce('candela', 46, 366, PI); b.luce('candela4', 328, 420, 0); b.luce('candela3', 140, 316, -.8); b.luce('lanterna', 116, 160, SU);
  return b.fatto();
}
export const FAI = [frontiera, granpremio, abissi, villa];
