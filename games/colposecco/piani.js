// Gli edifici e i piani a mano. Ogni riga: s stanza x y larg alt pavimento · a apertura · w muro · g vetro · p porta (bordo «o» = lato alto della casella, «v» = lato sinistro)
// m mobile x y [larg alt] · n nemico tipo x y [arma] sguardi | > ronda avanti e indietro | >> ronda in tondo · o arma a terra · i entrata · u uscita · t traguardo · l luce
const P = (n, w, h, par, p, o) => ({ n, w, h, par, p, ...o });
export const INTRO = P('Il retrobottega', 8, 15, 45, `
s 2 12 4 3 pietra
s 1 7 6 5 legno
s 1 3 6 4 legno
s 1 0 6 3 piastrelle
g 1 3 o 6
p 3 12 o
p 5 7 o
p 5 3 o
m cassa 1 7
m cassa 1 8
m bidone 6 11
m scrivania 1 6
m cucina 1 0
m pianta 6 0
n m 3 11 N
n m 2 4 N
n p 3 1 N
o mazza 5 9
o pistola 4 5
i 3 14
l 3 13 3
l 4 9 4
l 4 5 4
l 4 1 4`);
export const EDIFICI = [
  { id: 'circolo', n: 'Circolo Aurora', storia: ['La banda Morando controlla mezzo porto. I suoi conti passano da qui: bische, prestiti, mazzette.', 'Entra dal retro. Il registro è nell’ufficio del direttore, al terzo piano.'], fine: 'Il registro c’è. Ogni settimana una riga porta allo stesso indirizzo: Magazzini Est, capannone 9.', piani: [
    P('La sala dei biliardi', 14, 18, 40, `
s 5 14 4 4 pietra
s 0 8 9 6 moquette
s 9 8 5 6 legno
s 0 0 7 8 legno
s 7 0 7 8 legno
p 6 14 o
p 9 11 v
p 3 8 o
p 11 8 o
p 7 4 v
m biliardo 2 9 3 2
m poltrona 0 13
m pianta 8 8
m bancone 12 9 1 4
m bottiglie 13 9 1 4
m carte 2 2
m carte 4 5
m pianta 0 0
m scrivania 10 1 3 1
m libreria 7 0 3 1
m divano 13 4 1 2
n m 1 12 > 7,12
n m 10 9 N
n m 2 4 S
n p 11 3 S,O
o bottiglia 10 12
o mazza 0 9
i 7 17
l 7 15 3
l 3 10 5
l 11 10 4
l 3 3 5
l 11 4 5`),
    P('Il guardaroba', 14, 20, 55, `
s 5 17 4 3 pietra
s 0 0 14 4 legno
s 5 4 4 13 moquette
s 0 11 5 6 legno
s 9 11 5 6 piastrelle
s 0 4 5 7 legno
s 9 4 5 7 moquette
p 6 17 o
p 5 14 v
p 9 13 v
p 5 7 v
p 9 8 v
p 7 4 o
p 2 11 o
p 12 4 o
p 2 4 o
m armadio 0 16
m armadio 3 16
m tavolo 1 13
m lavandino 12 16
m lavandino 12 11
m divano 0 5 1 2
m poltrona 0 8
m tavolo 3 9
m pianta 4 10
m slot 13 5
m slot 13 6
m slot 13 7
m slot 13 8
m slot 10 10
m slot 11 10
m palco 5 0 4 2
m tavolo 2 1
m tavolo 11 1
m pianta 0 0
m pianta 13 0
n m 7 5 > 7,15
n m 3 13 N,E
n p 10 15 E,N
n m 1 7 E,S
n p 11 7 E,E,O
n m 3 2 > 10,2
n m 8 9 S,N
o bottiglia 3 8
o coltello 10 13
i 7 19
l 7 18 3
l 7 14 4
l 7 7 4
l 2 14 4
l 11 14 4
l 2 7 4
l 11 7 4
l 7 2 6`),
    P('L’ufficio del direttore', 15, 20, 75, `
s 6 17 4 3 pietra
s 0 12 15 5 moquette
s 0 6 5 6 legno
s 5 6 5 6 moquette
s 10 6 5 6 piastrelle
s 0 0 8 6 legno
s 8 0 7 6 legno
p 7 17 o
p 2 12 o
p 7 12 o
p 12 12 o
p 5 9 v
p 10 8 v
p 2 6 o
p 12 6 o
p 8 3 v
m carte 2 13
m carte 11 13
m colonna 5 14
m colonna 9 14
m cucina 14 7 1 3
m frigo 14 11
m tavolo 12 9
m divano 0 8 1 2
m tavolo 3 10
m poltrona 5 6
m poltrona 9 6
m pianta 9 11
m scrivania 3 2
m libreria 0 0 3 1
m cassaforte 7 0
m tappeto 3 3
m scaffale 10 1
m scaffale 10 3
n m 1 15 > 13,15
n m 13 13 O
n p 7 7 S
n m 2 8 N
n m 12 7 E
n p 3 3 S
n m 6 4 E
n p 9 1 > 9,5 14,5
o bottiglia 3 15
o coltello 13 7
o tubo 1 6
i 7 19
t registro 5 1
l 8 18 3
l 3 14 5
l 11 14 5
l 2 9 4
l 7 9 4
l 12 9 4
l 4 3 5
l 11 3 5`)] },
  { id: 'magazzino', n: 'Magazzini Est', storia: ['Dal capannone 9 passano le armi della banda, nascoste fra pezzi di ricambio.', 'Le casse alte coprono la vista: usale. E attenzione ai cani, di notte sono sciolti.'], fine: 'Le armi sono sotto sequestro. Un ragioniere della banda vuole parlare, ma Morando lo tiene chiuso in un albergo.', piani: [
    P('Il piazzale di carico', 14, 20, 60, `
s 5 17 4 3 asfalto
s 0 8 14 9 cemento
s 0 0 6 8 cemento
s 6 0 8 8 cemento
p 7 17 o
p 2 8 o
p 10 8 o
p 6 3 v
m casse 1 10
m casse 4 13
m casse 9 10
m cassa 6 10
m cassa 11 10
m cassa 12 14
m muletto 12 11
m strisce 5 16 4 1
m scaffale 1 2
m scaffale 1 5
m casse 8 1
m casse 11 4
m cassa 10 1
m bidone 13 0
m pallet 13 16
n m 3 12 > 11,12
n c 12 9 > 1,9
n p 4 6 > 4,1 0,1
n m 7 4 E
n m 12 2 S
n m 1 15 E
n p 7 7 N
o tubo 7 15
o mazza 0 0
i 7 19
l 7 18 3
l 3 13 5
l 10 13 5
l 3 4 5
l 10 3 5`),
    P('Gli scaffali', 16, 20, 75, `
s 6 17 4 3 cemento
s 0 5 16 12 cemento
s 0 0 8 5 legno
s 8 0 8 5 cemento
g 4 5 o 3
p 8 17 o
p 3 5 o
p 12 5 o
p 8 2 v
m scaffale 2 8 1 3
m scaffale 2 13 1 3
m scaffale 5 8 1 3
m scaffale 5 13 1 3
m scaffale 10 8 1 3
m scaffale 10 13 1 3
m scaffale 13 8 1 3
m scaffale 13 13 1 3
m cassa 8 12
m cassa 7 9
m scrivania 5 1
m armadio 0 0
m cassa 8 4
m casse 11 2
m pianta 7 0
n l 8 6 S
n m 3 7 >> 3,16 1,16 1,7
n m 12 7 >> 12,16 14,16 14,7
n c 11 11 > 11,7
n p 5 2 S
n m 1 3 N
n m 10 1 > 14,1 14,3
n m 4 16 N
o mazza 0 16
o muta 15 0
i 8 19
l 8 18 3
l 4 12 5
l 12 12 5
l 8 7 4
l 3 2 4
l 12 2 4`),
    P('La merce', 16, 21, 85, `
s 5 18 5 3 asfalto
s 0 10 16 8 cemento
s 0 4 6 6 cemento
s 6 4 4 6 cemento
s 10 4 6 6 cemento
s 2 0 12 4 cemento
p 7 18 o
p 3 10 o
p 8 10 o
p 12 10 o
p 6 6 v
p 10 7 v
p 8 4 o
p 4 4 o
p 12 4 o
m auto 1 13
m casse 5 12
m casse 9 13
m muletto 13 12
m cassa 13 15
m cassa 4 16
m strisce 5 17 5 1
m scaffale 0 5 1 3
m cassa 3 6
m casse 14 4
m cassa 11 8
m casse 2 0
m casse 9 0
m cassa 13 0
n m 3 11 > 11,11
n c 4 15 > 12,15
n p 15 16 O
n m 2 8 N
n p 4 5 S
n s 7 5 S
n m 14 7 > 11,6
n d 7 2 S
n m 12 2 O,S
o tubo 9 19
o bottiglia 8 9
i 7 20
t merce 6 1
l 7 19 3
l 4 13 5
l 12 13 5
l 2 7 4
l 8 7 4
l 13 7 4
l 8 2 5`)] },
  { id: 'albergo', n: 'Albergo Miramare', storia: ['Il ragioniere Elmi è chiuso all’ultimo piano. Morando lo fa sparire domattina.', 'Corridoi lunghi e stanze da un lato e dall’altro: le porte fra una stanza e l’altra sono la via più sicura.'], fine: 'Elmi è al sicuro e parla: i soldi della banda passano da uno studio di uffici in centro.', piani: [
    P('La hall', 15, 20, 80, `
s 5 17 5 3 marmo
s 0 10 15 7 marmo
s 0 4 5 6 legno
s 5 4 5 6 marmo
s 10 4 5 6 moquette
s 0 0 15 4 moquette
g 10 10 o 5
p 7 17 o
p 2 10 o
p 7 10 o
p 12 10 o
p 7 4 o
p 2 4 o
p 10 6 v
p 12 4 o
m bancone 1 12 1 4
m valigie 3 15
m divano 10 13
m poltrona 13 13
m pianta 14 10
m pianta 0 16
m colonna 5 12
m colonna 9 12
m scrivania 1 6
m armadio 3 4
m bancone 13 5 1 4
m tavolo 11 8
m divano 4 0
m divano 9 0
m pianta 0 0
m pianta 14 0
m tappeto 6 13 3 3
n m 0 13 E
n m 4 11 > 11,11 11,15 4,15
n p 12 15 O,N
n m 2 7 S,E
n p 6 6 S
n m 12 6 E
n p 11 5 S
n m 1 2 > 13,2
n m 7 1 S
o bottiglia 11 9
o coltello 0 5
i 7 19
l 7 18 3
l 3 13 5
l 11 13 5
l 2 7 4
l 7 7 4
l 12 7 4
l 3 2 5
l 11 2 5`),
    P('Il corridoio lungo', 15, 22, 95, `
s 6 19 3 3 moquette
s 6 0 3 19 moquette
s 0 14 6 5 legno
s 0 9 6 5 legno
s 0 4 6 5 legno
s 9 14 6 5 legno
s 9 9 6 5 legno
s 9 4 6 5 legno
s 0 0 6 4 piastrelle
s 9 0 6 4 legno
p 7 19 o
p 6 16 v
p 9 16 v
p 6 11 v
p 9 11 v
p 6 6 v
p 9 6 v
p 6 2 v
p 9 2 v
p 2 14 o
p 12 9 o
p 2 4 o
m letto 0 15
m letto 0 10
m letto 0 5
m letto 13 15
m letto 13 10
m letto 13 5
m armadio 3 18
m armadio 3 13
m armadio 4 8
m armadio 10 18
m armadio 9 13
m comodino 0 17
m comodino 14 17
m comodino 0 12
m comodino 14 12
m vasca 0 0
m lavandino 3 0
m scrivania 11 1
m pianta 8 0
m carrello 6 9
n m 7 3 > 7,17
n l 7 0 S
n m 3 16 O
n p 11 16 E
n p 4 11 E
n m 11 12 N
n m 3 7 E,N
n d 11 6 O
n m 4 2 N
n p 11 2 S
o bottiglia 2 17
o coltello 10 14
i 7 21
l 7 20 3
l 7 16 4
l 7 10 4
l 7 4 4
l 3 16 4
l 3 11 4
l 3 6 4
l 12 16 4
l 12 11 4
l 12 6 4
l 3 2 3
l 12 2 3`),
    P('La stanza di Elmi', 16, 21, 100, `
s 6 18 4 3 moquette
s 0 14 16 4 moquette
s 0 8 5 6 legno
s 5 8 6 6 legno
s 11 8 5 6 legno
s 0 5 16 3 moquette
s 0 0 6 5 legno
s 6 0 4 5 legno
s 10 0 6 5 legno
p 7 18 o
p 2 14 o
p 8 14 o
p 13 14 o
p 2 8 o
p 8 8 o
p 13 8 o
p 3 5 o
p 12 5 o
p 6 2 v
p 10 2 v
m letto 6 0
m poltrona 9 0
m letto 0 9
m armadio 3 13
m letto 9 10
m tavolo 5 9
m letto 14 9
m armadio 11 13
m divano 0 0
m tavolo 2 2
m letto 14 0
m scrivania 11 0
m pianta 0 14
m pianta 15 17
m pianta 0 5
m pianta 15 5
n m 1 15 > 14,15
n p 15 15 O
n m 3 10 N
n m 7 11 S
n r 12 10 N,O
n c 1 6 > 14,6
n p 4 3 S
n m 1 3 E
n s 8 3 O
n m 12 3 S
o bottiglia 5 13
o tubo 14 17
i 7 20
t testimone 8 1
l 8 19 3
l 3 15 4
l 12 15 4
l 2 11 4
l 8 11 4
l 13 11 4
l 4 6 4
l 12 6 4
l 3 2 4
l 8 2 3
l 13 2 4`)] },
  { id: 'uffici', n: 'Palazzo Centrale', storia: ['Sulla targa c’è scritto «Import-Export». Dentro si lava il denaro del porto.', 'Pareti di vetro ovunque: vedi tutti, e tutti vedono te. Il vetro si rompe, e fa rumore.'], fine: 'Le carte parlano chiaro: l’ultimo carico parte stanotte, dal molo 6.', piani: [
    P('L’open space', 16, 20, 85, `
s 6 17 4 3 marmo
s 0 11 16 6 ufficio
s 0 5 5 6 ufficio
s 5 5 6 6 ufficio
s 11 5 5 6 ufficio
s 0 0 16 5 ufficio
g 0 11 o 16
g 5 5 v 6
g 11 5 v 6
p 8 17 o
p 2 11 o
p 8 11 o
p 13 11 o
p 5 8 v
p 11 7 v
p 2 5 o
p 13 5 o
m scrivania 1 13
m scrivania 4 13
m scrivania 10 13
m scrivania 13 13
m scrivania 1 15
m scrivania 4 15
m scrivania 10 15
m scrivania 13 15
m pianta 0 16
m stampante 15 11
m riunioni 7 6 2 3
m scrivania 1 7
m scrivania 13 7
m server 0 0
m server 2 0
m macchinetta 15 0
m divano 6 0
m tavolo 10 2
n m 3 12 > 12,12
n m 3 14 N
n p 12 14 O
n p 3 9 S
n m 6 6 S
n p 9 9 N
n m 13 9 N
n m 2 3 > 13,3
n p 7 1 S
n m 14 2 O
o muta 1 16
o mazza 14 16
i 8 19
l 8 18 3 fredda
l 3 14 5 fredda
l 12 14 5 fredda
l 2 8 4 fredda
l 8 8 4 fredda
l 13 8 4 fredda
l 4 2 5 fredda
l 12 2 5 fredda`),
    P('Il giro dell’archivio', 16, 21, 95, `
s 6 18 4 3 marmo
s 0 0 16 18 ufficio
s 4 4 8 4 ufficio
s 4 8 8 5 ufficio
s 0 0 5 3 ufficio
s 11 0 5 3 ufficio
g 4 4 o 8
g 4 13 o 8
g 4 4 v 9
g 12 4 v 9
p 8 18 o
p 7 13 o
p 4 6 v
p 12 10 v
p 9 8 o
p 2 3 o
p 13 3 o
m scrivania 0 6 1 2
m scrivania 0 10 1 2
m server 15 6
m server 15 9
m server 15 12
m divano 1 17
m pianta 0 13
m pianta 15 17
m server 6 5
m server 9 5
m riunioni 6 10 3 2
m scrivania 1 0
m scaffale 12 0
m macchinetta 5 0
n m 2 4 >> 2,15 13,15 13,4
n m 13 15 >> 13,4 2,4 2,15
n c 9 2 S
n p 8 6 O
n m 5 7 N
n p 5 9 S
n r 10 11 O
n p 3 1 S
n d 13 1 S
n m 4 14 E
n l 14 4 S
o muta 1 14
o tubo 11 17
i 8 20
l 8 19 3 fredda
l 2 8 5 fredda
l 13 8 5 fredda
l 7 15 6 fredda
l 7 6 4 fredda
l 8 10 4 fredda
l 7 2 4 fredda
l 2 1 3 fredda
l 13 1 3 fredda`),
    P('La sala del consiglio', 16, 21, 105, `
s 6 18 4 3 marmo
s 0 13 16 5 ufficio
s 0 6 4 7 ufficio
s 4 6 8 7 moquette
s 12 6 4 7 ufficio
s 0 0 7 6 ufficio
s 7 0 9 6 legno
g 4 13 o 8
g 4 6 v 7
g 12 6 v 7
g 8 6 o 3
p 8 18 o
p 2 13 o
p 8 13 o
p 13 13 o
p 4 9 v
p 12 9 v
p 2 6 o
p 13 6 o
p 7 3 v
m riunioni 7 8 2 4
m scrivania 1 15
m scrivania 4 15
m scrivania 10 15
m scrivania 13 15
m macchinetta 0 13
m armadio 0 7 1 2
m pianta 3 12
m stampante 15 12
m scrivania 14 8
m server 0 0
m server 2 0
m scrivania 4 2
m scrivania 11 1
m libreria 8 0
m divano 15 3 1 2
m tappeto 11 2
n m 1 14 > 14,14
n p 15 16 O
n m 4 16 E
n m 1 10 N
n s 5 8 S
n p 10 7 S
n m 10 11 O
n r 13 8 S
n m 1 4 > 6,4
n p 3 1 S
n d 10 3 O
n m 13 4 N
o muta 0 17
o coltello 12 12
o bottiglia 5 7
i 8 20
t carte 12 0
l 8 19 3 fredda
l 3 15 5 fredda
l 12 15 5 fredda
l 1 9 4 fredda
l 8 9 5
l 13 9 4 fredda
l 3 3 4 fredda
l 11 3 5`)] },
  { id: 'molo', n: 'Molo 6', storia: ['La nave Corallo salpa all’alba con il denaro e l’ultima merce. Non deve partire.', 'All’aperto i tiratori vedono lontano. Passa di container in container, mai nel mezzo.'], fine: 'La nave resta in porto. A Morando non rimane che la villa sulla collina, con gli uomini migliori.', fuori: 'acqua', piani: [
    P('La banchina', 16, 21, 90, `
s 0 0 16 21 banchina
s 3 0 6 5 cemento
s 10 0 6 6 legno
g 10 2 v 3
p 5 5 o
p 12 6 o
m acqua 0 0 3 21
m barca 0 9 2 4
m container 5 12 2 5
m container 9 10 5 2
m container 8 16 5 2
m cassa 4 8
m casse 7 7
m gru 14 6
m bobina 15 11
m bidone 3 17
m scrivania 13 1
m cassa 3 0
m casse 6 3
m armadio 14 5
n l 4 6 S
n m 8 9 >> 8,13 14,13 14,9
n c 10 14 > 4,10
n p 15 14 O
n p 11 8 S
n m 11 3 N
n p 14 3 S
n m 4 3 E
n m 7 1 S
n m 4 16 > 4,11
o tubo 13 19
o mazza 3 9
i 9 20
l 10 19 5
l 4 15 5
l 12 13 6
l 5 8 5
l 12 8 4
l 13 3 4
l 5 2 4`),
    P('Fra i container', 16, 21, 100, `
s 0 0 16 21 asfalto
m container 1 14 2 5
m container 5 14 5 2
m container 12 13 2 5
m container 5 8 2 5
m container 9 7 5 2
m casse 9 10
m container 1 6 2 5
m container 1 2 5 2
m container 8 2 2 4
m container 12 1 2 5
m bobina 15 7
m bidone 0 0
m pallet 11 19
m casse 6 18
m casse 9 18
n m 3 18 > 3,13 0,13
n p 14 13 > 14,18
n m 11 17 N
n c 7 13 > 3,13
n r 11 10 E
n l 14 3 S
n m 4 11 > 4,5
n p 7 5 S
n m 10 3 >> 10,0 7,0 7,6 10,6
n s 3 5 E
n d 14 10 O
o tubo 4 20
o bottiglia 0 12
o muta 15 0
i 8 20
l 8 18 5
l 3 12 5
l 13 11 5
l 8 12 4
l 4 5 5
l 11 4 5`),
    P('A bordo della Corallo', 14, 22, 110, `
s 5 19 4 3 ponte
s 1 12 12 7 ponte
s 1 6 5 6 metallo
s 6 6 3 6 metallo
s 9 6 4 6 metallo
s 2 2 10 4 metallo
s 4 0 6 2 ponte
g 4 12 o 2
g 9 12 o 2
p 7 19 o
p 3 12 o
p 7 12 o
p 11 12 o
p 6 9 v
p 9 8 v
p 7 6 o
p 4 6 o
p 10 6 o
p 6 2 o
m casse 3 14
m casse 9 15
m bobina 1 17
m cassa 6 15
m letto 1 7
m comodino 1 9
m armadio 1 11
m cucina 12 7 1 3
m tavolo 10 10
m scrivania 7 2
m bobina 9 0
n m 2 13 > 11,13
n m 12 18 O
n p 2 16 N,E
n c 8 17 > 5,17
n m 4 8 N
n s 7 8 S
n m 10 8 N
n d 11 9 O
n p 3 3 E
n r 10 3 O
n m 5 4 > 9,4
n p 8 1 S
n m 6 1 S
o tubo 8 20
o coltello 1 12
i 7 21
t carico 4 0
l 7 20 3
l 3 15 5
l 10 15 5
l 3 9 4
l 7 9 4
l 11 9 4
l 7 4 5
l 7 1 3`)] },
  { id: 'villa', n: 'Villa Morando', storia: ['Ettore Morando non scappa: si è chiuso nello studio con la scorta.', 'Tre piani, gli uomini meglio armati. Fermali tutti e portalo fuori in manette.'], fine: 'Ettore Morando esce in manette. Il porto, da stamattina, è di nuovo di tutti.', piani: [
    P('Il giardino', 16, 22, 105, `
s 0 0 16 22 prato
s 0 0 6 5 legno
s 10 0 6 5 cemento
g 6 1 v 3
p 3 5 o
p 12 5 o
m siepe 0 17 6 1
m siepe 10 17 6 1
m siepe 3 12 1 4
m siepe 12 12 1 4
m piscina 6 6 4 4
m fontana 7 14
m statua 5 14
m statua 10 14
m auto 13 1
m poltrona 3 8
m poltrona 12 8
m pianta 0 10
m pianta 15 10
m pianta 0 14
m pianta 15 14
m letto 0 0
m scrivania 3 0
n m 5 16 > 10,16
n c 1 12 > 1,7
n c 14 12 > 14,7
n l 8 5 S
n m 5 11 N,E
n m 10 11 N,O
n m 11 7 > 11,11 4,11 4,7
n s 8 11 S
n m 2 2 E
n p 4 1 N,E
n m 11 3 N
n m 11 1 S
o tubo 1 21
o mazza 14 20
o bottiglia 12 9
i 4 20
l 4 19 5
l 11 19 5
l 8 15 5
l 3 10 4
l 12 10 4
l 8 8 6 fredda
l 3 2 4
l 12 2 4`),
    P('I saloni', 16, 21, 115, `
s 6 18 4 3 marmo
s 4 11 8 7 marmo
s 0 11 4 7 legno
s 12 11 4 7 piastrelle
s 0 5 7 6 moquette
s 7 5 9 6 legno
s 0 0 16 5 marmo
g 8 5 o 3
p 8 18 o
p 4 14 v
p 12 14 v
p 2 11 o
p 13 11 o
p 5 11 o
p 10 11 o
p 7 8 v
p 3 5 o
p 12 5 o
m colonna 5 13
m colonna 10 13
m colonna 5 16
m colonna 10 16
m tappeto 7 13 2 3
m libreria 0 12 1 3
m libreria 0 15 1 3
m poltrona 3 17
m cucina 15 12 1 3
m frigo 15 16
m tavolo 13 16
m tavolone 2 7
m camino 0 8 1 2
m piano 9 7
m divano 13 9
m statua 1 0
m statua 4 0
m statua 8 0
m statua 12 0
m colonna 6 2
m colonna 10 2
n m 6 12 > 9,12 9,17 6,17
n s 8 12 S
n p 2 13 E
n m 13 13 N
n m 1 9 > 5,9 5,6 1,6
n d 6 6 S
n r 8 9 O
n m 11 6 S
n p 14 7 O
n l 15 3 O
n c 2 3 > 13,3
n p 5 3 S
n m 9 4 E
o coltello 13 17
o bottiglia 5 8
o muta 1 17
o tubo 9 19
i 8 20
l 8 19 3
l 8 14 5
l 1 14 4
l 14 14 4
l 3 8 5
l 11 8 5
l 3 2 5
l 12 2 5`),
    P('Lo studio di Morando', 16, 22, 125, `
s 6 19 4 3 marmo
s 0 13 16 6 marmo
s 0 7 5 6 legno
s 5 7 6 6 moquette
s 11 7 5 6 legno
s 0 0 4 7 piastrelle
s 4 0 8 7 legno
s 12 0 4 7 legno
g 9 7 o 2
p 8 19 o
p 2 13 o
p 8 13 o
p 13 13 o
p 5 10 v
p 11 10 v
p 2 7 o
p 7 7 o
p 13 7 o
p 4 3 v
p 12 3 v
m colonna 4 15
m colonna 11 15
m statua 0 13
m statua 15 13
m divano 1 17
m divano 13 17
m tappeto 7 15 2 3
m libreria 0 8 1 3
m poltrona 3 12
m tavolo 9 9
m biliardo 13 9 2 3
m vasca 0 0
m lavandino 0 6
m scrivania 7 1
m libreria 4 0
m libreria 9 0
m libreria 7 0 2 1
m tappeto 7 3
m letto 14 0
m armadio 14 6
n m 2 14 > 13,14
n p 14 16 O
n p 1 16 E
n c 5 17 > 10,17
n r 3 9 S
n m 1 12 N
n s 8 9 S
n m 6 8 E
n d 12 8 S
n m 12 12 N
n m 2 4 N
n s 6 4 S
n r 10 4 S
n p 13 3 O
o muta 6 12
o bottiglia 11 9
o tubo 7 20
o coltello 3 1
i 8 21
t capo 9 1
l 8 20 3
l 3 15 5
l 12 15 5
l 2 9 4
l 8 10 4
l 13 10 4
l 1 3 4
l 8 3 5
l 13 3 4`)] },
];
export const TUTTI = EDIFICI.flatMap((e, i) => e.piani.map((p, k) => ({ ...p, e: i, k, ed: e })));
export const TRAGUARDI = { registro: 'il registro dei conti', merce: 'la cassa delle armi', testimone: 'il ragioniere Elmi', carte: 'le carte dello studio', carico: 'la valigia del denaro', capo: 'Ettore Morando' };
export const NOTE_INTRO = [['Il pollice sinistro muove. Dietro la porta c’è una guardia: vai di corsa contro la porta.', w => w.E[0].st === 'calmo' || w.E[0].st === 'sente' || w.E[0].st === 'vede'], ['È a terra, ma si rialza. Avvicinati e tocca a destra per ammanettare.', w => w.E[0].st === 'ko'], ['Passa sopra la mazza: si prende da sola.', w => w.arma.k === 'pugni' && w.E[1].st !== 'fuori' && w.A.some(a => a.k === 'mazza')], ['Muovi poco il pollice e cammini piano: non ti sente. Poi punta a destra e solleva per colpire.', w => w.E[1].st !== 'fuori'], ['La mazza si lancia con il tasto. Con le mani vuote prendi la pistola.', w => w.E[2].st !== 'fuori' && w.arma.k !== 'pistola' && w.A.some(a => a.k === 'pistola')], ['Punta a destra verso il vetro, tieni la linea sulla guardia e solleva.', w => w.E[2].st !== 'fuori'], ['Piano libero. Torna all’uscita.', () => true]];
