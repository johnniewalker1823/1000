// Decreti: id|nome|segno|effetti da giovane|effetti da vecchio|frase da giovane|frase da vecchio
// segni: T terra, F ferro, S sapere, O oro, L legge. effetti: t tesoro, p pane, c concordia
export const SEGNI = { T: ['Terra', '#7fb069'], F: ['Ferro', '#c96a55'], S: ['Sapere', '#7aa7d9'], O: ['Oro', '#e0ac3c'], L: ['Legge', '#b08fd0'] };
const K = `
tasse|Tasse del re|O|t2 c-1|t2 c-2|Gli esattori bussano piano.|Gli esattori hanno la chiave.
mulino|Mulino comune|T|p2|p2|Gira notte e giorno.|Cigola, ma gira.
guardie|Guardie del regno|F|c1 t-1|c1 t-1|Due per ogni porta.|Una per ogni porta, seduta.
fiera|Fiera d’autunno|O|t1 p1|t1 p1|Oche, stoffe e un orso stanco.|Le stesse oche, più care.
campi|Campi del re|T|p1|p1|Terra buona, vicino al fiume.|Il fiume, ogni tanto, se la riprende.
corvee|Lavoro obbligato|L|t1 c-1|t1 c-2|Tre giorni l’anno, per il re.|Tre giorni alla settimana. Nessuno ricorda quando è cambiato.
scuola|Scuole nei villaggi|S|t-1|t2 c2|Undici bambini e un maestro raffreddato.|I bambini di allora tengono i registri, e tornano i conti.
prestito|Prestito dei banchieri|O|t4|t-2|Le casse, per la prima volta, si chiudono a fatica.|Gli interessi degli interessi.
bosco|Piantare querce|T|t-1|t2 p1|Bastoncini nel fango.|Navi, travi e ghiande per i maiali.
canale|Canale nuovo|T|t-2 p1|p3|Fango, badili e un geometra ottimista.|L’acqua arriva dove nessuno credeva.
leva|Leva dei giovani|F|c2 p-1|p-1 c-1|Marciano benissimo.|Nei campi ci sono solo vecchi.
mercenari|Mercenari fissi|F|c2 t-1|t-3|Gente seria, pagata in anticipo.|Chiedono l’aumento, seduti nella sala del trono.
censura|Censura dei libri|L|c2|c-2|Un silenzio ordinato.|I libri proibiti li sanno tutti a memoria.
giuria|Giurie di paese|L|c0 t-1|c3|Dodici persone che vorrebbero essere altrove.|Da anni nessuno si fa giustizia da solo.
pane|Pane a prezzo fisso|L|c2 t-1|c1 t-2|La fila, al mattino, è allegra.|Costa al re più della guerra.
miniera|Miniera d’argento|O|t3|t1 c-2|La prima vena luccica.|La vena è finita, le tossi no.
medici|Medici di contrada|S|t-1 c1|c2 p1|Uno ogni tre villaggi, e un mulo.|I bambini diventano adulti. Non era scontato.
dogana|Dogana sul ponte|O|t2|t1 p-1|Un tavolino, due guardie, una fila.|I mercanti hanno trovato un altro ponte.
biblioteca|Grande biblioteca|S|t-2|t1 c2|Tre stanze vuote e molto orgoglio.|Arrivano studiosi da fuori, e mangiano nelle locande.
festa|Festa del re|L|c2 t-1|c1 t-1|Fuochi, vino e un discorso breve.|Il discorso, negli anni, si è allungato.
granai|Granai pubblici|T|t-1 p1|p2|Vuoti, per ora, e pieni di echi.|Pieni. I topi ringraziano, e anche gli altri.
nobili|Privilegi dei nobili|L|t2|t-1 c-2|Un ricevimento, molte strette di mano.|Non pagano le tasse, e non se ne ricordano il motivo.
moneta|Moneta più leggera|O|t3|t-1 p-1|Un po’ meno argento. Nessuno se n’è accorto.|Se ne sono accorti.
strade|Strade lastricate|S|t-2|t2 p1|Una pietra alla volta.|Tutto arriva prima, anche le notizie.
fortezze|Fortezze di confine|F|t-2 c1|c2|Sei torri, sei comandanti che litigano.|I vicini, quando passano, salutano.
spie|Spie nelle osterie|F|c1|c-2|Si viene a sapere tutto.|Si viene a sapere anche delle spie.
pascoli|Pascoli aperti|T|p1 c1|p1|Chiunque può portare le bestie.|L’erba è corta, ma è di tutti.
recinti|Terre recintate|T|t2 c-1|t1 p1 c-1|Muretti dritti, e gente dall’altra parte.|Rendono. Chi sta fuori lo sa.
ospizio|Ospizi per i vecchi|S|t-1 c1|c2|Una minestra e una sedia al sole.|Nessuno ha più paura di invecchiare.
schiavi|Prigionieri ai lavori|F|t2|c-3|Costano poco.|Hanno contato gli anni, e adesso sono molti.
gilde|Corporazioni di mestiere|O|t1 c1|t2 c-1|Si beve, si giura, si fanno buone scarpe.|Per fare una scarpa ci vogliono nove timbri.
lotto|Lotto del regno|O|t2|t2 c-1|Vince un sarto. Ne parlano tutti.|Il sarto ha perso tutto, al lotto.
semi|Semi nuovi d’oltremare|S|p0|p3|Tuberi brutti. I contadini li guardano male.|Le patate hanno salvato due inverni.
abdica|Limiti al potere del re|L|t-1 c1|c3|Lo firmi, e ti trema un po’ la mano.|Nessun re ha più potuto fare un disastro da solo.
grano|Vendere le scorte|O|t3 p-1|p-1|Prezzo ottimo.|Il granaio è un ricordo, e una bella stanza.
monasteri|Terre ai monasteri|S|p1 t-1|p1 t1|Pregano, zappano e copiano.|Hanno inventato un formaggio.
armeria|Armerie reali|F|t-1 c1|c1 t1|Si sente il martello fin dal castello.|Le spade, adesso, le comprano i vicini.
coprifuoco|Coprifuoco|F|c2 p-1|c-2|Le strade, la sera, sono bellissime.|Si esce lo stesso, passando dai tetti.`;
export const CARTE = Object.fromEntries(K.trim().split('\n').map(r => { const [id, n, s, g, v, tg, tv] = r.split('|'), e = x => Object.fromEntries([...x.matchAll(/([tpc])(-?\d+)/g)].filter(m => +m[2]).map(m => [m[1], +m[2]])); return [id, { id, n, s, g: e(g), v: e(v), tg, tv }]; }));
export const BASE = ['tasse', 'mulino', 'mulino', 'guardie', 'fiera', 'campi', 'corvee', 'festa'];
// id|situazione|decreto a sinistra|decreto a destra
export const CASI = `
debiti|Il tesoriere apre la cassa davanti a te. Fa l’eco.|prestito|dogana
maestri|Un maestro ha camminato nove giorni per dirti che nessuno, nei villaggi, sa leggere i tuoi decreti.|festa|scuola
confine|I vicini hanno spostato una pietra di confine. Di tre passi.|mercenari|fortezze
libello|Per le strade gira un libretto che ti prende in giro. È anche scritto bene.|censura|abdica
siccita|Il fiume è basso. I contadini ti mostrano le mani.|granai|canale
argento|Sotto la collina dei pastori c’è argento. Sopra, ci sono i pastori.|pascoli|miniera
banchetto|I nobili, a tavola, dicono che le tasse li offendono.|nobili|giuria
fabbri|I fabbri chiedono lavoro. Tutto l’anno, non solo quando c’è guerra.|armeria|strade
boschi|Il bosco dei tuoi nonni è diventato una pianura di ceppi.|recinti|bosco
febbri|Nel sud c’è la febbre. Nel nord si comincia a dire che è colpa del sud.|coprifuoco|medici
prigionieri|La guerra è finita, e restano quattrocento prigionieri. Mangiano.|schiavi|leva
nave|Una nave porta semi strani, e un capitano che giura che si mangiano.|semi|grano
sarti|Sarti, calzolai e vasai litigano su chi può vendere che cosa, e dove.|gilde|lotto
frati|I frati offrono di dissodare la palude. In cambio, la palude.|monasteri|recinti
voci|Il capitano dice che si trama contro di te. Non sa chi, ma vorrebbe saperlo.|spie|giuria
fornai|Il pane costa il doppio. Davanti al forno hanno rotto una finestra.|pane|granai
studiosi|Uno studioso vuole lasciarti ventimila libri. Serve un tetto.|biblioteca|lotto
zecca|Il maestro della zecca ti mostra due monete. Una pesa meno. Sembrano uguali.|moneta|gilde
vecchi|Alla porta del castello, d’inverno, dormono i vecchi soldati.|ospizio|coprifuoco
raccolto|Un raccolto magnifico. I mercanti sono già in cortile.|grano|strade
giovani|I giovani scappano in città. I campi restano indietro.|leva|pascoli
tribunale|Due villaggi si fanno giustizia da soli da tre generazioni.|spie|abdica
ponte|Hanno finito il ponte. Tutti ti guardano, per sapere se si paga.|dogana|festa
ambasciatore|Un ambasciatore offre denaro per far passare il suo esercito.|prestito|fortezze
mendicanti|I mendicanti sono raddoppiati. Un ministro li chiama «il problema».|schiavi|ospizio
marinai|Un armatore vuole una flotta. Il legno, fra vent’anni, lo metti tu.|bosco|nobili
argini|L’argine ha ceduto. L’acqua se ne va, e lascia terra nera e buonissima.|canale|monasteri
eclissi|Un’eclissi. Metà del regno prega, l’altra metà chiede una spiegazione.|censura|biblioteca`.trim().split('\n').map(r => { const [id, t, a, b] = r.split('|'); return { id, t, a, b }; });
export const PROVE = [{ a: 8, n: 'Carestia', d: { p: -6 }, t: 'Due estati senza pioggia, una dopo l’altra.' }, { a: 16, n: 'Guerra', d: { c: -5, t: -4 }, t: 'I vicini hanno smesso di spostare le pietre. Adesso spostano i soldati.' }, { a: 24, n: 'Successione', d: { t: -3, p: -3, c: -6 }, t: 'Il re è vecchio. In sala tutti fanno due conti, e poi li rifanno.' }];
