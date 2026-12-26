// Solo titoli e nomi: nessun testo. I testi li prende il telefono quando servono e restano lì.
const L = t => t.trim().split('\n').flatMap(r => { const [a, x] = r.split(': '); return x.split('; ').map(b => ({ t: b.trim(), a: a.trim() })); });
export const ITA = L(`
Lucio Battisti: La canzone del sole; Il mio canto libero; Ancora tu; Con il nastro rosa; Emozioni; Un'avventura; Acqua azzurra, acqua chiara; I giardini di marzo; E penso a te; Mi ritorni in mente; Fiori rosa, fiori di pesco; Non è Francesca
Fabrizio De André: Bocca di rosa; La guerra di Piero; Il pescatore; La canzone di Marinella; Don Raffaè; Via del Campo; La ballata dell'amore cieco; Fiume Sand Creek
Lucio Dalla: Caruso; L'anno che verrà; Attenti al lupo; 4/3/1943; Futura; Anna e Marco; Piazza Grande; Canzone
Vasco Rossi: Albachiara; Vita spericolata; Sally; Una canzone per te; Siamo solo noi; Bollicine; Senza parole; Un senso; Come nelle favole; Vivere; Rewind
Luciano Ligabue: Certe notti; Balliamo sul mondo; Urlando contro il cielo; Piccola stella senza cielo; Ho messo via; Questa è la mia vita; Il giorno di dolore che uno ha
Franco Battiato: La cura; Centro di gravità permanente; Voglio vederti danzare; Bandiera bianca; Cuccurucucù; E ti vengo a cercare; Prospettiva Nevski
Francesco De Gregori: La donna cannone; Rimmel; Generale; Buonanotte fiorellino; La leva calcistica della classe '68; Viva l'Italia; Titanic
Antonello Venditti: Notte prima degli esami; Roma capoccia; Alta marea; Ricordati di me; Sotto il segno dei pesci; Ci vorrebbe un amico
Claudio Baglioni: Questo piccolo grande amore; Strada facendo; Mille giorni di te e di me; La vita è adesso; E tu; Avrai
Eros Ramazzotti: Più bella cosa; Adesso tu; Se bastasse una canzone; Cose della vita; Terra promessa; Un'altra te
Laura Pausini: La solitudine; Strani amori; Non c'è; Tra te e il mare; Incancellabile
Zucchero: Diamante; Baila morena; Senza una donna; Così celeste; Diavolo in me
Gianna Nannini: Sei nell'anima; Meravigliosa creatura; I maschi; Fotoromanza; Bello e impossibile
Mina: Parole parole; Tintarella di luna; Se telefonando; Grande grande grande; Il cielo in una stanza; Ancora ancora ancora
Adriano Celentano: Azzurro; Il ragazzo della via Gluck; L'emozione non ha voce; 24.000 baci; Pregherò; Soli
Domenico Modugno: Nel blu dipinto di blu; Meraviglioso; Vecchio frack; Piove
Gino Paoli: Sapore di sale; La gatta; Senza fine; Una lunga storia d'amore
Riccardo Cocciante: Margherita; Bella senz'anima; Se stiamo insieme; Cervo a primavera
Renato Zero: I migliori anni della nostra vita; Il cielo; Mi vendo; Triangolo; Cercami
Umberto Tozzi: Gloria; Ti amo; Tu; Gli altri siamo noi; Stella stai
Pooh: Uomini soli; Tanta voglia di lei; Chi fermerà la musica; Pensiero; Dammi solo un minuto; Noi due nel mondo e nell'anima
Ricchi e Poveri: Sarà perché ti amo; Mamma Maria; Che sarà; Se m'innamoro
Matia Bazar: Vacanze romane; Ti sento; Per un'ora d'amore
883: Hanno ucciso l'uomo ragno; Come mai; Sei un mito; Gli anni; Nord sud ovest est; Una canzone d'amore; Nessun rimpianto
Jovanotti: A te; Bella; Ragazzo fortunato; Serenata rap; L'ombelico del mondo; Le tasche piene di sassi; Baciami ancora
Elisa: Luce (tramonti a nord est); Gli ostacoli del cuore; Eppure sentire (Un senso di te); Ti vorrei sollevare
Tiziano Ferro: Perdono; Sere nere; Non me lo so spiegare; Ti scatterò una foto; Il regalo più grande; Alla mia età
Negramaro: Mentre tutto scorre; Estate; Parlami d'amore; Meraviglioso; Solo 3 minuti
Max Pezzali: Il mondo insieme a te; Lo strano percorso; Come deve andare
Cesare Cremonini: Marmellata #25; Logico #1; Poetica; La nuova stella di Broadway; Buon viaggio (Share the love)
Lùnapop: 50 Special; Qualcosa di grande; Vorrei; Un giorno migliore
Rino Gaetano: Ma il cielo è sempre più blu; Gianna; A mano a mano; Aida; Sfiorivano le viole
Paolo Conte: Via con me; Azzurro; Bartali
Pino Daniele: Quando; Napule è; Quanno chiove; Je so' pazzo; Che male c'è
Mia Martini: Almeno tu nell'universo; Piccolo uomo; Minuetto; Gli uomini non cambiano
Loredana Bertè: Sei bellissima; E la luna bussò; Non sono una signora; Il mare d'inverno
Marco Mengoni: L'essenziale; Guerriero; Due vite; Ti ho voluto bene veramente
Giorgia: Come saprei; E poi; Gocce di memoria; Di sole e d'azzurro
Subsonica: Tutti i miei sbagli; Nuova ossessione; Discolabirinto
Afterhours: Quello che non c'è; Bianca; Non è per sempre
Måneskin: Zitti e buoni; Torna a casa; Coraline; Vent'anni
Mahmood: Soldi; Tuta gold; Brividi
Ultimo: I tuoi particolari; Il ballo delle incertezze; Ti dedico il silenzio
Calcutta: Cosa mi manchi a fare; Paracetamolo; Pesto; Oroscopo
Thegiornalisti: Completamente; Riccione; Felicità puttana
Toto Cutugno: L'italiano; Insieme: 1992
Al Bano & Romina Power: Felicità; Ci sarà; Nostalgia canaglia
Raf: Self Control; Cosa resterà degli anni '80; Sei la più bella del mondo; Infinito
Elio e le Storie Tese: La terra dei cachi; Il vitello dai piedi di balsa; Parco Sempione
Samuele Bersani: Giudizi universali; Spaccacuore; Il mostro
Nek: Laura non c'è; Lascia che io sia; Se telefonando; Fatti avanti amore
Irene Grandi: Bruci la città; La tua ragazza sempre; Prima di partire per un lungo viaggio
Carmen Consoli: Amore di plastica; Confusa e felice; Parole di burro
Daniele Silvestri: Salirò; Le cose in comune; La paranza; Argentovivo
Max Gazzè: La favola di Adamo ed Eva; Sotto casa; Cara Valentina; Il solito sesso
Bluvertigo: Altre forme di vita; La crisi; Assenzio
Litfiba: Regina di cuori; Lo spettacolo; El diablo
`);
export const EST = L(`
Queen: Bohemian Rhapsody; Don't Stop Me Now; We Are the Champions; Somebody to Love; I Want to Break Free; Another One Bites the Dust; The Show Must Go On; Radio Ga Ga; Under Pressure
The Beatles: Yesterday; Hey Jude; Let It Be; Here Comes the Sun; Come Together; Eleanor Rigby; Help!; All You Need Is Love; Twist and Shout; Something; Penny Lane
The Rolling Stones: Paint It, Black; (I Can't Get No) Satisfaction; Angie; Sympathy for the Devil; Start Me Up; Ruby Tuesday
Pink Floyd: Wish You Were Here; Another Brick in the Wall, Pt. 2; Comfortably Numb; Time; Money
Led Zeppelin: Stairway to Heaven; Whole Lotta Love; Black Dog; Rock and Roll
David Bowie: Space Oddity; "Heroes"; Life on Mars?; Starman; Let's Dance; Changes
Nirvana: Smells Like Teen Spirit; Come as You Are; Lithium; Heart-Shaped Box; All Apologies
Oasis: Wonderwall; Don't Look Back in Anger; Live Forever; Stop Crying Your Heart Out; Champagne Supernova
Radiohead: Creep; Karma Police; No Surprises; High and Dry; Paranoid Android
Coldplay: Yellow; Fix You; Viva la Vida; The Scientist; Clocks; Paradise
U2: With or Without You; One; Beautiful Day; I Still Haven't Found What I'm Looking For; Sunday Bloody Sunday
Bruce Springsteen: Born to Run; Dancing in the Dark; Streets of Philadelphia; The River; Born in the U.S.A.
Bob Dylan: Blowin' in the Wind; Knockin' on Heaven's Door; Like a Rolling Stone; Mr. Tambourine Man
Simon & Garfunkel: The Sound of Silence; Mrs. Robinson; The Boxer; Bridge over Troubled Water
Leonard Cohen: Hallelujah; Suzanne; Famous Blue Raincoat
Elton John: Your Song; Rocket Man; Tiny Dancer; Goodbye Yellow Brick Road; I'm Still Standing; Candle in the Wind
Michael Jackson: Billie Jean; Beat It; Man in the Mirror; Smooth Criminal; Black or White; Thriller
Madonna: Like a Prayer; Material Girl; Vogue; La isla bonita; Frozen; Hung Up
ABBA: Dancing Queen; Mamma Mia; The Winner Takes It All; Fernando; Waterloo; Money, Money, Money
Bee Gees: Stayin' Alive; How Deep Is Your Love; Night Fever
Eagles: Hotel California; Take It Easy; Desperado
Fleetwood Mac: Dreams; Go Your Own Way; Landslide; Everywhere
The Police: Every Breath You Take; Roxanne; Message in a Bottle; Walking on the Moon
Dire Straits: Sultans of Swing; Money for Nothing; Romeo and Juliet; Brothers in Arms
Guns N' Roses: Sweet Child O' Mine; November Rain; Knockin' on Heaven's Door; Patience
Metallica: Nothing Else Matters; Enter Sandman; The Unforgiven; One
Bon Jovi: Livin' on a Prayer; It's My Life; Wanted Dead or Alive; Always
AC/DC: Highway to Hell; Back in Black; Thunderstruck; You Shook Me All Night Long
R.E.M.: Losing My Religion; Everybody Hurts; Man on the Moon
The Cure: Friday I'm in Love; Boys Don't Cry; Just Like Heaven; Lullaby
Depeche Mode: Enjoy the Silence; Personal Jesus; Just Can't Get Enough
a-ha: Take On Me; Hunting High and Low; The Sun Always Shines on T.V.
Eurythmics: Sweet Dreams (Are Made of This); There Must Be an Angel
Wham!: Last Christmas; Wake Me Up Before You Go-Go
George Michael: Careless Whisper; Faith; Freedom! '90
Whitney Houston: I Will Always Love You; I Wanna Dance with Somebody (Who Loves Me)
Céline Dion: My Heart Will Go On; The Power of Love
Red Hot Chili Peppers: Under the Bridge; Californication; Otherside; Scar Tissue; Can't Stop
Green Day: Basket Case; Boulevard of Broken Dreams; Good Riddance (Time of Your Life); Wake Me Up When September Ends
Linkin Park: In the End; Numb; Crawling; What I've Done
The Cranberries: Zombie; Linger; Dreams; Ode to My Family
Alanis Morissette: Ironic; You Oughta Know; Thank U; Hand in My Pocket
No Doubt: Don't Speak; Just a Girl
Amy Winehouse: Back to Black; Rehab; Valerie; You Know I'm No Good
Adele: Someone Like You; Rolling in the Deep; Hello; Skyfall; Set Fire to the Rain
Ed Sheeran: Shape of You; Perfect; Thinking Out Loud; Photograph; Castle on the Hill
Bruno Mars: Just the Way You Are; Grenade; When I Was Your Man; Locked Out of Heaven
Lady Gaga: Bad Romance; Poker Face; Shallow; Paparazzi; Telephone
Rihanna: Umbrella; Diamonds; We Found Love; Stay
Beyoncé: Halo; Single Ladies (Put a Ring on It); Crazy in Love; If I Were a Boy
Taylor Swift: Love Story; Shake It Off; Blank Space; Anti-Hero; Cruel Summer
Dua Lipa: New Rules; Levitating; Don't Start Now
The Weeknd: Blinding Lights; Starboy; Save Your Tears
Billie Eilish: bad guy; when the party's over; What Was I Made For?; BIRDS OF A FEATHER
Harry Styles: As It Was; Watermelon Sugar; Sign of the Times
Imagine Dragons: Radioactive; Demons; Believer; Bones
Arctic Monkeys: Do I Wanna Know?; 505; I Bet You Look Good on the Dancefloor
The Killers: Mr. Brightside; Somebody Told Me; Human; When You Were Young
Muse: Uprising; Starlight; Time Is Running Out; Supermassive Black Hole
Eminem: Lose Yourself; Stan; The Real Slim Shady; Without Me
Johnny Cash: Hurt; Ring of Fire; I Walk the Line
Elvis Presley: Can't Help Falling in Love; Suspicious Minds; Jailhouse Rock; Always on My Mind
Louis Armstrong: What a Wonderful World
Frank Sinatra: My Way; Fly Me to the Moon; Theme from New York, New York; Strangers in the Night
John Lennon: Imagine; Jealous Guy; Woman
Bob Marley & The Wailers: No Woman, No Cry; Redemption Song; Three Little Birds; Is This Love; Could You Be Loved
Toto: Africa; Hold the Line; Rosanna
Journey: Don't Stop Believin'
Survivor: Eye of the Tiger
Gloria Gaynor: I Will Survive
Tina Turner: The Best; What's Love Got to Do with It
Cyndi Lauper: Time After Time; Girls Just Want to Have Fun; True Colors
Tracy Chapman: Fast Car; Baby Can I Hold You
Manu Chao: Me gustas tú; Clandestino; Desaparecido
Édith Piaf: La vie en rose; Non, je ne regrette rien
Shakira: Hips Don't Lie; Waka Waka (This Time for Africa); La tortura
Avicii: Wake Me Up; Hey Brother; The Nights
Robbie Williams: Angels; Feel; Supreme
James Blunt: You're Beautiful; Goodbye My Lover
Gotye: Somebody That I Used to Know
Evanescence: Bring Me to Life; My Immortal
Blur: Song 2; Girls & Boys; Coffee & TV
Foo Fighters: Everlong; Best of You; The Pretender; Learn to Fly
`);
