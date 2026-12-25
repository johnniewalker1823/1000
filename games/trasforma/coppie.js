// La trasformazione. # id|suono A|suono B|titolo A|titolo B  a scena di partenza  > cinque passaggi  b scena d'arrivo  = elemento|diventa
const T = `
#teatro|pioggia|applauso|Pioggia in strada|Teatro
aUna strada di notte, sotto la pioggia. C’è un lampione acceso. Una persona aspetta con l’ombrello aperto, davanti a una pozzanghera larga e nera. Sul marciapiede, un tombino.
>Le gocce si fanno più grosse. Ognuna, adesso, è quasi un colpo.
>I colpi vanno a due a due. Il lampione si stringe in un cerchio di luce.
>La pozzanghera è liscia, larga, lucida. Ci si potrebbe camminare sopra.
>L’ombrello si allarga, si alza, diventa stoffa pesante, rossa ai bordi.
>I colpi sono palmi. Palmi asciutti, a centinaia, nel buio.
bUn teatro. Il pubblico applaude. Un riflettore illumina il palco lucido, sotto un grande sipario. Dalla buca, il suggeritore alza la testa.
=Il lampione|Il riflettore
=La pozzanghera|Il palco
=L’ombrello|Il sipario
=Il tombino|La buca del suggeritore
#bosco|camino|foglie|Il camino|Bosco d’autunno
aUna stanza con il camino acceso. I ceppi sono messi in piedi, uno accanto all’altro. La brace è bassa e arancione. Scappa qualche scintilla. Contro il muro c’è un attizzatoio.
>Gli scoppi si avvicinano fra loro, più secchi, più leggeri.
>I ceppi si allungano. Non si vede più dove finiscono, in alto.
>La brace si allarga dietro di loro, fino a diventare un cielo basso.
>Le scintille non salgono più. Scendono, piano, girando.
>Sotto i piedi scricchiola. Cammini. L’aria è fredda, e sa ancora di fumo.
bUn bosco d’autunno, al tramonto. I tronchi sono neri contro la luce arancione. Le foglie scendono una alla volta. Cammini appoggiandoti a un bastone.
=I ceppi|I tronchi
=La brace|Il tramonto
=Le scintille|Le foglie
=L’attizzatoio|Il bastone
#stadio|mare|folla|La spiaggia|Lo stadio
aUna spiaggia vuota, la sera. Le onde arrivano lunghe. Un gabbiano strilla. Sulla cresta corre una riga di schiuma. In fondo, il faro si è appena acceso.
>L’onda che arriva ha dentro un mormorio. Sembrano parole, tante, lontane.
>Non torna indietro. Sale, gradino dopo gradino.
>La schiuma si spezza in punti bianchi che si agitano.
>Il gabbiano strilla ancora, una volta, corto, e tutto si ferma ad ascoltarlo.
>Le luci si accendono in alto. L’onda si alza in piedi, tutta, e urla.
bUno stadio pieno, di sera. La folla si alza e si siede facendo il giro delle gradinate. Mille sciarpe bianche si agitano. L’arbitro fischia. I fari illuminano il campo.
=L’onda|La folla che si alza
=Il gabbiano|Il fischio dell’arbitro
=La schiuma|Le sciarpe
=Il faro|I fari dello stadio
#ballo|orologio|tacchi|Sala d’attesa|Sala da ballo
aUna sala d’attesa vuota. Un grande orologio tondo, bianco, con due lancette nere sottili. Ticchetta. Sul muro, la finestra riflette la stanza. In un angolo, un attaccapanni con un cappotto.
>Il tic diventa più basso, più pieno. Ogni tanto ne arriva uno in più.
>Le lancette si inseguono, si toccano, si staccano di nuovo.
>Il quadrante si stende sotto di loro, largo, chiaro, tirato a cera.
>La finestra è alta fino al soffitto, e moltiplica tutto.
>I tic vanno a coppie, precisi. Sono tacchi. Sono in due.
bUna sala da ballo. Due persone vestite di nero ballano sul pavimento chiaro, davanti a un muro di specchi. In un angolo qualcuno, alto e immobile, le guarda senza ballare.
=Le lancette|I due che ballano
=Il quadrante|Il pavimento
=La finestra|Gli specchi
=L’attaccapanni|Chi guarda senza ballare
#cucina|tastiera|tagliere|L’ufficio|La cucina
aUn ufficio, quasi sera. Qualcuno scrive veloce alla tastiera. Lo schermo è l’unica luce, azzurra. Sulla scrivania c’è una pila di fogli verdi. Il telefono, da un momento all’altro, suonerà.
>I tasti prendono un ritmo. Tutti uguali, adesso, tutti in fila.
>Il suono si fa di legno. A ogni colpo, qualcosa si divide in due.
>La luce azzurra si scalda. Diventa gialla, poi arancione, dietro un vetro.
>I fogli si arricciano sui bordi, e profumano.
>Le stesse dita, lo stesso ritmo. In mano hanno un coltello.
bUna cucina calda. Qualcuno taglia le verdure sul tagliere, in fretta e bene. Il forno è acceso dietro il vetro. C’è un mazzo di basilico. Il timer sta per suonare.
=La tastiera|Il tagliere
=Lo schermo|Il forno
=I fogli verdi|Il basilico
=Il telefono|Il timer
#orchestra|grilli|archi|Il campo di notte|L’orchestra
aUn campo, una notte d’estate. I grilli cantano da ogni parte. L’erba è alta e si muove tutta insieme. C’è una luna piccola e bianca. Al centro, un palo solo, dritto.
>Un grillo tiene la nota più a lungo. Un altro gli risponde, più in basso.
>Le note si allungano, scivolano, cercano di mettersi d’accordo.
>L’erba si muove avanti e indietro, a tempo, tutta dalla stessa parte.
>La luna scende, si ferma sopra un foglio, e lo illumina.
>Il palo alza un braccio. Silenzio. Poi una nota sola, di tutti.
bUn’orchestra che accorda. I violini si cercano, nota contro nota. Gli archetti si muovono insieme. Sul leggio c’è una lampada piccola e bianca. Chi dirige sta in piedi al centro, e alza la mano.
=I grilli|I violini
=L’erba|Gli archetti
=La luna|La lampada sul leggio
=Il palo|Chi dirige
#sonno|vento|respiro|La montagna|La stanza
aUna montagna coperta di neve, sotto il vento. Una cresta lunga e morbida, contro il cielo scuro. In cima, una bandierina strappata. In basso, nella valle, una sola finestra accesa.
>Il vento prende un ritmo. Va, si ferma. Torna, si ferma.
>La cresta si alza un poco, e si abbassa. Pianissimo.
>La neve fa delle pieghe. Sono tiepide.
>La bandierina è sottile, chiara, e si muove a ogni soffio.
>Il soffio è vicino. Se allunghi la mano, lo senti sulle dita.
bUna stanza, di notte. Qualcuno che ami dorme sotto un lenzuolo bianco. La spalla sale e scende. Una ciocca di capelli si muove con il respiro. Sul comodino, la lucina è rimasta accesa.
=La cresta|La spalla
=La neve|Il lenzuolo
=La bandierina|La ciocca di capelli
=La finestra accesa|La lucina sul comodino
#cuore_|treno|cuore|Il treno di notte|Prima di nascere
aUn treno di notte. Le ruote battono sulle giunture, sempre uguali. Sei in una cuccetta stretta, sotto una coperta. Una lampadina rossa, in fondo al vagone. Da qualche parte, due voci basse.
>Le ruote rallentano, e il colpo diventa più rotondo. Due colpi vicini, poi una pausa.
>La cuccetta si curva, e ti sta intorno come se ti conoscesse.
>La coperta non pesa più. È tiepida, e si muove con te.
>Il rosso non viene da un punto. Viene da tutte le parti.
>Le voci sono sopra di te. Una la senti anche con la schiena.
bÈ prima di tutto, prima di nascere. Un cuore più grande del tuo batte lì accanto. Lo spazio è stretto e curvo. L’acqua ti tiene. La luce passa attraverso la pelle, rossa. Fuori, qualcuno ti parla.
=Le ruote|Il cuore
=La cuccetta|Lo spazio che ti tiene
=La coperta|L’acqua
=La lampadina rossa|La luce attraverso la pelle`;
export const COPPIE = []; for (const r of T.trim().split('\n')) { const c = r[0], x = r.slice(1), S = COPPIE.at(-1); if (c === '#') { const [id, sa, sb, na, nb] = x.split('|'); COPPIE.push({ id, sa, sb, na, nb, p: [], e: [] }); } else if (c === '>') S.p.push(x); else if (c === '=') S.e.push(x.split('|')); else S[c] = x; }
