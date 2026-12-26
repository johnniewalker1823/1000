// Le frasi di storia nelle altre lingue: la frase italiana è la chiave (js/lingue.js). Dopo ogni modifica: node tests/lingue.mjs suoceri
export const voci = {
  en: `grandpa=nonno; grandma=nonna; radu=Radu; mircea=Mircea; dragos=Dragos; ileana=Ileana; renato=Renato; carla=Carla; pina=Pina; livia=Livia; marco=Marco; marco's=di Marco; jam=marmellata; us=ci; what's=che c’è`,
  de: `radu=Radu; mircea=Mircea; dragos=Dragos; ileana=Ileana; renato=Renato; carla=Carla; pina=Pina; livia=Livia; marco=Marco`,
  ru: `раду=Radu; мирча=Mircea; драгош=Dragos; драгоше=Dragos; илеана=Ileana; илеаны=Ileana; ренато=Renato; карла=Carla; пина=Pina; ливия=Livia; марко=Marco; года=(del)l’anno; такой=così`,
  zh: `o=O`,
};
// restano in italiano: regole e pulsanti di servizio (il controllo mette «Corvara» al posto di ogni pezzo variabile)
export const fuori = [
  "Chi ti è vicino dimentica l’ultima ora. Poi si perde per casa.",
  "Va via la luce: nessuno vede. Poi qualcuno cerca i fusibili in cantina.",
  "Tutti i parenti in soffitta. Poi tornano, offesi e assetati.",
  "Il tuo fidanzato racconta una barzelletta: restano ad ascoltare. Ma se ridono, Dragos si emoziona.",
  "Corvara Corvara."
];
export default `
Nonno Radu
  en Grandpa Radu
  de Opa Radu
  ru Де́душка{nonno} Ра́ду
  zh 拉杜{Radu|Lādù} 爷爷{nonno}
Zia Mircea
  en Aunt{zia} Mircea
  de Tante{zia} Mircea
  ru Тётя{zia} Ми́рча
  zh 米尔恰{Mircea|Mǐ'ěrqià} 阿姨{zia}
Cugino Dragos
  en Cousin{cugino} Dragos
  de Vetter{cugino} Dragos
  ru Кузе́н{cugino} Дра́гош
  zh 表哥{cugino|biǎogē} 德拉戈{Dragos|Délāgē}
Mamma Ileana
  en Mum{mamma} Ileana
  de Mama{mamma} Ileana
  ru Ма́ма{mamma} Илеа́на
  zh 妈妈{mamma} 伊莲娜{Ileana|Yīliánnà}
Renato
  en Renato
  de Renato
  ru Рена́то
  zh 雷纳托{Renato|Léinàtuō}
Carla
  en Carla
  de Carla
  ru Ка́рла
  zh 卡拉{Carla|Kǎlā}
Nonna Pina
  en Grandma Pina
  de Oma Pina
  ru Ба́бушка{nonna} Пи́на
  zh 皮娜{Pina|Pínà} 奶奶{nonna}
Livia
  en Livia
  de Livia
  ru Ли́вия
  zh 莉维娅{Livia|Lìwéiyà}
Marco
  en Marco
  de Marco
  ru Ма́рко
  zh 马可{Marco|Mǎkě}
Suonano alla porta. I genitori di Marco, in anticipo.
  en The doorbell{campanello} rings{suona}. Marco's parents{genitori}, early{in anticipo}.
  de Es klingelt{suonano}. Marcos{di Marco} Eltern{genitori}, zu früh{presto}.
  ru Звоня́т{suonano} в{a} дверь. Роди́тели{genitori} Ма́рко, ра́ньше{in anticipo} вре́мени{tempo}.
  zh 有 人 按{premere} 门铃{campanello|ménlíng}。 是 马可{Marco|Mǎkě} 的 父母{genitori}， 来 早{presto} 了。
Nonno Radu fissa il collo di chi gli sta vicino.
  en Grandpa Radu is staring{fissa} at somebody's{di qualcuno} neck{collo}.
  de Opa Radu starrt{fissa} jemandem{a qualcuno} auf den Hals{collo}.
  ru Де́душка{nonno} Ра́ду смо́трит{guarda} на ше́ю{collo} сосе́да{vicino}.
  zh 拉杜{Radu|Lādù} 爷爷{nonno} 一直{continuamente} 看 着 旁边{accanto} 人 的 脖子{collo}。
Nonno Radu racconta la battaglia del 1462. Da testimone.
  en Grandpa Radu is telling{racconta} them about the battle{battaglia} of 1462. As an eyewitness{testimone}.
  de Opa Radu erzählt{racconta} von der Schlacht{battaglia} von 1462. Als{da} Augenzeuge{testimone}.
  ru Де́душка{nonno} Ра́ду расска́зывает{racconta} о би́тве{battaglia} 1462 го́да. Он там был.
  zh 拉杜{Radu|Lādù} 爷爷{nonno} 在 讲{raccontare} 1462 年 的 战争{guerra}。 他 说 他 在 那儿。
Nonno Radu annusa il bicchiere altrui.
  en Grandpa Radu is sniffing{annusa} someone else's{altrui} glass{bicchiere}.
  de Opa Radu riecht{annusa} an fremden{altrui} Gläsern{bicchieri}.
  ru Де́душка{nonno} Ра́ду ню́хает{annusa} чужо́й{altrui} бока́л{bicchiere}.
  zh 拉杜{Radu|Lādù} 爷爷{nonno} 在 闻{annusare} 别人{altri} 的 杯子{bicchiere}。
Zia Mircea si è addormentata appesa al lampadario.
  en Aunt{zia} Mircea fell{si è addormentata} asleep{(addormentata)} hanging{appesa} from the chandelier{lampadario}.
  de Tante{zia} Mircea ist am{al} Kronleuchter{lampadario} hängend{appesa} eingeschlafen{addormentata}.
  ru Тётя{zia} Ми́рча усну́ла{si è addormentata}. Она́ виси́т{è appesa} на лю́стре{lampadario}.
  zh 米尔恰{Mircea|Mǐ'ěrqià} 阿姨{zia} 挂{appendere} 在 大 灯{lampadario} 上 睡{dormire} 着 了。
Zia Mircea chiude le tende, tutte, senza alzarsi.
  en Aunt{zia} Mircea closes{chiude} the curtains{tende}, all of them, without getting{alzarsi} up{(alzarsi)}.
  de Tante{zia} Mircea zieht{chiude} die Vorhänge{tende} zu{(chiude)}, alle, ohne aufzustehen{alzarsi}.
  ru Тётя{zia} Ми́рча закрыва́ет{chiude} все што́ры{tende}. И не встаёт{si alza} со{da} сту́ла{sedia}.
  zh 米尔恰{Mircea|Mǐ'ěrqià} 阿姨{zia} 把 窗帘{tende} 都 关{chiudere} 上 了， 可是 她 没 站{alzarsi} 起来{su}。
Zia Mircea cammina sul soffitto.
  en Aunt{zia} Mircea is walking{cammina} on the ceiling{soffitto}.
  de Tante{zia} Mircea läuft{cammina} über{su} die Decke{soffitto}.
  ru Тётя{zia} Ми́рча хо́дит{cammina} по{su} потолку́{soffitto}.
  zh 米尔恰{Mircea|Mǐ'ěrqià} 阿姨{zia} 在 房顶{soffitto|fángdǐng} 上 走。
Cugino Dragos è un pipistrello, adesso.
  en Cousin{cugino} Dragos is a bat{pipistrello} now.
  de Vetter{cugino} Dragos ist jetzt eine Fledermaus{pipistrello}.
  ru Кузе́н{cugino} Дра́гош тепе́рь лету́чая{(che vola)} мышь{(topo): pipistrello}.
  zh 表哥{cugino|biǎogē} 德拉戈{Dragos|Délāgē} 现在 是 一 只{(classificatore)|zhī} 蝙蝠{pipistrello|biānfú}。
Cugino Dragos è rientrato dalla finestra. Dal secondo piano.
  en Cousin{cugino} Dragos came{è rientrato} back in through{da} the window. On the second{secondo} floor{piano}.
  de Vetter{cugino} Dragos kam{è entrato} durch{da} das Fenster zurück{(rientrato)}. Im zweiten{secondo} Stock{piano}.
  ru Кузе́н{cugino} Дра́гош верну́лся{è rientrato} че́рез{da} окно́. На тре́тьем{terzo (il nostro secondo)} этаже́{piano}.
  zh 表哥{cugino|biǎogē} 德拉戈{Dragos|Délāgē} 从 窗户 进来{entrare} 了。 是 三 楼{piano} 的 窗户。
Cugino Dragos ha la giacca addosso e niente dentro.
  en Cousin{cugino} Dragos has his jacket{giacca} on, and nothing inside{dentro} it.
  de Vetter{cugino} Dragos trägt{ha addosso} seine Jacke{giacca}, und drinnen{dentro} ist nichts.
  ru На{su} кузе́не{cugino} Дра́гоше пиджа́к{giacca}. А внутри́{dentro} никого́{nessuno}.
  zh 表哥{cugino|biǎogē} 德拉戈{Dragos|Délāgē} 的 衣服{giacca} 在， 可是 里面{dentro} 没有 人。
Mamma Ileana fa volare i piatti in tavola.
  en Mum{mamma} Ileana is making{fa} the plates{piatti} fly{volare} to the table{tavola}.
  de Mama{mamma} Ileana lässt{fa} die Teller{piatti} auf den Tisch{tavola} fliegen{volare}.
  ru У ма́мы{mamma} Илеа́ны таре́лки{piatti} са́ми{da soli} летя́т{volano} на стол{tavola}.
  zh 妈妈{mamma} 伊莲娜{Ileana|Yīliánnà} 让{fare} 盘子{piatti} 飞{volare} 到 桌子{tavola} 上。
Mamma Ileana accende le candele guardandole.
  en Mum{mamma} Ileana lights{accende} the candles{candele} by looking{guardando} at them.
  de Mama{mamma} Ileana zündet{accende} die Kerzen{candele} mit einem Blick{sguardo} an{(accende)}.
  ru Ма́ма{mamma} Илеа́на смо́трит{guarda} на све́чи{candele}, и они́ загора́ются{si accendono}.
  zh 妈妈{mamma} 伊莲娜{Ileana|Yīliánnà} 看 一下{un attimo} 蜡烛{candele|làzhú}， 蜡烛{candele|làzhú} 就{(subito)} 亮{accendersi} 了。
Mamma Ileana sposta il divano con un dito.
  en Mum{mamma} Ileana moves{sposta} the sofa{divano} with one finger{dito}.
  de Mama{mamma} Ileana verschiebt{sposta} das Sofa{divano} mit einem Finger{dito}.
  ru Ма́ма{mamma} Илеа́на дви́гает{sposta} дива́н{divano} одни́м{con un} па́льцем{dito}.
  zh 妈妈{mamma} 伊莲娜{Ileana|Yīliánnà} 用{con} 一 个 手指{dito} 就{(da solo)} 把 沙发{divano} 推{spingere} 走 了。
«Che bel colorito, la signora.»
  en “What{che} a healthy{sano} colour{colorito} the lady{signora} has.”
  de „Die Dame{signora} hat aber{(proprio)} eine schöne{bel} Gesichtsfarbe{colorito}.“
  ru «Како́й{che} хоро́ший{bel} цвет{colore} лица́{del viso} у да́мы{signora}».
  zh “ 这 位{(classificatore)} 女士{signora} 的 脸色{colorito|liǎnsè} 真 好{bello}。”
«Impalati, dice il libro? Io c’ero.»
  en “Impaled{impalati}, the book says{dice}? I was there.”
  de „Gepfählt{impalati}, steht{(dice)} im Buch{libro}? Ich war dabei{presente}.“
  ru «В кни́ге{libro} пи́шут{scrivono} про{di} ко́лья{pali}? Я там был».
  zh “ 书 里 是 这样{così} 写 的？ 我 当时{allora} 在 那儿。”
«Zero positivo. Annata discreta.»
  en “O{zero (gruppo)} positive{positivo}. A decent{discreta} vintage{annata}.”
  de „Null{zero} positiv{positivo}. Ein ordentlicher{discreta} Jahrgang{annata}.“
  ru «Пе́рвая{prima (gruppo zero)} положи́тельная{positiva}. Неплохо́й{discreto} год».
  zh “ O 型{gruppo (sanguigno)|xíng} 血。 这 一 年 的 不错{discreta}。”
«Riposavo gli occhi.»
  en “I was resting{riposavo} my eyes{occhi}.”
  de „Ich habe nur meine Augen{occhi} ausgeruht{riposato}.“
  ru «У меня́ отдыха́ли{riposavano} глаза́{occhi}».
  zh “ 我 在 让{fare} 眼睛{occhi} 休息{riposare}。”
«C’era corrente.»
  en “There was a draught{corrente}.”
  de „Es hat gezogen{(c’era corrente)}.“
  ru «Здесь дул{soffiava} ве́тер{vento}».
  zh “ 刚才{poco fa} 有 风{vento}。”
«Da qui si vede meglio la polvere.»
  en “You see the dust{polvere} better{meglio} from here.”
  de „Von hier sieht{vede} man den Staub{polvere} besser{meglio}.“
  ru «Отсю́да{da qui} лу́чше{meglio} ви́дно{si vede} пыль{polvere}».
  zh “ 在 这里 看 哪儿 脏{sporco}， 更 清楚{chiaro}。”
«Scusate, sono emozionato.»
  en “Sorry{scusate}, I'm a bit{un po’} emotional{emozionato}.”
  de „Verzeihung{scusate}, ich bin aufgeregt{emozionato}.“
  ru «Извини́те{scusate}, я волну́юсь{sono emozionato}».
  zh “ 对不起{scusate}， 我 太 激动{emozionato} 了。”
«Ho preso una boccata d’aria.»
  en “I went out for a breath{boccata} of air{aria}.”
  de „Ich war kurz{un attimo} an der Luft{aria}.“
  ru «Я вы́шел{sono uscito} подыша́ть{respirare}».
  zh “ 我 出去{uscire} 走 了 走。”
«Mi capita, quando ridono.»
  en “It happens{capita} to me when people laugh{ridono}.”
  de „Das passiert{capita} mir, wenn{quando} gelacht{riso} wird{(si ride)}.“
  ru «Со мной{me} э́то быва́ет{capita}, когда́ смею́тся{ridono}».
  zh “ 别人{altri} 一{appena} 笑{ridere}， 我 就{(subito)} 会 这样{così}。”
«Volevo solo dare una mano.»
  en “I only wanted{volevo} to help{dare una mano}.”
  de „Ich wollte{volevo} nur helfen{dare una mano}.“
  ru «Я то́лько хоте́ла{volevo} помо́чь{dare una mano}».
  zh “ 我 只 是 想 帮忙{dare una mano}。”
«È un trucco di mia madre.»
  en “It's one{uno} of my mother's{di mia madre} tricks{trucchi}.”
  de „Ein Trick{trucco} von meiner Mutter{madre}.“
  ru «Меня́ научи́ла{ha insegnato} мать{madre}».
  zh “ 这 是 我 妈妈{madre} 教{insegnare|jiāo} 我 的。”
«È leggero, sembra.»
  en “It's light{leggero}, apparently{a quanto pare}.”
  de „Es ist leicht{leggero}, scheint{sembra} es.“
  ru «Ка́жется{sembra}, он лёгкий{leggero}».
  zh “ 它{esso} 好像{sembra} 很 轻{leggero}。”
«Bella casa. Quanti metri quadri?»
  en “Nice{bella} house. How many square{quadri} metres{metri}?”
  de „Schönes{bella} Haus. Wie viele{quanti} Quadratmeter{metri quadri}?“
  ru «Хоро́ший{bella} дом. Ско́лько{quanti} квадра́тных{quadri} ме́тров{metri}?»
  zh “ 房子 很 漂亮{bella}。 有 多 大{grande}？”
«Posso dare un’occhiata all’impianto?»
  en “May I take a look{occhiata} at the wiring{impianto elettrico}?”
  de „Darf{posso} ich mir mal{(un attimo)} die Leitungen{impianto} ansehen{guardare}?“
  ru «Мо́жно{posso} посмотре́ть{guardare} прово́дку{impianto elettrico}?»
  zh “ 我 能 看看 你们 家 的 电线{impianto elettrico|diànxiàn} 吗？”
«Io le case antiche le ascolto.»
  en “Me, I listen{ascolto} to old houses{case}.”
  de „Alten{antiche} Häusern{case} höre{ascolto} ich gern{volentieri} zu{(ascolto)}.“
  ru «Я ста́рые{antiche} дома́{case} слу́шаю{ascolto}».
  zh “ 老{antiche} 房子， 我 喜欢 听 它们{esse} 的 声音{voce}。”
«Che profumo. Che cos’è?»
  en “What{che} a lovely{bel} smell{profumo}. What is it?”
  de „Wie das duftet{profuma}. Was ist das?“
  ru «Как вку́сно{buono} па́хнет{profuma}. Что э́то?»
  zh “ 好{(che)} 香{profumato}。 这 是 什么？”
«Lei ha una pelle, signora…»
  en “Your skin{pelle}, madam{signora}…”
  de „Ihre{sua (di Lei)} Haut{pelle}, gnädige{gentile} Frau{signora}…“
  ru «Кака́я{che} у вас ко́жа{pelle}…»
  zh “ 您 的 皮肤{pelle} 真 是……”
«Specchi non ne avete, vedo.»
  en “No mirrors{specchi} here, I see{vedo}.”
  de „Spiegel{specchi} haben Sie{Lei} keine, sehe{vedo} ich.“
  ru «Зерка́л{specchi} у вас, я ви́жу{vedo}, нет».
  zh “ 你们 家 好像{sembra} 没有 镜子{specchi}。”
«Io a questi li conosco.»
  en “I know their kind{tipo}.”
  de „Solche{questi} Leute{gente} kenne{conosco} ich.“
  ru «Я таки́х{gente così} зна́ю{conosco}».
  zh “ 他们 是 什么 人， 我 知道{sapere}。”
«Mio marito, uguale. Pallido.»
  en “My husband{marito} was the same{uguale}. Pale{pallido}.”
  de „Mein Mann{marito}, genauso{uguale}. Blass{pallido}.“
  ru «Мой муж{marito} был тако́й же{uguale}. Бле́дный{pallido}».
  zh “ 我 丈夫{marito} 也 这样{così}。 脸{viso} 很 白{pallido}。”
«Ho portato la crostata. E l’aglio.»
  en “I brought{ho portato} the jam tart{crostata}. And the garlic{aglio}.”
  de „Ich habe Kuchen{crostata} mitgebracht{portato}. Und Knoblauch{aglio}.“
  ru «Я принесла́{ho portato} пиро́г{crostata}. И чесно́к{aglio}».
  zh “ 我 带{portare} 了 蛋糕{torta}， 还{anche} 有 大蒜{aglio|dàsuàn}。”
L’antipasto è pronto in cucina.
  en The starter{antipasto} is ready{pronto} in the kitchen.
  de Die Vorspeise{antipasto} ist in der Küche fertig{pronto}.
  ru Заку́ска{antipasto} гото́ва{pronto}, она́{esso} на ку́хне.
  zh 第一{primo} 个 菜{piatto} 好{pronto} 了， 在 厨房 里。
Il primo è pronto in cucina.
  en The main{principale} course{portata} is ready{pronto} in the kitchen.
  de Der Hauptgang{portata principale} ist in der Küche fertig{pronto}.
  ru Горя́чее{piatto caldo (primo)} гото́во{pronto}, оно́{esso} на ку́хне.
  zh 热{caldo} 菜{piatto} 好{pronto} 了， 在 厨房 里。
Il dolce è pronto in cucina.
  en Dessert{dolce} is ready{pronto} in the kitchen.
  de Der Nachtisch{dolce} ist in der Küche fertig{pronto}.
  ru Десе́рт{dolce} гото́в{pronto}, он{esso} на ку́хне.
  zh 甜{dolce} 的 点心{dolcetto} 好{pronto} 了， 在 厨房 里。
«Vado a dare una mano in cucina.»
  en “I'll go and give{dare} them a hand{mano} in the kitchen.”
  de „Ich gehe{vado} mal{(un attimo)} in der Küche helfen{dare una mano}.“
  ru «Пойду́{vado} помогу́{do una mano} на ку́хне».
  zh “ 我 去 厨房 帮忙{dare una mano}。”
Tutti a tavola.
  en Dinner{cena} is served{servita}.
  de Zu Tisch{tavola}, bitte{per favore}.
  ru Все за{a} стол{tavola}.
  zh 大家{tutti} 来 吃饭{mangiare} 吧。
Il caffè, in salotto.
  en Coffee{caffè}, in the living room{salotto}.
  de Der Kaffee{caffè}, im Wohnzimmer{salotto}.
  ru Ко́фе{caffè} в гости́ной{salotto}.
  zh 去 客厅{salotto} 喝 咖啡{caffè}。
«E questa bara?»
  en “And this coffin{bara}?”
  de „Und dieser{questa} Sarg{bara}?“
  ru «А э́тот{questa} гроб{bara}?»
  zh “ 这 个 大 箱子{cassa, bara} 是 什么？”
«Che strano frigorifero.»
  en “What{che} a strange{strano} fridge{frigorifero}.”
  de „Was für{che} ein komischer{strano} Kühlschrank{frigorifero}.“
  ru «Како́й{che} стра́нный{strano} холоди́льник{frigorifero}».
  zh “ 这 个 冰箱{frigorifero} 真 奇怪{strano}。”
«Ma qui dentro chi ci dorme?»
  en “But who sleeps{dorme} in here?”
  de „Aber wer schläft{dorme} denn{(mai)} hier drin{dentro}?“
  ru «А кто здесь спит{dorme}?»
  zh “ 谁 在 这里面{qui dentro|zhè lǐmiàn} 睡觉{dormire}？”
«Ma… ha visto?»
  en “Did… did you see{visto} that{quello}?”
  de „Aber… haben Sie{Lei} das gesehen{visto}?“
  ru «Но… вы ви́дели{ha visto}?»
  zh “ 您…… 您 看见{vedere} 了 吗？”
«Scusi, che cosa sta facendo?»
  en “Excuse{scusi} me, what are you doing{facendo}?”
  de „Verzeihung{scusi}, was machen{fa} Sie{Lei} da?“
  ru «Извини́те{scusi}, что вы де́лаете{fa}?»
  zh “ 请问{scusi}， 您 在 做{fare} 什么？”
«Carla, guarda. Carla.»
  en “Carla, look{guarda}. Carla.”
  de „Carla, schau{guarda}. Carla.“
  ru «Ка́рла, смотри́{guarda}. Ка́рла».
  zh “ 卡拉{Carla|Kǎlā}， 你 看。 卡拉{Carla|Kǎlā}。”
«Renato, guarda. Renato.»
  en “Renato, look{guarda}. Renato.”
  de „Renato, schau{guarda}. Renato.“
  ru «Рена́то, смотри́{guarda}. Рена́то».
  zh “ 雷纳托{Renato|Léinàtuō}， 你 看。 雷纳托{Renato|Léinàtuō}。”
«Che c’è in soffitta?»
  en “What's up in the attic{soffitta}?”
  de „Was ist auf dem Dachboden{soffitta}?“
  ru «А что на чердаке́{soffitta}?»
  zh “ 最 上面{in alto} 那 个 小 房间{stanza} 里 有 什么？”
«Appoggio il cappotto di sopra.»
  en “I'll leave{lascio} my coat{cappotto} upstairs{di sopra}.”
  de „Ich lege{appoggio} meinen Mantel{cappotto} oben{di sopra} ab{(appoggio)}.“
  ru «Я оста́влю{lascio} пальто́{cappotto} наверху́{di sopra}».
  zh “ 我 把 大衣{cappotto} 放{mettere} 到 楼上{di sopra|lóushàng}。”
«Scusate, il bagno?»
  en “Excuse{scusate} me, the bathroom{bagno}?”
  de „Entschuldigung{scusate}, wo ist das Bad{bagno}?“
  ru «Извини́те{scusate}, где туале́т{bagno}?»
  zh “ 请问{scusate}， 洗手间{bagno} 在 哪儿？”
«Guardo un attimo i libri.»
  en “I'll just look{guardo} at the books{libri} for a moment{attimo}.”
  de „Ich schaue{guardo} mir kurz{un attimo} die Bücher{libri} an{(guardo)}.“
  ru «Я посмотрю́{guardo} кни́ги{libri}, одну́{un} мину́ту{attimo}».
  zh “ 我 看 一下{un attimo} 这些{questi} 书。”
«Mi siedo in salotto.»
  en “I'll go and sit{sedermi} in the living room{salotto}.”
  de „Ich setze{siedo} mich ins Wohnzimmer{salotto}.“
  ru «Я посижу́{mi siedo un po’} в гости́ной{salotto}».
  zh “ 我 去 客厅{salotto} 坐坐{sedersi un po’|zuòzuo}。”
«Vado a tavola.»
  en “I'll go to the table{tavola}.”
  de „Ich gehe{vado} zu Tisch{tavola}.“
  ru «Я иду́{vado} за{a} стол{tavola}».
  zh “ 我 去 吃饭{mangiare} 了。”
«Avete una cantina? Io adoro le cantine.»
  en “Do you have a cellar{cantina}? I love{adoro} cellars{cantine}.”
  de „Haben Sie{voi} einen Keller{cantina}? Ich liebe{adoro} Keller{cantine}.“
  ru «У вас есть{avete} подва́л{cantina}? Я обожа́ю{adoro} подва́лы{cantine}».
  zh “ 你们 家 有 地下室{cantina|dìxiàshì} 吗？ 我 最 喜欢 地下室{cantine|dìxiàshì}。”
«Un bicchiere d’acqua, faccio io.»
  en “A glass{bicchiere} of water{acqua}. I'll get{prendo} it myself{da solo}.”
  de „Ein Glas{bicchiere} Wasser{acqua}, das hole{prendo} ich mir selbst{da solo}.“
  ru «Стака́н{bicchiere} воды́{d’acqua}, я сам возьму́{prendo}».
  zh “ 我 自己{da solo} 去 倒{versare|dào} 杯 水。”
«Stavo solo parlando.»
  en “I was only talking{parlando}.”
  de „Ich habe mich nur unterhalten{(parlavo)}.“
  ru «Я про́сто{solo} разгова́ривал{parlavo}».
  zh “ 我 只 是 在 说话{parlare}。”
«Ai miei tempi…»
  en “In my day{(tempi)}…”
  de „Zu meiner Zeit{tempi}…“
  ru «В моё вре́мя{tempi}…»
  zh “ 我 年轻{giovane} 的 时候……”
«Vengo, vengo.»
  en “Coming{vengo}, coming{vengo}.”
  de „Ich komme{vengo} ja{(già)}.“
  ru «Иду́{vengo}, иду́{vengo}».
  zh “ 来 了， 来 了。”
«Oh, volentieri.»
  en “Oh, with pleasure{piacere}.”
  de „Oh, gern{volentieri}.“
  ru «О{oh}, с удово́льствием{piacere}».
  zh “ 哦{oh}， 太 好 了。”
«Mi stava dicendo…»
  en “You were saying{dicendo}…”
  de „Sie{Lei} wollten{voleva} gerade{proprio ora} sagen{dire}…“
  ru «Вы говори́ли{stava dicendo}…»
  zh “ 您 刚才{poco fa} 说……”
«Ma che simpatica.»
  en “Aren't you lovely{simpatica}.”
  de „Sie{Lei} sind ja{(proprio)} reizend{simpatica}.“
  ru «Кака́я{che} вы прия́тная{simpatica}».
  zh “ 您 真 有意思{simpatica}。”
«E Marco, da piccolo…»
  en “And when Marco was little{piccolo}…”
  de „Und Marco, als{quando} er klein{piccolo} war…“
  ru «А Ма́рко в де́тстве{da piccolo}…»
  zh “ 马可{Marco|Mǎkě} 小时候{da piccolo}……”
«No! Davvero?»
  en “No! Really{davvero}?”
  de „Nein! Wirklich{davvero}?“
  ru «Нет! Пра́вда{davvero}?»
  zh “ 不 会 吧！ 真 的{davvero} 吗？”
«Ah. A temperatura giusta.»
  en “Ah. Just the right{giusta} temperature{temperatura}.”
  de „Ah. Genau{proprio} die richtige{giusta} Temperatur{temperatura}.“
  ru «А. И температу́ра{temperatura} хоро́шая{buona}».
  zh “ 啊{ah}。 不 冷{freddo} 也 不 热{caldo}， 正好{proprio giusto}。”
Si mangia. Per un po’ nessuno parla.
  en Everyone{tutti} is eating{mangia}. For a while{po’}, nobody talks{parla}.
  de Es wird{(si)} gegessen{mangia}. Eine Weile{po’} redet{parla} niemand.
  ru Все едя́т{mangiano}. Не́сколько{alcuni} мину́т{minuti} никто́ не говори́т{parla}.
  zh 大家{tutti} 在 吃饭{mangiare}， 一会儿{un po’} 没有 人 说话{parlare}。
Non c’è nessuno a cui farlo dimenticare.
  en There is no one{nessuno} here to make{far} forget{dimenticare}.
  de Hier ist niemand, der{che} etwas vergessen{dimenticare} müsste{dovrebbe}.
  ru Здесь не́кому{non c’è nessuno che} забыва́ть{dimenticare}.
  zh 这里 没有 人 需要{avere bisogno} 忘{dimenticare} 什么。
«Dicevamo?»
  en “Where were we{(dicevamo)}?”
  de „Wo waren wir{(dicevamo)}?“
  ru «О{di} чём{che cosa} мы говори́ли{dicevamo}?»
  zh “ 我们 刚才{poco fa} 说 到 哪儿 了？”
È saltata la luce.
  en The lights{luci} have gone out.
  de Der Strom{luce, corrente} ist weg{andata}.
  ru Свет{luce} пога́с{si è spenta}.
  zh 停电{andare via la luce|tíngdiàn} 了。
«I fusibili di solito stanno in cantina.»
  en “The fuse{fusibile} box{scatola} is usually{di solito} in the cellar{cantina}.”
  de „Die Sicherungen{fusibili} sind meistens{di solito} im Keller{cantina}.“
  ru «Предохрани́тели{fusibili} обы́чно{di solito} в подва́ле{cantina}».
  zh “ 电{corrente} 的 开关{interruttore|kāiguān} 一般{di solito} 在 地下室{cantina|dìxiàshì}。”
«A noi, comanda. Alla nostra età.»
  en “She gives{dà} us orders{ordini}. At our age{età}.”
  de „Uns kommandiert{comanda} sie herum{in giro}. In unserem{nostra} Alter{età}.“
  ru «Она́ на́ми{noi} кома́ндует{comanda}. В на́шем{nostra} во́зрасте{età}».
  zh “ 我们 都 这么{così} 老 了， 她 还{ancora} 管{comandare} 我们。”
Marco: «Allora, c’è un idraulico che suona alla porta…»
  en Marco: “So{allora}, a plumber{idraulico} rings{suona} the doorbell{campanello}…”
  de Marco: „Also{allora}, klingelt{suona} ein Klempner{idraulico} an der Tür…“
  ru Ма́рко: «Зна́чит{allora}, звони́т{suona} в{a} дверь сле́сарь{idraulico}…»
  zh 马可{Marco|Mǎkě}： “ 有 一 个 修{riparare} 水管{tubo dell’acqua|shuǐguǎn} 的， 他 来 敲{bussare} 门……”
Ridono tutti.
  en Everyone{tutti} laughs{ridono}.
  de Alle lachen{ridono}.
  ru Все смею́тся{ridono}.
  zh 大家{tutti} 都 笑{ridere} 了。
«Grazie, è stata una serata diversa»
  en “Thank you{grazie}, it was a different{diversa} evening{serata}”
  de „Danke{grazie}, das war mal{(per una volta)} ein anderer{diversa} Abend{serata}“
  ru «Спаси́бо{grazie}, э́то был необы́чный{diversa dal solito} ве́чер{serata}»
  zh “ 谢谢， 今天 晚上 真 特别{speciale}”
<o> ha preso il cappotto e il telefono
  en <o> took{ha preso} coat{cappotto} and phone{telefono} and left
  de <o> hat Mantel{cappotto} und Telefon{telefono} genommen{preso}
  ru <o> берёт{prende} пальто́{cappotto} и телефо́н{telefono}
  zh <o> 拿{prendere} 了 大衣{cappotto} 和 手机{telefono}
`;
