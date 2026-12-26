// Tutti i casi. Forma di un caso:
// id, t titolo, d luogo e data, e genere, chi al posto di chi, L [luogo disegnato, ora], I situazione, Q domanda
// V { chiave: [nome, ruolo, aspetto, colore] } · D documenti { k tipo, v voce, t titolo, da provenienza, f frasi [testo, peso, perché], g parole spiegate, m mappa }
// peso di una frase: 2 decisiva, 1 utile, 0 niente, -1 sembra solida e non lo è (2 e -1 hanno sempre il perché)
// A approfondimenti [domanda, peso, documento] · P [affermazione, probabilità ragionevoli (0..4), perché] · O scelte [testo, voto 0..3, perché]
// F che cosa accadde · S fonti [titolo, indirizzo] · R che cosa è ricostruito
import a from './casi1.js';
import b from './casi2.js';
const o = ['pompa', 'quebec', 'talune', 'atene', 'kelsey', 'cooper', 'yambuku', 'nettuno', 'vajont', 'boston', 'rinihue', 'bihar', 'razzi', 'minamata'], T = [...a, ...b];
export const CASI = o.map(i => T.find(c => c.id === i));
