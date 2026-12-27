// Tutti i testi, per chi li tradurrà: brani, risposte agli oggetti, nomi. In italiano la frase scritta qui è anche la chiave per js/lingue.js.
// Una riga senza sigla la dice Ettore; «_:» è la didascalia; per le altre sigle vedi js/avventura.js.
import museo from './testi/museo.js'; import treno from './testi/treno.js'; import citta from './testi/citta.js'; import strade from './testi/strade.js'; import valle from './testi/valle.js'; import tempio from './testi/tempio.js'; import sguardi from './testi/sguardi.js'; import comuni from './testi/comuni.js'; import varie from './testi/varie.js'; import risposte from './testi/reazioni.js';
import { leggiReazioni } from '../../js/avventura.js';
import * as N0 from './testi/nomi.js';
export const nomi = { ...N0 };
const curva = t => t.replace(/'/g, '’');
export const testi = [museo, treno, citta, strade, valle, tempio, sguardi, comuni, varie].map(curva);
// a ogni persona si completano gli oggetti senza risposta loro, con le sue frasi di riserva a turno
const R = {}, conta = {}; let chi; const righe = curva(risposte).split('\n').map(r => { if (r.startsWith('## ')) chi = r.slice(3); return r.replace(/^altro(?=[(:])/, () => 'altro_' + (conta[chi] = (conta[chi] || 0) + 1)); }).join('\n');
for (const [p, L] of Object.entries(leggiReazioni(righe))) { let i = 0; R[p] = { ...L }; for (const o of Object.keys(nomi.OGGETTI)) if (!L[o] && conta[p]) R[p][o] = L[`altro_${i++ % conta[p] + 1}`]; }
// il motore fa parlare chi gioca al posto della compagna: qui invece Amina risponde da sola
for (const L of Object.values(R.amina)) for (const x of L) x[0] ||= 'amina';
export const reazioni = R;
