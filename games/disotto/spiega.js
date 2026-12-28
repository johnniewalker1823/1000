// Perché quell'accordo regge quella nota, e in che cosa la risposta era diversa. File puro.
import { TIPI, sigla, TNOME, nomeGrado } from '../incima/accordi.js'; import { nameOf } from '../../js/staff.js'; import { mod, ruolo, dentro, scala } from './musica.js'; import { accordoMio, suonaMia, verso, campo } from './prove.js';
const LET = { do: 'C', re: 'D', mi: 'E', fa: 'F', sol: 'G', la: 'A', si: 'B' };
// un tasto bianco fuori dalla scala si chiama con il suo nome semplice: in Re maggiore «fa» e «do», non «mi♯» e «si♯»
const BN = { 0: 'do', 2: 're', 4: 'mi', 5: 'fa', 7: 'sol', 9: 'la', 11: 'si' };
export const nomeN = (m, k, si) => { const n = !scala(k, m) && BN[mod(m)] || nameOf(mod(m), k.pc, !!k.min); return si === 'abc' ? n.replace(/^[a-z]+/, x => LET[x]) : n; };
const BEM = { 'Do♯': 'Re♭', 'Re♯': 'Mi♭', 'Fa♯': 'Sol♭', 'Sol♯': 'La♭', 'La♯': 'Si♭', 'C♯': 'D♭', 'D♯': 'E♭', 'F♯': 'G♭', 'G♯': 'A♭', 'A♯': 'B♭' };
export const nomeA = (a, k, si) => { const s = sigla(a, k, si); return a?.t === 'tri' ? s.replace(/^(Do|Re|Fa|Sol|La|[A-G])♯/, x => BEM[x] || x) : s; };
// la stessa nota chiamata per quello che fa nell'accordo: la terza di Re♭ è fa, la settima di La♭7 è sol♭. Se il nome sui tasti è un altro, si dicono tutti e due
const SCALA = ['do', 're', 'mi', 'fa', 'sol', 'la', 'si'], BIA = [0, 2, 4, 5, 7, 9, 11], PASSO = { fondamentale: 0, seconda: 1, nona: 1, terza: 2, quarta: 3, quinta: 4, sesta: 5, settima: 6 }, INV = Object.fromEntries(Object.entries(LET).map(([a, b]) => [b, a]));
export function notaIn(a, m, k, si) { const n = nomeN(m, k, si); if (!(a?.r >= 0)) return n; const R = nomeA(a, k, si).match(si === 'abc' ? /^[A-G]/ : /^(Do|Re|Mi|Fa|Sol|La|Si)/)[0], l = (SCALA.indexOf(INV[R] || R.toLowerCase()) + PASSO[nomeGrado(a, mod(m - a.r)).split(' ')[0]]) % 7, d = mod(m - BIA[l] + 6) - 6; return Math.abs(d) > 1 ? n : (si === 'abc' ? LET[SCALA[l]] : SCALA[l]) + (d ? d > 0 ? '♯' : '♭' : ''); }
const doppia = (a, m, k, si, su) => { const x = nomeN(m, k, si), y = notaIn(a, m, k, si), c = su ? x[0].toUpperCase() + x.slice(1) : x; return x === y ? c : `${c} (qui si scrive ${y})`; };
const NUM = ['nessuna nota', 'una nota', 'due note', 'tre note', 'quattro note', 'cinque note'], comuni = (a, b) => TIPI[a.q].filter(t => TIPI[b.q].includes(mod(a.r + t - b.r))).length;
export const TEC = {
  rel: ['Relativa', (a, o) => `La relativa ha ${NUM[comuni(a, o)]} in comune con l’accordo che c’era: la strada resta la stessa, cambia la luce.`],
  terza: ['Terza sopra', (a, o) => `L’accordo costruito una terza più su ha ${NUM[comuni(a, o)]} in comune con quello che c’era: lo ricorda senza ripeterlo.`],
  sec: ['Dominante secondaria', (a, o, k) => `È la settima che tira verso l’accordo dopo, anche se quello non è la casa${TIPI[a.q].every(t => scala(k, a.r + t)) ? '.' : ': una nota fuori dalla scala crea la spinta, e l’accordo che arriva la scioglie.'}`],
  dom: ['Dominante', () => 'È la settima sul quinto grado: tira dritto verso casa.'],
  tri: ['Tritono', () => 'Prende il posto della settima a tre toni di distanza: terza e settima sono le stesse due note, scambiate, e il basso scende di mezzo tono sull’accordo dopo.'],
  dim: ['Diminuito di passaggio', () => 'Quattro note alla stessa distanza, senza casa: poi il basso sale di mezzo tono, dentro l’accordo seguente.'],
  ombra: ['Ombra del minore', () => 'Il quarto grado diventa minore: la terza scende di mezzo tono e la frase si vela.'],
  sosp: ['Sospesa', () => 'La terza lascia il posto alla quarta: l’accordo resta in aria, né chiaro né scuro.'],
  riv: ['Rivolto', () => 'L’accordo è quello di prima, ma sotto c’è la terza al posto della fondamentale: è più leggero, meno fermo.'],
};
export const RUOLI = { 0: 'Fondamentale', 2: 'Nona', 3: 'Terza', 4: 'Terza', 5: 'Undicesima', 6: 'Quinta', 7: 'Quinta', 8: 'Sesta bassa', 9: 'Sesta', 10: 'Settima', 11: 'Settima' };
export const nomeRuolo = (q, i) => i === 6 && !TIPI[q].includes(6) ? 'Undicesima alta' : RUOLI[i];
const NOTA = (a, i) => ({ 0: 'la fondamentale: la nota che dà il nome all’accordo' + (a.q === 'aug' || TIPI[a.q].includes(6) ? '' : ', ferma e sicura'), 3: 'la terza minore: è lei che rende scuro l’accordo', 4: 'la terza: è lei che rende chiaro l’accordo', 7: 'la quinta: riempie e si appoggia bene, senza dire se è chiaro o scuro', 10: 'la settima: aggiunge un colore che chiede di muoversi', 11: 'la settima maggiore: mezzo tono sotto la fondamentale, dolce e un po’ sospesa', 6: 'la quinta abbassata: tesa, vuole scendere', 9: a.q === 'dim7' ? 'la settima diminuita: tesa come le altre tre, tutte alla stessa distanza' : 'la sesta: morbida, senza tensione', 8: 'la quinta alzata: tira verso l’alto', 5: 'la quarta: tiene l’accordo in sospeso', 2: 'la nona: sta un tono sopra la fondamentale', 1: 'la nona abbassata: la più tesa di tutte' })[i];
const TENSIONE = { 2: 'la nona', 5: 'l’undicesima', 6: 'l’undicesima alzata', 8: 'la sesta abbassata', 9: 'la sesta, o tredicesima', 11: 'una nota di colore' };
export const FUNZ = { c: 'Qui la frase sta a casa.', p: 'Qui la frase si allontana da casa.', t: 'Qui la frase tira: vuole andare avanti.' };
export function perche(p, i, si) {
  const a = p.acc[i], m = p.tops[i], d = mod(m - a.r), n = doppia(a, m, p.ton, si, 1), A = nomeA(a, p.ton, si); return dentro(a, m) ? `${n} in cima è ${NOTA(a, d)}.` : `${n} in cima è ${TENSIONE[d] || 'una tensione'} di ${A}: non fa parte dell’accordo, ci galleggia sopra.`;
}
const BAS = d => d === 10 || d === 11 ? 'la settima' : d === 6 || d === 7 || d === 8 ? 'la quinta' : d === 3 || d === 4 ? 'la terza' : 'un’altra nota';
// una settima che sta per risolvere tira sempre, anche se è costruita sulla nota di casa
const verso5 = (a, n) => n && TIPI[a.q].includes(4) && TIPI[a.q].includes(10) && [5, 11].includes(mod(n.r - a.r));
export function spiega(p, i, si) {
  const a = p.acc[i], A = nomeA(a, p.ton, si), k = p.ton, L = [];
  if (p.mo === 'voce') { const X = p.acc.map(x => nomeN(x.lin, k, si)), fermo = L => L.every(x => x === L[0]), t = fermo(p.tops), b = fermo(p.acc.map(x => x.M[0])); return `La voce che si muove fa ${X.join(', ')}. ${t ? b ? 'La nota in cima e il basso restano fermi' : 'La nota in cima resta ferma' : 'La nota in cima si sposta appena'}, e l’accordo cambia nome: ${p.acc.map(x => nomeA(x, k, si)).join(', ')}.`; }
  if (p.mo === 'basso') { const d = mod(a.M[0] - a.r), n = doppia(a, a.M[0], k, si); L.push(d ? `Sotto c’è ${n}, e l’accordo è ${A}: al basso non sta la fondamentale ma ${BAS(d)}.` : `Sotto c’è ${n}: l’accordo è ${A}.`); }
  else if (a.t && TEC[a.t] && p.base) L.push(`${A}. ${TEC[a.t][1](a, p.base[i], k)}`); else L.push(`È ${A}, ${TNOME[a.q]}${a.bs != null && a.bs !== a.r ? `, con ${BAS(mod(a.bs - a.r))} al basso` : ''}.`);
  L.push(perche(p, i, si)); if (p.mo !== 'lista' && a.r >= 0 && !(a.t && p.mo === 'quale')) L.push(FUNZ[verso5(a, p.acc[i + 1]) ? 't' : ruolo(a, k)]); return L.join(' ');
}
const DUE = ['Nessuna nota', 'Una nota', 'Due note', 'Tre note', 'Quattro note', 'Cinque note'];
export function differenza(p, i, si) {
  const o = p.acc[i], k = p.ton, s = p.S[i]; if (p.mo === 'quale') { const [g] = p.giusto; if (p.S.i !== g) return `Era cambiato l’accordo ${['', 'secondo', 'terzo', 'quarto', 'quinto', 'sesto', 'settimo'][g] || g + 1}, non quello che hai toccato.`.replace(/l’accordo (\S+?),/, 'il $1 accordo,'); }
  if (p.mo === 'basso' || p.mo === 'voce') { if (s == null) return ''; const v = p.mo === 'basso' ? o.M[0] : o.lin, d = verso(s, v, campo(p)), z = Math.abs(d), su = d > 0 ? 'più su' : 'più giù'; return `Hai messo ${nomeN(s, k, si)}, invece è ${nomeN(v, k, si)}: ${z === 7 || z === 5 ? 'sono due note che vanno molto d’accordo, è facile scambiarle' : z < 3 ? `sono vicinissime, la giusta è appena ${su}` : `la giusta è ${su}`}.`; }
  const a = accordoMio(p, i); if (!a) return s?.m != null ? '' : 'Qui non hai suonato niente.'; const A = new Set(suonaMia(p, i).map(mod)), B = new Set(o.M.map(mod)), c = [...A].filter(x => B.has(x)), f = [...B].filter(x => !A.has(x)); const b0 = mod(suonaMia(p, i)[0]) !== mod(o.M[0]); return `Hai messo ${nomeA(a, k, si)}. ${c.length > 1 ? `${DUE[Math.min(5, c.length)]} in comune: per questo si somigliano.` : 'Hanno poco in comune.'}${f.length && f.length < 3 ? ` Manca${f.length > 1 ? 'vano' : 'va'} ${f.map(x => notaIn(o, x, k, si)).join(' e ')}.` : ''}${b0 ? ` Il basso giusto è ${p.mo === 'pieno' ? doppia(o, o.M[0], k, si) : notaIn(o, o.M[0], k, si)}.` : ''}`;
}
