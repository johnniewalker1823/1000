// Scacchi giapponesi: scuola, partite, problemi, due persone. Regole in motore.js; ricerca, tavolo e filo dei calcoli in games/xiangqi, comuni ai due giochi.
import { Banco } from '../xiangqi/banco.js';
import { R } from './regole.js';
import * as dis from './disegni.js';
import { chiedi, smetti } from './lavoro.js';
Object.assign(R, { dis, chiedi, smetti });
export default class extends Banco {
  get R() { return R; }
}
