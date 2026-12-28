// Armi, missili e navi: tutti i numeri del gioco stanno qui. Metri e secondi. Mondo, nomi e valori sono nostri.
import { RAGGI, INGOMBRI } from './forme.js';
// d danno per colpo, sc/sf/si quanto vale contro scudi, scafo, sistemi · v velocità · g portata · ric secondi fra i colpi · en energia per bocca
export const ARMI = {
  lampo: { n: 'Lampo', d: 5, sc: 1, sf: 1, si: 1, v: 900, g: 1100, ric: .2, en: .85, c: [.35, 1, .85], t: 'Cannone a impulsi. Va bene per tutto, eccelle in niente.' },
  scalpello: { n: 'Scalpello', d: 5, sc: 2.1, sf: .45, si: .5, v: 1000, g: 1100, ric: .2, en: .95, c: [.55, .7, 1], t: 'Brucia gli scudi in fretta, ma sullo scafo quasi rimbalza.' },
  incudine: { n: 'Incudine', d: 8, sc: .5, sf: 1.75, si: 1, v: 780, g: 1000, ric: .27, en: 1.35, c: [1, .75, .3], t: 'Lento e pesante: rompe lo scafo, ma gli scudi lo assorbono.' },
  tarlo: { n: 'Tarlo', d: 5, sc: .8, sf: .3, si: 3.4, v: 900, g: 1250, ric: .22, en: .9, c: [.8, .5, 1], t: 'Spegne motori, armi e torrette senza affondare la nave.' },
  falcata: { n: 'Falcata', d: 9, sc: 1.2, sf: 1.2, si: 1.1, v: 1050, g: 1250, ric: .22, en: 1.75, c: [.7, 1, .4], t: 'Il cannone migliore. Consuma tanto: serve energia alle armi.' },
  v_lama: { n: 'Lama', d: 4.2, sc: 1, sf: 1, si: 1, v: 800, g: 950, ric: .26, en: 0, c: [1, .25, .3] },
  v_artiglio: { n: 'Artiglio', d: 6.4, sc: 1, sf: 1.1, si: 1, v: 820, g: 1000, ric: .32, en: 0, c: [1, .3, .75] },
};
// agg secondi per agganciare (0 = parte da solo) · gir agilità · grosse = solo navi grandi · due = due per volta · cal = cerca il calore
export const MISSILI = {
  freccia: { n: 'Freccia', d: 34, v: 720, gir: 0, agg: 0, vita: 2.2, due: 1, si: 1, t: 'Razzo senza guida, parte in coppia. Va mirato a mano.' },
  vampa: { n: 'Vampa', d: 48, v: 520, gir: 1.5, agg: 0, vita: 4.5, cal: 1, si: 1, t: 'Segue il calore dei motori. Subito pronto, ma le esche lo ingannano.' },
  arpia: { n: 'Arpia', d: 95, v: 600, gir: 2.3, agg: 1.5, vita: 6, si: 1, t: 'Da agganciare tenendo il bersaglio davanti. Precisa e forte.' },
  grandine: { n: 'Grandine', d: 22, v: 560, gir: 2.8, agg: .9, vita: 5, sciame: 4, si: 1, t: 'Quattro piccoli missili insieme. Ottimi contro chi scappa.' },
  tagliola: { n: 'Tagliola', d: 60, v: 560, gir: 1.6, agg: 1.4, vita: 6, si: 6, t: 'Rompe torrette e sistemi delle navi grandi. Allo scafo fa poco.' },
  ceppo: { n: 'Ceppo', d: 780, v: 250, gir: .9, agg: 2.2, vita: 11, grosse: 1, hp: 26, si: .35, t: 'Bomba per navi grandi. Lenta: può essere abbattuta in volo.' },
  montagna: { n: 'Montagna', d: 2300, v: 200, gir: .7, agg: 3.4, vita: 15, grosse: 1, hp: 45, si: .7, t: 'La bomba più grande. Una basta per un incrociatore ferito.' },
  v_spina: { n: 'Uncino', d: 46, v: 500, gir: 1.7, agg: 0, vita: 6, si: 1 }, v_bomba: { n: 'Bomba di Vorn', d: 620, v: 210, gir: .8, agg: 0, vita: 14, grosse: 1, hp: 22, si: .3 },
};
const cac = (k, n, ruolo, o) => [k, { n, ruolo, ...o, gr: 0, r: RAGGI[k], sf0: o.sf }];
// sc = scudo di ogni lato (davanti, dietro, sinistra, destra) · sf scafo · vel, pb velocità normale e di spinta · gir gradi di virata (rad/s) · boc bocche · en energia · post secondi di spinta · mis posti e peso per i missili · esc esche
const NG = Object.fromEntries([
  cac('vedetta', 'Vedetta', 'Ricognizione', { sc: 48, sf: 85, vel: 125, pb: 225, gir: 1.75, boc: 2, en: 85, post: 12, posti: 1, carico: 8, esc: 10, sens: 1.8, t: 'Piccola e agile. Esamina da più lontano e vede meglio nella nebulosa.', st: [5, 4, 1, 1] }),
  cac('stocco', 'Stocco', 'Superiorità', { sc: 62, sf: 120, vel: 112, pb: 200, gir: 1.5, boc: 4, en: 100, post: 9, posti: 2, carico: 10, esc: 8, sens: 1, t: 'Il caccia di tutti i giorni: gira bene, regge bene, picchia bene.', st: [4, 3, 3, 2] }),
  cac('fioretto', 'Fioretto', 'Intercettore', { sc: 50, sf: 95, vel: 142, pb: 265, gir: 1.6, boc: 4, en: 95, post: 13, posti: 1, carico: 10, esc: 7, sens: 1, t: 'Il più veloce. Arriva sui bombardieri prima che lancino.', st: [5, 2, 3, 1] }),
  cac('alabarda', 'Alabarda', 'Assalto', { sc: 85, sf: 190, vel: 92, pb: 165, gir: 1.2, boc: 6, en: 130, post: 8, posti: 2, carico: 20, esc: 8, sens: 1, t: 'Sei cannoni e tanta corazza. Lento a girare: serve a sfondare.', st: [2, 5, 5, 3] }),
  cac('maglio', 'Maglio', 'Bombardiere', { sc: 115, sf: 290, vel: 80, pb: 150, gir: .98, boc: 2, en: 95, post: 8, posti: 2, carico: 26, bombe: 1, esc: 12, sens: 1, tor: 1, t: 'Porta le bombe per le navi grandi. Va protetto dai caccia.', st: [1, 5, 2, 5] }),
  cac('bilama', 'Bilama', 'Superiorità', { sc: 78, sf: 140, vel: 122, pb: 225, gir: 1.68, boc: 6, en: 135, post: 11, posti: 2, carico: 14, esc: 10, sens: 1, t: 'La nuova generazione: agile come una Vedetta, armato come un’Alabarda.', st: [5, 4, 5, 3] }),
  cac('ariete', 'Ariete', 'Bombardiere pesante', { sc: 125, sf: 330, vel: 72, pb: 135, gir: .9, boc: 4, en: 120, post: 9, posti: 2, carico: 38, bombe: 2, esc: 14, sens: 1, tor: 1, t: 'Il solo che porta le bombe Montagna. Una nave grande in piccolo.', st: [1, 5, 3, 5] }),
  cac('krail', 'Krail', 'Caccia leggero', { sc: 26, sf: 52, vel: 108, pb: 175, gir: 1.35, boc: 2, arma: 'v_lama', v: 1, pt: 100, esc: 1, t: 'Caccia leggero di Vorn, preso al nemico. Fragile, ma nessuno lo sospetta.', en: 80, post: 9, posti: 1, carico: 6, sens: 1.4, st: [4, 1, 1, 1] }),
  cac('vesk', 'Vesk', 'Intercettore', { sc: 32, sf: 58, vel: 135, pb: 230, gir: 1.45, boc: 2, arma: 'v_lama', mis: 1, v: 1, pt: 150, esc: 2 }),
  cac('osk', 'Osk', 'Superiorità', { sc: 46, sf: 88, vel: 112, pb: 185, gir: 1.42, boc: 3, arma: 'v_lama', mis: 2, v: 1, pt: 200, esc: 3 }),
  cac('drumm', 'Drumm', 'Assalto', { sc: 72, sf: 165, vel: 88, pb: 145, gir: 1.05, boc: 4, arma: 'v_artiglio', mis: 3, v: 1, pt: 260, esc: 3 }),
  cac('torg', 'Torg', 'Bombardiere', { sc: 70, sf: 200, vel: 74, pb: 115, gir: .8, boc: 1, arma: 'v_artiglio', bombe: 3, v: 1, pt: 320, esc: 3 }),
]);
// ---- navi grandi. tor: [x, y, z, verso, tipo] verso: 0 su, 1 giù, 2 destra, 3 sinistra, 4 avanti · tipi: l cannone, f contraerea a schegge, a raggio leggero contro i caccia, r raggio pesante contro le navi, m missili
// sis: nome → [x, y, z, raggio, resistenza]
const D = (x, y, z, v, t) => [[x, y, z, v, t], [-x, y, z, v === 2 ? 3 : v === 3 ? 2 : v, t]];
const gra = (k, n, tipo, o) => [k, { n, tipo, sc: 0, vel: 20, gir: .06, tor: [], sis: {}, ...o, gr: 1, r: RAGGI[k] }];
const NN = Object.fromEntries([
  gra('soccorso', 'Nave officina', 'Supporto', { sf: 260, vel: 120, gir: 1, pic: 1, t: 'Ripara i sistemi e ricarica i missili durante la missione. È lenta e disarmata.' }),
  gra('navetta', 'Navetta', 'Navetta', { sf: 420, vel: 58, gir: .5, pic: 1, sis: { motori: [0, 0, -14, 8, 120] }, tor: [[0, 4, -4, 0, 'l']], t: 'Porta squadre d’abbordaggio e persone salvate.' }),
  gra('cassa', 'Carico', 'Contenitore', { sf: 240, vel: 0, pic: 1, t: 'Un contenitore lasciato alla deriva. Per sapere che cosa contiene bisogna esaminarlo da vicino.' }),
  gra('sentinella', 'Sentinella', 'Torretta automatica', { sf: 260, vel: 0, gir: 0, pic: 1, tor: [[0, 0, 15, 4, 'l'], [0, 7, 0, 0, 'l']], pt: 150, t: 'Un cannone automatico senza equipaggio che sorveglia una zona.' }),
  gra('mina', 'Mina', 'Mina', { sf: 20, vel: 0, gir: 0, pic: 1, pt: 20, t: 'Esplode se ci si avvicina. Un colpo da lontano basta a farla saltare.' }),
  gra('chiatta', 'Trasporto', 'Trasporto', { sf: 1500, vel: 34, sis: { motori: [0, 0, -80, 22, 320], ponte: [0, 16, 60, 14, 200] }, tor: [[0, 14, -70, 0, 'l'], [0, -12, -66, 1, 'l']], pt: 400, t: 'Porta persone e rifornimenti. Quasi disarmato.' }),
  gra('sael', 'Mercantile di Sael', 'Mercantile', { sf: 1900, vel: 32, sis: { motori: [0, 0, -146, 26, 380], ponte: [0, 0, 110, 40, 300] }, tor: [...D(50, 0, 30, 2, 'l')], pt: 400, t: 'Nave della Lega mercantile di Sael: tonda, robusta, in affari con tutti.' }),
  gra('cisterna', 'Nave cisterna', 'Cisterna', { sf: 2600, vel: 26, sis: { motori: [0, 0, -225, 36, 460], ponte: [0, 24, 188, 20, 300] }, tor: [[0, 48, 0, 0, 'f'], [0, -48, 0, 1, 'l']], pt: 500, t: 'Raccoglie gas nella nebulosa per fare carburante.' }),
  gra('faro', 'Nave radar', 'Radar volante', { sf: 1300, vel: 30, sis: { radar: [0, 58, -20, 50, 500], motori: [0, 0, -88, 16, 260] }, tor: [[0, -14, 0, 1, 'f'], [0, 15, 40, 0, 'l']], t: 'Finché vola con noi, anche nella nebulosa si vede lontano.' }),
  gra('antenna', 'Antenna', 'Centro radio', { sf: 700, vel: 0, gir: 0, sis: { radar: [0, 0, 45, 40, 300] }, tor: [[0, 22, -10, 0, 'l'], [0, -22, -20, 1, 'l']], pt: 400, t: 'Trasmette gli ordini nemici in tutto il settore.' }),
  gra('fermezza', 'Incrociatore', 'Incrociatore', { sf: 3400, vel: 28, sis: { motori: [0, -2, -134, 34, 480], armi: [0, 20, 40, 24, 420], ponte: [0, 36, -46, 14, 360] }, tor: [[0, 6, 146, 4, 'r'], ...D(40, 12, -60, 0, 'f'), [0, 18, 10, 0, 'l'], [0, -30, 0, 1, 'l'], ...D(26, 0, 60, 2, 'l')], pt: 900, t: 'Trecento metri, un raggio pesante a prua e contraerea sui fianchi.' }),
  gra('grut', 'Incrociatore di Vorn', 'Incrociatore', { sf: 2900, vel: 28, sis: { motori: [0, 0, -88, 26, 420], armi: [0, -10, 70, 22, 360], ponte: [0, 36, -60, 12, 320] }, tor: [[0, 8, 120, 4, 'r'], ...D(18, 10, 0, 2, 'l'), [0, 16, 20, 0, 'f'], [0, -18, -20, 1, 'f'], [0, 36, -76, 0, 'l']], v: 1, pt: 900, t: 'Incrociatore nemico. Il raggio è a prua: di fianco e da dietro è più debole.' }),
  gra('tenace', 'Corvetta', 'Corvetta', { sf: 8200, vel: 24, gir: .04, sis: { motori: [0, -4, -280, 70, 1000], armi: [0, 34, 160, 34, 800], ponte: [0, 70, -105, 24, 700] }, tor: [[0, 14, 325, 4, 'r'], ...D(66, 16, -20, 0, 'r'), ...D(60, 20, -180, 0, 'f'), ...D(82, -10, 0, 2, 'l'), [0, -58, 0, 1, 'f'], [0, 66, -40, 0, 'a'], [0, -56, 110, 1, 'l']], pt: 1800, t: 'Seicento metri: tre raggi pesanti e abbastanza contraerea da fare male.' }),
  gra('skarn', 'Corvetta di Vorn', 'Corvetta', { sf: 7600, vel: 24, gir: .04, sis: { motori: [0, 6, -216, 54, 900], armi: [0, 28, 120, 34, 760], ponte: [0, 78, -145, 22, 640] }, tor: [[0, 14, 270, 4, 'r'], ...D(118, -40, 40, 2, 'r'), ...D(40, 24, 0, 2, 'f'), [0, 32, 40, 0, 'l'], [0, 76, -100, 0, 'a'], [0, -62, 0, 1, 'f'], [0, -40, 150, 1, 'l'], ...D(60, 0, -160, 2, 'l')], v: 1, pt: 1800, t: 'Tre raggi pesanti in due rostri. Prima si spengono quelli, poi si lancia.' }),
  gra('costanza', 'Portacaccia', 'Portacaccia', { sf: 34000, vel: 18, gir: .02, sis: { motori: [0, -5, -960, 190, 3200], armi: [0, 60, 500, 70, 2400], ponte: [0, 165, -395, 50, 2200], radar: [0, 150, -230, 40, 1500] }, tor: [...D(60, 40, 760, 0, 'r'), ...D(236, 0, 100, 2, 'r'), ...D(180, 32, -300, 0, 'f'), ...D(180, 32, 200, 0, 'f'), ...D(180, -62, 0, 1, 'f'), ...D(90, 66, 100, 0, 'l'), [0, 150, -240, 0, 'a'], [0, -124, 200, 1, 'a'], ...D(178, 20, -900, 2, 'l')], pt: 5000, t: 'Due chilometri di nave: casa, pista e fortezza insieme.' }),
  gra('morsa', 'Portacaccia di Vorn', 'Portacaccia', { sf: 30000, vel: 18, gir: .02, sis: { motori: [0, 10, -590, 130, 3000], armi: [0, 70, 350, 60, 2200], ponte: [0, 215, -410, 44, 2000], radar: [0, 200, -300, 40, 1400] }, tor: [...D(280, -100, 520, 2, 'r'), ...D(80, 66, 380, 0, 'r'), ...D(110, 70, 0, 0, 'f'), ...D(110, -60, 0, 1, 'f'), ...D(120, 0, -300, 2, 'l'), [0, 198, -260, 0, 'a'], [0, -152, 0, 1, 'a'], ...D(120, 0, 200, 2, 'm'), [0, -120, 240, 1, 'l']], v: 1, pt: 5000, t: 'Portacaccia nemica: lancia caccia finché ne ha, e ha quattro raggi pesanti.' }),
  gra('perno', 'Stazione', 'Stazione', { sf: 15000, vel: 0, gir: 0, sis: { ponte: [0, 0, 220, 110, 2000], radar: [0, 0, 600, 50, 900] }, tor: [...D(420, 40, 0, 0, 'f'), ...D(420, -40, 0, 1, 'f'), [0, 72, 300, 0, 'l'], [0, -72, 300, 1, 'l'], [0, 72, -300, 0, 'f'], [0, -72, -300, 1, 'l'], [0, 456, 0, 0, 'a'], [0, -456, 0, 1, 'a']], t: 'Un anello abitato attorno a un asse lungo più di un chilometro.' }),
  gra('cantiere', 'Cantiere', 'Cantiere', { sf: 12000, vel: 0, gir: 0, sis: { armi: [0, 40, 100, 44, 1100], ponte: [0, 104, 0, 24, 900] }, tor: [...D(310, 46, 380, 0, 'l'), ...D(310, 46, -380, 0, 'f'), [0, 96, 60, 0, 'f'], [0, -34, 200, 1, 'l'], [0, -34, -200, 1, 'l'], ...D(328, 0, 0, 2, 'f')], v: 1, pt: 3000, t: 'Dove il Dominio costruisce e ripara le sue navi.' }),
  gra('varco', 'Varco', 'Varco', { sf: 60000, vel: 0, gir: 0, intoc: 1, t: 'L’anello che apre la strada fra due sistemi lontani. Chi lo tiene decide chi passa.' }),
  gra('sovrana', 'Supercorazzata', 'Supercorazzata', { sf: 120000, vel: 12, gir: .01, sis: { motori: [0, 0, -2570, 400, 7000], armi: [0, 220, 500, 120, 5200], ponte: [0, 600, -1700, 130, 5200], reattore: [0, -470, -300, 150, 5200], radar: [0, 660, -1500, 80, 2600] }, tor: [[0, 60, 3000, 4, 'R'], ...D(840, -300, 1400, 2, 'r'), ...D(300, 120, 1000, 0, 'r'), ...D(340, 60, -900, 2, 'r'), ...D(200, 216, 500, 0, 'f'), ...D(200, 262, -1200, 0, 'f'), ...D(160, -300, 900, 1, 'f'), ...D(170, -430, -900, 1, 'f'), ...D(1050, -300, -2200, 2, 'f'), ...D(330, 0, 700, 2, 'a'), [0, 550, -1100, 0, 'a'], [0, -470, -100, 1, 'a'], ...D(150, 540, -1900, 0, 'l'), ...D(300, 0, -2300, 2, 'l'), ...D(130, -300, 1400, 1, 'l')], v: 1, pt: 20000, t: 'Quasi sette chilometri. La nave più grande mai costruita.' }),
]);
export const NAVI = { ...NG, ...NN };
for (const k in NAVI) NAVI[k].k = k;
// torrette: resistenza, raggio in cui si colpisce, portata, danno, pausa
export const TORRI = { l: { n: 'Cannone', h: 90, r: 14, g: 1100, d: 6, ric: 1.1 }, f: { n: 'Contraerea', h: 110, r: 15, g: 900, d: 9, ric: 1.5 }, a: { n: 'Raggio leggero', h: 170, r: 17, g: 1250, d: 34, ric: 7 }, m: { n: 'Lanciamissili', h: 120, r: 16, g: 1500, d: 46, ric: 9 }, r: { n: 'Raggio pesante', h: 480, r: 26, g: 3600, d: 560, ric: 14 }, R: { n: 'Raggio della prua', h: 5000, r: 90, g: 9000, d: 9000, ric: 30 } };
export const VERSI = [[0, 1, 0], [0, -1, 0], [1, 0, 0], [-1, 0, 0], [0, 0, 1]];
export const SISTEMI = { motori: 'Motori', armi: 'Sala armi', ponte: 'Ponte di comando', radar: 'Radar', reattore: 'Reattore' };
export const LATI = ['davanti', 'dietro', 'a sinistra', 'a destra'];
export { INGOMBRI };
export const DEI_NOSTRI = ['vedetta', 'stocco', 'fioretto', 'alabarda', 'maglio', 'bilama', 'ariete'];
// quanti pezzi di un missile entrano in un posto: carico diviso il peso
export const PESO = { freccia: .7, vampa: 1.3, arpia: 2.2, grandine: 2.6, tagliola: 2, ceppo: 4.4, montagna: 9 };
export const quanti = (nave, m) => Math.max(1, Math.floor(NAVI[nave].carico / PESO[m]));
export const portabile = (nave, m) => m === 'ceppo' ? NAVI[nave].bombe >= 1 : m === 'montagna' ? NAVI[nave].bombe >= 2 : true;
