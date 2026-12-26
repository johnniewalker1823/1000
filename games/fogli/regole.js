// Le regole dei sette fogli, senza disegno: ogni foglio uccide chi rifà, davanti a chi lo porta, quello che il firmatario fece davvero nel 1958.
// ordine = quello del quaderno. frase: la riga della scena «studio» dove il notaio la legge. indizi: [scena, inizio della riga].
export const GESTI = ['chiude', 'telefona', 'numero', 'spegne', 'niente', 'interrompe', 'avanti', 'ora', 'mano', 'spalle'];
export const FOGLI = {
  renzo: { gesto: 'chiude', frase: 'Salvi, portinaio', indizi: [['garage', 'Dietro c’è la casa'], ['g_porte', 'Mia moglie'], ['g_porte', 'Mio padre giurava'], ['g_padre', 'Girava per casa'], ['trovo', 'Passo dal garage']] },
  livia: { gesto: 'telefona', frase: 'Arrigoni, centralinista', indizi: [['corridoio', 'Noi due dovremmo'], ['corridoio', 'Mio nonno parlava'], ['trovo', 'Chi c’era racconta'], ['copia_ok', 'Venticinque minuti'], ['sala', 'Il primo è stato'], ['sala', 'Stasera nessuno']] },
  ivo: { gesto: 'numero', frase: 'Colussi, caporeparto', indizi: [['albergo', 'In casa non si'], ['albergo', 'E quando studiavo'], ['i_ok', 'Non le ha contate'], ['trovo', 'Sul tavolino']] },
  marlene: { gesto: 'niente', frase: 'Riva, interprete', indizi: [['casam', 'Quella era di'], ['casam', 'Perciò, se Le'], ['copia_ok', 'E Keller chiedeva'], ['trovo', 'Sul suo tavolo']] },
  giudice: { gesto: 'interrompe', frase: 'Greco, maresciallo', indizi: [['formula', 'Quando il giudice'], ['giud3', 'Disse: «Eravamo'], ['giud4', '…e mio padre']] },
  adele: { gesto: 'spegne', frase: 'Sartor, macchinista', indizi: [['formula', 'Restauro carta'], ['formula', 'Si alza. Guarda'], ['nonno', 'Da bambina, la sera'], ['g_cosa', 'Non guardi il'], ['g_mio', 'La sirena. Aveva']] },
  settima: { gesto: 'avanti', frase: 'L’ultima firma', indizi: [['scale', 'Vado avanti io'], ['scale', 'Cesira pulisce'], ['g_ces', 'E lasci andare'], ['nonno', '«La settima è viva'], ['giud3', 'Disse: «Eravamo'], ['cancello', 'Cesira tiene'], ['c_nome', 'Assunta. Era il']] }
};
export const PERSONE = Object.keys(FOGLI);
export const TENTATIVI = 3;
export const sbagli = q => PERSONE.filter(k => q[k] !== FOGLI[k].gesto).length;
export const pieno = q => PERSONE.every(k => q[k]);
// le tre risposte che stanno fuori dalle frasi: la riga prima delle due scelte resta sullo schermo, e conta quello che fa chi legge
export const FUORI = {
  giudice: { avanti: 'giud1b', attesa: 'giud2' }, giud2: { avanti: 'm_zitto', attesa: 'giud3' }, giud3: { avanti: 'm_zitto', attesa: 'giud4' },
  soglia: { avanti: 'm_avanti', indietro: 'tornata' }
};
export const attesa = testo => 5000 + Math.min(9000, testo.length * 55);
