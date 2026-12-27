// Inglese: chiave e frase, come in testi.js. Dopo ogni modifica: node tests/lingue.mjs testalta
export default `
n.sami Sami
n.giada Giada
sq.sanrocco San Rocco
sq.montelago Montelago
sq.oratorio Oratorio
sq.aurora Aurora
sq.virtus Virtus Ponte
sq.rocca Rocca
sq.portovento Portovento
sq.valserena Valserena
sq.amici Friends from the little pitch
sq.prova The trial match
pe.nonno Grandpa Elio
pe.mamma Mum, Carla
pe.papa Dad, Renato
pe.irma Irma, the scout
pe.elena Elena, from Montelago
pe.serpieri Serpieri, the agent
u.titolo Head up
u.ragazza Girl
u.ragazzo Boy
u.comincia Start
u.avanti Next
u.rivedi Replay
u.gioca Kick off
u.riprova Again
u.anni <n> years old
u.guarda Watching today
u.quaderno Irma's notebook
u.partita Match
u.allenamento Training
u.alta Lift
u.scatto Sprint
u.proteggi Shield
u.contrasto Tackle
u.minuto Minute <n>
u.riusciti Done right: <n> of <m>
u.vinta Won
u.persa Lost
u.pari Draw
u.ruolo Where you play best
u.altro Another position
u.strada Which road do you take?
u.fine The end
u.basta That's enough
u.ancora Another match
u.aspetto Another look
u.via Tap or draw to begin
u.solo Endless matches
u.come The moves are always new. If you win, the next match is harder and the years go by.
u.scelte Choices
u.corse Runs
u.salta Skip
u.golnoi Meanwhile your team has scored.
u.golloro Meanwhile the others have scored.
u.rigorecontro Penalty for the others, and a goal.
u.ora Now it's up to you.
u.traduci Translate
i.1 It starts at nine, behind the church. It ends at eighteen.
i.2 You step onto the pitch only when it matters. Time slows down while you decide.
i.3 Draw a line from the ball: a pass, or a shot.
i.4 Draw a line anywhere else: your run.
g.passa Start from the ball and draw to someone who is free. The tip is where the ball lands.
g.tira Draw from the ball right into the goal. The further the line goes, the harder the shot.
g.corri Without the ball, draw your run. Get out of the shadow of the player marking you.
g.porta Draw away from the ball to run with it at your feet.
g.scudo Hold your finger on yourself to cover the ball with your body.
g.alta With the Lift button the ball goes over the opponents.
g.giro If the line is curved, the ball bends.
g.difendi Draw where you want to go. Get between the ball and the goal.
g.contrasto Tackle only when the ball leaves the foot. If you miss, you stay on the ground.
g.fg When the pass is played, don't be further forward than the defence. That is offside.
sc.palla You have the ball in midfield.
sc.uscita It's your ball, in front of your own goal. Bring it out.
sc.fascia You have the ball on the wing.
sc.limite You are close to the goal. Shoot or pass?
sc.ricevi A teammate has the ball. Get free.
sc.dietro There is space behind the defence. Go at the right moment.
sc.contro A few of you against a few of them. Quick!
sc.punizione Free kick for you.
sc.rigore Penalty. You and the keeper.
sc.uno One against one. Don't let them get past you.
sc.linea Close the passing lane.
sc.rientro They are running towards your goal. Slow them down!
r.bene Well done.
r.passata The pass got through. Watch the passer's body: it turns to the right place first.
r.gol Goal. It was yours.
r.assist Goal! The good ball was yours.
r.insieme A goal for your team.
r.fg Offside: when the ball was played, you were already past the line.
r.fgm Offside: the player you passed to was already past the line.
r.fgaltri Offside by your team.
r.doppio You covered the ball for too long. Two of them came.
r.tolta They took it from you: the defender was already on you.
r.alto Too high. Too much power.
r.largo Just wide. The harder you shoot, the less precise the shot is.
r.lontano From there it's almost impossible to score. Bring the ball closer.
r.parata Saved. Aim further away from the keeper.
r.murato The shot hit a defender.
r.quasi A real chance, and a save.
r.linea There was an opponent in the way of the pass.
r.corta The pass was too weak.
r.lunga The pass was too long.
r.meglio There was a better choice.
r.libero There was space for number <n>.
r.tirare You could have shot.
r.compagno Your ball was good. Then the team lost it.
r.linealat You took the ball out of play.
r.oltre You were past the line of the defence: a pass to you was offside.
r.nascosto You were behind the player marking you: nobody could pass to you.
r.sfuma The move is over. Too much time.
r.lento You waited too long and the defence came back.
r.fallo Your foul. The ball wasn't there.
r.fallosu Foul on you. Free kick.
r.saltato The tackle came late and the opponent got away.
r.presto You decided too early which way to go.
r.subito A goal for the others. Look where the space opened up.
r.letto You read the pass and the ball is yours.
r.vinto Tackle won.
r.squadra You closed the space and the team won the ball back.
r.uscita Out of trouble, by playing.
r.occasione A fine chance, and it began with you.
r.avanti The team moved forward thanks to you.
r.salvo No goal. You made the others lose time.
q.scelte3 Sees who is free before the others do.
q.scelte2 Sometimes passes to the nearest player, not to the free one.
q.scelte1 Looks at the ball. Needs to look at the pitch.
q.corse3 Moves at the right moment.
q.corse2 Sometimes moves, sometimes waits.
q.corse1 Without the ball, stays behind the marker.
q.difesa3 Knows how to wait in defence.
q.difesa2 Runs well in defence, but decides late.
q.difesa1 Dives in too early in defence.
q.fg Goes too early: offside.
q.gol Scored, but that's not what I write down.
x.cerca <a> often looks for you with the ball.
x.ignora <a> hardly ever passes to you.
x.grida Dad is shouting: you have less time to think.
x.fiducia Your coach trusts you: you play more.
x.panca Today you play very little.
x.stanco You slept badly: you run a bit less.
x.male Your knee hurts: you run less.
x.piccolo The others are taller and stronger. Use the space.
x.grande For now you are stronger than the others. It won't last.
x.nonno Grandpa is in his place. You think more calmly.
reg.7 Seven against seven, three periods. There is no offside.
reg.9 Nine against nine, three periods. Offside counts only near the penalty area.
reg.11 Eleven against eleven, on a big pitch. Offside counts from the halfway line.
reg.fonte Youth rules of the Italian football federation, 2025/26 season.
y.9 A little pitch, a ball, the summer.
y.10 A real shirt, a number, a coach who never says “well done”.
y.11 The pitch is bigger. So are the voices behind the fence.
y.12 Someone with a notebook has started to watch you.
y.13 Over the summer everyone has changed. Last year's shoes don't fit any more.
y.14 Now it's serious. And sometimes you stay on the bench.
y.15 Buses, books, a bag. The days are short.
y.16 There are new people at the gate of the pitch.
y.17 Everyone is talking about a list.
y.18 The last year in the youth team. Then you choose.
a.dosare.t The right strength
a.dosare Pass the ball to someone who is moving. The length of the line is the strength.
a.muro.t The wall
a.muro Hold your finger on yourself and cover the ball. When help arrives, pass.
a.triangolo.t The one-two
a.triangolo Pass, then run behind the opponent: the ball comes back.
a.smarca.t Getting free
a.smarca The marker is covering you. Draw a run to get out of the shadow.
a.lancio.t The long ball
a.lancio Tap Lift and send the ball behind the defence, where your teammate is arriving.
a.giro.t The curve
a.giro Draw a curved line: the ball goes past the wall and comes back in.
a.leggi.t Reading the game
a.leggi The player with the ball turns before passing. Look, and cut off the pass.
a.spazio.t Attacking the space
a.spazio Go when the ball goes. A moment earlier is offside.
a.tre.t Three against two
a.tre Take the ball towards a defender. When the defender comes to you, pass to the free player.
a.mira.t Aiming
a.mira Shoot where the keeper can't reach. You don't need to shoot hard.
a.fine3 Now you can do it. Try it in a match.
a.fine2 It works sometimes. In a match it will be harder.
a.fine1 It doesn't work today. It happens to everyone: you have seen it, and that stays with you.
a.sblocca.lancio From today you can lift the ball in matches.
a.sblocca.giro From today you can bend the ball in matches.
ru.difesa Defence
ru.mezzo Midfield
ru.fascia Wing
ru.punta Attack
ru.difesa.d You read the others' passes before they are played.
ru.mezzo.d You see the whole pitch. The team plays through you.
ru.fascia.d On the wing you always find a bit of space.
ru.punta.d In front of the goal you are in no hurry.
ru.dice Your coach looks at three years of notes and says: “This is your place.”
e.campetto Summer, the little pitch behind the church. <a> has a ball that is a bit flat and looks at you: “Are you playing?”
e.campetto.1 “Yes. Pass!”
e.campetto.2 I ask Grandpa to come and watch too.
e.campetto.r1 You play until evening. From today, <a> looks for you on the pitch.
e.campetto.r2 Grandpa Elio opens his chair in the corner. He will never change place.
e.compagno In the parish team there is Nico, who always loses the ball. Nobody passes to him any more.
e.compagno.1 I pass to him.
e.compagno.2 I do what the others do.
e.compagno.3 I watch where he stands on the pitch.
e.compagno.r1 Nico loses it twice. The third time he keeps it, and laughs.
e.compagno.r2 Nico doesn't come any more. <a> doesn't talk to you for a day.
e.compagno.r3 Nico is always free, because nobody watches him. That's where the space is.
e.barsotti Barsotti, the coach, stops the training. “You're looking at the ball. The ball won't run away. Head up!”
e.barsotti.1 I lift my head and try again.
e.barsotti.2 I laugh with <a>.
e.barsotti.r1 Barsotti says nothing. With him, that's a good sign.
e.barsotti.r2 Two laps of the pitch, together. <a> is still laughing. Barsotti isn't.
e.compiti Tomorrow there is a maths test. <a> is already at the little pitch.
e.compiti.1 First I study.
e.compiti.2 I go to the little pitch.
e.compiti.r1 You get there when it's almost dark and play for ten minutes. The test goes well.
e.compiti.r2 A lovely evening. The test, not so much.
e.rete Dad shouts from behind the fence: “Shoot! Run! Pass!” All three things at once.
e.rete.1 “Dad, when you shout I can't think.”
e.rete.2 I say nothing.
e.rete.3 I talk to Grandpa about it.
e.rete.r1 Dad is hurt. Then he thinks about it. The next Sunday he keeps his hands in his pockets and his mouth shut.
e.rete.r2 Dad shouts the next Sunday too. On the pitch you have less time to think.
e.rete.r3 Grandpa Elio takes Dad by the arm. Now they watch the match from the same corner, in silence.
e.errore <a> misses a penalty in the last minute. In the changing room nobody speaks.
e.errore.1 I sit down close by.
e.errore.2 “I should have taken it.”
e.errore.3 I ask Barsotti how to take one.
e.errore.r1 You stay there until the changing room is empty. Then <a> says: “I'll take the next one too.”
e.errore.r2 <a> picks up <his|her> bag and leaves. For many Sundays <he|she> doesn't pass to you.
e.errore.r3 “You look at the keeper, not at the ball,” says Barsotti. <a> listens from the door.
e.valenti The match is over. Valenti, Montelago's number ten, stops you: “You see the game. Pity about the team.”
e.valenti.1 “See you next year.”
e.valenti.2 I go back to my team without answering.
e.valenti.r1 Valenti laughs and shakes your hand. Now you have a name to beat.
e.valenti.r2 <a> heard everything and gives you a pat on the shoulder.
e.provino Elena Riva, from Montelago, invites you and <a> to a trial. There are few places.
e.provino.1 We go together.
e.provino.2 “Everyone for themselves.”
e.provino.r1 On the bus <a> counts the traffic lights so as not to think. You count them too.
e.provino.r2 The same bus, two seats far apart.
e.esito The phone call comes at dinner: Montelago wants you. At <a>'s house the phone didn't ring.
e.esito.1 I go to Montelago.
e.esito.2 I stay at San Rocco.
e.esito.r1 You change shirt and bus. <a> waves to you, from far away.
e.esito.r2 Elena Riva says: “We'll meet again.” Barsotti gives you a new shirt, without a word.
e.esitono Elena Riva phones at dinner: “Not this year.” It's a no for <a> too.
e.esitono.1 I ask what I have to improve.
e.esitono.2 I go back to the little pitch with <a>.
e.esitono.r1 “Look before you receive the ball,” says Elena. You write it on a sheet of paper, over your bed.
e.esitono.r2 You play until evening, as you did at nine. This will pass too.
e.corpo At thirteen the others have grown tall. You haven't yet. In tackles you end up on the ground.
e.corpog At thirteen you are taller than everyone. You win every tackle. But the others are growing.
e.corpo.1 I look more and give the ball away sooner.
e.corpo.2 I talk about it with my coach.
e.corpo.3 I lift weights in secret.
e.corpo.r1 You learn to pass a moment before they arrive. If they can't touch you, they can't stop you.
e.corpo.r2 “The body comes when it wants. The head is what you can train.”
e.corpo.r3 After a month your knee hurts. Weights don't make you grow sooner.
e.casa Mum has worked all night at the hospital and still takes you to the pitch. She falls asleep in the car.
e.casa.1 After the match, I cook.
e.casa.2 I ask her to arrive earlier next time.
e.casa.r1 The pasta is overcooked. Mum eats all of it.
e.casa.r2 Mum says yes. She will sleep an hour less.
e.panchina Third Sunday on the bench. In your place there is someone a year older.
e.panchina.1 I watch the match and take notes.
e.panchina.2 I complain.
e.panchina.3 I help whoever goes on.
e.panchina.r1 From outside you see everything. After ten minutes you know where the space opens up.
e.panchina.r2 The next Sunday you play even less.
e.panchina.r3 You say two words to the player going on: “They're slow on the left.” The goal comes from there.
e.scuola Mrs Marchi, your teacher, stops you in the corridor: “You sleep at your desk. This won't do.”
e.scuola.1 I ask for help to catch up.
e.scuola.2 “Football is what matters now.”
e.scuola.r1 Two afternoons a week in the library. Marchi stays too, with a book.
e.scuola.r2 You study at night, at the last moment. You get to the pitch already tired.
e.ginocchio In training you feel a strong pain in your knee. Nobody saw anything.
e.ginocchio.1 I tell them at once.
e.ginocchio.2 I keep playing.
e.ginocchio.r1 Four weeks without a ball. Then you come back, and the knee is fine.
e.ginocchio.r2 You play all the same. Every Sunday the knee hurts a little more.
e.nonno The chair in the corner is empty. Grandpa Elio is in hospital for a few days.
e.nonno.1 I go to him and tell him about the match.
e.nonno.2 I go to training.
e.nonno.r1 You draw the move on a sheet of paper. He moves a cross: “You had space here.”
e.nonno.r2 Grandpa comes back after a month. He only asks: “Did you look before passing?”
e.serpieri A kind gentleman is waiting at the gate. “Serpieri, agent. You sign, I'll take care of the rest.”
e.serpieri.1 I take his number.
e.serpieri.2 I talk about it at home.
e.serpieri.3 “Which match of mine did you see?”
e.serpieri.r1 Serpieri calls every week. He is always kind, and always in a hurry.
e.serpieri.r2 Dad reads the contract twice. “If it's a good thing, it can wait.”
e.serpieri.r3 Serpieri thinks for a while. He hasn't seen any.
e.fascia From today the captain's armband is yours. In the changing room everyone is waiting for a word.
e.fascia.1 First I talk to those who play less.
e.fascia.2 “Let's do what we have practised.”
e.fascia.r1 That Sunday, those who play less shout louder than anyone from the bench.
e.fascia.r2 A minute of silence, then onto the pitch. Nobody is afraid.
e.lista The list for the regional team arrives. Your name is on it.
e.lista.1 I call <a> at once.
e.lista.2 I call Valenti.
e.lista.r1 “I knew it from the first day at the little pitch,” says <a>.
e.lista.r2 Valenti is there too. “This time on the same side,” <he|she> says.
e.listano The list for the regional team arrives. You read it twice. Your name isn't on it.
e.listano.1 I go and watch the match all the same.
e.listano.2 I spend the evening with my family.
e.listano.r1 From the stand you understand what they have that you don't: they look before they receive.
e.listano.r2 Dad cooks, Mum laughs. Nobody talks about football, and that's fine.
e.maturita Three tests in one week, and on Sunday the most important match of the year.
e.maturita.1 I skip one training session and study.
e.maturita.2 I study on the bus.
e.maturita.r1 All three tests go well. Someone in the team isn't happy.
e.maturita.r2 You learn history between one stop and the next. Something stays.
e.ultima Eighteen. Tomorrow is the last match with this shirt.
e.ultima.1 I go to the little pitch with <a>, like back then.
e.ultima.2 I go and see Grandpa.
e.ultima.r1 The ball is still flat. The little pitch looks small now.
e.ultima.r2 Grandpa gets his chair ready. “Head up,” he says. And that's all.
f.dopo Your last match is over. These are the roads you have opened, match after match.
f.prima The first team
f.prima.1 A locker with your name, among people you used to watch on television.
f.prima.2 You go on ten minutes before the end. Your first ball is a simple pass, to someone free.
f.prima.3 In a corner of the stand, someone has brought a chair from home.
f.provincia A small-town team
f.provincia.1 A small contract, a small stadium, three hundred people who know your name.
f.provincia.2 In the morning you train, in the evening you eat with the team. It's a job, and it's yours.
f.provincia.3 On Mondays the baker explains what you did wrong. Sometimes he is right.
f.studio Study and football
f.studio.1 University in the morning, the pitch in the evening. Marchi helped you choose.
f.studio.2 On Sundays you play with a team that loses often and laughs a lot.
f.studio.3 Sometimes, during a lesson, you see the space between two desks. Your head is still up.
f.piccoli The little ones
f.piccoli.1 Barsotti leaves you his whistle and twenty children of seven.
f.piccoli.2 They all run after the ball together. You wait, then you say two words: “Head up.”
f.piccoli.3 The first to stop and look is the one who always lost the ball.
f.quaderno The notebook
f.quaderno.1 Irma gives you an empty notebook. “You see things. Write them down.”
f.quaderno.2 A different pitch every Sunday. You don't write down the goals: you write down who looks first.
f.quaderno.3 One day, on a muddy pitch, you stop in front of a child nobody notices.
f.campetto The little pitch
f.campetto.1 You stop playing on Sundays. It isn't bad news: it's Tuesday, and there are ten of you.
f.campetto.2 <a> brings the ball, you bring the lights. The losers buy the drinks.
f.campetto.3 Nobody watches, nobody writes. That's where you play the most beautiful pass of your life.
f.mani The hands
f.mani.1 Your knee says enough, and this time you listen to it.
f.mani.2 You study to treat people who get hurt. You know what to say, because you have been there.
f.mani.3 “How long?” asks a girl of fifteen. You tell her the truth, and she plays again.
f.valigie The suitcases
f.valigie.1 Serpieri has found a team far away, in a country whose language you don't know.
f.valigie.2 The first word you learn is “pass”. The second is “thank you”.
f.valigie.3 It isn't the team he had promised you. But the pitch is the same size, and you can see all of it.
f.come How you played, from nine to eighteen
`;
export const voci = `afraid=(che ha) paura; afternoons=pomeriggi; against=contro; aim=mira; almost=quasi; already=già; among=tra; another=un altro; answering=rispondere, rispondendo; any=più, nessuno; anything=niente; anywhere=in qualsiasi posto; apart=lontani; area=area; arm=braccio; arrive=arrivano, arrivare; arrives=arriva; arriving=che arriva; asks=chiede; asleep=(falls asleep) si addormenta; attack=attacco; bad=cattiva; badly=male, poco; bag=borsa; baker=panettiere; ball=palla; beat=battere; beautiful=bellissimo; bed=letto; began=è nata, è cominciata; begin=cominciare; behind=dietro; bench=panchina; bend=far girare, dare effetto; bends=gira; best=migliore; better=migliore; between=fra; big=grande; bigger=più grande; bit=un po’; body=corpo; books=libri; boy=ragazzo; bring=porta; brings=porta; brought=ha portato; bus=autobus; buses=autobus; button=tasto; buy=comprano, offrono; call=chiamata, chiamo; calls=telefona; calmly=con calma; captain's=del capitano; car=macchina; care=(take care of) pensare a; carla=Carla; catch=(catch up) recuperare; chair=sedia; chance=occasione; change=cambiare; changed=cambiati; changing=(changing room) spogliatoio; child=bambino; children=bambini; choice=scelta; choices=scelte; choose=scegliere; church=chiesa; close=vicino, chiudi; closed=hai chiuso; closer=più vicino; coach=chi allena; come=venire, viene; complain=protestare; contract=contratto; cook=cucino; cooks=cucina; corner=angolo; corridor=corridoio; could=potevi, poteva; count=conti; country=Paese; counts=vale, conta; cover=coprire; covered=hai coperto; covering=che copre; cross=croce; curve=curva; curved=curva; cut=(cut off) taglia; dad=papà; dark=buio; day=giorno; days=giorni; decide=decidere; decided=deciso, ho deciso; decides=decide; desk=banco; desks=banchi; different=diverso; dinner=cena; dives=(dives in) si butta; done=fatto, (well done: bravo); draw=pari, disegnare, tracciare; drinks=da bere; during=durante; earlier=prima; early=presto; eat=mangiare; eats=mangia; eighteen=diciotto; elena=Elena; eleven=undici; else=altro; empty=vuota; ends=finisce; enough=abbastanza; even=perfino, ancora; evening=sera; ever=mai; every=ogni; everything=tutto; explains=spiega; falls=(falls asleep) si addormenta; feel=senti; feet=piedi; few=poche; fifteen=quindici; find=trovare; fine=bella, a posto; finger=dito; first=prima; fit=entrano; flat=sgonfio; foot=piede; football=calcio; forward=avanti; found=ho trovato, trovato; free=libero, (free kick: punizione); friends=amici; further=più lontano; game=gioco; gate=cancello; gentleman=signore; gets=(gets ready) prepara; getting=diventare; girl=ragazza, bambina; gives=dà, regala; goal=porta, gol; goes=va; going=che va; good=buono; got=(got through) è passato, (got away) è andato via; grandpa=nonno; ground=terra; grow=crescere; growing=crescendo; grown=diventati; halfway=(halfway line) linea di metà campo; hand=mano; hands=mani; happens=succede; happy=contento; hard=forte; harder=più difficile, più forte; hardly=(hardly ever) quasi mai; hasn't=non ha; haven't=non hai; head=testa; heard=sentito; help=aiuto, aiutare; helped=aiutato; high=alto; history=storia; hit=ha colpito; hold=tieni; home=casa; hospital=ospedale; hour=ora; hundred=cento; hurry=fretta; hurt=ci resta male, si fa male; hurts=fa male; important=importante; impossible=impossibile; invites=invita; irma=Irma; italian=italiano; job=lavoro; keep=(keep playing) continuare; keeper=portiere; keeps=tiene; kick=(kick off) calcio d’inizio, (free kick) punizione; kind=gentile; knee=ginocchio; knew=sapevo; knows=sa; lands=arriva; language=lingua; last=durare, ultimo; late=tardi; laugh=ridere; laughing=che ride; laughs=ride; learn=imparare; leaves=si stacca, lascia, va via; length=lunghezza; less=meno; lesson=lezione; library=biblioteca; life=vita; lift=alzare, Alta; lights=luci, (traffic lights) semafori; like=come; line=linea; list=lista; listen=ascoltare; listens=ascolta; little=piccolo, (a little: un po’); locker=armadietto; long=lungo; look=guardare, aspetto; looking=guardando; looks=guarda; lose=perdere; loses=perde; lost=persa, ha perso; lot=(a lot) molto; louder=più forte; lovely=bella; made=fatto; match=partita; matches=partite; maths=Matematica; matters=conta; meet=incontrarci; mine=mio; minute=minuto; minutes=minuti; miss=sbagli; misses=sbaglia; moment=momento; mondays=lunedì; month=mese; more=più; morning=mattina; most=più; mouth=bocca; move=azione, muoversi; moved=è andata; moves=azioni, si muove; moving=che si muove; mrs=la professoressa; much=molto; mum=mamma; near=vicino a; nearest=più vicino; need=(don't need) non serve; needs=deve; new=nuova; news=notizie; next=accanto; nico=Nico; nine=nove; notebook=quaderno; notes=appunti; notices=si accorge; number=numero; off=via, (kick off: calcio d’inizio); often=spesso; older=maggiore; once=una volta; ones=(the little ones) i piccoli; onto=su, in; opened=si è aperto, hai aperto; opens=apre, si apre; opponent=avversario; others=altri; outside=da fuori; over=sopra, finita; own=proprio; paper=carta; pass=passaggio, passare; passed=hai passato, passato; passes=passa, passaggi; passing=del passaggio, passare; past=oltre; pasta=pasta; pat=pacca; phone=telefono; phones=telefoni; picks=(picks up) prende; pitch=campo (da gioco); pity=peccato; place=posto; places=posti; play=giochi, giocare; played=giocato, (the pass is played: parte il passaggio); player=giocatore; playing=giocando, giocare, (are you playing?: giochi?); plays=gioca, suona; pockets=tasche; position=posizione; power=forza; practised=provato; precise=preciso; promised=promesso; quick=veloce, in fretta; reach=arrivare, raggiungere; read=hai letto, leggi; reading=leggere; reads=legge; ready=pronto, (gets ready) prepara; real=vero; receive=ricevere; renato=Renato; rest=resto; right=giusto; ring=ha suonato; road=strada; roads=strade; room=(changing room) spogliatoio; rules=regole; run=corsa, correre; running=che corrono; runs=corse, corre; same=stessa; save=parata; saved=parata; saw=ha visto; say=dire; says=dice; scored=ha segnato, hanno segnato; season=stagione; seats=posti; second=seconda; secret=(in secret) di nascosto; seen=visto; sees=vede; send=mandare; serious=sul serio; seven=sette; shadow=ombra; shakes=(shakes your hand) ti dà la mano; sheet=foglio; shield=proteggere; shirt=maglia; shoes=scarpe; shoot=tira, tirare; short=corti; shot=tiro, (could have shot) tirare; shoulder=spalla; shout=gridano; shouting=grida; shouts=grida; shut=chiusa; side=parte; sign=segno, firma; silence=silenzio; simple=semplice; sit=(sit down) sedersi; size=misura; skip=saltare, salti, saltate; sleep=dormire; slept=hai dormito; slow=lenti, (slow down) rallentare; small=piccolo; sometimes=a volte; sooner=prima; space=posto, spazio; speaks=parla; spend=passo; stand=tribuna; stands=sta, si mette; start=cominciare; started=ha cominciato; starts=comincia; stay=resti; stays=resta; step=entrare, passo; stop=fermare, smetti; stops=ferma, ti ferma; strength=forza; strong=forte; stronger=più forti, più forte; study=studiare, studio; suitcases=valigie; summer=estate; sunday=domenica; sundays=domenica; taken=(taken it) tirarlo; takes=prende; talk=parlare; talking=parlando; talks=parla; tall=alti; taller=più alti; tap=toccare; teacher=professoressa; team=squadra; tell=dico, dire, racconto; ten=dieci; test=verifica; tests=verifiche; thanks=grazie; themselves=sé stessi, da sole; these=questi; they're=sono; thing=cosa; things=cose; think=pensare; thinks=pensa; third=terza; thirteen=tredici; through=attraverso; tip=punta; tired=stanco, stanca; today=oggi; together=insieme; tomorrow=domani; took=hanno tolto, hai portato; touch=tocca, toccare; towards=verso; traffic=(traffic lights) semafori; train=allenare; training=allenamento; translate=traduci; treat=curare; trial=prova, provino; trouble=guai; trusts=si fida, si fida di; truth=verità; try=provare; tuesday=martedì; turns=si gira; twenty=venti; twice=due volte; understand=capire; university=università; until=fino a; use=usa; used=(used to) una volta (guardavi); very=molto; voices=voci; wait=aspettare; waited=hai aspettato; waiting=che aspetta; waits=aspetta; wall=muro, barriera; want=vuoi, vuole; wants=vuole; wasn't=non era; watch=guarda, guardare; watches=guarda; watching=che guarda, guarda; waves=saluta con la mano; way=strada, (in the way) in mezzo; we'll=noi (futuro); weak=debole; weights=pesi; well=bene; which=quale; while=mentre, (for a while: un po’); whistle=fischietto; whoever=chi; whole=intero; whose=di chi; wide=fuori (di poco); win=vincere; wing=ala; won't=non (futuro); won=vinta, ha vinto; word=parola; words=parole; work=funziona; worked=ha lavorato; works=funziona, riesce; write=scrivere; writes=scrive; wrong=sbagliato; year's=dell’anno; yes=sì; yet=ancora; yours=tuo, tua; yourself=te; youth=giovanile; sami=Sami; giada=Giada; san=San (nome della squadra); rocco=Rocco; montelago=Montelago (una squadra); oratorio=Oratorio (una squadra); aurora=Aurora (una squadra); virtus=Virtus; ponte=Ponte; rocca=Rocca (una squadra); portovento=Portovento (una squadra); valserena=Valserena (una squadra); elio=Elio; scout=chi osserva i giocatori; serpieri=Serpieri; agent=procuratore; replay=rivedere; irma's=di Irma; sprint=scatto; tackle=contrasto; endless=senza fine; slows=(slows down) rallenta; marking=che marca; opponents=avversari; defence=difesa; offside=fuorigioco; midfield=centrocampo; teammate=compagno di squadra; penalty=rigore, (penalty area: area di rigore); lane=linea (del passaggio); passer's=di chi passa; defender=chi difende; score=segnare; foul=fallo; marker=chi marca; periods=tempi; federation=federazione; fence=rete, recinto; one-two=triangolo (dare e ricevere); attacking=attaccare; aiming=mirare; others'=degli altri; parish=della parrocchia; barsotti=Barsotti; laps=giri di campo; valenti=Valenti; montelago's=del Montelago; riva=Riva; improve=migliorare; tackles=contrasti; overcooked=cotta troppo; marchi=Marchi; pain=dolore; armband=fascia (al braccio); regional=della regione; session=seduta (di allenamento); television=televisione; small-town=di provincia; stadium=stadio; goals=gol; muddy=pieno di fango; losers=chi perde; period=tempo; someone=qualcuno; been=stato, (you have been there) l’hai vissuto; up=su, (head up) alta; out=fuori; back=indietro, di nuovo; down=giù; left=sinistra; that's=quello è; make=fanno; get=(get free) liberati, (get out) esci, arrivi; put=metti; go=vai, vado; time=tempo, volta; you're=tu sei, stai; i'll=io (futuro); may=può; will=(futuro); end=fine; front=davanti; on=su, addosso; don't=non; can't=non riesco, non può; let=lascia; let's=(facciamo); have=hai, avere; would=(condizionale); should=(I should have) dovevo; know=sai, sanno; of=di; meanwhile=intanto`;
