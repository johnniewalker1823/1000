// Il tesoro: aspetto e strade.
export default {
  id: 'pirati', inizio: { scena: 'locanda', inv: [], b: 'inizio' }, io: 'marisol',
  mano: { ink: '#10284a', w: 1.15, tratti: .8, grana: .6, largo: 1.22 },
  vista: { locanda: s => ({ bicchiere: s.ha('bicchiere') || s.ha('parte1') || s.h('isola'), grattato: s.ha('parte1') || s.h('isola') }), ponte: s => ({ isola: s.h('isola') }), spiaggia: s => ({}), giungla: s => ({ corda: s.h('passata'), via: s.h('aperta_via') }), bivacco: s => ({}), grotta: s => ({ accesa: s.h('accesa') }) },
  mani: {}, primi: {}, finali: ['tre', 'oro', 'vele'], casi: { rotta: ['si', 'no'] },
  comune: `
locanda | parla rosaura rosaura.nerone | nerone
locanda | guarda bicchiere | iniziali|parte1
locanda | parla fosca fosca.canzone | canzone|isola
locanda | parla rosaura rosaura.bicchiere | bicchiere|parte1|isola
locanda | con bicchiere ritratto | parte1|isola
locanda | parla rosaura rosaura.corvo | corvo|isola
locanda | con parte1 eliseo | rotta|isola
locanda | parla eliseo eliseo.correnti | b:eliseo.correnti|isola
ponte | con rotta timone | isola
spiaggia | guarda scialuppa | orme
spiaggia | usa teschio | candela|accesa
ponte | usa stiva | cima|passata
giungla | con cima ramo | passata`,
  strade: { tre: `
bivacco | parla jago jago.scambio | salvata
voce scambio.vera
bivacco | parla fosca fosca.terza | terza
giungla | usa pietre | aperta_via
voce passo1.sole passo2.sole passo3.luna passo4.onda
grotta | guarda porta | tutti
grotta | con candela scheletro | accesa
grotta | usa leve | fine
voce leve.insieme`, oro: `
bivacco | parla jago jago.scambio | salvata
voce scambio.falsa
bivacco | parla fosca fosca.terza | terza
giungla | usa pietre | aperta_via
voce passo1.sole passo2.sole passo3.luna passo4.onda
grotta | usa leve | fine
voce leve.sfiducia leve.corsa porta.oro`, vele: `
bivacco | parla jago jago.scambio | salvata
voce scambio.falsa
bivacco | parla fosca fosca.terza | terza
giungla | usa pietre | aperta_via
voce passo1.sole passo2.sole passo3.luna passo4.onda
grotta | usa leve | fine
voce leve.sfiducia leve.corsa porta.vele` },
};
