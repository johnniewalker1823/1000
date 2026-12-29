// Quarto gruppo di formule del lettore, stesso patto: o la frase è capita per intero, o niente. Provate dopo tutte le altre (tranne insieme5, che viene prima).
// Nessun nome di carta: qui si leggono solo modi di dire.
import { COL, L } from './lettore.js';
const io = { r: 'self' }, ult = { r: 'ult' }, tu = { p: 'tu' }, avv = { p: 'avv' }, min1 = s => s[0].toLowerCase() + s.slice(1), mai1 = s => s[0].toUpperCase() + s.slice(1);
const st = e => [{ k: 'stat', ...e }], gr = (di, r, e) => [{ k: 'stat', gioc: di, r, ...e }], TIPO = { artifact: 'Artifact', enchantment: 'Enchantment', creature: 'Creature', land: 'Land' };
const NUM = { a: 1, an: 1, one: 1, two: 2, three: 3, four: 4, five: 5, six: 6, seven: 7, eight: 8, nine: 9, ten: 10, eleven: 11, twelve: 12, thirteen: 13, fourteen: 14, fifteen: 15, sixteen: 16, twenty: 20, thirty: 30, forty: 40, fifty: 50 }, num = w => NUM[w] ?? (/^\d+$/.test(w) ? +w : null);
const FATTI = ['Treasure', 'Food', 'Clue', 'Map', 'Blood', 'Gold', 'Powerstone', 'Junk'], ORD = { first: 1, second: 2, third: 3, fourth: 4, fifth: 5 };
// «except it's an artifact in addition to its other types and it has haste»: le differenze di una copia
export function eccezioni(s, nome) {
  const z = {}; s = s.replace(/\b(?:the token|that token|they)\b/g, 'it').replace(/\bit're\b/g, "it's").replace(/\bit have\b/g, 'it has').replace(/\bthey're\b/g, "it's"); let m, k;
  for (const p of s.split(/, and (?=(?:it|its|his|her|he|she)\b)|, (?=(?:it|its|his|her|he|she)\b)| and (?=(?:it|its|his|her|he|she)\b)/)) {
    if (/^it (?:isn't|is not) legendary$/.test(p)) z.nonleg = 1; else if (/^(?:it's|he's|she's) (?:still )?legendary(?: in addition to (?:its|his|her) other types)?$/.test(p)) z.leg = 1;
    else if (/^(?:its|his|her) name is ~$/.test(p)) { if (!nome) return null; z.nome = nome; }
    else if (m = p.match(/^(?:it|he|she) has "(.+)"$/)) { const t = m[1].replace(/([^.])$/, '$1.'); if (/this ability/.test(t) || L.leggi({ name: '~', type_line: 'Creature', oracle_text: t }).no.length) return null; z.tx = [...(z.tx || []), t]; }
    else if (m = p.match(/^(?:it|he|she) has ([a-z, ]+)$/)) { k = L.parole(m[1]); if (!k || k.macro) return null; z.kw = { ...z.kw, ...k }; }
    else if (m = p.match(/^it enters with (an|two|three|four) additional \+1\/\+1 counters? on it( if it's a creature)?$/)) z[m[2] ? 'piucre' : 'piu'] = num(m[1]);
    else if (m = p.match(/^(?:it's|he's|she's) (?:an? )?(?:(\d+)\/(\d+) )?(.*?)( in addition to (?:its|his|her) other (?:types|colors and types|creature types))?$/)) {
      const piu = !!m[4]; if (m[1]) { z.p = +m[1]; z.t = +m[2]; } const ty = [], sti = [], co = []; for (const w of m[3].split(/,? and |, | /)) { if (!w) continue; if (COL[w]) co.push(COL[w]); else if (TIPO[w]) ty.push(TIPO[w]); else if (/^[A-Z][a-z]+$/.test(w)) sti.push(w); else return null; }
      if (!piu && (ty.length || sti.length && !m[1])) return null; if (co.length) { if (piu) return null; z.co = co; } if (ty.length) z.ty = ty; if (sti.length) z[piu ? 'st' : 'stx'] = sti; if (!m[1] && !m[3]) return null; }
    else return null;
  }
  return z;
}
/* ---------- condizioni ---------- */
export function cond5(s, x) {
  let m, f; const { filtro, it } = L;
  if (/^you have the city's blessing$/.test(s)) return { citta: 1 }; if (/^you've committed a crime this turn$/.test(s)) return { crimine: 1 };
  if (m = s.match(/^you control at least (\w+) other (.+)$/)) { f = filtro('other ' + m[2]) || filtro('another ' + m[2].replace(/s$/, '')); return f && num(m[1]) && (x.trig ? { n: { ...f, c: 'y', altro: undefined }, ge: num(m[1]) + 1 } : { n: { ...f, c: 'y', altro: 1 }, ge: num(m[1]) }); }
  if (m = s.match(/^you control (\w+) or (more|fewer) (.+)$/)) { f = filtro(m[3]); return f && num(m[1]) && { n: { ...f, c: 'y' }, [m[2] === 'more' ? 'ge' : 'le']: num(m[1]) }; }
  if (m = s.match(/^an opponent controls (\w+) or more (.+)$/)) { f = filtro(m[2]); return f && num(m[1]) && { n: { ...f, c: 'o' }, ge: num(m[1]) }; }
  if (m = s.match(/^you have (\w+) or more (.+?) in your graveyard$/)) { f = filtro(m[2] + ' in your graveyard'); return f && num(m[1]) && { n: f, ge: num(m[1]) }; }
  if (m = s.match(/^you have exactly (\w+) cards in (?:your )?hand$/)) return num(m[1]) !== null && { mano: 'tu', ge: num(m[1]), le: num(m[1]) }; if (m = s.match(/^you have fewer than (\w+) cards in (?:your )?hand$/)) return num(m[1]) && { mano: 'tu', le: num(m[1]) - 1 };
  if (/^your library has no cards in it$/.test(s)) return { lib0: 1 }; if (m = s.match(/^a player lost (\d+) or more life this turn$/)) return { persoqual: +m[1] };
  if (m = s.match(/^(~|it|that creature) has fewer than (\w+) (.+?) counters on it$/)) return num(m[2]) && { ctr: m[3], di: m[1] === '~' ? io : it(x), le: num(m[2]) - 1 };
  if (m = s.match(/^you've drawn (\w+) or more cards this turn$/)) return num(m[1]) && { q: { pescato: 1 }, ge: num(m[1]) }; if (/^you've drawn more than one card this turn$/.test(s)) return { q: { pescato: 1 }, ge: 2 };
  if (m = s.match(/^you've gained (\d+) or more life this turn$/)) return { guad: +m[1] }; if (m = s.match(/^you have (\d+) or more life than an opponent$/)) return { vitadiff: +m[1] };
}
/* ---------- quantità ---------- */
export function quanto5(s, x) {
  let m, q; const { quanto, filtro } = L; if (m = s.match(/^the greatest number of (.+) (?:an opponent controls|controlled by an opponent)$/)) { q = filtro(m[1]); return q && { n: { ...q, c: 'o' } }; }
  if (/^the number of experience counters you have$/.test(s)) return { exp: 1 }; if (/^the number of cards you've drawn this turn$/.test(s)) return { pescato: 1 }; if (m = s.match(/^(the number of .+) minus (one|two|\d+)$/)) { q = quanto(m[1], x); return q && { piu: -num(m[2]), q }; }
  if (/^the (?:amount of )?life (?:they|your opponents|each opponent) lost this turn$/.test(s)) return { perso: 1 };
}
export function perOgni5(s, x) {
  if (/^1 life your opponents have lost this turn$/.test(s)) return { perso: 1 }; if (/^experience counter you have$/.test(s)) return { exp: 1 }; if (/^card you've drawn this turn$/.test(s)) return { pescato: 1 };
  const m = s.match(/^of (your|the) (.+?) you control$/); if (m) return null;
}
/* ---------- eventi ---------- */
export function evento5(s, x) {
  let m, f; const { filtro } = L, DI = { you: 'tu', 'an opponent': 'avv', 'a player': 'ogni' };
  if (/^the Ring tempts you$/.test(s)) return [{ t: 'anello', di: 'tu' }]; if (/^you commit a crime$/.test(s)) return [{ t: 'crimine', di: 'tu' }];
  if (m = s.match(/^(you|an opponent|a player) discards? (?:a|an) (.+ card)$/)) { f = filtro(m[2]); return f && [{ t: 'scarta', di: DI[m[1]], f: { ...f, z: undefined } }]; } if (/^you cycle or discard another card$/.test(s)) return [{ t: 'scarta', di: 'tu', f: { altro: 1 } }];
  if (m = s.match(/^you put one or more (-1\/-1|[a-z]+) counters on (?:a|an) (.+)$/)) { f = filtro(m[2]); return f && [{ t: 'segnata', f, c: m[1], daio: 1 }]; }
  if (m = s.match(/^one or more (.+? )?cards are put into your graveyard from your library$/)) { f = m[1] ? filtro(m[1] + 'cards') : {}; return f && [{ t: 'cimitero', f: { ...f, own: 'y' }, dada: 'lib', gruppo: 1, tutti: 1 }]; }
  if (/^a source deals damage to ~$/.test(s)) return [{ t: 'ferita', self: 1 }]; if (/^a source you control deals noncombat damage to an opponent$/.test(s)) return [{ t: 'dannog', di: 'avv', ncomb: 1, f: { c: 'y' } }];
  if (/^you cast your first spell during each opponent's turn$/.test(s)) return [{ t: 'lancia', di: 'tu', nth: 1, tuavv: 1 }]; if (/^you cast your first instant or sorcery spell each turn$/.test(s)) return [{ t: 'lancia', di: 'tu', nthis: 1 }];
  if (m = s.match(/^~ enters or deals combat damage to a player$/)) return [{ t: 'entra', self: 1 }, { t: 'dannocomb', self: 1 }]; if (m = s.match(/^(?:a|an) (.+?) becomes the target of a spell$/)) { f = filtro(m[1]); return f && !f.card && [{ t: 'mirata', f, mg: 1 }]; }
  if (m = s.match(/^(?:a|an) (.+?) becomes (un)?tapped$/)) { f = filtro(m[1]); return f && !f.card && [{ t: m[2] ? 'stappata' : 'tappata', f }]; } if (m = s.match(/^(?:a|an) (.+?) deals (combat )?damage to you$/)) { f = filtro(m[1]); return f && [{ t: m[2] ? 'dannocomb' : 'dannog', di: 'tu', f }]; }
  if (/^an opponent casts a spell from anywhere other than their hand$/.test(s)) return [{ t: 'lancia', di: 'avv', altrove: 1 }]; if (m = s.match(/^an opponent taps (?:a|an) (.+) for mana$/)) { f = filtro(m[1]); return f && [{ t: 'tapmana', f: { ...f, c: 'o' } }]; }
  if (m = s.match(/^(?:a|an|another) (.+?) is exiled from the battlefield$/)) { f = filtro((/^another/.test(s) ? 'another ' : '') + m[1]); return f && !f.card && [{ t: 'esiliato', f }]; } if (m = s.match(/^a player attacks with (\w+) or more creatures$/)) return num(m[1]) && [{ t: 'attaccate', di: 'ogni', almeno: num(m[1]) }];
  if (/^~ is put into a graveyard from anywhere$/.test(s)) return [{ t: 'cimitero', z: 1, selfgy: 1 }]; if (m = s.match(/^one or more other (.+?) leave the battlefield without dying$/)) { f = filtro('other ' + m[1]) || filtro(m[1]); return f && [{ t: 'esce', f: { ...f, altro: 1 }, vivo: 1, gruppo: 1 }]; }
  if (m = s.match(/^a permanent you control enters tapped$/)) return [{ t: 'entra', f: { perm: 1, c: 'y', tap: 1 } }]; if (m = s.match(/^a (?:creature|permanent) an opponent controls becomes tapped$/)) return [{ t: 'tappata', f: { perm: 1, c: 'o', ...(/creature/.test(s) ? { ty: ['Creature'] } : {}) } }];
  if (m = s.match(/^one or more (.+?) deal combat damage to one or more players$/)) { f = filtro(m[1]); return f && [{ t: 'dannocomb', f, gruppo: 1 }]; }
}
/* ---------- effetti continui ---------- */
export function statica5(s, x, C) {
  let m, f, q; const { filtro } = L, S = L.statica;
  if (/^Ascend$/.test(s)) return st({ ascendi: 1 }); if (/^(?:Each opponent|Your opponents) can cast spells only any time they could cast a sorcery$/.test(s)) return gr('avv', 'soloLento'); if (/^If you would proliferate, proliferate twice instead$/.test(s)) return gr('tu', 'prolif2');
  if (/^During your turn, you may activate equip abilities any time you could cast an instant$/.test(s)) return gr('tu', 'equipist', { se: { mio: 1 } }); if (/^You may activate equip abilities any time you could cast an instant$/.test(s)) return gr('tu', 'equipist');
  if (m = s.match(/^((?:.+ )?spells) you control can't be countered$/i)) { f = filtro(min1(m[1])); return f && st({ nonann: f }); }
  if (m = s.match(/^Prevent all (combat |noncombat )?damage that would be dealt (to|by) (.+)$/)) { if (/^non/.test(m[1] || '') || / and /.test(m[3]) || / you$|players/.test(m[3])) return null; const r = [(m[2] === 'to' ? 'nodanno' : 'nofa') + (m[1] ? 'c' : '')]; if (m[3] === '~') return st({ self: 1, regole: r }); if (/^(?:enchanted|equipped) creature$/.test(m[3])) return st({ att: 1, regole: r }); f = filtro(m[3]); return f && !f.z && !f.sp && !f.any && !f.p && st({ f, regole: r }); }
  if (m = s.match(/^You may have ~ enter( tapped)? as a copy of (?:a|an|any|another) (.+?)( on the battlefield)?, except (.+)$/)) { f = filtro(m[2]); q = f && !f.z && !f.sp && eccezioni(m[4], C.name); return q ? [{ k: 'entra', sce: 'copia', f, z: q, ...(m[1] ? { tap: 1 } : {}) }] : null; }
  if (/^If (?:a source|another source)(?: you control)? would deal damage to an opponent or (?:a )?permanent an opponent controls, (?:it|that source) deals double that damage(?: to that player or permanent)? instead$/.test(s) && !/another/.test(s)) return st({ rim: 'danno', mul: 2, avv: 1, ...(/you control/.test(s) ? {} : { ogni: 1 }) });
  if (m = s.match(/^If (?:a|an) (.+? you control) would deal damage to a permanent or player, it deals double that damage(?: to that permanent or player)? instead$/)) { f = filtro(m[1]); return f && !f.card && st({ rim: 'danno', mul: 2, fo: f }); }
  if (/^If one or more tokens would be created, twice that many of those tokens are created instead$/.test(s)) return st({ rim: 'gettoni', mul: 2, tutti: 1 });
  if (m = s.match(/^(.+) and is goaded$/)) { q = S(m[1], x, C); if (!q || q.some(a => a.k !== 'stat')) return null; const a = q[0], w = a.self ? { self: 1 } : a.att ? { att: 1 } : a.f ? { f: a.f } : null; return w && [...q, ...st({ ...w, regole: ['deveatt'] })]; }
  if (m = s.match(/^(.+ you control) and (other .+ you control) (get|have|gain) (.+)$/)) { const a = filtro(min1(m[1])), b = filtro(m[2]); q = a && b && S(`Creatures you control ${m[3]} ${m[4]}`, x, C); return q && q.every(e => e.k === 'stat' && e.f) ? q.map(e => ({ ...e, f: { or: [a, { ...b, altro: 1 }] } })) : null; }
  if (m = s.match(/^You, ((?:.+?, )*.+?),? and (.+?) have (hexproof|shroud)$/)) { const F = [...m[1].split(', '), m[2]].map(w => filtro(w)); return F.every(w => w && !w.z && !w.sp) ? [...gr('tu', m[3] === 'shroud' ? 'velato' : 'inviol'), ...st({ f: { or: F }, kw: { [m[3]]: 1 } })] : null; }
}
/* ---------- frasi ---------- */
const reg = (r, c) => r + (c ? 'c' : '');
export function una5(s, x, b) {
  let m, o, q, f, e, y; const { ogg, filtro, quanto, una, cond, perOgni } = L, uno = e => [e], tuo = o => o?.r === 't';
  if (/^the Ring tempts you$/.test(b)) return uno({ op: 'anello' }); if (m = b.match(/^you get (an|\w+) experience counters?$/)) return num(m[1]) && uno({ op: 'esperienza', n: num(m[1]) });
  if (m = b.match(/^you and (target opponent|target player|that player|each opponent) each (\w+)( .+)$/)) { e = una(`You ${m[2]}${m[3]}`, x); y = e && una(`${mai1(m[1])} ${m[2]}s${m[3]}`, x); return y && [...e, ...y]; }
  if (m = b.match(/^two target players each (\w+)( .+)$/)) return una(`Each player ${m[1]}s${m[2]}`, x);
  if (m = b.match(/^create (an? \d+\/\d+ .+)$/)) { const P = m[1].split(/(?:, and |, | and )(?=an? \d+\/\d+ )/); if (P.length > 1 && P.every(p => /token/.test(p))) { e = []; for (const p of P) { y = una(`Create ${p}`, x); if (!y) return null; e.push(...y); } return e; } }
  if (m = b.match(/^~ deals (\d+|X) damage to (.+?),? and (\d+|X) damage to (.+)$/)) { e = una(`~ deals ${m[1]} damage to ${m[2]}`, x); const n0 = x.tg.length; y = e && una(`~ deals ${m[3]} damage to ${m[4]}`, x); if (y && /\bother\b|\banother\b/.test(m[4]) && x.tg.length > n0) x.tg[n0].f = { ...x.tg[n0].f, altro: 1 }; return y && [...e, ...y]; }
  if (m = b.match(/^return (.+?) to the battlefield( tapped)?( under (?:your|its owner's|their owner's) control)? with (?:a|an) (\S+) counter on it$/)) { o = ogg(m[1], x) || (m[1] === 'that card' && x.trig ? { r: 'trig' } : null); return o && uno({ op: 'sposta', di: o, a: 'campo', ...(m[2] ? { tap: 1 } : {}), ...(/your/.test(m[3] || '') ? { mio: 1 } : {}), con: m[4] }); }
  if (m = b.match(/^for each opponent, (.+?) that player controls(.*)$/)) return una(`${mai1(m[1])} an opponent controls${m[2]}`, x);
  if (m = b.match(/^for each (.+?), create (a|an) (.+ token.*|.+ token)$/)) { q = perOgni(m[1], x); e = q && una(`Create two ${m[3].replace(/\btoken\b/, 'tokens')}`, x); return e?.length === 1 && e[0].op === 'crea' ? [{ ...e[0], n: q }] : null; }
  if (/^it deals that much damage to each other opponent$/.test(b)) return uno({ op: 'nulla' });
  if (m = b.match(/^create (\w+) tapped (\w+) tokens?$/)) return num(m[1]) && FATTI.includes(m[2]) && uno({ op: 'crea', n: num(m[1]), tk: { fatto: m[2], tap: 1 } });
  if (m = b.match(/^double (.+?)'s power(?: until end of turn)?$/) || b.match(/^double the power of (.+?)(?: until end of turn)?$/)) { if (!/until end of turn$/.test(b) && !x.finoqui) return null; o = ogg(m[1], x); return o && o.r !== 'all' && uno({ op: 'cresci', di: o, p: { val: 'pw', di: o }, t: 0 }); }
  if (m = b.match(/^until end of turn, double (target .+?)'s power and it gains (.+)$/)) { e = una(`Double ${m[1]}'s power until end of turn`, x); y = e && una(`It gains ${m[2]} until end of turn`, x); return y && [...e, ...y]; }
  if (m = b.match(/^each opponent sacrifices (?:a|an) (.+?) with the greatest mana value among (.+?) they control$/)) { f = filtro(m[1]); return f && uno({ op: 'sacmax', chi: avv, f }); }
  if (/^each player gains control of all (creatures|permanents) they own$/.test(b)) return uno({ op: 'proprietari', f: /creatures/.test(b) ? { ty: ['Creature'] } : { perm: 1 } });
  if (/^exile each opponent's graveyard$/.test(b)) return uno({ op: 'esiliagy', chi: avv }); if (m = b.match(/^(up to one target player) puts all the cards from their graveyard on the bottom of their library in a random order$/)) { x.tg.push({ f: { p: 1 }, n: 1, min: 0 }); return uno({ op: 'gyfondo', chi: { p: 't', i: x.tg.length - 1 } }); }
  if (m = b.match(/^prevent all (combat )?damage that would be dealt (?:this turn (to|by) (.+)|(to|by) (.+) this turn)$/)) { const d = m[2] || m[4], w = m[3] || m[5]; if (/ and |^you$|player/.test(w)) return null; f = /s\b/.test(w) && !/target|that|~|it$/.test(w) ? filtro(w) : null; o = f ? (f.z || f.sp || f.any ? null : { r: 'all', f }) : null; return o && uno({ op: 'cresci', di: o, p: 0, t: 0, regole: [reg(d === 'to' ? 'nodanno' : 'nofa', m[1])] }); }
  if (m = b.match(/^search your library for up to that many (.+?) cards, (.+?)(?:, then shuffle)?$/)) { e = una(`Search your library for up to two ${m[1]} cards, ${m[2]}, then shuffle`, x); return e?.[0]?.op === 'cerca' ? [{ ...e[0], n: { ult: 1 } }, ...e.slice(1)] : null; }
  if (m = b.match(/^(target opponent|target player) gains control of ~$/)) { o = ogg(m[1], x); return o && uno({ op: 'cedi', di: io, chi: { p: 't', i: o.i } }); }
  if (/^return (?:that card|it) to its owner's hand at the beginning of the next end step$/.test(b) && x.trig !== undefined) return uno({ op: 'poi', quando: 'fine', tieni: { r: /that card/.test(b) ? 'trig' : 'self' }, e: [{ op: 'sposta', di: { r: 'tenuto' }, a: 'mano' }] });
  if (m = b.match(/^(target instant or sorcery card in your graveyard|target instant card in your graveyard|target sorcery card in your graveyard|each instant and sorcery card in your graveyard) gains flashback until end of turn$/)) { if (/^each/.test(b)) return uno({ op: 'dafb', di: { r: 'all', f: { ty: ['Instant', 'Sorcery'], z: 'gy', own: 'y' } } }); x.tg.push({ f: { ty: /or/.test(m[1].slice(0, 22)) ? ['Instant', 'Sorcery'] : /instant/.test(m[1]) ? ['Instant'] : ['Sorcery'], z: 'gy', own: 'y' }, n: 1, min: 1 }); return uno({ op: 'dafb', di: { r: 't', i: x.tg.length - 1 } }); }
  if (m = b.match(/^put ((?:an? \S+ counter, )*an? \S+ counter,? and an? \S+ counter) on (.+)$/)) { const c = [...m[1].matchAll(/an? (\S+) counter/g)].map(k => k[1]); o = ogg(m[2], x); return o && c.length > 1 && c.map(k => ({ op: 'segna', di: o, c: k, n: 1 })); }
  if (m = b.match(/^create (a|an|X|two|three|four) (tapped )?(?:token that's a copy|tokens that are copies) of (.+?), except (.+)$/)) { o = ogg(m[3], x) || (/^(?:that card|that creature|it)$/.test(m[3]) && x.trig ? { r: 'trig' } : null); q = o && eccezioni(m[4]); return q && !m[2] && (o.r === 't' || o.r === 'self' || o.r === 'trig' || o.r === 'ult' || o.r === 'att') ? uno({ op: 'creacopia', n: m[1] === 'X' ? 'X' : num(m[1]), di: o, mod: q }) : null; }
  if ((m = b.match(/^(.+?) if (.+)$/)) && !/ (?:only|instead|as|even)$/.test(m[1]) && !/^(?:able|possible|you do|you don't|it's a|that)/.test(m[2]) && !/"/.test(b)) { const c = cond(m[2], x); e = c && una(mai1(m[1]), x); return e && !x.tg.length && uno({ op: 'se', c, e }); }
}
/* ---------- frasi che vanno lette insieme ---------- */
export function insieme5(LL, i, out, x) {
  const s = LL[i], d = LL[i + 1] || '', { ogg, filtro, una, cond, quanto, frasi, perOgni } = L, p = out.at(-1), resto = LL.slice(i).join(' '), tutte = LL.length - i; let m, e, o, f, q; const via = (n, ...l) => { out.push(...l); return n; };
  if ((m = s.match(/^(?:It's|That creature is|That creature's|Those creatures are|They're|It is) (?:an? )?([A-Z][a-z]+(?: [A-Z][a-z]+)?s?|black Zombie|white Spirit) in addition to (?:its|their) other (?:colors and types|types|creature types)\.$/)) && p && ['sposta', 'creacopia'].includes(p.op) && (p.op === 'creacopia' || p.a === 'campo')) { const w = m[1].split(' '), co = w.filter(k => COL[k]).map(k => COL[k]); return via(1, { op: 'cresci', di: ult, p: 0, t: 0, diventa: { ty: [], st: w.filter(k => !COL[k]).map(k => k.replace(/s$/, '')) }, ...(co.length ? { colore: co, agg: 1 } : {}), sempre: 1 }); }
  if ((m = s.match(/^(?:If|Then if) this is the (\w+) time this ability has resolved this turn, (.+?)( instead)?\.$/)) && ORD[m[1]]) { const y = una(mai1(m[2]), x); if (!y) return -1; const c = { volte: ORD[m[1]], kv: resto.length }; if (m[3]) { const l = out.splice(0); out.push({ op: 'volta', kv: resto.length }, { op: 'se', c, e: y, no: l }); } else out.push({ op: 'volta', kv: resto.length }, { op: 'se', c, e: y }); return 1; }
  if (m = d.match(/^If you can't, (.+)\.$/)) { e = una(s, x); if (!e || e.length !== 1 || !['sacrificio', 'scarta'].includes(e[0].op)) return 0; const z = x.it; x.it = null; const y = una(mai1(m[1]), x); x.it = z; return y ? via(2, ...e, { op: 'se', c: { q: { ult: 1 }, le: 0 }, e: y }) : -1; }
  if (m = resto.match(/^Reveal the top card of your library and put (?:that card|it) into your hand\. (You lose life equal to its mana value|Each opponent loses X life and you gain X life, where X is that card's mana value|Each opponent loses life equal to its mana value|~ deals damage equal to its mana value to each opponent)\.$/)) { const v = { val: 'mv', di: ult }; return via(tutte, { op: 'rivelauna', chi: tu, f: {}, a: 'mano' }, ...(/^You/.test(m[1]) ? [{ op: 'perdi', n: v }] : /X/.test(m[1]) ? [{ op: 'sia', n: v }, { op: 'perdi', chi: avv, n: 'X' }, { op: 'guadagna', n: 'X' }] : /^~/.test(m[1]) ? [{ op: 'danno', n: v, a: avv }] : [{ op: 'perdi', chi: avv, n: v }])); }
  if ((m = d.match(/^(?:It has|They have|Those tokens have) (".+")$/)) && /^(?:You may )?[Cc]reate /.test(s) && /tokens?\.$/.test(s)) { e = una(s.replace(/\.$/, ` with ${m[1]}`), x); return e ? via(2, ...e) : -1; }
  if (/^Choose a color\.$/.test(s) && (m = d.match(/^Add one mana of that color for each (.+)\.$/))) { q = perOgni(m[1], x); return q ? via(2, { op: 'mana', m: { uno: 'WUBRG', q } }) : -1; }
  if ((m = s.match(/^You may (play|cast) (?:that card|it|those cards|them) for as long as (?:it remains|they remain) exiled(, and (?:mana of any type can be spent to cast (?:that spell|it|them|those spells)|you may spend mana as though it were mana of any (?:color|type) to cast (?:it|them|that spell|those spells)))?\.$/)) && p && ['esiliacima'].includes(p.op)) return via(1, { op: 'puoisempre', di: ult, ...(m[1] === 'cast' ? { nont: 1 } : {}), ...(m[2] ? { col: 1 } : {}) });
  if (/^The flashback cost is equal to (?:its|the card's|their) mana costs?\.$/.test(s) && p?.op === 'dafb') return 1;
  if ((m = resto.match(/^(You may )?(destroy|exile) (.+?)\. If (?:a|an) (creature|permanent|artifact|nontoken creature|token) (?:is|was) (?:destroyed|exiled) this way, (.+)\.$/i)) && !/nontoken|token/.test(m[4])) { e = una(mai1(`${m[2]} ${m[3]}`), x); if (e?.length !== 1 || e[0].op !== 'distruggi') return 0; const y = una(mai1(m[5]), x); if (!y) return -1; const l = [...e, { op: 'se', c: { q: { ult: 1 }, ge: 1 }, e: y }]; return via(tutte, ...(m[1] ? [{ op: 'forse', e: l }] : l)); }
  if (m = resto.match(/^Reveal cards from the top of your library until you reveal (?:a|an) (.+? card)\. Put that card onto the battlefield tapped and the rest on the bottom of your library in a random order\.$/)) { f = filtro(m[1]); return f ? via(tutte, { op: 'finoa', f: { ...f, card: undefined }, a: 'campo', tap: 1, resto: 'fondo' }) : -1; }
  if (m = resto.match(/^(?:You may )?look at the top card of your library\. If it's a land card, you may put it onto the battlefield( tapped)?\. (?:If you don't put the card onto the battlefield, put it into your hand|Otherwise, put (?:it|that card) into your hand)\.$/i)) return via(tutte, { op: 'cimaterra', ...(m[1] ? { tap: 1 } : {}) });
  if (/^Each player may .+ and (?:draw|create|discard|sacrifice)/.test(s)) return -1; // scelte separate per ogni giocatore: non ancora
  return 0;
}
export function mana5(s) { // «two mana in any combination of {U}, {B}, and/or {R}»
  const m = s.match(/^(two|three|four) mana in any combination of ((?:\{[WUBRGC]\}(?:, and\/or |, | and\/or )?)+)$/); if (!m) return null; const c = m[2].replace(/[^WUBRGC]/g, ''), n = num(m[1]); let l = ['']; for (let i = 0; i < n; i++) l = [...new Set(l.flatMap(p => [...c].map(k => [...p, k].sort().join(''))))]; return { fra: l };
}
