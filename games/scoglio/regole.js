// Le regole del confronto, senza disegno: così si provano tutte le spiegazioni possibili con node.
// Una spiegazione è un pezzo per ogni casella. Un foglio rosso è una condizione: se è falsa, la spiegazione cade.
// di(p) dice quali caselle quel foglio tocca: il disegno tira lì il filo. Una casella vuota non si può proporre.
const F4 = ['ilaria', 'berta', 'tobia', 'nunzio'], F6 = ['ilaria', 'berta', 'tobia', 'nunzio', 'corrado', 'ottilia'];
const FUORI = ['cisterna', 'darsena'], ORE = [21, 22, 23, 24, 25, 26, 27];
const no = (k, ...v) => p => !v.includes(p[k]), R = (ok, ...di) => ({ ok, di });
export const CASI = {
  torta: {
    caselle: { chi: F4, dove: ['porta', 'finestrino', 'botola'], cosa: ['chiave', 'retino', 'mani'] },
    // quello che non può succedere comunque, prima ancora dei fogli: non costa candela
    assurdo: p => p.cosa === 'chiave' && p.dove !== 'porta' ? 'chiave' : ''
  },
  tetto: { caselle: { dove: ['torretta', 'cucina', 'infermeria', ...FUORI], ora: ORE, come: ['gambe', 'spalla', 'corda'], porta: ['corrado', 'altri', 'filo'] } },
  darsena: {
    caselle: { chi: ['ilaria', 'berta', 'tobia', 'ottilia', 'nunzio'], dove: ['argano', 'scogliera', 'sentiero', 'darsena', 'mare'], cosa: ['cassa', 'pietra', 'remo'], ora: ORE },
    assurdo: p => p.cosa === 'remo' && !['darsena', 'mare'].includes(p.dove) ? 'remo' : p.cosa === 'cassa' && p.dove !== 'argano' ? 'cassa' : p.cosa === 'pietra' && p.dove === 'argano' ? 'pietra' : ''
  },
  mani: { caselle: { tazze: F6, messaggio: F6, acqua: F6, cassa: F6 } }
};
// scena della storia → caso, fogli nell'ordine in cui la scena li mostra (n = numero di riga rossa in quella scena), dove porta ogni esito
export const PROVE = {
  regole: { caso: 'torta', fogli: [R(no('dove', 'porta'), 'dove'), R(p => p.dove !== 'finestrino' || p.cosa === 'retino', 'cosa'), R(p => p.dove !== 'botola' && p.chi !== 'berta', 'dove', 'chi'), R(no('chi', 'nunzio', 'ilaria'), 'chi')], va: () => 'torta_ok', perde: 'torta_no' },
  e1: { caso: 'tetto', fogli: [R(no('porta', 'altri'), 'porta'), R(no('dove', 'cucina', 'cisterna'), 'dove'), R(p => p.ora >= 24, 'ora')], va: () => 'e1b', perde: 'e1_no' },
  e1b: { caso: 'tetto', prima: 'e1', fogli: [R(no('dove', ...FUORI), 'dove'), R(p => p.come === 'gambe' && p.dove !== 'torretta', 'come', 'dove'), R(no('porta', 'filo'), 'porta'), R(p => p.ora <= 24, 'ora')], va: () => 'e1_ok', perde: 'e1_no' },
  e2: { caso: 'darsena', fogli: [R(p => p.chi === 'nunzio' ? p.dove === 'darsena' : !['sentiero', 'darsena', 'mare'].includes(p.dove), 'dove', 'chi'), R(p => p.cosa === 'cassa', 'cosa'), R(p => p.ora >= 22, 'ora')], va: () => 'e2b', perde: 'e2_no' },
  e2b: { caso: 'darsena', prima: 'e2', fogli: [R(() => true, 'cosa'), R(p => p.cosa !== 'cassa' || p.ora < 23, 'ora'), R(no('chi', 'ottilia'), 'chi'), R(no('chi', 'berta', 'tobia'), 'chi')], va: p => ({ ilaria: 'e2_ila', tobia: 'e2_tob', berta: 'e2_ber' })[p.chi], perde: 'e2_no' },
  e3: { caso: 'mani', fogli: [R(no('messaggio', 'ottilia'), 'messaggio'), R(no('messaggio', 'corrado', 'nunzio'), 'messaggio'), R(p => !['corrado', 'ottilia', 'nunzio'].includes(p.acqua) && p.tazze !== 'nunzio', 'acqua', 'tazze'), R(no('cassa', 'corrado', 'nunzio', 'ottilia'), 'cassa')], va: () => 'e3b', perde: 'mare' },
  e3b: {
    caso: 'mani', prima: 'e3', fogli: [R(p => p.tazze === 'tobia', 'tazze'), R(no('tazze', 'ottilia', 'corrado'), 'tazze'), R(no('acqua', 'tobia', 'berta'), 'acqua'), R(no('messaggio', 'berta', 'tobia'), 'messaggio'), R(no('cassa', 'berta', 'tobia'), 'cassa')],
    va: p => p.cassa === 'tobia' ? 'f_tob' : p.cassa === 'berta' ? 'f_ber' : p.tazze === 'tobia' && p.messaggio === 'ilaria' ? 'verita' : 'f_buco', perde: 'mare'
  }
};
// Una riga vale se i segni della storia lo dicono: "a & !b" (stesso significato di vale() del motore, ripetuto qui per provare senza motore)
const c0 = (c, f) => !c || c.split('&').every(x => { x = x.trim(); return x[0] === '!' ? !f[x.slice(1)] : !!f[x]; });
// i fogli in vista in una scena: { ok, di, riga }; righe(scena) dà le righe della storia
export function inVista(scena, righe, f, vale = c0) {
  const P = PROVE[scena], O = P.prima ? inVista(P.prima, righe, f, vale) : []; let n = 0;
  for (const x of righe(scena)) if (/^rosso/.test(x.chi || '')) { const q = P.fogli[n++]; if (vale(x.c, f)) O.push({ ...q, riga: x, nuovo: !!P.prima, scena }); } return O;
}
export const piena = (scena, p) => Object.keys(CASI[PROVE[scena].caso].caselle).every(k => p[k] !== undefined);
export const assurdo = (scena, p) => CASI[PROVE[scena].caso].assurdo?.(p) || '';
// indici dei fogli che la spiegazione contraddice
export const contro = (fogli, p) => fogli.flatMap((x, i) => x.ok(p) ? [] : [i]);
export const tutte = scena => Object.entries(CASI[PROVE[scena].caso].caselle).reduce((A, [k, v]) => A.flatMap(p => v.map(x => ({ ...p, [k]: x }))), [{}]);
// quante candele all'inizio: chi ha perso prima ne ha una di meno
export const candele = (scena, f) => PROVE[scena].caso === 'darsena' ? f.patto ? 3 : 2 : PROVE[scena].caso === 'mani' ? f.mare2 ? 2 : 3 : 3;
