// Scacchi cinesi: scuola, partite, problemi, due persone. Regole in motore.js, ricerca in ricerca.js, tavolo comune in banco.js, lezioni in lezioni.js.
import { Banco } from './banco.js';
import { R } from './regole.js';
import * as dis from './disegni.js';
import { chiedi, smetti } from './lavoro.js';
import { CAN } from './motore.js';
Object.assign(R, { dis, chiedi, smetti });
export default class extends Banco {
  get R() { return R; }
  // il cannone che prende vola sopra l'affusto
  salta(p, f, t, x) { return Math.abs(p) === CAN && x; }
}
