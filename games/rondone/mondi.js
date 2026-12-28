// I sei mondi scritti a tratti. Un tratto è una fila di parole:
//  _400 dritto · > < ^ v curva secca di 90° (>30/500 = 30° su 500) · w22,18 mezza larghezza e mezza altezza del cunicolo
//  ondate: V5 X6 S8 B4 T6 C8 G1 H9 N12 (forma e numero, X-6 dall'altra parte) · D3 sfere nel cunicolo
//  ostacoli: o4 sassi · c-20 colonna · f1 f2 f3 archi di fiamma · l-1 liana da sinistra, l1 da destra, l0 dall'alto · t-20 turbine
//  torri: q-30 a terra · t< t> t^ tv sulle pareti · m< m> lanciamissili
//  porte: p< p> p^ pv passaggio da quella parte · p| e p- due battenti che si aprono e chiudono · pc colonna in mezzo · pr pala che gira
export const MONDI = [
  { id: 'cintura', n: 'Cintura', d: 'Asteroidi e una corazzata lunga chilometri', colore: '#7fb4ff', suolo: 0, tetto: 46, tratti: [
    { tipo: 'fuori', nome: 'Fra gli asteroidi', posto: 'sassi', via: '_700 V5 _900 >25/500 o4 _500 X6 _500 o5 _600 <35/700 C8 _700 o4 _300 S8 _1100 ^12/300 v12/300 o6 _400 X-6 _700 G1 _500 >30/600 o5 _600 B4 _1200' },
    { tipo: 'fuori', nome: 'Sopra la corazzata', posto: 'scafo', via: '_500 q-34 q30 _350 V5 _450 q0 c-40 _300 c38 q-26 _350 T6 _300 q30 q-32 _400 c0 _260 c-30 c34 _320 G1 _500 q-20 q24 _300 c-18 _220 c20 _220 c-22 _300 S8 _700 q-34 q0 q34 _600' },
    { tipo: 'dentro', nome: 'Nella corazzata', via: 'w30,24 _420 > _300 t< _240 < _320 D3 _360 ^ _320 p< _340 > _300 t^ _260 v _320 D4 _420 < _300 pv _320 > _280 t> t< _280 ^ _340 p| _320 < _420 G1 _420 v _340 > _420' },
    { tipo: 'nucleo', nodi: 4, petali: 0, vita: 46 }] },
  { id: 'ferrigna', n: 'Ferrigna', d: 'Un pianeta costruito, tutto torri e trincee', colore: '#6fe3d0', suolo: 1, tetto: 46, tratti: [
    { tipo: 'fuori', nome: 'Sopra le officine', posto: 'torri', via: '_600 V5 _500 q-30 _250 q28 _300 c-38 _200 c36 _320 >30/500 X6 _500 c-14 _260 c22 _240 c-30 _300 q0 q-34 _300 T6 _400 <40/600 H6 _900 c0 _260 c-36 c36 _320 q-24 q24 _400 B4 _900 c-20 _220 c20 _220 c-20 _220 c20 _380 G1 _900' },
    { tipo: 'fuori', nome: 'Nella trincea', posto: 'trincea', via: 'w44,40 _400 q-30 q30 _400 >40/420 C8 _420 q-28 _200 q28 _260 <50/440 V5 _500 c0 _300 c-24 _240 c24 _300 >45/420 q-30 _160 q30 _300 X-6 _500 <40/420 S8 _900' },
    { tipo: 'dentro', nome: 'Nelle condutture', via: 'w28,25 _420 v _340 < _300 pc _300 > _320 D4 _380 > _280 t^ tv _300 ^ _320 p> _260 p< _340 < _340 D4 _380 v _320 pr _340 < _300 t< _260 ^ _320 p- _340 > _340 G1 _460 > _300 pv _300 v _420' },
    { tipo: 'nucleo', nodi: 0, petali: 1, vita: 54 }] },
  { id: 'brace', n: 'Brace', d: 'Lava, archi di fuoco e due fortezze', colore: '#ff8a4a', suolo: 1, tetto: 46, tratti: [
    { tipo: 'fuori', nome: 'Mare di lava', posto: 'lava', via: '_600 V5 _500 f1 _420 f2 _420 X6 _420 f3 _340 f1 _400 >35/600 T6 _400 f2 _300 f3 _420 S8 _700 f1 _240 f2 _240 f3 _400 <40/600 C8 _500 f3 _300 f1 _400 G1 _800' },
    { tipo: 'dentro', nome: 'Prima fortezza', via: 'w28,24 _420 < _320 D4 _360 < _300 t> _240 > _320 p^ _320 v _320 D3 _360 > _300 pc _300 ^ _320 t< t> _260 > _420', fine: 1 },
    { tipo: 'fuori', nome: 'Fra i vulcani', posto: 'lava', via: '_500 B4 _700 f3 _260 f2 _260 f1 _400 <40/600 q-30 q30 _300 N12 _900 f1 _220 f3 _220 f2 _300 V5 _400 >45/600 f3 _260 X-6 _500 f1 _260 G1 _500 f2 _600' },
    { tipo: 'dentro', nome: 'Fortezza di roccia fusa', via: 'w27,24 _400 > _300 p| _300 > _300 D4 _380 ^ _300 pr _300 < _300 t^ t< _280 < _320 p< _260 p> _340 v _320 D4 _360 v _300 p- _300 > _320 m< _300 ^ _300 pc _280 < _420' },
    { tipo: 'nucleo', nodi: 3, petali: 1, vita: 50 }] },
  { id: 'fronda', n: 'Fronda', d: 'Una foresta che cresce e ti si chiude addosso', colore: '#7ed957', suolo: 1, tetto: 46, tratti: [
    { tipo: 'fuori', nome: 'Sopra le radure', posto: 'bosco', via: '_600 V5 _500 c-24 _220 c26 _260 l-1 _300 l1 _320 X6 _420 c0 _240 c-34 c34 _320 >40/600 l0 _300 T6 _420 l-1 l1 _360 c-16 _220 c18 _260 S8 _700 l1 _240 l-1 _240 l0 _400 <40/600 C8 _600' },
    { tipo: 'fuori', nome: 'Nel folto', posto: 'folto', via: 'w46,38 _400 l-1 _280 c-20 _200 c22 _200 l1 _300 >45/480 B4 _700 l0 _240 l-1 _240 l1 _340 c0 _240 c-28 _200 c28 _300 <50/480 G1 _700 l-1 l1 _300 c-18 _200 l0 _300 V5 _700' },
    { tipo: 'dentro', nome: 'Radici della fortezza', via: 'w28,24 _420 > _300 l-1 _260 l1 _300 v _320 D4 _380 v _300 t< _260 > _320 l0 _280 pc _300 ^ _320 D4 _360 < _300 l1 _240 l-1 _300 ^ _300 p< _300 > _320 t^ m> _300 > _300 pr _320 v _420' },
    { tipo: 'nucleo', nodi: 5, petali: 0, vita: 50 }] },
  { id: 'ambra', n: 'Ambra', d: 'Dune, rovine e serpenti di metallo', colore: '#ffcf6b', suolo: 1, tetto: 46, tratti: [
    { tipo: 'fuori', nome: 'Mare di dune', posto: 'dune', via: '_600 X6 _500 q-30 _240 q26 _300 N12 _1200 c-30 _220 c24 _260 V5 _500 >35/600 T6 _500 q0 q-34 q34 _400 N14 _1200 c0 _240 c-26 c30 _400 <40/600 C8 _600' },
    { tipo: 'fuori', nome: 'Sotto la portanavi', posto: 'nave', via: '_400 V5 _500 q-30 q30 _300 H9 _1100 c-24 _220 c22 _260 B4 _800 q-20 q20 _300 >30/500 N14 _1100 S8 _800 G1 _900' },
    { tipo: 'dentro', nome: 'Sotto la sabbia', via: 'w29,24 _420 v _320 > _300 p> _260 p< _320 < _320 D4 _360 < _300 t^ tv _280 ^ _300 p| _260 p- _340 > _320 D5 _380 > _300 pr _300 v _300 m< m> _300 < _300 pc _260 p^ _300 ^ _420' },
    { tipo: 'nucleo', nodi: 0, petali: 2, vita: 60 }] },
  { id: 'nembo', n: 'Nembo', d: 'Il mondo di nuvole. In fondo, la fortezza più grande', colore: '#ffb3d1', suolo: 1, tetto: 46, ultimo: 1, tratti: [
    { tipo: 'fuori', nome: 'Sopra le nuvole', posto: 'nubi', via: '_600 H9 _900 t-24 _260 t20 _300 X8 _400 V7 _600 >40/700 t0 _300 S10 _900 t-30 t28 _320 C10 _500 <45/700 H9 _800 G1 _300 t10 _300 B6 _900 T8 _600 N14 _900' },
    { tipo: 'dentro', nome: 'Anello esterno', via: 'w28,24 _420 ^ _300 p> _300 < _300 D4 _340 v _300 t< t> _260 > _300 pr _300 > _300 p- _280 ^ _300 D5 _360 < _300 m< _260 < _300 p^ _260 pv _320 > _420', fine: 1 },
    { tipo: 'fuori', nome: 'Le torri bianche', posto: 'guglie', via: '_500 H9 _700 c-24 _200 c20 _200 c-10 _260 q-32 q32 _300 X-8 _400 c0 _220 c-30 c30 _300 G1 _300 V7 _700 >40/600 c-18 _180 c18 _180 c-18 _180 c18 _300 S10 _700 t0 _260 q-30 q0 q30 _500' },
    { tipo: 'dentro', nome: 'Il cuore della flotta', via: 'w27,24 _400 < _280 p< _240 p> _300 < _290 D5 _340 ^ _280 pr _280 > _280 t^ t< _240 > _290 p| _240 p- _300 v _290 D5 _340 < _280 m> m< _260 v _280 pc _240 p^ _280 > _290 G1 _420 ^ _280 pr _260 < _280 t< t> tv _260 < _420' },
    { tipo: 'nucleo', nodi: 4, petali: 2, vita: 80 }] },
];
export const mondo = id => MONDI.find(m => m.id === id);
