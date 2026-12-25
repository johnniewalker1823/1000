// Il corso di Go. Passi: l = si legge; t = tocca tutti i punti (r = i respiri di quel gruppo, oppure punti scritti); m = una mossa con uno scopo f; q = scegli una risposta; v = si guarda una sequenza; e = esercizi veri (dati/go-scuola.json); g = si gioca.
// p = posizione dall'alto (X nero, O bianco), n = lato, c = chi muove (1 se manca), s = segni.
// Scopi f, controllati dalle regole e non a mano: presa X · respiri X k (dopo la mossa il gruppo ne ha almeno k) · unisci A B · doppio · dividi A B (nessuna mossa sola le riunisce) · cattura X / salva X (letto fino in fondo) · vivi X Z… / uccidi X Z… · solo A/B…
const vuota = n => Array(n).fill('.'.repeat(n)).join(' '), V5 = vuota(5), V7 = vuota(7), V9 = vuota(9);
export const LEZ = [
  { id: 'pietre', k: 'Regole', n: 'Una pietra per volta', d: 'Come si gioca', P: [
    { l: 'Comincia il nero, poi una pietra a testa. Si posano sugli incroci, anche sul bordo e negli angoli, e poi non si spostano più.', n: 5, p: '..... ..X.. ...O. ..X.. .....' },
    { f: 'solo A1', t: 'Prova: posa una pietra nell’angolo in basso a sinistra.', n: 5, p: V5, si: 'Anche l’angolo è un incrocio buono.', no: 'L’angolo in basso a sinistra.' },
    { l: 'Alla fine vince chi ha più tavola: gli incroci con le sue pietre e quelli vuoti che ha circondato. I quadratini dicono di chi è ogni punto.', n: 7, p: '..X.O.. ..XXO.. ...XO.. ..XXOO. ..X.XO. ..XXXO. ....XO.', terr: 1 }] },
  { id: 'respiri', k: 'Regole', n: 'I respiri', d: 'Gli incroci liberi accanto', P: [
    { l: 'Una pietra respira dagli incroci vuoti che tocca seguendo le linee, mai in diagonale. In mezzo alla tavola sono quattro.', n: 5, p: '..... ..... ..X.. ..... .....', s: 'C4 B3 D3 C2' },
    { r: 'C5', t: 'Sul bordo sono di meno. Tocca tutti i respiri di questa pietra.', n: 5, p: '..X.. ..... ..... ..... .....' },
    { r: 'A1', t: 'E nell’angolo?', n: 5, p: '..... ..... ..... ..... X....' },
    { r: 'B3', t: 'Le pietre vicine dello stesso colore formano un gruppo e respirano insieme. Tocca tutti i respiri.', n: 5, p: '..... ..... .XX.. ..... .....' },
    { r: 'B3', t: 'Ogni pietra dell’altro colore toglie un respiro. Tocca quelli che restano al nero.', n: 5, p: '..... ..O.. .XXO. .X... .....' }] },
  { id: 'cattura', k: 'Regole', n: 'Catturare', d: 'Togliere l’ultimo respiro', P: [
    { l: 'Un gruppo senza respiri viene tolto dalla tavola. Quando gliene resta uno solo si dice che è in atari: la prossima mossa lo prende.', n: 5, p: '..... ..X.. .XOX. ..... .....', s: 'C2' },
    { f: 'presa C3', t: 'Prendi la pietra bianca.', n: 5, p: '..... ..X.. .XOX. ..... .....', si: 'Presa.', no: 'Manca un solo respiro da chiudere.' },
    { f: 'presa D4', t: 'Prendi le due pietre bianche.', n: 5, p: '...XX ..XOO ...X. ..... .....', si: 'Un gruppo si prende tutto insieme.', no: 'Dov’è l’ultimo respiro del gruppo?' },
    { f: 'presa A4', t: 'Sul bordo serve meno fatica.', n: 5, p: 'X.... OX... ..... ..... .....', si: 'Bastano tre pietre invece di quattro.', no: 'Cerca l’ultimo respiro.' },
    { f: 'presa D4', t: 'Qui ci sono quattro gruppi bianchi. Uno solo è in atari: trovalo e prendilo.', n: 7, p: '....... .XO.... ...X... ..XOX.. .O..... ..X..O. .......', si: 'Conviene sempre contare i respiri di tutti.', no: 'Conta i respiri di ogni gruppo bianco.' }] },
  { id: 'fuga', k: 'Regole', n: 'Scappare dall’atari', d: 'Allungare o prendere', P: [
    { f: 'respiri C4 3', t: 'La tua pietra nera ha un respiro solo. Allungala: ne guadagna di nuovi.', n: 5, p: '..O.. .OXO. ..... ..... .....', si: 'Adesso i respiri sono tre.', no: 'Così la prende subito.' },
    { f: 'presa C3', t: 'Ci si salva anche prendendo chi attacca. Quale pietra bianca ha un solo respiro? Prendila.', n: 5, p: '.OO.. OXXO. .XO.. .OX.. .....', si: 'Presa, e adesso si respira.', no: 'Conta i respiri della pietra bianca in mezzo.' },
    { film: 'A3 a2', t: 'Sul bordo spesso non si scappa: ci si allunga e si resta con un respiro solo.', n: 5, p: 'O.... XO... .O... ..... .....', fin: 'Due pietre perse invece di una. Meglio lasciar andare la prima e giocare altrove.' }] },
  { id: 'vietate', k: 'Regole', n: 'Mosse vietate', d: 'Non ci si toglie il respiro da soli', P: [
    { l: 'Non si può posare una pietra che resterebbe senza respiri. Nel punto segnato il nero non può giocare.', n: 5, p: '..... ..O.. .O.O. ..O.. .....', s: 'C3' },
    { f: 'presa B4', t: 'Se però la mossa prende qualcosa, i respiri si liberano e allora è permessa. Prendi le pietre bianche.', n: 5, p: '.OX.. OOX.. XX... ..... .....', si: 'Permessa, perché prende.', no: 'C’è un solo punto che toglie l’ultimo respiro.' },
    { q: ['Sì, perché prende', 'No, resterebbe senza respiri'], ok: 1, legale: 'A5', t: 'Il nero può giocare nel punto segnato?', n: 5, p: '.OO.X OO.OX .OOX. .XX.. .....', s: 'A5', si: 'I bianchi hanno ancora altri respiri: la mossa non prende niente, quindi è vietata.' }] },
  { id: 'ko', k: 'Regole', n: 'Il ko', d: 'Non si torna subito indietro', P: [
    { f: 'presa B3', t: 'Prendi la pietra bianca in mezzo.', n: 5, p: '..... .XO.. XO.O. .XO.. .....', si: 'Adesso anche la tua pietra ha un respiro solo.', no: 'La pietra bianca circondata dai neri.' },
    { l: 'Il bianco vorrebbe riprendere subito nel punto segnato, e si andrebbe avanti così per sempre. Per questo è vietato rifare la posizione di un attimo prima.', n: 5, p: '..... .XO.. X.XO. .XO.. .....', s: 'B3' },
    { l: 'Chi vuole riprendere gioca prima una minaccia da un’altra parte. Se l’altro risponde lì, può tornare e prendere. Se l’altro la ignora, il ko è chiuso ma la minaccia va a segno.', n: 5, p: '..... .XO.. X.XO. .XO.. .....', s: 'B3' }] },
  { id: 'tagli', k: 'Regole', n: 'Collegare e tagliare', d: 'Uniti si è più forti', P: [
    { l: 'Due pietre in diagonale non sono ancora unite, ma quasi: se l’altro occupa un punto, ci si collega dall’altro.', n: 5, p: '..... .X... ..X.. ..... .....', s: 'C4 B3' },
    { f: 'unisci B4 C3', t: 'Il bianco ha giocato in B3 e vuole tagliare. Collega.', n: 5, p: '..... .X... .OX.. ..... .....', si: 'Un gruppo solo.', no: 'Quale punto unisce le due pietre?' },
    { f: 'dividi C5 D4', t: 'Tocca a te tagliare: separa le due pietre bianche.', n: 7, p: '....... ..X.... ..O.... ..XO... ...X... ....... .......', si: 'Divise, ognuna deve cavarsela da sola.', no: 'Serve un punto che entrambe usano per unirsi.' }] },
  { id: 'occhi', k: 'Regole', n: 'Due occhi', d: 'Come un gruppo vive per sempre', P: [
    { l: 'Un occhio è un vuoto circondato. Con due occhi separati un gruppo non si può prendere mai: per chiuderne uno, il bianco dovrebbe giocare una mossa vietata.', n: 5, p: '.X.XO XXXXO OOOOO ..... .....', s: 'A5 C5' },
    { f: 'vivi A6 A7 B7 C7', t: 'Tre posti in fila. Fai due occhi.', n: 7, p: '...XO.. XXXXO.. OOOOO.. ....... ....... ....... .......', si: 'Un occhio di qua, uno di là.', no: 'Così il bianco gioca in mezzo e resta un occhio solo.' },
    { f: 'uccidi A6 A7 B7 C7', t: 'La stessa figura, ma adesso hai il bianco. Impedisci i due occhi.', n: 7, c: 2, p: '...XO.. XXXXO.. OOOOO.. ....... ....... ....... .......', si: 'Il punto buono per uno è buono anche per l’altro.', no: 'Così il nero gioca in mezzo e vive.' },
    { l: 'Attenzione agli occhi falsi. Le pietre in D4 ed E5 sono unite solo attraverso il punto segnato: il bianco gioca lì, prende, e l’occhio non c’è più.', n: 5, p: '.XX.X XXOXO OO.OO ..... .....', s: 'D5' }] },
  { id: 'contare', k: 'Regole', n: 'Finire e contare', d: 'Quando si smette, chi ha vinto', P: [
    { l: 'Quando nessuno può più guadagnare niente si passa. Dopo due passi di fila la partita è finita: le pietre che non possono salvarsi si tolgono, e si conta.', n: 7, p: '..X.O.. ..XXO.. ...XO.. ..XXOO. ..X.XO. ..XXXO. ....XO.', terr: 1 },
    { l: 'Ci sono due modi di contare. Quello cinese somma le pietre e lo spazio circondato. Quello giapponese conta lo spazio e i prigionieri. Quasi sempre vince la stessa persona.', n: 7, p: '..X.O.. ..XXO.. ...XO.. ..XXOO. ..X.XO. ..XXXO. ....XO.', terr: 1 },
    { conta: 1, t: 'Contando pietre e spazio, quanti punti ha il nero?', n: 5, p: '..XO. ..XO. .XXO. ..XOO .XO..', si: 'Il resto è del bianco.' },
    { l: 'Chi ha il bianco gioca per secondo, e per questo riceve dei punti in regalo, di solito sei e mezzo o sette e mezzo. Il mezzo punto evita la parità.', n: 9, p: V9 }] },
  { id: 'primapresa', k: 'Regole', n: 'Chi prende per primo', d: 'Una sfida breve', P: [
    { g: 'presa', t: 'Vince chi prende per primo una pietra. Hai il nero.', n: 7, sim: 60 }] },
  { id: 'piccola', k: 'Regole', n: 'La prima partita', d: 'Una partita vera, piccola', P: [
    { l: 'Adesso una partita intera su una tavola piccola. Tre consigli: tieni unite le tue pietre, dividi quelle dell’altro, e non inseguire ciò che è già preso.', n: 7, p: V7 },
    { g: 'partita', t: 'Hai il nero. Quando non c’è più niente da guadagnare, passa.', n: 7, sim: 40, caso: 1.1, komi: .5 }] },
  { id: 'doppio', k: 'Tattica', n: 'Il doppio atari', d: 'Due bersagli con una mossa', P: [
    { l: 'Una mossa che lascia un respiro solo a due gruppi insieme: l’altro ne salva uno, e tu prendi l’altro. Qui il punto è quello segnato.', n: 7, p: '....... ..XOX.. ..O.... ..X.... ....... ....... .......', s: 'D5' },
    { f: 'doppio', t: 'Adesso senza segno: trova il doppio atari.', n: 7, p: '....... .O..... ....X.. ....OX. .X..XO. .....X. .......'.replace('....OX. .X..XO.', '....OX. .X...OX').replace('.....X. .......', '.O..... .......'), si: 'Due in un colpo: una è tua.', no: 'Cerca il punto che toglie un respiro a tutte e due.' },
    { e: 'doppio', t: 'Prendi le pietre segnate.' }] },
  { id: 'scala', k: 'Tattica', n: 'La scala', d: 'Inseguire fino al bordo', P: [
    { film: 'C4 d3 E3 d4 D5 e4 F4 e5 E6 f5 G5 f6 F7 g6 G7', prende: 'C3', t: 'Il bianco scappa, il nero lo lascia sempre con un respiro solo, una volta da una parte e una dall’altra.', n: 7, p: '....... ....... ....... ....... .XO.... ..XX... .......', fin: 'Al bordo non c’è più dove andare: presi tutti.' },
    { l: 'La scala si legge tutta prima di cominciare. Se riesce prendi tutto. Se si rompe a metà restano tante pietre nere tagliate.', n: 7, p: '....... ....... ....... ....... .XO.... ..XX... .......' },
    { scala: 'C3', ok: 1, t: 'Il bianco ha una pietra in alto a destra. Il nero gioca in C4: la scala funziona ancora?', q: ['Sì', 'No'], n: 9, p: '......... ......... ......O.. ......... ......... ......... .XO...... ..XX..... .........', si: 'Quando la fila arriva a quella pietra il bianco si collega e respira. Prima di una scala si guarda che cosa c’è sulla sua strada.' },
    { scala: 'C3', ok: 0, t: 'E qui?', q: ['Sì', 'No'], n: 9, p: '......... ......... .O....... ......... ......... ......... .XO...... ..XX..... .........', si: 'Quella pietra non è sulla strada.' },
    { e: 'scala', t: 'Prendi le pietre segnate. La scala va giocata tutta.' }] },
  { id: 'rete', k: 'Tattica', n: 'La rete', d: 'Prendere da lontano', P: [
    { film: 'E5 d5 D6 e4 F4', prende: 'D4', t: 'A volte non serve rincorrere. Si gioca a un passo di distanza, e ogni via di fuga è già chiusa.', n: 7, p: '....... ....... ..X.... ..XO... ...XX.. ....... .......', fin: 'Da qualunque parte esca, sbatte.' },
    { e: 'rete', t: 'Prendi le pietre segnate, senza corrergli dietro.' }] },
  { id: 'ritorno', k: 'Tattica', n: 'Il colpo di ritorno', d: 'Regalare una pietra per prenderne tante', P: [
    { banca: 'ritorno', film: 1, t: 'Si gioca apposta una pietra dove l’altro la prende. Prendendola si toglie da solo l’ultimo spazio, e si riprende tutto.', fin: 'Una pietra regalata, un gruppo intero preso.' },
    { e: 'ritorno', t: 'Prendi le pietre segnate. Una pietra va regalata.' }] },
  { id: 'salvare', k: 'Tattica', n: 'Mettersi in salvo', d: 'Prima di scappare, guarda dove', P: [
    { l: 'Un gruppo in pericolo ha tre strade: allungarsi dove i respiri crescono, collegarsi a pietre forti, o prendere qualcosa di chi attacca. L’ultima è quasi sempre la migliore.', n: 7, p: '....... ..O.... .OXO... ..X.X.. ..O.... ....... .......' },
    { e: 'salva', t: 'Metti in salvo le pietre segnate.' }] },
  { id: 'corsa', k: 'Tattica', n: 'La corsa ai respiri', d: 'Due gruppi chiusi, uno solo resta', P: [
    { banca: 'corsa', t: 'Quando due gruppi si chiudono a vicenda, vince chi ha più respiri. A parità vince chi muove. Perciò si contano prima di tutto: i cerchi sono i respiri dell’altro, i quadrati i tuoi.' },
    { l: 'Si chiudono prima i respiri di fuori, e per ultimi quelli in comune: riempire un respiro in comune ne toglie uno anche a te.', banca: 'corsa' },
    { e: 'corsa', t: 'Prendi le pietre segnate, prima che l’altro prenda te.' }] },
  { id: 'vivere', k: 'Tattica', n: 'Fare due occhi', d: 'Le forme che vivono', P: [
    { l: 'Quattro spazi in fila sono già vivi: se il bianco gioca da una parte del centro, il nero risponde dall’altra. Tre in fila dipendono da chi muove. Due in fila sono un occhio solo.', n: 7, p: '....XO. XXXXXO. OOOOOO. ....... ....... ....... .......' },
    { ok: 0, forma: 'A6 A7 B7 C7 D7', chi: 2, q: ['Vive comunque', 'Muore'], t: 'Quattro in fila, e tocca al bianco. Il nero che fine fa?', n: 7, p: '....XO. XXXXXO. OOOOOO. ....... ....... ....... .......', si: 'Se il bianco gioca in mezzo da una parte, il nero gioca in mezzo dall’altra.' },
    { ok: 1, forma: 'C7 A6 A7 B6 B7', chi: 1, q: ['Il nero vive', 'Il nero muore'], t: 'Quattro in quadrato, e tocca al nero.', n: 7, p: '..XO... ..XO... XXXO... OOOO... ....... ....... .......', si: 'Il quadrato è la forma peggiore: anche giocando per primi si fa un occhio solo.' },
    { e: 'vivi', t: 'Fai vivere il gruppo segnato.' }] },
  { id: 'uccidere', k: 'Tattica', n: 'Togliere gli occhi', d: 'Il punto vitale', P: [
    { l: 'Due strade: stringere lo spazio da fuori, oppure giocare subito nel punto che servirebbe all’altro. Di solito il punto buono è quello che vorrebbe lui.', n: 7, p: '...XO.. XXXXO.. OOOOO.. ....... ....... ....... .......', s: 'B7' },
    { e: 'uccidi', t: 'Impedisci i due occhi al gruppo segnato.' }] },
  { id: 'angoli', k: 'Strategia', n: 'Angoli, lati, centro', d: 'Dove si guadagna prima', P: [
    { l: 'Per circondare nove punti nell’angolo bastano sei pietre, perché due muri li fa il bordo.', n: 9, p: '...X..... ...X..... ...X..... XXX...... ......... ......... ......... ......... .........', terr: 1 },
    { l: 'Sul lato, per gli stessi nove punti, ne servono nove. In mezzo dodici.', n: 9, p: '..X...X.. ..X...X.. ..X...X.. ...XXX... ......... ......... ......... ......... .........', terr: 1 },
    { q: ['Angoli, lati, centro', 'Centro, lati, angoli', 'Lati, centro, angoli'], ok: 0, t: 'In che ordine conviene occupare la tavola?', n: 9, p: V9, si: 'Prima dove costa meno, poi si esce verso il centro.' },
    { q: ['Sulla prima linea, il bordo', 'Sulla terza o quarta', 'Sull’ottava'], ok: 1, t: 'Sulla tavola grande, le prime pietre a che distanza dal bordo si mettono?', n: 13, p: vuota(13).split(' ').map((r, i) => i === 3 ? '...X.....O...' : i === 9 ? '...O.....X...' : r).join(' '), si: 'La terza linea tiene lo spazio del bordo, la quarta guarda il centro. Più in basso si guadagna poco, più in alto l’altro passa sotto.' }] },
  { id: 'apertura', k: 'Strategia', n: 'Aprire sul nove per nove', d: 'La tavola corta', P: [
    { l: 'Sul nove per nove tutto è vicino: la prima pietra sta bene in mezzo o poco lontano dall’angolo, e il combattimento comincia subito.', n: 9, p: V9, s: 'E5 G6 C4 G4 C6' },
    { t: 'Hai il nero e la tavola è vuota. Scegli una buona prima mossa.', f: 'solo E5/E6/E4/D5/F5/G6/G4/C6/C4/F6/F4/D6/D4/F7/D7/F3/D3/G5/C5/E7/E3/G7/C7/G3/C3', n: 9, p: V9, si: 'Buon posto: guarda più lati insieme.', no: 'Troppo vicino al bordo: per ora lì c’è poco da guadagnare.' },
    { l: 'Dopo le prime mosse, guarda sempre la tavola intera. La mossa più grande è spesso dalla parte dove nessuno ha ancora giocato.', n: 9, p: '......... ......... ..O...X.. ......... ....X.... ......... ..O...... ......... .........' }] },
  { id: 'base', k: 'Strategia', n: 'Una base sul lato', d: 'Allargarsi per vivere', P: [
    { l: 'Una pietra sola su un lato è debole. Allargandosi di due spazi sulla terza linea prende posto per gli occhi, e non si può tagliare facilmente.', n: 9, p: '......... ......... ......... ......... ......... ......... ..X..X... ......... .........', s: 'D3 E3' },
    { f: 'solo F3', t: 'Dai una base alla tua pietra: allargala di due spazi verso destra.', n: 9, p: '......... ......... O........ ......... .O....... ......... ..X...... ......... .........', si: 'Adesso ha spazio per gli occhi.', no: 'Due spazi liberi in mezzo, sulla stessa linea.' },
    { q: ['Uno', 'Due', 'Tre'], ok: 2, t: 'Due pietre una sull’altra sono più forti di una. Quanti spazi si possono lasciare senza essere tagliati?', n: 13, p: vuota(13).split(' ').map((r, i) => i === 9 ? '....X........' : i === 10 ? '....X...X....' : r).join(' '), si: 'Da una pietra due, da due pietre tre. Più il muro è alto, più ci si può allargare.' }] },
  { id: 'forza', k: 'Strategia', n: 'Territorio e forza', d: 'Un muro serve ad attaccare', P: [
    { l: 'Il bianco ha preso l’angolo, il nero ha un muro che guarda fuori. Il bianco ha punti sicuri, il nero una forza che vale solo se la usa.', n: 9, p: '......... ......... ......... ......... ..X...... ..XX..... .OOX..... ..OX..... ..OX.....'.replace('.OOX.....', 'OOOX.....').replace('..OX..... ..OX.....', '..OX..... ..OX.....') },
    { q: ['Spingere le pietre dell’altro verso il muro', 'Farci dietro un piccolo territorio'], ok: 0, t: 'Come si usa un muro?', n: 9, p: '......... ......... ......... ......... ..X...... ..XX..... OOOX..... ..OX..... ..OX.....', si: 'Chi scappa verso il muro sbatte. Attaccando si guadagna spazio dall’altra parte.' },
    { q: ['Vicino al muro dell’altro', 'Lontano dal muro dell’altro'], ok: 1, t: 'E se il muro è dell’altro, dove conviene giocare?', n: 9, p: '......... ......... ......... ......... ..O...... ..OO..... XXXO..... ..XO..... ..XO.....', si: 'Vicino alla sua forza le tue pietre diventano subito deboli.' }] },
  { id: 'deboli', k: 'Strategia', n: 'Gruppi deboli', d: 'Prima chi è in pericolo', P: [
    { l: 'Prima di giocare chiediti: c’è un mio gruppo senza due occhi e senza via d’uscita? E uno dell’altro? Di solito la mossa più grande è lì, non dove c’è spazio.', n: 9, p: '......... ......... ..O.O.... ...X..... ..OX.O... ......... ...O..... ......... .........' },
    { q: ['Attaccarlo e guadagnare spazio mentre scappa', 'Prenderlo a ogni costo'], ok: 0, t: 'L’altro ha un gruppo debole. Qual è lo scopo dell’attacco?', n: 9, p: '......... ......... ..X.X.... ...O..... ..XO.X... ......... ......... ......... .........', si: 'Chi insegue senza guadagnare, se l’altro si salva, resta a mani vuote.' },
    { q: ['Rispondere subito da un’altra parte', 'Prima rinforzarlo, o collegarlo'], ok: 1, t: 'E se il gruppo debole è il tuo?', n: 9, p: '......... ......... ..O.O.... ...X..... ..OX.O... ......... ......... ......... .........', si: 'Due gruppi deboli insieme sono quasi sempre una partita persa: uno dei due cade.' }] },
  { id: 'iniziativa', k: 'Strategia', n: 'L’iniziativa', d: 'Chi obbliga l’altro a rispondere', P: [
    { l: 'Una mossa che minaccia qualcosa di grande tiene l’iniziativa: l’altro deve rispondere, e tocca di nuovo a te. Qui il nero sul punto segnato minaccia di entrare, e il bianco deve fermarlo.', n: 9, p: '...XO.... ...XO.... ...XO.... ...XO.... ...XO.... ...XO.... ...XO.... ...XO.... .........', s: 'E1' },
    { q: ['Quella da otto punti, che però lascia l’iniziativa', 'Quella da tre punti, a cui l’altro deve rispondere', 'È uguale'], ok: 1, t: 'Verso la fine ci sono due mosse. Quale si gioca prima?', n: 9, p: V9, si: 'Prima quelle a cui si deve rispondere: le incassi, e dopo tocca ancora a te per quella grande.' },
    { l: 'Attenzione però: ogni minaccia giocata è una minaccia spesa. Se non guadagna niente, tienila per un ko.', n: 9, p: V9 }] },
  { id: 'invadere', k: 'Strategia', n: 'Entrare o ridurre', d: 'Quando lo spazio dell’altro è troppo', P: [
    { l: 'Uno spazio largo non è ancora territorio. Se ci stanno due occhi si può entrare; se non ci stanno, si appoggia una pietra da fuori e lo si stringe.', n: 9, p: '......... ......... ......... ......... ......... ..OOOOO.. .O.....O. .O.....O. .O.....O.', s: 'E2' },
    { q: ['Sì, facilmente', 'Quasi mai: è troppo piccolo'], ok: 1, t: 'Qui dentro il nero può entrare e vivere?', n: 9, p: '......... ......... ......... ......... ......... ......... ..OOOO... .O....O.. .O....O..', si: 'Due file sole: non c’è posto per due occhi contro un muro così.' },
    { q: ['Quando sei in vantaggio', 'Quando sei indietro'], ok: 1, t: 'Quando conviene rischiare un’invasione?', n: 9, p: V9, si: 'Chi è avanti chiude e semplifica. Chi è indietro complica.' }] },
  { id: 'sacrificio', k: 'Strategia', n: 'Lasciar andare', d: 'Una pietra spesa bene', P: [
    { l: 'Una pietra che non si può salvare serve ancora: ogni volta che l’altro la chiude, tu fai una mossa utile da fuori.', n: 9, p: '......... ......... ......... ......... ......... ..XX..... ..OX..... .O.OX.... ..O.X....' },
    { q: ['Le salvo sempre', 'Guardo quanto valgono e che cosa tengono unito'], ok: 1, t: 'Due tue pietre sono in pericolo. Che cosa fai?', n: 9, p: '......... ......... ......... ...OO.... ..OXXO... ......... ..X...X.. ......... .........', si: 'Se tagliano due gruppi dell’altro sono preziose. Se non tagliano niente, sono solo due pietre.' }] },
  { id: 'maestro', k: 'Partita', n: 'Partita con consigli', d: 'Il maestro ti avvisa', P: [
    { l: 'Una partita vera sul nove per nove. Prima di ogni tua mossa il maestro segnala i pericoli e le occasioni che vede. Decidi tu se dargli retta.', n: 9, p: V9 },
    { g: 'partita', t: 'Hai il nero.', n: 9, sim: 120, caso: .9, komi: .5, maestro: 1 }] },
];
