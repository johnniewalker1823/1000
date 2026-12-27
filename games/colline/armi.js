// Armi e attrezzi, tutti di un'epoca sola: i primi anni dell'Ottocento. r = raggio dello scoppio, d = danno al centro, sp = spinta, wk = quanto conta il vento, gk = quanto pesa, v = velocità a piena forza.
export const INF = 99;
export const ARMI = {
  mortaio: { b: 'Mortaio', n: 'Mortaio', q: INF, tipo: 'tiro', r: 21, d: 45, sp: 190, wk: 1, gk: 1, v: 430, t: 'Bomba che scoppia dove tocca. Il vento la sposta: guarda la bandiera.' },
  granata: { b: 'Granata', n: 'Granata', q: INF, tipo: 'tiro', r: 20, d: 43, sp: 185, wk: .2, gk: 1, v: 380, rim: .46, att: .24, miccia: 1, t: 'Rimbalza e scoppia quando finisce la miccia. Quasi non sente il vento.' },
  fucile: { b: 'Fucile', n: 'Fucile', q: INF, tipo: 'dritto', r: 5, d: 24, sp: 95, wk: 0, gk: .04, v: 1300, colpi: 2, t: 'Due colpi, dritti e precisi. Il vento non conta, i muri sì.' },
  calcio: { b: 'Calcio', n: 'Calcio del fucile', q: INF, tipo: 'corpo', d: 18, sp: 230, t: 'Un colpo da vicino: fa poco male ma manda lontano. Buono sul bordo dell’acqua.' },
  razzo: { b: 'Razzo', n: 'Razzo', q: 2, tipo: 'tiro', r: 26, d: 55, sp: 225, wk: 1.9, gk: .45, v: 340, t: 'Vola teso e scoppia forte, ma il vento lo porta via molto più del mortaio.' },
  mitraglia: { b: 'Mitraglia', n: 'Bomba a mitraglia', q: 2, tipo: 'tiro', r: 13, d: 22, sp: 130, wk: .8, gk: 1, v: 430, figli: 5, t: 'Dove cade si apre in cinque bombe più piccole. Buona contro chi sta in gruppo.' },
  fuoco: { b: 'Fuoco', n: 'Palla incendiaria', q: 2, tipo: 'tiro', r: 8, d: 8, sp: 60, wk: .8, gk: 1, v: 420, fiamme: 22, t: 'Sparge fuoco che cola lungo i pendii e brucia chi ci sta in mezzo.' },
  batteria: { b: 'Batteria', n: 'Batteria', q: 1, tipo: 'luogo', r: 15, d: 28, sp: 130, wk: .3, gk: .6, v: 330, t: 'I cannoni lontani tirano cinque palle dall’alto. Scegli il punto; chi sta sotto un tetto è al riparo.' },
  mina: { b: 'Mina', n: 'Mina', q: 2, tipo: 'posa', r: 21, d: 46, sp: 220, t: 'Si posa a terra. Scatta quando qualcuno le passa vicino, chiunque sia.' },
  barile: { b: 'Barile', n: 'Barile di polvere', q: 1, tipo: 'posa', r: 36, d: 78, sp: 300, t: 'Si posa e si scappa: scoppia dopo quattro secondi, molto forte.' },
  rampino: { b: 'Rampino', n: 'Rampino', q: 3, tipo: 'attrezzo', lungo: 170, t: 'Corda con gancio: frecce per dondolare, più e meno per salire e scendere, salto per lasciarsi andare. Non finisce il turno.' },
  piccone: { b: 'Piccone', n: 'Piccone', q: 3, tipo: 'attrezzo', t: 'Scava una galleria nella direzione scelta. Non finisce il turno.' },
  trave: { b: 'Trave', n: 'Trave', q: 2, tipo: 'luogo', attrezzo: 1, t: 'Una trave di legno per fare un ponte, una scala o un riparo. Non finisce il turno.' },
  staffetta: { b: 'Staffetta', n: 'Staffetta', q: 2, tipo: 'attrezzo', t: 'Passa il comando a un altro soldato della tua squadra. Non finisce il turno.' },
};
export const ELENCO = Object.keys(ARMI), dotazione = () => Object.fromEntries(ELENCO.map(k => [k, ARMI[k].q]));
