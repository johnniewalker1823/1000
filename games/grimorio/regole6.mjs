// Sesta serie di prove del motore: carte inventate, una per ogni meccanica del quinto gruppo di formule.  node games/grimorio/regole6.mjs [v]
import { M, c, tavolo, T, v, va, lancia, su, turno, ok, fine, F4, M4, B4, U4, W4 } from './banco.mjs'; import { leggi } from './lettore.js';
const car = (s, k, g) => M.car(s, T(s, k, g).id), zona = (s, k, g) => T(s, k, g)?.z, tok = (s, t) => s.campo.filter(i => M.car(s, i).st.includes(t)).length, segni = (s, k, q = '+1/+1') => s.o[T(s, k).id].seg?.[q] || 0;
const att = (s, k, F = {}, g = 0, i = 0) => { const L = M.azioni(s, g).filter(a => a.a === 'attiva' && s.o[a.id].k === k)[i]; if (!L) return false; M.rispondi(s, L); va(s, F); return true; };
const upk = (s, F = {}, n = 7) => va(s, F, x => x.n >= n && x.passo === 'pr1' && x.sc?.t === 'priorita'), B8 = [...B4, ...B4], R8 = [...M4, ...M4], G8 = [...F4, ...F4], U8 = [...U4, ...U4], W8 = [...W4, ...W4]; let s, n, g;
const no = (ty, t) => leggi({ name: 'Zoz', type_line: ty, oracle_text: t, mana_cost: '{1}' }).no.length > 0;
// scegliere entrando
c('Bivio', '{W}', 'Enchantment', 'As ~ enters, choose Alba or Notte.\n• Alba — Creatures you control get +2/+2.\n• Notte — When ~ enters, draw two cards.');
s = tavolo({ campo: [...W8, 'Orso'], mano: ['Bivio', 'Bivio'] }); lancia(s, 'Bivio', { modi: () => [0] }); ok(car(s, 'Orso').p === 4, 'scelta la prima parte: vale quella'); n = s.g[0].mano.length;
lancia(s, 'Bivio', { modi: () => [1] }); ok(car(s, 'Orso').p === 4 && s.g[0].mano.length === n + 1, `scelta la seconda parte: si innesca entrando (${s.g[0].mano.length - n})`);
{ const id = s.campo.find(i => M.carta(s.o[i]).n === 'Bivio'), k = s.o[M.sposta(s, id, 'mano')].k; ok(k === 'Bivio', 'tornando in mano è di nuovo la carta intera'); }
// lo stesso modo più volte
c('Trivio', '{R}', 'Sorcery', 'Choose three. You may choose the same mode more than once.\n• ~ deals 2 damage to each opponent.\n• Draw a card.\n• Create a Treasure token.');
s = tavolo({ campo: R8, mano: ['Trivio', 'Trivio'] }); lancia(s, 'Trivio', { modi: () => [0, 1, 2] }); ok(v(s, 1) === 14, `tre volte lo stesso modo (${v(s, 1)})`); n = s.g[0].mano.length; lancia(s, 'Trivio', { modi: () => [2, 3, 6] }); ok(v(s, 1) === 12 && s.g[0].mano.length === n && tok(s, 'Treasure') === 1, 'oppure tre diversi');
c('Consiglio', '{U}', 'Sorcery', 'Choose one. If you control a Wizard as you cast this spell, you may choose two instead.\n• Draw a card.\n• You gain 5 life.'.replace('this spell', '~')); c('Mago', '{U}', 'Creature — Wizard', '', 1, 1);
for (const [L, m] of [[[], 1], [['Mago'], 2]]) { s = tavolo({ campo: [...U8, ...L], mano: ['Consiglio'] }); let q; lancia(s, 'Consiglio', { modi: z => { q = z.max; return [0, 1].slice(0, z.max); } }); ok(q === m, `${m === 1 ? 'senza' : 'con'} un mago si sceglie ${m}`); }
// metà grimorio, macinare e riprendere, cimitero nel mazzo
c('Oblio', '{U}', 'Sorcery', 'Target player mills half their library, rounded down.'); s = tavolo({ campo: U8, mano: ['Oblio'] }); g = s.g[1].lib.length; lancia(s, 'Oblio', { bersagli: () => [M.G ? M.G(1) : -2] }); ok(s.g[1].lib.length === Math.ceil(g / 2), `macina metà mazzo (${g} → ${s.g[1].lib.length})`);
c('Eterno', '{U}', 'Creature — Elf', 'When ~ is put into a graveyard from anywhere, its owner shuffles their graveyard into their library.', 1, 1); c('Rogo', '{B}', 'Sorcery', 'Destroy all creatures.'); s = tavolo({ campo: [...B8, 'Eterno', 'Orso'], mano: ['Rogo'] }); lancia(s, 'Rogo'); ok(s.g[0].gy.length <= 1 && !zona(s, 'Eterno', 0)?.startsWith?.('gy'), `il cimitero torna nel mazzo (${s.g[0].gy.length})`);
// gettoni creati
c('Cronista', '{W}', 'Enchantment', 'Whenever you create one or more creature tokens, put a story counter on ~.'); c('Leva', '{W}', 'Sorcery', 'Create three 1/1 white Soldier creature tokens.'); c('Paga', '{W}', 'Sorcery', 'Create a Treasure token.'); s = tavolo({ campo: [...W8, 'Cronista'], mano: ['Leva', 'Paga'] }); lancia(s, 'Leva'); ok(segni(s, 'Cronista', 'story') === 1, `tre gettoni insieme, un innesco solo (${segni(s, 'Cronista', 'story')})`); lancia(s, 'Paga'); ok(segni(s, 'Cronista', 'story') === 1, 'un tesoro non è una creatura');
// blocchi e attacchi
c('Ponte Vivo', '{G}', 'Creature — Beast', "~ can't be blocked except by three or more creatures.", 5, 5); s = tavolo({ campo: ['Ponte Vivo'] }, { campo: ['Orso', 'Orso', 'Orso'] }); ok(M.minBlocco(s, T(s, 'Ponte Vivo').id) === 3, 'servono tre creature per bloccarla');
c('Cupola', '{G}', 'Enchantment', "Creatures with flying can't attack you or planeswalkers you control."); c('Falco', '{U}', 'Creature — Bird', 'Flying', 2, 2); s = tavolo({ campo: ['Cupola', 'Falco'] }, { campo: ['Falco', 'Orso'] }); ok(M.attaccanti(s, 1).length === 1 && M.attaccanti(s, 0).length === 1, 'chi vola non attacca chi ha la cupola, gli altri sì');
c('Terra Ferma', '{G}', 'Enchantment', "Creatures your opponents control lose flying and can't have or gain flying."); c('Ali', '{U}', 'Instant', 'Target creature gains flying until end of turn.'); s = tavolo({ campo: [...U8, 'Terra Ferma'], mano: ['Ali'] }, { campo: ['Falco', 'Orso'] }); ok(!car(s, 'Falco', 1).kw.flying, 'gli avversari non volano'); lancia(s, 'Ali', { bersagli: su(s, 'Orso', 1) }); ok(!car(s, 'Orso', 1).kw.flying, 'e non possono ricevere il volo dopo');
// limite di mano di tutti
c('Biblioteca', '{U}', 'Artifact', 'Players have no maximum hand size.'); ok(leggi({ name: 'Z', type_line: 'Artifact', oracle_text: 'Players have no maximum hand size.' }).ab.length === 2, 'nessun limite di mano, per tutti e due');
// contromagia per tutto
c('Silenzio', '{U}', 'Instant', 'Counter target spell, activated ability, or triggered ability.'); c('Araldo', '{W}', 'Creature — Human', 'When ~ enters, you gain 7 life.', 1, 1); s = tavolo({ campo: [...W8, ...U8], mano: ['Araldo', 'Silenzio'] });
{ const a = M.azioni(s, 0).find(x => x.a === 'lancia' && s.o[x.id].k === 'Araldo'); M.rispondi(s, a); let k = 0; while (k++ < 60 && s.sc && !(s.sc.t === 'priorita' && s.sc.g === 0 && s.pila.some(q => q.k === 'ab'))) M.rispondi(s, s.sc.t === 'priorita' ? { a: 'passa' } : s.sc.el?.slice(0, 1) ?? true); lancia(s, 'Silenzio', { bersagli: q => [q.el.find(i => s.pila.some(z => z.k === 'ab' && z.q === i))] }); va(s); ok(v(s, 0) === 20 && zona(s, 'Araldo', 0) === 'campo', `annullato l’innesco, non la creatura (${v(s, 0)})`); }
ok(no('Instant', 'Counter target spell, activated ability, or triggered ability. Its controller draws a card.'), 'se non è chiaro di chi si parla, resta non capita');
// attaccare un equipaggiamento
c('Lama', '{1}', 'Artifact — Equipment', 'Equipped creature gets +3/+0.\nEquip {5}'); c('Scudiero', '{W}', 'Artifact', '{T}: Attach target Equipment you control to target creature you control.'); s = tavolo({ campo: ['Lama', 'Scudiero', 'Orso'] }); att(s, 'Scudiero'); ok(car(s, 'Orso').p === 5, `lo scudiero porge la lama (${car(s, 'Orso').p})`);
// entrare pagando
c('Pedaggio', '', 'Land', 'When ~ enters, sacrifice it unless you pay {1}.\n{T}: Add {G}.'); for (const L of [[], ['Forest']]) ok(!no('Land', 'When ~ enters, sacrifice it unless you pay {1}.'), 'il pedaggio si capisce');
fine();
