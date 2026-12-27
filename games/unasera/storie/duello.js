// Il duello: aspetto e strade.
export default {
  id: 'duello', inizio: { scena: 'strada', inv: [], b: 'inizio' }, io: 'tom',
  mano: { ink: '#33190c', w: 1.5, tratti: 1.15, grana: 1.1, largo: 1.12 },
  vista: { strada: s => ({ tardi: s.s.atto > 1 }), saloon: s => ({}), ufficio: s => ({ preso: s.h('preso') }), stalla: s => ({ via: s.h('spostata'), presa: s.ha('scala') || s.h('su') }), campanile: s => ({ su: s.h('su'), trovato: s.ha('bossolo') }), fattoria: s => ({}) },
  mani: {}, primi: {}, finali: ['giusto', 'sveglia', 'undici'], perFinale: { sveglia: { duello: 'no' } }, casi: { duello: ['si', 'no'] },
  comune: `
strada | usa insegna | foro
strada | usa croci | tre_croci
saloon | parla belle belle.duelli | b:belle.duelli`,
  strade: { giusto: `
fattoria | parla martha martha.caffe | chicchi|caffe|sveglio
fattoria | parla martha martha.rintocchi | rintocchi
fattoria | usa melo | mela|spostata
saloon | con chicchi belle | caffe|sveglio
stalla | con caffe doc | sveglio
stalla | parla doc doc.amos | due_colpi
stalla | parla doc doc.palla | pallottola|fucile
ufficio | usa registro | registro
ufficio | usa cassetto | colt
ufficio | unisci pallottola colt | fucile
stalla | con mela cavallo | spostata
campanile | guarda gradini | segati
stalla | usa scala | scala|su
campanile | con scala gradini | su
campanile | usa finestra | polvere
campanile | usa bossolo | bossolo
strada | con bossolo virgil | preso
fattoria | parla martha martha.campana | campanaro
saloon | parla crow crow.partita | anello
strada | usa centro | fine
voce pronto.si sicuro.vai`, sveglia: `
fattoria | usa melo | mela|spostata
stalla | con mela cavallo | spostata
stalla | usa scala | scala|su
campanile | con scala gradini | su
campanile | usa bossolo | bossolo
strada | con bossolo virgil | preso
saloon | parla crow crow.partita | anello
strada | usa centro | fine
voce pronto.si sicuro.vai`, undici: `
strada | usa centro | fine
voce pronto.si sicuro.cieco sicuro.vai` },
};
