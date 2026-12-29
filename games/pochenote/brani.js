// Inizi di melodie di pubblico dominio, per riconoscerle da poche note.
// titolo | autore o provenienza | note (semitoni dalla tonica; r è una pausa) con la durata in battiti | battiti al minuto | gruppo
// Le note di una parte sono state confrontate con spartiti liberi: quali, e quali no, è scritto in CONFRONTO.md.
const T = `Per Elisa|Ludwig van Beethoven|7:.5 6:.5 7:.5 6:.5 7:.5 2:.5 5:.5 3:.5 0:1.5 -9:.5 -5:.5 0:.5 2:1.5|150|classica
Inno alla gioia|Ludwig van Beethoven|4:1 4:1 5:1 7:1 7:1 5:1 4:1 2:1 0:1 0:1 2:1 4:1 4:1.5 2:.5 2:2|120|classica
Quinta sinfonia|Ludwig van Beethoven|7:.5 7:.5 7:.5 3:2 r:.5 5:.5 5:.5 5:.5 2:3|150|classica
Chiaro di luna|Ludwig van Beethoven|-5:.5 0:.5 3:.5 -5:.5 0:.5 3:.5 -5:.5 0:.5 3:.5 -5:.5 0:.5 3:.5 -4:.5 0:.5 3:.5 -4:.5 0:.5 3:.5 -4:.5 1:.5 5:.5|80|classica
Sonata «Patetica», secondo tempo|Ludwig van Beethoven|4:1 2:1 7:1.5 5:.5 4:.5 7:.5 12:.5 14:.5 7:2|60|classica
Eine kleine Nachtmusik|Wolfgang Amadeus Mozart|0:1 r:.5 -5:.5 0:1 r:.5 -5:.5 0:.5 -5:.5 0:.5 4:.5 7:1 r:1 5:1 r:.5 2:.5 5:1 r:.5 2:.5 5:.5 2:.5 -1:.5 2:.5 -5:1|140|classica
Marcia turca|Wolfgang Amadeus Mozart|2:.25 0:.25 -1:.25 0:.25 3:1 5:.25 3:.25 2:.25 3:.25 7:1 8:.25 7:.25 6:.25 7:.25 14:.25 12:.25 11:.25 12:.25 14:.25 12:.25 11:.25 12:.25 15:1|125|classica
Sinfonia n. 40|Wolfgang Amadeus Mozart|8:.5 7:.5 7:1 8:.5 7:.5 7:1 8:.5 7:.5 7:1 15:1 r:1 15:.5 14:.5 12:1 12:.5 10:.5 8:1 8:.5 7:.5 5:1 5:1|200|classica
Sonata facile K 545|Wolfgang Amadeus Mozart|0:2 4:1 7:1 -1:1.5 0:.25 2:.25 0:2 9:2 7:1 12:1 7:1 5:1 4:2|135|classica
Sinfonia «La sorpresa»|Joseph Haydn|0:.5 0:.5 4:.5 4:.5 7:.5 7:.5 4:1 5:.5 5:.5 2:.5 2:.5 -1:.5 -1:.5 -5:1|75|classica
Inno nazionale tedesco|Joseph Haydn|0:1.5 2:.5 4:1 2:1 5:1 4:1 2:.5 -1:.5 0:1 9:1 7:1 5:1 4:1 2:1 4:.5 0:.5 7:2|100|inni
La primavera|Antonio Vivaldi|0:.5 4:.5 4:.5 4:.5 2:.25 0:.25 7:1.5 7:.25 5:.25 4:.5 4:.5 4:.5 2:.25 0:.25 7:1.5|100|classica
Canone in re|Johann Pachelbel|4:2 2:2 0:2 -1:2 -3:2 -5:2 -3:2 -1:2|110|classica
Toccata e fuga in re minore|Johann Sebastian Bach|7:.25 5:.25 7:2 r:.5 5:.25 3:.25 2:.25 0:.25 -1:1 0:2|70|classica
Gesù, gioia dei miei desideri|Johann Sebastian Bach|0:.5 2:.5 4:.5 7:.5 5:.5 5:.5 9:.5 7:.5 7:.5 12:.5 11:.5 12:.5 7:.5 4:.5 0:.5 2:.5 4:.5|125|classica
Badinerie|Johann Sebastian Bach|12:.5 15:.25 12:.25 7:.5 12:.25 7:.25 3:.5 7:.25 3:.25 0:1|100|classica
Preludio della prima suite per violoncello|Johann Sebastian Bach|0:.25 7:.25 16:.25 14:.25 16:.25 7:.25 16:.25 7:.25 0:.25 7:.25 16:.25 14:.25 16:.25 7:.25 16:.25 7:.25 0:.25 9:.25 17:.25 16:.25 17:.25 9:.25 17:.25 9:.25|75|classica
Preludio in do, Clavicembalo ben temperato|Johann Sebastian Bach|0:.25 4:.25 7:.25 12:.25 16:.25 7:.25 12:.25 16:.25 0:.25 4:.25 7:.25 12:.25 16:.25 7:.25 12:.25 16:.25 0:.25 2:.25 9:.25 14:.25 17:.25 9:.25 14:.25 17:.25|75|classica
Minuetto in sol|Christian Petzold|7:1 0:.5 2:.5 4:.5 5:.5 7:1 0:1 0:1 9:1 5:.5 7:.5 9:.5 11:.5 12:1 0:1 0:1|130|classica
Alleluia dal «Messiah»|Georg Friedrich Händel|12:1.5 7:.5 9:.5 7:1 r:.5 12:1.5 7:.5 9:.5 7:1|105|classica
Ave Maria|Franz Schubert|0:1.5 -1:.25 0:.25 4:1.5 2:.5 0:2|55|classica
Notturno op. 9 n. 2|Fryderyk Chopin|-5:.5 4:2 2:.5 4:.5 2:1.5 0:1 -5:.5 4:1 -3:.5 9:1 4:.5 7:1.5 5:1 4:1.5|125|classica
Marcia funebre|Fryderyk Chopin|0:1 0:.75 0:.25 0:1 3:.75 2:.25 2:.75 0:.25 0:.75 -1:.25 0:2|65|classica
Sogno (Träumerei)|Robert Schumann|-5:1 0:3 -1:.5 0:.5 4:.5 7:.5 12:1 12:2|80|classica
Marcia nuziale|Felix Mendelssohn|12:2 11:1.5 6:.5 9:1.5 7:.5 5:1.5 2:.5 0:1|130|classica
Coro nuziale del «Lohengrin»|Richard Wagner|-5:1 0:.75 0:.25 0:2 -5:1 2:.75 -1:.25 0:2|80|opera
La cavalcata delle Valchirie|Richard Wagner|-5:.5 0:.75 -5:.25 0:.5 3:1.5 0:1.5 3:.75 0:.25 3:.5 7:1.5 3:1.5 7:.75 3:.25 7:.5 10:3|170|opera
La donna è mobile|Giuseppe Verdi, «Rigoletto»|4:.5 4:.5 4:.5 7:.75 5:.25 2:.5 2:.5 2:.5 2:.5 5:.75 4:.25 0:.5|130|opera
Toreador|Georges Bizet, «Carmen»|7:1 9:.75 7:.25 4:1 4:1 4:.75 2:.25 4:.75 5:.25 4:2|105|opera
Habanera|Georges Bizet, «Carmen»|12:.5 11:.5 10:.5 10:.5 9:.5 8:.5 7:.33 7:.33 7:.33 6:.5 5:.5|65|opera
Ouverture del «Guglielmo Tell»|Gioachino Rossini|-5:.25 -5:.25 -5:.5 -5:.25 -5:.25 -5:.5 -5:.25 -5:.25 0:.5 2:.5 4:.5 -5:.25 -5:.25 -5:.5 -5:.25 -5:.25 -5:.5|150|opera
Can-can|Jacques Offenbach|0:2 2:.5 5:.5 4:.5 2:.5 7:1 7:1 7:.5 9:.5 4:.5 5:.5 2:1 2:1 2:.5 5:.5 4:.5 2:.5 0:.5 12:.5 11:.5 9:.5 7:.5 5:.5 4:.5 2:.5|190|opera
Sul bel Danubio blu|Johann Strauss figlio|0:1 0:1 4:1 7:1 7:2 19:1 19:2 16:1 16:2|165|classica
Il lago dei cigni|Pëtr Čajkovskij|7:2 0:.5 2:.5 3:.5 5:.5 7:1.5 3:.5 7:1.5 3:.5 7:1.5 0:.5|85|classica
Danza della Fata Confetto|Pëtr Čajkovskij|3:.25 0:.25 3:.5 2:.5 -1:.5 0:.5 -2:.25 -2:.25 -2:.5 -3:.25 -3:.25 -3:.5 -4:.25 -4:.25 -4:.5|80|classica
Il mattino|Edvard Grieg|7:.5 4:.5 2:.5 0:.5 2:.5 4:.5 7:.5 4:.5 2:.5 0:.5 2:.25 4:.25 2:.25 4:.25 7:.5 4:.5 7:.5 9:.5 4:.5 9:.5|130|classica
Nell’antro del re della montagna|Edvard Grieg|0:.5 2:.5 3:.5 5:.5 7:.5 3:.5 7:1 6:.5 2:.5 6:1 5:.5 1:.5 5:1|140|classica
Dal nuovo mondo, largo|Antonín Dvořák|4:.75 7:.25 7:1 4:.75 2:.25 0:1 2:.75 4:.25 7:.75 4:.25 2:2|55|classica
Umoresca|Antonín Dvořák|0:.75 2:.25 0:.75 2:.25 4:.75 7:.25 9:.75 7:.25 12:.75 11:.25 14:.75 12:.25 11:.75 14:.25 12:.75 9:.25 7:1|85|classica
Ninna nanna|Johannes Brahms|4:.5 4:.5 7:2 4:.5 4:.5 7:2 4:.5 7:.5 12:1 11:1.5 9:.5 9:1 7:1|85|classica
Danza ungherese n. 5|Johannes Brahms|-5:1.5 0:.5 3:1.5 0:.5 -1:1.5 0:.25 2:.25 0:2|140|classica
Quadri di un’esposizione, passeggiata|Modest Musorgskij|-3:1 -5:1 0:1 2:.5 7:.5 4:1 2:.5 7:.5 4:1 0:1 2:1 -3:1 -5:1|105|classica
Il cigno|Camille Saint-Saëns|12:1 11:1 4:1 9:1 7:1 0:1 2:1.5 4:.5 5:3|95|classica
Gymnopédie n. 1|Erik Satie|4:1 7:1 5:1 4:1 -1:1 -3:1 -1:1 0:1 -5:3|80|classica
Così parlò Zarathustra|Richard Strauss|0:3 7:3 12:3 16:.5 15:4|95|classica
Pomp and Circumstance, marcia n. 1|Edward Elgar|0:2 -1:.5 0:.5 2:1 -3:2 -5:2 -7:2 -8:.5 -7:.5 -5:1 -10:3|110|classica
The Entertainer|Scott Joplin|2:.25 3:.25 4:.25 12:.5 4:.25 12:.5 4:.25 12:1.5 12:.25 14:.25 15:.25 16:.25 12:.25 14:.25 16:.5 11:.25 14:.5 12:1|80|popolari
La Marsigliese|Claude Joseph Rouget de Lisle|-5:.25 -5:.75 -5:.25 0:1 0:1 2:1 2:1 7:1.5 4:.5 0:.75 0:.25 4:.75 0:.25 -3:1 5:2 2:.75 -1:.25 0:2|115|inni
God Save the King|tradizionale inglese|0:1 0:1 2:1 -1:1.5 0:.5 2:1 4:1 4:1 5:1 4:1.5 2:.5 0:1 2:1 0:1 -1:1 0:3|100|inni
L’inno degli Stati Uniti|John Stafford Smith|7:.75 4:.25 0:1 4:1 7:1 12:2 16:.75 14:.25 12:1 4:1 6:1 7:2|95|inni
Yankee Doodle|tradizionale americana|0:.5 0:.5 2:.5 4:.5 0:.5 4:.5 2:1 0:.5 0:.5 2:.5 4:.5 0:1 -1:1|105|popolari
Oh! Susanna|Stephen Foster|0:.5 2:.5 4:1 7:1 7:1.5 9:.5 7:1 4:1 0:1.5 2:.5 4:1 4:1 2:1 0:1 2:2|170|popolari
Oh My Darling, Clementine|tradizionale americana|0:.75 0:.25 0:1 -5:1 4:.75 4:.25 4:1 0:1 0:.75 4:.25 7:1.5 7:.5 5:.75 4:.25 2:2|120|popolari
When the Saints Go Marching In|tradizionale americana|0:1 4:1 5:1 7:4 0:1 4:1 5:1 7:4 0:1 4:1 5:1 7:2 4:2 0:2 4:2 2:4|190|popolari
Amazing Grace|tradizionale|-5:1 0:2 4:.5 0:.5 4:2 2:1 0:2 -3:1 -5:2|85|popolari
Kumbaya|spiritual|0:.5 4:.5 7:1 7:.5 7:.5 9:1 9:1 7:2|85|popolari
La cucaracha|tradizionale messicana|-5:.5 -5:.5 -5:.5 0:1.5 4:1 -5:.5 -5:.5 -5:.5 0:1.5 4:1|125|popolari
Bella ciao|canto popolare italiano|-5:.5 0:.5 2:.5 3:.5 0:2 -5:.5 0:.5 2:.5 3:.5 0:2 -5:.5 0:.5 2:.5 3:1 2:.5 0:.5 3:1 2:.5 0:.5|140|popolari
Korobeiniki|tradizionale russa|7:1 2:.5 3:.5 5:1 3:.5 2:.5 0:1 0:.5 3:.5 7:1 5:.5 3:.5 2:1.5|145|popolari
Greensleeves|tradizionale inglese|0:.5 3:1 5:.5 7:.75 8:.25 7:.5 5:1 2:.5 -2:.75 0:.25 2:.5 3:1|85|popolari
Scarborough Fair|tradizionale inglese|0:2 0:1 7:2 7:1 2:1.5 3:.5 2:1 0:3 7:1 10:1 12:2 10:1 7:1 9:1 5:1 7:3|130|popolari
Il valzer delle candele|tradizionale scozzese|-5:1 0:1.5 0:.5 0:1 4:1 2:1.5 0:.5 2:1 4:1 0:1.5 0:.5 4:1 7:1 9:3|105|popolari
Londonderry Air (Danny Boy)|tradizionale irlandese|-1:.5 0:.5 2:.5 4:1.5 2:.5 4:.5 9:.5 7:.5 4:.5 2:.5 0:.5 -3:1.5|65|popolari
My Bonnie|tradizionale scozzese|-5:1 4:1.5 2:.5 0:1 2:1 0:1 -3:1 -5:1 -8:3|140|popolari
Drunken Sailor|canto di marinai|7:1 7:.5 7:.5 7:1 7:.5 7:.5 7:1 0:1 3:1 7:1 5:1 5:.5 5:.5 5:1 5:.5 5:.5 5:1 -2:1 2:1 5:1|190|popolari
O du lieber Augustin|tradizionale viennese|7:1.5 9:.5 7:.5 5:.5 4:1 0:1 0:1 2:1 -5:1 -5:1 4:1 0:1 0:1|160|popolari
Ammazza la vecchia... col flit|motivetto popolare|0:1 -5:.5 -5:.5 -3:1 -5:1 r:1 -1:1 0:1|150|popolari
Le campane del Big Ben|Westminster|4:1 0:1 2:1 -5:3 -5:1 2:1 4:1 0:3|80|popolari
Il silenzio dei soldati americani (Taps)|segnale di tromba|-5:.75 -5:.25 0:3 -5:.75 0:.25 4:3|60|popolari
Tanti auguri a te|Patty e Mildred Hill|-5:.75 -5:.25 -3:1 -5:1 0:1 -1:2 -5:.75 -5:.25 -3:1 -5:1 2:1 0:2|110|bambini
Fra Martino campanaro|tradizionale francese|0:1 2:1 4:1 0:1 0:1 2:1 4:1 0:1 4:1 5:1 7:2 4:1 5:1 7:2|130|bambini
Brilla, brilla la stellina|tradizionale francese|0:1 0:1 7:1 7:1 9:1 9:1 7:2 5:1 5:1 4:1 4:1 2:1 2:1 0:2|120|bambini
London Bridge|tradizionale inglese|7:1.5 9:.5 7:1 5:1 4:1 5:1 7:2 2:1 4:1 5:2 4:1 5:1 7:2|150|bambini
Nella vecchia fattoria|tradizionale americana|0:1 0:1 0:1 -5:1 -3:1 -3:1 -5:2 4:1 4:1 2:1 2:1 0:3|160|bambini
Row, Row, Row Your Boat|tradizionale|0:1.5 0:1.5 0:1 2:.5 4:1.5 4:1 2:.5 4:1 5:.5 7:3|150|bambini
È un bravo ragazzo|tradizionale francese|0:.5 4:1 4:.5 4:.5 2:.5 4:.5 5:1.5 4:1 4:.5 2:1 2:.5 2:.5 0:.5 2:.5 4:1.5 0:1|165|bambini
Jingle Bells|James Lord Pierpont|4:1 4:1 4:2 4:1 4:1 4:2 4:1 7:1 0:1.5 2:.5 4:3|190|natale
Astro del ciel|Franz Xaver Gruber|7:1.5 9:.5 7:1 4:3 7:1.5 9:.5 7:1 4:3 14:2 14:1 11:3 12:2 12:1 7:3|110|natale
Adeste fideles|John Francis Wade|0:1 0:2 -5:1 0:1 2:2 -5:2 4:1 2:1 4:1 5:1 4:2 2:1|120|natale
O Tannenbaum|tradizionale tedesca|-5:1 0:.75 0:.25 0:1.5 2:.5 4:.75 4:.25 4:1.5 4:.5 2:.5 4:.5 5:1 -1:1 2:1 0:1|100|natale
Deck the Halls|tradizionale gallese|7:1.5 5:.5 4:1 2:1 0:1 2:1 4:1 0:1 2:.5 4:.5 5:.5 2:.5 4:1.5 2:.5 0:1 -1:1 0:2|170|natale
Joy to the World|Lowell Mason, da Händel|12:2 11:1.5 9:.5 7:3 5:1 4:2 2:2 0:3|125|natale
We Wish You a Merry Christmas|tradizionale inglese|-5:1 0:1 0:.5 2:.5 0:.5 -1:.5 -3:1 -3:1 -3:1 2:1 2:.5 4:.5 2:.5 0:.5 -1:1 -5:1|170|natale
God Rest Ye Merry, Gentlemen|tradizionale inglese|0:1 0:1 7:1 7:1 5:1 3:1 2:1 0:1 -2:1 0:1 2:1 3:1 5:1 7:3|160|natale`;
export const BRANI = T.split('\n').map(l => { const [t, a, n, v, g] = l.split('|'); return { t, a, v: +v, g, n: n.split(' ').map(x => { const [m, d] = x.split(':'); return [m === 'r' ? null : +m, +d]; }) }; });
