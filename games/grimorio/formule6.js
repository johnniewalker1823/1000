// Sesto gruppo di formule del lettore, stesso patto: o la frase è capita per intero, o niente. Nessun nome di carta: solo modi di dire.
import { L } from './lettore.js';
const NUM = { a: 1, an: 1, one: 1, two: 2, three: 3, four: 4, five: 5, six: 6, seven: 7, eight: 8, nine: 9, ten: 10, twenty: 20 }, num = w => /^\d+$/.test(w) ? +w : NUM[w], BASI = 'Plains|Island|Swamp|Mountain|Forest';
const min1 = s => s[0].toLowerCase() + s.slice(1), mai1 = s => s[0].toUpperCase() + s.slice(1), tu = { p: 'tu' }, ult = { r: 'ult' }, st = o => [{ k: 'stat', ...o }];
// etichette davanti a una riga che hanno un significato di gioco: non si tolgono
const VERE = /^(?:Boast|Exhaust|Power-up|Forecast|Channel|Max speed|Kicker|Flashback|Ward|Equip|Escape|Cumulative upkeep|Solved|To solve|Companion|Evoke|Escalate|Unlock Ability|Paradigm|Impending|Aftermath|Craft|Suspend|Buyback|Entwine|Bestow|Strive|Splice|Reinforce|Spectacle|Teamwork|Read ahead|Station|Harmonize|Plot|Reconfigure|Cleave|Casualty|Madness|Overload|Prowl|Mutate|Specialize|[IVX]+|[IVX]+(?:, [IVX]+)+)$/;
const RIFAI = [
  [/\b([Cc]reatures you control) with \+1\/\+1 counters on them (have|can't)/, '$1 with a +1/+1 counter on it $2'],
  [/^At the beginning of the end step, if no creatures are on the battlefield, /, 'At the beginning of each end step, if there are no creatures on the battlefield, '],
  [/^(\w+ spells) (with [^,]+?) you cast cost /, '$1 you cast $2 cost '],
  [/(gain control of [^,.]+? for as long as) ~ remains on the battlefield\.$/, '$1 you control ~.'],
  [/^~ enters tapped and doesn't untap during your untap step\.$/, '~ enters tapped.\n~ doesn\'t untap during your untap step.'],
  [/^(Whenever [^,"]+?) while (you [^,"]+), /, '$1, if $2, '],
  [/^(~ costs \{\d+\} less to cast) as long as /, '$1 if '],
  [/^Untap each creature you control during /, 'Untap all creatures you control during '],
  [/^(When ~ )is put into a graveyard from the battlefield, its owner shuffles it into their library\.$/, '$1dies, shuffle ~ into its owner\'s library.'],
  [/\badd (three|four|five|six|seven) \{([WUBRGC])\}/i, (z, n, c) => `${z[0]}dd ${`{${c}}`.repeat(NUM[n.toLowerCase()])}`],
  [/^(\w[^."]*? spells you cast) have affinity for artifacts\.$/, '$1 cost {1} less to cast for each artifact you control.'],
  [/^Undaunted\.?$/, '~ costs {1} less to cast.'],
  [/^Enchanted creature can't be the target of spells or abilities your opponents control\.$/, 'Enchanted creature has hexproof.'],
  [/^(Spells you cast [^.]*?) cost (\{\d+\}) less to cast and can't be countered\.$/, '$1 cost $2 less to cast.\n$1 can\'t be countered.'],
  [/^~ and enchanted creature each get (.+)$/, '~ gets $1\nEnchanted creature gets $1'],
  [/\beach of your opponents\b/, 'each opponent'],
  [/^(\{[^:"]+: )?Shuffle ~ and your graveyard into their owner's library\.$/, '$1Shuffle your graveyard into your library. Shuffle ~ into its owner\'s library.'],
  [/ Shuffle ~ and your graveyard into their owner's library\.$/, ' Shuffle your graveyard into your library. Shuffle ~ into its owner\'s library.'],
  [/^(~ gets \+1\/\+1 for each .+?) and each (.+)\.$/, '$1.\n~ gets +1/+1 for each $2.'],
  [/^((?:~|Enchanted creature) gets \+1\/\+1 for each .+?) and \+1\/\+1 for each (.+)\.$/, (z, a, b) => `${a}.\n${/^~/.test(a) ? '~' : 'Enchanted creature'} gets +1/+1 for each ${b}.`],
  [/^(Each other creature) you control enters /, 'Other creatures you control enter '],
  [/^Artifact creature spells you cast /, 'Artifact creature spells you cast '],
  [/^(\{[^:"]+: )Target opponent can't cast spells this turn\.$/, '$1Target player can\'t cast spells this turn.'],
  [/ named (?:[A-Z]\w+ of ~|~'s [A-Z]\w+)\.$/, '.'],
  [/(Counter target spell\. )Its controller can't cast spells this turn\.$/, "$1That player can't cast spells this turn."],
  [/ onto the battlefield under its owner's control\.$/, ' onto the battlefield.'],
  [/For any number of opponents, destroy target nonland permanent that player controls\.$/, 'Destroy up to one target nonland permanent an opponent controls.'],
  [/^((?:.+, )?[Mm]ill \w+ cards\. )Put (up to \w+ [^.]+? from among the milled cards)/, '$1You may put $2'],
  [/^(|.*[:—.] )(?!Other|All|Each|Creature)([A-Z][a-z]+ creatures) (get [+-]\d+\/[+-]\d+ until end of turn\.)$/, '$1All $2 $3'],
  [/^(During your turn, )?~ and (other )?([^,.]+? you control) (have|get) ([^.]+)\.$/, (z, a = '', o, f, v, k) => `${a}${a ? '~' : '~'} ${v === 'have' ? 'has' : 'gets'} ${k}.\n${a}${a ? 'other ' : 'Other '}${f} ${v} ${k}.`],
  [/\bgains firebending (\d+) until end of turn/, (z, n) => `gains "Whenever ~ attacks, add ${'{R}'.repeat(+n)}. Until end of combat, you don't lose this mana as steps end." until end of turn`],
  [/^(Enchanted creature gets [^ ]+ and has )(?:(\w+) and )?annihilator (\d+)\.$/, (z, a, k, n) => `${a}${k ? k + ' and ' : ''}"Whenever ~ attacks, defending player sacrifices ${n} permanents of their choice."`],
  [/\bDestroy all other permanents except for lands and tokens\./, 'Destroy all other nonland, nontoken permanents.'],
  [/^Any player may cast (.+? )?spells as though they had flash\.$/, '§'],
];
let fondo = 0; // una riscrittura non può richiamarsi all’infinito
export function rifai6(r, R, mag, C) { if (fondo > 5) return false; fondo++; try { return rifai6a(r, R, mag, C); } finally { fondo--; } }
function rifai6a(r, R, mag, C) {
  const n = R.ab.length, prova = t => { if (t === r || t.includes('§')) return false; for (const z of t.split('\n')) if (!L.riga(z, R, mag, C)) { R.ab.length = n; return false; } return true; };
  let m; for (const [re, in_] of RIFAI) if (re.test(r) && prova(r.replace(re, in_))) return true;
  if ((m = r.match(/^([A-Z][A-Za-z',!? -]{2,40}?) — ([\s\S]+)$/)) && !VERE.test(m[1]) && !/^Choose/.test(m[1]) && prova(m[2])) return true;
  return false;
}
export function riga6(r, R, mag) {
  let m; const u = r.replace(/\.$/, '');
  if (mag && /^Tiered\n/.test(r)) { const modi = []; for (const z of r.split('\n').slice(1)) { m = z.match(/^• [^—]+ — ((?:\{[^}]+\})+) — (.+)$/); const e = m && L.corpo(m[2], { tg: [], it: null, pp: null }); if (!e || e.modi) return false; modi.push({ e: e.e, tg: e.tg, c: m[1], tx: z.slice(2) }); } if (modi.length < 2) return false; R.ab.push({ k: 'spell', modi, min: 1, max: 1, e: [], tg: [] }); return true; }
  if (mag && /^Whenever .+? this turn, /.test(r)) { const x = { tg: [], it: null, pp: null }, e = L.corpo(r, x); if (!e || !e.e?.length) return false; R.ab.push({ k: 'spell', ...e }); return true; }
  // «quando non controlli isole», «quando ha dieci segnalini»: scatta appena è vero, una volta sola finché è in pila
  if (m = r.match(/^When ((?:you control|~ has|there are) [^,]+), (.+)$/)) { const x = { tg: [], it: null, pp: null, trig: 1 }, c = m[1].match(/^~ has (\w+) or more ([a-z]+) counters on it$/), k = c ? num(c[1]) && { ctr: c[2], di: { r: 'self' }, ge: num(c[1]) } : L.cond(m[1], x), e = k && L.corpo(mai1(m[2]), x); if (!e || !e.e?.length) return false; R.ab.push({ k: 'trig', ev: [{ t: 'stato', self: 1 }], se: k, ...e }); return true; }
  if ((m = u.match(/^Evoke—(Exile an? .+ card from your hand)$/)) && R.ty.includes('Creature')) { const c = L.costo(m[1], { tg: [] }); if (!c) return false; R.evoke = '{0}'; R.evokex = c; return true; }
  if (m = u.match(/^([A-Z][a-z]+)cycling ((?:\{[^}]+\})+)$/)) { if (/^(?:Basic|Land|Plains|Island|Swamp|Mountain|Forest)$/.test(m[1])) return false; R.ab.push({ k: 'act', z: 'hand', c: { mana: m[2], scartaself: 1 }, ciclo: 1, tg: [], e: [{ op: 'cerca', n: 1, f: { st: [m[1]] }, a: 'mano' }] }); return true; }
  if ((m = u.match(/^Firebending (\d+)$/)) && R.ty.includes('Creature')) { R.ab.push({ k: 'trig', ev: [{ t: 'attacca', self: 1 }], tg: [], e: [{ op: 'mana', m: { fisso: 'R'.repeat(+m[1]) }, tiene: 'comb' }] }); return true; }
  if ((m = u.match(/^(.+?) spells you cast( from your hand)? have cascade$/)) && !mag) { const f = L.filtro(min1(m[1]) + ' spells') || L.filtro(m[1] + ' spells'); if (!f) return false; R.ab.push({ k: 'trig', ev: [{ t: 'lancia', di: 'tu', f, ...(m[2] ? { dada: 'mano' } : {}) }], tg: [], e: [{ op: 'cascata', trig: 1 }] }); return true; }
  if (/^Instant and sorcery spells you cast have storm$/.test(u)) { R.ab.push({ k: 'trig', ev: [{ t: 'lancia', di: 'tu', f: { or: [{ ty: ['Instant'], sp: 1 }, { ty: ['Sorcery'], sp: 1 }] } }], tg: [], e: [{ op: 'tempesta' }] }); return true; }
  return false;
}
const RUOLI = { Monster: ['Enchanted creature gets +1/+1 and has trample.'], Royal: ['Enchanted creature gets +1/+1 and has ward {1}.'], Sorcerer: ['Enchanted creature gets +1/+1.', 'Whenever enchanted creature attacks, scry 1.'], Cursed: ['Enchanted creature has base power and toughness 1/1.'], Wicked: ['Enchanted creature gets +1/+1.', 'When ~ dies, each opponent loses 1 life.'] };
export function una7(s, x, b) {
  let m, e, o, q, f; const { ogg, filtro, una, cond, quanto, perOgni } = L;
  if (/^proliferate twice$/.test(b)) return [{ op: 'prolifera' }, { op: 'prolifera' }];
  if (m = b.match(/^(target player|you|each opponent|each player) (gains?|loses?|mills?|draws?) twice X (life|cards)$/)) { e = una(mai1(`${m[1]} ${m[2]} X ${m[3]}`), x); return e?.length === 1 && e[0].n === 'X' ? [{ ...e[0], n: { mul: 2, q: 'X' } }] : null; }
  if (m = b.match(/^amass ([A-Z][a-z]+?)s X$/)) return [{ op: 'raduna', n: 'X', st: m[1] }];
  if (m = b.match(/^amass ([A-Z][a-z]+?)s X, where X is (.+)$/)) { q = quanto(m[2], x); return q ? [{ op: 'raduna', n: q, st: m[1] }] : null; }
  if (m = b.match(/^airbend (.+)$/)) { o = ogg(m[1], x); return o ? [{ op: 'aria', di: o }] : null; }
  if (m = b.match(/^(its controller|that player) manifests dread$/)) return [{ op: 'manifesta', due: 1, chi: L.gioc(m[1], x) }];
  if (m = b.match(/^put (up to )?(\w+) (.+?) cards from your hand onto the battlefield$/)) { q = num(m[2]); f = filtro(m[3] + ' card'); return q > 1 && f ? [{ op: 'dallamano', n: q, min: m[1] ? 0 : q, f: { ...f, card: undefined } }] : null; }
  if (m = b.match(/^tap one or two target creatures$/)) { x.tg.push({ f: { ty: ['Creature'] }, n: 2, min: 1 }); return [{ op: 'tappa', di: { r: 't', i: x.tg.length - 1 } }]; }
  if (m = b.match(/^counter target spell unless its controller pays \{(\d+)\} (?:plus an additional \{1\} )?for each (.+)$/)) { const p = /plus/.test(b); if (!p && m[1] !== '1') return null; q = perOgni(m[2], x); if (!q) return null; x.tg.push({ f: { sp: 1 }, n: 1, min: 1 }); return [{ op: 'annulla', di: { r: 't', i: x.tg.length - 1 }, salvo: { q: p ? { piu: +m[1], q } : q } }]; }
  if (m = b.match(/^counter target (spell(?: or ability)?) that targets (you|you or a creature you control|a permanent you control|a creature you control)$/)) { if (/ability/.test(m[1])) return null; const c = /permanent/.test(m[2]) ? { perm: 1, c: 'y' } : { ty: ['Creature'], c: 'y' }; x.tg.push({ f: { sp: 1, mirata: { ...(/you$|^you or/.test(m[2]) ? { io: 1 } : {}), ...(m[2] === 'you' ? {} : { f: c }) } }, n: 1, min: 1 }); x.it = { r: 't', i: x.tg.length - 1 }; return [{ op: 'annulla', di: x.it }]; }
  if (m = b.match(/^put (an? \S+ counter on .+?) and (an? \S+ counter on .+)$/)) { const a = una('Put ' + m[1], x), c = a && una('Put ' + m[2], x); return c ? [...a, ...c] : null; }
  if (m = b.match(/^for each (.+? you control), create a token that's a copy of that (?:creature|token|artifact|permanent)$/)) { f = filtro(m[1]); return f ? [{ op: 'copiaognuna', di: { r: 'all', f } }] : null; }
  if (m = b.match(/^copy (target (?:instant or sorcery|instant|sorcery) spell) with mana value (\d+) or less$/)) { o = ogg(m[1], x); if (o?.r !== 't') return null; const T = x.tg[o.i]; T.f = { ...T.f, sp: 1, mv: ['<=', +m[2]] }; return [{ op: 'copiamagia', di: o }]; }
  if (/^each opponent loses life equal to the life that player lost this turn$/.test(b)) return [{ op: 'perdi', n: { perso: 1 }, chi: { p: 'avv' } }];
  if (m = b.match(/^(proliferate|investigate) (X|\w+) times(?:, where X is (.+))?$/)) { const n = m[2] === 'X' ? m[3] ? quanto(m[3], x) : 'X' : m[3] ? null : num(m[2]); return n ? m[1] === 'investigate' ? [{ op: 'crea', n, tk: { fatto: 'Clue' } }] : [{ op: 'ripeti', n, e: [{ op: 'prolifera' }] }] : null; }
  if (m = b.match(/^(?:(each opponent|that player|target player|target opponent) )?blights? (\d+|X)$/)) { const n = m[2] === 'X' ? 'X' : +m[2], P = m[1] ? L.gioc(m[1], x) : tu; return P ? [{ op: 'avvizzisci', n, ...(P.p === 'tu' ? {} : { chi: P }) }] : null; }
  if (m = b.match(/^create an? (Monster|Royal|Sorcerer|Cursed|Wicked) Role token attached to (.+)$/)) { if (m[2] === 'it' && !x.it) return null; o = ogg(m[2], x); return o ? [{ op: 'ruolo', w: m[1], tx: RUOLI[m[1]], di: o }] : null; }
  if (m = b.match(/^creatures (you control|your opponents control|target player controls) (lose all abilities and )?have base power and toughness (\d+|X)\/(\d+|X) until end of turn$/)) {
    if (m[2]) return null; const w = v => v === 'X' ? 'X' : +v; if (/target/.test(m[1])) { x.tg.push({ f: { p: 1 }, n: 1, min: 1 }); return null; } return [{ op: 'basegruppo', di: { r: 'all', f: { ty: ['Creature'], c: /you control$/.test(m[1]) ? 'y' : 'o' } }, p: w(m[3]), t: w(m[4]) }];
  }
  if (m = b.match(/^destroy (target [^,]+), (target [^,]+), (?:(target [^,]+), )?and (target [^,]+)$/)) { const l = [m[1], m[2], m[3], m[4]].filter(Boolean).map(z => ogg(z, x)); return l.every(z => z?.r === 't') ? [{ op: 'distruggi', di: { r: 'piu', l } }] : null; }
  if (m = b.match(/^double the number of each kind of counter on (.+)$/)) { if (m[1] === 'any number of target permanents') { x.tg.push({ f: { perm: 1 }, n: 99, min: 0 }); o = { r: 't', i: x.tg.length - 1 }; } else { const z = m[1].match(/^up to (two) (target .+)$/); o = ogg(z ? z[2].replace('creatures and/or artifacts', 'creature or artifact') : m[1], x); if (z && o?.r === 't') { x.tg[o.i].n = 2; x.tg[o.i].min = 0; } else if (z) return null; } return o ? [{ op: 'raddtutti', di: o }] : null; }
  if (m = b.match(/^attach target (Aura|Equipment|Aura or Equipment) you control to target creature you control$/)) { x.tg.push({ f: { st: m[1].split(' or '), c: 'y' }, n: 1, min: 1 }); q = { r: 't', i: x.tg.length - 1 }; o = ogg('target creature you control', x); return o ? [{ op: 'attacca', che: q, di: o }] : null; }
  if (m = b.match(/^(you )?(draw cards|gain life|lose life) equal to the (power|toughness|mana value) of (target .+)$/)) { o = ogg(m[4], x); return o ? [{ op: /draw/.test(m[2]) ? 'pesca' : /gain/.test(m[2]) ? 'guadagna' : 'perdi', n: { val: { power: 'pw', toughness: 'th', 'mana value': 'mv' }[m[3]], di: o } }] : null; }
  if (m = b.match(/^target (player|opponent) can't cast spells this turn$/)) { x.tg.push({ f: { p: 1, ...(m[1] === 'opponent' ? { c: 'o' } : {}) }, n: 1, min: 1 }); return [{ op: 'vieta', chi: { p: 't', i: x.tg.length - 1 }, w: 'nolancio' }]; }
  if (m = b.match(/^discard up to (\w+) cards, then draw that many cards$/)) { q = num(m[1]); return q ? [{ op: 'scartafino', n: q }, { op: 'pesca', n: { ult: 1 } }] : null; }
  if (/^each player discards all the cards in their hand, then draws that many cards minus one$/.test(b)) return [{ op: 'mulinello2', piu: -1 }];
  if (m = b.match(/^whenever (.+?) this turn, (.+)$/)) { const tx = `Whenever ${m[1]}, ${m[2]}.`; if (/~|\bthat\b|\bX\b|target/.test(m[2].replace(/that (?:much|many)/g, '')) || /~/.test(m[1])) return null; const l = L.leggi({ name: '§', type_line: 'Enchantment', oracle_text: tx }); return l.no.length || l.ab.length !== 1 || l.ab[0].k !== 'trig' ? null : [{ op: 'emblema', tx: [tx], turno: 1 }]; }
  if (m = b.match(/^target opponent gets an emblem with ["“](.+?)["”]$/)) { const l = L.leggi({ name: '§', type_line: 'Enchantment', oracle_text: m[1] }); if (l.no.length || !l.ab.length) return null; x.tg.push({ f: { p: 1, c: 'o' }, n: 1, min: 1 }); return [{ op: 'emblema', tx: [m[1]], chi: { p: 't', i: x.tg.length - 1 } }]; }
  if (/^copy (?:that spell|it)$/.test(b) && x.lancio) { o = ogg('that spell', x); return o ? [{ op: 'copiamagia', di: o, nuovi: 0 }] : null; }
  if (m = b.match(/^you may copy (?:that spell|it)$/)) { e = una('Copy that spell', x); return e && [{ op: 'forse', e }]; }
  if (/^take an extra turn after this one$/.test(b)) return null;
  if (m = b.match(/^~ deals (\d+) damage to (.+?) and (\d+) damage to each of up to (\w+) other targets$/)) { q = num(m[4]); e = una(`~ deals ${m[1]} damage to ${m[2]}`, x); if (!e || !q) return null; x.tg.push({ f: { any: 1 }, n: q, min: 0 }); return [...e, { ...e[0], n: +m[3], a: { r: 't', i: x.tg.length - 1 } }]; }
}
// più frasi insieme
export function insieme6(LL, i, out, x) {
  const s = LL[i], d = LL[i + 1] || '', resto = LL.slice(i).join(' '), tutte = LL.length - i, { una, cond } = L, p = out.at(-1); let m, e, c; const via = (n, ...l) => { out.push(...l); return n; };
  if ((m = s.match(/^(?:Then )?you may pay (\d+) life\.$/i)) && /^If you do, /.test(d) && !/^If you do, .*\bif you don't/i.test(resto)) { if (/^If you don't/.test(LL[i + 2] || '')) return 0; const z = [x.tg.length, x.it, x.altra]; e = una(mai1(d.slice(11)), x); if (!e) { [x.tg.length, x.it, x.altra] = z; return 0; } return via(2, { op: 'pagavia', c: { vita: +m[1] }, e }); }
  if ((m = s.match(/^(?:Then |then )?(that player |you |target player )?discards? (two) cards unless (?:you|they|that player) discards? (an? .+?) cards?\.$/i))) { const f = L.filtro(m[3].replace(/^an? /, '') + ' card'); if (!f) return -1; const chi = /that player|target/i.test(m[1] || '') ? x.tg.length && x.tg[0].f.p ? { p: 't', i: 0 } : null : tu; if (!chi) return -1; return via(1, { op: 'scartase', n: 2, f: { ...f, card: undefined }, chi }); }
  if ((m = s.match(/^You may discard up to (\w+) cards\.$/i)) && num(m[1]) && /^If you do, draw that many cards\.$/.test(d)) return via(2, { op: 'scartafino', n: num(m[1]) }, { op: 'pesca', n: { ult: 1 } });
  if (/^You may discard all the cards in your hand\.$/i.test(s) && /^If you do, draw that many cards\.$/.test(d)) return via(2, { op: 'forse', e: [{ op: 'scarta', n: 99 }, { op: 'pesca', n: { ult: 1 } }] });
  if (/^Take an extra turn after this one\.$/.test(s) && /^At the beginning of that turn's end step, you lose the game\.$/.test(d)) return via(2, { op: 'turnoextra' }, { op: 'perdidopo' });
  if (/^Add (?:\{[WUBRGC]\})+\.$/i.test(s) && /^Until end of combat, you don't lose this mana as steps (?:and phases )?end\.$/.test(d)) { e = una(s, x); return e?.length === 1 ? via(2, { ...e[0], tiene: 'comb' }) : -1; }
  if ((m = s.match(/^If (?:that (?:permanent|creature|spell|artifact)|that spell's|its)(?: had| was|'s)? ?mana value(?: was)? (\d+) or less, (.+)\.$/)) && x.tg.length === 1 && p) { e = una(mai1(m[2]), x); return e ? via(1, { op: 'se', c: { di: { r: 't', i: 0 }, f: { mv: ['<=', +m[1]] }, prima: 1 }, e }) : -1; }
  if ((m = s.match(/^If (?:you controlled (?:that permanent|that creature|it)|that (?:permanent|creature) was (legendary)), (.+)\.$/)) && p && x.tg.length === 1) { e = una(mai1(m[2]), x); return e ? via(1, { op: 'se', c: { di: { r: 't', i: 0 }, f: m[1] ? { sup: 'Legendary' } : {}, ...(m[1] ? {} : { eramio: 1 }), prima: 1 }, e }) : -1; }
  if ((m = s.match(/^For each (.+?) destroyed this way, (?:you )?(create an? (?:tapped )?.+ token)\.$/)) && p?.op === 'distruggi') { const f = L.filtro(m[1]); e = f && una(mai1(m[2]), x); return e?.length === 1 && e[0].n === 1 ? via(1, { ...e[0], n: { distrutti: f } }) : -1; }
  if ((m = s.match(/^You gain (\d+ )?life equal to the number of creatures you controlled that were destroyed this way\.$/)) && p?.op === 'distruggi') return via(1, { op: 'guadagna', n: { distrutti: { ty: ['Creature'] }, miei: 1 } });
  if (/^You may choose new targets for the copy\.$/.test(s) && ['paga', 'forse', 'se'].includes(p?.op) && p.e?.at(-1)?.op === 'copiamagia') { p.e.at(-1).nuovi = 1; return 1; }
  if (/^You may copy (?:that spell|it)\.$/i.test(s)) { e = una('Copy that spell', x); if (!e) return -1; if (/^You may choose new targets for the copy\.$/.test(d)) return via(2, { op: 'forse', e: e.map(z => ({ ...z, nuovi: 1 })) }); return via(1, { op: 'forse', e }); }
  if (/^This mana can't be spent to cast nonartifact spells\.$/.test(s) && p?.op === 'mana') { p.m = { ...p.m, solo: { ty: ['Artifact'] }, abil: 1 }; return 1; }
  if ((m = s.match(/^Spend this mana only to activate abilities(?: of (creature|artifact|land)(?: source)?s)?\.$/)) && p?.op === 'mana') { p.m = { ...p.m, solo: { mai: 1 }, abil: m[1] ? { ty: [mai1(m[1])] } : 1 }; return 1; }
  if (/^Spend this mana only to cast spells you don't own\.$/.test(s) && p?.op === 'mana') { p.m = { ...p.m, solo: { own: 'o' } }; return 1; }
  if (/^Spend this mana only to cast a spell from anywhere other than your hand\.$/.test(s) && p?.op === 'mana') { p.m = { ...p.m, solo: { fuorimano: 1 } }; return 1; }
  return 0;
}
export function evento7(s, x) {
  let m, e; const { evento, filtro } = L;
  if (/^you're dealt damage$/.test(s)) return [{ t: 'dannog', di: 'tu' }];
  if (/^you play a card from exile$/.test(s)) return [{ t: 'giocaterra', di: 'tu', dada: 'es' }, { t: 'lancia', di: 'tu', dada: 'es', f: { sp: 1 } }];
  if (m = s.match(/^you play an? (.+?) or cast an? (.+? spell)$/)) { const a = filtro(m[1]), b = filtro(m[2]); return a && b && a.ty?.includes('Land') ? [{ t: 'giocaterra', di: 'tu', f: a }, { t: 'lancia', di: 'tu', f: b }] : null; }
  if (m = s.match(/^(you put )?(?:an?|one or more) (?:([+-]1\/[+-]1) )?counters? (?:(?:is|are) put )?on (?:(another) |an? )?(.+)$/)) { if (!m[1] === !/ put on /.test(s)) return null; const f = filtro((m[3] ? 'another ' : '') + m[4]); return f && !f.sp && !f.z && !f.p ? [{ t: 'segnata', f, ...(m[2] ? { c: m[2] } : {}), ...(m[1] ? { damio: 1 } : {}) }] : null; }
  if (/^an opponent commits a crime$/.test(s)) return [{ t: 'crimine', di: 'avv' }];
  if (/^a player draws their second card each turn$/.test(s)) return [{ t: 'pesca', di: 'ogni', nth: 2 }];
  if (/^equipped creature attacks alone$/.test(s)) return [{ t: 'attaccasola', att: 1 }];
  if (/^a card leaves your graveyard$/.test(s)) return [{ t: 'lasciagy', f: { own: 'y' } }];
  if (m = s.match(/^a source you control deals (?:(\w+) or more )?(noncombat |combat )?damage to (an opponent|a player)$/)) { const n = m[1] ? num(m[1]) : 0; return m[1] && !n ? null : [{ t: 'dannog', di: /opp/.test(m[3]) ? 'avv' : 'ogni', f: { c: 'y' }, ...(m[2] === 'noncombat ' ? { ncomb: 1 } : {}), ...(n ? { almeno: n } : {}) }]; }
  if ((m = s.match(/^(.+) during your turn$/)) && (e = evento(m[1], x))) return e.map(z => ({ ...z, suotu: 1 }));
  if ((m = s.match(/^(a player attacks) with (\w+) or more creatures$/)) && num(m[2])) return null;
}
export function cond6(s) {
  if (/^~ is attached to a creature$/.test(s)) return { segno: 'att' }; if (/^each player has 10 or less life$/.test(s)) return { tutte: [{ vita: 'tu', le: 10 }, { vita: 'avv', le: 10 }] };
  let m; if (m = s.match(/^you control (\w+) or more permanents you don't own$/)) return num(m[1]) ? { n: { perm: 1, c: 'y', own: 'o' }, ge: num(m[1]) } : null; if (m = s.match(/^you have at least (\d+) life more than your starting life total$/)) return { vita: 'tu', ge: 20 + +m[1] };
  if (/^you have the most life or are tied for most life$/.test(s)) return { non: { vitapiu: -1 } };
  if (m = s.match(/^you've cast (two|three) or more noncreature spells this turn$/)) return { lanciatinc: num(m[1]) };
  if (/^an opponent controls no basic lands$/.test(s)) return { n: { sup: 'Basic', ty: ['Land'], c: 'o' }, le: 0 };
  if (/^there are four or more card types among cards in your graveyard$/.test(s)) return { delirio: 1 };
  if (/^it's not (?:their|that player's) turn$/.test(s)) return { suoturno: 0 };
  if (m = s.match(/^there are (\d+|\w+) or more ([a-z]+) counters on ~$/)) { const n = num(m[1]); return n ? { ctr: m[2], di: { r: 'self' }, ge: n } : null; }
}
export function perOgni6(s) { if (/^color of mana spent to cast (?:it|~)$/.test(s)) return { colspesi: 1 }; if (/^opponent$/.test(s)) return 1; }
export function quanto6(s) { if (/^the number of colors of mana spent to cast (?:it|~)$/.test(s)) return { colspesi: 1 }; if (/^the number of opponents you have$/.test(s)) return 1; }
export function statica7(s, x, C) {
  let m, f, q, c; const { filtro, perOgni, quanto, cond } = L;
  if (/^You may cast spells from your hand without paying their mana costs$/.test(s)) return st({ gioc: 'tu', r: 'gratismano', fc: {} });
  if (m = s.match(/^You may cast ([A-Z][a-z]+|creature|artifact) spells without paying their mana costs$/)) { f = filtro(m[1] + ' spells'); return f && st({ gioc: 'tu', r: 'gratismano', fc: { ...f, sp: undefined } }); }
  if (m = s.match(/^Any player may cast (.+? )?spells as though they had flash$/)) { f = m[1] ? filtro(m[1] + 'spells') : null; return m[1] && !f ? null : st({ gioc: 'ogni', r: 'lampof', ...(f ? { fc: { ...f, sp: undefined } } : {}) }); }
  if (/^Each player can't cast more than one noncreature spell each turn$/.test(s)) return st({ gioc: 'ogni', r: 'unlancioNC' });
  if (/^You may play historic lands and cast historic spells from the top of your library$/.test(s)) return st({ gioc: 'tu', r: 'dacima', fc: { storico: 1 } });
  if (/^Whenever you tap a nonland permanent for mana, add one mana of any type that permanent produced$/.test(s)) return st({ piumana: 'stesso', f: { perm: 1, no: ['Land'], c: 'y' } });
  if (m = s.match(/^~ enters with twice X \+1\/\+1 counters on it$/)) return [{ k: 'entra', c: '+1/+1', n: { mul: 2, q: 'X' } }];
  if (m = s.match(/^The (first|second)(?: (.+?))? spell you cast each turn costs \{(\d+)\} less to cast$/)) { f = m[2] ? filtro(m[2] + ' spell') : { sp: 1 }; return f && st({ sconto: +m[3], f, di: 'tu', ordine: m[1] === 'first' ? 0 : 1 }); }
  if (m = s.match(/^(During your turn, )?(?:(.+?) spells|[Ss]pells) you cast(?: (with .+?|from your graveyard))? cost \{(\d+)\} less to cast(?: for each (.+))?$/)) {
    if (!m[1] && !m[5] && !/graveyard/.test(m[3] || '')) return null; const dagy = /graveyard/.test(m[3] || ''); f = m[2] || m[3] && !dagy ? filtro(`${m[2] ? min1(m[2]) + ' ' : ''}spells${m[3] && !dagy ? ' ' + m[3] : ''}`) || filtro(`${m[2] || ''} spells${m[3] && !dagy ? ' ' + m[3] : ''}`.trim()) : { sp: 1 }; if (!f) return null; if (m[5]) { q = perOgni(m[5], x); if (!q) return null; q = +m[4] === 1 ? q : { mul: +m[4], q }; }
    return st({ sconto: q || +m[4], f, ...(dagy ? { dagy: 1 } : {}), di: 'tu', ...(m[1] ? { se: { mio: 1 } } : {}) });
  }
  if (m = s.match(/^Spells your opponents cast during your turn cost \{(\d+)\} more to cast$/)) return st({ sconto: -m[1], f: { sp: 1 }, di: 'avv', se: { mio: 1 } });
  if (m = s.match(/^Spells you cast that target (?:a|an) (.+?) cost \{(\d+)\} less to cast$/)) { f = filtro(m[1]); return f && !f.p ? st({ sconto: +m[2], f: { sp: 1 }, di: 'tu', tgs: f }) : null; }
  if (m = s.match(/^Equip abilities you activate cost \{(\d+)\} less to activate$/)) return st({ scontoab: +m[1], f: { c: 'y' }, soloeq: 1 });
  if (m = s.match(/^Activated abilities of (.+?) cost \{(\d+)\} less to activate$/)) { f = filtro(m[1]); return f && st({ scontoab: +m[2], f, afondo: 1 }); }
  if (/^Prevent all damage that would be dealt to you$/.test(s)) return st({ gioc: 'tu', r: 'nodanni' });
  if (/^Prevent all noncombat damage that would be dealt to you and other permanents you control$/.test(s)) return [...st({ gioc: 'tu', r: 'nodanninc' }), ...st({ f: { perm: 1, c: 'y', altro: 1 }, regole: ['nodannonc'] })];
  if (m = s.match(/^Prevent all noncombat damage that would be dealt to (.+)$/)) { f = m[1] === 'you' ? 0 : filtro(m[1]); return f === 0 ? st({ gioc: 'tu', r: 'nodanninc' }) : f && !f.p ? st({ f, regole: ['nodannonc'] }) : null; }
  if (/^You can't lose the game and your opponents can't win the game$/.test(s)) return st({ gioc: 'tu', r: 'noperde' });
  if (m = s.match(/^Nonbasic lands are (?:(Plains)|(Island|Swamp|Mountain|Forest)s)$/)) return st({ f: { ty: ['Land'], nsu: 'Basic' }, terra: m[1] || m[2] });
  if (/^Each player may play an additional land on each of their turns$/.test(s)) return st({ gioc: 'ogni', r: 'terrapiu' });
  if (/^Combat damage can't be prevented$/.test(s)) return st({ gioc: 'ogni', r: 'noprevc' });
  if (m = s.match(/^If an opponent would mill one or more cards, they mill (twice that many cards|that many cards plus (\w+)) instead$/)) { q = m[2] ? num(m[2]) : 0; return m[2] && !q ? null : st({ rim: 'macina', ...(q ? { piu: q } : { mul: 2 }) }); }
  if (/^If a source would deal damage to an opponent, it deals double that damage to that player instead$/.test(s)) return st({ rim: 'danno', mul: 2, ogni: 1, avv: 1, sologioc: 1 });
  if (m = s.match(/^(Creatures|Permanents) entering( or dying)? don't cause abilities (?:of permanents (your opponents) control )?to trigger$/)) return st({ zitto: ['entra', ...(m[2] ? ['muore', 'cimitero'] : [])], fo: m[1] === 'Creatures' ? { ty: ['Creature'] } : {}, ...(m[3] ? { deglialtri: 1 } : {}) });
  if (/^You (?:may|can) spend mana as though it were mana of any color$/.test(s)) return st({ gioc: 'tu', r: 'manaqual' });
  if (m = s.match(/^You can spend mana of any type to cast (.+? )?spells$/)) { f = m[1] ? filtro(m[1] + 'spells') : { sp: 1 }; return f && st({ gioc: 'tu', r: 'manaqualf', fc: { ...f, sp: undefined } }); }
  if (m = s.match(/^For each \{([WUBRG])\} in a cost, you may pay 2 life rather than pay that mana$/)) return st({ gioc: 'tu', r: 'fir' + m[1] });
  if (m = s.match(/^(Each nonland permanent|Each permanent|Each creature) you control is all colors$/)) { f = filtro(m[1].slice(5) + ' you control'); return f && st({ f, tuttico: 1 }); }
  if (m = s.match(/^Creatures your opponents control have base toughness (\d+)$/)) return st({ f: { ty: ['Creature'], c: 'o' }, base: [null, +m[1]] });
  if (m = s.match(/^(Spells you cast .+|Spells) can't be countered$/)) { f = m[1] === 'Spells' ? { sp: 1 } : filtro('spells ' + m[1].slice(15)); return f && st({ nonann: f, ...(m[1] === 'Spells' ? { ditutti: 1 } : {}) }); }
  if (m = s.match(/^~ enters with an? ([a-z]+|\+1\/\+1) counter on it for each color of mana spent to cast it$/)) return [{ k: 'entra', c: m[1], n: { colspesi: 1 } }];
}
