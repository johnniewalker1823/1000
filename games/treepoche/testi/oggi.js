// Oggi: Tommaso, e il museo che chiude alla fine del mese.
export default `
## torre_o.entra
rado(sorpreso): Un visitatore! In settecento anni il primo! Sei un re?
tommaso: Sono la guida.
rado(contento): La guida di chi? Di un popolo?
tommaso: Di una comitiva. Domani ne ho una da Novara.
rado: Li guiderai qui. Tutti. E mi guarderanno.
tommaso(pensoso): A dire la verità, la torre non è nel giro.
rado(arrabbiato): NON SONO NEL GIRO?
[suono:tuono]
tommaso(spaventato): (Si sono voltate le lampadine. Tutte verso di lui.)
rado(orgoglioso): Fa niente. Fra cent'anni saranno loro a venire da me. Uno per uno. Io intanto ascolto. Dai camini si sente tutto.
[!rad_o]
## rado.ciao
rado: Parla, uomo della comitiva.
--
rado(triste): Sei tu. Speravo in Novara.
--
rado: Un'altra visita gratuita. Dovrei fare pagare.
## rado.tempo
> Come passa il tempo, qui?
rado: Conto le pietre. Sono milleduecentosei. Poi le riconto. Una volta sono state milleduecentosette, e ho avuto un ottimo inverno.
[!noia_sai]
## rado.voce
> Lei parla dai camini?
rado(orgoglioso): Parlare no: ancora non mi riesce. Ma ascolto. E ho imparato una cosa. La gente non vuole il potere. Vuole indietro qualcosa.
tommaso: Per esempio?
rado(contento): Un coniglio, stamattina. Piangevano per un coniglio. Io queste cose me le segno.
[!promesse_sai]
## rado.brutta
> Lo sa che lei fa un po' paura?
rado(felice): Davvero? Un po' quanto?
tommaso: Come una bolletta.
rado(sospetto): Non so che cosa sia. Ma mi pare poco.
## rado.via
> Devo chiudere la biglietteria.
rado: Vai. Dirò alle pietre che ci vediamo.
--
> Arrivederci.
rado(orgoglioso): Questo è sicuro.
## rado.rivista
tommaso: Le ho portato una cosa. Si passa sotto il vetro. Sono parole che si incrociano.
rado(sospetto): Un incantesimo?
tommaso: Un passatempo.
rado(sorpreso): «Uno orizzontale: ha i baffi e fa le fusa». Il DEMONIO!
tommaso: Quattro lettere.
rado(pensoso): …Ah. Ah! Aspetta. Allora il due verticale… Vattene. Ho da fare.
[-rivista !gent_o]
## mura_o.chiusa
tommaso: Chiusa da sempre. Nel giro dico che dentro c'è un tesoro. Poi cambio argomento.
--
tommaso: Serratura del milletrecento. Ci vorrebbe la chiave, che ha settecento anni e qualcuno l'avrà persa.
## mura_o.apre
tommaso(spaventato): È una chiave nuova, per una serratura vecchia. Una delle due si stupirà.
[suono:serratura]
tommaso(sorpreso): Gira. In quattordici anni di giri, questo è il primo.
[!torre_o]
## carla.ciao
carla: Tommaso, se è una buona notizia siediti, se è una spesa resta in piedi.
--
carla(pensoso): Dimmi. Sto sommando, ma ti ascolto.
## carla.chiude
> Davvero chiudiamo alla fine del mese?
carla(triste): Ho rifatto il conto quattro volte. Tetto, luce, assicurazione. Mancano sempre gli stessi soldi. Se almeno qualcuno ci dovesse qualcosa.
[!museo_chiude]
## carla.libro
> Che libro è, quello sotto lo schermo?
carla: Il libro dei conti del castello. Comincia nel Trecento, lo ha tenuto un'Adelasia. Ogni secolo qualcuno lo continua, poi qualcuno smette.
carla: Adesso ha l'altezza giusta per il mio collo. Se lo vuoi, portami qualcosa di alto uguale.
[!libro_schermo]
## carla.bimba
> Come sta Ersilia?
carla: Le è caduto Astolfo nel pozzo. Il coniglio di pezza. Le ho detto che ne compriamo un altro. Mi ha guardata come si guarda uno che ha detto una sciocchezza.
[!coniglio_sai]
## carla.scudiera
> Bello, il manifesto con la scudiera.
carla(contento): La nostra Bice? È sul biglietto da quando esiste il biglietto. Peccato per il naso.
## carla.sollecito
> Mi serve un sollecito di pagamento. Per uno della torre.
carla(sospetto): Qualcuno della torre ci deve dei soldi?
tommaso: Settecento anni di spese. È tutto nel libro.
carla(sorpreso): Ma se abbiamo un CREDITO… il conto cambia. Il conto cambia tutto!
carla(contento): «Gentile signor Radamante, forse le è sfuggito». Va bene «cordiali saluti»?
tommaso: Va benissimo. Sono la cosa che teme di più.
[+sollecito]
## carla.via
> Ti lascio ai conti.
carla: Spegni la luce del corridoio, passando.
--
> Torno in biglietteria.
carla: Se viene qualcuno, non fargli lo sconto.
## bimba.ciao
bimba(sospetto): Tu sei quello che dice le bugie ai turisti.
tommaso(imbarazzato): Sono abbellimenti.
--
bimba: Ancora tu. Hai qualcosa, o parli e basta?
--
bimba: Dimmi. Ma corta.
## bimba.coniglio
> Che cosa hai perso?
bimba(triste): Astolfo. Il mio coniglio. È caduto nel pozzo. Ha il panciotto con tre medaglie di latta, perché è coraggioso.
tommaso: Ne prendiamo un altro uguale.
bimba(arrabbiato): Uguale NON È LUI.
tommaso(imbarazzato): No. Hai ragione. Scusa.
[!coniglio_sai !medaglie_sai]
## bimba.lettere
> Che cosa disegni?
bimba: Le lettere. Ho la mascherina: ci passi dentro la matita e viene dritta. La B è la più bella. Ha due pance uguali.
[!mascherina_vista]
## bimba.mascherina
> Mi dai la mascherina delle lettere?
bimba: In cambio di una storia. Vera. Con una femmina che combatte, e che non sposa nessuno.
tommaso: Ne so una bellissima, di una principessa che…
bimba(arrabbiato): VERA, ho detto. Le tue hanno sempre dentro un cavallo piccolo.
[!storia_chiesta]
## bimba.storia
> Ho la storia. È vera, e non ci ho messo niente.
tommaso: Una scudiera difese un ponte da una capra. Tutta la notte. All'alba la capra si sedette, e si sedette anche lei.
bimba(pensoso): E chi ha vinto?
tommaso: Non è passato nessuno.
bimba(felice): Questa è vera. Le bugie finiscono meglio. Tieni la mascherina.
[+mascherina !storia_detta]
## bimba.nonno2
> Come sta il nonno?
bimba(contento): Racconta. Ha visto il fondo del pozzo, sa delle cose.
## bimba.via
> Ti lascio disegnare.
bimba: Era ora.
--
> Ciao.
bimba: Ciao. Cammina sulle pietre pari.
## bimba.coniglio_reso
bimba(sorpreso): Questo ha le medaglie di Astolfo. Ma è vecchio. Vecchissimo.
tommaso(imbarazzato): Ecco, vedi, il fatto è che i conigli di pezza, a volte…
bimba(pensoso): Zitto. Ho capito.
bimba(felice): È suo NONNO.
tommaso: …Sì. Non saprei dirlo meglio.
bimba: Ti sta scomoda l'orecchia, nonno? Vieni. Ti cucio il panciotto. Ti tengo sempre, io.
[-coniglio !nonno]
## bimba.libro_no
bimba: Che cos'è?
tommaso: Un libro da tenere bene. Per tanto tempo.
bimba(sospetto): Io tengo le mie cose. E la mia cosa è nel pozzo. Prima quella.
[!libro_bimba]
## bimba.libro_buchi
bimba(sospetto): Ci sono dei buchi. Dal millenovecentonovantacinque non c'è scritto più niente. Io una cosa con i buchi non la comincio.
tommaso: Trovo qualcuno che li riempia.
[!libro_buchi]
## bimba.libro
bimba: È pesante. Che cosa devo fare?
tommaso: Ogni anno scrivi quanto costa la torre. Anche se nessuno te lo chiede. Anche se dicono che è una sciocchezza.
bimba: Per quanto?
tommaso(imbarazzato): Un po' tanto. Finché non viene a prenderlo una signora con le chiavi.
bimba(pensoso): Tu mi hai riportato il nonno. Io tengo il libro. È giusto.
bimba(orgoglioso): Ma scrivo in stampatello. E non salto neanche un giorno.
[-libro !custodisce]
## gina.ciao
gina: Attento ai bulbi. No, lì. Neanche lì. Sta' fermo, ecco.
--
gina: Se cerchi ombra, non ce n'è. Se cerchi erbacce, scegli pure.
## gina.aiuola
> Che cosa ci cresceva, in questa aiuola?
gina: Niente. Mai. Prova e riprova, c'è sempre una capra. La mia bisnonna diceva che qui stava bene un cotogno, ma ci voleva una gabbia attorno.
[!gabbia_sai]
## gina.torta
> Hai mai sentito parlare della torta di Pietralta?
gina: Quella con le cotogne? Ne parlava mia nonna. Senza le cotogne di questo cortile non è la stessa cosa, dicono. E qui di cotogni non ce n'è.
## gina.guido
> Perché non saluti mai Guido?
gina(arrabbiato): Perché è un Bardi. I Bardi hanno dato dei ladri ai Ghini. Per un cappello.
tommaso: Quando?
gina: Nel milletrecentoventisei.
[!lite_sai]
## gina.albero
> Che cos'è quell'anello di ferro nel tronco?
gina: Mah. Il cotogno ci è cresciuto dentro e se l'è mangiato. Un botanico ha scritto un libro. Tutto sbagliato, secondo me: è un portaombrelli.
## gina.marito
> Come sta Guido?
gina(contento): Mio marito? Ha detto buongiorno al falco, stamattina. È una cosa di famiglia, non chiedermi.
## gina.via
> Ti lascio lavorare.
gina: Bravo. Torna da dove sei venuto, sulle stesse orme.
--
> Ciao, Gina.
gina: Ciao. Alza i piedi.
## oriana.ciao
oriana: Caffè? No? Guarda che è buono. Cioè: è caldo.
--
oriana: Tommaso! Siediti dove vuoi. Sono tutti posti liberi.
## oriana.bar
> Come va il bar?
oriana(triste): Faccio panini. Buoni, per carità. Non succede niente. Avrei il forno, ma è bello e basta.
## oriana.bar2
> Come va il bar?
oriana(orgoglioso): «Al pepe d'oro», dal milletrecentoventisei! Lo dice l'insegna. Mia nonna lo metteva anche nel caffè. Io no, ma ci penso.
## oriana.pepe
> Posso prendere un po' di bustine di pepe?
oriana: Prendile tutte. La gente chiede solo la maionese.
[!pepe_ok]
## oriana.forno
> Accenderesti il forno?
oriana(triste): Magari. Non tira. Il fumo torna indietro e mi abbraccia. Da sempre. Ci vorrebbe un'altra cappa, larga, che si unisse a questa. Ma chi li butta giù, quei muri?
[!forno_no]
## oriana.forno2
> Accenderesti il forno?
oriana(contento): E perché no? Tira che è una meraviglia. Qualcuno, nel Trecento, ha unito le due cappe: dicono con una mazza, e senza chiedere.
[suono:fuoco]
oriana(pensoso): Senti che voce che fa. Sembra quasi una signora che si lamenta.
tommaso(contento): Sembra proprio.
[!forno]
## oriana.via
> Torno al lavoro.
oriana: Se vedi un cliente, digli che esisto.
--
> Ciao, Oriana.
oriana: Ciao! Prendi uno zucchero!
## guido.ciao
guido: Altolà! Chi va là? Ah, sei tu. Ti avevo visto, ma mi piace dirlo.
--
guido: Tutto tranquillo. Due piccioni e un signore di Pavia.
## guido.nastro
> Perché c'è un nastro in mezzo al camminamento?
guido(arrabbiato): Di qua i Bardi, di là i Ghini. Dal milletrecentoventisei. Il falco dei Ghini ci rubò il berretto.
tommaso: Ma il berretto è in vetrina, giù. Lo hanno trovato in una buca del muro.
guido: Appunto. Ce lo avrà messo il falco.
[!lite_sai]
## guido.torre
> Hai la chiave della torre?
guido: Mai avuta. Nell'inventario del milletrecentoventisei c'è scritto: «Chiave della torre: data via». Data a chi? Mistero.
[!inventario]
## guido.moglie
> Come sta Gina?
guido(felice): Mia moglie? Benissimo. Oggi è sabato: andiamo alla fiera. Ci andiamo da settecento anni, in famiglia.
## guido.via
> Buona guardia.
guido: Buona sempre! Lo diciamo da generazioni.
--
> Vado.
guido: Attento allo scalino. No, l'altro.
## walter.ciao
walter: Buongiorno. Sto contando le frange del copriletto. Mancano due.
--
walter: Ah, la guida. Le faccio una domanda: chi tiene i conti, qui?
## walter.lavoro
> Che lavoro faceva, prima della pensione?
walter(orgoglioso): Ragioniere. Quarantun anni. Non ho mai lasciato un conto aperto. Uno sì, nel settantanove. Ci penso ancora.
[!ragioniere]
## walter.torre
> Le piace il castello?
walter: Bello. Ma quella torre… se è di qualcuno, chi paga? Se è di nessuno, chi paga lo stesso? Non ci dormo.
## walter.rivista
> Che cosa legge?
walter: Parole incrociate. Questo l'ho finito, ma ho anche il numero speciale: trecento pagine. Non ho il coraggio di cominciarlo. Lo vuole?
tommaso: Conosco una persona che ha molto tempo.
[+rivista]
## walter.via
> Buona visita.
walter: Conterò anche le scale.
--
> Arrivederci.
walter: Diciotto e trenta si chiude, vero? Mancano ventidue minuti.
## walter.libro_solo
walter(sorpreso): Un libro dei conti! Dal milletrecentoventisei!
walter(triste): E si ferma nel novantacinque. Un conto APERTO. Trovi le bollette, la supplico. Devono essere in qualche scatola, sono sempre in qualche scatola.
[!bollette_sai]
## walter.bollette_sole
walter(sospetto): Bollette sciolte. Sono come pagine senza libro. Il libro dov'è?
[!libro_serve]
## walter.pari
walter(felice): Il libro E le bollette? Lei non sa che cosa mi sta dando. Mi tenga gli occhiali. No, me li ridia.
walter: Novantacinque, novantasei… tetto… luce della torre… riporto…
[suono:penna]
walter(orgoglioso): In pari. Fino a stamattina. Anche mio nipote farà il ragioniere, sa? Ha due anni, ma somma già i biscotti.
[-bollette !pari]
## walter.dopo
walter(contento): Stanotte dormirò. Ho chiuso il settantanove. Era una marca da bollo.
--
walter(contento): Se passa di qui un altro conto aperto, io sono fino alle diciotto e trenta.
## bustine.prendi_no
tommaso: Bustine di pepe. Prima chiedo a Oriana: non voglio cominciare una carriera.
## bustine.prendi
tommaso: Venti bustine. Una l'ho aperta per sbaglio nella giacca. Diciannove.
[+pepe]
## catalogo.prendi
tommaso: Il catalogo del museo. Seicento pagine, foto comprese. Non l'ha mai comprato nessuno, ma è alto esattamente così.
[+catalogo]
## libro.no
tommaso: Regge lo schermo di Carla. Se lo tolgo, cade lo schermo. E poi Carla.
[!libro_schermo]
## libro.cambio_no
tommaso: Potrei metterci il catalogo. Ma il libro, per ora, a che cosa mi serve? È una colonna di spese e un silenzio.
## libro.cambio
tommaso: Alzo lo schermo. Tolgo il libro. Metto il catalogo.
carla(sorpreso): È più comodo di prima.
tommaso: È la prima volta che quel catalogo serve a qualcosa.
[-catalogo +libro]
## scatole.no
tommaso: Scatole di bollette. Trent'anni di luce e di tetto. Nessuno le ha mai segnate da nessuna parte. Non saprei a chi darle.
[!bollette_viste]
## scatole.prendi
tommaso: Bollette della torre, dal millenovecentonovantacinque a ieri. C'è dentro anche una multa per il falco.
[+bollette]
`;
