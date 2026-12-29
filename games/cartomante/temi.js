// Di che cosa parla una lettura (tema), e che cosa si può dire a chi domanda. Puro: si prova con node games/cartomante/prova.mjs.
import { lettura } from '../../js/taro/letture.js';
// tema → radici che lo fanno riconoscere nelle letture dei maestri
export const TEMI = {
  inizio: ['Un inizio', 'inizi comincia nascit origin creazion gravidanz radice principio invenzion germogl infanzia'],
  riuscita: ['Una riuscita', 'vittori success trionf riusc riesc compiment compiut superat vinti onor gloria sicuro esaudit perfett ricompens nobilt rinomanz vincitor realizz'],
  gioia: ['Una gioia', 'felicit gioia festa contentezz piacer allegri svago benessere banchett soddisfaz bellezz fecondit riposo abbondanz'],
  amore: ['Un legame', 'amor matrimoni unione attrazion spos innamorat concordi maternit legame tenerezz'],
  denaro: ['Il denaro', 'oro ricchezz denar eredit fortun guadagn somma profitt dono regalo prosperit beni opulenz utilit vantaggi'],
  aiuto: ['Un aiuto', 'appoggi protezion soccors amic onest buon consiglier fedel speranz provvidenz fede ideal societ compagni benevol generos'],
  prudenza: ['Prudenza', 'prudenz moderazion economi attes vigilanz giudizi cautel saggi saggezz temperanz equit giustizi riflession studio studios allievo pensier filosof equilibri'],
  forza: ['Forza', 'forza coraggi valor energi poter volont dominio sovran autorit comand audaci fermezz imprese militar conquist lavor mestier'],
  notizia: ['Una notizia', 'notizi letter messag messo messagger annunci dichiarazion arriv parol discors avviso propost invito rapidit trattativ conversazion postin'],
  cambio: ['Un cambiamento', 'cambi viaggi partenz trasform rinnovament strada cammin mutament sorpres imprevist trasloc destino novit forestier'],
  ostacolo: ['Un ostacolo', 'ostacol ritard rinvio intopp impediment noia fastidi prigion opposizion traversi incatenat stanchezz limite chiusur peso oppression ristrettezz inerzi difficil difficolt incompiut'],
  perdita: ['Una perdita', 'perdit rovin miseri cadut mort sconfitt fallisc fallimen fine distruzion spoliazion furto declino abbandon decaden nulla devastazion'],
  dolore: ['Un dolore', 'lacrim piant tristezz dolor lutto malatti vedovanz sofferenz solitudin allontanament affann disperazion malinconi paur ansia malessere sacrifici inquietudin separazion dispiacer terrore'],
  inganno: ['Un inganno', 'ingann tradiment tradit falsit menzogn nemic spia impostor illus truff imbrogli perfid calunni raggir nascost ipocrit intrigh malvagi tranell'],
  lite: ['Una lite', 'lite litig liti contes dissens colleri odio inimicizi rottur process guerra disunion tumult discordi sdegno violenz avversar'],
  dubbio: ['Un dubbio', 'incert indecision follia pazzi eccess estrem confusion distrazion instabil perplessit imbarazz dubbi debolezz sconsiderat ossession'],
  verita: ['Una verità', 'verità luce chiar chiarezz chiariment lealt sincer franchezz sapienz insegnament spiegazion ispirazion segret scopert acuta'],
  progetto: ['Un desiderio', 'desider vogli progett proposit passion inclinazion seduzion avvenir futur tentativ fantasi iniziativ'],
  radici: ['Casa e passato', 'casa famigli parent passato ricord patria citt dimor campagn domestic'],
};
// letture brevi o con una negazione, dove la prima parola non basta
const DA = {
  waite: 'M1 forza,dolore; M15r perdita,dubbio; M11r dubbio,forza; M9r dubbio,prudenza; b1r perdita; d11r perdita,notizia; s8 ostacolo,notizia; s1 forza,riuscita,dubbio,lite; b13 aiuto,radici,amore; b14 aiuto,radici,amore; b5 lite,denaro; M7 riuscita,aiuto,lite; b10r inganno,ostacolo; c3 gioia,riuscita; c14 aiuto; M0r dubbio; M12r lite,dolore; M14r lite; M17r dubbio,ostacolo; M19r gioia,riuscita; b3r gioia,riuscita; c13r inganno; c14r inganno; s1r perdita,lite; s2r inganno; s12r dubbio; d1r dubbio,denaro; d2r dubbio; d3r ostacolo,dubbio; d8r inganno; d12r ostacolo,dubbio',
  etteilla: 'M2 prudenza,gioia; b13 aiuto,radici; b14 aiuto,radici; c13r dubbio,inganno; b6 notizia,radici; c8 aiuto,amore; c13 aiuto; s8 ostacolo,dubbio; s9 prudenza,radici; s14 prudenza,aiuto; d6 cambio,notizia; d8 aiuto; d9 riuscita,verita; d13 denaro,aiuto; d14 denaro; M2r dubbio; M3r verita; M8r prudenza,lite; M12r notizia; M14r prudenza,radici; M18r verita; M19r progetto; M20r prudenza,verita; M21r radici,forza; b3r gioia,riuscita; c4r aiuto,notizia; c14r inganno; s3r dubbio; s9r inganno; s12r dubbio; d5r perdita,dubbio; d6r lite,inganno; d8r denaro,progetto; d10r denaro,dubbio; d11r perdita,denaro; d12r ostacolo; d14r inganno',
  papus: 'M1 progetto; M2 progetto; M15 ostacolo,forza,dolore; b1 inizio; b2 ostacolo; b3 riuscita,inizio; b4 ostacolo; b5 riuscita; b6 perdita; b7 riuscita; b8 dubbio,riuscita; b9 riuscita; b10 dubbio; b11 aiuto,notizia; b12 aiuto; b13 aiuto; b14 aiuto; c1 amore,inizio; c2 ostacolo; c3 amore,riuscita; c4 ostacolo,lite; c5 riuscita,amore; c6 perdita,dolore; c7 riuscita,amore; c8 dubbio; c9 radici,gioia,amore; c10 dubbio; c11 notizia,amore; c12 amore; c13 amore; c14 aiuto; s1 lite,inizio; s2 riuscita,gioia; s3 lite; s4 riuscita; s5 inganno,perdita; s6 riuscita; s7 perdita,inganno; s8 dubbio,lite; s9 lite; s10 dubbio; s11 notizia,ostacolo; s12 inganno; s13 inganno; s14 inganno; d1 denaro,inizio; d2 ostacolo; d3 denaro; d4 perdita; d5 riuscita,denaro; d6 perdita; d7 denaro,riuscita; d8 perdita,dubbio; d9 denaro; d10 dubbio; d11 notizia; d12 cambio,notizia; d13 ostacolo; d14 ostacolo',
  mathers: 's8 ostacolo,forza; s2 gioia,lite; M14 riuscita,amore; b8 cambio,notizia; d12 forza,prudenza,denaro; d13 aiuto,dubbio,denaro; d14 forza,denaro; s4 gioia,lite; d5 perdita,dolore,denaro; M18 inganno,cambio; d4 denaro,forza; M20 verita,prudenza; M21 progetto,radici; b12 forza,aiuto; c7 inganno; c8 perdita; c11 gioia,aiuto; c12 lite,inganno; c13 gioia,dubbio; c14 gioia,progetto; s12 dubbio,lite; s13 prudenza,verita; d3 riuscita,forza,denaro; d7 ostacolo,perdita',
};
const OV = Object.fromEntries(Object.entries(DA).map(([m, t]) => [m, Object.fromEntries(t.split('; ').map(x => { const [c, L] = x.split(' '); return [c, L.split(',')]; }))]));
const paro = t => t.toLowerCase().split(/[^a-zàèéìòù]+/).filter(x => x.length > 2);
export function temi(m, c, r) { const l = lettura(m, c, r); if (!l) return []; const ov = OV[m]?.[c + (r ? 'r' : '')]; if (ov) return ov; const P = paro((l.ti || '') + ' ' + l.t), o = []; for (const [k, [, R]] of Object.entries(TEMI)) { const L = R.split(' '); let i = P.findIndex(p => L.some(x => x.length < 4 ? p === x : p.startsWith(x))); if (i >= 0) o.push([i, k]); } return o.sort((a, b) => a[0] - b[0]).map(x => x[1]); }

