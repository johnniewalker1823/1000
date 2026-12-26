// Tutti i testi, per chi li tradurrà: brani, risposte agli oggetti, nomi. In italiano la frase scritta qui è anche la chiave per js/lingue.js.
// Una riga senza sigla la racconta il conte; «c:» è il conte che parla; per le altre sigle vedi js/avventura.js.
import notti from './testi/notti.js'; import castello from './testi/castello.js'; import paese from './testi/paese.js'; import fuori from './testi/fuori.js'; import finali from './testi/finali.js'; import sguardi from './testi/sguardi.js'; import comuni from './testi/comuni.js'; import risposte from './testi/reazioni.js';
import { leggiReazioni } from '../../js/avventura.js';
import * as N0 from './testi/nomi.js';
export const nomi = { ...N0 };
const curva = t => t.replace(/'/g, '’');
const racconta = t => curva(t).split('\n').map(r => !r.trim() || /^(##|>|\[|--$)/.test(r) || /^[a-z0-9_]+(\([a-z]+\))?:\s/.test(r) ? r : '_: ' + r).join('\n');
export const testi = [notti, castello, paese, fuori, finali, sguardi, comuni].map(racconta);
// a ogni persona si completano le cose e le dicerie senza risposta loro, con le sue frasi di riserva a turno
const R = {}, conta = {}; let chi; const righe = curva(risposte).split('\n').map(r => { if (r.startsWith('## ')) chi = r.slice(3); return r.replace(/^(altro|altre)(?=[(:])/, m => { const k = chi + m; conta[k] = (conta[k] || 0) + 1; return m + '_' + conta[k]; }); }).join('\n');
const lette = leggiReazioni(righe); for (const [p, L] of Object.entries(lette)) { R[p] = { ...L }; let i = 0; for (const o of Object.keys(nomi.OGGETTI)) if (!L[o]) { const f = o.startsWith('v_') ? 'altre' : 'altro', n = conta[p + f]; R[p][o] = L[`${f}_${i++ % n + 1}`]; } } R.florian_c = R.florian;
export const reazioni = R;
