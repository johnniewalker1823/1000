// Risposte vere: a 32 persone per domanda è stato chiesto di elencare i tipi di una cosa; il numero dice quante hanno dato quella risposta.
// Fonte: Pedrotti, Rambelli, Villani, Bolognesi, «How Humans and LLMs Organize Conceptual Knowledge: Exploring Subordinate Categories in Italian», ACL 2025, arXiv 2505.21301, dati in github.com/andreapdr/conceptCategoriesLLMs.
// Fra risposte che vogliono dire la stessa cosa resta la più data. L'ultima parte sono parole plausibili che non sono fra le più date.
export const PERSONE = 32;
const T = `aereo¦Dimmi un tipo di aereo¦militare 16,di linea 15,jet 13,privato 7,cargo 7,aliante 5¦idrovolante,supersonico,ultraleggero,biplano,bombardiere,antincendio,a elica
attrezzo¦Dimmi un attrezzo¦martello 20,cacciavite 19,chiave inglese 14,trapano 12,pinze 9,lima 5,forbici 5¦pialla,tenaglia,scure,livella,piccone,cazzuola,rastrello
autobus¦Dimmi un tipo di autobus¦a due piani 18,scuolabus 14,di linea 14,elettrico 8,a metano 6,snodato 6¦navetta,notturno,turistico,a idrogeno,scoperto,da granturismo
auto¦Dimmi un tipo di automobile¦elettrica 15,suv 13,ibrida 12,sportiva 10,da corsa 10,monovolume 10,berlina 9¦limousine,d’epoca,a tre porte,pick-up,blindata,a metano,aziendale
bicchiere¦Dimmi un tipo di bicchiere¦di vetro 16,di plastica 15,flute 14,calice 13,da vino 10,di carta 8¦di latta,di peltro,da grappa,pieghevole,di legno,di ceramica,da brandy
bicicletta¦Dimmi un tipo di bicicletta¦mountain bike 18,da corsa 18,elettrica 16,da città 9,tandem 8,pieghevole 5¦a scatto fisso,da bambino,da carico,d’epoca,reclinata,da cronometro,da spiaggia
calza¦Dimmi un tipo di calza¦a rete 13,fantasmino 13,collant 12,lunga 8,di lana 7,della Befana 5,autoreggente 5¦da calcio,antiscivolo,contenitiva,termica,di nylon,di seta,elastica
camicia¦Dimmi un tipo di camicia¦hawaiana 11,coreana 10,a maniche lunghe 9,a maniche corte 9,blusa 7,di seta 5,di cotone 5¦a quadri,di jeans,da notte,di flanella,a righe,da sera,di forza
cane¦Dimmi una razza di cane¦labrador 19,chihuahua 19,pastore tedesco 16,golden retriever 15,bassotto 15,husky 13,pitbull 12¦beagle,boxer,dalmata,alano,maltese,segugio,setter
capello¦Dimmi un tipo di capelli¦lisci 20,ricci 19,biondi 15,rossi 13,castani 11,mossi 10,neri 8¦crespi,bianchi,a spazzola,afro,rasati,fragili,a caschetto
cappello¦Dimmi un tipo di cappello¦con visiera 14,bombetta 14,berretto 14,di paglia 12,da cowboy 12,a cilindro 12,basco 11¦da pescatore,da chef,tricorno,turbante,fez,da strega,elmetto
carne¦Dimmi un tipo di carne¦di maiale 20,di pollo 17,rossa 15,bianca 15,di manzo 11,di cavallo 8,di vitello 8¦di agnello,di cinghiale,di anatra,in scatola,di struzzo,di cervo,affumicata
cavallo¦Dimmi un tipo di cavallo¦da corsa 14,pony 13,purosangue 9,stallone 7,bianco 7,arabo 7¦a dondolo,da tiro,da polo,lipizzano,maremmano,selvaggio,da parata
cereale¦Dimmi un cereale¦avena 21,grano 20,farro 19,orzo 16,mais 16,segale 12,riso 11¦sorgo,grano saraceno,amaranto,kamut,teff,bulgur,crusca
chitarra¦Dimmi un tipo di chitarra¦elettrica 28,acustica 24,classica 19,a dodici corde 6,folk 4¦battente,flamenca,hawaiana,resofonica,baritona,a otto corde,barocca
cioccolato¦Dimmi un tipo di cioccolato¦fondente 29,al latte 29,bianco 27,alle nocciole 17,all’arancia 7,alle mandorle 7,alla menta 6¦al cocco,al caffè,al rum,ruby,alla cannella,al pistacchio,al sale
colla¦Dimmi un tipo di colla¦vinilica 28,stick 21,a caldo 12,super attack 6,di pesce 4,liquida 4¦spray,per dentiere,di farina,da parati,bicomponente,da legno,per piastrelle
coltello¦Dimmi un tipo di coltello¦a serramanico 13,da carne 11,da pane 10,da cucina 10,svizzero 9,seghettato 8,da pesce 8¦da lancio,di plastica,da sub,da macellaio,di ceramica,da caccia,da tartufo
colonna¦Dimmi un tipo di colonna¦dorica 21,corinzia 21,ionica 17,portante 7,romana 5,gotica 4¦vertebrale,sonora,tortile,infame,tuscanica,di marmo,di fumo
cruciverba¦Dimmi un tipo di cruciverba¦a schema libero 11,crittografato 10,rebus 9,senza schema 9,parole crociate 8,facilitato 5,sudoku 5¦sillabico,gigante,a incastro,per bambini,in inglese,bifronte,a tema
cucchiaio¦Dimmi un tipo di cucchiaio¦da tè 13,da dolce 12,di legno 11,da caffè 8,da zuppa 5¦d’argento,di plastica,da miele,forato,da assaggio,da marmellata,per bambini
cucina¦Dimmi un tipo di cucina¦italiana 15,cinese 10,giapponese 9,vegetariana 8,etnica 7,moderna 6,ad angolo 6¦messicana,molecolare,francese,da campo,abitabile,greca,povera
cuscino¦Dimmi un tipo di cuscino¦di piuma 14,in memory foam 13,da divano 10,di lattice 7,ortopedico 6¦da allattamento,gonfiabile,da meditazione,di seta,ricamato,di noccioli,da sedia
divano¦Dimmi un tipo di divano¦letto 21,a due posti 14,con penisola 11,in pelle 10,ad angolo 9,a tre posti 9¦gonfiabile,a dondolo,in vimini,di velluto,barocco,da giardino,girevole
felpa¦Dimmi un tipo di felpa¦con cappuccio 30,con cerniera 20,senza cappuccio 10,girocollo 5,di pile 5,invernale 5,leggera 5¦universitaria,da corsa,oversize,con tasche,di marca,a righe,senza maniche
finestra¦Dimmi un tipo di finestra¦a una anta 12,porta finestra 9,a due ante 7,oblò 6,scorrevole 6,a battente 6¦blindata,a mosaico,da tetto,murata,bifora,gotica,a ghigliottina
foglio¦Dimmi un tipo di foglio¦a quadretti 20,a4 20,a righe 17,a3 14,bianco 13,a5 10,colorato 8¦pentagrammato,volante,millimetrato,intestato,trasparente,bollato,rosa
forbici¦Dimmi un tipo di forbici¦a punta arrotondata 20,cesoie 14,da sarto 11,da cucina 10,da parrucchiere 9,seghettate 8¦chirurgiche,da elettricista,per polli,da barba,di plastica,da carta,pieghevoli
forchetta¦Dimmi un tipo di forchetta¦da dolce 23,da pesce 8,di plastica 7,a tre punte 6,da frutta 5¦da fonduta,d’argento,da lumache,di legno,da campeggio,da ostriche,per bambini
formaggio¦Dimmi un formaggio¦parmigiano 21,gorgonzola 16,mozzarella 13,pecorino 12,brie 12,emmental 11,grana 9¦taleggio,fontina,feta,provolone,scamorza,stracchino,groviera
foto¦Dimmi un tipo di fotografia¦in bianco e nero 23,digitale 18,a colori 16,analogica 10,ritratto 9,polaroid 8,paesaggistica 7¦subacquea,sportiva,sfocata,a infrarossi,segnaletica,di classe,satellitare
frutta¦Dimmi un frutto¦banana 22,mela 21,pera 20,fragola 18,arancia 18,ananas 16,pesca 14¦fico,limone,cachi,papaya,prugna,mirtillo,castagna
gatto¦Dimmi un tipo di gatto¦siamese 23,persiano 19,sphynx 9,maine coon 7,birmano 5¦certosino,soriano,nero,norvegese,d’angora,blu di Russia,bengala
giacca¦Dimmi un tipo di giacca¦a vento 13,di pelle 13,di jeans 11,blazer 7,da smoking 6,pesante 6¦da camera,mimetica,di lino,da caccia,di tweed,da cameriere,da equitazione
tavola¦Dimmi un gioco da tavola¦monopoly 22,risiko 19,cluedo 10,gioco dell’oca 10,carte 7,scacchi 6¦scarabeo,forza quattro,backgammon,carcassonne,battaglia navale,pictionary,shangai
giornale¦Dimmi un tipo di giornale¦quotidiano 17,settimanale 14,sportivo 11,mensile 10,rivista 9,di gossip 6,periodico 6¦economico,di annunci,scolastico,umoristico,clandestino,di quartiere,scientifico
gomma¦Dimmi un tipo di gomma¦da masticare 25,da cancellare 24,pneumatico 13,pane 6,piuma 4¦arabica,lacca,da giardino,da neve,naturale,adragante,termorestringente
gonna¦Dimmi un tipo di gonna¦mini 28,lunga 25,di jeans 9,a tubino 8,con spacco 7,al ginocchio 7,di pelle 6¦pantalone,di lana,asimmetrica,a portafoglio,di tulle,scozzese,da tennis
guanti¦Dimmi un tipo di guanti¦di lattice 12,di pelle 12,da sci 9,di lana 8,da giardinaggio 8,senza dita 8¦da portiere,da forno,da sera,da saldatore,da ciclista,bianchi,da baseball
insalata¦Dimmi un tipo di insalata¦iceberg 18,rucola 17,lattuga 14,russa 11,mista 10,riccia 10,valeriana 9¦greca,di mare,capricciosa,nizzarda,di patate,di pollo,di farro
latte¦Dimmi un tipo di latte¦parzialmente scremato 20,intero 19,scremato 19,di mucca 19,di capra 17,di mandorla 15,di soia 12¦condensato,in polvere,di nocciola,materno,di bufala,detergente,di cammella
legume¦Dimmi un legume¦ceci 29,lenticchie 27,fagioli 27,piselli 14,fave 14,fagiolini 7,soia 6¦azuki,roveja,carrube,taccole,mais,tamarindo,borlotti
libro¦Dimmi un tipo di libro¦romanzo 16,giallo 12,fantasy 11,di scuola 7,enciclopedia 7,per bambini 7,saggio 7¦di ricette,di poesie,tascabile,sacro,di fiabe,illustrato,mastro
matita¦Dimmi un tipo di matita¦colorata 16,hb 16,da disegno 8,dura 8,morbida 8¦da falegname,per occhi,emostatica,meccanica,per labbra,acquerellabile,bicolore
moto¦Dimmi un tipo di motocicletta¦scooter 17,da cross 8,vespa 8,chopper 6,sportiva 6,enduro 5¦sidecar,d’acqua,da trial,custom,della polizia,d’epoca,elettrica
muro¦Dimmi un tipo di muro¦di mattoni 18,portante 13,di cemento 8,di cartongesso 8,di pietra 7,a secco 5,divisorio 5¦del Pianto,di Berlino,del suono,di cinta,di gomma,maestro,di tufo
naso¦Dimmi un tipo di naso¦a patata 24,aquilino 19,alla francese 14,a punta 10,all’insù 9,storto 7,greco 6¦rosso,chiuso,finto,schiacciato,da pugile,rifatto,a uncino
nave¦Dimmi un tipo di nave¦da crociera 26,cargo 14,traghetto 13,yacht 6,da guerra 5,da pesca 5¦petroliera,spaziale,rompighiaccio,portaerei,a vela,pirata,scuola
occhio¦Dimmi un tipo di occhi¦a mandorla 20,verdi 15,marroni 13,azzurri 9,neri 6,grigi 5¦strabici,sporgenti,viola,di gatto,lucidi,infossati,gonfi
orologio¦Dimmi un tipo di orologio¦da polso 29,digitale 14,a pendolo 14,a cucù 13,da parete 13,da taschino 13,analogico 11¦solare,ad acqua,biologico,atomico,da torre,a sabbia,al quarzo
orso¦Dimmi un tipo di orso¦bruno 31,polare 21,grizzly 16,nero 7,marsicano 5,panda 4¦malese,dagli occhiali,delle caverne,di peluche,labiato,ballerino,kodiak
padella¦Dimmi un tipo di padella¦antiaderente 27,wok 15,per crepes 11,di acciaio 10,di rame 6,di ghisa 6¦per castagne,elettrica,quadrata,da campeggio,in pietra,forata,di alluminio
palla¦Dimmi un tipo di palla¦da calcio 27,da volo 23,da basket 23,da tennis 20,da rugby 12,da baseball 9,da golf 8¦di neve,da cannone,di Natale,medica,di vetro,da spiaggia,di carta
pane¦Dimmi un tipo di pane¦integrale 17,baguette 15,ciabatta 10,rosetta 9,ai cereali 9,arabo 6,azzimo 5¦carasau,alle olive,di Altamura,alle noci,toscano,grattugiato,fritto
pantaloni¦Dimmi un tipo di pantaloni¦jeans 22,a zampa 16,della tuta 13,a palazzo 9,eleganti 9,a sigaretta 8,a vita alta 8¦da sci,di velluto,alla zuava,militari,di lino,strappati,da equitazione
pasta¦Dimmi un tipo di pasta¦spaghetti 23,farfalle 17,fusilli 16,penne 13,rigatoni 13,linguine 10,tagliatelle 9¦orecchiette,trofie,ditalini,ziti,paccheri,pici,conchiglie
pavimento¦Dimmi un tipo di pavimento¦parquet 23,in piastrelle 17,in marmo 16,moquette 9,in cotto 8,in resina 6¦in cemento,in terra battuta,galleggiante,in sughero,a mosaico,riscaldato,in ardesia
penna¦Dimmi un tipo di penna¦stilografica 29,a sfera 25,cancellabile 14,nera 12,a gel 11,rossa 10,blu 9¦d’oca,ottica,usb,a scatto,di pavone,quattro colori,d’oro
pentola¦Dimmi un tipo di pentola¦a pressione 20,antiaderente 8,di acciaio 6,di rame 6,di terracotta 5¦elettrica,smaltata,per il latte,di vetro,di ghisa,a vapore,da campeggio
pesce¦Dimmi un pesce¦tonno 20,salmone 16,spada 16,merluzzo 14,pagliaccio 13,palla 12,squalo 12¦sardina,acciuga,carpa,rombo,cernia,anguilla,luccio
piatto¦Dimmi un tipo di piatto¦fondo 28,piano 25,da dolce 14,di ceramica 10,di plastica 10,da portata 7¦di carta,d’argento,doccia,decorato,girevole,di porcellana,volante
pizza¦Dimmi una pizza¦margherita 25,capricciosa 16,diavola 15,marinara 15,quattro stagioni 15,ai quattro formaggi 13,napoletana 10¦ai frutti di mare,ai funghi,bufalina,boscaiola,calzone,tonno e cipolla,al tartufo
porta¦Dimmi un tipo di porta¦scorrevole 22,blindata 16,a vetro 13,di legno 12,girevole 11,portone 10¦tagliafuoco,basculante,di servizio,magica,antipanico,a soffietto,segreta
riso¦Dimmi un tipo di riso¦basmati 25,venere 24,integrale 14,arborio 11,carnaroli 9,rosso 8,parboiled 5¦vialone nano,soffiato,per sushi,selvatico,originario,jasmine,roma
scala¦Dimmi un tipo di scala¦a chiocciola 30,a pioli 16,mobile 12,esterna 5,d’emergenza 4¦di corda,musicale,reale,Mercalli,antincendio,di marmo,a libretto
scarpa¦Dimmi un tipo di scarpe¦col tacco 22,da ginnastica 19,stivali 18,ballerine 14,sandali 13,da calcio 10,mocassini 10¦zoccoli,da ballo,da neve,francesine,da sposa,galosce,da scoglio
scimmia¦Dimmi un tipo di scimmia¦scimpanzé 22,gorilla 18,orango 16,macaco 14,babbuino 13,bonobo 5,mandrillo 4¦urlatrice,cappuccino,gibbone,ragno,uistitì,nasica,bertuccia
sedia¦Dimmi un tipo di sedia¦a dondolo 24,di legno 13,di plastica 11,da ufficio 10,pieghevole 10,sgabello 10,a sdraio 9¦elettrica,da regista,impagliata,da barbiere,imbottita,per bambini,da spiaggia
serpente¦Dimmi un serpente¦a sonagli 22,cobra 22,vipera 20,biscia 14,boa 13,anaconda 9,pitone 7¦aspide,biacco,cervone,taipan,di mare,mamba verde,crotalo cornuto
specchio¦Dimmi un tipo di specchio¦da parete 15,portatile 8,da bagno 7,rotondo 6,quadrato 5,retrovisore 5¦magico,deformante,segreto,ustorio,concavo,d’acqua,antico
treno¦Dimmi un tipo di treno¦regionale 23,ad alta velocità 16,merci 12,a vapore 11,intercity 8,notturno 6,elettrico 6¦diesel,a cremagliera,giocattolo,storico,blindato,fantasma,a levitazione
tavolo¦Dimmi un tipo di tavolo¦di legno 16,rotondo 13,allungabile 12,da cucina 12,da lavoro 9,di plastica 9,rettangolare 8¦operatorio,da disegno,da ping pong,di marmo,da poker,a ribalta,da campeggio
tele¦Dimmi un tipo di televisore¦al plasma 19,a tubo catodico 17,a schermo piatto 14,a led 11,lcd 10,smart tv 7,oled 7¦in bianco e nero,portatile,a colori,curvo,da cucina,a valvole,da incasso
topo¦Dimmi un tipo di topo¦di campagna 14,ratto 12,pantegana 11,da laboratorio 10,ragno 10,domestico 9¦d’appartamento,muschiato,quercino,di biblioteca,volante,delle piramidi,canguro
uovo¦Dimmi un tipo di uovo¦di struzzo 18,di gallina 17,sodo 15,di quaglia 15,alla coque 12,all’occhio di bue 6,strapazzato 6¦di cioccolato,di dinosauro,di tartaruga,marcio,fresco,di piccione,sorpresa
vaso¦Dimmi un tipo di vaso¦di ceramica 14,di terracotta 14,di vetro 13,di plastica 10,per fiori 10,da notte 9,anfora 6¦di Pandora,sanguigno,greco,comunicante,funerario,di bronzo,sospeso
verdura¦Dimmi una verdura¦zucchina 18,carota 16,spinaci 16,broccolo 15,melanzana 15,peperone 14,insalata 12¦sedano,cetriolo,asparago,porro,finocchio,zucca,rapa
gioco¦Dimmi un tipo di videogioco¦di simulazione 13,di sport 13,di avventura 12,di azione 12,sparatutto 10,di ruolo 9,di strategia 8¦di corse,musicale,horror,di carte,educativo,di enigmi,per bambini`;
export const DOMANDE = T.split('\n').map(l => { const [id, q, a, f] = l.split('¦'); return { id, q, r: a.split(',').map(x => { const i = x.lastIndexOf(' '); return [x.slice(0, i), +x.slice(i + 1)]; }), no: f.split(',') }; });
