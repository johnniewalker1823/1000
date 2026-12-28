// Giostra in volo: luoghi, cavalcature, rivali. Solo numeri e parole, nessuna regola e nessun disegno.
export const L = 1120, ALTO = 500, FONDO = 474; // anello largo L; sotto FONDO si cade
// spinta = colpo d'ala, colpo = quanto spinge di lato, acc = guida ad ala aperta, vel = velocità massima, car = tempo per rialzare l'ala, plana = quanto pesa la planata (meno è più leggera), giu = discesa in planata, corsa = passo a terra, peso = chi rimbalza di più
export const CAV = {
  grifone: { n: 'Grifone', d: 'Equilibrato in tutto: colpo forte, svolta sicura.', spinta: 156, colpo: 50, acc: 235, vel: 235, car: .2, plana: .3, giu: 74, corsa: 150, peso: 1 },
  ippogrifo: { n: 'Ippogrifo', d: 'Ali svelte: colpi più piccoli ma più fitti. Negli urti rimbalza lontano.', spinta: 147, colpo: 48, acc: 265, vel: 228, car: .18, plana: .28, giu: 70, corsa: 165, peso: .75 },
  destriero: { n: 'Destriero alato', d: 'Il più veloce, in cielo e a terra. Per girarsi vuole spazio.', spinta: 156, colpo: 48, acc: 205, vel: 285, car: .2, plana: .3, giu: 75, corsa: 235, peso: 1.05 },
  gufo: { n: 'Gran gufo', d: 'Plana a lungo e non fa rumore: i rivali se ne accorgono tardi.', spinta: 155, colpo: 46, acc: 220, vel: 205, car: .2, plana: .19, giu: 50, corsa: 110, peso: .9 },
  drago: { n: 'Dragone', d: 'Un colpo d’ala enorme, ma lento a rialzarla. Negli urti sposta gli altri.', spinta: 186, colpo: 58, acc: 225, vel: 238, car: .24, plana: .32, giu: 77, corsa: 120, peso: 1.7 },
};
// rivali: k = quanto del volo base, stile = come pensa. sale = che cosa diventa se rimonta
const V = (kv, spinta = 150, car = .22, o = {}) => ({ spinta, colpo: 60 * kv, acc: 230 * kv, vel: 235 * kv, car, plana: .32, giu: 76, corsa: 130 * kv, peso: 1, ...o });
export const RIVALI = {
  novizio: { n: 'Novizio', d: 'Vola sempre alla stessa quota e non ti guarda.', stile: 'quota', pt: 500, sale: 'cacciatore', ...V(.6, 138, .36) },
  agguato: { n: 'Predone', d: 'Aspetta su un ripiano e si butta quando passi sotto.', stile: 'agguato', pt: 750, sale: 'cacciatore', ...V(.92, 146, .3) },
  cacciatore: { n: 'Cacciatore', d: 'Ti segue ovunque e cerca di starti sopra.', stile: 'insegue', pt: 750, sale: 'ombra', ...V(.8, 142, .33) },
  ariete: { n: 'Ariete', d: 'Sbuffa, abbassa la testa e carica dritto. Basta un colpo d’ala per scavalcarlo.', stile: 'ariete', pt: 1000, sale: 'ombra', ...V(.8, 146, .3, { peso: 1.6 }) },
  ombra: { n: 'Ombra', d: 'Veloce. Sale all’ultimo momento, quando pensi di averla presa.', stile: 'ombra', pt: 1500, sale: 'ombra', ...V(1.02, 152, .25) },
  campione: { n: 'Campione', d: 'Tre colpi: scudo, elmo, sella.', stile: 'insegue', pt: 3000, sale: 'ombra', ...V(.95, 150, .28, { peso: 1.3 }) },
};
// ripiani: x centro, y cima, w larghezza. crolla = assalto in cui sparisce; mx,my,tp = va e viene
const R = (x, y, w, o) => ({ x, y, w, ...o });
export const LUOGHI = {
  castello: { n: 'Castello di Altacorte', d: 'Il cortile dove si impara. Dal terzo assalto i ponti di legno bruciano.', stelle: 0, camp: ['Oddone di Valspina', 'insegue'], tinta: '#b63a3a',
    R: [R(560, 424, 420, { tipo: 'corte' }), R(175, 424, 350, { tipo: 'legno', crolla: 3 }), R(945, 424, 350, { tipo: 'legno', crolla: 3 }), R(560, 286, 190), R(190, 306, 170), R(930, 306, 170), R(375, 176, 150), R(745, 176, 150), R(0, 184, 130)],
    A: [['novizio', 'novizio'], ['novizio', 'novizio', 'novizio'], ['novizio', 'cacciatore', 'novizio', 'agguato'], ['cacciatore', 'novizio', 'agguato', 'cacciatore'], ['campione', 'novizio']] },
  lago: { n: 'Lago di Vetranera', d: 'Chi vola basso sull’acqua sveglia qualcosa. Se ti prende, batti le ali.', stelle: 1, camp: ['Iselda del Guado', 'agguato'], tinta: '#2c7fa8', serpente: 1,
    R: [R(560, 420, 230, { tipo: 'erba' }), R(120, 400, 170, { tipo: 'erba' }), R(990, 384, 150, { tipo: 'erba' }), R(330, 300, 160), R(790, 290, 180), R(30, 246, 150), R(560, 190, 170), R(250, 150, 120), R(900, 160, 130)],
    A: [['novizio', 'novizio', 'agguato'], ['cacciatore', 'novizio', 'novizio', 'agguato'], ['ariete', 'cacciatore', 'novizio', 'novizio'], ['cacciatore', 'cacciatore', 'agguato', 'agguato', 'ariete'], ['campione', 'agguato', 'cacciatore']] },
  passo: { n: 'Passo dei Venti', d: 'Le correnti portano in alto e di lato, chiunque ci entri.', stelle: 2, camp: ['Corvo di Rupenera', 'ariete'], tinta: '#5a8f6a',
    R: [R(280, 420, 260, { tipo: 'roccia' }), R(850, 420, 260, { tipo: 'roccia' }), R(560, 330, 130, { tipo: 'roccia' }), R(120, 290, 140, { tipo: 'roccia' }), R(1010, 280, 140, { tipo: 'roccia' }), R(400, 210, 130, { tipo: 'roccia' }), R(740, 200, 130, { tipo: 'roccia' }), R(0, 160, 120, { tipo: 'roccia' })],
    W: [{ x: 560, y: 60, w: 110, h: 250, fx: 0, fy: -330 }, { x: 0, y: 200, w: 120, h: 260, fx: 0, fy: -330 }, { x: 560, y: 0, w: 1120, h: 78, fx: 90, fy: 0 }],
    A: [['novizio', 'cacciatore', 'novizio'], ['ariete', 'novizio', 'cacciatore', 'novizio'], ['cacciatore', 'cacciatore', 'agguato', 'ariete'], ['ombra', 'cacciatore', 'novizio', 'ariete', 'agguato'], ['campione', 'ariete', 'cacciatore']] },
  rovine: { n: 'Rovine di Sassofermo', d: 'Soffitti bassi e statue che sputano fuoco. La striscia rossa avvisa prima.', stelle: 4, camp: ['Melisa Cenerina', 'agguato'], tinta: '#8a5fb0', fuoco: 'gargolla',
    R: [R(560, 426, 330, { tipo: 'rovina' }), R(90, 426, 240, { tipo: 'rovina' }), R(940, 400, 150, { tipo: 'rovina' }), R(300, 316, 190, { tipo: 'rovina' }), R(760, 300, 220, { tipo: 'rovina' }), R(1070, 274, 150, { tipo: 'rovina' }), R(520, 200, 210, { tipo: 'rovina' }), R(170, 180, 150, { tipo: 'rovina' }), R(900, 160, 180, { tipo: 'rovina' })],
    G: [{ x: 384, y: 298, d: 1 }, { x: 1004, y: 256, d: -1 }, { x: 235, y: 162, d: 1 }],
    A: [['agguato', 'agguato', 'novizio'], ['cacciatore', 'agguato', 'ariete', 'novizio'], ['ombra', 'agguato', 'cacciatore', 'agguato'], ['ombra', 'ariete', 'ariete', 'cacciatore', 'agguato'], ['campione', 'ombra', 'agguato']] },
  tempesta: { n: 'Scogli della Tempesta', d: 'Raffiche che spostano tutti e fulmini annunciati da una colonna chiara.', stelle: 6, camp: ['Fosco Tremaluna', 'ombra'], tinta: '#3d4fa0', fuoco: 'fulmine', raffiche: 1,
    R: [R(200, 410, 190, { tipo: 'roccia' }), R(620, 424, 170, { tipo: 'roccia' }), R(980, 400, 170, { tipo: 'roccia' }), R(410, 310, 150, { tipo: 'roccia' }), R(800, 290, 150, { tipo: 'roccia' }), R(60, 270, 150, { tipo: 'roccia' }), R(590, 190, 160, { tipo: 'roccia' }), R(280, 170, 120, { tipo: 'roccia' }), R(960, 170, 130, { tipo: 'roccia' })],
    A: [['cacciatore', 'novizio', 'novizio'], ['cacciatore', 'ariete', 'novizio', 'novizio'], ['ombra', 'cacciatore', 'novizio', 'agguato'], ['ombra', 'ariete', 'cacciatore', 'agguato'], ['campione', 'cacciatore', 'novizio']] },
  campo: { n: 'Campo del Re', d: 'Ripiani che si muovono e l’avversario più forte di tutti.', stelle: 8, camp: ['Re Aldemaro', 'ombra'], tinta: '#c08a1e',
    R: [R(560, 426, 260, { tipo: 'corte' }), R(110, 400, 170, { tipo: 'corte' }), R(1000, 400, 170, { tipo: 'corte' }), R(330, 300, 150, { tipo: 'pedana', my: 46, tp: 9 }), R(790, 300, 150, { tipo: 'pedana', my: -46, tp: 9 }), R(560, 210, 160, { tipo: 'pedana', mx: 120, tp: 12 }), R(40, 200, 150, { tipo: 'pedana', my: 34, tp: 11 })],
    A: [['cacciatore', 'ariete', 'novizio'], ['ombra', 'cacciatore', 'novizio', 'agguato'], ['ariete', 'ariete', 'cacciatore', 'agguato'], ['ombra', 'ombra', 'cacciatore', 'ariete'], ['campione', 'ombra', 'novizio']] },
};
// Quanto è duro ogni luogo a facile, medio e difficile: un numero solo per casella, da 0 (rivali lenti e distratti) a 1 (rapidi e precisi). Tarati con il dito simulato, vedi prova.mjs tara
export const FORZA = { castello: [.28, .37, .66], lago: [.39, .47, .77], passo: [.19, .28, .45], rovine: [.205, .23, .47], tempesta: [.05, .18, .3], campo: [.1, .205, .31] };
export const LIVELLI = [{ vite: 5 }, { vite: 4 }, { vite: 3 }];
// da forza ai numeri veri: a = a forza 0, b = a forza 1
// rit, err = ritardo e errore di quota dei rivali; vel = quanto vanno veloci; rimonta = secondi per raccogliere chi cade; attesa = prima della viverna; insieme = quanti in volo alla volta;
// grazia = di quanto si può stare sotto e pareggiare lo stesso; pausa = secondi fra un fuoco (o fulmine) e l'altro; avviso = quanto prima si vede; raffica = forza del vento
const SCALA = { rit: [.5, .08], err: [42, 3], vel: [.7, 1.14], rimonta: [14, 6], attesa: [54, 34], insieme: [2, 4.4], grazia: [22, 3], pausa: [11, 4], avviso: [1.7, 1.05], raffica: [90, 180] }, fatte = new Map();
export const numeri = (lv, forza) => { const f = Math.max(-.3, Math.min(1.3, forza)), k = lv * 1000 + Math.round(f * 100); let n = fatte.get(k); if (!n) { n = { ...LIVELLI[lv], scudi: f < .4 ? 2 : 3 }; for (const q in SCALA) n[q] = SCALA[q][0] + (SCALA[q][1] - SCALA[q][0]) * f; n.insieme = Math.max(2, Math.round(n.insieme)); n.grazia = Math.max(2, n.grazia); n.err = Math.max(0, n.err); n.rit = Math.max(.05, n.rit); fatte.set(k, n); } return n; };
