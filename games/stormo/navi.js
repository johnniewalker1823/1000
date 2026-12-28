// Navi, cannoni e missili: solo numeri. Le forme (elissoidi) ricalcano i modelli disegnati in modelli.js: è lì che un colpo fa male.
// vel = velocità di crociera, pb = con il postbruciatore, gir = quanto vira (rad/s), sc = scudo per lato, cor = corazza per lato, str = struttura
export const ARMI = {
  laser: { n: 'Laser', v: 2300, d: 8, g: 2500, en: 6.5, ric: .2, c: 0, t: 'Lunga gittata, poco danno. Consuma poca energia.' },
  ioni: { n: 'Cannone a ioni', v: 1900, d: 13, g: 1900, en: 11, ric: .27, c: 1, t: 'La via di mezzo: gittata media, danno medio.' },
  massa: { n: 'Cannone a massa', v: 1500, d: 25, g: 1500, en: 19, ric: .42, c: 2, t: 'Colpi lenti e pesanti: si spara da vicino.' },
  spina: { n: 'Dardi', v: 1700, d: 6, g: 1700, en: 0, ric: .26, c: 3 }, brace: { n: 'Lampi', v: 1500, d: 10, g: 1500, en: 0, ric: .36, c: 4 }, torre: { n: 'Torretta', v: 1500, d: 8, g: 2000, en: 0, ric: .5, c: 4 }, nostra: { n: 'Torretta', v: 1700, d: 9, g: 2000, en: 0, ric: .5, c: 0 },
};
export const MISSILI = {
  dardo: { n: 'Dardo', b: 'DRD', v: 1500, d: 190, dn: 130, vita: 4, gir: 0, agg: 0, t: 'Razzo senza guida: va dritto dove punta il muso. Buono contro navi grandi o da vicino.' },
  brace: { n: 'Brace', b: 'BRC', v: 780, d: 150, dn: 95, vita: 7, gir: 1.5, agg: 1.1, coda: 1, t: 'Cerca il calore dei motori: si aggancia solo a chi mostra la coda.' },
  vista: { n: 'Vista', b: 'VST', v: 820, d: 160, dn: 105, vita: 8, gir: 1.7, agg: 2.2, t: 'Riconosce la sagoma: tieni il bersaglio nel mirino finché il quadro si chiude, poi insegue da ogni lato.' },
  segugio: { n: 'Segugio', b: 'SEG', v: 720, d: 100, dn: 80, vita: 7, gir: 1.35, agg: 0, solo: 1, t: 'Lascialo andare e sceglie da sé il nemico più vicino. Nessun aggancio, meno danno.' },
  siluro: { n: 'Siluro Maglio', b: 'MGL', v: 560, d: 620, vita: 11, gir: .5, agg: 2.6, grosse: 1, t: 'Lento, enorme, solo contro le navi grandi. Va sganciato da vicino.' },
};
const el = (x, y, z, a, b, c) => [x, y, z, a, b, c];
export const NAVI = {
  // ---- le nostre
  rondine: { n: 'Rondine', ruolo: 'Caccia leggero', vel: 270, pb: 640, gir: 1.25, sc: 62, cor: 42, str: 40, en: 100, carb: 100, armi: [['laser', 2]], mis: { dardo: 2, segugio: 1 }, r: 34, forma: [el(0, 0, 4, 9, 7, 34), el(0, 0, -10, 34, 5, 14)], t: 'Piccola e nervosa. Vira più di tutti, ma due colpi pesanti la spengono.' },
  gheppio: { n: 'Gheppio', ruolo: 'Caccia medio', vel: 245, pb: 580, gir: 1.1, sc: 86, cor: 62, str: 50, en: 115, carb: 95, armi: [['laser', 2], ['ioni', 1]], mis: { brace: 2, vista: 1 }, r: 38, forma: [el(0, 0, 4, 11, 9, 38), el(0, 2, -12, 38, 6, 14)], t: 'Il cavallo da tiro dello stormo: regge, picchia, perdona.' },
  astore: { n: 'Astore', ruolo: 'Caccia da superiorità', vel: 285, pb: 700, gir: 1.24, sc: 105, cor: 72, str: 55, en: 130, carb: 110, armi: [['laser', 2], ['ioni', 2]], mis: { brace: 2, vista: 2, segugio: 1 }, r: 38, forma: [el(0, 0, 4, 10, 8, 40), el(0, 0, -12, 38, 6, 14)], t: 'Il più nuovo. Veloce come la Rondine, armato come il Gheppio.' },
  albatro: { n: 'Albatro', ruolo: 'Assaltatore', vel: 205, pb: 480, gir: .92, sc: 150, cor: 115, str: 80, en: 140, carb: 85, armi: [['massa', 2], ['laser', 2]], mis: { siluro: 3, brace: 2 }, coda: 1, r: 48, forma: [el(0, 0, 2, 16, 12, 44), el(0, 0, -8, 48, 7, 18)], t: 'Lento e corazzato, con una torretta che guarda le spalle. Porta i siluri.' },
  // ---- gli irkani (i nomi li hanno dati i nostri piloti)
  spina: { n: 'Spina', ruolo: 'Caccia leggero', ir: 1, vel: 245, pb: 430, gir: 1, sc: 38, cor: 30, str: 34, armi: [['spina', 2]], mis: {}, r: 30, punti: 100, forma: [el(0, 0, 4, 7, 7, 34), el(0, 0, -6, 28, 8, 12)] },
  falce: { n: 'Falce', ruolo: 'Caccia medio', ir: 1, vel: 230, pb: 420, gir: .92, sc: 65, cor: 50, str: 47, armi: [['spina', 2], ['brace', 1]], mis: { brace: 1 }, r: 36, punti: 160, forma: [el(0, 0, -4, 10, 9, 26), el(0, 0, 4, 36, 7, 16)] },
  uncino: { n: 'Uncino', ruolo: 'Intercettore', ir: 1, vel: 320, pb: 560, gir: .82, sc: 54, cor: 47, str: 43, armi: [['brace', 1]], mis: { vista: 1 }, r: 34, punti: 180, forma: [el(0, 0, 0, 10, 8, 40), el(0, 4, -20, 24, 10, 12)] },
  incudine: { n: 'Incudine', ruolo: 'Caccia pesante', ir: 1, vel: 180, pb: 300, gir: .62, sc: 105, cor: 93, str: 75, armi: [['brace', 2]], mis: { brace: 2 }, coda: 1, r: 46, punti: 260, forma: [el(0, 0, 0, 22, 14, 36), el(0, 0, -4, 46, 9, 20)] },
  velo: { n: 'Velo', ruolo: 'Caccia della guardia', ir: 1, vel: 290, pb: 520, gir: 1.1, sc: 93, cor: 64, str: 54, armi: [['brace', 2]], mis: { vista: 1 }, r: 36, punti: 320, forma: [el(0, 0, 2, 9, 7, 38), el(0, 0, -8, 34, 7, 16)] },
  // ---- navi grandi
  cassa: { n: 'Cassa', ruolo: 'Trasporto', ir: 1, gr: 1, vel: 95, gir: .08, sc: 154, cor: 322, str: 168, armi: [], mis: {}, r: 130, punti: 400, torri: [[0, 26, 40], [0, -26, -50]], forma: [el(0, 0, 0, 34, 26, 125)] },
  lancia: { n: 'Lancia', ruolo: 'Corvetta', ir: 1, gr: 1, vel: 125, gir: .14, sc: 300, cor: 390, str: 240, armi: [], mis: {}, r: 150, punti: 700, torri: [[0, 24, 60], [30, 0, -30], [-30, 0, -30]], forma: [el(0, 0, 20, 24, 22, 135), el(0, 0, -70, 56, 24, 50)] },
  mannaia: { n: 'Mannaia', ruolo: 'Incrociatore', ir: 1, gr: 1, vel: 70, gir: .05, sc: 567, cor: 837, str: 513, armi: [], mis: {}, r: 330, punti: 1600, vara: 'falce', torri: [[0, 50, 190], [60, 30, 0], [-60, 30, 0], [0, -48, 60], [0, 56, -150]], forma: [el(0, 0, 60, 52, 44, 260), el(0, 10, -120, 120, 54, 130)] },
  corona: { n: 'Corona', ruolo: 'Nave ammiraglia', ir: 1, gr: 1, vel: 45, gir: .03, sc: 910, cor: 1365, str: 806, armi: [], mis: {}, r: 520, punti: 4000, vara: 'velo', torri: [[0, 80, 300], [110, 50, 90], [-110, 50, 90], [0, -76, 160], [150, 20, -160], [-150, 20, -160], [0, 100, -260]], forma: [el(0, 0, 110, 84, 66, 400), el(0, 10, -190, 210, 84, 210)] },
  mulo: { n: 'Mulo', ruolo: 'Nave da carico', gr: 1, vel: 95, gir: .08, sc: 160, cor: 300, str: 160, armi: [], mis: {}, r: 120, torri: [[0, 24, 60]], forma: [el(0, 0, 0, 32, 26, 118)] },
  sestante: { n: 'Sestante', ruolo: 'Cacciatorpediniere', gr: 1, vel: 90, gir: .07, sc: 420, cor: 600, str: 340, armi: [], mis: {}, r: 270, torri: [[0, 42, 140], [48, 10, 10], [-48, 10, 10], [0, 44, -120]], forma: [el(0, 0, 20, 46, 40, 250), el(0, 0, -140, 88, 40, 90)] },
  levante: { n: 'Levante', ruolo: 'Portastormi', gr: 1, vel: 45, gir: .03, sc: 900, cor: 1300, str: 800, armi: [], mis: {}, r: 520, torri: [[0, 80, 260], [120, 40, 60], [-120, 40, 60], [0, -70, 120], [0, 90, -240]], forma: [el(0, 0, 60, 90, 60, 440), el(0, 20, -140, 170, 70, 240)] },
  capsula: { n: 'Capsula', ruolo: 'Capsula di salvataggio', gr: 1, vel: 8, gir: .1, sc: 0, cor: 60, str: 30, armi: [], mis: {}, r: 16, torri: [], forma: [el(0, 0, 0, 12, 12, 16)] },
  boa: { n: 'Boa', ruolo: 'Boa d’ascolto', ir: 1, gr: 1, vel: 0, gir: 0, sc: 45, cor: 90, str: 60, armi: [], mis: {}, r: 40, punti: 150, torri: [[0, 20, 0]], forma: [el(0, 0, 0, 20, 34, 20)] },
};
for (const k in NAVI) NAVI[k].k = k;
// ciò che in cabina si può rompere: [sigla, nome, che cosa succede]
export const GUASTI = [['RAD', 'Radar', 'Il radar perde i contatti a tratti.'], ['CAN', 'Cannoni', 'I cannoni ricaricano più piano.'], ['MOT', 'Motori', 'La velocità massima scende.'], ['SCU', 'Generatore degli scudi', 'Gli scudi si ricaricano più piano.'], ['MIR', 'Calcolatore di tiro', 'Il cerchio d’anticipo sparisce a tratti.'], ['PBR', 'Postbruciatore', 'Il postbruciatore spinge meno e consuma di più.'], ['MIS', 'Rampe dei missili', 'L’aggancio richiede più tempo.']];
