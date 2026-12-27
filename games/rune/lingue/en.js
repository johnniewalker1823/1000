// Inglese: chiave e frase, come in testi.js. Dopo ogni modifica: node tests/lingue.mjs rune
export default `
r.fuoco Fire
r.acqua Water
r.aria Air
r.pietra Stone
r.luce Light
r.radice Root
r.suono Sound
r.togli Take away
r.spingi Push
r.attira Pull
r.ferma Hold
r.specchio Mirror
r.rompi Break
r.raggio Ray
r.muro Wall
r.cerchio Circle
r.pioggia Rain
r.passaggio Passage
r.grande Big
r.lungo Lasting
r.dopo Later
r.due Twice
q.fuoco Brings heat: it lights, melts and boils.
q.acqua Brings water: it falls, flows, puts out fire and lifts what floats.
q.aria Brings wind: it moves light things and carries fire along.
q.pietra Brings a boulder. It also rules iron and gems: everything that is heavy.
q.luce Brings light. It also rules glass and lanterns.
q.radice Makes branches grow from something solid. It also rules wood.
q.suono Sends out a wave: it rings bells and, if it is strong, breaks glass.
q.togli Takes away the thing written after it: without fire there is frost, without stone there is no weight.
q.spingi Pushes away the thing written after it, in the direction you drag your finger.
q.attira Calls the thing written after it towards the point you touch.
q.ferma Holds the thing written after it still for a while, even in mid-air.
q.specchio Whatever arrives here leaves again in the direction you drag your finger.
q.rompi Breaks the thing written after it. Mountain stone resists.
q.raggio The spell starts from your hand and goes straight to the point you touch.
q.muro The spell stretches out in a line, where you drag your finger.
q.cerchio The spell spreads all around the point.
q.pioggia The spell comes down from the ceiling, above the point.
q.passaggio Joins two points: the thing written goes in at the first and comes out at the second.
q.grande Wider and stronger.
q.lungo Lasts three times as long.
q.dopo Waits three seconds, then it happens.
q.due It happens once, and shortly after once more.
n.cosa Thing
n.azione Action
n.forma Shape
n.misura Measure
u.avanti Next
u.libro The book
u.stanze The rooms
u.lab Laboratory
u.nuove New rooms
u.anno Year <n>
u.lezione Lesson: <a>
u.stanza Room: <a>
u.esame Exam: <a>
u.sera The evening
u.scena Go on with the story
u.capito I see
u.ancora Another room
u.altromodo Find another way
u.lascia Leave it for later
u.scrivi Write the runes for me
u.piu More help
u.finito Finish
u.incantesimi Spells
u.modi Ways found: <n>
u.modie Ways found: <n> of <m>
u.resta Spells: <n>
u.livello Level <n>
u.rivedi Live the last night again
u.nessuno The book fills up by itself with what you make happen.
u.salta I'll draw it later
h.1 Draw the runes on the sheet, one at a time, without lifting your finger. Go as slowly as you like: time stops while you draw.
h.2 Then touch the room where you want the spell. If you drag, you choose the direction.
h.3 Runes combine. A thing alone makes it appear, an action changes what happens to it, a shape says where.
h.4 The room follows its own rules: fire walks, water goes down, wind passes where it can.
h.5 There is no single answer. Every room can be solved in at least three ways.
l.guarda Look at the sign, then trace it with your finger.
l.solo Now on your own, on the blank sheet.
l.prova Try it: touch a point in the room.
l.bene Good. The rune is in your book.
e.simile It looks like: <a>.
e.quale Which of the two?
e.piccola The sign is too small. Use the whole sheet.
e.aperta The end must come back to where you started.
e.manca A piece of the sign is missing.
e.troppo There is one loop too many.
e.storta The sign is turned on its side.
e.stretta The sign is too wide and low.
e.larga The sign is too tall and narrow.
e.spigoli The corners must be sharp.
e.inizio Look at the beginning, in red.
e.mezzo Look at the middle part, in red.
e.fine Look at the end, in red.
e.ignota It is a rune you don't know yet.
e.nonvede You can't see that point from where you are.
e.due For the passage, touch the first point and drag to the second.
e.vuoto A shape or a measure alone is not enough: you need a thing or an action.
e.pieno The sheet holds five runes.
e.finiti No spells left. You start again, and what you have understood stays.
e.persa The thing to protect is broken. You start again from the beginning.
e.uguale You have already used this way. The exam asks for another one.
e.vinta The room is solved.
e.vintae Another way! Still missing: <n>.
g.B Light the braziers.
g.Q Bring light to the crystal.
g.N Make the bells ring.
g.R Make the wheel turn.
g.V Make the flower open.
g._ Put a weight on the plate.
g.U Bring the gem to the basket.
g.X Open a way for Ash, the fox.
g.T Fill the basin.
g.S Put out every fire.
g.Y The stone eye opens the door only in the dark.
g.fine Decide what will become of Nevara.
k.B A brazier lights with heat, wherever it comes from. A flame nearby is fine too.
k.Q The crystal wants light: a spell, a lantern, or something burning nearby.
k.N A bell rings with a wave, with a gust of wind, or if something hits it.
k.R The wheel turns with wind, with falling water, or with whatever falls on it.
k.V The flower wants water or light. Or a rune that makes things grow.
k._ Weight is what counts: one boulder is enough, crates go in pairs.
k.U The gem is heavy: it obeys stone, slides on ice and falls if you take away what is under it.
k.X Ash climbs small steps, jumps narrow holes, climbs on branches and crates. She doesn't swim.
k.T The water comes from a rune, from a higher basin or from ice.
k.S Fire dies with water, with frost, or without air.
c.rune Try these runes, in order.
c.dove Touch the golden mark. The room starts from the beginning.
a.tilde Tilde leaves you a crate: touch where you want it.
a.corin Corin counted better than you: you have two more spells.
a.selva Selva holds your wrist: the next sign will have all its strength.
f.acceso Something caught fire.
f.spento A fire went out.
f.gelo The water became ice.
f.disgelo The ice melted.
f.vapore The water became steam.
f.rotto Something broke.
f.crepa The hot stone cracked in the cold.
f.suona A bell rang.
f.cresce Some branches grew.
f.appiglio Branches need something solid to start from.
f.secca The plants dried up.
f.mosso Something moved.
f.lieve Something lost its weight.
f.fermo Something stayed still where it was.
f.specchio One thing turned back.
f.passa Two points were joined.
f.scorre The water changed its way.
f.fiammata A flame ran far away.
f.cenere Only ash{cenere} is left.
f.fiorisce The flower opened.
f.asciuga The water disappeared.
f.caduto Something fell from the rope.
f.porta A door opened.
f.buio Darkness fell.
f.zitto Silence fell.
f.arriva Ash got through.
f.poco There was no room there.
s.braciere The first fire
i.braciere There is already a fire burning. You can make another one, or make that one travel.
s.buca The hole
i.buca A crate can become a step. Even the one at the bottom, if something lifts it.
s.campanile The high bell
i.campanile Ropes burn, and what falls makes noise.
s.scaffale Fire in the library
i.scaffale Look above the fire: that ice is water waiting.
s.ruota The still wheel
i.ruota Something just has to pass through it: air, water or wood.
s.piastra The right weight
i.piastra The boulder hangs from a rope. Or there are two crates.
s.stagno The pond
i.stagno Water that is cold enough can hold a fox.
s.grata Under the grate
i.grata You can't see the brazier from here. But the branches reach it.
s.gemma The gem in the ice
i.gemma The basket is already under the ice. Only the gap in between is missing.
s.cisterna The cistern
i.cisterna Up there is water for everyone, shut behind a door of ice.
s.cortile The courtyard
i.cortile First the plate, then the pool beyond the door. When the door opens, you can see further.
s.murovecchio The old wall
i.murovecchio Bricks don't like going from hot to cold.
s.pozzo The well
i.pozzo Call the gem a little at a time, from one point to the next.
s.gradino The high step
i.gradino A crate or a boulder against the wall, and one step becomes two.
s.giardino The dry garden
i.giardino Above the flower there is a whole winter to melt.
s.parete The rock face
i.parete Where there is a branch, Ash can climb.
s.fosso The ditch
i.fosso Water can be frozen, covered with branches, or held still.
s.cristallo The crystal
i.cristallo The lantern gives light on all sides. You need it on one side only.
s.campanalontana The faraway bell
i.campanalontana Sound goes round corners. Light doesn't.
s.occhio The stone eye
i.occhio First darkness for the eye, then light for the crystal.
s.ponterotto The broken bridge
i.ponterotto The hanging crate and the one on the ground can end up in the water. Frost makes a bridge too.
s.cucine The kitchens
i.cucine One flame can be enough for two jobs, if it passes near the ice.
s.argano The winch
i.argano The wheel at the top opens the door. Make it turn from below or from above.
s.roveto The thorn bush
i.roveto Thorns burn quickly. The fire is already in the room.
s.orologio The clock tower
i.orologio Two ropes, two hanging things, two tasks.
s.mulino The mill of ice
i.mulino Free the wheel, then give it a reason to turn.
s.incendio The greenhouse is burning
i.incendio If you take away the air, the fire can't breathe. Then think of the flower.
s.guardiano The guardian
i.guardiano The eye wants darkness, the crystal wants light. Between them there is a door.
s.granaio The barn
i.granaio Ash jumps down on her own. The wheel and the thorns are up to you.
s.tesoro The treasure hall
i.tesoro Three tasks. One fire can do two of them, if you know where to put it.
s.crepaccio The river in the cave
i.crepaccio It is wide: freeze it in two goes, or bring branches from one bank to the other.
s.cuorebianco The white heart
i.cuorebianco Light passes through ice. Heat doesn't.
s.cancelli The two gates
i.cancelli The first wants a weight, the second a bell. The rope helps.
s.sigillo The seal
i.sigillo On ice the gem slides with very little. The basket is right below.
s.duello Lothar's hall
i.duello Light the crystal, then put out what you find behind the door.
s.valanga The avalanche
i.valanga Ash is waiting on the other side. In between there are stones and ice.
s.casefuoco The houses on the rock
i.casefuoco Two fires to put out and a basin to fill. The ice up there is close to the basin.
s.diploma The test of the three teachers
i.diploma Ring for Elio, make a flower open for Viola, light a fire for Falco.
s.altare The old altar
i.altare The boulder opens the door. Then a hole and a crystal are left.
s.nevara Nevara
i.nevara Bells for sleep, plates for the chain, braziers for fire, the open vault for flight. Or light for the crystal and a flower.
arrivo.1 Pontalto is a stone bridge with six towers. The river runs below, the mountain road runs above.
arrivo.2 You arrive from the mill in the valley with a bag, a blanket and a letter.
arrivo.3 Here magic is written. Those with a steady hand begin. Those without one learn.
arrivo.4 I'm Tilde. My father makes carts. If something breaks, call me first and then the magic.
arrivo.5 Corin. I come from the sea. Nobody told me the school was so high up.
arrivo.6 Selva. In my house we have been drawing runes for eight generations. And at the mill?
arrivo.a At the mill we grind the grain. Yours too.
arrivo.b At the mill there is a wheel that never stops.
arrivo.7 That's enough. Tomorrow we begin with fire, because it's cold.
volpe.1 A grey fox lives in the classroom downstairs. Her name is Ash and she belongs to nobody.
volpe.2 Ash was already crossing the test rooms before I arrived. If there is a safe way, she goes. If not, she waits.
volpe.3 I'm not asking you for the right answer. I'm asking you for an answer that works.
parapetto.1 One night Corin stops in the middle of the bridge. It's windy, and he can't move any more.
parapetto.2 Everyone says don't look down. I have already looked.
parapetto.a You take his hand and count the steps together.
parapetto.b You ask him to tell you about the sea.
parapetto.a1 Forty-two steps. Tomorrow I'll count them without you.
parapetto.b1 At night you can hear the sea even from here, if someone listens.
neve.1 In May, the day after the exam, it snows.
neve.2 The roses were already open. In thirty years I have never seen it.
neve.3 It's just a snowfall.
neve.4 But before she closes the window she looks for a long time at the White Horn, the highest mountain.
secondo.1 I finished my exam in two spells. And you?
secondo.2 The point was to do it, not to count them.
secondo.3 This year stone, the measures and the opposite of everything. Taking away is harder than putting.
campane.1 At midnight the bells ring by themselves. The glasses shake on the table.
campane.2 It isn't the wind. The mountain is moving.
campane.3 I'm going down to look. Are you coming, or will you stay here and shake with the glasses?
campane.a You go down with Selva under the bridge.
campane.b You go and wake the headmistress.
campane.a1 Under the bridge there is a stone as tall as a door, with a rune you have never seen. It is split in two.
campane.a2 This one didn't break. Someone broke it.
campane.b1 Go back to bed. Now.
campane.b2 Later you see her go down with a lantern. When she comes back up, her hands are frozen.
storia.1 In autumn the families of the valley come up. The fields are frozen already in September.
storia.2 It's time you knew. Under the White Horn sleeps Nevara, the winter dragon.
storia.3 Three hundred years ago seven mages put her to sleep with seven stones. The school was built to keep watch.
storia.4 Two stones are already broken. When the seventh breaks, she wakes up.
via.1 From this year on you choose a teacher. The other runes come later, but the first path stays in your hands.
via.a Falco and the forge: breaking, raising walls, pulling.
via.b Viola and the greenhouse: roots, things that stop, rain.
via.c Elio and the tower: light, sound, mirrors.
via.a1 I was a soldier. I learned late that a wall is more useful than a sword.
via.b1 Plants are patient. I am less so. You will learn from them.
via.c1 I haven't seen for twenty years. I teach you light because I remember it well.
ospite.1 In the fourth year a guest arrives in a pale cloak. The teachers stand up.
ospite.2 Lothar. I studied here. My name is still carved under a desk.
ospite.3 He's my brother. The best that Pontalto has ever had.
ospite.4 So far, my sister adds when nobody can hear her.
offerta.1 The teachers teach you to close doors. I can teach you to use what is behind them.
offerta.2 With Nevara's cold, one single mage could stop an army.
offerta.a You accept one lesson.
offerta.b You say no, and talk about it with Selva.
offerta.a1 It's a good lesson. At the end he asks you how many stones the headmistress has counted.
offerta.b1 My brother always asks questions. He asked me too, when I was little, and I answered.
quarta.1 On the night of the exam four more stones break. Lothar's room is empty.
quarta.2 He left his cloak. Inside there is a map of the seven stones. He drew it when he was twelve.
inverno.1 The winter doesn't end. In June the river is still frozen.
inverno.2 Only one stone still holds, the seventh. It's inside the mountain, and Lothar is looking for it.
soccorso.1 Two pieces of news, both bad. The mill in your valley is locked in ice. And the greenhouse is burning.
soccorso.2 In this frost the braziers stay lit day and night. It had to happen.
soccorso.a You run to the mill.
soccorso.b You run to the greenhouse.
dopomulino.1 The wheel starts again. Your mother puts a sack of flour in your arms and only asks if you eat enough.
dopomulino.2 We took care of the greenhouse. Half the roof is left. It's the half I made.
doposerra.1 Thirty years of roses. You saved almost all of them.
doposerra.2 Falco went to the mill. He says your mother fed him three times.
partenza.1 I'm going to get my brother back. I'm not asking anyone to come.
partenza.2 Right, you didn't ask. The sledge is ready.
partenza.3 The mountain is higher than the bridge. Good. That way the bridge will seem low.
salita.1 In the sixth year the school climbs the mountain in groups, with ropes and lanterns.
salita.2 The last runes are for those who can't be in two places: passing, lasting, waiting, repeating.
settima.1 The seventh stone is in a hall of ice. Lothar is already there, and he can't pull his hand away.
settima.2 I wanted her cold. Now it's her who is holding me.
settima.3 If I break the ice, I free him. But the stone will split too.
settima.a You free Lothar.
settima.b You save the stone.
settima.a1 The stone falls in two pieces. Lothar breathes. Under your feet an eye as big as a wheel opens.
settima.b1 The stone will hold for a few more months. The ice takes Lothar's magic, and then lets him go.
settima.b2 He's coming home alive. For today that's enough for me.
sveglia.1 Nevara is awake. She flies in circles above the White Horn, and every circle is a day of snow.
sveglia.2 I could tell you that you are ready. I'll tell you that there is only you.
sveglia.3 First the exams. Whoever goes down to the valley must be able to do everything, even with cold hands.
vigilia.1 On the last evening the four of you are on the bridge. Corin is sitting on the wall, with his legs over the edge.
vigilia.2 I've set up two bells, two braziers and two iron plates. The rest is up to you.
vigilia.3 With the bells she sleeps. With the plates she stays chained. With fire she dies.
vigilia.4 Or we open the vault of ice and let her go.
vigilia.5 There is also the crystal of the seven mages. They wanted to speak to her, and didn't have the courage. They say she liked flowers.
sera.chi Who do you spend the evening with?
tilde.1.1 Tilde is mending a chair that isn't hers.
tilde.1.2 It was making a noise. I couldn't think.
tilde.1.3 My father says a job is finished when it doesn't need you any more. I haven't finished anything yet.
tilde.2.1 Look, a paper bridge. It holds three books.
tilde.2.2 It holds four. At the fifth you both laugh.
tilde.2.3 One day I'll make a real one. Without magic, so it stays up even when I'm asleep.
tilde.3.1 They're offering me a job in the city. I could leave tomorrow.
tilde.3.2 The letter on the table is folded in four, then in eight.
tilde.3.3 I answered that I'm finishing here first. Don't make me change my mind.
tilde.4.1 If it goes wrong, the drawings of the bridge are in my chest.
tilde.4.2 If it goes well, you'll hold them still while I measure.
corin.1.1 Corin is reading by one candle only, so as not to use two.
corin.1.2 There's a book about the tides in the library. It's no use here. I've read it twice.
corin.1.3 If you like, I'll read you a bit. It's boring in the right way.
corin.2.1 I've discovered something. If you freeze water while it falls, the shape of the fall remains.
corin.2.2 He shows you a thread of ice, as thin as a hair.
corin.2.3 It's no use for anything. But I wanted to show it to someone.
corin.3.1 Yesterday I ran across the bridge. Forty-two steps.
corin.3.2 Then he turns red, because nobody saw him.
corin.3.3 Now you know. That's enough for me.
corin.4.1 My mother writes that the harbour is frozen. The boats are still, like in a painting.
corin.4.2 Before, I was afraid of falling. Now I'm afraid for the people below. It's better, I think.
selva.1.1 Selva repeats the same rune twenty times. The twenty-first is just like the others.
selva.1.2 What are you looking at? The hand gets tired before the head. You need to know that.
selva.1.3 If you like, stay. In silence.
selva.2.1 Your water turns to the left. That's wrong.
selva.2.2 She tries it to the left too. Then she tries again.
selva.2.3 It's wrong, but it flows better. Don't tell anyone.
selva.3.1 In every letter my mother asks if I'm still first.
selva.3.2 She never asks if I sleep.
selva.3.3 You share the bread. She leaves you the bigger piece and pretends it's nothing.
selva.4.1 When I was little I copied everything from Lothar. Even the way he held his pen.
selva.4.2 Then I changed hands. It took me a year.
selva.4.3 If I make a mistake tomorrow, tell me. I'll accept it from you.
sonno.t The long sleep
sonno.1 The bells ring for three days. Nevara turns over, sighs and closes her eyes.
sonno.2 Every year, on the longest night, someone from Pontalto goes up to ring them. The first time it's you.
sonno.3 Spring comes in March, as it should.
catena.t The chain
catena.1 The plates go down and the iron closes. Nevara pulls once, then looks at the valley.
catena.2 The snow stops. At night, from deep in the mountain, you can hear breathing.
catena.3 You stay in Pontalto to check the rings. Nobody says it was a mistake. Nobody says it's over.
cuore.t The fire
cuore.1 The two fires meet above her. In the end only warm water is left.
cuore.2 In the valley they sing a song about that night. You never sing it.
cuore.3 The next summer is the driest ever. Winter now has to be made by hand.
volo.t The way north
volo.1 The vault opens. Nevara comes out, as big as a cloud, and doesn't touch a single roof.
volo.2 She flies north, where winter is at home.
volo.3 In Pontalto there is a hole in the mountain, and through it you can see more stars.
patto.t The pact
patto.1 The light enters the crystal and the flower opens. Nevara slowly lowers her head to see it up close.
patto.2 “Nobody has ever brought me one.” Her voice is like snow on the roof.
patto.3 Since then winter comes in December and leaves in March. In return she wants one flower a year.
patto.4 You teach at Pontalto. The first lesson is always outdoors.
guardia.t One winter at a time
guardia.1 The light enters the crystal and the flower opens. Nevara looks, but doesn't trust you yet.
guardia.2 She stays on the White Horn. The snow stops before the houses, and every year someone has to go back and talk to her.
guardia.3 You go. One winter, when you reach the top, you see that she was waiting for you.
ep.tilde1 Tilde builds bridges all over the valley. On each one she leaves a small rune, the first one you ever drew.
ep.tilde0 Tilde builds bridges in the city. She writes now and then.
ep.corin1 Corin lives in the highest tower. He says you can see the sea from there. Once you saw it too.
ep.corin0 Corin went back to the sea. He works in a lighthouse, and stairs don't scare him any more.
ep.selva1 Selva runs the school. You argue every week, always at the same table.
ep.selva0 Selva runs the school. She greets you first, and for her that's a lot.
ep.lothar1 Lothar mends the stones he broke, one a year. Selva brings him lunch.
ep.lothar0 Lothar doesn't draw any more. Sometimes he watches the snow and smiles.
`;
export const voci = `fire=fuoco; water=acqua; air=aria; stone=pietra; light=luce, accendere, leggero; root=radice; sound=suono; push=spingi; pull=attira; hold=tieni fermo; mirror=specchio; break=rompi, si rompono; ray=raggio; wall=muro; circle=cerchio; rain=pioggia; passage=passaggio; big=grande; lasting=che dura; later=dopo, più tardi; twice=due volte; brings=porta; heat=calore; lights=accende; melts=scioglie; boils=fa bollire; falls=cade; flows=scorre; puts=mette (puts out: spegne); lifts=solleva; floats=galleggia; wind=vento; moves=muove; things=cose; carries=porta; along=con sé; boulder=masso; also=anche; rules=governa, regole; iron=ferro; gems=gemme; everything=tutto; heavy=pesante; glass=vetro; lanterns=lanterne; makes=fa; branches=rami; grow=crescere; solid=solido; wood=legno; sends=manda; wave=onda; rings=fa suonare, anelli; bells=campane; strong=forte; breaks=rompe, si rompe; takes=toglie, prende; thing=cosa; written=scritta; frost=gelo; weight=peso; pushes=spinge; direction=direzione; drag=trascinare; finger=dito; calls=chiama; towards=verso; point=punto, il bello; touch=toccare; holds=tiene; while=(un) po’, mentre; even=perfino, anche; mid-air=a mezz’aria; whatever=qualunque cosa; arrives=arriva; leaves=lascia, va via; mountain=montagna; resists=resiste; spell=incantesimo; starts=parte; hand=mano; goes=va; straight=dritto; stretches=si stende; line=linea; spreads=si allarga; ceiling=soffitto; above=sopra; joins=unisce; points=punti; first=primo, prima; second=secondo; wider=più largo; stronger=più forte; lasts=dura; times=volte; long=lungo, a lungo; waits=aspetta; seconds=secondi; happens=succede; once=una volta; shortly=poco; more=di più, altro; action=azione; shape=forma; measure=misura, misurare; next=avanti, prossimo; rooms=stanze; laboratory=laboratorio; new=nuove; lesson=lezione; room=stanza, posto; exam=esame; evening=sera; story=storia; another=un altro; find=trova; way=modo, strada; leave=lasciare, partire; write=scrivi; runes=rune; help=aiuto; finish=finisci; spells=incantesimi; ways=modi; found=trovati; level=livello; live=vivi, vivere; last=ultima; fills=riempie; itself=sé stesso; happen=succedere; draw=disegna; sheet=foglio; lifting=staccare; slowly=piano; like=volere, come, piacere; stops=si ferma; want=vuoi; choose=scegliere; combine=si combinano; alone=da sola; appear=apparire; changes=cambia; says=dice; follows=segue; own=proprie, da solo; walks=cammina; passes=passa; single=solo; answer=risposta; every=ogni; solved=risolta; least=almeno; look=guarda; sign=segno; trace=ripassa; blank=bianco; try=prova; good=bene, buona; rune=runa; looks=guarda, somiglia; which=quale; small=piccolo; use=usa (no use: non serve); whole=tutto, intero; come=venire, torna; started=cominciato; piece=pezzo; missing=manca, mancano; loop=giro; turned=girato, tornata; side=lato; wide=largo; low=basso; tall=alto; narrow=stretto; corners=angoli; sharp=netti; beginning=inizio; red=rosso; middle=mezzo; part=parte; yet=ancora; enough=abbastanza; need=servire; start=cominciare; understood=capito; stays=resta; protect=proteggere; broken=rotto; already=già; used=usato; asks=chiede; braziers=bracieri; bring=porta; crystal=cristallo; ring=suonare; wheel=ruota; turn=girare; flower=fiore; open=aprire, aperto; plate=piastra; gem=gemma; basket=cesto; ash=Cenere; fox=volpe; fill=riempi, riempire; basin=vasca; eye=occhio; opens=apre, si apre; dark=buio; decide=decidi; become=diventare; nevara=Nevara; brazier=braciere; wherever=da qualunque parte; flame=fiamma; nearby=vicina; fine=va bene; wants=vuole; lantern=lanterna; burning=che brucia; bell=campana; gust=colpo (di vento); hits=urta; turns=gira; falling=che cade, cadere; counts=conta; crates=casse; pairs=a due a due; obeys=ubbidisce a; slides=scivola; ice=ghiaccio; climbs=sale; steps=gradini, passi; jumps=salta; holes=buche; swim=nuotare; higher=più alta; dies=muore; these=queste; order=ordine; golden=d’oro; mark=segno; crate=cassa; counted=contato; better=meglio; wrist=polso; strength=forza; caught=preso; became=diventata; melted=sciolto; steam=vapore; broke=rotto, si è rotta; hot=caldo; cracked=spaccata; cold=freddo; rang=ha suonato; some=dei; grew=cresciuti; plants=piante; dried=seccate; moved=spostato; lost=perso; stayed=rimasto; joined=uniti; changed=cambiato; ran=corsa, attraversato di corsa; opened=aperto; disappeared=sparita; fell=caduto, sceso; rope=corda; darkness=buio; silence=silenzio; got=riuscita ad arrivare; through=attraverso; travel=viaggiare; hole=buca; step=gradino; bottom=fondo; high=alta; ropes=corde; burn=bruciano; noise=rumore; library=biblioteca; waiting=che aspetta; pass=passare; right=giusto (all right: va bene); hangs=è appeso; pond=stagno; grate=grata; reach=arrivano a; gap=vuoto; between=fra; cistern=cisterna; shut=chiusa; behind=dietro; courtyard=cortile; pool=pozza; beyond=oltre; further=più lontano; bricks=mattoni; going=andare; well=pozzo, bene; call=chiama; little=poco, piccola; against=contro; becomes=diventa; dry=secco; garden=giardino; winter=inverno; melt=sciogliere; rock=roccia; face=parete; branch=ramo; climb=arrampicarsi; ditch=fosso; frozen=gelato; covered=coperta; held=tenuta; gives=dà; sides=lati; faraway=lontana; round=intorno a; bridge=ponte; hanging=appesa; ground=terra; kitchens=cucine; jobs=lavori; near=vicino; winch=argano; top=cima; below=sotto; thorn=di spine; bush=cespuglio; thorns=spine; quickly=in fretta; clock=orologio; tower=torre; tasks=compiti; mill=mulino; free=libera; reason=ragione; greenhouse=serra; breathe=respirare; think=pensa, credo; guardian=guardiano; barn=granaio; treasure=tesoro; hall=sala; river=fiume; cave=grotta; freeze=gela; bank=riva; other=altra; white=bianco; heart=cuore; gates=cancelli; helps=aiuta; seal=sigillo; very=molto, proprio; lothar's=di Lothar; avalanche=valanga; stones=pietre, sassi; houses=case; fires=fuochi; close=vicino, chiudere; test=prova; teachers=maestri; altar=altare; sleep=sonno, dormire; plates=piastre; chain=catena; vault=volta; flight=volo; pontalto=Pontalto; six=sei; towers=torri; runs=passa, dirige; road=strada; arrive=arrivi; valley=valle; bag=borsa; blanket=coperta; magic=magia; steady=ferma; begin=cominciare; learn=imparare; father=padre; carts=carri; sea=mare; told=detto; school=scuola; drawing=disegnando; eight=otto; generations=generazioni; grind=maciniamo; grain=grano; yours=il tuo; tomorrow=domani; grey=grigia; lives=vive; classroom=aula; downstairs=di sotto; belongs=appartiene; crossing=attraversava; arrived=arrivassi; safe=sicura; asking=chiedo; works=funziona, lavora; windy=ventoso; move=muoversi; any=(più); looked=guardato; count=contare; together=insieme; tell=dire, raccontare; forty-two=quarantadue; hear=sentire; listens=ascolta; day=giorno; snows=nevica; roses=rose; thirty=trenta; seen=visto; snowfall=nevicata; closes=chiude, si chiude; horn=corno; highest=più alta; finished=finito; measures=misure; opposite=contrario; taking=togliere; harder=più difficile; putting=mettere; midnight=mezzanotte; themselves=da sole; glasses=bicchieri; shake=tremare; table=tavolo; moving=si muove; coming=vieni, viene; stay=restare; wake=svegliare; headmistress=direttrice; split=spaccata; bed=letto; hands=mani; autumn=autunno; fields=campi; september=settembre; knew=sapeste; sleeps=dorme; dragon=drago; hundred=cento; ago=fa; seven=sette; mages=maghi; built=costruita; keep=tenere (keep watch: fare la guardia); watch=guardia; seventh=settima; wakes=si sveglia; teacher=maestro; path=strada; forge=fucina; breaking=rompere; raising=alzare; walls=muri; pulling=attirare; roots=radici; stop=fermare, fermarsi; mirrors=specchi; soldier=soldato; learned=imparato; late=tardi; useful=utile; sword=spada; patient=pazienti; less=meno; haven't=non (al passato); twenty=venti; teach=insegnare; remember=ricordo; fourth=quarto; guest=ospite; pale=chiaro; cloak=mantello; stand=si alzano; studied=studiato; carved=inciso; desk=banco; he's=lui è, (sta); brother=fratello; best=migliore; ever=mai; sister=sorella; adds=aggiunge; doors=porte; nevara's=di Nevara; mage=mago; could=potrebbe, potevo; army=esercito; accept=accetti; say=dici, dicono; talk=parlare; questions=domande; asked=chiesto; answered=risposto; empty=vuota; inside=dentro; map=mappa; drew=disegnato; twelve=dodici anni; june=giugno; looking=cercando, guardando; pieces=pezzi; news=notizie; both=tutte e due; bad=brutte; locked=chiuso; lit=accesi; run=corri; mother=madre; sack=sacco; flour=farina; arms=braccia; eat=mangi; took=preso (took care: pensato); care=cura; half=metà; roof=tetto; made=fatto; saved=salvato; almost=quasi; fed=dato da mangiare; sledge=slitta; ready=pronta; seem=sembrare; sixth=sesto; groups=gruppi; places=posti; passing=passare; repeating=ripetere; wanted=volevo, volevano; holding=tenendo; save=salvate; breathes=respira; feet=piedi; few=pochi, qualche; months=mesi; lets=lascia; home=casa; alive=vivo; today=oggi; awake=sveglia; flies=vola; circles=cerchi; snow=neve; exams=esami; whoever=chi; able=capace (essere capace); sitting=seduto; legs=gambe; over=sopra, oltre, finita; edge=bordo; i've=ho; set=montato; rest=resto; chained=legata; speak=parlare; courage=coraggio; liked=piacevano; flowers=fiori; spend=passi; mending=aggiustando; chair=sedia; hers=sua; making=facendo; couldn't=non potevo; job=lavoro; anything=niente; paper=di carta; books=libri; fifth=quinto; laugh=ridete; real=vero; asleep=addormentata; they're=mi stanno; offering=offrendo; city=città; folded=piegata; finishing=finisco; change=cambiare; mind=idea; wrong=male, sbagliato; drawings=disegni; chest=cassa; you'll=tu (futuro); reading=legge; candle=candela; there's=c’è; tides=maree; read=leggere, letto; bit=pezzo; boring=noioso; discovered=scoperto; fall=caduta; remains=resta; shows=mostra; thread=filo; thin=sottile; hair=capello; show=mostrare; yesterday=ieri; across=attraverso; saw=visto; writes=scrive; harbour=porto; boats=barche; painting=quadro; afraid=avere paura; repeats=ripete; same=stessa; twenty-first=ventunesima; others=altre; gets=diventa; tired=stanca; head=testa; tries=prova; share=dividete; bread=pane; bigger=più grande; pretends=fa finta; copied=copiato; pen=penna; mistake=errore; days=giorni; sighs=sospira; eyes=occhi; longest=più lunga; spring=primavera; march=marzo; pulls=tira; deep=fondo; breathing=respirare; check=controllare; meet=si incontrano; warm=calda; sing=cantare; song=canzone; summer=estate; driest=più secca; north=nord; cloud=nuvola; stars=stelle; pact=patto; enters=entra; lowers=abbassa; brought=portato; voice=voce; since=da; december=dicembre; return=cambio; outdoors=all’aperto; trust=fidarsi; builds=costruisce; bridges=ponti; lighthouse=faro; stairs=scale; scare=fanno paura; argue=litigate; greets=saluta; lot=molto; mends=ripara; lunch=pranzo; sometimes=a volte; watches=guarda; smiles=sorride`;
