// L'avaria: aspetto, aria che scende e strade.
const PASSI = ['cerca', 'luce', 'sami_chiuso', 'sami', 'gomma_ok', 'vestita'];
export default {
  id: 'nave', inizio: { scena: 'macchine', inv: [], b: 'inizio' }, io: 'ines',
  mano: { ink: '#0e1a28', w: .34, tratti: .12, grana: .35, largo: .9 },
  // l'aria a bordo: scende con quello che si fa, non con l'orologio, e si ferma quando lo squarcio è chiuso
  tempo: st => { const n = PASSI.filter(k => st.h(k)).length, v = st.h('toppa_ok') ? (st.s.atto > 2 ? .22 : .28) : .6 - n * .05; return { nome: 'Aria', v, testo: Math.round(v * 100) + '%' }; },
  vista: { macchine: s => ({ luce: s.h('luce'), celle: s.h('celle_usate') }), corridoio: s => ({ luce: s.h('luce'), sami: s.h('sami'), porta: s.ha('sportello') || s.ha('toppa') || s.h('toppa_ok'), aperta: s.h('toppa_ok') }), ponte: s => ({ luce: s.h('luce'), titano: s.s.atto > 2 }), serra: s => ({ inciso: s.ha('resina') || s.ha('toppa') || s.h('toppa_ok'), presa: s.ha('bombola') || s.h('vestita') }), scafo: s => ({ toppa: s.h('toppa_ok'), dritta: s.h('antenna'), presa: s.ha('scheggia') }), stiva: s => ({ vuoti: s.ha('celle') || s.h('celle_via') || s.h('celle_usate') }) },
  mani: {}, primi: {}, finali: ['titano', 'forza', 'faro'], casi: { aria: ['si', 'no', 'no'] },
  comune: `
macchine | usa quadro | cerca|luce
macchine | usa banco | cacciavite
corridoio | parla bruno bruno.forno | b:bruno.forno|fusibile|luce
corridoio | con cacciavite forno | fusibile|luce
macchine | con fusibile quadro | luce
corridoio | usa camera | sami
voce camera.aria
corridoio | usa armadio | manca_aria|vestita
macchine | parla sami sami.colpo | b:sami.colpo
serra | parla mira mira.bombola | bombola|vestita
serra | parla mira mira.colla | gomma_ok|toppa_ok
corridoio | con bombola armadio | vestita
serra | usa gomma | resina|toppa|toppa_ok
corridoio | con cacciavite forno | sportello|toppa|toppa_ok
corridoio | unisci sportello resina | toppa|toppa_ok
scafo | con toppa falla | toppa_ok
scafo | usa antenna | antenna
scafo | usa scheggia | scheggia`,
  strade: { titano: `
stiva | usa bruciato | etichetta
stiva | unisci scheggia etichetta | intera
ponte | parla cassio cassio.sensori | cieco
corridoio | con etichetta bruno | bruno
ponte | parla okafor okafor.celle | b:okafor.celle|celle_via|celle_usate
stiva | usa farina | celle|celle_via|celle_usate
stiva | con celle scivolo | celle_via|celle_usate
ponte | parla teo teo.rotta | fine`, forza: `
stiva | usa bruciato | etichetta
corridoio | con etichetta bruno | bruno
stiva | usa farina | celle|celle_via|celle_usate
macchine | con celle quadro | celle_via|celle_usate
ponte | parla teo teo.rotta | fine`, faro: `
ponte | parla teo teo.faro | fine
voce faro.si` },
};