// ciò che si può dire: per gli affetti (a) e per gli affari (l). {p} la persona di cui si parla, {c} la cosa
export const FRASI = {
  inizio: { a: ['Fra voi e {p} qualcosa comincia, o ricomincia da capo.', 'È un seme appena messo: con {p} siete al primo giorno.'], l: ['Per {c} è appena l’inizio: il più è da fare.', '{C} può nascere davvero, adesso.'] },
  riuscita: { a: ['Con {p} la cosa va a buon fine.', 'Quello che cercate con {p}, si compie.'], l: ['{C}: l’impresa riesce.', 'Per {c} vedo il lavoro portato a termine.'] },
  gioia: { a: ['Con {p} tornano giorni sereni.', 'C’è da stare bene insieme: voi, {p}, una tavola apparecchiata.'], l: ['{C} vi darà anche contentezza, non solo fatica.', 'Per {c} arriva un momento di respiro, da godere.'] },
  amore: { a: ['Fra voi e {p} il legame c’è, ed è vero.', '{P} vi vuole bene: è di questo che parla la carta.'], l: ['{C} passa da un’unione: due firme, due teste, un accordo.', 'Per {c} conta chi si lega a voi.'] },
  denaro: { a: ['Fra voi e {p} c’è di mezzo del denaro.', 'Con {p} il discorso arriva ai soldi: un dono, un’eredità, un conto.'], l: ['{C} porta denaro.', 'Per {c} si muove una somma.'] },
  aiuto: { a: ['Con {p} non siete senza appoggio: qualcuno di buono è vicino.', 'C’è una persona onesta che può parlare a {p} per voi.'], l: ['Per {c} avrete un appoggio.', 'Qualcuno di fidato dà una mano: {c} non pesa tutta su di voi.'] },
  prudenza: { a: ['Con {p} ci vuole misura: prima pensare, poi parlare.', 'Aspettate e osservate {p}, senza fretta.'], l: ['Per {c} conviene andare piano e fare bene i conti.', '{C} chiede giudizio, non slancio.'] },
  forza: { a: ['Con {p} dovete tenere duro: la forza l’avete.', 'Ci vuole coraggio, e {p} lo vedrà.'], l: ['Per {c} serve polso, e voi l’avete.', '{C} si regge sul vostro lavoro e sulla vostra volontà.'] },
  notizia: { a: ['Riguardo a {p} arriva una notizia: una lettera, una parola.', 'Presto saprete qualcosa che riguarda {p}.'], l: ['Per {c} aspettate un messaggio.', '{C}: qualcuno sta per dirvi qualcosa, forse per iscritto.'] },
  cambio: { a: ['Con {p} le cose non restano come sono: si cambia strada.', 'Vedo un cambiamento, forse un viaggio, fra voi e {p}.'], l: ['{C} prende un’altra strada.', 'Per {c} c’è una svolta che non avevate messo in conto.'] },
  ostacolo: { a: ['Fra voi e {p} qualcosa si è messo in mezzo, e rallenta tutto.', 'Con {p} per ora la porta è chiusa.'], l: ['{C} trova un impedimento: ci sarà un ritardo.', 'Per {c} la strada è sbarrata, almeno per ora.'] },
  perdita: { a: ['Con {p} qualcosa si perde, e bisogna dirselo.', 'Una parte di ciò che avevate con {p} è finita.'], l: ['{C}: qui vedo una perdita.', 'Per {c} qualcosa va in rovina, e conviene saperlo.'] },
  dolore: { a: ['C’è un dolore, fra voi e {p}, che non è passato.', 'La carta dice pena: per {p} avete pianto, o piangerete.'], l: ['{C} vi toglie il sonno.', 'Per {c} avete patito, e la carta lo dice.'] },
  inganno: { a: ['Intorno a voi e a {p} qualcuno non dice la verità.', 'Attenzione: riguardo a {p} vi hanno nascosto qualcosa.'], l: ['Per {c} qualcuno vi sta ingannando.', '{C}: c’è chi finge di esservi amico.'] },
  lite: { a: ['Fra voi e {p} c’è una lite, aperta o tenuta in gola.', 'Con {p} volano parole dure.'], l: ['Per {c} si arriva a discutere, e forte.', '{C} mette le persone una contro l’altra.'] },
  dubbio: { a: ['Con {p} siete nell’incertezza: niente è deciso.', 'Riguardo a {p} avete la testa confusa, e la carta con voi.'], l: ['{C} è ancora in bilico.', 'Per {c} state girando in tondo, senza decidere.'] },
  verita: { a: ['Riguardo a {p} si fa chiaro: capirete come stanno le cose.', 'Con {p} è il momento della franchezza.'], l: ['{C}: quello che era coperto viene alla luce.', 'Per {c} finalmente vedrete chiaro.'] },
  progetto: { a: ['Con {p} c’è un desiderio, non ancora un fatto.', 'Quello che immaginate con {p} sta tutto nell’avvenire.'], l: ['{C} per ora è un disegno nella testa.', 'Per {c} il desiderio è forte; il resto è da costruire.'] },
  radici: { a: ['Con {p} torna il passato: la casa, la famiglia.', 'La risposta su {p} sta fra le mura di casa.'], l: ['{C} ha a che fare con la casa e con la famiglia.', 'Per {c} guardate al passato: viene tutto da lì.'] },
};
export const dire = (k, g, i, p, c) => FRASI[k][g][i].replace(/\{(.)\}/g, (_, x) => { const v = x.toLowerCase() === 'p' ? p : c; return x === x.toUpperCase() ? v[0].toUpperCase() + v.slice(1) : v; });
