// La storia, tappa per tappa. File puro.
// id · cap · ob: che cosa fare · in: mappa · chi: con chi si parla (o p: [x, y] punto da raggiungere; senza chi né p parte appena si arriva) · d: dialogo prima
// prova: allenamento da passare · gara: partita · ok / ko: dialogo dopo · fa: che cosa cambia (sa: colpo imparato, nota, ora, viaggio, seg)
// dialoghi: «chi/espressione: testo», «: testo» racconto, «? testo > segno» scelte di fila, «[segno] …» solo se è stato scelto, «[!segno] …» solo se no
export const CAPITOLI = [['Settembre', 'L’ultima riga'], ['Ottobre', 'Il taccuino'], ['Novembre', 'A rete'], ['Dicembre', 'Il nodo'], ['Marzo', 'La Coppa dei Laghi'], ['Aprile', 'Quello che si vede'], ['Maggio', 'Di chi è un metodo'], ['Giugno', 'Trofeo del Crinale']];
export const TAPPE = [
  // ------------------------------------------------ 1
  { id: 'arrivo', cap: 0, ob: 'Parla con la direttrice davanti alla villa', in: 'piazzale', chi: 'marta', qui: { marta: [11, 9.2] }, d: `
: Il pulmino riparte. Restano una borsa, tre racchette e l’odore dei pini.
marta/calmo: Ale Ferri. Il pulmino è in ritardo, tu no. Buon segno.
io/sorride: Buongiorno. È più grande di come l’immaginavo.
marta/calmo: È più vecchia di come l’immaginavi, vorrai dire. Marta Selva, dirigo l’Accademia del Crinale.
marta/duro: Ti dico subito come funziona. Siete in sedici e c’è una classifica. Tu entri dall’ultima riga.
io/pensa: Sedici su sedici.
marta/calmo: Si sale in un modo solo: battendo chi sta sopra. La tua borsa di studio copre un anno. A giugno la rinnovo a chi sta nei primi quattro.
io/stupore: Nei primi quattro?
marta/triste: Non l’ho scelto io, quel numero. Lascia la borsa in foresteria. La tua stanza è in fondo a sinistra.` },
  { id: 'stanza', cap: 0, ob: 'Vai in foresteria e trova la tua stanza', in: 'foresteria', chi: 'tobia', qui: { tobia: [3.2, 6.6] }, d: `
tobia/ride: Il letto vicino alla finestra è tuo. Il mio è quello che cigola. Tobia Ghezzi, numero sei.
io/sorride: Ale. Numero sedici.
tobia/sorride: Sedici è un bel numero. Non hai nessuno dietro che ti guarda la schiena.
tobia/calmo: Io tiro forte. È l’unica cosa che so fare, ma la so fare bene. Tu?
io/pensa: Io guardo. Al circolo da me c’era un campo solo. Si aspettava ore, e intanto si guardavano gli altri.
tobia/stupore: Guardi. Come colpo è nuovo.
tobia/sorride: Bruno ti aspetta ai campi. Non farti spaventare: parla poco e quel poco lo dice male.` },
  { id: 'cerchi', cap: 0, ob: 'Trova Bruno ai campi', in: 'campi', chi: 'bruno', d: `
bruno/duro: Ferri. Fammi vedere le mani.
io/stupore: Le mani?
bruno/calmo: I calli stanno nel posto giusto. Qualcuno ti ha insegnato a tenere la racchetta e poi ti ha lasciato in pace. Bene.
bruno/calmo: La palla va dove vai tu. Se striscia il braccio di là, lei va di là. Troppo presto o troppo tardi, va dove le pare.
bruno/duro: Cinque nel cerchio. Poi parliamo.`, prova: 'bersagli', ok: `
bruno/calmo: Cinque. Non le hai tirate forte. Le hai tirate giuste.
io/sorride: È un complimento?
bruno/duro: È un conto. Là c’è Teresa, numero quindici. Chiedile una partita.`, ko: `
bruno/calmo: Aspetta che il cerchio sulla palla si chiuda. Poi striscia. Di nuovo.` },
  { id: 'teresa', cap: 0, ob: 'Sfida Teresa, numero quindici', in: 'campi', chi: 'teresa', qui: { teresa: [9.3, 16.6] }, d: `
teresa/sorride: Ciao! Finalmente qualcuno sotto di me. Lo dico con affetto.
teresa/calmo: Due giochi, chi arriva primo. Ti avviso: il rovescio per me è un’opinione.
io/sorride: Il rovescio è da questa parte, alla mia destra.
teresa/ride: Ecco. Guarda già troppo.`, gara: { avv: ['teresa'], giochi: 2, scala: 1, gente: 0 }, fa: { nota: ['teresa', 'rov'] }, ok: `
teresa/sorride: Quindicesimo posto, tutto tuo. Trattalo bene, c’ero affezionata.
teresa/pensa: Sai cosa? Continuavi a tirare di là. Io lo so da anni e speravo che non si vedesse.
: Hai aperto un quaderno e hai scritto la prima riga su chi hai di fronte.`, ko: `
teresa/sorride: Riproviamo? Tira dove non mi piace. Lo vedi subito dove non mi piace.` },
  { id: 'gambe', cap: 0, ob: 'Presentati al preparatore, in palestra', in: 'palestra', chi: 'kofi', d: `
kofi/sorride: Kofi Mensah. Io non insegno tennis. Insegno ad arrivare sulla palla con ancora qualcosa da dire.
io/calmo: Cioè correre.
kofi/ride: No. Correre è facile. Fermarsi è difficile. Navetta: dieci metri, fischio, dieci metri.
kofi/calmo: Se parti a tutta, alla sesta vasca sei senza fiato. Trova il passo giusto.`, prova: 'corsa', ok: `
kofi/sorride: Vedi? Hai frenato prima della riga, non sopra. Metà del tennis è questo.
kofi/calmo: L’altra metà la fa Bruno. Dice che ha qualcosa per te.`, ko: `
kofi/calmo: Lascia andare prima. Il corpo si ferma dopo di te, non insieme a te.` },
  { id: 'taglio', cap: 0, ob: 'Torna da Bruno: ha qualcosa da insegnarti', in: 'campi', chi: 'bruno', d: `
bruno/calmo: Tutti vogliono tirare forte. La palla forte rimbalza alta e l’altro la prende comoda.
bruno/calmo: Questa invece. Dall’alto in basso, come se affettassi il pane. Scivola, resta bassa, e l’altro deve piegarsi.
io/pensa: E se l’altro non ha voglia di piegarsi…
bruno/sorride: Allora la rete lavora per te. Passa sotto il filo.`, prova: 'taglio', fa: { sa: 'taglio' }, ok: `
bruno/calmo: Il taglio ce l’hai. Non usarlo sempre. Usalo quando serve.
bruno/pensa: Guido Nava, numero dodici. Sta fermo in fondo come un paracarro. Pensaci.
: Hai imparato il taglio: striscia verso il basso, decisa.`, ko: `
bruno/calmo: Verso il basso, e decisa. Se la spingi, si alza. Se la tagli, corre.` },
  { id: 'guido', cap: 0, ob: 'Sfida Guido, numero dodici', in: 'campi', chi: 'guido', d: `
guido/duro: Dalla sedicesima riga alla dodicesima in una settimana. Hai fretta.
io/calmo: Ho un anno.
guido/calmo: Io sto in fondo e rimando. Prima o poi sbagliano tutti. Funziona sempre.
io/pensa: Sempre?`, gara: { avv: ['guido'], giochi: 3, scala: 1, gente: 1 }, ok: `
guido/stupore: Tutte quelle palle basse. Domani mi fa male la schiena.
guido/sorride: Però adesso so che cosa allenare. Nessuno me l’aveva fatto vedere così.
marta/calmo: Dodicesimo posto, Ferri. Lo scrivo io sul tabellone, mi piace farlo a mano.`, ko: `
guido/calmo: Hai tirato forte per tutta la partita. A me le palle forti piacciono.` },
  { id: 'finestra', cap: 0, ob: 'È sera. Torna in stanza', in: 'foresteria', p: [2.6, 6], ora: 'notte', d: `
tobia/calmo: Dormi?
io/calmo: No. Senti anche tu?
: Un colpo. Una pausa. Un colpo. Sempre uguale, dalla parte dei campi.
tobia/pensa: Il muro. Ogni notte, dopo le undici. Qui dicono che è il vento.
io/pensa: Il vento non cambia ritmo quando sbaglia.
tobia/ride: Dormi, Ferri. Domani Olmo ti mette davanti a un proiettore e ti assicuro che servono forze.` },
  // ------------------------------------------------ 2
  { id: 'olmo', cap: 1, ora: 'giorno', ob: 'Olmo ti aspetta in biblioteca', in: 'biblioteca', chi: 'olmo', d: `
olmo/sorride: Vieni, siediti. Occhio alla pila, crolla se la guardi male. Olmo Vitali: libri, filmati e occhiali persi.
olmo/calmo: Quarant’anni di partite, tutte qui. Sai che cosa ho imparato? Che nessuno tira a caso.
olmo/pensa: Le spalle vanno dove andrà la palla. La racchetta bassa e aperta dice «smorzata». Sotto la palla, dice «pallonetto».
io/pensa: Al circolo lo chiamavamo «copiare».
olmo/ride: Si chiama leggere. Fermo l’immagine, tu dimmi dove va.`, prova: 'lettura', fa: { seg: 'letto' }, ok: `
olmo/stupore: Otto. C’è chi sta qui tre anni e ne prende cinque.
olmo/calmo: In partita, mentre la palla va di là, tocca il campo e mettiti dove andrà a finire. Non troppo presto: se ti muovi prima, ti leggono loro.
: Mentre rimetti a posto una bobina, dietro lo scaffale trovi un quaderno con la copertina di tela.`, ko: `
olmo/calmo: Non guardare la palla. Guarda chi la sta per colpire. Rifacciamo.` },
  { id: 'taccuino', cap: 1, ob: 'Guarda il quaderno trovato dietro lo scaffale', in: 'biblioteca', p: [4.8, 4.2], d: `
: Pagine fitte, a matita. Disegni di piedi, di spalle, di traiettorie. Per ogni giocatore, tre righe.
io/stupore: «Sul punto importante tira sempre dove ha già vinto». «Chi serve forte ha paura della risposta lunga».
olmo/pensa: Fa’ vedere. Mai visto. Non è la scrittura del fondatore, e Vannini firmava anche le liste della spesa.
io/pensa: Non c’è nome. Solo questo, sull’ultima pagina. Sembra un nodo.
olmo/calmo: E la pagina dopo è strappata. Tienilo tu. Un quaderno così va usato, non catalogato.
: Il taccuino è tuo. Le abitudini che scopri in campo si scrivono da sole.`, fa: { seg: 'quaderno' } },
  { id: 'notte1', cap: 1, ora: 'notte', ob: 'È notte. Qualcuno gioca contro il muro, ai campi', in: 'campi', chi: 'samira', qui: { samira: [19, 23.4] }, d: `
samira/paura: Chi c’è?
io/calmo: Scusa. Si sente dalla foresteria. Non è vento, avevo ragione io.
samira/imbarazzo: Non dirlo a nessuno. Mia madre lavora in cucina. Io qui posso stare, ma non posso giocare.
io/stupore: Tu di giorno porti i piatti. Samira.
samira/calmo: Il muro non chiede la tessera. E non sbaglia mai, quindi non posso sbagliare neanch’io.
samira/sorride: Vuoi provare? Riquadro acceso. Prima che si spenga il lampione.`, prova: 'muro', ok: `
samira/ride: Otto! La maggior parte della gente si annoia al terzo.
samira/pensa: Tu devi giocare con Carlotta, vero? Quella che sta tre metri dietro la riga. Torna domani notte. Ti faccio vedere una cosa.`, ko: `
samira/calmo: Il muro ti restituisce quello che gli dai. Dagli una palla pulita. Ancora.` },
  { id: 'smorzata', cap: 1, ora: 'notte', ob: 'Torna al muro da Samira', in: 'campi', chi: 'samira', qui: { samira: [19, 23.4] }, d: `
samira/sorride: Contro il muro, se tiri piano, la palla non torna. All’inizio era un errore.
io/pensa: E poi?
samira/calmo: Poi ho pensato: se non torna a me, non torna a nessuno. Verso il basso, ma piano. Come se la posassi.
samira/duro: Nel cerchio vicino alla rete. Da lontano è un regalo all’altro: falla quando sei dentro il campo.`, prova: 'smorzata', fa: { sa: 'smorzata' }, ok: `
samira/ride: Morta lì. Bellissima.
io/calmo: Samira, tu dovresti stare nel gruppo.
samira/triste: Il gruppo costa. Vai a dormire, Ferri.
: Hai imparato la smorzata: striscia verso il basso, piano.`, ko: `
samira/calmo: Troppa forza. Posala, non lanciarla.` },
  { id: 'carlotta', cap: 1, ora: 'giorno', ob: 'Sfida Carlotta, numero otto', in: 'campi', chi: 'carlotta', d: `
carlotta/calmo: Numero otto da due anni. Non salgo e non scendo. È comodo.
io/pensa: Stai molto indietro.
carlotta/duro: Da lì vedo tutto e arrivo su tutto.
io/calmo: Su tutto quello che arriva fin lì.`, gara: { avv: ['carlotta'], giochi: 3, scala: 1, gente: 1 }, ok: `
carlotta/rabbia: Corta. Corta. Ancora corta!
carlotta/pensa: Due anni che sto là dietro e nessuno mi aveva mai costretta a chiedermi perché.
carlotta/sorride: Occhio a Pietro. Lui le palle corte le fa per passatempo.`, ko: `
carlotta/calmo: Belle, le tue palle lunghe. Me ne tiri altre?` },
  { id: 'pietro', cap: 1, ob: 'Pietro, numero sette, vuole scommettere', in: 'piazzale', chi: 'pietro', d: `
pietro/sorride: Ferri! La persona che fa correre Carlotta. Scommettiamo.
io/pensa: Che cosa?
pietro/calmo: Se vinco io, passi il rullo sulla terra per una settimana al posto mio. Se vinci tu, lo passo io al posto mio. Un sacrificio.
io/ride: Ma è già il tuo turno.
pietro/ride: Vedi che leggi bene? Allora leggi questa: non tiro mai due colpi uguali.
olmo/pensa: Lo dicono tutti quelli che hanno un ordine preciso.`, gara: { avv: ['pietro'], giochi: 3, scala: 1, gente: 1 }, ok: `
pietro/stupore: Taglio, taglio, smorzata. Sul serio? Lo faccio sempre?
io/sorride: Sempre.
pietro/imbarazzo: Mi sentivo imprevedibile. Che brutta notizia.
pietro/sorride: Settimo posto. Io vado a prendere il rullo.`, ko: `
pietro/ride: Il rullo è nella casetta! Dai, un’altra. Ti do anche un indizio: conta.` },
  { id: 'scoperta', cap: 1, ob: 'La direttrice ti cerca, in direzione', in: 'ufficio', chi: 'marta', qui: { samira: [7.2, 6.4], zahra: [8, 7] }, d: `
marta/duro: Stanotte il lampione del muro era acceso. Qualcuno gioca senza iscrizione e senza assicurazione.
zahra/triste: È colpa mia, direttrice. Mia figlia finisce il turno e poi…
samira/triste: No. È colpa mia.
marta/pensa: Ferri, tu lo sapevi?
? Sì, e gioca meglio di metà del gruppo > difeso
? Sì. Avrei dovuto dirlo > ammesso
[difeso] marta/stupore: Parole grosse. Dimostratelo: in campo, adesso, davanti a me.
[ammesso] marta/calmo: Almeno qui qualcuno risponde alle domande. Voglio vedere che cosa sa fare. In campo, adesso.
marta/duro: Non conta chi vince. Conta se regge.` },
  { id: 'samira', cap: 1, ob: 'Ai campi: la partita di prova con Samira', in: 'campi', chi: 'samira', qui: { samira: [9.3, 16.8], marta: [10.6, 17.4], zahra: [11.6, 17.8] }, d: `
samira/paura: Non ho mai giocato contro qualcuno. Solo contro il muro.
io/sorride: Allora fai finta che io sia il muro.
samira/ride: Tu sbagli. Il muro no.
samira/duro: Non farmi vincere. Me ne accorgo.`, gara: { avv: ['samira'], giochi: 2, gente: 1, perdi: 1 }, fa: { entra: 'samira' }, ok: `
marta/pensa: Ha rimandato palle che avrei applaudito a trent’anni.
marta/calmo: La aggiungo a penna, in fondo al tabellone. Al suo posto in cucina la mattina ci pensiamo. Haddad, domani alle otto, con le scarpe giuste.
zahra/piange: Grazie. Grazie.
[difeso] samira/sorride: Ho sentito che cosa hai detto in direzione. Non me lo dimentico.
[ammesso] samira/calmo: Hai detto la verità. A me sarebbe bastato meno coraggio.`, ko: `
marta/stupore: Ha battuto chi è al settimo posto. Senza un maestro. Contro un muro.
marta/calmo: La aggiungo a penna, in fondo al tabellone. Domani alle otto, con le scarpe giuste.
zahra/piange: Grazie. Grazie.
samira/ride: Hai giocato sul serio, vero? Dimmi di sì.
io/sorride: Sul serio. Ti assicuro.` },
  // ------------------------------------------------ 3
  { id: 'dalia', cap: 2, ora: 'giorno', ob: 'Una maestra nuova ai campi: Dalia', in: 'campi', chi: 'dalia', d: `
dalia/sorride: Dalia Renn. Quindici anni di doppio in giro per il mondo, tre operazioni alle ginocchia. Ne ho solo due: una ha insistito.
dalia/calmo: Da lontano ho visto quella smorzata. Bella. E poi? Resti lì a guardarla?
io/pensa: Di solito aspetto di vedere se torna.
dalia/ride: Se vai avanti non torna più. A rete il campo degli altri è enorme.
dalia/duro: C’è un prezzo: ti possono passare, ti possono scavalcare. Bisogna meritarselo. Al volo, dai.`, prova: 'volee', fa: { sa: 'rete' }, ok: `
dalia/ride: Sì! Mani ferme, piedi vivi. Hai il gioco a rete.
dalia/calmo: Il bottone «A rete» ti porta avanti quando vuoi tu. Vai dopo una palla che mette in difficoltà, mai dopo una comoda.
: Hai imparato l’attacco a rete. In campo puoi scegliere quando salire.`, ko: `
dalia/calmo: Al volo il tempo è metà. Non caricare, blocca. Un’altra cesta.` },
  { id: 'seconda', cap: 2, ob: 'Kofi vuole parlarti del servizio', in: 'palestra', chi: 'kofi', d: `
kofi/calmo: Ho contato le tue seconde palle. Tutte uguali: piano, in mezzo, per favore non farmi male.
io/imbarazzo: L’idea era non sbagliarla.
kofi/sorride: Io lanciavo il giavellotto. Il secondo lancio non si fa più piano. Si fa più rotondo.
kofi/calmo: Sopra il filo, e lascia che salti. Chi la riceve se la trova alla spalla.`, prova: 'seconda', fa: { sa: 'seconda' }, ok: `
kofi/ride: Guarda come salta! Quella non la attacca nessuno.
kofi/calmo: Tobia pagherebbe per una seconda così. Forse dovresti dirglielo.
: Hai imparato la seconda carica: quando sbagli la prima, la seconda ora rimbalza alta.`, ko: `
kofi/calmo: Più alta sulla rete. Lo spazio è lassù, non in mezzo.` },
  { id: 'confida', cap: 2, ora: 'notte', ob: 'Tobia non dorme. Parlagli in stanza', in: 'foresteria', chi: 'tobia', qui: { tobia: [3.2, 6.2] }, d: `
tobia/triste: Domani viene mio padre. Paga la retta, quindi viene a vedere se la spesa rende.
io/calmo: E tu giochi per lui.
tobia/pensa: Io fino al trenta pari gioco bene. Poi, quando il punto pesa, il braccio mi trema. Letteralmente. Lo guardo e trema.
io/pensa: L’hai detto a qualcuno?
tobia/imbarazzo: A te. Adesso. Che domani giochi contro di me.
? Farò finta di non averlo sentito > taciuto
? In campo lo vedrebbe chiunque, Tobia > detto
[taciuto] tobia/calmo: Non ci credo, ma grazie.
[detto] tobia/triste: Sì. È questo che mi fa paura.` , fa: { nota: ['tobia', 'nervi'] } },
  { id: 'tobia', cap: 2, ora: 'giorno', ob: 'La sfida con Tobia, numero sei', in: 'campi', chi: 'tobia', qui: { tobia: [9.3, 16.8], ghezzi: [6.2, 17.6] }, d: `
ghezzi/duro: Quindi è questa la persona della stanza. Forza, Tobia: due servizi e si va a pranzo.
tobia/paura: Papà, per favore.
io/calmo: Ciao, Tobia.
tobia/duro: Ciao. Gioca come sai giocare.`, gara: { avv: ['tobia'], giochi: 3, scala: 1, gente: 1 }, ok: `
ghezzi/rabbia: Tre doppi falli! Ma che cosa ti insegnano, qui?
tobia/piange: Lo sapevi. Sul quaranta pari hai tirato tutto dentro e hai aspettato. Lo sapevi perché te l’avevo detto io.
io/triste: Tobia…
tobia/rabbia: No. Hai fatto bene. È questo il problema.
: Quella sera il letto che cigola resta vuoto.`, ko: `
ghezzi/sorride: Ecco! Così si fa!
tobia/triste: Non hai aspettato sui punti importanti. L’hai fatto apposta. Rigiochiamo, e stavolta fai sul serio.` },
  { id: 'corda', cap: 2, ob: 'Sfida Irene, numero cinque', in: 'campi', chi: 'irene', d: `
irene/calmo: Irene Bassani. Vengo a rete dopo ogni colpo, lo dico a tutti prima. Non cambia niente.
io/sorride: Me lo dici per gentilezza?
irene/sorride: Per risparmiare tempo. Studio per l’ammissione ad architettura, ho un’ora sola.
: Al primo scambio di riscaldamento, uno schiocco. La corda della racchetta è saltata, e le altre due stanno per farlo.
irene/pensa: Così non giochi. In paese c’è Ines, l’incordatrice. È la migliore, ed è anche l’unica.
irene/calmo: Chiedile come si passa sopra a una che sta sempre a rete. Io farei così.` },
  // ------------------------------------------------ 4
  { id: 'ines', cap: 3, ob: 'Scendi in paese e cerca la bottega dell’incordatrice', in: 'bottega', chi: 'ines', d: `
ines/duro: La porta. Chiudi, che la colla prende freddo.
io/calmo: Buongiorno. Mi hanno detto che lei è la migliore.
ines/calmo: Sono la più vicina. Dai qua. Corda di budello, tesa da qualcuno che aveva fretta.
: Le mani corrono fra le corde. Alla fine, un nodo piccolo, girato due volte.
io/stupore: Quel nodo.
ines/pensa: È un nodo.
io/pensa: L’ho già visto. Disegnato, in fondo a un quaderno.
ines/chiusi: I quaderni sono pieni di nodi. Sono ventidue, in contanti.
ines/pensa: Chi devi battere?
io/calmo: Una che sta sempre a rete.
ines/sorride: Ah. Campetto dietro la piazza. Porta la racchetta e porta pazienza.` },
  { id: 'pallonetto', cap: 3, ob: 'Al campetto del paese, con Ines', in: 'paese', chi: 'ines', qui: { ines: [21.4, 20.6] }, d: `
ines/calmo: I giovani odiano il pallonetto. Dicono che è una palla da vecchi.
ines/sorride: È una palla da chi ha capito. Se l’altro è vicino alla rete, il campo libero è sopra la sua testa.
ines/duro: Verso l’alto, piano. Sopra il filo e in fondo. Se è corta, te la ributtano nei denti.`, prova: 'pallonetto', fa: { sa: 'pallonetto' }, ok: `
ines/sorride: Buono. Non hai avuto vergogna di tirare piano.
io/pensa: Lei giocava.
ines/chiusi: Giocavano tutti. Vai, che la tua amica ha un’ora sola.
: Hai imparato il pallonetto: striscia verso l’alto, piano.`, ko: `
ines/calmo: Più alta. Immagina una scopa che cerca di prenderla. Ancora.` },
  { id: 'irene', cap: 3, ob: 'Torna ai campi: Irene ti aspetta', in: 'campi', chi: 'irene', d: `
irene/calmo: Corde nuove. E una faccia diversa. Ines ha parlato?
io/sorride: Poco.
irene/sorride: Allora ha parlato molto. Vengo a rete dopo ogni colpo, te l’ho detto?`, gara: { avv: ['irene'], giochi: 3, scala: 1, gente: 1 }, ok: `
irene/ride: Mi sono fatta più chilometri all’indietro oggi che in tutto l’anno.
irene/pensa: Quinta riga. A me va bene la sesta, sai? A giugno ho l’esame. Non so nemmeno se a settembre torno.
io/stupore: E il tennis?
irene/sorride: Il tennis è bellissimo. Non è detto che debba essere anche il mio mestiere.`, ko: `
irene/calmo: Mi hai tirato addosso tutto. Io sto davanti, Ale. Il campo è dietro di me.` },
  { id: 'coppia', cap: 3, ob: 'Dalia riunisce il gruppo ai campi', in: 'campi', chi: 'dalia', qui: { tobia: [15.2, 17], irene: [14.4, 18], noemi: [16.6, 17.4], dario: [17.6, 17.4] }, d: `
dalia/sorride: A marzo c’è la Coppa dei Laghi. Singolo e doppio. Ale, tu vai in tutti e due. Ti serve qualcuno accanto.
irene/calmo: Io a rete ci sto da sola da sempre. Con qualcuno dietro farei danni.
tobia/imbarazzo: Io servo forte. E… ti devo delle scuse. Hai giocato la partita che dovevi giocare.
dalia/pensa: Uno tira forte, l’altra chiude a rete. Scegli tu.
? Con Tobia: il suo servizio, e una pace da fare > conTobia
? Con Irene: lei davanti, io dietro > conIrene
[conTobia] tobia/ride: Non te ne pentirai. Forse un po’.
[conTobia] irene/sorride: Giusto così. Io farò il tifo, che è meno faticoso.
[conIrene] irene/sorride: Tu pensa al fondo. Il resto lo tolgo di mezzo io.
[conIrene] tobia/calmo: Giusto. Però siamo a posto, noi due?
[conIrene] io/sorride: Siamo a posto.
dalia/calmo: In doppio non basta essere forti in due. Qui l’unica che lo sa spiegare davvero non lavora più qui. Sta in paese, e fa finta di niente.` },
  { id: 'elastico', cap: 3, ob: 'Chiedi a Ines di insegnarvi il doppio', in: 'paese', chi: 'ines', qui: { ines: [21.4, 20.6], '@socio': [22.8, 20.8] }, d: `
ines/duro: Chi vi ha detto di venire da me?
io/calmo: Dalia. Dice che è l’unica a saperlo spiegare.
ines/pensa: Dalia parla troppo da quando aveva dodici anni.
ines/calmo: E va bene. Fra voi due c’è un elastico. Se uno va avanti, va avanti anche l’altro. Se uno va di lato, l’altro copre il centro.
ines/duro: Troppo lontani, si rompe. Troppo vicini, non serve a niente. Vale anche fuori dal campo, ma quello non ve lo insegno io.`, prova: 'elastico', fa: { seg: 'doppio' }, ok: `
ines/sorride: Ecco. Per un attimo eravate una cosa sola.
ines/pensa: In partita la palla che cade fra di loro è la migliore: la vogliono tutti e due, e non la prende nessuno.
: Hai imparato il gioco di doppio: tocca il campo per tenere la distanza, e cerca il centro.`, ko: `
ines/calmo: Guarda chi hai accanto, non la palla. La palla la guarda già l’altro.` },
  { id: 'fanti', cap: 3, ob: 'La prima prova in doppio: i gemelli Fanti', in: 'campi', chi: 'noemi', qui: { noemi: [8.2, 17], dario: [9.4, 17], '@socio': [7, 17.6] }, d: `
noemi/sorride: Noi due giochiamo insieme da prima di camminare.
dario/calmo: Esagera. Io camminavo.
noemi/duro: Terza e quarta riga. Se ci battete, vi lasciamo il posto di doppio per la Coppa.`, gara: { avv: ['noemi', 'dario'], socio: 1, giochi: 3, gente: 1 }, ok: `
dario/rabbia: Quella era tua!
noemi/rabbia: Era in mezzo, Dario. In mezzo è di chi serve!
dario/triste: Sedici anni e non l’abbiamo mai deciso.
noemi/sorride: Andate voi alla Coppa. Noi intanto decidiamo.`, ko: `
noemi/ride: Tiravate sempre a uno di noi. A noi va benissimo.
dario/calmo: Per fortuna non tirano in mezzo.
noemi/duro: Dario!` },
  { id: 'nodo', cap: 3, ora: 'sera', ob: 'Porta il taccuino a Ines, in bottega', in: 'bottega', chi: 'ines', d: `
io/calmo: Questo è suo.
: Ines non lo prende. Lo guarda come si guarda una fotografia.
ines/triste: Dove l’hai trovato?
io/calmo: In biblioteca, dietro lo scaffale. Il nodo è lo stesso.
ines/chiusi: Ettore Vannini, il fondatore, aveva un braccio meraviglioso e non ricordava neanche chi aveva battuto il giorno prima. Io prendevo appunti. Io vedevo, lui tirava.
ines/pensa: Il «Metodo Vannini», quello stampato sui libri, quello che ha riempito l’accademia per trent’anni, è lì dentro. A matita.
io/stupore: E nessuno lo sa.
ines/duro: Lui lo sapeva. Al ventesimo anniversario ha ringraziato tutti. Tutti. Io quella sera ho strappato l’ultima pagina e sono scesa in paese.
io/triste: Che cosa c’era scritto?
ines/sorride: Una dedica. Tienilo tu, il quaderno. E non dirlo in giro. È una storia vecchia e io ho delle racchette da finire.`, fa: { seg: 'nodo' } },
  // ------------------------------------------------ 5
  { id: 'rispo', cap: 4, ora: 'giorno', ob: 'Prima della Coppa, passa da Kofi in palestra', in: 'palestra', chi: 'kofi', d: `
kofi/calmo: Tre mesi di inverno. Le gambe adesso ci sono. Manca una cosa sola: qualcuno che ti serva addosso sul serio.
kofi/sorride: Alla Coppa c’è Renzo Galli. Serve a centottanta. Io un po’ meno, ma sono di cattivo umore.
kofi/calmo: Non serve fare il punto. Rimandala lunga, e lui è già nei guai.`, prova: 'risposta', fa: { nota: ['renzo', 'rov'] }, ok: `
kofi/ride: Lunga, lunga, lunga! Bene così.
kofi/calmo: Il pulmino vi aspetta nel piazzale. Io guido. Dalia sceglie la musica. Mi dispiace per voi.`, ko: `
kofi/calmo: Guarda da che parte alzo la palla. Te lo dice il braccio, prima della racchetta.` },
  { id: 'lago', cap: 4, viaggio: 'lago', ob: 'Sali sul pulmino nel piazzale', in: 'lago', p: [20.5, 14.6], qui: { dalia: [19, 15], tobia: [18, 15.6], irene: [17.2, 14.6] }, d: `
: Il lago è piatto come una lavagna. Tende bianche, bandiere, un altoparlante che gracchia nomi.
dalia/sorride: Ricordatevi: qui nessuno sa chi siete. È un vantaggio che si usa una volta sola.
tobia/stupore: Quello è il pulmino della Riviera? Ha i sedili di pelle.
irene/calmo: È quello che succede quando un’accademia ha più sponsor che campi.` },
  { id: 'renzo', cap: 4, viaggio: 'lago', ob: 'Primo turno: Renzo Galli', in: 'lago', chi: 'renzo', d: `
renzo/ride: Il circolo del porto saluta la montagna! Hai portato la sciarpa?
io/calmo: Ho portato la risposta lunga.
renzo/pensa: …Chi ti ha detto della risposta lunga?`, gara: { avv: ['renzo'], giochi: 3, luogo: 'lago', fondo: 'terra', gente: 2 }, ok: `
renzo/sorride: Dodici ace e ho perso lo stesso. Torno al porto. Lì la gente si spaventa.`, ko: `
renzo/ride: Bum! Vuoi un’altra? Dai, la giuria è a pranzo, nessuno ha scritto niente.` },
  { id: 'porro', cap: 4, viaggio: 'lago', ob: 'Doppio, semifinale: Nando e Lina', in: 'lago', chi: 'nando', qui: { nando: [8.4, 16.2], lina: [7.2, 16.4], '@socio': [9.8, 15.8] }, d: `
nando/sorride: Noi si gioca la domenica, dopo la chiusura del bar.
lina/calmo: Da vent’anni. Lui copre il suo corridoio, io il mio. In mezzo si passa solo per litigare.
nando/duro: Non dirglielo, Lina!`, gara: { avv: ['nando', 'lina'], socio: 1, giochi: 3, luogo: 'lago', gente: 2 }, ok: `
lina/ride: Te l’avevo detto, in mezzo.
nando/sorride: Passate dal bar. Offro io, cioè offre lei.`, ko: `
lina/calmo: Bella educazione, la vostra: una palla per uno. Tirate in mezzo, che noi ci si guarda.` },
  { id: 'greta', cap: 4, viaggio: 'lago', ob: 'Semifinale: Greta Holm', in: 'lago', chi: 'greta', d: `
greta/calmo: Holm. Vengo da dove il campo è coperto otto mesi l’anno. La palla lì è sempre veloce.
io/pensa: E se è lenta?
greta/pensa: Nessuno tira lento. Sarebbe scortese.`, gara: { avv: ['greta'], giochi: 3, luogo: 'lago', gente: 2 }, ok: `
greta/stupore: Non mi hai dato niente su cui appoggiarmi. È stato come giocare nell’acqua.
greta/sorride: Ci rivediamo. E porterò una palla mia.`, ko: `
greta/calmo: Grazie per tutta quella forza. Ne avevo bisogno. Ancora una? È presto.` },
  { id: 'vittorio', cap: 4, viaggio: 'lago', ob: 'Finale: Vittorio Amadei', in: 'lago', chi: 'vittorio', d: `
vittorio/sorride: Accademia del Crinale. Ci sono stato da bambino. Carina. Un po’ polverosa.
io/duro: È terra. Fa polvere.
vittorio/calmo: Goditela. Fra qualche mese la polvere la togliamo noi.
io/stupore: Che cosa vuol dire?
vittorio/pensa: Non ve l’hanno detto? Ops. Giochiamo, dai.`, gara: { avv: ['vittorio'], giochi: 3, luogo: 'lago', gente: 2, perdi: 1 }, ok: `
vittorio/rabbia: Tutto quel giocare basso. È da vecchi.
io/sorride: Me l’hanno insegnato i vecchi.
vittorio/duro: Divertiti finché dura. A settembre l’insegna la cambiamo noi. Chiedi alla tua direttrice.`, ko: `
vittorio/sorride: Bella partita. Per una provinciale. La partita, dico.
vittorio/calmo: A settembre l’insegna sulla vostra villa la cambiamo noi. Chiedi alla tua direttrice.`, fa: { seg: 'annuncio' }, segV: 'coppa' },
  { id: 'finaleD', cap: 4, viaggio: 'lago', ob: 'Finale di doppio: Vittorio e Bea', in: 'lago', chi: 'bea', qui: { bea: [8.4, 16.2], vittorio: [7, 16], '@socio': [9.8, 15.8] }, d: `
bea/calmo: Se vi arriva una palla mia, ditemelo. Di solito le prende tutte lui.
vittorio/duro: Bea, stai a sinistra.
bea/triste: Appunto.`, gara: { avv: ['vittorio', 'bea'], socio: 1, giochi: 3, luogo: 'lago', gente: 2, perdi: 1 }, ok: `
bea/sorride: Fra voi due, uno sguardo prima di ogni punto. Io è un anno che guardo una schiena.
[conTobia] tobia/ride: Quaranta pari, seconda palla, e non ha tremato niente! Hai visto? Niente!
[conIrene] irene/ride: Una coppa! Dove la metto? Fra i libri di statica.
: Una coppa di latta, ammaccata su un lato. La più bella mai vista.`, ko: `
bea/calmo: C’eravate quasi. E di sicuro ridevate più di noi.
[conTobia] tobia/calmo: Ho servito sul quaranta pari e non ho tremato. Per me abbiamo vinto.
[conIrene] irene/sorride: Seconda coppia del lago. Lo scrivo nella domanda di ammissione.`, segV: 'coppaD' },
  // ------------------------------------------------ 6
  { id: 'verita', cap: 5, ob: 'Chiedi spiegazioni alla direttrice', in: 'ufficio', chi: 'marta', d: `
io/duro: Vittorio dice che a settembre cambiate insegna.
marta/chiusi: Siediti.
marta/triste: L’accademia è in debito da sei anni. Il tetto, il riscaldamento, le borse di studio. Ho venduto il campo in alto, poi la mia casa. Non basta.
marta/calmo: La Riviera compra tutto: villa, campi, e il Metodo Vannini. Senza il metodo non ci guardano nemmeno.
io/stupore: E noi?
marta/triste: I primi quattro della classifica passano da loro. Per questo quel numero. È il massimo che ho strappato.
io/pensa: I primi quattro. Su sedici.
marta/chiusi: Lo so contare anch’io, Ferri. Ogni notte.` },
  { id: 'elia', cap: 5, ob: 'Sfida Elia, numero due', in: 'campi', chi: 'elia', qui: { elia: [9.3, 16.8] }, d: `
elia/calmo: Ho una scheda su di te. Undici pagine. Tendi ad alternare: un colpo di qua, uno di là.
io/pensa: E tu ti muovi prima che io colpisca.
elia/sorride: Naturalmente. È statistica.
io/calmo: E se smetto di alternare?
elia/pensa: Questa è a pagina dodici. Non l’ho ancora scritta.`, gara: { avv: ['elia'], giochi: 3, scala: 1, gente: 1 }, ok: `
elia/stupore: Due volte nello stesso angolo. Tre volte. È irrazionale.
elia/ride: È bellissimo. Mi hai rovinato un modello.
elia/pensa: A proposito di modelli. Guarda i numeri di Leandro. Da gennaio non torna qualcosa. Olmo ha i filmati.`, ko: `
elia/calmo: Un colpo di qua, uno di là. Undici pagine, tutte confermate.` },
  { id: 'filmati', cap: 5, ob: 'Riguarda i filmati di Leandro con Olmo', in: 'biblioteca', chi: 'olmo', d: `
olmo/calmo: Leandro Sarti, da settembre a oggi. Guardalo bene. Io guardo te che lo guardi.`, prova: 'lettura', soli: ['leandro'], ok: `
io/pensa: A settembre il rovescio lo tirava a due mani, forte. Da gennaio lo taglia. Sempre.
olmo/pensa: Magari è una scelta.
io/triste: Guarda dopo. Quando cambia campo, tiene la bottiglia con l’altra mano. È il polso. Gioca col polso rotto e non lo dice a nessuno.
olmo/triste: Fra un mese ci sono gli osservatori della Riviera. E suo padre ha già firmato qualcosa, dicono.
olmo/calmo: Adesso lo sai tu. Che cosa ne fai?
? Ne parlo a Kofi: è lui che cura gli infortuni > aKofi
? Ne parlo con Leandro, a quattr’occhi > aLeandro
? Per ora lo tengo per me > zitto
[aKofi] : Kofi ascolta fino in fondo, poi chiude la porta della palestra. «Ci penso io. Hai fatto bene, anche se domani ti sembrerà di no.»
[aLeandro] : Leandro guarda a lungo il lago dalla finestra. «Lo so da tre mesi. Gioco con te, e poi mi fermo. Una partita finita, me la devo.»
[zitto] : Resti con un segreto in tasca. Pesa più di quanto sembri.`, ko: `
olmo/calmo: Guarda le spalle, poi il lato del rovescio. C’è qualcosa. Ancora.`, fa: { nota: ['leandro', 'rov'] } },
  { id: 'leandro', cap: 5, ob: 'La sfida al numero uno: Leandro', in: 'campi', chi: 'leandro', qui: { leandro: [9.3, 16.8], sarti: [6, 17.6] }, d: `
sarti/calmo: Veloce, Leandro. Alle cinque telefona la Riviera.
leandro/duro: Ho seguito la tua salita, Ferri. Dalla sedicesima riga. Non si era mai visto.
[aLeandro] leandro/calmo: Gioca vero. Anche di là.
[aKofi] leandro/triste: Kofi mi ha fermato da domani. Oggi però gioco. Gioca vero anche tu.
[zitto] leandro/pensa: Mi guardi il polso. Lo so che lo guardi.
: Il suo rovescio è lì, alla tua destra. È il punto debole. È anche il punto che fa male.`, gara: { avv: ['leandro'], giochi: 3, scala: 1, gente: 2 }, ok: `
: L’ultima palla gli passa accanto. Leandro lascia cadere la racchetta, e non la raccoglie. Non riesce a chiudere la mano.
sarti/rabbia: Che cosa fai? Raccoglila!
leandro/piange: Non posso, papà. Sono tre mesi che non posso.
sarti/stupore: Perché non me l’hai detto?
leandro/triste: Te l’ho detto. A dicembre. Hai risposto che c’era la Riviera.
[aKofi] kofi/calmo: Medico, domani mattina. Sono già d’accordo. Vengo io.
[aLeandro] leandro/sorride: Grazie per avermela lasciata finire, Ale.
[zitto] leandro/calmo: Potevi dirlo. Anch’io potevo. Siamo pari.
: Numero uno. Non sembra una vittoria. Sul tabellone, quella sera, il tuo nome sta in cima e nessuno ha voglia di guardarlo.`, ko: `
leandro/duro: Hai girato al largo dal mio rovescio. Non farmi la carità, Ferri. Rigiochiamola.` },
  { id: 'ricevuta', cap: 5, ora: 'sera', ob: 'La direttrice è fuori. Aspettala in direzione', in: 'ufficio', p: [5.2, 6.2], qui: { marta: [40, 40] }, d: `
: Sulla scrivania, un registro aperto. «Borse di studio». Una riga per anno. Da sei anni: «sospese».
io/stupore: Sospese? E la mia?
: Quest’anno, a matita: «A. Ferri. Versamento privato. B. Oddi. Liquidazione. Non dirlo».
io/pensa: B. Oddi. Bruno.
marta/calmo: Non dovevi vederlo.
io/triste: Ha pagato lui.
marta/triste: Un giorno di luglio è sceso in pianura a trovare una sorella. Si è fermato a guardare un campo comunale per due ore. È tornato e ha messo una busta su questo tavolo.
marta/calmo: Mi ha fatto promettere. Tu fammi il piacere di non farmi passare per una che non mantiene.`, fa: { seg: 'sabruno' } },
  // ------------------------------------------------ 7
  { id: 'foto', cap: 6, ora: 'giorno', ob: 'Olmo ha trovato qualcosa in biblioteca', in: 'biblioteca', chi: 'olmo', d: `
olmo/stupore: Guarda che cosa è uscito da una scatola di bobine. 1979.
: Una fotografia. Ettore Vannini con una coppa. Accanto a lui, una ragazza con un quaderno di tela sotto il braccio.
olmo/pensa: Dietro c’è scritto: «A chi vede». Nient’altro. Io la conosco, questa ragazza. Mi incorda le racchette.
io/pensa: Il metodo che la Riviera compra non è di Vannini. È di Ines.
olmo/calmo: E se non è di Vannini, l’accademia non può venderlo.
io/triste: Ma se non lo vende, chiude lo stesso.
olmo/calmo: Sì. Non è una soluzione. È solo la verità. A volte bisogna partire da lì.` },
  { id: 'dedica', cap: 6, ob: 'Porta la fotografia a Ines', in: 'bottega', chi: 'ines', d: `
ines/triste: «A chi vede». Era la dedica. L’ultima pagina, quella che ho strappato. Voleva metterla lui, sul libro. Poi l’editore gli disse che confondeva.
io/calmo: Stanno vendendo il suo lavoro. Con il nome di un altro.
ines/duro: Lo hanno già venduto quarant’anni fa. A me chi mi ridà quarant’anni?
? Nessuno. Ma può decidere che cosa succede adesso > adesso
? A Samira, a Teresa, a Guido: a loro serve ancora > loro
[adesso] ines/pensa: Decidere. È una parola che non uso da un po’.
[loro] ines/pensa: Samira è quella del muro? L’ho vista. Ha i piedi giusti.
ines/duro: Facciamo così. Voglio sapere se quel quaderno l’hai letto o solo sfogliato. Batti Dalia. È l’unica che ho allenato di nascosto: sa tutto quello che so io.` },
  { id: 'esame', cap: 6, ob: 'L’esame: una partita contro Dalia', in: 'campi', chi: 'dalia', qui: { dalia: [9.3, 16.8], ines: [7.6, 17.6], bruno: [6.4, 17.4] }, d: `
dalia/stupore: Ines è salita fin qui. Non saliva da quando avevo dodici anni.
ines/calmo: Zitta e gioca, Dalia.
dalia/ride: Agli ordini. Ale, non ti faccio sconti. Lei se ne accorge.`, gara: { avv: ['dalia'], giochi: 3, gente: 2 }, ok: `
dalia/ride: Mi hai letta dall’inizio alla fine. Compreso l’indice.
ines/sorride: Lo ha letto davvero.
bruno/calmo: Ciao, Ines.
ines/pensa: Ciao, Bruno. Sei invecchiato male.
bruno/sorride: Tu no.
ines/calmo: Va bene. All’assemblea ci vengo. Ma parlo io, e parlo una volta sola.`, ko: `
ines/calmo: Dalia vuole sempre chiudere in fretta. È scritto a pagina nove. Rileggi.` },
  { id: 'riviera', cap: 6, viaggio: 'riviera', ob: 'Pulmino per la Riviera: ci sono le selezioni', in: 'riviera', chi: 'mirko', d: `
mirko/sorride: Benvenuti alla Riviera. Campi coperti, piscina, sala dati. Il pranzo si prenota con l’applicazione.
io/pensa: E la terra?
mirko/pensa: Quale terra?
mirko/calmo: Io servo e vengo avanti. Qui lo chiamano «modulo sette del Metodo». Giochiamo.`, gara: { avv: ['mirko'], giochi: 3, luogo: 'riviera', fondo: 'cemento', gente: 2 }, ok: `
mirko/triste: Il modulo sette non diceva niente del pallonetto.
io/calmo: C’era. A pagina ventidue. L’hanno tolto quando hanno copiato.`, ko: `
mirko/sorride: Modulo sette. Funziona sempre. Riproviamo, che c’è posto.` },
  { id: 'greta2', cap: 6, viaggio: 'riviera', ob: 'Seconda partita: di nuovo Greta', in: 'riviera', chi: 'greta', d: `
greta/sorride: Ho giocato tre mesi contro mia nonna. Tira pianissimo. È stata una rivelazione.
io/ride: Quindi adesso le palle lente ti piacciono.
greta/pensa: Mi piacciono di più. Non ho detto che mi piacciono.`, gara: { avv: ['greta2'], giochi: 3, luogo: 'riviera', fondo: 'cemento', gente: 2 }, ok: `
greta/sorride: A giugno, da voi. Dicono che c’è un trofeo. Vengo a vedere questa polvere.`, ko: `
greta/calmo: Mia nonna ti saluta. Ancora una?` },
  { id: 'copertina', cap: 6, viaggio: 'riviera', ob: 'Vittorio ti aspetta vicino ai manifesti', in: 'riviera', chi: 'vittorio', d: `
vittorio/sorride: Il manuale nuovo. «Metodo Riviera», quarta edizione. Carta riciclata.
: In copertina, stilizzato in oro, un nodo piccolo, girato due volte.
io/stupore: Dove l’avete preso, questo?
vittorio/calmo: Dai documenti di Vannini. Ai grafici piaceva. È il simbolo dell’infinito, o una cosa così.
io/sorride: È una firma.
vittorio/pensa: Di chi?
io/calmo: Di una persona. Vieni all’assemblea, domani sera. Te la presento.` },
  { id: 'assemblea', cap: 6, ora: 'sera', ob: 'L’assemblea, nella sala della foresteria', in: 'foresteria', p: [8.4, 12.4], tavola: ['marta', 'ines', 'bruno', 'dalia', 'kofi', 'zahra', 'olmo', 'vittorio'], qui: { marta: [6.5, 12], ines: [8, 11.8], bruno: [9.6, 11.8], dalia: [10.8, 12.6], kofi: [5.6, 13.2], zahra: [11, 14], olmo: [6, 14.4], vittorio: [9.6, 14.6] }, d: `
marta/calmo: La Riviera firma domani. Se qualcuno ha qualcosa da dire, è il momento.
ines/calmo: Mi chiamo Ines Corradi. Il Metodo Vannini l’ho scritto io. Il quaderno è questo, la firma è un nodo, e il nodo l’avete messo in copertina.
marta/stupore: Ines…
ines/duro: Non lo vendo. E non potete venderlo voi.
marta/triste: Allora domani non firma nessuno, e a luglio chiudiamo.
: Silenzio. Si sente il frigorifero.
zahra/pensa: Io ho una domanda. Quanto costa, l’accademia, senza la villa?
marta/stupore: Senza la villa?
zahra/calmo: Io faccio i conti della cucina da undici anni. Il tetto, il riscaldamento, le stanze: i debiti sono la villa. I campi, da soli, si pagano.
kofi/stupore: Una cooperativa. Noi, le famiglie, il paese. La villa si affitta, i campi restano.
bruno/calmo: Servono trenta soci. Io sono il primo. Mi è rimasto poco, ma quel poco c’è.
ines/sorride: Il metodo ve lo presto. Gratis. Con il mio nome, però.
marta/pensa: Trenta soci entro domenica. Ferri, tu parli con tutti. Vai a parlare.`, fa: { seg: 'coop' } },
  { id: 'socio1', cap: 6, ora: 'giorno', ob: 'Cerca soci: parla con Nando, al bar del paese', in: 'paese', chi: 'nando', d: `
nando/pensa: Una cooperativa. Cioè mi chiedi dei soldi.
io/calmo: Ti chiedo una domenica al mese sui campi veri, invece del campetto.
nando/stupore: Terra vera?
lina/ride: Segna due quote. Lui quella del corridoio destro.
nando/sorride: E noi due portiamo la bocciofila. Sono undici.` , qui: { lina: [21.6, 9] } },
  { id: 'socio2', cap: 6, ob: 'Il padre di Tobia è in piazza', in: 'paese', chi: 'ghezzi', qui: { ghezzi: [10.4, 14.4], tobia: [9.2, 14.8] }, d: `
ghezzi/duro: Ho pagato due anni di retta per vedere mio figlio sbagliare servizi. E adesso devo comprare anche i campi?
tobia/calmo: Papà. Non voglio diventare un campione. Voglio restare qui e insegnare ai bambini a tirare forte.
ghezzi/stupore: E da quando?
tobia/sorride: Da sempre. Non te l’avevo detto perché trema il braccio anche con te.
ghezzi/triste: …
ghezzi/calmo: Quanto costa, questa quota?
: Ventotto.` },
  { id: 'socio3', cap: 6, ob: 'Leandro ti cerca nel piazzale', in: 'piazzale', chi: 'leandro', qui: { leandro: [12.6, 17], sarti: [13.8, 16.6] }, d: `
leandro/sorride: Sei settimane di gesso, tolto ieri. Guarda: si chiude.
io/sorride: E il rovescio a due mani?
leandro/calmo: Quello no. Imparo quello a una. Il medico dice che è come ricominciare da capo. Non mi dispiace.
sarti/imbarazzo: Il contratto con la Riviera l’ho strappato io. Tardi. Ma l’ho strappato.
sarti/triste: Sono venuto per la quota. Se la prendete anche da me.
: Ventinove.` },
  { id: 'trenta', cap: 6, ob: 'Ne manca una. Torna dalla direttrice', in: 'ufficio', chi: 'marta', d: `
marta/pensa: Ventinove. Domenica è domani. Ne manca una.
? La metto io, con i soldi della Coppa > mia
? Manca lei, direttrice > marta30
[mia] marta/stupore: Sono i tuoi soldi del viaggio di ritorno.
[mia] io/sorride: Appunto.
[mia] marta/piange: Trenta.
[marta30] marta/stupore: Io? Io ho portato qui i debiti.
[marta30] io/calmo: E ci ha portato qui anche noi.
[marta30] marta/piange: Trenta.
marta/sorride: Allora facciamolo come si deve. A giugno apriamo i cancelli. Un torneo, per tutti. Trofeo del Crinale. Il primo.`, fa: { seg: 'trenta' } },
  // ------------------------------------------------ 8
  { id: 'aperto', cap: 7, ob: 'È il giorno del torneo. Vai ai campi', in: 'campi', p: [7, 17], festa: 1, qui: { marta: [8.6, 17.6], bruno: [5.2, 17.4], samira: [10.6, 16.6] }, d: `
: I cancelli sono aperti. C’è gente seduta sull’erba, bambini con racchette più grandi di loro, il bar di Nando con un tavolo solo.
marta/sorride: Sessanta iscritti. Avevo preparato quaranta sedie.
bruno/calmo: Il tabellone l’ho fatto io. Primo turno, Ferri contro Haddad.
samira/ride: Otto mesi fa giocavo contro un muro. Adesso ho un cartellino col nome.` },
  { id: 'samira2', cap: 7, ob: 'Primo turno: Samira', in: 'campi', chi: 'samira', festa: 1, qui: { samira: [9.3, 16.8] }, d: `
samira/duro: Non farmi vincere. Me ne accorgo ancora.
io/sorride: Contavo di farlo. Di non farlo, cioè.
samira/ride: Entra, muro.`, gara: { avv: ['samira2'], giochi: 2, gente: 2 }, ok: `
samira/sorride: Quasi. L’anno prossimo quel quasi me lo tengo e il resto lo do a te.
zahra/ride: Panini per tutti! Anche per chi ha battuto mia figlia. Più piccoli.`, ko: `
samira/calmo: Guardavi, invece di giocare. Facciamo che non vale: è caduto il tabellone. Ricominciamo.` },
  { id: 'doppio2', cap: 7, ob: 'Finale di doppio: Vittorio e Bea', in: 'campi', chi: 'vittorio', festa: 1, qui: { vittorio: [9.3, 16.8], bea: [8, 17.2], '@socio': [11, 17.2] }, d: `
vittorio/calmo: La Riviera non sa che siamo qui. Ho detto che andavo dal dentista.
bea/sorride: E io gli ho detto che in mezzo la palla è mia. Oggi si prova.
vittorio/imbarazzo: Una su due.`, gara: { avv: ['vittorio2', 'bea'], socio: 1, giochi: 3, gente: 2, perdi: 1 }, ok: `
bea/ride: Abbiamo perso e mi sono divertita. È una novità.
[conTobia] tobia/ride: Due coppe di latta! Le metto in camera, una per orecchio.
[conIrene] irene/sorride: Ammessa ad architettura. L’ho saputo stamattina. E questa coppa la disegno.
vittorio/pensa: Quello schema del centro. Era nel quaderno?`, ko: `
bea/ride: In mezzo! L’ho presa io, in mezzo!
[conTobia] tobia/sorride: Persa bene. Lo so distinguere, adesso.
[conIrene] irene/sorride: Ammessa ad architettura, stamattina. Non mi rovina l’umore nessuno.`, segV: 'trofeoD' },
  { id: 'vittorio2', cap: 7, ob: 'Semifinale: Vittorio', in: 'campi', chi: 'vittorio', festa: 1, qui: { vittorio: [9.3, 16.8] }, d: `
vittorio/duro: Ho letto il quaderno. Olmo me l’ha prestato in biblioteca, con la tessera.
io/stupore: Hai fatto la tessera?
vittorio/calmo: C’è una riga su quelli come me. «Tira per farsi guardare». Ci ho pensato due giorni.
vittorio/sorride: Oggi non guardo il pubblico. Guardo te.`, gara: { avv: ['vittorio2'], giochi: 3, gente: 2 }, ok: `
vittorio/calmo: Giocata bene. Tutta, stavolta. Anche la mia parte.
vittorio/sorride: Sai che non si è mosso nessuno? Neanche sulle mie palle belle. Eppure sto bene.`, ko: `
vittorio/ride: Non fare quella faccia. Il giudice dice che c’era una palla fuori sul due pari. Rigiochiamo il set.` },
  { id: 'busta', cap: 7, ob: 'Prima della finale, parla con Bruno', in: 'campi', chi: 'bruno', festa: 1, qui: { bruno: [12.4, 21.4] }, d: `
bruno/duro: Dovresti riposare.
[sabruno] io/calmo: Che cosa faceva al campo comunale di San Rocco, l’estate scorsa?
bruno/stupore: …
bruno/pensa: Aspettavo mia sorella. Era in ritardo. C’era qualcuno che, invece di giocare, guardava gli altri e muoveva i piedi con loro. Senza palla.
bruno/calmo: In quarant’anni ho insegnato a colpire. A guardare non si insegna. Si riconosce.
io/triste: Glieli restituisco. Tutti.
bruno/duro: Restituiscili a un altro. Quando hai la mia età, e tua sorella è in ritardo.
bruno/sorride: Adesso vai. Leandro aspetta. E ha un rovescio che non hai mai visto.` },
  { id: 'finale', cap: 7, ob: 'La finale del Trofeo del Crinale: Leandro', in: 'campi', chi: 'leandro', festa: 1, qui: { leandro: [9.3, 16.8], sarti: [6, 17.8], ines: [7.2, 17.8], marta: [5, 17.6] }, d: `
leandro/calmo: L’altra volta non è finita. È solo smessa.
io/calmo: Come va il polso?
leandro/sorride: Va dove dico io. Quasi sempre.
ines/calmo: Tutti e due avete letto il quaderno. Quindi oggi non serve. Oggi si scrive.`, gara: { avv: ['leandro2'], giochi: 4, gente: 2, perdi: 1, finale: 1 }, segV: 'trofeo', ok: `
: L’ultima palla rimbalza due volte. Per un secondo non succede niente. Poi, tutto insieme.
leandro/ride: Quello era un punto da quaderno.
io/ride: Scrivilo tu. A me trema la mano.
marta/piange: Trofeo del Crinale, prima edizione. Il nome lo incide Ines.
ines/sorride: Con il nodo.`, ko: `
: L’ultima palla è di Leandro. Un rovescio a una mano, lungo linea, che a settembre non esisteva.
io/ride: Quello non l’avevo mai visto.
leandro/ride: Neanch’io!
marta/piange: Trofeo del Crinale, prima edizione. Leandro Sarti. E il secondo nome sotto, grande uguale.
ines/sorride: Con il nodo.` },
  { id: 'lettera', cap: 7, ora: 'sera', ob: 'È sera. Marta ha una lettera per te, nel piazzale', in: 'piazzale', chi: 'marta', festa: 1, qui: { marta: [11, 10.4], bruno: [8.2, 11.6], ines: [7.9, 13.3], leandro: [14.4, 13.4], samira: [13.6, 15.6], tobia: [9, 16.6], irene: [10.6, 17.2], dalia: [14.8, 11.6], kofi: [15.6, 14.2], olmo: [7.8, 15.2], zahra: [12.4, 17.4] }, d: `
marta/calmo: È arrivata stamattina. Ho aspettato la fine del torneo per dartela. Non è stato facile.
: La Federazione. Un posto al centro tecnico, da settembre. Tutto pagato. Lontano.
io/stupore: Io.
marta/sorride: Tu. Qui però c’è anche questo: un gruppo di quindici bambini che ha chiesto se il sabato insegni tu.
marta/calmo: Non esiste la risposta giusta. Esiste la tua.
? Vado. E torno ogni estate > parto
? Resto. Qui c’è ancora molto da guardare > resto
[parto] tobia/piange: Il letto alla finestra resta tuo. Lo dico a chi arriva: è occupato.
[parto] ines/calmo: Prendi il quaderno. È finito. Te ne ho preparato uno vuoto.
[parto] bruno/sorride: Manda due righe. Corte.
[resto] tobia/ride: Lo sapevo! Cioè, no. Però lo speravo fortissimo.
[resto] ines/sorride: Allora il quaderno resta a casa. Domani ne cominciamo un altro, io e te.
[resto] bruno/calmo: Sabato alle otto. I bambini arrivano alle sette e mezza.
leandro/sorride: Comunque vada, a giugno prossimo c’è la seconda edizione. E io intanto imparo.
samira/ride: E io quel quasi me lo tengo.` },
  { id: 'epilogo', cap: 7, ora: 'sera', ob: 'Vai al muro, ai campi', in: 'campi', p: [19, 22.6], festa: 1, qui: { samira: [40, 40] }, d: `
: Il muro è lì. Qualcuno ci ha dipinto sopra, in piccolo, un nodo girato due volte.
: L’accademia riaprì a settembre con trentaquattro soci. La villa diventò una scuola. I campi restarono rossi.
[conTobia] : Tobia insegna ai bambini a tirare forte. E, quando il punto pesa, a respirare.
[conIrene] : Irene ha disegnato la nuova tettoia. È storta. Dice che è voluto.
: Samira entrò nei primi quattro l’anno dopo. Il muro lo usa ancora, la notte prima delle partite.
: Il manuale uscì in primavera. In copertina: Ines Corradi, «Vedere». Sull’ultima pagina, due righe: «A chi guarda e muove i piedi. Con un campo solo, si aspetta. Si impara così.»
[parto] : Ogni estate, a fine luglio, una sedia in più a tavola. Bruno la mette fuori la sera prima, e dice che è per la sorella.
[resto] : Un sabato di pioggia, un bambino restò sotto la tettoia a guardare gli altri. Muoveva i piedi con loro, senza palla. Te ne accorgesti solo tu.`, fa: { seg: 'fine' } }
];
// dove stanno di solito: [da capitolo, mappa, x, y]
export const DOVE = {
  marta: [[0, 'ufficio', 5, 3.6]], bruno: [[0, 'campi', 12.2, 9]], dalia: [[2, 'campi', 12.8, 21]], kofi: [[0, 'palestra', 9, 4.6]], olmo: [[0, 'biblioteca', 10.3, 6.3]], zahra: [[0, 'foresteria', 11.6, 4]], ines: [[3, 'bottega', 6.2, 5.1]],
  tobia: [[0, 'foresteria', 11, 7], [3, 'campi', 13.2, 13]], irene: [[0, 'campi', 13, 17], [5, 'biblioteca', 7, 9.1]], leandro: [[0, 'campi', 5.6, 17.6], [6, 'piazzale', 12.6, 17]], samira: [[0, 'foresteria', 13.6, 4.1], [2, 'campi', 19, 23.4]], pietro: [[0, 'piazzale', 14.4, 11.4]], noemi: [[0, 'campi', 18.4, 17]], dario: [[0, 'campi', 19.6, 17.2]], elia: [[0, 'biblioteca', 4.4, 9.6]], guido: [[0, 'campi', 7.6, 17]], teresa: [[0, 'piazzale', 12.8, 8.8]], carlotta: [[0, 'campi', 12.9, 14.6]],
  nando: [[0, 'paese', 20.4, 9.6]], lina: [[0, 'paese', 21.8, 8.8]], renzo: [[4, 'lago', 16.4, 15]], greta: [[4, 'lago', 17.6, 11.4], [5, 'riviera', 15, 14]], vittorio: [[4, 'lago', 9.4, 14.4], [5, 'riviera', 8, 8.6]], bea: [[4, 'lago', 8, 15.2], [5, 'riviera', 9.2, 9.2]], mirko: [[5, 'riviera', 12, 13.4]]
};
// due parole quando non c’è altro: [da tappa, testo]
export const PAROLE = {
  marta: [['arrivo', 'marta/calmo: Il tabellone è fuori, accanto alla biblioteca. Lo aggiorno a mano.'], ['carlotta', 'marta/pensa: Il tetto perde proprio sopra la mia scrivania. Ha un certo senso dell’umorismo.'], ['tobia', 'marta/triste: Ho parlato con il signor Ghezzi. Cioè, ha parlato lui.'], ['verita', 'marta/chiusi: Non ho dormito. Tu che scusa hai?'], ['assemblea', 'marta/sorride: Ho rifatto i conti tre volte. Zahra ha ragione tutte e tre.'], ['aperto', 'marta/ride: Sono finite anche le sedie della mensa!']],
  bruno: [['cerchi', 'bruno/duro: Se hai tempo di parlare, hai tempo per un cesto.'], ['carlotta', 'bruno/calmo: La smorzata chi te l’ha insegnata? Non dirmelo. Le mani le riconosco.'], ['tobia', 'bruno/pensa: Con Ghezzi hai giocato giusto. Giusto e facile non sono la stessa parola.'], ['verita', 'bruno/calmo: Sono qui da trentun anni. Ho visto passare quattro tetti.'], ['foto', 'bruno/pensa: Ines. Tirava piano e vinceva sempre. Io tiravo forte.'], ['aperto', 'bruno/sorride: Guarda quanti piedi piccoli. Mi si rovina tutta la terra.']],
  dalia: [['dalia', 'dalia/sorride: Davanti alla rete si vive poco ma bene.'], ['coppia', 'dalia/calmo: Il doppio è una conversazione. Se parla uno solo, si perde.'], ['foto', 'dalia/pensa: Da ragazzina scendevo in paese a «incordare la racchetta». Ne avevo una sola, e ci andavo tre volte a settimana.'], ['aperto', 'dalia/ride: Ho un ginocchio che applaude da solo.']],
  kofi: [['gambe', 'kofi/sorride: Acqua. Sempre. Anche quando piove.'], ['confida', 'kofi/pensa: Tobia ha un braccio da campione e una testa da figlio.'], ['verita', 'kofi/calmo: Se chiudiamo, torno a lanciare cose. Lontano.'], ['trenta', 'kofi/ride: Socio numero quattro! Ho anche la ricevuta.']],
  olmo: [['olmo', 'olmo/calmo: Gli occhiali. Li hai visti? Ah. Li ho addosso.'], ['pietro', 'olmo/pensa: Pietro si crede il caso. Il caso non fa mai tre volte la stessa cosa. O forse sì.'], ['ines', 'olmo/pensa: Quel nodo l’ho già visto. Ogni volta che vado a prendere la racchetta. Strano, vero?'], ['filmati', 'olmo/triste: A furia di guardare si vedono anche le cose che non si vorrebbero vedere.'], ['aperto', 'olmo/sorride: Registro tutto. Fra quarant’anni qualcuno troverà la bobina.']],
  zahra: [['arrivo', 'zahra/sorride: Hai mangiato? Non rispondere, si vede. Siediti.'], ['notte1', 'zahra/pensa: Mia figlia ha sempre sonno. Dice che studia.'], ['dalia', 'zahra/ride: Adesso porta le scarpe da tennis anche a letto.'], ['verita', 'zahra/duro: Undici anni di conti, in questa cucina. Se mi chiedessero, saprei che cosa dire. Ma nessuno chiede alla cucina.'], ['assemblea', 'zahra/sorride: Hanno chiesto alla cucina.']],
  ines: [['ines', 'ines/calmo: Corde a ventiquattro. Se tiri più forte, scendi a ventitré.'], ['nodo', 'ines/pensa: Rileggilo ogni tanto, il quaderno. Io lo so a memoria.'], ['trenta', 'ines/sorride: La bottega adesso apre alle dieci. Prima, ho lezione.']],
  tobia: [['stanza', 'tobia/ride: In mensa il martedì c’è il gulasch. Il mercoledì c’è il ricordo del gulasch.'], ['guido', 'tobia/stupore: Dodicesima riga? Ma se sei qui da ieri!'], ['corda', 'tobia/triste: Non adesso, Ale.'], ['coppia', 'tobia/sorride: Siamo a posto. Davvero.'], ['verita', 'tobia/pensa: Se arriva la Riviera io torno a casa. E la prima cosa che faccio è dormire.'], ['aperto', 'tobia/ride: Ho servito con mio padre in tribuna. Gli ho anche sorriso.']],
  irene: [['cerchi', 'irene/calmo: Sto disegnando la villa. La facciata è storta di quattro centimetri. È la parte migliore.'], ['coppia', 'irene/sorride: L’esame è a giugno. Come il resto della vita.'], ['verita', 'irene/pensa: Hanno mandato un architetto. Vuole togliere i pini.']],
  leandro: [['cerchi', 'leandro/duro: Scusa, sto lavorando.'], ['carlotta', 'leandro/calmo: Ottava riga. Continua così e finirà che ci salutiamo.'], ['nodo', 'leandro/pensa: Il rovescio? Lo sto cambiando. È una scelta tecnica.'], ['ricevuta', 'leandro/sorride: Guardo gli altri giocare. Avevi ragione, si impara un sacco.'], ['trenta', 'leandro/ride: A una mano! Ne entra una su tre, ma quella è bellissima.']],
  samira: [['arrivo', 'samira/calmo: Occhio, il vassoio scotta.'], ['notte1', 'samira/paura: Shh. Di giorno porto i piatti.'], ['samira', 'samira/ride: Ho un cartellino. Con il mio nome. E l’hanno scritto giusto.'], ['fanti', 'samira/pensa: Ho battuto Teresa e Nino. Con Chiara abbiamo finito al buio.'], ['trenta', 'samira/sorride: Sono salita all’undicesima riga. Il muro è contento per me.']],
  pietro: [['arrivo', 'pietro/sorride: Testa o croce? Non importa, ho già cambiato idea.'], ['scoperta', 'pietro/pensa: Adesso ne faccio tre, di tagli. Così non te l’aspetti.'], ['verita', 'pietro/calmo: Io al massimo passo il rullo da un’altra parte. Ma questa terra la conosco per nome.']],
  noemi: [['cerchi', 'noemi/calmo: Siamo gemelli, non telepatici. Chiedono sempre tutti.'], ['nodo', 'noemi/sorride: Abbiamo deciso: in mezzo è di chi ha il diritto. Il mio.']],
  dario: [['cerchi', 'dario/sorride: Io e Noemi litighiamo solo quando siamo svegli.'], ['nodo', 'dario/pensa: In mezzo è di chi ha il diritto. Il suo, pare.']],
  elia: [['cerchi', 'elia/calmo: Sessantadue per cento di prime palle. Il tuo. Te lo dico gratis.'], ['filmati', 'elia/pensa: Pagina dodici: «Smette di alternare quando glielo dici». Non andava detto.'], ['trenta', 'elia/sorride: Trenta soci. La probabilità iniziale era del quattro per cento.']],
  guido: [['arrivo', 'guido/calmo: Io sto in fondo.'], ['finestra', 'guido/sorride: Faccio cento piegamenti al giorno. Vieni a tirarmi basso, ogni tanto.']],
  teresa: [['arrivo', 'teresa/ride: I pini profumano, le palline no.'], ['gambe', 'teresa/sorride: Dalla sedicesima riga il panorama è identico. Te lo dice una che c’è stata.'], ['aperto', 'teresa/ride: Ho vinto un turno! Uno intero!']],
  carlotta: [['arrivo', 'carlotta/calmo: Numero otto. Sta bene con tutto.'], ['pietro', 'carlotta/pensa: Sono avanzata di un metro. Uno alla volta.']],
  nando: [['ines', 'nando/sorride: Caffè? No, aspetta: due. Uno è per me.'], ['renzo', 'nando/ride: Al lago ci si vedeva anche sott’acqua, con quella luce!']], lina: [['ines', 'lina/calmo: Il campetto è libero. Come il mio corridoio.']],
  renzo: [['renzo', 'renzo/ride: Bum!']], greta: [['lago', 'greta/calmo: Qui il silenzio è diverso.'], ['copertina', 'greta/sorride: La nonna chiede se da voi si può giocare con le pantofole.']], vittorio: [['lago', 'vittorio/duro: Senza offesa: hai del fango su una scarpa.'], ['assemblea', 'vittorio/pensa: Un nodo. Ce l’ho sul petto da due anni e non ho mai chiesto.']], bea: [['lago', 'bea/calmo: Aspetto la palla. Di solito.']], mirko: [['riviera', 'mirko/calmo: La sala dati è a destra della sala dati.']]
};
export const leggi = (t, seg = {}) => { const O = []; let sc = null; for (let r of (t || '').split('\n')) { r = r.trim(); if (!r) continue; let c = null; const q = /^\[(!?\w+)\]\s*(.*)$/.exec(r); if (q) { c = q[1]; r = q[2]; } if (r[0] === '?') { const [, x, s] = /^\?\s*(.*?)\s*>\s*(\w+)$/.exec(r); if (!sc) O.push(sc = { k: 'scelta', c, o: [] }); sc.o.push([x, s]); continue; } sc = null; const m = /^(\w*)(?:\/(\w+))?\s*:\s*(.*)$/.exec(r); if (!m) throw new Error('non capisco: ' + r); O.push({ k: 'dice', c, chi: m[1] === 'io' ? 'ale' : m[1], es: m[2] || 'calmo', t: m[3] }); } return O; };
export const vale = (c, s) => !c || (c[0] === '!' ? !s[c.slice(1)] : !!s[c]);
