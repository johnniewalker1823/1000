// Le storie, nell'ordine delle locandine.
import comune from './testi/comune.js';
import momenti from './testi/momenti.js';
import * as cose from './cose.js';
import * as PN from './disegno/pennello.js';
import { componi } from './motore.js';
import A1 from './storie/rapina.js'; import T1 from './testi/rapina.js'; import P1 from './gente/rapina.js'; import S1 from './scene/rapina.js'; import O1 from './cose/rapina.js';
import A2 from './storie/delitto.js'; import T2 from './testi/delitto.js'; import P2 from './gente/delitto.js'; import S2 from './scene/delitto.js'; import O2 from './cose/delitto.js';
import A3 from './storie/duello.js'; import T3 from './testi/duello.js'; import P3 from './gente/duello.js'; import S3 from './scene/duello.js'; import O3 from './cose/duello.js';
import A4 from './storie/nave.js'; import T4 from './testi/nave.js'; import P4 from './gente/nave.js'; import S4 from './scene/nave.js'; import O4 from './cose/nave.js';
import A5 from './storie/torre.js'; import T5 from './testi/torre.js'; import P5 from './gente/torre.js'; import S5 from './scene/torre.js'; import O5 from './cose/torre.js';
import A6 from './storie/pirati.js'; import T6 from './testi/pirati.js'; import P6 from './gente/pirati.js'; import S6 from './scene/pirati.js'; import O6 from './cose/pirati.js';
const s = (A, testo, gente, scene, disegni) => ({ A, testo, gente, scene, disegni });
export const STORIE = [s(A1, T1, P1, S1, O1), s(A2, T2, P2, S2, O2), s(A3, T3, P3, S3, O3), s(A4, T4, P4, S4, O4), s(A5, T5, P5, S5, O5), s(A6, T6, P6, S6, O6)];
const fatti = {}; export const gioco = S => fatti[S.A.id] ||= componi(comune + momenti + S.testo, { inizio: S.A.inizio, io: S.A.io, vista: S.A.vista, mani: S.A.mani, senzaMappa: S.A.senzaMappa });
// prepara i pennelli, le persone, i luoghi e gli oggetti di una storia (una sola alla volta)
export const allestisci = S => { PN.mano(S.A.mano); S.gente(); S.scene(); cose.metti(S.disegni); };
