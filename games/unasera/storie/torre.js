// L'evasione: aspetto e strade.
export default {
  id: 'torre', inizio: { scena: 'cella', inv: [], b: 'inizio' }, io: 'lapo',
  mano: { ink: '#140c1c', w: 2.3, tratti: .5, grana: .8, largo: 1.3 },
  vista: { cella: s => ({ paglia: s.ha('paglia') || s.ha('fantoccio') || s.h('messo'), coperta: s.ha('coperta') || s.ha('fantoccio') || s.h('messo'), messo: s.h('messo'), cucchiaio: s.ha('cucchiaio') || s.ha('lama'), libero: s.h('libero') }), corridoio: s => ({ fiasco: s.ha('fiasco') || s.h('bevuto'), libero: s.h('libero') }), lavanderia: s => ({ tabarro: s.h('travestito'), corda: s.ha('corda6') || s.ha('corda8') || s.ha('corda12') }), guardia: s => ({ elmo: s.h('vestito'), bevuto: s.h('bevuto'), chiave: s.ha('chiave') || s.h('libero') }), mura: s => ({}), fossato: s => ({}) },
  mani: {}, primi: {}, finali: ['corda', 'porta', 'duca'], casi: { ronde: ['si', 'no', 'no'] },
  comune: `
cella | parla brusco brusco.notte | spioncino|via
cella | parla brusco brusco.sera | via
cella | parla zenobio zenobio.fuga | b:zenobio.fuga|fuori
cella | parla zenobio zenobio.noi | noi|libero
cella | usa scodella | cucchiaio|lama
cella | con cucchiaio pietra | lama
cella | usa paglia | paglia|fantoccio|messo
cella | usa coperta | coperta|fantoccio|messo
cella | unisci paglia coperta | fantoccio|messo
cella | con fantoccio letto | messo
cella | con lama porta | fuori
corridoio | guarda grata | serratura|libero
lavanderia | parla nerina nerina.tabarro | travestito
lavanderia | guarda gualdrappa | tramonto
lavanderia | parla nerina nerina.parola | cambia|parola
guardia | parla tozzo tozzo.parola | parola
voce parola.tramonto`,
  strade: { corda: `
fossato | parla isotta isotta.altezza | altezza
lavanderia | usa lenzuola | lenzuola
lavanderia | parla nerina nerina.nodi | nodi
mura | guarda merlo | merlo
lavanderia | parla nerina nerina.rifai | corda8|!corda6+!corda12
lavanderia | parla nerina nerina.corda | corda8
voce quante.otto
mura | con corda8 merlo | fine
voce cala.si`, porta: `
guardia | parla tozzo tozzo.mura | b:tozzo.mura
guardia | usa rastrelliera | vestito
mura | parla morgante morgante.cavallo | cavallo
mura | parla morgante morgante.uscita | fine
voce domanda.gualdrappa ponte.va`, duca: `
fossato | parla isotta isotta.moneta | moneta
fossato | parla isotta isotta.duca | b:isotta.duca
cella | con moneta zenobio | duca
corridoio | usa fiasco | fiasco|bevuto
guardia | con fiasco tozzo | bevuto
guardia | usa chiodo | chiave|libero
corridoio | con chiave grata | libero
mura | parla morgante morgante.duca | b:morgante.duca
mura | con moneta morgante | fine` },
};
