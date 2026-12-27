// Prove della logica: node games/motel/prova.mjs [quante partite a caso]
import { Notte, COSE, ORDINE, MIE, OSPITI, PERSONE, LUOGHI, OGGETTI, REGOLA, GIRO_R, ora, SEGNI, INIZIO, FINE } from './logica.js';
import { T, FATTI } from './testi.js'; import { guida } from './soluzione.js';
let male = 0; const no = (...x) => { male++; console.log('NO', ...x); }, copia = x => JSON.parse(JSON.stringify(x));
// 1. i finali, con la guida
for (const [meta, fine] of [['libera', 'libera'], ['ricordano', 'ricordano'], ['solo', 'solo'], ['cambio', 'cambio'], ['banco', 'banco']]) {
  const N = new Notte(); let k = 0, min = [], ult = 0; while (k++ < 9000) { const m = guida(N, meta); if (N.s.fine && !N.s.coda.length) break; const g = N.s.giro; if (N.fai(...m) === false) { no(meta, 'mossa rifiutata', m, N.s.l, ora(N.s.t), N.s.giro); break; } if (N.s.giro !== g) { min.push(k - ult); ult = k; } }
  if (N.s.fine !== fine) no('finale', meta, 'arriva a', N.s.fine, 'notte', N.s.giro, N.s.l, ora(N.s.t), JSON.stringify(N.s.cose)); else console.log('ok finale', fine, '· notte', N.s.giro, '· mosse', k, '· rese', N.rese(), '· fatti', Object.keys(N.s.fatti).length, 'per notte', min.join(' '));
}
// 2. partite a caso: mai un errore, mai uno stallo, prima o poi un finale o la notte che continua
const Q = +process.argv[2] || 300, conta = {}, usati = new Set(), notti = []; let dopo = 0; const orig = Notte.prototype.dico; Notte.prototype.dico = function (id, v) { usati.add(id); return orig.call(this, id, v); };
for (let i = 0; i < Q; i++) { let N = new Notte(), k = 0; const cauto = i % 3; while (k++ < 6000) { let M = N.mosse(); if (!M.length) { if (!N.s.fine) no('stallo', N.s.l, ora(N.s.t), N.s.giro); break; } if (cauto && M.length > 1) M = M.filter(m => m[1] !== 'valle' && !(cauto === 2 && ['si', 'nove', 'paga'].includes(m[1]))); const m = M[Math.floor(Math.random() * M.length)]; try { N.fai(...m); } catch (e) { no(e.message, m, N.s.l); break; } if (N.s.t >= FINE || N.s.t < INIZIO) no('ora fuori', N.s.t, m); if (k % 97 === 0) N = new Notte(copia(N.s)); for (const r of N.s.coda) if (/\{|undefined|NaN/.test(String(r[1]))) no('testo', r[1]); }
  conta[N.s.fine || 'continua'] = (conta[N.s.fine || 'continua'] || 0) + 1; notti.push(N.s.giro);
  // 3. da qualunque punto si può ancora arrivare al finale pieno
  if (!N.s.fine && i < 60) { let j = 0; N = new Notte(copia(N.s)); while (j++ < 9000 && !N.s.fine) { const m = guida(N, 'libera'); if (N.fai(...m) === false) { no('guida ferma', m, N.s.l, ora(N.s.t), JSON.stringify(N.s.menu)); break; } } if (N.s.fine !== 'libera') no('da una partita a caso non si arriva al finale pieno', N.s.giro, N.s.fine, N.s.l, ora(N.s.t), JSON.stringify(N.s.cose), N.sa('cartolina')); else dopo++; } }
console.log(`${Q} partite a caso:`, JSON.stringify(conta), '· notti in media', (notti.reduce((a, b) => a + b) / Q).toFixed(1), '· riprese e portate al finale pieno', dopo);
Notte.prototype.dico = orig;
// 4. gli orari: ognuno in un posto solo, sempre raggiungibile, e almeno mezz'ora per incontrarlo da ogni parte
const N0 = new Notte(); for (const p of ['amedeo', ...OSPITI]) for (let t = INIZIO; t < FINE; t += 5) { const l = N0.dove(p, t); if (!LUOGHI[l]) no('orario', p, t, l); if (PERSONE[p].stanza && l[0] === 's' && /\d/.test(l) && l !== PERSONE[p].stanza && p !== 'amedeo') no('stanza altrui', p, l); }
// 5. ogni cosa ha un indizio che si trova prima, e la prova si impara prima di dover rendere
for (const k of ORDINE) { const { prova, p, mia } = COSE[k]; if (!FATTI[prova]?.d) no('prova muta', k); if (!T.has('oss.' + k)) no('oss', k); if (![...T].some(([id, B]) => B.some(P => P.l.some(r => r[0] === '!' && r[1] === prova)))) no('prova introvabile', prova); for (const q of ['resa_' + k, 'manca_' + mia, 'torna_' + mia, 'offre_' + k, 'preso_' + k]) if (!T.has(q)) no('manca', q); }
// 6. le differenze: ogni notte almeno due, almeno una innocua; e quelle di qualcuno solo se è successo qualcosa
const N1 = new Notte(), foto = []; for (let g = 1; g <= 12; g++) { N1.s.giro = g; N1.s.lettere = N1.lettere0(g); foto.push(Object.fromEntries(Object.keys(LUOGHI).map(l => [l, N1.vista(l)]))); } const D = (a, b) => Object.keys(a).flatMap(l => Object.keys(b[l]).filter(k => a[l][k] !== b[l][k]).map(k => l + '.' + k));
for (let g = 1; g < 12; g++) { const L = D(foto[g - 1], foto[g]), inn = L.filter(x => !SEGNI.has(x.split('.')[1])); if (inn.length < 2) no('poche differenze innocue', g + 1, L); if (process.env.V) console.log('notte', g + 1, L.join(' ')); }
for (const k of ORDINE) { const N = new Notte(); N.s.giro = 2; N.s.cose[k] = 'mano'; const a = Object.fromEntries(Object.keys(LUOGHI).map(l => [l, N.vista(l)])); N.alba(true); N.s.giro = 2; const m = COSE[k].mia; if (N.s.mie[m] !== 'casa' || !Object.keys(LUOGHI).some(l => N.vista(l)[m]) || !N.vista('stanza9')[k]) no('lo scambio non si vede', k); N.s.cose[k] = 'resa'; N.alba(true); if (N.s.mie[m] !== 'io' || N.s.lettere[PERSONE[COSE[k].p].num - 1] !== '1') no('lo scambio non si scioglie', k); }
for (const l in OGGETTI) for (const c in OGGETTI[l]) { if (!T.has(`g.${l}.${c}`) && !T.has(`g.${l}.${c}_solo`)) no('senza descrizione', l, c); for (const a of OGGETTI[l][c][1] || []) if (!(a in N0.vista(l))) no('attributo che non c’è', l, c, a); }
// 7. testi mai usati, o fatti che nessuno insegna
const mai = [...T.keys()].filter(k => !usati.has(k) && !/^(h\.|sc_\w+$|am_conto|am_nove)/.test(k)); console.log('brani', T.size, '· mai letti nelle partite a caso', mai.length, mai.slice(0, 40).join(' ')); for (const f in FATTI) if (![...T].some(([id, B]) => B.some(P => P.l.some(r => r[0] === '!' && r[1] === f))) && !['registro', 'sopra', 'specchio', 'lettere', 'famiglia'].includes(f)) no('fatto che nessuno insegna', f);
for (const [id, B] of T) for (const P of B) for (const r of P.l) if (r[0] === '!' && !FATTI[r[1]]) no('fatto ignoto', id, r[1]);
console.log(male ? male + ' da guardare' : 'tutto a posto'); process.exitCode = male ? 1 : 0;
