// La rapina: aspetto e strade. Una riga: luogo | mossa | finché [| se]. Mosse: parla chi voce · usa cosa · con oggetto (chi|cosa) · unisci a b · guarda cosa. In fondo: voce del finale.
export default {
  id: 'rapina', inizio: { scena: 'bar', inv: [], b: 'inizio' }, io: 'dora',
  mano: { ink: '#1d3a3c', inkF: '#24282c', w: 0, tratti: 0, grana: .16, largo: .9 },
  vista: { cortile: s => ({ muta: s.h('muta'), aperta: s.h('aperta'), baule: s.h('arrivato') }), ufficio: s => ({ grata: s.h('grata'), dopo: s.s.atto > 2 }), caveau: s => ({ vuota: s.h('vuota') }), bottega: s => ({ gancio: !s.h('preso_orecchio') }), banca: s => ({ anello: s.h('spillata') }) },
  mani: {}, primi: {}, finali: ['perfetto', 'pulite', 'sirene'],
  comune: `
piazza | usa manifesto | fuochi
piazza | usa palina | tram
piazza | usa forno | forno
piazza | parla corsi corsi.ronda | ronda
banca | guarda foto | targa
banca | guarda cartello | dito_verde
banca | parla malagodi malagodi.carillon | ferragosto
bottega | usa cataloghi | modello
bottega | usa gancio | preso_orecchio
bottega | usa cera | cera|calco|chiave|aperta
bar | parla tullio tullio.gomma | toppa|orecchio
bar | unisci rotto toppa | orecchio
bar | parla brera brera.tabella | ora
bar | parla gemma gemma.pini | spilla|rondine|spillata
bottega | con spilla banco | rondine|spillata
bar | con rondine gemma | spillata
banca | con cera anello | calco|chiave|aperta
bottega | con calco banco | chiave|aperta
bar | parla brera brera.andiamo | atto2
cortile | parla tullio tullio.coperta | coperta|muta
cortile | con coperta campana | muta
cortile | con chiave porta | aperta
ufficio | usa pendola | presa_chiavetta
ufficio | con chiavetta grata | grata
caveau | con orecchio cassaforte | vuota`,
  strade: { perfetto: `
ufficio | con pianta calamaio | inchiostro
ufficio | usa cestino | ritagli
ufficio | usa scrivania | partenza
ufficio | parla brera brera.capito | capita
ufficio | parla gemma gemma.forcina | forcina|arrivato
cortile | con forcina auto | fine
voce scelta.scambio`, pulite: `
ufficio | con pianta calamaio | inchiostro
ufficio | usa cestino | ritagli
ufficio | usa scrivania | partenza
ufficio | parla brera brera.capito | capita
ufficio | parla gemma gemma.forcina | forcina|arrivato
cortile | con forcina auto | fine
voce scelta.pulito`, sirene: `
ufficio | parla brera brera.fuga | capita|valigia|fine
ufficio | parla gemma gemma.forcina | forcina|arrivato
cortile | con forcina auto | fine
voce fuga.via scelta.niente` },
};
