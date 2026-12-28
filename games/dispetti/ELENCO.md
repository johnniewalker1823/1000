# Affari e dispetti: che cosa viene dall'originale e che cosa no

Genere di riferimento: 大富翁4 («Richman 4», Softstar 1998).

## Che cosa ho letto davvero
- https://en.wikipedia.org/wiki/Richman_(series): letta (attraverso un riassunto automatico). Di Richman 4 dice solo che è del 1998; della serie: terreni, affitti, borsa, prove brevi, oggetti, eventi casuali.
- Tutto il resto viene **solo dai riassunti del motore di ricerca** (28 dicembre 2026), non dalle pagine, che da qui non si aprono: guida alle carte e agli oggetti su game.zol.com.cn, moegirl.org.cn, richman.fandom.com, duote.com, 163.com, 3dmgame.com; borsa su doyo.cn e 17173.com; terreni e banca su zh.wikipedia.org, moegirl.org.cn, bilibili.com; prove del luna park e personaggi su doyo.cn, xiazaiba.com, 163.com.
- https://baike.baidu.com/en/item/Richman%204/949143, zh.moegirl.org.cn e zh.wikipedia.org: **non raggiungibili** da questa sessione (nome non risolto). Da rileggere quando si può.

## Preso dall'originale, secondo quei riassunti
- Lotti con case fino a cinque piani, un piano quando ci si ferma; i lotti vicini della stessa persona si pagano insieme.
- Piazzali grandi con edifici diversi: albergo, centro commerciale, distributore, laboratorio che produce oggetti (c'è anche il parco, che noi non abbiamo).
- Veicoli: motorino fino a due dadi, automobile fino a tre, il numero lo decide chi tira; mine e bombe li distruggono.
- Carte e oggetti comprati a punti: dado telecomandato, blocco stradale, mina con ricovero, bomba che scoppia dopo un certo numero di passi e si può passare, robot che pulisce la strada, sosta, dietrofront, acquisto e scambio di terreni, demolizione, aggiunta di un piano, chiusura di una via, rincaro, carte rossa e nera per i titoli, divisione dei contanti, invito e congedo delle divinità.
- Divinità che seguono per alcuni giorni: denaro e affitti ridotti, terreni a metà o gratis, affitti aumentati, carte perse e acquisti impossibili, piano in più o in meno.
- Borsa pagata con il deposito, banca con interessi, prestito a scadenza, prove brevi che danno punti (palloncini, pietre da trovare a memoria, cose da prendere al volo), notizie, indice dei prezzi che cresce.

## Scelte nostre, non dell'originale
- Tutti i nomi, le tre città con la loro pianta, gli otto personaggi, i sei spiriti, le aziende, le notizie, i disegni, i suoni.
- **Tutti i numeri**: prezzi, affitti, costi delle carte, durata degli spiriti (5 turni), petardo (18 passi), ospedale (2 giorni), interessi (5% ogni 10 giorni), prestito (+10% entro 15 giorni; nei riassunti l'originale è senza interessi).
- Al bivio si sceglie la strada dopo aver tirato, vedendo tutti gli arrivi (come funzioni nell'originale non l'ho trovato).
- Una carta al giorno, mano di sei. Fermandosi su un proprio lotto si può costruire in tutta la via.
- Il prezzo dei titoli ha sempre cause scritte: notizia (5% al giorno per tre giorni), clienti e passaggio davanti all'azienda, chi compra e chi vende (2% ogni 10 azioni, e si paga il prezzo già mosso), più un piccolo umore del mercato (al massimo 2%).
- Presidenza da 30 azioni su 100: niente da pagare in quell'azienda e metà degli incassi.
- Il carovita cresce di un quarto ogni 10 giorni (nei riassunti l'originale lo lega al patrimonio medio). Nelle partite senza fine, dal giorno 41 niente paga e affitti che crescono.
- Il patrimonio conta i lotti al 60%: comprare negli ultimi giorni non sempre conviene.
- Chi finisce i soldi vende da solo: prima le azioni, poi il lotto più adatto a coprire il debito.
- Lasciate fuori: carta che addormenta tutti, missili, macchina del tempo, casa della magia, lotteria, parco, commissariato, ricerche nel laboratorio, uso dei soldi altrui da parte di chi presiede la banca.

## Avversari
Stesse regole e stesse informazioni di chi gioca. Il modo di giocare di ognuno è scritto nella sua scheda e si vede da ciò che fa; niente trattative, niente bluff, le facce non dicono nulla di utile.

## Misure
Partite giocate dalle sole regole, `node games/dispetti/prova.mjs 120 livelli` (o `avversari`, `mappe`; FIN=30, 60 o 0; ALTRI=1, 2 o 3; IO=bravo,discreto,prudente,ingordo,caso,fermo). Vittorie su 30 giorni contro tre avversari (alla pari sarebbe 25%), 80-120 partite per casella:

| chi gioca | facile | medio | difficile |
|---|---|---|---|
| bravo | 93% | 60% | 32% |
| discreto | 50% | 19% | 4% |

Gli sbagli degli avversari stanno in `errore` (`mente.js`): 1,6, 1,6 e 0,8. Le misure sono di 60 partite a facile e 120 agli altri livelli: possono spostarsi di circa 10 punti. Chi gioca prudente, ingordo o a caso vince il 13-15% a facile e lo 0-3% agli altri livelli; chi tira e basta non vince mai (40 partite).
