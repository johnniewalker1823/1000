// Le tecniche di lettura dei maestri, come regole pure (senza disegno): si provano con node games/arcani/prova.mjs.
import { mag, num, seme } from './carte.js';
import { lettura } from './letture.js';
// Papus: il numero dice a che punto si è, il seme di che cosa si parla
export const PASSI = { 1: 'comincia', 2: 'trova un primo intoppo', 3: 'prende corpo', 4: 'incontra ostacoli seri', 5: 'vince gli ostacoli', 6: 'cede agli ostacoli', 7: 'riesce di sicuro', 8: 'riesce in parte', 9: 'dura', 10: 'è incerta: decide la carta dopo' };
export const COSE = { b: 'L’impresa', c: 'L’amore', s: 'L’odio', d: 'Il denaro' };
// Croce di Papus: quattro minori in croce, tre maggiori in riga
export const CROCE4 = ['l’inizio', 'il punto più alto', 'gli ostacoli', 'la fine'], TRE = ['il passato', 'il presente', 'il futuro'];
// Croce celtica di Waite
export const CELTICA = [['lo copre', 'l’aria che tira attorno alla domanda'], ['lo incrocia', 'gli ostacoli'], ['lo incorona', 'il meglio che si può sperare, e che ancora non c’è'], ['gli sta sotto', 'la base: ciò che è già successo ed è suo'], ['gli sta dietro', 'ciò che è passato o sta passando'], ['gli sta davanti', 'ciò che sta per arrivare'], ['sé stesso', 'come si pone chi domanda'], ['la sua casa', 'chi gli sta attorno, l’ambiente'], ['speranze o timori', 'ciò che spera o che teme'], ['ciò che verrà', 'l’esito']];
// Golden Dawn: elementi amici e nemici
const NEM = { b: 'c', c: 'b', s: 'd', d: 's' };
export const nemici = (a, b) => NEM[a] === b;
// la carta di mezzo fra due vicine (minori): 'forte' stesso seme ai lati, 'debole' semi contrari ai lati, 'sola' vicine nemiche fra loro, null casi intermedi
export function dignita(a, c, b) { const [x, y, z] = [a, c, b].map(seme); if (nemici(x, z)) return 'sola'; if (x === y && z === y) return 'forte'; if (nemici(x, y) && nemici(z, y)) return 'debole'; return null; }
// quanto si conta da ogni carta (la carta di partenza è compresa nel conto)
export function passoGD(c) { if (mag(c)) { const a = lettura('mathers', c).as; return ['Aria', 'Acqua', 'Fuoco'].includes(a) ? 3 : ['Mercurio', 'Luna', 'Venere', 'Giove', 'Marte', 'Sole', 'Saturno'].includes(a) ? 9 : 12; } const n = num(c); return n === 1 ? 11 : n === 11 ? 7 : n > 11 ? 4 : n; }
export const arrivo = (L, i, verso = 1) => (((i + verso * (passoGD(L[i]) - 1)) % L.length) + L.length) % L.length;
export const PREVALE = { b: 'Energia, lite, contrasto', c: 'Piacere, allegria', s: 'Guai e tristezza, a volte malattia', d: 'Affari, denaro, beni' };
export function prevale(L) { const n = {}; for (const c of L) if (!mag(c)) n[seme(c)] = (n[seme(c)] || 0) + 1; const o = Object.entries(n).sort((a, b) => b[1] - a[1]); return o[0] && (!o[1] || o[0][1] > o[1][1] + 1) ? o[0][0] : null; }
// Waite: numeri che si ripetono nella stesa, tutte carte dritte  [quattro, tre, due]
export const RIPETE = { 14: ['grande onore', 'un consulto', 'un consiglio minore'], 13: ['un gran dibattito', 'inganno da parte di donne', 'amicizie sincere'], 12: ['faccende serie', 'una vivace discussione', 'intimità'], 11: ['una malattia pericolosa', 'una disputa', 'inquietudine'], 10: ['una condanna', 'una condizione nuova', 'un cambiamento'], 9: ['un buon amico', 'un successo', 'una ricevuta'], 8: ['un rovescio', 'un matrimonio', 'una nuova conoscenza'], 7: ['un intrigo', 'un’infermità', 'una notizia'], 6: ['abbondanza', 'un successo', 'irritazione'], 5: ['regolarità', 'determinazione', 'veglie'], 4: ['un viaggio vicino', 'materia di riflessione', 'insonnia'], 3: ['progresso', 'unità', 'calma'], 2: ['una contesa', 'sicurezza', 'un accordo'], 1: ['un caso favorevole', 'un piccolo successo', 'un inganno'] };
// Uspenskij: la prima e l'ultima, poi a scalare; Case: due a due in fila (nei suoi numeri la Forza è 8 e la Giustizia 11)
const inglese = n => n === 8 ? 11 : n === 11 ? 8 : n;
export const coppiaU = c => { const n = num(c); return 'M' + (n < 2 ? 1 - n : 23 - n); };
export const coppiaC = c => 'M' + inglese(inglese(num(c)) ^ 1);
// de Mellet: le tre età, e il seme di mezzo guastato o addolcito
export const eta = c => { const n = num(c); return !mag(c) || !n ? null : n > 14 ? 'oro' : n > 7 ? 'argento' : 'ferro'; };
export function mezzoM(a, c, b) { const [x, y, z] = [a, c, b].map(seme); return y === 's' && x === 'b' && z === 'b' ? 'meno' : y === 'b' && x === 's' && z === 's' ? 'magra' : 'com'; }
// due letture si somigliano se hanno in comune la radice di una parola: in quel caso non si chiede mai di chi sono
const VUOTE = new Set(['quest', 'quell', 'della', 'delle', 'dalla', 'nella', 'nelle', 'sulla', 'senza', 'sempr', 'ancor', 'tutto', 'tutti', 'tutte', 'quand', 'quant', 'altro', 'altra', 'altri', 'anche', 'dentr', 'contr', 'propr', 'troppo', 'tropp', 'molto', 'press', 'cosa', 'carta', 'uomo', 'donna']);
export const radici = t => new Set(t.toLowerCase().replace(/[’']/g, ' ').split(/[^a-zàèéìòù]+/).filter(x => x.length > 3).map(x => x.slice(0, 5)).filter(x => !VUOTE.has(x)));
const SIN = [['felic', 'gioia', 'conte', 'piace', 'alleg'], ['vitto', 'trion', 'succe', 'riusc', 'vince'], ['denar', 'ricch', 'fortu', 'guada', 'oro'], ['morte', 'morta', 'fine', 'tomba', 'falci'], ['amore', 'innam', 'matri', 'spos', 'legam', 'unisc', 'unione'], ['rovin', 'cadut', 'disgr', 'miser', 'distr'], ['litig', 'lite', 'liti', 'conte', 'disse', 'rissa'], ['ingan', 'tradi', 'impos', 'menzo', 'falsi', 'ipocr'], ['coragg', 'corag', 'forza', 'energ', 'poten'], ['lacri', 'pianto', 'dolor', 'trist', 'soffe', 'dispi'], ['prude', 'saggi', 'sapie', 'saggio'], ['giust', 'equit', 'equil'], ['follia', 'folli', 'pazzi', 'folle']];
export function simili(a, b) { const A = radici(a), B = radici(b); for (const x of A) if (B.has(x)) return true; return SIN.some(S => S.some(x => A.has(x)) && S.some(x => B.has(x))); }
