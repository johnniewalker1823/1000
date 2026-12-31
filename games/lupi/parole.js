// I discorsi. Ogni frase nasce da un fatto vero, da chi parla e dal suo tono: apertura, accusa o difesa, il perché.
import { caso, pesca } from './regole.js';
import { dichiarati } from './mente.js';
const cap = t => t ? t[0].toUpperCase() + t.slice(1) : t;
export const quando = (s, f) => f.g === s.gi ? 'oggi' : f.g === s.gi - 1 ? 'ieri' : `il giorno ${f.g}`;
// nomi visti da chi parla: io, tu, lui
const S = (s, i, x) => x === i ? ['io', 'ho', 'mi dico'] : x === 0 && i > 0 ? ['tu', 'hai', 'ti dici'] : [s.nomi[x], 'ha', 'si dice'], O = (s, i, x) => x === i ? 'me' : x === 0 && i > 0 ? 'te' : s.nomi[x], NO = (s, x) => ({ veggente: 'veggente', medium: 'medium', guardia: 'guardia', paesano: 'paesano' })[x];
export const nomeR = NO;
const è = (s, i, x, l) => x === 0 && i > 0 ? (l ? 'sei un lupo' : 'non sei un lupo') : x === i ? (l ? 'sono un lupo' : 'non sono un lupo') : l ? 'è un lupo' : 'non è un lupo';
// il fatto detto da i. Con i = -1 parla il registro
export function fatto(s, i, f, segno = 1) {
  const [a, ha, di] = S(s, i, f.a >= 0 ? f.a : 0), b = f.b >= 0 ? O(s, i, f.b) : '', q = quando(s, f), noto = x => { if (s.L.some(g => g.t === 'mor' && g.a === x)) return true; const d = dichiarati(s).medium, k = Object.keys(d).find(k => d[k].some(v => v.b === x && !v.l)); return s.scoperte && !s.vivi[x] ? s.r[x] !== 'lupo' : k !== undefined; }, io = f.a === i ? '' : a + ' ';
  switch (f.t) {
    case 'nom': return `${q} ${io}${ha} indicato ${b}${segno > 0 && noto(f.b) ? ', che lupo non era' : ''}`;
    case 'acc': return `${q} ${io}${ha} accusato ${b}${segno > 0 && noto(f.b) ? ', che lupo non era' : ''}`;
    case 'dif': return `${q} ${io}${ha} difeso ${b}`;
    case 'bal': return `${q} al ballottaggio ${io}${ha} scelto ${b} e ${ha} salvato ${O(s, i, f.c)}`;
    case 'gir': return `${q} ${io}${ha} accusato ${O(s, i, f.d)} e poi ${ha} indicato ${b}`;
    case 'zit': return `${q} ${io}non ${ha} detto niente su nessuno`;
    case 'vis': if (f.a === i && i >= 0) return `io di notte ho guardato ${b === 'te' ? 'te' : b}: ${è(s, i, f.b, f.l)}`; return `${a}, che ${di} veggente, dice che ${b === 'te' ? 'tu' : b === 'me' ? 'io' : b} ${è(s, i, f.b, f.l)}`;
    case 'med': if (f.a === i && i >= 0) return `io lo so dai fantasmi: ${b} ${f.l ? 'era un lupo' : 'non era un lupo'}`; return `${a}, che ${di} medium, dice che ${b} ${f.l ? 'era un lupo' : 'non era un lupo'}`;
    case 'gua': if (f.a === i && i >= 0) return `io proteggevo ${b}${f.l ? ' e non è morto nessuno' : ''}`; return f.l ? `${a}, che ${di} guardia, dice che i lupi volevano ${b}` : `${a}, che ${di} guardia, dice che proteggeva ${b}`;
    case 'dic': { const al = Object.keys(dichiarati(s)[f.r] || {}).map(Number).filter(x => x !== f.a); return al.length ? `${f.a === i ? '' : a + ' '}${di} ${NO(s, f.r)}, ma ${al.map(x => { const z = S(s, i, x); return z[0] + (z[0] === 'tu' ? ' dici' : z[0] === 'io' ? ' dico' : ' dice'); }).join(' e ')} la stessa cosa` : `${f.a === i ? '' : a + ' '}${di} ${NO(s, f.r)} e nessuno ha smentito`; }
    case 'mor': return f.contro || f.b >= 0 ? `${a} accusava ${b} e la notte dopo i lupi hanno scelto proprio ${a}` : `nella notte ${f.g} i lupi hanno scelto ${a}`;
    case 'sal': return `nella notte ${f.g} non è morto nessuno`;
    case 'con': return `${q} il paese ha condannato ${a}`;
    case 'neg': return `${q} ${io}${ha} negato e se l’è presa con ${b}`;
    case 'ind': return `${q} a rischiare erano ${a} e ${b}`;
  } return '';
}
const T = {
  accusa: { secco: ['Per me è {b}.', '{b}. Punto.', 'Io dico {b}.'], caldo: ['Mi dispiace dirlo, ma penso a {b}.', 'Ragazzi, a me {b} non convince.', 'Spero di sbagliarmi su {b}.'], pignolo: ['Mettiamo in ordine le cose: tutto porta a {b}.', 'Ho tenuto il conto, e il conto dice {b}.', 'Ragionando con calma, resta {b}.'], focoso: ['Ma lo vedete o no? È {b}!', 'Basta girarci attorno: {b}!', 'Metto la mano sul fuoco: {b}!'], timido: ['Non ne ho la certezza, però… {b}.', 'Forse dico una sciocchezza, ma {b}…', 'Io guarderei meglio {b}.'], allegro: ['Allora, il mio premio di stasera va a {b}.', 'Secondo me sotto il tavolo {b} ha la coda.', 'Io una domanda a {b} la farei.'] },
  senza: { secco: ['Prove non ne ho.'], caldo: ['È solo un’impressione, prendetela così.'], pignolo: ['Per ora è l’ipotesi che mi torna di più, niente altro.'], focoso: ['Non so dirvi perché, ma me lo sento!'], timido: ['È solo una sensazione.'], allegro: ['Motivi? Nessuno. Però da qualcuno si deve cominciare.'] },
  perche: { secco: ['{F}.'], caldo: ['Pensateci: {f}.', 'A me resta in testa una cosa: {f}.'], pignolo: ['Il punto è questo: {f}.', 'Lo ripeto per chi si è distratto: {f}.'], focoso: ['{F}! Vi pare normale?', '{F}! E nessuno dice niente!'], timido: ['È che… {f}.', 'Ho notato che {f}.'], allegro: ['Piccolo ripasso: {f}.', '{F}. Così, per dire.'] },
  difende: { secco: ['{b} no. State sbagliando.', 'Lasciate stare {b}.'], caldo: ['Su {b} andiamoci piano.', 'Io di {b} mi fido.'], pignolo: ['Contro {b} non c’è niente di solido.', 'Le accuse a {b} non reggono.'], focoso: ['Ma che c’entra {b}!', 'State facendo un favore ai lupi: {b} no!'], timido: ['Io… {b} lo terrei fuori da questa storia.', 'A me {b} non sembra un lupo.'], allegro: ['{b} un lupo? Ma dai.', 'Lasciatemi {b}, che mi serve.'] },
  nega: { secco: ['No.', 'Non sono io.'], caldo: ['Capisco il dubbio, ma vi sbagliate.', 'Se mandate via me fate un regalo ai lupi.'], pignolo: ['L’accusa non sta in piedi.', 'Rispondo con ordine: no.'], focoso: ['Ma scherziamo?', 'Io un lupo? Io?'], timido: ['Non è vero, davvero.', 'No, guardate, non sono io.'], allegro: ['Ah, tocca a me? Bene, no.', 'Lusinghiero, ma no.'] },
  ribatte: { secco: ['Guardate {b}, piuttosto.'], caldo: ['Io al vostro posto penserei a {b}.'], pignolo: ['Conviene controllare {b}.'], focoso: ['Se cercate un lupo, è {b}!'], timido: ['Io guarderei {b}.'], allegro: ['Mentre parliamo di me, {b} fischietta.'] },
  dichiara: { secco: ['Sono {r}.', 'Basta giri di parole: sono {r}.'], caldo: ['Non volevo dirlo, ma tocca a me: sono {r}.', 'Fidatevi: sono {r}.'], pignolo: ['È il momento di mettere le carte in ordine: sono {r}.', 'Vi do un’informazione precisa: sono {r}.'], focoso: ['E va bene! Sono {r}!', 'Adesso ascoltatemi: sono {r}!'], timido: ['Devo dirvi una cosa… sono {r}.', 'Ecco, io… sono {r}.'], allegro: ['Sorpresa: sono {r}.', 'Rullo di tamburi: sono {r}.'] },
  ancora: { secco: ['Novità.'], caldo: ['Vi dico che cosa ho saputo stanotte.'], pignolo: ['Aggiornamento di stanotte.'], focoso: ['Sentite che cosa ho scoperto!'], timido: ['Stanotte ho saputo un’altra cosa.'], allegro: ['Edizione straordinaria.'] },
  tace: { secco: ['Ascolto.', 'Niente da aggiungere.'], caldo: ['Per adesso preferisco sentire voi.'], pignolo: ['Mi mancano elementi. Aspetto i voti.'], focoso: ['Oggi non mi convince nessuno!'], timido: ['Io… passo.'], allegro: ['Io stasera sono qui per i salatini.'] },
};
// quando si parla a chi gioca
const TU = {
  accusa: { secco: ['Per me sei tu.', 'Io dico te. Punto.'], caldo: ['Mi dispiace dirtelo, ma penso a te.', 'Oggi non mi convinci.'], pignolo: ['Mettiamo in ordine le cose: tutto porta a te.', 'Ho tenuto il conto, e il conto dice te.'], focoso: ['Ma lo vedete o no? Sei tu!', 'Inutile che fai finta di niente: sei tu!'], timido: ['Scusa, eh, però… io penso a te.', 'Forse dico una sciocchezza, ma tu…'], allegro: ['Allora, il mio premio di stasera va a te.', 'A te una domanda la farei.'] },
  difende: { secco: ['Tu no. Stanno sbagliando.'], caldo: ['Con te andrei piano: io mi fido.'], pignolo: ['Contro di te non c’è niente di solido.'], focoso: ['Ma che c’entri tu! Stanno facendo un favore ai lupi!'], timido: ['Io… ti terrei fuori da questa storia.'], allegro: ['Tu un lupo? Ma dai.'] },
  ribatte: { secco: ['Guardate chi mi siede davanti: tu.'], caldo: ['E tu, allora?'], pignolo: ['Conviene controllare te.'], focoso: ['Se cercate un lupo, sei tu!'], timido: ['Io, veramente, guarderei te.'], allegro: ['E tu intanto fischietti.'] },
};
const vis = (s, i, v) => v.t === 'vis' ? `la notte ${v.n ?? v.g + 1} ho guardato ${O(s, i, v.b)}: ${v.b === 0 && i > 0 ? (v.l ? 'sei un lupo' : 'non sei un lupo') : v.l ? 'è un lupo' : 'non è un lupo'}` : v.t === 'med' ? `${O(s, i, v.b)} ${v.l ? 'era un lupo' : 'non era un lupo'}` : `la notte ${v.g} proteggevo ${O(s, i, v.b)} e non è morto nessuno`;
// il discorso intero, a pezzi pronti. A chi gioca si dà del tu
export function componi(s, d) {
  const i = d.a, t = s.psi[i]?.tono || 'secco', b = d.b >= 0 ? O(s, i, d.b) : '', P = k => pesca(s, (b === 'te' && TU[k] || T[k])[t]), m = (x, f) => x.replace('{b}', b).replace('{r}', d.r === 'guardia' ? 'la guardia' : d.r === 'medium' ? 'il medium' : d.r === 'veggente' ? 'veggente' : 'paesano').replace('{F}', cap(f)).replace('{f}', f), pq = (seg) => m(P('perche'), fatto(s, i, d.f, seg));
  let o; if (d.t === 'accusa') o = [m(P('accusa')), d.f ? pq(1) : P('senza')];
  else if (d.t === 'difende') o = [m(P('difende')), d.f ? pq(-1) : ''];
  else if (d.t === 'nega') o = [P('nega'), b ? m(P('ribatte')) : '', d.f ? cap(fatto(s, i, d.f, 1)) + '.' : ''];
  else if (d.t === 'dichiara') { const gia = s.L.some(f => f.t === 'dic' && f.a === i && f.r === d.r); o = [gia ? P('ancora') : m(P('dichiara')), d.V?.length ? cap(d.V.map(v => vis(s, i, v)).join('; ')) + '.' : '']; }
  else o = [P('tace')];
  return o.filter(Boolean).map(cap).join(' ').replace(/\ba (A[a-z])/g, 'ad $1');
}
