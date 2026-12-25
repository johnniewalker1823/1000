// L'attore: battute neutre e ricette interiori. ricetta: id|nome|a chi, dove|corpo|emozione|quello che non dici
export const BATTUTE = `Sei arrivata.|Ho capito.|Lascia, faccio io.|Domani ne parliamo.|Non fa niente.|È rimasto un po’ di caffè.|Chiudi la porta, per favore.|Allora ci vediamo.|Te l’avevo detto.|Va bene così.|Hai mangiato?|È tutto qui?|Non lo sapevo.|Puoi restare, se vuoi.|Bella giornata.|Ti ho lasciato le chiavi.`.split('|').map((t, i) => ({ id: 'b' + i, t }));
export const RICETTE = `
sollievo|Sollievo|A chi aspettavi da due ore, con il telefono spento.|Le spalle che scendono, il fiato che esce tutto.|Sollievo, prima ancora della rabbia.|«Pensavo al peggio.»
gelo|Offesa|A una persona amica che ha raccontato un tuo segreto.|La mascella ferma, il mento un po’ alto.|Una rabbia fredda, educatissima.|«Con te ho chiuso.»
tenero|Tenerezza|A una persona che si è appena svegliata e non sa ancora che ore sono.|La voce che si abbassa da sola, le mani tiepide.|Tenerezza che non vuole svegliare nessuno.|«Resterei qui a guardarti.»
colpa|Colpa|A tua madre, dopo aver rotto la cosa a cui teneva di più.|Gli occhi che cercano il pavimento, lo stomaco piccolo.|Colpa, di quelle che aspettano di essere scoperte.|«È colpa mia.»
trionfo|Vittoria|A chi aveva scommesso che non ce l’avresti fatta.|Il petto largo, un sorriso da tenere fermo.|Trionfo, trattenuto a fatica.|«E adesso?»
addio|Addio|A una persona che parte, e lei non sa che è per sempre.|La gola stretta, le labbra che fingono.|Dolore vestito da giornata normale.|«Non ci vedremo più.»
paura|Paura|A qualcuno nella stanza accanto. Hai appena sentito un rumore in cantina.|I piedi fermi, le orecchie tese, il fiato corto.|Paura che cerca di sembrare calma.|«C’è qualcuno, in casa.»
noia|Noia|A una persona che racconta la stessa storia per la quarta volta.|Le palpebre pesanti, il peso su un fianco.|Noia, con un filo di affetto.|«Salta alla fine.»
sfida|Sfida|A chi ti ha appena detto «non ne hai il coraggio».|I piedi piantati, lo sguardo dritto.|Sfida, quasi divertita.|«Guardami.»
imbarazzo|Imbarazzo|A una persona che ti piace, dopo averle rovesciato l’acqua addosso.|Le orecchie bollenti, le mani che non sanno dove stare.|Imbarazzo, con voglia di ridere.|«Ricominciamo da capo?»
segreto|Complicità|A chi sa la stessa cosa che sai tu, davanti a tutti gli altri.|Un angolo della bocca che si muove appena.|Complicità, golosa.|«Dopo ti racconto.»
stanco|Stanchezza|A chiunque. È la fine di un turno di dodici ore.|Le parole che pesano, la nuca che cede.|Stanchezza senza lamento.|«Non chiedermi altro.»
sospetto|Sospetto|A una persona che ha appena mentito, e tu lo sai.|La testa ferma, gli occhi che contano i secondi.|Sospetto, gentilissimo.|«Continua, vediamo dove arrivi.»
fretta|Fretta|A chi ti trattiene sulla porta. Il treno parte fra sei minuti.|Un piede già fuori, le chiavi in mano.|Fretta che cerca di restare cortese.|«Lasciami andare.»
orgoglio|Orgoglio|A una persona a cui hai insegnato tutto, e che oggi ti ha superato.|Il calore dietro gli occhi, la schiena dritta.|Orgoglio, con una puntura piccola.|«Non hai più bisogno di me.»
nostalgia|Nostalgia|A te, in una stanza dove hai abitato anni fa.|Il respiro lento, la mano che tocca il muro.|Nostalgia, dolce e un po’ ridicola.|«Eravamo tutti qui.»
minaccia|Minaccia|A chi ha fatto del male a una persona che ami.|Immobilità completa. Parla solo la voce.|Una calma che fa paura.|«Non lo rifarai.»
festa|Euforia|A chi apre la porta. Hai una notizia bellissima, e non puoi dirla ancora.|Le ginocchia che vorrebbero saltare.|Gioia compressa, come una bottiglia agitata.|«Se sapessi!»`.trim().split('\n').map(r => { const [id, n, a, c, e, z] = r.split('|'); return { id, n, a, c, e, z }; });
