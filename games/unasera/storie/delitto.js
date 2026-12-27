// Il delitto: aspetto e strade.
export default {
  id: 'delitto', inizio: { scena: 'salone', inv: [], b: 'inizio' }, io: 'celso',
  mano: { ink: '#1a0c10', w: .7, tratti: .55, grana: .5, largo: .95 },
  vista: { salone: s => ({ sera: s.h('riuniti') }), studio: s => ({ tazza: !s.h('presa_tazza'), aperto: s.h('aperto') }), cucina: s => ({}), archivio: s => ({}), giardino: s => ({ scavo: s.ha('fiala') }), camera: s => ({ te: s.h('servita') }) },
  mani: {}, primi: {}, finali: ['caso', 'orme', 'persona'], casi: { accusa: ['si', 'no', 'deboli'] },
  perFinale: { orme: { accusa: 'deboli' }, persona: { accusa: 'no' } },
  comune: `
salone | parla norma norma.racconto | r_norma
salone | parla norma norma.passi | passi
studio | usa tazza | presa_tazza
studio | usa finestra | neve
studio | parla serra serra.causa | causa
studio | parla serra serra.racconto | r_serra
studio | parla serra serra.borsa | fiala_manca
cucina | parla battista battista.racconto | r_battista
giardino | parla raimondo raimondo.racconto | r_raimondo
archivio | parla livia livia.racconto | r_livia
camera | parla contessa contessa.racconto | r_contessa`,
  strade: { caso: `
cucina | con tazza battista | scambio
cucina | usa bollitore | te|tecon|servita
cucina | usa limoni | limone|tecon|servita
cucina | unisci te limone | tecon|servita
camera | con tecon contessa | servita
camera | parla contessa contessa.nemici | nemici
studio | usa conte | chiave|aperto
studio | con chiave cassetto | aperto
camera | con registro contessa | assegni
archivio | usa stufa | lettera
archivio | unisci lente lettera | destino
giardino | usa camelia | fiala
giardino | usa panchina | trovate
giardino | con cambiali raimondo | ladro
salone | con orologio orologio | orologio_f
salone | usa poltrona | alibi
cucina | parla battista battista.riunione | riuniti
voce certo.si`, orme: `
cucina | con tazza battista | scambio
cucina | parla battista battista.riunione | riuniti
voce certo.si`, persona: `
cucina | parla battista battista.riunione | riuniti
voce certo.si` },
};
