// Quinto gruppo di formule del lettore: modi diversi di dire la stessa cosa. Una riga non capita si riscrive nella forma che il lettore conosce già, senza cambiarne il senso; se non basta, resta non capita.
// Nessun nome di carta: qui si leggono solo modi di dire.
import { L } from './lettore.js';
const N = { eleven: 11, twelve: 12, thirteen: 13, fourteen: 14, fifteen: 15, twenty: 20 };
const RIFAI = [
  [/^(When ~ is put into a graveyard from anywhere, )its owner shuffles their graveyard into their library\.$/, '$1shuffle your graveyard into your library.'],
  [/^(When ~ is put into a graveyard from anywhere, )shuffle it into its owner's library\.$/, '$1shuffle ~ into its owner\'s library.'],
  [/^(At the beginning of [^,]+, )you draw (.+)$/, '$1draw $2'],
  [/^Whenever a \+1\/\+1 counter is put on ~, /, 'Whenever one or more +1/+1 counters are put on ~, '],
  [/you gain life and draw cards equal to its power\.$/, 'you gain life equal to its power and you draw cards equal to its power.'],
  [/^(\{[^:"]+: )?Proliferate twice\.$/, '$1Proliferate. Proliferate.'],
  [/^(Whenever ~ (?:attacks|enters|dies|blocks), )s?he (deals|gets|gains) /, '$1it $2 '],
  [/^(Whenever ~ attacks, )it gets \+/, '$1~ gets +'],
  [/^(Whenever a player draws a card, ~ deals \d+ damage to )them\.$/, '$1that player.'],
  [/^Whenever you attack with one or more ([A-Z][a-z]+?)s, /, 'Whenever one or more $1s you control attack, '],
  [/^(When ~ enters, )sacrifice it unless /, '$1sacrifice ~ unless '],
  [/^Exile all nonland permanents that aren't legendary\.$/, 'Exile all nonlegendary nonland permanents.'],
  [/ discard a card unless you attacked this turn\.$/, " if you didn't attack this turn, discard a card."],
  [/ (eleven|twelve|thirteen|fourteen|fifteen|twenty) cards\.$/, (z, n) => ` ${N[n]} cards.`],
  [/^(When ~ enters, create (?:\w+) \d+\/\d+ [^,.]+? tokens) and (\w+ [A-Z][a-z]+ tokens\.)$/, '$1 and create $2'],
  [/^(Creatures) (with [^,]+|without [^,]+) can't attack you(?: or planeswalkers you control)?\.$/, "Creatures your opponents control $2 can't attack."],
  [/^(Whenever equipped creature attacks, )double its power until end of turn\.$/, '$1it gets +X/+0 until end of turn, where X is its power.'],
  [/^(Whenever equipped creature deals combat damage to a player) or battle, /, '$1, '],
  [/^Players have no maximum hand size\.$/, 'You have no maximum hand size.'], // il limite dell'avversario lo toglie il motore: vedi manotutti
];
export function rifai(r, R, mag, C) {
  for (const [re, in_] of RIFAI) if (re.test(r)) { const t = r.replace(re, in_); if (t !== r && L.riga(t, R, mag, C)) { if (/^Players have/.test(r)) R.ab.push({ k: 'stat', gioc: 'avv', r: 'manotutti' }); return true; } }
  return false;
}
// effetti che mancavano
export function una6(s, x, b) {
  let m; if (m = b.match(/^(target player|target opponent|each opponent|each player) mills half their library, rounded (up|down)$/)) { const e = L.una(m[0].replace(/half their library, rounded (?:up|down)$/, 'two cards').replace(/^./, c => c.toUpperCase()), x); return e?.length === 1 && e[0].op === 'macina' ? [{ ...e[0], n: 0, meta: m[2] === 'up' ? 'su' : 'giu' }] : null; }
  if (/^counter target spell(?:, activated ability, or triggered ability| or ability)$/.test(b)) { x.tg.push({ f: { abil: 'tutto' }, n: 1, min: 1 }); const i = x.tg.length - 1; x.it = { r: 'no' }; return [{ op: 'annulla', di: { r: 't', i } }, { op: 'annullaab', i }]; }
  if (/^shuffle your graveyard into your library$/.test(b)) return [{ op: 'tuttonelmazzo', chi: { p: 'tu' }, solo: 'gy' }];
  if (m = b.match(/^mill (\w+) cards, then return (an? .+? card) milled this way to your hand$/)) { const e = L.frasi(`Mill ${m[1]} cards. You may put ${m[2]} from among the milled cards into your hand.`, x); return e?.length === 2 && e[1].op === 'prendifatti' ? [e[0], { ...e[1], min: 1 }] : null; }
  if (/^attach target equipment you control to target creature you control$/i.test(b)) { const q = L.ogg('target Equipment you control', x), o = q && L.ogg('target creature you control', x); return o ? [{ op: 'attacca', che: q, di: o }] : null; }
}
export function evento6(s) {
  let m; const { filtro } = L; if (m = s.match(/^you create one or more ((?:[a-z]+ )*)tokens$/)) { const f = m[1] ? filtro(m[1].trim()) : {}; return f && !f.z && !f.sp ? [{ t: 'creato', di: 'tu', f, gruppo: 1 }] : null; }
  if (m = s.match(/^you create a ((?:[a-z]+ )*)token$/)) { const f = m[1] ? filtro(m[1].trim()) : {}; return f && !f.z && !f.sp ? [{ t: 'creato', di: 'tu', f }] : null; }
  if (/^a player draws a card$/.test(s)) return [{ t: 'pesca', di: 'ogni' }];
}
export function statica6(s) {
  if (/^~ can't be blocked except by three or more creatures$/.test(s)) return [{ k: 'stat', self: 1, regole: ['tre'] }];
  const m = s.match(/^(Creatures your opponents control) lose ([a-z ]+) and can't have or gain ([a-z ]+)$/); if (m && m[2] === m[3]) { const q = L.statica(`${m[1]} lose ${m[2]}`, { tg: [] }, {}); return q?.length === 1 && q[0].senza ? [{ ...q[0], mai: 1 }] : null; }
}
// «entrando scegli X o Y», con una riga per ciascuna: vale solo quella scelta, finché il permanente resta in campo
export function parti(r, R) {
  const m = r.match(/^As ~ enters, choose ([A-Z][a-z]+) or ([A-Z][a-z]+)\.\n([\s\S]+)$/); if (!m) return false; const el = [];
  for (const z of m[3].split('\n')) { const q = z.match(/^• ([A-Z][a-z]+) — (.+)$/); if (!q || q[1] !== m[el.length + 1]) return false; const l = L.leggi({ name: '~', type_line: R.ty.join(' '), oracle_text: q[2] }); if (l.no.length || !l.ab.length || Object.keys(l.kw).length || l.ab.some(a => a.k === 'entra')) return false; el.push(q[2]); }
  if (el.length !== 2) return false; R.ab.push({ k: 'entra', sce: 'parte', el }); return true;
}
