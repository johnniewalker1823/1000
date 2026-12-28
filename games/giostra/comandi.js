// Modi di comandare il volo con le dita, simulati: la stessa intenzione { d, ala, tieni } passa da un dito umano (ritardo, durata minima del tocco e della pausa, qualche errore).
// Serve solo a prova.mjs. Sono numeri di laboratorio: nessuna persona ha provato questi comandi.
// Il dito: fra quando si decide e quando il tocco arriva passano in media 0,1 s, con un errore di 50 ms (deviazione) ogni volta diverso. Altri 0,1 s di ritardo stanno negli occhi: vedi vista() in pilota.js.
// In tutto 0,2 s fra quello che fa un rivale e la risposta. Al più 5,5 tocchi al secondo, tocco di almeno 0,08 s.
const RIT = 6, SBAGLIO = 3, GIU = 5, SU = 4, RITMO = 11; // in fotogrammi
const quando = r => { const g = Math.sqrt(-2 * Math.log(r() + 1e-9)) * Math.cos(2 * Math.PI * r()); return Math.max(1, Math.min(15, Math.round(RIT + g * SBAGLIO))); };
// un dito che batte e tiene. cambio = fotogrammi per passare all'altro lato, errore = quante volte su cento sbaglia lato
const dito = (r, cambio, errore, leva) => {
  const q = []; let giu = false, u = 99, t = 9, lato = 0, x = 0, rit = quando(r);
  return i => {
    q.push({ ...i }); if (q.length > 16) q.shift(); i = q[q.length - 1 - rit] || { d: 0 }; t++; u++; if (i.ala && u < RITMO - SU) i = { ...i, ala: false }; if (leva) x += ((i.d0 ?? i.d) - x) * .22 + (r() - .5) * .05; const L = () => leva ? Math.abs(x) > .35 ? Math.sign(x) : 0 : lato, v = i.d || lato || 1;
    if (giu) { const altro = !leva && v !== lato; if (t >= GIU && (i.ala || !i.tieni || altro && t > GIU + 7)) { giu = false; t = 0; rit = quando(r); } else return { d: L(), ala: false, tieni: true }; return { d: leva ? L() : 0, ala: false, tieni: false }; }
    if (i.ala && u >= RITMO && t >= (v !== lato && !leva ? cambio : SU)) { lato = r() < errore ? -v : v; giu = true; t = u = 0; rit = quando(r); return { d: L(), ala: true, tieni: true }; } return { d: leva ? L() : 0, ala: false, tieni: false };
  };
};
export const COMANDI = {
  'due lati, due pollici': r => dito(r, SU, .015), // un tocco = colpo d'ala da quella parte, tenuto = planata, alzato = si cade
  'due lati, un pollice': r => dito(r, 10, .03), // lo stesso con un pollice solo, che deve attraversare lo schermo
  'leva e tasto ala': r => dito(r, SU, 0, true), // un pollice sulla leva, l'altro batte
  'tocco rispetto al cavaliere': r => dito(r, 13, .1), // il dito insegue una figura che si muove, e la copre
  // un trascinamento verso l'alto e di lato per ogni colpo d'ala: ogni gesto dura di più
  'trascinamento': r => { const q = []; let occ = 0, d = 0; return i => { q.push({ ...i }); i = q.length > RIT ? q.shift() : { d: 0 }; if (occ > 0) { occ--; return { d, ala: occ === 9, tieni: occ <= 9 }; } if (i.ala) { occ = 18; d = r() < .06 ? 0 : i.d; } return { d, ala: false, tieni: !!i.tieni && !i.ala }; }; },
};
