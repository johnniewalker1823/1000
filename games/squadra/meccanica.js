// Le prove della serie: che cosa si tocca in ogni luogo, quale prova smentisce quale frase, le domande della lavagna, gli esiti. Niente disegno qui: lo usa anche prova.mjs.
// t: luogo (si guarda tutto) · dito (si indica una cosa) · voce (interrogatorio) · lavagna (ricostruzione) · fine (puntata finita)
const L = {
  sala1: { a: [500, 405], b: [330, 560], c: [680, 590], d: [315, 250], e: [690, 330], f: [500, 215] },
  park: { a: [690, 200], b: [330, 440], c: [500, 640], d: [310, 235], e: [675, 500] },
  ag: { a: [320, 225], b: [590, 455], c: [340, 590], d: [690, 610], e: [440, 440], f: [690, 300] },
  rin: { a: [330, 275], b: [430, 600], c: [570, 618], d: [705, 515], e: [520, 240] },
  st: { a: [565, 545], b: [340, 210], c: [420, 580], d: [690, 512], e: [680, 215], f: [500, 412], g: [332, 676] },
  mac: { a: [500, 400], b: [700, 545], c: [310, 545], d: [660, 190], e: [330, 330], f: [470, 180] },
  arc: { a: [310, 400], b: [540, 380], c: [690, 175], d: [480, 180], e: [650, 620] },
  gala: { a: [500, 560], b: [330, 420], c: [690, 440], d: [560, 330], e: [320, 210] },
  scalo: { a: [340, 590], b: [440, 590], c: [540, 590], d: [640, 590], e: [690, 230] },
  mappa2: { a: [650, 330], b: [330, 250], c: [345, 540], d: [560, 560] },
  mappa6: { a: [600, 610], b: [440, 490], c: [340, 250], d: [650, 330] }
};
const giro = (id, l, luogo, lettere, dito) => { const P = {}; for (const k of lettere) P[`${id}_${k}`] = l[k]; return { t: dito ? 'dito' : 'luogo', luogo, P }; };
export const MEC = {
  p1_sala: giro('p1_sala', L.sala1, 'specchi', 'abcdef'), p1_dito: { t: 'dito', luogo: 'specchi', q: 'Che cosa manca, in questa sala?', P: { p1_dito_a: L.sala1.a, p1_dito_b: L.sala1.b, p1_fiori: L.sala1.c, p1_dito_d: L.sala1.d, p1_dito_e: L.sala1.e, p1_dito_f: L.sala1.f }, ok: 'p1_fiori' },
  p1_mir: { t: 'voce', chi: 'mirella', S: { 1: ['p1scal'] }, ok: 'p1_mir_ok', no: 'p1_mir_no' },
  p1_dirt: { t: 'voce', chi: 'lanza', S: { 2: ['p1busta', 'p1verde'] }, ok: 'p1_dirt_ok', no: 'p1_dirt_no' },
  p1_r1: { t: 'lavagna', q: 'Come hanno aperto la vetrina?', F: ['🔑', 'chiaveverde', 'grimaldello', 'aperto'], ok: 'p1_r2' }, p1_r2q: { t: 'lavagna', q: 'Chi ha spento la luce alle 22:10?', F: ['timer', '@brandi', 'temporale', 'ombra'], ok: 'p1_r3' }, p1_r3q: { t: 'lavagna', q: 'Dov’è finita la collana?', F: ['fiori', 'arco', 'finestra', 'aperto'], ok: 'p1_r4' }, p1_chi: { t: 'lavagna', q: 'Chi ha rubato la Stella del porto?', F: ['@lanza', '@brandi', '@orsi', '@mirella'], ok: 'p1_vero' },
  p1_f: { t: 'fine', k: 'k1' },

  p2_park: giro('p2_park', L.park, 'parcheggio', 'abcde'), p2_dito: { t: 'dito', luogo: 'parcheggio', q: 'Che cosa dice che Bianca era tranquilla?', P: { p2_dito_a: L.park.a, p2_calma: L.park.b, p2_dito_c: L.park.c, p2_dito_d: L.park.d, p2_dito_e: L.park.e }, ok: 'p2_calma' },
  p2_leo: { t: 'voce', chi: 'leo', S: { 2: ['p2multa'] }, ok: 'p2_leo_ok', no: 'p2_leo_no' }, p2_fau: { t: 'voce', chi: 'fausto', S: { 2: ['p2fax'] }, ok: 'p2_fau_ok', no: 'p2_fau_no' },
  p2_mappa: { t: 'dito', luogo: 'mappa', q: 'Dove tengono Bianca?', P: { p2_blitz: L.mappa2.a, p2_map_b: L.mappa2.b, p2_map_c: L.mappa2.c, p2_map_d: L.mappa2.d }, ok: 'p2_blitz' },
  p2_r1: { t: 'lavagna', q: 'Perché Nevio non c’era, alle quattro?', F: ['📞', 'gente', 'telefonino', 'orario'], ok: 'p2_r2' }, p2_r2q: { t: 'lavagna', q: 'A che cosa serviva il rapimento?', F: ['nave', 'anello', 'soldi', 'pugno'], ok: 'p2_r3' }, p2_r3q: { t: 'lavagna', q: 'Quale foglio non doveva esistere, prima del rapimento?', F: ['fax', 'telefonino', 'multa', 'aereo'], ok: 'p2_r4' }, p2_chi: { t: 'lavagna', q: 'Chi ha organizzato il rapimento?', F: ['@fausto', '@nevio', '@leo', '@carla'], ok: 'p2_vero' },
  p2_f: { t: 'fine', k: 'k2' },

  p3_ag: giro('p3_ag', L.ag, 'agenzia', 'abcdef'), p3_dito: { t: 'dito', luogo: 'agenzia', q: 'Che cosa dice che il direttore qui non ha mai lavorato?', P: { p3_dito_a: L.ag.a, p3_dito_b: L.ag.b, p3_dito_c: L.ag.c, p3_dito_d: L.ag.d, p3_vuota: L.ag.e, p3_dito_f: L.ag.f }, ok: 'p3_vuota' },
  p3_noe: { t: 'voce', chi: 'noemi', S: { 3: ['p3foto', 'p3sedia'] }, ok: 'p3_noe_ok', no: 'p3_noe_no' }, p3_rin: giro('p3_rin', L.rin, 'casaRin', 'abcde'),
  p3_r1: { t: 'lavagna', q: 'Chi era Alvise Contarini?', F: ['cornice', 'aereo', '@nava', 'ombra'], ok: 'p3_r2' }, p3_r2q: { t: 'lavagna', q: 'Perché undici persone prudenti si sono fidate?', F: ['contratto', 'soldi', 'disegno', '📻'], ok: 'p3_r3' }, p3_r3q: { t: 'lavagna', q: 'Da dove telefonava la voce?', F: ['pendola', 'poltrona', 'bocce', 'disegno'], ok: 'p3_r4' }, p3_chi: { t: 'lavagna', q: 'Chi ha inventato Casa Serena?', F: ['@noemi', '@brusa', '@rinaldi', '@nava'], ok: 'p3_vero' },
  p3_fin: { t: 'voce', chi: 'rinaldi', S: { 1: ['p3tras', 'p3cont', 'p3ines'] }, ok: 'p3_fin_ok', no: 'p3_fin_no' }, p3_f: { t: 'fine', k: 'k3' },

  p4_st: giro('p4_st', L.st, 'studioNava', 'abcdefg'), p4_dito: { t: 'dito', luogo: 'studioNava', q: 'Che cosa è stato messo nel posto sbagliato?', P: { p4_polso: L.st.a, p4_dito_b: L.st.b, p4_dito_c: L.st.c, p4_dito_d: L.st.d, p4_dito_e: L.st.e, p4_dito_f: L.st.f, p4_dito_g: L.st.g }, ok: 'p4_polso' },
  p4_car: { t: 'voce', chi: 'carraro', S: { 1: ['p4agenda'] }, ok: 'p4_car_ok', no: 'p4_car_no' }, p4_lor: { t: 'voce', chi: 'loredana', S: { 2: ['p4bigl'] }, ok: 'p4_lor_ok', no: 'p4_lor_no' },
  p4_r1: { t: 'lavagna', q: 'A che ora è morto Piero Nava?', F: ['🍕', 'orologio', 'corriera', 'luna'], ok: 'p4_r2' }, p4_r2q: { t: 'lavagna', q: 'Perché l’orologio segna le 21:40?', F: ['mano', 'orologio', 'orologio', 'orologio'], ok: 'p4_r3' }, p4_r3q: { t: 'lavagna', q: 'Che cosa cercava l’assassino?', F: ['disegno', 'soldi', 'biglietto', 'coppa'], ok: 'p4_r4' }, p4_chi: { t: 'lavagna', q: 'Chi ha ucciso Piero Nava?', F: ['@loredana', '@carraro', '@irene', '@testa'], ok: 'p4_vero' },
  p4_fin: { t: 'voce', chi: 'testa', S: { 3: ['p4pizza', 'p4penna'] }, ok: 'p4_fin_ok', no: 'p4_fin_no' }, p4_f: { t: 'fine', k: 'k4' },

  p5_mac: giro('p5_mac', L.mac, 'macchine', 'abcdef'), p5_dito: { t: 'dito', luogo: 'macchine', q: 'Che cosa non avrebbe mai fatto uno di casa?', P: { p5_dito_a: L.mac.a, p5_dito_b: L.mac.b, p5_staffa: L.mac.c, p5_dito_d: L.mac.d, p5_dito_e: L.mac.e, p5_dito_f: L.mac.f }, ok: 'p5_staffa' },
  p5_loi: { t: 'voce', chi: 'loi', S: { 0: ['p5smar'] }, ok: 'p5_loi_ok', no: 'p5_loi_no' },
  p5_r1: { t: 'lavagna', q: 'Perché ha cercato la valvola a sinistra?', F: ['disegno', '🔦', 'ombra', 'aperto'], ok: 'p5_r2' }, p5_r2q: { t: 'lavagna', q: 'Come faceva a entrare?', F: ['tesserino', '@loi', '🛶', '🔑'], ok: 'p5_r3' }, p5_r3q: { t: 'lavagna', q: 'A che cosa servono gli incidenti?', F: ['nave', 'soldi', 'motore', 'gente'], ok: 'p5_r4' }, p5_chi: { t: 'lavagna', q: 'Chi sabota la Costanza?', F: ['@loi', '@nardi', '@vidal', '@pane'], ok: 'p5_vero' },
  p5_fin: { t: 'voce', chi: 'nardi', S: { 0: ['p5verde'], 2: ['p5verde'] }, ok: 'p5_fin_ok', no: 'p5_fin_no' },
  p5_sost: { t: 'dito', luogo: 'scalo', q: 'Quale sostegno apriamo?', P: { p5_sos_a: L.scalo.a, p5_sos_b: L.scalo.b, p5_varo: L.scalo.c, p5_sos_d: L.scalo.d, p5_sos_e: L.scalo.e }, ok: 'p5_varo' }, p5_f: { t: 'fine', k: 'k5' },

  p6_arc: giro('p6_arc', L.arc, 'archivio', 'abcde'), p6_ren: { t: 'voce', chi: 'renzi', S: { 1: ['p6turni'] }, ok: 'p6_ren_ok', no: 'p6_ren_no' },
  p6_chi: { t: 'lavagna', q: 'Chi avvisa Valenti?', F: ['@galli', '@renzi', '@tosi', '@sami'], ok: 'p6_tosa' },
  p6_tos: { t: 'voce', chi: 'tosi', S: { 1: ['p6tele'], 2: ['p6cent', 'p6tele'] }, ok: 'p6_tos_ok', no: 'p6_tos_no' },
  p6_mappa: { t: 'dito', luogo: 'mappa6', q: 'Dove hanno portato il registro?', P: { p6_map_b: L.mappa6.a, p6_gala: L.mappa6.b, p6_map_c: L.mappa6.c, p6_map_d: L.mappa6.d }, ok: 'p6_gala' },
  p6_dito: { t: 'dito', luogo: 'gala', q: 'Dove tutti guardano e nessuno vede?', P: { p6_reg: L.gala.a, p6_dito_b: L.gala.b, p6_dito_c: L.gala.c, p6_dito_d: L.gala.d, p6_dito_e: L.gala.e }, ok: 'p6_reg' },
  // cinque bugie, ognuna con la sua prova: le prove ci sono solo se il caso è stato chiuso bene
  p6_val: { t: 'voce', chi: 'valenti', S: { 0: ['p6f1'], 1: ['p6f2'], 2: ['p6f3'], 3: ['p6f4'], 4: ['p6f5'] }, oks: ['p6_ok1', 'p6_ok2', 'p6_ok3', 'p6_ok4', 'p6_ok5'], no: 'p6_val_no', esci: 'p6_poco' }
};
export const MAX = 5; // errori permessi: al quinto il capo chiude il caso
// dove porta una prova mostrata contro una frase
export const smentita = (id, i, ind) => { const m = MEC[id], giusto = (m.S[i] || []).includes(ind); return giusto ? (m.oks ? m.oks[i] : m.ok) : m.no; };
export const PUNTATE = [
  { id: 'p1', t: 'La Stella del porto', s: 'Un furto al buio', l: 'specchi', ora: 'notte', chi: ['valenti', 'orsi', 'mirella', 'brandi', 'lanza', 'berto', 'sami', 'galli', 'tosi'] },
  { id: 'p2', t: 'Sei ore', s: 'Un rapimento', l: 'parcheggio', ora: 'sera', chi: ['bianca', 'renato', 'fausto', 'carla', 'nevio', 'leo', 'assunta', 'sami', 'renzi', 'tosi', 'galli'] },
  { id: 'p3', t: 'Interno 7', s: 'Una truffa', l: 'agenzia', ora: 'giorno', chi: ['ines', 'noemi', 'rinaldi', 'brusa', 'corsi', 'nava', 'gina', 'sami', 'galli'] },
  { id: 'p4', t: 'Due volte', s: 'Un delitto', l: 'studioNava', ora: 'giorno', chi: ['irene', 'loredana', 'testa', 'carraro', 'teo', 'penna', 'gina', 'sami', 'tosi', 'galli'] },
  { id: 'p5', t: 'Il varo', s: 'Un sabotaggio', l: 'scalo', ora: 'giorno', chi: ['renato', 'loi', 'vidal', 'pane', 'nardi', 'samira', 'sami', 'renzi'] },
  { id: 'p6', t: 'Levante', s: 'La resa dei conti', l: 'gala', ora: 'sera', chi: ['valenti', 'ferrante', 'tosi', 'renzi', 'sami', 'galli'] }
];
