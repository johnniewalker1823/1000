// Dal concreto all'astratto. oggetto|quattro gradini|idea
export const SCALE = `
Una chiave|Il suo peso nella tasca, che non senti più.|La serratura che ha già aperto mille volte.|Una luce accesa, sapendo che arrivi.|Qualcuno che non chiude, finché non ci sei anche tu.|Tornare
Una valigia mezza vuota|Lo spazio che resta, accanto ai vestiti.|Le cose che hai lasciato apposta sul letto.|Una porta chiusa senza sbatterla.|Il primo passo in una strada che non conosci.|Libertà
Un orologio fermo|Le due lancette, sempre alla stessa ora.|Qualcuno che continua a spolverarlo.|Una stanza dove nessuno sposta le sedie.|Un nome che si dice sottovoce.|Lutto
Una scala appoggiata a un albero|Il legno consumato in mezzo, a ogni gradino.|Le mani di chi la teneva ferma, in basso.|La frutta più alta, che da terra non si vede.|Il non guardare giù.|Fiducia
Una tazza incollata|La riga sottile dove si era rotta.|Le dita appiccicose, e la pazienza di una sera.|Berci ancora, dal lato giusto.|Due persone che si ricordano perché era caduta.|Perdono
Un seme|Così piccolo che scappa fra le dita.|Il gesto di coprirlo, e di non vederlo più.|L’acqua data ogni giorno a un vaso di sola terra.|Non chiedere niente, e continuare.|Speranza
Una bilancia|I due piatti che oscillano prima di fermarsi.|Un dito che potrebbe premere, e resta in tasca.|La stessa misura per chi piace e per chi no.|Qualcuno che se ne va, e sa che cosa ha avuto.|Giustizia
Un paio di scarpe di un altro|La suola consumata in un punto che non è il tuo.|Il piede che balla, o che stringe.|La strada che hanno fatto senza di te.|Camminare piano, per capire dove fa male.|Compassione
Una candela|La fiamma che si piega se parli troppo vicino.|Il cerchio di luce, piccolo, e il buio intorno.|Una mano a coppa, contro il vento.|Una cosa che per illuminare finisce.|Cura
Un muro di sassi|Ogni pietra diversa, e nessuna di troppo.|Il vuoto fra una e l’altra, riempito con le più piccole.|Nessun nome scritto sopra.|Reggersi, perché qualcun altro regge.|Comunità
Una lettera mai spedita|La busta già chiusa, senza francobollo.|Il cassetto che si apre per cercare altro.|Le parole giuste, trovate tardi.|Una persona che non saprà mai.|Rimpianto
Un filo d’erba nell’asfalto|Il verde nella crepa, sottile come un capello.|Il peso di tutto quello che gli passa sopra.|Rialzarsi storto.|Non sapere di essere un esempio.|Tenacia
Uno specchio appannato|La mano che apre un cerchio nel vapore.|Un occhio, poi l’altro, poi il resto.|La faccia di quando nessuno guarda.|Restare lì un secondo di più.|Sincerità
Una panchina|Il legno liscio nel mezzo, ruvido ai lati.|Due persone che guardano dalla stessa parte.|Un silenzio che non chiede di essere riempito.|Il posto lasciato libero, sapendo per chi.|Amicizia
Un aquilone|Lo strappo leggero nella mano.|Il filo che si vede solo controluce.|Correre all’indietro, senza guardare dove.|Tenere, e insieme lasciar andare.|Crescere
Un pane spezzato|Il rumore della crosta.|Le due metà, che non sono mai uguali.|Dare la più grande senza dirlo.|Una tavola dove nessuno conta.|Generosità
Una mappa piegata male|Le pieghe sbagliate, diventate bianche.|Un cerchio a penna attorno a un posto.|La strada che lì non è segnata.|Sbagliare, e trovare qualcosa.|Avventura
Un interruttore al buio|La mano che cerca sul muro.|Il muro che sembra più lungo del solito.|Il secondo prima di trovarlo.|Tutto quello che potrebbe esserci.|Paura`.trim().split('\n').map((r, i) => { const p = r.split('|'); return { id: 's' + i, o: p[0], g: p.slice(1, 5), i: p[5] }; });
export const IDEE = `Pazienza|Silenzio|Coraggio|Casa|Tempo|Gelosia|Gratitudine|Solitudine|Memoria|Segreto|Festa|Attesa|Ordine|Vergogna|Curiosità|Riposo|Promessa|Distanza`.split('|').map((t, i) => ({ id: 'i' + i, t }));
export const PROVE = ['Se quella cosa sparisse, si sentirebbe la mancanza dell’idea?', 'Una persona che non sa niente, guardandola, si avvicinerebbe all’idea?', 'Si può tenere in mano, o almeno toccare?', 'È una cosa precisa, quella e non un’altra uguale?', 'Funziona anche senza che tu la spieghi?', 'Qualcuno l’ha usata davvero?'];
