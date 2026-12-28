// Animali, gradini, ambienti, abilità. Solo numeri e parole: niente disegno, niente regole.
export const GRADI = 7;
// esperienza che serve per stare su ogni gradino (indice = gradino)
export const SOGLIE = [0, 0, 26, 80, 180, 350, 620, 1000];
export const SOGLIE_PERLE = [0, 0, 0, 0, 90, 230, 430, 720];
// quanto si vede attorno, in unità quadrate: chi è più grande vede più lontano
export const CAMPO = [0, 42, 54, 70, 92, 122, 162, 215].map(v => v * 1000);
export const BARRE = [0, 2, 2, 2, 3, 3, 3, 3];
export const LUOGHI = { dolce: 'acqua dolce', barriera: 'barriera', mare: 'mare aperto', abisso: 'abisso', ghiaccio: 'mare gelato', costa: 'costa' };
// Quattro cose da cui dipende dove si può stare. Il numero negli animali è: quanti secondi si resiste
export const BISOGNI = {
  o: { n: 'Ossigeno', aria: 'Risali a respirare', acqua: 'Torna in acqua', c: '#8fe3ff' },
  p: { n: 'Pressione', giu: 'Troppo profondo: risali', su: 'Troppo in alto: scendi', c: '#c9a6ff' },
  t: { n: 'Temperatura', freddo: 'Troppo freddo: cambia acqua', caldo: 'Troppo caldo: cambia acqua', c: '#ff9d6e' },
  s: { n: 'Sale', dolce: 'Acqua dolce: torna al mare', salata: 'Acqua salata: torna nel fiume', c: '#ffe08a' },
};
// l lunghezza, r mezza altezza, hp vita, d morso, v velocità, gi curva (radianti al secondo)
// moto: pesce coda getto cammina ala ritto ali biscia   res: acqua (fuo = secondi fuori dall'acqua) o aria (apn = secondi sott'acqua)
// fo secondi nell'abisso, su secondi vicino alla superficie, fr secondi al freddo, ca secondi al caldo, dol secondi in acqua dolce, sal secondi in quella salata (assente = nessun limite)
// terra quanto cammina bene all'asciutto, vola 1 = vola, buio 1 = vede bene nell'abisso, ab abilità, va in che cosa può evolvere
const a = (id, n, g, casa, l, r, hp, d, v, gi, moto, ab, va, o = {}, fatto) => ({ id, n, g, casa, l, r, hp, d, v, gi, moto, ab, va, res: o.apn ? 'aria' : 'acqua', ...o, fatto });
const MARE = { fuo: 9, fo: 9, fr: 14, dol: 12 }, FONDO = { fuo: 7, su: 14, dol: 9, buio: 1 }, GELO = { fuo: 9, fo: 12, ca: 16, dol: 12 }, FIUME = { fuo: 9, fo: 7, fr: 10, sal: 14 };
const L = [
  a('pagliaccio', 'Pesce pagliaccio', 1, 'barriera', 17, 5, 92, 11, 92, 7, 'pesce', 'anemone', ['granchio', 'medusa', 'cavalluccio'], MARE),
  a('spinarello', 'Spinarello', 1, 'dolce', 17, 4.4, 102, 13, 94, 7.5, 'pesce', 'spine', ['rana', 'granchio', 'cavalluccio'], { fuo: 9, fo: 8, fr: 18 }, 'Vive sia in acqua dolce sia nel mare. Le tre spine sul dorso, quando sono dritte, lo rendono difficile da inghiottire.'),
  a('krill', 'Krill', 1, 'ghiaccio', 17, 4, 91, 12, 90, 7, 'getto', 'muta', ['medusa', 'granchio', 'cavalluccio'], { fuo: 9, fo: 20, ca: 22, dol: 12 }, 'È stato visto cambiare guscio di colpo, lasciando indietro quello vuoto come esca.'),
  a('granchio', 'Granchio', 2, 'costa', 23, 7.5, 149, 15, 80, 12, 'cammina', 'chele', ['palla', 'nautilo', 'calamaro'], { terra: 1, fo: 26, fr: 26, dol: 30 }),
  a('medusa', 'Medusa', 2, 'mare', 22, 9, 134, 14, 78, 5, 'getto', 'tentacoli', ['calamaro', 'nautilo', 'palla'], { fuo: 6, fo: 40, fr: 30, dol: 12 }),
  a('cavalluccio', 'Cavalluccio marino', 2, 'barriera', 22, 6, 163, 20, 84, 7, 'ritto', 'aggrappa', ['palla', 'calamaro', 'pulcinella'], MARE, 'Nuota male: per non farsi portare via si tiene alle piante con la coda. Aspira il plancton con il muso a tubo.'),
  a('rana', 'Rana', 2, 'dolce', 22, 7, 155, 17, 88, 9, 'cammina', 'lingua', ['palla', 'pulcinella', 'calamaro'], { apn: 26, terra: 1, fo: 6, fr: 9, sal: 16, nuota: 1 }),
  a('palla', 'Pesce palla', 3, 'barriera', 30, 9, 293, 28, 92, 6, 'pesce', 'gonfia', ['murena', 'razza', 'luccio'], { ...MARE, dol: 26 }),
  a('calamaro', 'Calamaro', 3, 'mare', 34, 7, 178, 23, 104, 6.5, 'getto', 'inchiostro', ['razza', 'pescatrice', 'murena'], { fuo: 7, fo: 26, fr: 26, dol: 10 }),
  a('pulcinella', 'Pulcinella di mare', 3, 'ghiaccio', 28, 8, 183, 24, 100, 7, 'ala', 'picchiata', ['gabbiano', 'luccio', 'razza'], { apn: 15, terra: .6, vola: 1, fo: 10, ca: 40 }, 'Sott’acqua nuota sbattendo le ali e usa le zampe come timone. Di solito resta sotto venti o trenta secondi.'),
  a('nautilo', 'Nautilo', 3, 'abisso', 28, 11, 186, 19, 84, 5.5, 'getto', 'guscio', ['pescatrice', 'murena', 'razza'], { ...FONDO, su: 24 }, 'Si ritira tutto nel guscio e chiude l’apertura con un cappuccio di pelle dura.'),
  a('murena', 'Murena', 4, 'barriera', 56, 7, 293, 30, 100, 6.5, 'biscia', 'mascella', ['barracuda', 'tartaruga', 'elettrica'], MARE, 'Ha una seconda mascella in gola: scatta in avanti, afferra la preda e la tira dentro.'),
  a('gabbiano', 'Gabbiano', 4, 'costa', 40, 9, 268, 31, 108, 6, 'ala', 'porta', ['pinguino', 'tartaruga', 'elettrica'], { apn: 7, terra: .6, vola: 1, fo: 4 }),
  a('razza', 'Pastinaca', 4, 'mare', 46, 7, 319, 32, 98, 6, 'ali', 'sabbia', ['tartaruga', 'barracuda', 'vipera'], { ...MARE, fo: 20, dol: 22 }),
  a('luccio', 'Luccio', 4, 'dolce', 50, 7.5, 271, 31, 100, 6, 'pesce', 'partenza', ['elettrica', 'pinguino', 'barracuda'], { ...FIUME, fr: 26, sal: 26 }, 'Aspetta fermo fra le piante, poi parte di colpo sulla preda.'),
  a('pescatrice', 'Rana pescatrice degli abissi', 4, 'abisso', 40, 14, 285, 33, 88, 5, 'pesce', 'esca', ['vipera', 'barracuda', 'tartaruga'], FONDO, 'La luce sulla sua lenza la fanno dei batteri che vivono lì dentro.'),
  a('barracuda', 'Barracuda', 5, 'mare', 70, 8.5, 370, 42, 122, 5, 'pesce', 'raffica', ['spada', 'martello', 'polpo'], MARE),
  a('tartaruga', 'Tartaruga marina', 5, 'barriera', 58, 14, 501, 40, 100, 4.5, 'ali', 'corazza', ['polpo', 'martello', 'leopardo'], { apn: 45, terra: .3, fo: 18, fr: 16, dol: 16 }, 'Le meduse sono fra i suoi cibi: le squame la proteggono dalle punture.'),
  a('pinguino', 'Pinguino', 5, 'ghiaccio', 46, 11, 435, 42, 116, 6.5, 'ali', 'bolle', ['leopardo', 'spada', 'lontra'], { apn: 38, terra: .7, fo: 22, ca: 26, dol: 30 }, 'Libera l’aria che tiene fra le piume: le bollicine lo fanno scivolare più in fretta, e salta sul ghiaccio.'),
  a('elettrica', 'Anguilla elettrica', 5, 'dolce', 78, 9, 373, 35, 104, 5.5, 'biscia', 'scossa', ['lontra', 'polpo', 'leopardo'], { apn: 32, fo: 9, fr: 10, sal: 22 }, 'La sua scossa può arrivare a 860 volt. Respira aria: deve tornare spesso in superficie.'),
  a('vipera', 'Pesce vipera', 5, 'abisso', 66, 9, 346, 40, 108, 5.5, 'pesce', 'trappola', ['polpo', 'spada', 'martello'], { ...FONDO, su: 18 }),
  a('polpo', 'Polpo', 6, 'barriera', 70, 15, 555, 53, 106, 7, 'getto', 'mimetismo', ['gigante', 'bianco', 'balena'], { fuo: 16, terra: .5, fo: 40, fr: 26, dol: 12 }, 'Cambia colore grazie a migliaia di sacchetti di pigmento sotto la pelle.'),
  a('martello', 'Squalo martello', 6, 'mare', 92, 12, 550, 53, 116, 6.5, 'pesce', 'fiuto', ['bianco', 'capodoglio', 'balena'], { ...MARE, fo: 16 }, 'Con la testa larga sente i segnali elettrici di chi si nasconde sotto la sabbia.'),
  a('leopardo', 'Foca leopardo', 6, 'ghiaccio', 88, 14, 539, 51, 114, 5.5, 'coda', 'strattone', ['orca', 'bianco', 'balena'], { apn: 48, terra: .4, fo: 24, ca: 34, dol: 40 }),
  a('spada', 'Pesce spada', 6, 'mare', 104, 11, 545, 57, 128, 4.2, 'pesce', 'stoccata', ['bianco', 'orca', 'gigante'], { ...MARE, fo: 22, fr: 20 }),
  a('lontra', 'Lontra gigante', 6, 'dolce', 78, 12, 572, 50, 114, 7, 'coda', 'famiglia', ['coccodrillo', 'orca', 'bianco'], { apn: 40, terra: .85, fo: 14, fr: 20, sal: 40 }, 'Vive in famiglie molto unite, di solito da tre a otto lontre.'),
  a('bianco', 'Squalo bianco', 7, 'mare', 128, 17, 858, 79, 122, 4.4, 'pesce', 'sotto', [], { ...MARE, fo: 22, fr: 30, dol: 16 }),
  a('orca', 'Orca', 7, 'ghiaccio', 132, 19, 875, 76, 120, 4.6, 'coda', 'lancio', [], { apn: 60, fo: 26, dol: 16 }, 'È stata vista lanciare in aria una foca con un colpo di coda.'),
  a('capodoglio', 'Capodoglio', 7, 'abisso', 160, 23, 965, 67, 108, 3.2, 'coda', 'clic', [], { apn: 100, dol: 12, buio: 1 }, 'Trova le prede con gli schiocchi. Un’immersione può durare più di mezz’ora.'),
  a('gigante', 'Calamaro gigante', 7, 'abisso', 150, 15, 850, 73, 116, 5, 'getto', 'braccia', [], { fuo: 8, su: 16, dol: 9, buio: 1 }),
  a('balena', 'Balena azzurra', 7, 'mare', 172, 24, 1195, 65, 108, 3, 'coda', 'aspira', [], { apn: 80, fo: 26, dol: 14 }, 'Apre la bocca, si riempie d’acqua e la spinge fuori dai fanoni: il krill resta dentro.'),
  a('coccodrillo', 'Coccodrillo marino', 7, 'dolce', 130, 15, 870, 75, 110, 5, 'biscia', 'giro', [], { apn: 60, terra: .7, fo: 14, fr: 14, sal: 60 }),
];
export const ANIMALI = Object.fromEntries(L.map(x => [x.id, x])), ELENCO = L;
export const PARTENZE = ['pagliaccio', 'spinarello', 'krill'];
export const PARTENZE_PERLE = ['palla', 'calamaro', 'nautilo'];
// le due squadre difendono perle nel mare caldo: restano fuori gli animali di fiume e di ghiaccio
export const PERLE_SI = new Set(['palla', 'calamaro', 'nautilo', 'murena', 'razza', 'pescatrice', 'gabbiano', 'barracuda', 'tartaruga', 'vipera', 'polpo', 'martello', 'spada', 'bianco', 'capodoglio', 'gigante', 'balena']);
// tipo: colpo (serve qualcuno davanti), zona (tutto attorno), difesa, nascondi, aiuto
export const ABILITA = {
  anemone: { n: 'Anemone', t: 'nascondi', d: 'Corre all’anemone più vicino: lì dentro guarisce, e gli altri si pungono.' }, spine: { n: 'Spine', t: 'difesa', d: 'Alza le spine: chi lo morde si fa male.' }, muta: { n: 'Muta', t: 'nascondi', d: 'Lascia il guscio vuoto come esca e sparisce per un momento.' },
  chele: { n: 'Chele', t: 'colpo', p: 34, d: 'Afferra chi ha davanti e lo tiene stretto.' }, tentacoli: { n: 'Tentacoli', t: 'zona', p: 40, d: 'Allunga i tentacoli: chi li tocca si punge e rallenta.' }, aggrappa: { n: 'Aggrappati', t: 'nascondi', d: 'Fra le piante si tiene con la coda: non si vede, guarisce e aspira il cibo. Finisce quando ti muovi.' }, lingua: { n: 'Lingua', t: 'colpo', p: 84, d: 'Prende da lontano e tira a sé.' },
  gonfia: { n: 'Gonfiati', t: 'difesa', d: 'Quasi fermo, ma chi lo tocca si punge e resta avvelenato.' }, inchiostro: { n: 'Inchiostro', t: 'nascondi', d: 'Una nuvola nera, e via all’indietro: lì dentro non si vede niente.' }, picchiata: { n: 'Picchiata', t: 'colpo', p: 150, d: 'Dal cielo si tuffa dritto e stordisce chi colpisce.' }, guscio: { n: 'Nel guscio', t: 'difesa', d: 'Si chiude: per un po’ quasi niente gli fa male.' },
  mascella: { n: 'Mascella', t: 'colpo', p: 70, d: 'Scatta e trattiene. Da un nascondiglio fa molto più male.' }, porta: { n: 'Porta via', t: 'colpo', p: 66, d: 'Afferra e può portare la preda in volo.' }, sabbia: { n: 'Sotto la sabbia', t: 'nascondi', d: 'Vicino al fondo si copre: non si vede, e punge chi ci passa sopra. Finisce quando ti muovi.' }, partenza: { n: 'Partenza', t: 'colpo', p: 130, d: 'Un balzo in avanti: se eri fermo il morso è più che doppio.' }, esca: { n: 'Esca', t: 'aiuto', d: 'Accende la luce: il cibo e i pesci piccoli si avvicinano. Il primo morso è doppio.' },
  raffica: { n: 'Raffica', t: 'aiuto', p: 60, d: 'Per due secondi morde a ripetizione.' }, corazza: { n: 'Corazza', t: 'difesa', d: 'Il guscio ferma quasi tutto, e intanto si nuota.' }, bolle: { n: 'Bolle', t: 'aiuto', p: 190, d: 'Una scia di bolle: molto più veloce per quattro secondi.' }, scossa: { n: 'Scossa', t: 'zona', p: 84, d: 'Una scarica tutt’attorno: fa male e blocca.' }, trappola: { n: 'Zanne', t: 'colpo', p: 84, d: 'Scatta e chiude la preda fra le zanne.' },
  mimetismo: { n: 'Mimetismo', t: 'nascondi', d: 'Prende il colore di ciò che ha attorno. Il primo morso trattiene con le ventose.' }, fiuto: { n: 'Fiuto', t: 'aiuto', p: 170, d: 'Sente chi si nasconde. Il morso dopo blocca la preda sul posto.' }, strattone: { n: 'Strattone', t: 'colpo', p: 96, d: 'Afferra, scuote e scaglia via.' }, stoccata: { n: 'Stoccata', t: 'colpo', p: 190, d: 'Una corsa dritta che trapassa chiunque sia sulla strada.' }, famiglia: { n: 'Famiglia', t: 'aiuto', p: 150, d: 'Arrivano due lontre e mordono con te.' },
  sotto: { n: 'Da sotto', t: 'colpo', p: 150, d: 'Una carica. Se sale dal basso fa molto più male, e salta fuori dall’acqua.' }, lancio: { n: 'Lancio', t: 'colpo', p: 130, d: 'Afferra e scaglia via con la coda: chi vola resta stordito.' }, clic: { n: 'Schiocco', t: 'zona', p: 200, d: 'Un’onda sonora che stordisce e spinge via tutti.' }, braccia: { n: 'Braccia', t: 'colpo', p: 180, d: 'Due braccia lunghissime prendono da lontano e tirano a sé.' }, aspira: { n: 'Boccata', t: 'zona', p: 190, d: 'Apre la bocca e aspira tutto quello che ha davanti.' }, giro: { n: 'Avvitamento', t: 'colpo', p: 100, d: 'Afferra e gira su sé stesso. Funziona anche a riva.' },
};
