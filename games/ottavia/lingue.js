// Le frasi di storia nelle altre lingue: la frase italiana è la chiave (js/lingue.js). Dopo ogni modifica: node tests/lingue.mjs ottavia
export const voci = {
  en: `bertrade=Bertrade; corvara=Corvara; gaspare=Gaspare; drest=Drest; violante=Violante; violante's=di Violante; melisande=Melisande; isidoro=Isidoro; oskarin=Oskarin; rosmunda=Rosmunda; vetra=Vetra; ottavia=Ottavia; ottavia's=di Ottavia; ripa=Ripa; chaos=Caos; pact=patto; valley=valle; queen=regina; queen's=della regina; guards=guardie; guards'=delle guardie; captain=capitano; palace=palazzo; court=corte; crown=corona; crown's=della corona; kingdom=regno; throne=trono; city=città; houses=case; vampires=vampiri; wife=moglie; dinner=cena; charcoal=carbone; tax=delle tasse; sealing=sigillare; rubbed=cancellato; looking=guardando; looks=guarda; rolled=arrotolata; turns=(risulta); keeps=continua a`,
  de: `bertrade=Bertrade; corvara=Corvara; gaspare=Gaspare; drest=Drest; violante=Violante; melisande=Melisande; isidoro=Isidoro; oskarin=Oskarin; rosmunda=Rosmunda; vetra=Vetra; ottavia=Ottavia; ottavias=di Ottavia; ripa=Ripa; chaos=Caos; pakt=patto; tal=valle; königin=regina; wachen=guardie; wache=guardia, guardie; hauptmann=capitano; palast=palazzo; hof=corte; hofes=corte; krone=corona; reich=regno; thron=trono; vampire=vampiri`,
  ru: `бертрада=Bertrade; корвара=Corvara; гаспаре=Gaspare; дрест=Drest; виоланте=Violante; мелизанда=Melisande; исидоро=Isidoro; оскарин=Oskarin; розмунда=Rosmunda; ветра=Vetra; оттавия=Ottavia; оттавии=Ottavia; рипа=Ripa; хаосом=Caos; королева=regina; королеве=regina; королевы=regina; королевство=regno; капитан=capitano; капитана=capitano; капитану=capitano; капитане=capitano; стража=guardie; стражей=guardie; дворец=palazzo; дворе=corte; трон=trono; вампиров=vampiri`,
  zh: `科瓦拉=Corvara|Kēwǎlā; 德雷斯=Drest|Déléisī; 梅丽桑=Melisande|Méilìsāng; 奥斯卡林=Oskarin|Àosīkǎlín; 维特拉=Vetra|Wéitèlā; 贝特拉=Bertrade|Bèitèlā; 加斯帕=Gaspare|Jiāsīpà; 加斯帕·德雷斯=Gaspare Drest|Jiāsīpà Déléisī; 维奥兰=Violante|Wéi'àolán; 伊西多=Isidoro|Yīxīduō; 罗斯蒙=Rosmunda|Luósīméng; 奥塔维娅=Ottavia|Àotǎwéiyà; 女王=regina|nǚwáng; 卫兵=guardia, guardie|wèibīng; 王宫=palazzo, corte|wánggōng; 山谷=valle|shāngǔ; 队长=capitano; 吸血鬼=vampiri|xīxuèguǐ`,
};
// restano in italiano: regole e pulsanti di servizio (il controllo mette «Corvara» al posto di ogni pezzo variabile)
export const fuori = [
  "Tu la consigli. Ogni settimana rispondi alle lettere, poi hai Corvara mosse.",
  "Ancora niente. Li portano le spie, e certe lettere.",
  "Una volta sola. Se sbagli, la casa innocente non lo dimentica, e quella vera ride.",
  "Hai già fatto un nome.",
  "Corvara Corvara."
];
export default `
Corvara
  en Corvara{Corvara}
  de Corvara{Corvara}
  ru Корва́ра{Corvara}
  zh 科瓦拉{Corvara|Kēwǎlā}
Drest
  en Drest{Drest}
  de Drest{Drest}
  ru Дрест{Drest}
  zh 德雷斯{Drest|Déléisī}
Melisande
  en Melisande{Melisande}
  de Melisande{Melisande}
  ru Мелиза́нда{Melisande}
  zh 梅丽桑{Melisande|Méilìsāng}
Oskarin
  en Oskarin{Oskarin}
  de Oskarin{Oskarin}
  ru Оскари́н{Oskarin}
  zh 奥斯卡林{Oskarin|Àosīkǎlín}
Vetra
  en Vetra{Vetra}
  de Vetra{Vetra}
  ru Ве́тра{Vetra}
  zh 维特拉{Vetra|Wéitèlā}
Bertrade
  en Bertrade{Bertrade}
  de Bertrade{Bertrade}
  ru Бертра́да{Bertrade}
  zh 贝特拉{Bertrade|Bèitèlā}
Gaspare
  en Gaspare{Gaspare}
  de Gaspare{Gaspare}
  ru Га́спаре{Gaspare}
  zh 加斯帕{Gaspare|Jiāsīpà}
Violante
  en Violante{Violante}
  de Violante{Violante}
  ru Виола́нте{Violante}
  zh 维奥兰{Violante|Wéi'àolán}
Isidoro
  en Isidoro{Isidoro}
  de Isidoro{Isidoro}
  ru Исидо́ро{Isidoro}
  zh 伊西多{Isidoro|Yīxīduō}
Rosmunda
  en Rosmunda{Rosmunda}
  de Rosmunda{Rosmunda}
  ru Розму́нда{Rosmunda}
  zh 罗斯蒙{Rosmunda|Luósīméng}
Bertrade di Corvara
  en Bertrade of Corvara
  de Bertrade von Corvara
  ru Бертра́да Корва́ра
  zh 贝特拉·科瓦拉{Bertrade di Corvara|Bèitèlā Kēwǎlā}
Gaspare Drest
  en Gaspare Drest
  de Gaspare Drest
  ru Га́спаре Дрест
  zh 加斯帕·德雷斯{Gaspare Drest|Jiāsīpà Déléisī}
Violante Melisande
  en Violante Melisande
  de Violante Melisande
  ru Виола́нте Мелиза́нда
  zh 维奥兰·梅丽桑{Violante Melisande|Wéi'àolán Méilìsāng}
Isidoro Oskarin
  en Isidoro Oskarin
  de Isidoro Oskarin
  ru Исидо́ро Оскари́н
  zh 伊西多·奥斯卡林{Isidoro Oskarin|Yīxīduō Àosīkǎlín}
Rosmunda Vetra
  en Rosmunda Vetra
  de Rosmunda Vetra
  ru Розму́нда Ве́тра
  zh 罗斯蒙·维特拉{Rosmunda Vetra|Luósīméng Wéitèlā}
«Ciò che è nostro non dorme.»
  en “What{ciò che} is ours{nostro} never sleeps{dorme}.”
  de „Was uns gehört{appartiene}, schläft{dorme} nicht.“
  ru «На́ше{ciò che è nostro} никогда́ не спит{dorme}».
  zh “ 我们 的 东西{cose} 从来{mai} 不 睡{dormire}。”
«Prima il ferro.»
  en “Iron{ferro} first{prima}.”
  de „Zuerst{prima} das Eisen{ferro}.“
  ru «Снача́ла{prima} желе́зо{ferro}».
  zh “ 先{prima} 拿{prendere} 刀{spada}， 再{poi} 说 话{parole}。”
«Tutti restano, prima o poi.»
  en “Everyone stays{resta}, sooner{prima} or later{poi}.”
  de „Alle{tutti} bleiben{restano}, früher{prima} oder später{poi}.“
  ru «Ра́но{presto} и́ли по́здно{tardi} все остаю́тся{restano}».
  zh “ 最后{alla fine}， 谁 都 会 留下{restare}。”
«Il silenzio è una porta.»
  en “Silence{silenzio} is a door{porta}.”
  de „Die Stille{silenzio} ist eine Tür{porta}.“
  ru «Тишина́{silenzio} — э́то дверь{porta}».
  zh “ 安静{silenzio} 是 一 扇{(classificatore)|shàn} 门。”
«La valle beve con noi.»
  en “The valley drinks{beve} with us.”
  de „Das Tal trinkt{beve} mit uns.“
  ru «Доли́на{valle} пьёт{beve} с на́ми{noi}».
  zh “ 山谷 跟{con} 我们 一起 喝。”
Conta gli eredi due volte e gli ospiti tre. Ha firmato il patto con il nonno della regina, e lo cita a memoria.
  en Counts{conta} her{i suoi} heirs{eredi} twice{due volte} and her{i suoi} guests{ospiti} three times{volte}. She signed{ha firmato} the pact with the queen's grandfather{nonno}, and quotes{cita} it from memory{a memoria}.
  de Zählt{conta} ihre{i suoi} Erben{eredi} zweimal{due volte} und ihre{i suoi} Gäste{ospiti} dreimal{tre volte}. Sie hat den Pakt mit dem Großvater{nonno} der Königin unterschrieben{firmato} und kennt{sa} ihn auswendig{a memoria}.
  ru Насле́дников{eredi} она́ счита́ет{conta} два́жды{due volte}, а госте́й{ospiti} три́жды{tre volte}. Она́ подписа́ла{ha firmato} догово́р{patto} с де́дом{nonno} короле́вы{della regina} и по́мнит{ricorda} в нём ка́ждое{ogni} сло́во{parola}.
  zh 孩子{eredi, figli} 她 数{contare|shǔ} 两 次{volte}， 客人{ospiti} 她 数{contare|shǔ} 三 次{volte}。 约定{patto} 是 她 跟{con} 女王 的 爷爷{nonno} 写 的， 每{ogni} 句 话{frase} 她 都 记得{ricordare}。
Generale, poi signore. Dorme in armatura. Rispetta chi gli tiene testa, e misura gli altri con lo sguardo.
  en A general{generale}, then{poi} a lord{signore}. Sleeps{dorme} in his armour{armatura}. Respects{rispetta} anyone who stands{(tiene testa)} up{(tiene testa)} to{a} him, and measures{misura} the rest{altri} with his eyes{occhi}.
  de Erst{prima} General{generale}, dann Fürst{signore}. Schläft{dorme} in der Rüstung{armatura}. Achtet{rispetta} jeden, der{che} ihm die Stirn{fronte} bietet{(tiene testa)}, und misst{misura} die anderen{altri} mit dem Blick{sguardo}.
  ru Снача́ла{prima} генера́л{generale}, пото́м{poi} князь{signore}. Спит{dorme} в доспе́хах{armatura}. Уважа́ет{rispetta} тех{quelli}, кто с ним спо́рит{discute, tiene testa}. На{(verso)} други́х{altri} про́сто{solo} смо́трит{guarda}.
  zh 以前{prima} 当兵{fare il soldato|dāngbīng}， 后来{poi} 当{diventare} 了 主人{signore}。 睡觉{dormire} 也 不 脱{togliersi|tuō} 衣服{vestiti, armatura}。 他 尊重{rispettare} 敢{osare} 对 他 说 “ 不” 的 人。
Dà feste che durano quattro notti. Ricorda ogni torto, con data e abito che indossava.
  en Gives{dà} parties{feste} that last{durano} four nights. Remembers{ricorda} every{ogni} wrong{torto}, with the date{data} and the dress{abito} she had on{indossava}.
  de Gibt{dà} Feste{feste}, die{che} vier Nächte dauern{durano}. Erinnert{ricorda} sich an jede{ogni} Kränkung{torto}, mit Datum{data} und dem Kleid{abito}, das{che} sie trug{indossava}.
  ru Её пра́здники{feste} для́тся{durano} четы́ре но́чи. По́мнит{ricorda} ка́ждую{ogni} оби́ду{torto}: како́го{quale} числа́{data} и в како́м{quale} пла́тье{abito} она́ была́.
  zh 她 的 晚会{feste} 一 开{dare} 就是{(ben)} 四 个 晚上。 谁 对不起{fare un torto a} 她， 她 都 记得{ricordare}： 哪{quale} 一 天{giorno}， 自己{lei stessa} 穿{indossare} 什么 衣服{abito}。
Studia una cosa che chiama Caos e ne parla come si parla di un figlio difficile. Risponde alle lettere dopo mesi.
  en Studies{studia} a thing{cosa} he calls{chiama} Chaos, and speaks{parla} of it as people speak{parlano} of a difficult{difficile} child{figlio}. Answers{risponde alle} letters after months{mesi}.
  de Erforscht{studia} etwas, das{che} er Chaos nennt{chiama}, und spricht{parla} davon{ne} wie von einem schwierigen{difficile} Kind{figlio}. Briefe beantwortet{risponde} er nach Monaten{mesi}.
  ru Изуча́ет{studia} то, что{che} называ́ет{chiama} Ха́осом, и говори́т{parla} о{di} нём, как о{di} тру́дном{difficile} ребёнке{figlio}. На{(a)} пи́сьма отвеча́ет{risponde} че́рез{dopo} ме́сяцы{mesi}.
  zh 他 研究{studiare} 一 个 叫{chiamarsi} “ 混乱{Caos|hùnluàn}” 的 东西{cosa}， 说 起{(a proposito di)} 它{esso}， 就 像{come} 说 一 个 难{difficile} 管{gestire} 的 孩子。 你 给{a} 他 写 信， 几{alcuni} 个 月{mesi} 以后 他 才{solo allora} 回{rispondere}。
Vive fra i contadini e li conosce per nome. Le altre case la chiamano la mungitrice, mai quando è nella stanza.
  en Lives{vive} among{fra} the farmers{contadini} and knows{conosce} them by{per} name. The other{altre} houses{case} call{chiamano} her the milkmaid{mungitrice}, never when she is in the room{stanza}.
  de Lebt{vive} unter{fra} den Bauern{contadini} und kennt{conosce} sie{loro} beim{per} Namen. Die anderen{altre} Häuser{case} nennen{chiamano} sie die Melkerin{mungitrice}, nie, wenn sie im Raum{stanza} ist.
  ru Живёт{vive} среди́{fra} крестья́н{contadini} и зна́ет{conosce} всех{tutti} по и́мени{nome}. Други́е{altre} дома́{case} зову́т{chiamano} её доя́ркой{mungitrice}, но то́лько когда́ её нет в ко́мнате{stanza}.
  zh 她 跟{con} 农民{contadini} 住{vivere} 在 一起， 每{ogni} 个 人 的 名字{nome} 她 都 知道{sapere}。 别的{altre} 家{case} 叫{chiamare} 她 “ 养牛{allevare mucche|yǎngniú} 的”， 不过 她 在 的 时候 谁 也 不 这么{così} 叫{chiamare}。
«Siete educati. È una cosa che si perde.»
  en “You have manners{buone maniere}. That{questa} is a thing{cosa} people lose{perde}.”
  de „Ihr{voi} habt{avete} Manieren{buone maniere}. So etwas verliert{perde} sich.“
  ru «Вы воспи́танны{educati}. Сейча́с э́то ре́дкость{rarità}».
  zh “ 您{Lei} 很 有 礼貌{educazione}。 现在 这样{così} 的 人 不 多{molti} 了。”
«Vostro nonno non mi avrebbe parlato così. Vostro nonno, a dire il vero, non parlava.»
  en “Your{vostro} grandfather{nonno} wouldn't have spoken{parlato} to me like{così} that{(quello)}. Your{vostro} grandfather{nonno}, to tell{dire} the truth{verità}, didn't speak{parlava}.”
  de „Euer{vostro} Großvater{nonno} hätte{avrebbe} nicht so mit mir geredet{parlato}. Euer{vostro} Großvater{nonno} hat, ehrlich{onestamente} gesagt{detto}, gar nicht geredet{parlato}.“
  ru «Ваш{vostro} дед{nonno} так со мной{me} не говори́л{avrebbe parlato}. Ваш{vostro} дед{nonno}, е́сли че́стно{onestamente}, вообще́{affatto} не говори́л{parlava}».
  zh “ 您{Lei} 爷爷{nonno} 不 会 这样{così} 跟{con} 我 说 话{parole}。 其实{a dire il vero}， 您{Lei} 爷爷{nonno} 从来{mai} 不 说 话{parole}。”
«Ah. Finalmente uno che parla.»
  en “Ah. At last{finalmente}, someone who speaks{parla}.”
  de „Ah. Endlich{finalmente} einer{uno}, der{che} redet{parla}.“
  ru «А{ah}. Наконе́ц{finalmente} кто́-то говори́т{parla}».
  zh “ 啊{ah}。 终于{finalmente} 有 个 会 说 话{parole} 的 人 了。”
«Miele. Il miele attira le mosche, e poi le mosche muoiono.»
  en “Honey{miele}. Honey{miele} draws{attira} flies{mosche}, and then the flies{mosche} die{muoiono}.”
  de „Honig{miele}. Honig{miele} lockt{attira} Fliegen{mosche} an{(attira)}, und dann sterben{muoiono} die Fliegen{mosche}.“
  ru «Мёд{miele}. На{a, verso} мёд{miele} летя́т{volano} му́хи{mosche}. А пото́м{poi} му́хи{mosche} умира́ют{muoiono}».
  zh “ 太{troppo} 甜{dolce} 了。 甜{dolce} 的 东西{cose} 会 来{venire} 虫子{insetti|chóngzi}， 然后{poi} 虫子{insetti|chóngzi} 就 死{morire} 了。”
«Continuate. Ho tutta la notte, e la notte dopo.»
  en “Go{(continuate)} on{avanti}. I have all{tutta} night, and the night after{dopo}.”
  de „Sprecht{parlate} weiter{ancora}. Ich habe die ganze{tutta} Nacht Zeit{tempo}, und die nächste{dopo} auch.“
  ru «Продолжа́йте{continuate}. У меня́ вся{tutta} ночь, и сле́дующая{dopo, seguente} то́же».
  zh “ 继续{continuare}。 我 有 一整夜{tutta la notte|yīzhěngyè} 的 时间{tempo}， 明天 晚上 也 有。”
«Articolo, comma… vi prego. Sono immortale, non paziente.»
  en “Article{articolo}, paragraph{comma}… I beg{prego} you. I am immortal{immortale}, not patient{paziente}.”
  de „Artikel{articolo}, Absatz{comma}… ich bitte{prego} Euch{voi}. Ich bin unsterblich{immortale}, nicht geduldig{paziente}.“
  ru «Статья́{articolo}, пункт{comma}… прошу́{prego} вас. Я живу́{vivo} ве́чно{per sempre}, но терпе́ния{pazienza} у меня́ нет».
  zh “ 第一{primo} 条{articolo}， 第二{secondo} 条{articolo}…… 请 您{Lei} 了。 我 不 会 死{morire}， 可是 我 会 烦{stufarsi}。”
«Esatto. Preciso. Vi risponderò per iscritto.»
  en “Exactly{esatto}. Precise{preciso}. I will answer{risponderò} you in writing{per iscritto}.”
  de „Richtig{esatto}. Präzise{preciso}. Ich werde Euch{voi} schriftlich{per iscritto} antworten{rispondere}.“
  ru «Ве́рно{esatto}. То́чно{preciso}. Я отве́чу{risponderò} вам пи́сьменно{per iscritto}».
  zh “ 对{esatto}。 很 准确{preciso}。 我 会 写 信 回答{rispondere} 您{Lei}。”
«Un complimento è una domanda travestita. Fate la domanda.»
  en “A compliment{complimento} is a question{domanda} in disguise{travestita}. Ask{fate} the question{domanda}.”
  de „Ein Kompliment{complimento} ist eine verkleidete{travestita} Frage{domanda}. Stellt{fate} die Frage{domanda}.“
  ru «Комплиме́нт{complimento} — э́то то́же вопро́с{domanda}. Задава́йте{fate} вопро́с{domanda}».
  zh “ 您{Lei} 说 我 好{bravo}， 其实{in realtà} 是 想 问{chiedere} 问题{domanda}。 请 问{chiedere} 吧。”
«Sedetevi. Avete mangiato? No, dico sul serio.»
  en “Sit{sedetevi} down{giù}. Have you eaten{mangiato}? No, I mean{dico} it seriously{sul serio}.”
  de „Setzt{sedetevi} Euch{(vi)}. Habt{avete} Ihr{voi} gegessen{mangiato}? Nein, im Ernst{sul serio}.“
  ru «Сади́тесь{sedetevi}. Вы е́ли{avete mangiato}? Нет, я серьёзно{sul serio}».
  zh “ 坐{sedere}。 吃{mangiare} 饭{pasto} 了 吗？ 不， 我 是 认真{sul serio} 的。”
«Ho visto passare nove re. Quello che gridava di più è durato un inverno.»
  en “I have seen{ho visto} nine{nove} kings{re} go by{passare}. The one{quello} who shouted{gridava} most{di più} lasted{è durato} one winter{inverno}.”
  de „Ich habe neun{nove} Könige{re} kommen{venire} und gehen{andare} sehen{visto}. Der, der{che} am lautesten{più forte} schrie{gridava}, hielt{(è durato)} einen Winter{inverno} durch{(è durato)}.“
  ru «Я ви́дела{ho visto} де́вять{nove} короле́й{re}. Тот{quello}, кто крича́л{gridava} бо́льше{più} всех{di tutti}, прожи́л{è durato} одну́{un} зи́му{inverno}».
  zh “ 我 见{vedere} 过 九 个 国王{re}。 喊{gridare} 得{(come)} 最 大声{forte} 的 那 个， 只 过{passare} 了 一 个 冬天{inverno}。”
Il guanto trovato è da mano grande, cucito al nord.
  en The glove{guanto} they found{trovato} fits{va bene a} a large{grande} hand{mano}, and was sewn{cucito} in the north{nord}.
  de Der gefundene{trovato} Handschuh{guanto} passt{va bene} auf{a} eine große{grande} Hand{mano} und wurde{(è stato)} im Norden{nord} genäht{cucito}.
  ru Перча́тка{guanto}, кото́рую{che} нашли́{hanno trovato}, — на{per} большу́ю{grande} ру́ку{mano}. Сши́та{cucito} на се́вере{nord}.
  zh 找到{trovare} 的 那 只{(classificatore)|zhī} 手套{guanto} 很 大{grande}， 是 北方{nord} 做{fare} 的。
Chi ha comprato il veleno ha pagato in monete antiche, di quelle con il re senza naso.
  en Whoever{chi} bought{ha comprato} the poison{veleno} paid{ha pagato} in old coins{monete}, the kind{tipo} with the king{re} who has no nose{naso}.
  de Wer das Gift{veleno} gekauft{comprato} hat, hat mit alten{antiche} Münzen{monete} bezahlt{pagato}, denen{quelle} mit dem König{re} ohne Nase{naso}.
  ru Тот{colui}, кто купи́л{ha comprato} яд{veleno}, плати́л{pagava} стари́нными{antiche} моне́тами{monete}. На них{esse} коро́ль{re} без но́са{naso}.
  zh 买{comprare} 毒药{veleno|dúyào} 的 人 用{usare} 的 是 很 老{antiche} 的 钱{monete}， 上面{sopra} 的 国王{re} 没有 鼻子{naso}。
La guardia morsa ricorda un profumo di fiori lasciati troppo nell’acqua.
  en The bitten{morsa} guard{guardia} remembers{ricorda} a scent{profumo} of flowers{fiori} left{lasciati} too{troppo} long{a lungo} in water{acqua}.
  de Die gebissene{morsa} Wache{guardia} erinnert{ricorda} sich an einen Duft{profumo} von Blumen{fiori}, die{che} zu{troppo} lange{a lungo} im Wasser{acqua} standen{sono stati}.
  ru Стра́жник{guardia} по́мнит{ricorda} за́пах{profumo} цвето́в{fiori}, кото́рые{che} до́лго{a lungo} стоя́ли{stavano} в воде́{acqua}.
  zh 那 个 卫兵 记得{ricordare} 一 种{tipo di} 香味{profumo|xiāngwèi}， 像{come} 在 水 里 放{lasciare} 了 太{troppo} 久{a lungo} 的 花{fiori}。
Il biglietto trovato in cucina è in una scrittura che usa ancora la s lunga.
  en The note{biglietto} found{trovato} in the kitchen{cucina} is in a hand{scrittura} that still uses{usa} the long{lunga} s{(lettera) s}.
  de Der Zettel{biglietto} aus der Küche{cucina} ist in einer Schrift{scrittura}, die{che} noch das lange{lunga} s{(lettera) s} benutzt{usa}.
  ru Запи́ска{biglietto} на ку́хне{cucina} напи́сана{è scritto} ста́рым{vecchia} по́черком{scrittura}, с дли́нной{lunga} бу́квой{lettera (dell’alfabeto)} «s{(lettera) s}».
  zh 厨房{cucina} 里 找到{trovare} 的 纸条{biglietto|zhǐtiáo}， 上面{sopra} 的 字{scrittura} 很 老{antica}， 现在 没有 人 这样{così} 写 了。
La porta segreta è stata oliata con grasso di mela.
  en The secret{segreta} door{porta} was oiled{oliata} with apple{di mela} grease{grasso}.
  de Die Geheimtür{porta segreta} wurde{(è stata)} mit Apfelfett{grasso di mela} geölt{oliata}.
  ru Секре́тную{segreta} дверь{porta} сма́зали{hanno oliato} я́блочным{di mela} жи́ром{grasso}.
  zh 那 个 秘密{segreta} 的 门 上 有 苹果{mela} 油{grasso}。
La distanza fra i denti dice: una mascella stretta.
  en The distance{distanza} between{fra} the teeth{denti} says{dice}: a narrow{stretta} jaw{mascella}.
  de Der Abstand{distanza} zwischen{fra} den Zähnen{denti} sagt{dice}: ein schmaler{stretta} Kiefer{mascella}.
  ru Расстоя́ние{distanza} ме́жду{fra} зуба́ми{denti} говори́т{dice}: у него́{lui} у́зкая{stretta} че́люсть{mascella}.
  zh 牙{denti} 和 牙{denti} 之间{fra} 很 近{vicino}： 咬{mordere} 人 的 嘴{bocca} 不 大{grande}。
Il messaggero aveva fango rosso sugli stivali. Il fango rosso è a est.
  en The messenger{messaggero} had red{rosso} mud{fango} on his boots{stivali}. Red{rosso} mud{fango} is found{si trova} in the east{est}.
  de Der Bote{messaggero} hatte{aveva} roten{rosso} Schlamm{fango} an{su} den Stiefeln{stivali}. Roten{rosso} Schlamm{fango} gibt{c’è} es im Osten{est}.
  ru У посла́нца{messaggero} на сапога́х{stivali} была́ кра́сная{rosso} грязь{fango}. Кра́сная{rossa} земля́{terra} — на восто́ке{est}.
  zh 送信{portare la lettera|sòngxìn} 的 人 鞋{stivali, scarpe} 上 有 红{rosso} 土{terra, fango}。 红{rosso} 土{terra, fango} 在 东边{est}。
Nella cenere c’è un pezzo di ceralacca scura, mescolata a qualcosa che brilla.
  en In the ashes{cenere} there is a piece{pezzo} of dark{scura} sealing wax{ceralacca}, mixed{mescolata} with something{qualcosa} that shines{brilla}.
  de In der Asche{cenere} liegt{c’è} ein Stück{pezzo} dunkler{scura} Siegellack{ceralacca}, vermischt{mescolata} mit etwas, das{che} glänzt{brilla}.
  ru В пе́пле{cenere} лежи́т{c’è} кусо́чек{pezzo} тёмного{scura} во́ска{cera}, и в нём что́-то{qualcosa} блести́т{brilla}.
  zh 灰{cenere} 里 有 一 块{pezzo} 黑{scura} 蜡{cera|là}， 里面{dentro} 有 什么 东西{cosa} 会 发{emettere} 光{luce}。
Le candele del corridoio erano spente a una a una, con ordine, contate.
  en The candles{candele} in the corridor{corridoio} had been put out{spente} one by{per} one, in order{ordine}, counted{contate}.
  de Die Kerzen{candele} im Gang{corridoio} waren eine nach der anderen{altra} gelöscht{spente}, in Ordnung{ordine}, abgezählt{contate}.
  ru Све́чи{candele} в коридо́ре{corridoio} погаси́ли{hanno spento} одну́{una} за друго́й{altra}, по поря́дку{ordine}, по{a} счёту{conto}.
  zh 走廊{corridoio|zǒuláng} 里 的 蜡烛{candele|làzhú} 是 一 个 一 个 关掉{spegnere|guāndiào} 的， 有 人 数{contare|shǔ} 过。
Qualcuno ha segnato i turni di guardia con sigle da soldato.
  en Someone marked{ha segnato} the guards' shifts{turni} in a soldier's{da soldato} code{sigle}.
  de Jemand hat die Wachzeiten{turni di guardia} mit Kürzeln{sigle} notiert{segnato}, wie Soldaten{soldati} sie{le (sigle)} benutzen{usano}.
  ru Кто́-то записа́л{ha segnato} сме́ны{turni} стра́жи{guardia} так, как пи́шут{scrivono} солда́ты{soldati}.
  zh 有 人 写 下{(giù)} 了 卫兵 上班{essere di turno} 的 时间{orari}， 用{usare} 的 是 当兵{fare il soldato|dāngbīng} 的 人 的 写 法{modo}。
Un paggio ha venduto la pianta delle stanze in cambio di un invito a una festa.
  en A page{paggio} sold{ha venduto} the plan{pianta} of the rooms{stanze} in exchange{in cambio} for{di} an invitation{invito} to a party{festa}.
  de Ein Page{paggio} hat den Plan{pianta} der Zimmer{stanze} für{in cambio di} eine Einladung{invito} zu einem Fest{festa} verkauft{venduto}.
  ru Паж{paggio} о́тдал{ha dato} план{pianta} ко́мнат{stanze} за{in cambio di} приглаше́ние{invito} на пра́здник{festa}.
  zh 王宫 里 的 一 个 孩子{ragazzo} 把 房间{stanze} 的 地图{pianta} 给{dare} 了 别人{altri}， 换{scambiare} 来 了 晚会{festa} 的 票{biglietto}。
Sotto il letto della regina c’era un cerchio disegnato col gesso, cancellato male.
  en Under{sotto} the queen's bed{letto} there was a circle{cerchio} drawn{disegnato} in chalk{gesso}, badly{male} rubbed out{cancellato}.
  de Unter{sotto} dem Bett{letto} der Königin war ein mit Kreide{gesso} gezeichneter{disegnato} Kreis{cerchio}, schlecht{male} weggewischt{cancellato}.
  ru Под{sotto} крова́тью{letto} короле́вы{della regina} был круг{cerchio}, его́ нарисова́ли{hanno disegnato} ме́лом{gesso} и пло́хо{male} стёрли{hanno cancellato}.
  zh 女王 的 床{letto} 下面{sotto}， 有 人 画{disegnare} 了 一 个 圈{cerchio}， 没 擦{cancellare} 干净{pulito}。
Il cuoco licenziato aveva sul tavolo un ramo di melo fresco.
  en The dismissed{licenziato} cook{cuoco} had a fresh{fresco} apple{melo} branch{ramo} on his table{tavolo}.
  de Der entlassene{licenziato} Koch{cuoco} hatte{aveva} einen frischen{fresco} Apfelzweig{ramo di melo} auf dem Tisch{tavolo}.
  ru По́вар{cuoco}, кото́рого{che} уво́лили{hanno licenziato}, держа́л{teneva} на столе́{tavolo} све́жую{fresco} ве́тку{ramo} я́блони{melo}.
  zh 那 个 不 能 再{più} 来 上班{lavorare} 的 厨师{cuoco|chúshī}， 桌子{tavolo} 上 放{esserci} 着 新鲜{fresche} 的 苹果{melo} 花{fiori}。
Il testamento del nonno è sparito dall’archivio: quello con le clausole di successione.
  en The grandfather's{del nonno} will{testamento} has vanished{è sparito} from the archive{archivio}: the one{quello} with the succession{successione} clauses{clausole}.
  de Das Testament{testamento} des Großvaters{nonno} ist aus dem Archiv{archivio} verschwunden{sparito}: das{quello} mit den Klauseln{clausole} zur{sulla} Thronfolge{successione}.
  ru Из архи́ва{archivio} пропа́ло{è sparito} завеща́ние{testamento} де́да{del nonno}. Там напи́сано{è scritto}, кто пото́м{dopo} полу́чит{avrà} трон.
  zh 爷爷{nonno} 留下{lasciare} 的 信 不 见 了{è sparita}： 就是{proprio} 说 以后{in seguito} 谁 来 当{fare, essere} 国王{re} 的 那 封{(classificatore)}。
Il nuovo coppiere è stato male dopo aver assaggiato il vino.
  en The new{nuovo} cupbearer{coppiere} was ill{è stato male} after tasting{aver assaggiato} the wine.
  de Dem neuen{nuovo} Mundschenk{coppiere} wurde{(si è sentito)} schlecht{male}, nachdem{dopo che} er den Wein gekostet{assaggiato} hatte{aveva}.
  ru Но́вый{nuovo} слуга́{servitore} попро́бовал{ha assaggiato} вино́ короле́вы{della regina}, и ему́ ста́ло{(è diventato)} пло́хо{male}.
  zh 新{nuovo} 来 的 人 尝{assaggiare} 了 酒 以后， 身体{corpo} 很 不 舒服{stare bene}。
Manca una chiave dal mazzo. È quella piccola.
  en A key{chiave} is missing{manca} from the bunch{mazzo}. It's the small{piccola} one{quella}.
  de Am{al} Bund{mazzo} fehlt{manca} ein Schlüssel{chiave}. Es ist der kleine{piccola}.
  ru Не хвата́ет{basta (manca)} одного́{uno} ключа́{chiave}. Са́мого{il più} ма́ленького{piccolo}.
  zh 少{mancare} 了 一 把{(classificatore)} 钥匙{chiave}， 就是{proprio} 小{piccola} 的 那 把{(classificatore)}。
La finestra della regina, stamattina, era aperta. Dorme sempre con la finestra chiusa.
  en The queen's window was open{aperta} this morning{mattina}. She always sleeps{dorme} with the window closed{chiusa}.
  de Das Fenster der Königin stand{stava} heute Morgen{mattina} offen{aperta}. Sie schläft{dorme} immer bei{con} geschlossenem{chiusa} Fenster.
  ru Сего́дня у́тром{mattina} окно́ короле́вы{della regina} бы́ло откры́то{aperta}. Она́ всегда́ спит{dorme} с закры́тым{chiusa} окно́м{finestra}.
  zh 今天 早上{mattina}， 女王 的 窗户 开{aperta} 着。 可是 她 睡觉{dormire} 总是{sempre} 关{chiudere} 窗户 的。
Due guardie di turno non ricordano la loro ora.
  en Two guards on duty{di turno} can't remember{ricordano} their hour{ora}.
  de Zwei Wachen erinnern{ricordano} sich nicht an ihre{loro} Stunde{ora} Dienst{di turno}.
  ru Два стра́жника{guardie} не по́мнят{ricordano} свой{il loro} час{ora}.
  zh 有 两 个 卫兵 不 记得{ricordare} 上班{essere di turno} 的 那 个 小时{ora} 发生{succedere} 了 什么。
Ottavia ha due segni leggeri sul polso. Dice che è stato il gatto. Non avete un gatto.
  en Ottavia has two faint{leggeri} marks{segni} on her{il suo} wrist{polso}. She says{dice} it was the cat{gatto}. You don't have a cat{gatto}.
  de Ottavia hat zwei leichte{leggeri} Male{segni} am Handgelenk{polso}. Sie sagt{dice}, das war die Katze{gatto}. Ihr{voi} habt{avete} keine Katze{gatto}.
  ru У Отта́вии на руке́{mano, braccio} два ма́леньких{piccoli} следа́{segni}. Говори́т{dice}, э́то кот{gatto}. Кота́{gatto} у вас нет.
  zh 奥塔维娅 手 上 有 两 个 小小{leggeri} 的 印子{segni|yìnzi}。 她 说 是 猫{gatto} 咬{mordere} 的。 你们 没有 猫{gatto}。
Qualcuno ha provato la porta, stanotte. Non per entrare. Per vedere se cedeva.
  en Someone tried{ha provato} the door{porta} last{scorsa} night. Not to come{entrare} in. To see if it would give{cedesse}.
  de Jemand hat heute{(questa)} Nacht die Tür{porta} probiert{provato}. Nicht, um{per} hereinzukommen{entrare}. Um{per} zu sehen{vedere}, ob sie{essa} nachgibt{cede}.
  ru Но́чью кто́-то тро́гал{ha toccato} дверь{porta}. Не что́бы войти́{entrare}. Он хоте́л{voleva} узна́ть{sapere}, кре́пкая{robusta} ли{(se)} она́.
  zh 昨天{ieri} 晚上 有 人 推{spingere} 过 门。 不 是 想 进来{entrare}， 是 想 看看 门 好{(facile)} 不 好{(facile)} 开{aprire}。
«Fai tu. Mi fido.»
  en “You do it. I trust{mi fido di} you.”
  de „Mach{fai} du. Ich vertraue{mi fido} dir.“
  ru «Реша́й{decidi} ты. Я тебе́ ве́рю{mi fido}».
  zh “ 你 来 决定{decidere}。 我 相信{fidarsi di} 你。”
«Se lo dici tu, lo dico anch’io.»
  en “If you say{dici} so, I say{dico} so too.”
  de „Wenn du das sagst{dici}, sage{dico} ich es auch.“
  ru «Е́сли ты так говори́шь{dici}, я скажу́{dirò} то же».
  zh “ 你 这么{così} 说， 我 也 这么{così} 说。”
«Spero che tu sappia dove andiamo.»
  en “I hope{spero} you know{sappia} where we are going{andiamo}.”
  de „Hoffentlich{spero che} weißt{sai} du, wohin{dove} wir gehen{andiamo}.“
  ru «Наде́юсь{spero}, ты зна́ешь{sai}, куда́{dove} мы идём{andiamo}».
  zh “ 希望{sperare} 你 知道{sapere} 我们 要 去 哪儿{dove}。”
«Mio nonno avrebbe fatto il contrario. Mio nonno è morto a tavola.»
  en “My grandfather{nonno} would have done{fatto} the opposite{contrario}. My grandfather{nonno} died{è morto} at the dinner table{a tavola}.”
  de „Mein Großvater{nonno} hätte{avrebbe} das Gegenteil{contrario} getan{fatto}. Mein Großvater{nonno} ist bei{a} Tisch{tavola} gestorben{morto}.“
  ru «Мой дед{nonno} сде́лал бы{avrebbe fatto} наоборо́т{al contrario}. Мой дед{nonno} у́мер{è morto} за столо́м{a tavola}».
  zh “ 要是 我 爷爷{nonno}， 他 不 会 这么{così} 做{fare}。 我 爷爷{nonno} 是 吃饭{mangiare} 的 时候 死{morire} 的。”
«L’ultima volta non è andata così.»
  en “Last{ultima} time{volta} it didn't go{andata} like{così} that{(quello)}.”
  de „Letztes{ultima} Mal{volta} lief{è andata} es anders{diversamente}.“
  ru «В про́шлый{scorsa} раз{volta} всё бы́ло не так».
  zh “ 上次{l’ultima volta} 可{(proprio)} 不 是 这样{così} 的。”
«Firmo. Ma la prossima la scelgo io.»
  en “I'll sign{firmerò}. But next{prossima} time{volta} I choose{scelgo}.”
  de „Ich unterschreibe{firmo}. Aber beim nächsten{prossima} Mal{volta} entscheide{scelgo} ich.“
  ru «Я подпишу́{firmerò}. Но в сле́дующий{prossima} раз{volta} вы́беру{sceglierò} я».
  zh “ 我 写 名字{firmare}。 不过 下次{la prossima volta} 由{(da: spetta a)} 我 来 选{scegliere}。”
Su casa <c>: debiti, amanti, un cugino murato vivo. Niente che porti alla regina.
  en On House <c>: debts{debiti}, lovers{amanti}, a cousin{cugino} walled{murato} up alive{vivo}. Nothing that leads{porti} to the queen.
  de Über das Haus <c>: Schulden{debiti}, Liebhaber{amanti}, ein lebendig{vivo} eingemauerter{murato} Vetter{cugino}. Nichts{niente}, was zur Königin führt{porti}.
  ru Дом <c>: долги́{debiti}, рома́ны{amori}, живо́й{vivo} кузе́н{cugino} за стено́й{muro}. О{su} короле́ве ничего́{niente}.
  zh <c> 家 有 钱{soldi} 的 问题{problemi}， 有 爱情{amore} 的 问题{problemi}， 还 有 一 个 亲戚{parente} 在 墙{muro} 里， 活{vivo} 着。 可是 都 跟{con} 女王 没有 关系{relazione}。
Niente di nuovo.
  en Nothing new{di nuovo}.
  de Nichts{niente} Neues{di nuovo}.
  ru Ничего́{niente} но́вого{di nuovo}.
  zh 没有 新{nuovo} 消息{notizie}。
Casa <c> aveva fame, e ha preso da sola. Tre villaggi hanno chiuso le porte.
  en House <c> was hungry{affamata}, and helped{(ha preso)} itself{da sola}. Three villages{villaggi} have shut{chiuso} their doors{porte}.
  de Das Haus <c> hatte{aveva} Hunger{fame} und hat sich selbst{da sola} bedient{servita}. Drei Dörfer{villaggi} haben{hanno} die Türen{porte} geschlossen{chiuso}.
  ru Дом <c> хоте́л{voleva} есть{mangiare} и взял{ha preso} всё сам{da sé}. Три дере́вни{villaggi} закры́ли{hanno chiuso} две́ри{porte}.
  zh <c> 家 饿{avere fame} 了， 自己{da sola} 去 拿{prendere} 了。 三 个 村子{villaggi} 都 关{chiudere} 上 了 门。
La tosse ha vinto
  en The cough{tosse} won{ha vinto}
  de Der Husten{tosse} hat gewonnen{vinto}
  ru Ка́шель{tosse} победи́л{ha vinto}
  zh 奥塔维娅 病死{morire di malattia|bìngsǐ} 了
Ottavia è morta all’alba, di una cosa normale. I cinque sono venuti al funerale, di sera, e non hanno guardato la bara. Guardavano la sedia.
  en Ottavia died{è morta} at dawn{alba}, of an ordinary{normale} thing{cosa}. The five came{sono venuti} to the funeral{funerale}, in the evening{sera}, and didn't look{guardato} at the coffin{bara}. They were looking{guardavano} at the chair{sedia}.
  de Ottavia starb{è morta} im Morgengrauen{alba}, an{di} etwas ganz{del tutto} Normalem{normale}. Die fünf kamen{sono venuti} am Abend zum Begräbnis{funerale} und sahen{guardavano} den Sarg{bara} nicht an{(guardavano)}. Sie{loro} sahen{guardavano} auf den Stuhl{sedia}.
  ru Отта́вия умерла́{è morta} у́тром{al mattino}, от{di} обы́чной{normale} боле́зни{malattia}. Ве́чером{di sera} на по́хороны{funerale} пришли́{sono venuti} все{tutti e} пя́теро{cinque}. На гроб{bara} они́ не смотре́ли{guardavano}. Они́ смотре́ли{guardavano} на её стул{sedia}.
  zh 天{cielo} 刚{appena} 亮{farsi chiaro}， 奥塔维娅 就 死{morire} 了， 是 很 普通{normale} 的 病{malattia}。 晚上， 五 家 的 人 都 来 送{accompagnare} 她。 他们 没有{non} 看 她， 他们 看 的 是 那 把{(classificatore)} 椅子{sedia}。
La città è salita al palazzo
  en The city came up{è salita} to the palace
  de Die Stadt kam{è venuta} zum Palast herauf{su}
  ru Го́род пришёл{è venuta} во дворе́ц
  zh 全{tutta} 城 的 人 来 到 王宫
Non erano arrabbiati con lei. Erano arrabbiati, e lei era lì.
  en They weren't angry{arrabbiati} with her. They were angry{arrabbiati}, and she was there.
  de Sie{loro} waren nicht wütend{arrabbiati} auf{con} sie. Sie{loro} waren wütend{arrabbiati}, und sie war da.
  ru Они́ зли́лись{erano arrabbiati} не на{con} неё{lei}. Они́ про́сто{semplicemente} зли́лись{erano arrabbiati}, а она́ была́ там.
  zh 他们 不 是 生{(essere)} 她 的 气{arrabbiati}。 他们 就是{proprio} 生气{arrabbiarsi}， 她 刚好{per caso} 在 那儿。
Un altro consigliere
  en Another{un altro} adviser{consigliere}
  de Ein anderer{altro} Berater{consigliere}
  ru Друго́й{altro} сове́тник{consigliere}
  zh 换{cambiare} 了 一 个 顾问{consigliere}
«Hai fatto quello che potevi», dice Ottavia. È gentile. Fuori c’è già qualcuno che aspetta la tua stanza.
  en “You did{hai fatto} what you could{potevi},” says{dice} Ottavia. She is kind{gentile}. Outside{fuori}, someone is already{già} waiting{aspetta} for your room{stanza}.
  de „Du hast getan{fatto}, was du konntest{potevi}“, sagt{dice} Ottavia. Sie ist freundlich{gentile}. Draußen{fuori} wartet{aspetta} schon{già} jemand auf dein Zimmer{stanza}.
  ru «Э́то не твоя́{tua} вина́{colpa}», — говори́т{dice} Отта́вия. Она́ добра́{gentile}. А за две́рью{porta} кто́-то уже́ ждёт{aspetta} твою́{tua} ко́мнату{stanza}.
  zh “ 你 已经 尽力{fare il possibile|jìnlì} 了。”奥塔维娅 说， 她 很 客气{gentile}。 外面{fuori} 已经 有 人 在 等{aspettare} 你 的 房间{stanza} 了。
Il patto è rotto
  en The pact is broken{rotto}
  de Der Pakt ist gebrochen{rotto}
  ru Догово́ра{patto} бо́льше{più} нет
  zh 约定{patto} 没有 了
Cinque buste, la stessa notte. Dentro ognuna, un pezzo del trattato, strappato bene.
  en Five envelopes{buste}, the same{stessa} night. Inside{dentro} each{ognuna}, a piece{pezzo} of the treaty{trattato}, neatly{bene} torn{strappato}.
  de Fünf Umschläge{buste}, in derselben{stessa} Nacht. In jedem{ognuna} ein Stück{pezzo} des Vertrags{trattato}, sauber{bene} zerrissen{strappato}.
  ru Пять пи́сем{lettere} за{in} одну́{una} ночь. В ка́ждом{ognuna} — ро́вный{regolare} кусо́к{pezzo} догово́ра{trattato}.
  zh 一{stesso} 个 晚上， 来 了 五 封{(classificatore)} 信。 每{ogni} 封{(classificatore)} 信 里 都 有 一 小 块{pezzo} 约定{trattato}， 撕{strappare} 得{(come)} 很 好。
<c> ascolta fino in fondo. «Riferirò», dice, e non si capisce a chi.
  en <c> listens{ascolta} right{proprio} to the end{fine}. “I shall report{riferirò} it,” come{(arrivano)} the words{parole}. To whom{chi} is not clear{chiaro}.
  de <c> hört{ascolta} bis{fino} zum Ende{fine} zu{(ascolta)}. „Ich werde es weitergeben{riferire}.“ An{a} wen{chi}, bleibt{resta} unklar{non chiaro}.
  ru <c> слу́шает{ascolta} до{fino a} конца́{fine}. «Я переда́м{riferirò}». Непоня́тно{non si capisce}, кому́{a chi}.
  zh <c> 一直{(ininterrottamente)} 听 到 最后{fine}， 说： “ 我 会 告诉{dire a} 他们。” 不 知道{sapere} “ 他们” 是 谁。
Le botti partono al tramonto con lo stemma di casa <c>. In piazza la gente si tiene il braccio.
  en The barrels{botti} leave{partono} at sunset{tramonto}, marked{(segnate)} with the arms{stemma} of House <c>. In the square{piazza} people are holding{si tiene} their arms{braccia}.
  de Die Fässer{botti} fahren{partono} bei Sonnenuntergang{tramonto} ab{(partono)}, mit dem Wappen{stemma} vom Haus <c>. Auf dem Platz{piazza} halten{tengono} sich die Leute den Arm{braccio}.
  ru Ве́чером{di sera} бо́чки{botti} уезжа́ют{partono}. На них{esse} знак{stemma}: дом <c>. На пло́щади{piazza} лю́ди де́ржатся{si tengono} за ру́ку{braccio}.
  zh 天{cielo} 快{quasi} 黑{buio} 的 时候， 车{carri} 出发{partire} 了， 上面{sopra} 写 着 “ <c> 家”。 广场{piazza} 上 的 人 都 按{premere} 着 胳膊{braccio}。
Il regalo è stato aperto, valutato, e messo in vista. Buon segno.
  en The present{regalo} was opened{aperto}, valued{valutato}, and put on display{in vista}. A good{buon} sign{segno}.
  de Das Geschenk{regalo} wurde{(è stato)} geöffnet{aperto}, geschätzt{valutato} und gut{bene} sichtbar{in vista} aufgestellt{messo}. Ein gutes{buon} Zeichen{segno}.
  ru Пода́рок{regalo} откры́ли{hanno aperto}, оцени́ли{hanno valutato} и поста́вили{hanno messo} на ви́дное{in vista} ме́сто{posto}. Хоро́ший{buon} знак{segno}.
  zh 礼物{regalo} 打开{aprire} 了， 看 过 了， 放{mettere} 在 大家{tutti} 都 看得见{visibile|kàndejiàn} 的 地方{posto}。 这 是 好{buono} 事{cosa}。
La tua spia è tornata, a piedi, con le scarpe legate al collo. Sanno che eri tu. Però qualcosa ha visto.
  en Your spy{spia} is back{tornata}, on foot{piedi}, with shoes{scarpe} tied{legate} round{attorno a} the neck{collo}. They know{sanno} it was you. But there was something{qualcosa} to see{vedere}.
  de Deine Spionin{spia} ist zurück{tornata}, zu Fuß{piedi}, die Schuhe{scarpe} um{attorno a} den Hals{collo} gebunden{legate}. Sie{loro} wissen{sanno}, dass du es warst{eri}. Aber etwas hat sie gesehen{visto}.
  ru Твой шпио́н{spia} пришёл{è tornata} пешко́м{a piedi}, боти́нки{scarpe} вися́т{pendono} на ше́е{collo}. Они́ зна́ют{sanno}, кто его́ посла́л{ha mandato}. Но ко́е-что́{qualcosa} он ви́дел{ha visto}.
  zh 你 的 人 走 着 回来{tornare} 了， 鞋{scarpe} 挂{appendere} 在 脖子{collo} 上。 他们 知道{sapere} 是 你。 不过， 他 还是{comunque} 看见{vedere} 了 一些 东西{cose}。
La spia rientra prima dell’alba, dalla porta delle cucine.
  en The spy{spia} slips{(entra piano)} back{(rientra)} before dawn{alba}, through{da} the kitchen{cucina} door{porta}.
  de Die Spionin{spia} kommt{torna} vor{prima di} dem Morgengrauen{alba} zurück{(torna)}, durch{da} die Küchentür{porta della cucina}.
  ru Шпио́н{spia} возвраща́ется{rientra} ещё но́чью, че́рез{attraverso} ку́хню{cucina}.
  zh 天{cielo} 还 没 亮{farsi chiaro}， 你 的 人 就 从{da} 厨房{cucina} 的 门 回来{tornare} 了。
Un accordo di confine, una cena, due firme. Le case <a> e <b> si odiano un po’ meno. Ti costa in vino.
  en A border{confine} agreement{accordo}, a dinner{cena}, two signatures{firme}. Houses <a> and <b> hate{odiano} each other{a vicenda} a little{po’} less{meno}. It costs{costa} you in wine.
  de Ein Grenzvertrag{accordo di confine}, ein Abendessen{cena}, zwei Unterschriften{firme}. Die Häuser{case} <a> und <b> hassen{odiano} sich ein bisschen{po’} weniger{meno}. Es kostet{costa} dich Wein.
  ru Догово́р{accordo} о{su} грани́це{confine}, у́жин{cena}, две по́дписи{firme}. Дома́{case} <a> и <b> тепе́рь ненави́дят{odiano} друг{(a vicenda)} дру́га{(a vicenda)} немно́го{un poco} ме́ньше{meno}. Ты пла́тишь{paghi} вино́м{vino}.
  zh 说好{accordarsi|shuōhǎo} 了 哪儿 是 谁 的 地方{posto}， 吃{mangiare} 了 一 顿{(classificatore)} 饭{cena}， 写 了 两 个 名字{firme}。 <a> 家 和 <b> 家 没有{non} 以前{prima} 那么{così} 恨{odiare} 对方{l’altro} 了。 你 花{spendere} 了 不少{parecchio} 酒。
Gli esattori partono in coppia. Tornano in coppia, che non era scontato.
  en The tax collectors{esattori} set{(partono)} out in pairs{coppia}. They come{tornano} back{(tornano)} in pairs{coppia}, which{(cosa che)} was no sure{scontata} thing{cosa}.
  de Die Steuereinnehmer{esattori} ziehen{partono} zu zweit{in coppia} los{(partono)}. Sie{loro} kommen{tornano} auch zu zweit{in coppia} zurück{(tornano)}, was nicht selbstverständlich{scontato} war.
  ru Сбо́рщики{esattori} нало́гов{delle tasse} ухо́дят{partono} по дво́е{in due}. И возвраща́ются{tornano} по дво́е{in due}. Быва́ет{succede} и не так.
  zh 收{raccogliere} 税{tasse} 的 人 两 个 两 个 地 出发{partire}， 也 两 个 两 个 地 回来{tornare}。 这 可{(proprio)} 不 容易{facile}。
Tre giorni di mercato, musica, e nessuno che muore.
  en Three days{giorni} of market{mercato}, music{musica}, and nobody dying{muore}.
  de Drei Tage{giorni} Markt{mercato}, Musik{musica}, und niemand stirbt{muore}.
  ru Три дня{giorni} я́рмарки{mercato}, му́зыка{musica}, и никто́ не у́мер{è morto}.
  zh 三 天{giorni} 的 市场{mercato}， 有 音乐{musica}， 也 没有 人 死{morire}。
Uomini nuovi alle porte. Uno per ogni finestra della regina.
  en New{nuovi} men at the gates{porte}. One for each{ogni} of the queen's windows.
  de Neue{nuovi} Männer{uomini} an{a} den Toren{porte}. Einer{uno} für jedes{ogni} Fenster der Königin.
  ru Но́вые{nuovi} лю́ди у двере́й{porte}. По одному́{uno} на{per} ка́ждое{ogni} окно́ короле́вы{della regina}.
  zh 门口{alla porta} 有 新{nuovi} 人 了。 女王 的 每{ogni} 个 窗户 都 有 一 个 人。
Una settimana in campagna, al sole. Ottavia dorme, mangia, non legge lettere.
  en A week in the country{campagna}, in the sun{sole}. Ottavia sleeps{dorme}, eats{mangia}, reads{legge} no letters.
  de Eine Woche auf{in} dem Land{campagna}, in der Sonne{sole}. Ottavia schläft{dorme}, isst{mangia}, liest{legge} keine Briefe.
  ru Неде́ля в дере́вне{campagna}, на со́лнце{sole}. Отта́вия спит{dorme}, ест{mangia} и не чита́ет{legge} пи́сем{lettere}.
  zh 在 农村{campagna} 过{passare} 了 一 个 星期， 天天{ogni giorno} 有 太阳{sole}。 奥塔维娅 睡觉{dormire}， 吃饭{mangiare}， 不 看{leggere} 信。
Cenate in cucina, dopo che tutti sono andati a letto. Non parlate di niente di importante.
  en You have dinner{cenate} in the kitchen{cucina} after everyone has gone{è andato} to bed{letto}. You talk{parlate} about nothing important{importante}.
  de Ihr{voi} esst{cenate} in der Küche{cucina}, nachdem{dopo che} alle{tutti} ins{al} Bett{letto} gegangen{andati} sind. Ihr{voi} redet{parlate} über nichts{niente} Wichtiges{importante}.
  ru Вы у́жинаете{cenate} на ку́хне{cucina}, когда́ все спят{dormono}. О{di} ва́жном{importante} вы не говори́те{parlate}.
  zh 大家{tutti} 都 睡{dormire} 了 以后， 你们 在 厨房{cucina} 里 吃饭{cenare}。 你们 没 谈{parlare} 什么 重要{importante} 的 事{cose}。
«Da bambina volevo fare la carpentiera», dice. «Le sedie non votano.»
  en “As a child{bambina} I wanted{volevo} to be a carpenter{carpentiera},” she says{dice}. “Chairs{sedie} don't vote{votano}.”
  de „Als{da} Kind{bambina} wollte{volevo} ich Tischlerin{carpentiera} werden{diventare}“, sagt{dice} sie. „Stühle{sedie} stimmen{votano} nicht ab{(votano)}.“
  ru «В де́тстве{da bambina} я хоте́ла{volevo} де́лать{fare} ме́бель{mobili}, — говори́т{dice} она́. — Сту́лья{sedie} не голосу́ют{votano}».
  zh “ 小时候{da bambina}， 我 想 做{fare} 椅子{sedie}。”她 说， “ 椅子{sedie} 不 会 投票{votare}。”
Ti chiede come stai. Ci metti un po’ a capire che è una domanda.
  en She asks{chiede} how you are{stai}. It takes{ci metti} you a while{po’} to realise{capire} it is a question{domanda}.
  de Sie fragt{chiede}, wie es dir geht{va (stai)}. Du brauchst{ci metti} eine Weile{po’}, bis{finché} du merkst{capisci}, dass das eine Frage{domanda} ist.
  ru Она́ спра́шивает{chiede}, как у тебя́{te} дела́{(come stai)}. Ты не сра́зу{subito} понима́ешь{capisci}, что{che} э́то вопро́с{domanda}.
  zh 她 问{chiedere} 你 过{passarsela} 得{(come)} 怎么样{come}。 过{passare} 了 一会儿{un po’}， 你 才{solo allora} 明白{capire} 她 是 在 问{chiedere} 你。
Sono entrati in tre, dalla porta piccola. Le guardie erano dove dovevano essere. Quando è finita, Ottavia era in piedi con un candelabro in mano. Uno dei tre portava ancora il guanto.
  en Three of them came{sono entrati} in through{da} the small{piccola} door{porta}. The guards were where they should be. When it was over{finita}, Ottavia was standing{in piedi} with a candlestick{candelabro} in her{(sua)} hand{mano}. One of the three still had his glove{guanto} on.
  de Sie{loro} kamen{sono entrati} zu dritt{in tre}, durch{da} die kleine{piccola} Tür{porta}. Die Wachen waren da, wo sie{loro} sein{essere} sollten{dovevano}. Als{quando} es vorbei{finita} war, stand{stava} Ottavia da, einen Leuchter{candelabro} in der Hand{mano}. Einer{uno} der drei trug{portava} noch den Handschuh{guanto}.
  ru Они́ вошли́{sono entrati} втроём{in tre}, че́рез{attraverso} ма́ленькую{piccola} дверь{porta}. Стра́жа была́ на ме́сте{posto}. Пото́м{poi} Отта́вия стоя́ла{stava in piedi} с подсве́чником{candelabro} в руке́{mano}. На одно́м{uno} из трёх{tre} ещё была́ перча́тка{guanto}.
  zh 三 个 人 从{da} 小 门 进来{entrare} 了。 卫兵 都 在 该{dovere} 在 的 地方{posto}。 结束{finire} 的 时候， 奥塔维娅 还 站{stare in piedi} 着， 手 里 拿{tenere} 着 一 个 灯{candelabro, lampada}。 三 个 人 里， 有 一 个 还 戴{portare} 着 手套{guanto}。
Casa <c> si prende il trono
  en House <c> takes{si prende} the throne
  de Das Haus <c> nimmt{prende} sich den Thron
  ru Дом <c> берёт{prende} трон
  zh <c> 家 当{diventare} 上 了 国王{re}
È successo in silenzio. Al mattino Ottavia era seduta sul trono, pallida, bella, ferma. Accanto a lei c’era <c>. «La regina sta bene», ha detto. «Starà sempre bene.»
  en It happened{è successo} in silence{silenzio}. In the morning{mattino} Ottavia was sitting{seduta} on the throne, pale{pallida}, beautiful{bella}, still{ferma}. Beside{accanto a} her was <c>. “The queen is well{bene}. She will always be well{bene}.”
  de Es geschah{è successo} lautlos{in silenzio}. Am Morgen{mattino} saß{era seduta} Ottavia auf dem Thron, blass{pallida}, schön{bella}, reglos{ferma}. Neben{accanto a} ihr{lei} stand{stava} <c>. „Der Königin geht{va} es gut{bene}. Es wird ihr{a lei} immer gut{bene} gehen{andare}.“
  ru Всё бы́ло ти́хо{in silenzio}. У́тром{al mattino} Отта́вия сиде́ла{era seduta} на тро́не{trono}, бле́дная{pallida}, краси́вая{bella}, и не дви́галась{si muoveva}. Ря́дом{accanto} был кто́-то ещё: <c>. «Короле́ва здоро́ва{sta bene}. Она́ всегда́ бу́дет здоро́ва{starà bene}».
  zh 一切{tutto} 都 很 安静{silenzioso}。 早上{al mattino}， 奥塔维娅 坐{sedere} 在 那里， 脸{viso} 很 白{pallido}， 很 美{bella}， 一 动{muoversi} 也 不 动{muoversi}。 旁边{accanto} 是 <c>： “ 女王 很 好{bene}。 她 会 一直{sempre} 很 好{bene}。”
Ottavia, per sempre
  en Ottavia, forever{per sempre}
  de Ottavia, für immer
  ru Отта́вия навсегда́{per sempre}
  zh 永远{per sempre} 的 奥塔维娅
L’ha chiesto lei, e l’ha chiesto a te di scegliere chi. <c> ha fatto quello che doveva in un minuto, senza guardare nessuno. Le altre quattro case hanno contato, in silenzio, quanto vuol dire una regina che non muore. <f>
  en She asked{ha chiesto} for it, and she asked{ha chiesto} you to choose{scegliere} who. <c> did{ha fatto} what was needed{serviva} in one minute{minuto}, without looking at{guardare} anyone. The other{altre} four houses{case} counted{hanno contato}, in silence{silenzio}, what it means{vuol dire}: a queen who doesn't die{muore}. <f>
  de Sie hat darum{(questo)} gebeten{chiesto}, und dich hat sie gebeten{chiesto}, zu wählen{scegliere}, wer. <c> hat in einer Minute{minuto} getan{fatto}, was nötig{necessario} war, ohne jemanden{qualcuno} anzusehen{guardare}. Die anderen{altre} vier Häuser{case} haben{hanno} still{in silenzio} gerechnet{fatto i conti}, was eine Königin bedeutet{vuol dire}, die{che} nicht stirbt{muore}. <f>
  ru Она́ сама́{lei stessa} попроси́ла{l’ha chiesto}. А вы́брать{scegliere}, кто э́то сде́лает{farà}, попроси́ла{ha chiesto} тебя́{te}. <c>: одна́ мину́та{minuto}, ни на{(verso)} кого́{nessuno} не глядя́{guardando}. Други́е{altre} четы́ре до́ма{case} мо́лча{in silenzio} счита́ли{contavano}, что э́то зна́чит{vuol dire}: короле́ва, кото́рая{che} не умира́ет{muore}. <f>
  zh 是 她 自己{lei stessa} 要 的， 也 是 她 请{chiedere} 你 选{scegliere} 的 人。 <c> 只 用{impiegare} 了 一 分钟{minuto}， 谁 也 没 看。 另外{altre} 四 家 都 没 说 话{parole}， 他们 在 想： 一 个 不 会 死{morire} 的 女王， 是 什么 意思{significato}。 <f>
Lei, quando ha riaperto gli occhi, ha detto il tuo nome.
  en When she opened{ha riaperto} her{gli} eyes{occhi} again, she said{ha detto} your name.
  de Als{quando} sie die Augen{occhi} wieder öffnete{ha aperto}, sagte{ha detto} sie deinen Namen.
  ru Когда́ она́ сно́ва откры́ла{ha aperto} глаза́{occhi}, она́ сказа́ла{ha detto} твоё и́мя{nome}.
  zh 她 再{di nuovo} 打开{aprire} 眼睛{occhi} 的 时候， 说 的 是 你 的 名字{nome}。
Quando ha riaperto gli occhi non ha detto niente.
  en When she opened{ha riaperto} her{gli} eyes{occhi} again, she said{ha detto} nothing.
  de Als{quando} sie die Augen{occhi} wieder öffnete{ha aperto}, sagte{ha detto} sie nichts{niente}.
  ru Когда́ она́ сно́ва откры́ла{ha aperto} глаза́{occhi}, она́ ничего́{niente} не сказа́ла{ha detto}.
  zh 她 再{di nuovo} 打开{aprire} 眼睛{occhi} 的 时候， 什么 也 没 说。
Una regina umana
  en A human{umana} queen
  de Eine menschliche{umana} Königin
  ru Короле́ва-челове́к{una regina umana}
  zh 女王 是 人
<n> mani alzate, tutte pallide. Ottavia resta sul trono, con la tosse, i suoi anni contati e la città sotto le finestre. «Altri vent’anni», dice. «Forse trenta. Per loro è un pomeriggio.» Poi: «Facciamolo durare».
  en <n> raised{alzate} hands{mani}, all{tutte} of them pale{pallide}. Ottavia stays{resta} on the throne, with her{la sua} cough{tosse}, her{i suoi} numbered{contati} years and the city under{sotto} her{le sue} windows. “Another{altri} twenty{venti} years,” she says{dice}. “Maybe{forse} thirty{trenta}. To them it's an afternoon{pomeriggio}.” Then: “Let's make{facciamo} it last{durare}.”
  de <n> erhobene{alzate} Hände{mani}, alle{tutte} blass{pallide}. Ottavia bleibt{resta} auf dem Thron, mit dem Husten{tosse}, ihren gezählten{contati} Jahren und der Stadt unter{sotto} den Fenstern{finestre}. „Noch zwanzig{venti} Jahre“, sagt{dice} sie. „Vielleicht{forse} dreißig{trenta}. Für die{loro} ist das ein Nachmittag{pomeriggio}.“ Und dann: „Machen{facciamo} wir was draus{da questo}.“
  ru По́дняты{alzate} бле́дные{pallide} ру́ки{mani}: <n>. Отта́вия остаётся{resta} на тро́не{trono}. С ней{lei} ка́шель{tosse}, не́сколько{alcuni} лет жи́зни{di vita} и го́род под{sotto} о́кнами{finestre}. «Ещё два́дцать{venti} лет, — говори́т{dice} она́. — Мо́жет{(forse)} быть{(forse)}, три́дцать{trenta}. Для{per} них{loro} э́то оди́н ве́чер». И пото́м{poi}: «Пусть{che} э́то бу́дут хоро́шие{buoni} го́ды{anni}».
  zh <n> 只{(classificatore)|zhī} 手 举{alzare} 起来{su}， 都 很 白{pallide}。 奥塔维娅 还是{ancora} 女王， 还{ancora} 在 咳嗽{tossire}， 她 的 时间{tempo} 不 多{molto}， 窗户 下面{sotto} 是 她 的 城。 “ 再{ancora} 过{passare} 二十{venti|èrshí} 年 吧。”她 说， “ 也许{forse} 三十{trenta|sānshí} 年。 对{per} 他们 来说{(per quanto riguarda)}， 就 像{come} 一 个 下午{pomeriggio}。” 然后{poi} 她 说： “ 我们 好好{per bene} 过{vivere}。”
Il Concilio ha votato
  en The Council{Concilio} has voted{ha votato}
  de Der Rat{Concilio} hat abgestimmt{votato}
  ru Сове́т{Concilio} проголосова́л{ha votato}
  zh 投票{votazione} 结束{finire} 了
Nessuna mano
  en No hands{mani}
  de Keine Hand{mano}
  ru Ни{nemmeno} одно́й{una} руки́{mano}
  zh 一 只{(classificatore)|zhī} 手 也 没有
Una mano sola
  en A single{sola} hand{mano}
  de Nur eine Hand{mano}
  ru То́лько одна́ рука́{mano}
  zh 只 有 一 只{(classificatore)|zhī} 手
Due mani
  en Two hands{mani}
  de Zwei Hände{mani}
  ru Две руки́{mani}
  zh 只 有 两 只{(classificatore)|zhī} 手
<m>. Non bastano. Ottavia si toglie la corona da sola, prima che qualcuno glielo chieda, e te la dà da reggere. Pesa meno di quanto pensavi.
  en <m>. It isn't enough{abbastanza}. Ottavia takes{toglie} off{(toglie)} the crown herself{da sola}, before anyone asks{chieda}, and gives{dà} it to you to hold{reggere}. It weighs{pesa} less{meno} than you thought{pensavi}.
  de <m>. Das reicht{basta} nicht. Ottavia nimmt{toglie} die Krone selbst{da sola} ab{(toglie)}, bevor jemand sie darum bittet{chieda}, und gibt{dà} sie{la (corona)} dir zum{da} Halten{reggere}. Sie wiegt{pesa} weniger{meno}, als{di quanto} du dachtest{pensavi}.
  ru <m>. Э́того ма́ло{poco}. Отта́вия сама́{da sola} снима́ет{toglie} коро́ну{corona}, пока́{finché} никто́ не попроси́л{ha chiesto}, и даёт{dà} её{la (corona)} тебе́ подержа́ть{tenere}. Она́ ле́гче{più leggera}, чем каза́лось{sembrava}.
  zh <m>。 不 够{bastare}。 没 等{aspettare} 别人{altri} 说， 奥塔维娅 就 自己{da sola} 拿{togliere} 下{giù} 王冠{corona|wángguān}， 让{far} 你 拿{tenere} 着。 它 没有{non} 你 想 的 那么{così} 重{pesante}。
Ottavia ha trentun anni, la tosse e un trono. Intorno, cinque casate che erano vecchie quando suo nonno era un bambino. Il patto dice che a regnare dev’essere un essere umano. Fra <n> settimane il Concilio decide se il patto vale ancora: servono tre case su cinque.
  en Ottavia is thirty-one{trentuno}, with a cough{tosse} and a throne. Around{intorno} her, five houses{casate} that were old when her{suo} grandfather{nonno} was a child{bambino}. The pact says{dice} a human{umano} being{essere} must reign{regnare}. In <n> weeks the Council{Concilio} decides{decide} whether{se} the pact still holds{vale}: you need{servono} three houses{case} out of{su} five.
  de Ottavia ist einunddreißig{trentuno}, hat Husten{tosse} und einen Thron. Um{intorno a} sie herum{(intorno)} fünf Häuser{casate}, die{che} schon{già} alt waren, als{quando} ihr{suo} Großvater{nonno} ein Kind{bambino} war. Der Pakt sagt{dice}, dass ein Mensch{essere umano} regieren{regnare} muss{deve}. In <n> Wochen entscheidet{decide} der Rat{Concilio}, ob der Pakt noch gilt{vale}: Dafür{per questo} braucht{servono} es drei von fünf Häusern{case}.
  ru Отта́вии три́дцать{trenta} оди́н год, у неё{lei} ка́шель{tosse} и трон. Вокру́г{intorno} пять домо́в{casate}, ста́рых{vecchie} уже́ тогда́, когда́ её дед{nonno} был ребёнком{bambino}. По догово́ру{patto} пра́вить{regnare} до́лжен{deve} челове́к. Че́рез{fra} <n> неде́ль Сове́т{Concilio} реши́т{deciderà}, ну́жен{serve} ли{(se)} ещё э́тот догово́р{patto}. Нужны́{servono} три до́ма{case} из пяти́{cinque}.
  zh 奥塔维娅 三十一{trentuno|sānshíyī} 岁{anni}， 有 咳嗽{tosse} 的 病{malattia}， 是 女王。 她 旁边{intorno} 有 五 家 人， 她 爷爷{nonno} 还{ancora} 是 孩子 的 时候， 他们 就 很 老{vecchi} 了。 按照{secondo} 约定{patto}， 国王{re} 必须 是 人。 <n> 个 星期 以后， 大家{tutti} 要 投票{votare} 决定{decidere}， 这 个 约定{patto} 还{ancora} 要 不 要。 五 家 里 要 有 三 家 同意{essere d’accordo}。
Tu la consigli. Ogni settimana rispondi alle lettere, poi hai tre mosse.
  en You advise{consigli} her. Every{ogni} week you answer{rispondi a} the letters, then you have three moves{mosse}.
  de Du berätst{consigli} sie. Jede{ogni} Woche beantwortest{rispondi a} du die Briefe, dann hast du drei Züge{mosse}.
  ru Ты даёшь{dai} ей{a lei} сове́ты{consigli}. Ка́ждую{ogni} неде́лю ты отвеча́ешь{rispondi} на{a} пи́сьма, пото́м{poi} у тебя́ три хо́да{mosse}.
  zh 你 是 她 的 顾问{consigliere}。 每{ogni} 个 星期 你 先{prima} 回{rispondere a} 信， 然后{poi} 可以 做{fare} 三 件 事{cose}。
Tu la consigli. Ogni settimana rispondi alle lettere, poi hai due mosse.
  en You advise{consigli} her. Every{ogni} week you answer{rispondi a} the letters, then you have two moves{mosse}.
  de Du berätst{consigli} sie. Jede{ogni} Woche beantwortest{rispondi a} du die Briefe, dann hast du zwei Züge{mosse}.
  ru Ты даёшь{dai} ей{a lei} сове́ты{consigli}. Ка́ждую{ogni} неде́лю ты отвеча́ешь{rispondi} на{a} пи́сьма, пото́м{poi} у тебя́ два хо́да{mosse}.
  zh 你 是 她 的 顾问{consigliere}。 每{ogni} 个 星期 你 先{prima} 回{rispondere a} 信， 然后{poi} 可以 做{fare} 两 件 事{cose}。
Una delle cinque non vuole aspettare il voto e sta preparando qualcosa. Raccogli indizi, e accusa quando hai la certezza: si può fare una volta sola.
  en One of the five doesn't want{vuole} to wait{aspettare} for the vote{voto} and is preparing{sta preparando} something{qualcosa}. Gather{raccogli} clues{indizi}, and accuse{accusa} when you are certain{certezza}: it can be done{fare} only once{una volta}.
  de Eines{una} der{delle} fünf will{vuole} die Abstimmung{voto} nicht abwarten{aspettare} und bereitet{prepara} etwas vor{(prepara)}. Sammle{raccogli} Hinweise{indizi} und klage{accusa} an{(accusa)}, wenn du sicher{certezza} bist: Das geht{si può} nur einmal{una volta}.
  ru Оди́н из пяти́{cinque} не хо́чет{vuole} ждать{aspettare} и что́-то{qualcosa} гото́вит{prepara}. Собира́й{raccogli} ули́ки{indizi} и обвиня́й{accusa}, когда́ всё я́сно{chiaro}: э́то мо́жно{si può} то́лько оди́н раз{volta}.
  zh 五 家 里 有 一 家 不 想 等{aspettare} 投票{votazione}， 正在{(stare facendo)} 准备{preparare} 做{fare} 一 件 坏{cattiva} 事{cosa}。 你 要 慢慢{piano piano} 找{cercare}， 知道{sapere} 是 谁 以后 再{(solo allora)} 说 出来{(fuori)}： 只 有 一 次{volta} 机会{occasione}。
Nella notte
  en During{durante} the night
  de In der Nacht
  ru Э́той{questa} но́чью
  zh 夜{notte} 里
Ottavia
  en Ottavia
  de Ottavia
  ru Отта́вия
  zh 奥塔维娅
la regina
  en the queen
  de die Königin
  ru короле́ва
  zh 女王
Il capitano delle guardie
  en The captain of the guards
  de Der Hauptmann der Wache
  ru Капита́н стра́жи{guardia}
  zh 卫兵 队长
La città
  en The city
  de Die Stadt
  ru Го́род
  zh 城 里 的 人
Il Concilio
  en The Council{Concilio}
  de Der Rat{Concilio}
  ru Сове́т{Concilio}
  zh 投票{votazione} 的 晚上
Silenzio in sala
  en Silence{silenzio} in the hall{sala}
  de Stille{silenzio} im Saal{sala}
  ru В за́ле{sala} тишина́{silenzio}
  zh 没有 人 说 话{parole}
Un errore
  en A mistake{errore}
  de Ein Fehler{errore}
  ru Оши́бка{errore}
  zh 错{sbagliare} 了
<c> non nega. Guarda gli indizi sul tavolo, uno per uno, come si guarda un conto. «Era un buon piano», dice. Le altre quattro case si sono già spostate di un passo.
  en <c> denies{nega} nothing, and studies{guarda} the clues{indizi} on the table{tavolo} one by{per} one, like{come} a bill{conto}. “It was a good{buon} plan{piano}.” The other{altre} four houses{case} have already{già} moved{spostate} a step{passo} away.
  de <c> leugnet{nega} nichts{niente} und betrachtet{guarda} die Hinweise{indizi} auf dem Tisch{tavolo}, einen nach dem anderen{altro}, wie eine Rechnung{conto}. „Es war ein guter{buon} Plan{piano}.“ Die anderen{altre} vier Häuser{case} sind schon{già} einen Schritt{passo} weggerückt{spostate}.
  ru <c> не спо́рит{discute, nega} и смо́трит{guarda} на ули́ки{indizi} на столе́{tavolo}, одну́{uno} за друго́й{altro}, как на счёт{conto}. «Э́то был хоро́ший{buon} план{piano}». Други́е{altre} четы́ре до́ма{case} уже́ отошли́{si sono spostate} на{di} шаг{passo}.
  zh <c> 没有{non} 说 “ 不 是 我”， 只 是 看 着 桌子{tavolo} 上 的 线索{indizi|xiànsuǒ}， 一 个 一 个 地 看， 好像{come se} 在 看 账单{conto|zhàngdān}： “ 本来{in origine} 是 个 好{buon} 计划{piano}。” 另外{altre} 四 家 的 人 已经 走 开{lontano} 了 一 步{passo}。
<c> si alza piano. «Avevo un’opinione di voi», dice. Fuori, da qualche parte, qualcuno ha smesso di preoccuparsi.
  en <c> rises{si alza} slowly{piano}. “I used{(prima)} to have{avere} an opinion{opinione} of you.” Outside{fuori}, somewhere{da qualche parte}, someone has stopped{ha smesso} worrying{preoccuparsi}.
  de <c> steht{si alza} langsam{piano} auf{su}. „Ich hatte{avevo} eine Meinung{opinione} von Euch{voi}.“ Draußen{fuori}, irgendwo{da qualche parte}, hat jemand aufgehört{smesso}, sich Sorgen{preoccupazioni} zu machen{fare}.
  ru <c> ме́дленно{piano} встаёт{si alza}. «У меня́ бы́ло мне́ние{opinione} о{su} вас». А где́-то{da qualche parte} далеко́{lontano} кто́-то переста́л{ha smesso} беспоко́иться{preoccuparsi}.
  zh <c> 慢慢{piano} 站{alzarsi} 起来{su}： “ 我 以前{prima} 觉得{pensare} 您{Lei} 很 聪明{intelligente}。” 在 外面{fuori} 什么 地方{posto}， 有 一 个 人 不 再{più} 担心{preoccuparsi} 了。
Mezzanotte. Cinque sedie. Ottavia ha voluto le candele e non le torce.
  en Midnight{mezzanotte}. Five chairs{sedie}. Ottavia asked{ha voluto} for candles{candele}, not torches{torce}.
  de Mitternacht{mezzanotte}. Fünf Stühle{sedie}. Ottavia wollte{ha voluto} Kerzen{candele} und keine Fackeln{torce}.
  ru По́лночь{mezzanotte}. Пять сту́льев{sedie}. Отта́вия захоте́ла{ha voluto} све́чи{candele}, а не{e non} фа́келы{torce}.
  zh 晚上 十二{dodici|shíèr} 点{ore}。 五 把{(classificatore)} 椅子{sedie}。 奥塔维娅 说， 不 要 太{troppa} 多{(tanta)} 灯{luci}。
«Il patto ci è servito.»
  en “The pact has served{è servito} us.”
  de „Der Pakt hat uns genützt{servito}.“
  ru «Догово́р{patto} нам помога́л{aiutava}».
  zh “ 约定{patto} 对{per} 我们 有用{utile}。”
«Per ora.»
  en “For now.”
  de „Vorerst{per ora}.“
  ru «Пока́{per ora} да».
  zh “ 现在 还 可以{va bene}。”
guarda il tavolo.
  en eyes{occhi} on the table{tavolo}.
  de der Blick{sguardo} geht{va} zum Tisch{tavolo}.
  ru взгляд{sguardo} в стол{tavolo}.
  zh 看 着 桌子{tavolo}。
«Era ora.»
  en “About{(finalmente)} time{ora}.”
  de „Es wurde{era} auch Zeit{ora}.“
  ru «Давно́{da tempo} пора́{è ora}».
  zh “ 早{prima} 该{dovere} 这样{così} 了。”
Prima di entrare Ottavia ti ha stretto il braccio. «C’è anche l’altra strada. Dimmi tu.»
  en Before you went{entrare} in, Ottavia squeezed{ha stretto} your arm{braccio}. “There is the other{altra} road{strada}, too. You tell{dimmi} me.”
  de Vor{prima di} dem Eintreten{entrare} hat Ottavia dir den Arm{braccio} gedrückt{stretto}. „Es gibt{c’è} auch den anderen{altra} Weg{strada}. Sag{dimmi} du es mir.“
  ru Пе́ред{prima di} вхо́дом{entrata} Отта́вия сжа́ла{ha stretto} твою́{tua} ру́ку{braccio}. «Есть{c’è} и друго́й{altra} путь{strada}. Реша́й{decidi} ты».
  zh 进来{entrare} 以前{prima}， 奥塔维娅 拉{tirare} 了 一下 你 的 胳膊{braccio}： “ 还 有 另{altra} 一 条 路{strada}。 你 说 吧。”
«Andiamo», dice Ottavia.
  en “Let's go{andiamo},” says{dice} Ottavia.
  de „Gehen{andiamo} wir“, sagt{dice} Ottavia.
  ru «Идём{andiamo}», — говори́т{dice} Отта́вия.
  zh “ 走 吧。”奥塔维娅 说。
Chiedere il voto
  en Ask{chiedere} for the vote{voto}
  de Zur Abstimmung{voto} aufrufen{chiamare}
  ru Проси́ть{chiedere} голосова́ть{votare}
  zh 请{chiedere} 大家{tutti} 投票{votare}
Che diventi una di loro
  en Let her become{diventi} one of them
  de Sie soll{deve} eine von ihnen{loro} werden{diventare}
  ru Пусть{che} она́ ста́нет{diventi} одно́й{una} из них{loro}
  zh 让{lasciare} 她 变成{diventare} 他们 那样{così}
A preparare il colpo era casa <c>.
  en It was House <c> preparing{a preparare} the coup{colpo}.
  de Den Umsturz{colpo} hatte{aveva} das Haus <c> vorbereitet{preparato}.
  ru Загово́р{complotto} гото́вил{preparava} дом <c>.
  zh 做{fare} 坏{cattiva} 事{cosa} 的 是 <c> 家。
Amica dei <c>.
  en A friend{amica} of House <c>.
  de Mit dem Haus <c> befreundet{amica}.
  ru Друг{amica}: дом <c>.
  zh <c> 家 是 朋友{amica}。
Nemica dei <c>.
  en An enemy{nemica} of House <c>.
  de Mit dem Haus <c> verfeindet{nemica}.
  ru Враг{nemica}: дом <c>.
  zh <c> 家 是 敌人{nemica}。
Nessun amico, nessun nemico.
  en No friends{amici}, no enemies{nemici}.
  de Keine Freunde{amici}, keine Feinde{nemici}.
  ru Ни{né} друзе́й{amici}, ни{né} враго́в{nemici}.
  zh 没有 朋友{amici}， 也 没有 敌人{nemici}。
Il patto prevede che la regina assista al conteggio degli eredi di Corvara. Dura una notte intera, in piedi.
  en The pact says{prevede} the queen must attend{assistere} the counting{conteggio} of the Corvara heirs{eredi}. It lasts{dura} a whole{intera} night, standing{in piedi}.
  de Laut{secondo} Pakt muss die Königin dabei{presente} sein{essere}, wenn das Haus Corvara seine{i suoi} Erben{eredi} zählt{conta}. Es dauert{dura} eine ganze{intera} Nacht, im Stehen{stare in piedi}.
  ru По{secondo} догово́ру{patto} короле́ва должна́{deve} смотре́ть{assistere, guardare}, как дом Корва́ра счита́ет{conta} насле́дников{eredi}. Э́то це́лая{intera} ночь, сто́я{in piedi}.
  zh 按照{secondo} 约定{patto}， 科瓦拉 家 数{contare|shǔ} 孩子{eredi, figli} 的 时候， 女王 必须 在 旁边{accanto}。 要 站{stare in piedi} 一 个 晚上。
La regina verrà
  en The queen will come{verrà}
  de Die Königin wird kommen{venire}
  ru Короле́ва придёт{verrà}
  zh 女王 会 来
Quarantuno eredi. Ottavia li ha contati tutti. Uno in più dell’anno scorso, e nessuno ha spiegato come.
  en Forty-one{quarantuno} heirs{eredi}. Ottavia counted{ha contati} them all. One more{in più} than last{scorso} year, and nobody explained{ha spiegato} how.
  de Einundvierzig{quarantuno} Erben{eredi}. Ottavia hat alle gezählt{contato}. Einer{uno} mehr{in più} als{di} letztes{scorso} Jahr, und niemand hat erklärt{spiegato}, wie.
  ru Со́рок{quaranta} оди́н насле́дник{erede}. Отта́вия посчита́ла{ha contato} всех{tutti}. На{di} одного́{uno} бо́льше{in più}, чем в про́шлом{scorso} году́{anno}, и никто́ не объясни́л{ha spiegato} почему́.
  zh 四十一{quarantuno|sìshíyī} 个 孩子{eredi, figli}。 奥塔维娅 一 个 一 个 数{contare|shǔ} 了。 比{rispetto a} 去年 多{di più} 一 个， 没有 人 解释{spiegare} 为什么。
Andrai tu al suo posto
  en You will go{andrai} in her{suo} place{posto}
  de Du gehst{vai} an ihrer{suo} Stelle{posto}
  ru Ты пойдёшь{andrai} вме́сто{al posto di} неё{lei}
  zh 她 不 去， 你 去
«Un consigliere», dice Bertrade. Ti lascia in piedi nell’angolo.
  en “An adviser{consigliere},” says{dice} Bertrade. She leaves{lascia} you standing{in piedi} in the corner{angolo}.
  de „Ein Berater{consigliere}“, sagt{dice} Bertrade. Sie lässt{lascia} dich in der Ecke{angolo} stehen{stare in piedi}.
  ru «Сове́тник{consigliere}», — говори́т{dice} Бертра́да. Всю{tutta} ночь ты стои́шь{stai in piedi} в углу́{angolo}.
  zh “一 个 顾问{consigliere}。”贝特拉 说。 她 让{lasciare} 你 站{stare in piedi} 在 门 旁边{accanto}。
La regina è occupata
  en The queen is busy{occupata}
  de Die Königin ist beschäftigt{occupata}
  ru Короле́ва занята́{occupata}
  zh 女王 很 忙{occupata}
La risposta arriva in una busta vuota.
  en The answer{risposta} arrives{arriva} in an empty{vuota} envelope{busta}.
  de Die Antwort{risposta} kommt{arriva} in einem leeren{vuota} Umschlag{busta}.
  ru Отве́т{risposta} прихо́дит{arriva} в пусто́м{vuota} конве́рте{busta}.
  zh 回信{risposta} 来{arrivare} 了： 一 个 空{vuota|kōng} 信封{busta}。
Un giovane Corvara ha passato il confine e bevuto da un pastore. Bertrade chiede che lo giudichi la famiglia, non il regno.
  en A young{giovane} Corvara crossed{ha passato} the border{confine} and drank{ha bevuto} from a shepherd{pastore}. Bertrade asks{chiede} that the family judge{giudichi} him, not the kingdom.
  de Ein junger{giovane} Corvara ist über{oltre} die Grenze{confine} gegangen{andato} und hat von einem Hirten{pastore} getrunken{bevuto}. Bertrade verlangt{chiede}, dass die Familie über ihn urteilt{giudichi}, nicht das Reich.
  ru Молодо́й{giovane} Корва́ра перешёл{ha passato} грани́цу{confine} и пил{ha bevuto} кровь пастуха́{pastore}. Бертра́да про́сит{chiede}, что́бы его́ суди́ла{giudicasse} семья́, а не{e non} короле́вство.
  zh 一 个 年轻{giovane} 的 科瓦拉 家 人 走 到 了 别的{altro} 地方{posto}， 喝 了 一 个 放羊{pascolare le pecore|fàngyáng} 人 的 血。 贝特拉 要求{chiedere} 由{da parte di} 他们 家 来 判断{giudicare}， 不 是 由{da parte di} 国家。
Lo giudichi la famiglia
  en Let{lasciare} the family judge{giudicare} him
  de Die Familie soll{deve} urteilen{giudicare}
  ru Пусть{che} су́дит{giudichi} семья́
  zh 让{lasciare} 他们 家 判断{giudicare}
Il giovane torna a casa. Il pastore anche, ma guarda sempre dietro di sé.
  en The young man{giovane} goes{torna} home{a casa}. So does the shepherd{pastore}, but he keeps looking{guarda sempre} behind{dietro} him.
  de Der junge{giovane} Mann geht{torna} nach Hause{casa}. Der Hirte{pastore} auch, aber er schaut{guarda} ständig{sempre} hinter{dietro} sich.
  ru Молодо́й{giovane} челове́к возвраща́ется{torna} домо́й{a casa}. Пасту́х{pastore} то́же, но он всё вре́мя{tempo} смо́трит{guarda} наза́д{indietro}.
  zh 那 个 年轻人{giovane} 回 家 了。 放羊{pascolare le pecore|fàngyáng} 人 也 回 家 了， 但是 总是 往{verso} 后面{dietro} 看。
Lo giudica il regno
  en The kingdom judges{giudica} him
  de Das Reich urteilt{giudica}
  ru Су́дит{giudica} короле́вство
  zh 由{da parte di} 国家 判断{giudicare}
Un processo di notte, con le finestre aperte. Tutta la città ad ascoltare.
  en A trial{processo} at night, with the windows open{aperte}. The whole{tutta} city listening{ad ascoltare}.
  de Ein Prozess{processo} bei Nacht, mit offenen{aperte} Fenstern. Die ganze{tutta} Stadt hört zu{ascolta}.
  ru Суд{processo} но́чью, о́кна{finestre} откры́ты{aperte}. Весь{tutta} го́род слу́шает{ascolta}.
  zh 晚上 开{tenere} 会{riunione}， 窗户 都 开{aperte} 着。 全{tutta} 城 的 人 都 在 听。
Giudizio congiunto
  en A joint{congiunto} trial{giudizio}
  de Ein gemeinsames{congiunto} Urteil{giudizio}
  ru Суди́ть{giudicare} вме́сте{insieme}
  zh 一起 判断{giudicare}
Due giudici, due sentenze. Si scopre che dicono la stessa cosa.
  en Two judges{giudici}, two sentences{sentenze}. It turns out{si scopre} they say{dicono} the same{stessa} thing{cosa}.
  de Zwei Richter{giudici}, zwei Urteile{sentenze}. Es stellt{(risulta)} sich heraus{(risulta)}, dass beide{tutte e due} dasselbe{la stessa cosa} sagen{dicono}.
  ru Два судьи́{giudici}, два реше́ния{sentenze}. Ока́зывается{si scopre}, они́ говоря́т{dicono} одно́{una cosa} и то же.
  zh 两 个 人 判断{giudicare}， 两 个 结果{risultato}。 最后{alla fine} 发现{scoprire}， 说 的 是 一样{uguale} 的 话{parole}。
Bertrade offre alla regina un anello di famiglia. Un biglietto: «Si toglie solo tagliandolo».
  en Bertrade offers{offre} the queen a family ring{anello}. A note{biglietto}: “It only comes off{si toglie} if you cut{tagli} it.”
  de Bertrade bietet{offre} der Königin einen Familienring{anello di famiglia} an{(offre)}. Ein Zettel{biglietto}: „Er geht{(viene via)} nur ab{via}, wenn man ihn zerschneidet{taglia}.“
  ru Бертра́да да́рит{offre} короле́ве семе́йное{di famiglia} кольцо́{anello}. В запи́ске{biglietto}: «Снять{togliere} его́ мо́жно{si può}, то́лько е́сли разре́зать{tagliare}».
  zh 贝特拉 要 送{offrire} 女王 一 个 家{famiglia} 里 的 戒指{anello}。 纸条{biglietto|zhǐtiáo} 上 写 着： “ 只有{solo se} 剪{tagliare} 开{aprire} 才{allora} 能 拿{togliere} 下来{giù}。”
Accettare
  en Accept{accettare}
  de Annehmen{accettare}
  ru Согласи́ться{accettare}
  zh 接受{accettare}
È freddo anche dopo un’ora al dito.
  en It is cold{freddo} even{anche} after an hour{ora} on her{suo} finger{dito}.
  de Er ist kalt{freddo}, sogar{perfino} nach einer Stunde{ora} am Finger{dito}.
  ru Оно́ холо́дное{freddo} да́же{perfino} по́сле ча́са{ora} на па́льце{dito}.
  zh 戴{portare} 了 一 个 小时{ora}， 它 还是{ancora} 冷{freddo} 的。
Metterlo nel tesoro
  en Put{mettere} it in the treasury{tesoro}
  de In die Schatzkammer{tesoro} legen{mettere}
  ru Положи́ть{mettere} в казну́{tesoro}
  zh 放{mettere} 进{dentro} 国家 的 钱箱{cassa del tesoro|qiánxiāng}
Vale quanto un mulino. Bertrade chiede ogni volta di vederlo.
  en It is worth{vale} as much{quanto} as a mill{mulino}. Every{ogni} time{volta} she visits{viene in visita}, Bertrade asks{chiede} to see{vedere} it.
  de Er ist so viel wert{vale} wie eine Mühle{mulino}. Bertrade will{vuole} ihn jedes{ogni} Mal{volta} sehen{vedere}.
  ru Оно́ сто́ит{vale} как ме́льница{mulino}. Бертра́да ка́ждый{ogni} раз{volta} про́сит{chiede} его́ показа́ть{mostrare}.
  zh 它 的 价格{prezzo} 跟{come} 一 座{(classificatore)} 小 楼{edificio} 一样{uguale}。 贝特拉 每{ogni} 次{volta} 都 要 看看。
Rifiutare
  en Refuse{rifiutare}
  de Ablehnen{rifiutare}
  ru Отказа́ться{rifiutare}
  zh 拒绝{rifiutare}
Ottavia ti ringrazia. Aveva già infilato la punta del dito.
  en Ottavia thanks{ringrazia} you. She had already{già} slipped{infilato} the tip{punta} of her{suo} finger{dito} in.
  de Ottavia dankt{ringrazia} dir. Sie hatte{aveva} schon{già} die Fingerspitze{punta del dito} hineingesteckt{infilato}.
  ru Отта́вия благодари́т{ringrazia} тебя́{te}. Она́ уже́ наде́ла{aveva infilato} его́ на{su} ко́нчик{punta} па́льца{dito}.
  zh 奥塔维娅 对 你 说 谢谢。 她 已经 把 手指{dito} 放{mettere} 进去{dentro} 了 一点儿。
I Corvara vogliono indietro la torre di Ripa, che era loro duecento anni fa. Ci abitano tre famiglie.
  en The Corvara want{vogliono} the tower{torre} of Ripa back{indietro}; it was theirs{loro} two hundred{cento} years ago{fa}. Three families live{abitano} there{ci}.
  de Die Corvara wollen{vogliono} den Turm{torre} von Ripa zurück{indietro}, der ihnen{a loro} vor{fa} zweihundert{duecento} Jahren gehörte{apparteneva}. Drei Familien wohnen{abitano} darin{dentro}.
  ru Дом Корва́ра хо́чет{vuole} наза́д{indietro} ба́шню{torre} Ри́па. Две́сти{duecento} лет наза́д{fa} она́ была́ их. Там живу́т{vivono} три семьи́{famiglie}.
  zh 科瓦拉 家 想 要 回{indietro} 里帕{Ripa|Lǐpà} 的 高 楼{torre}， 两百{duecento|liǎngbǎi} 年 前{fa} 是 他们 的。 现在 里面{dentro} 住{abitare} 着 三 家{famiglie} 人。
Ridare la torre
  en Give{dare} the tower{torre} back{indietro}
  de Den Turm{torre} zurückgeben{ridare}
  ru Отда́ть{ridare} ба́шню{torre}
  zh 把 楼{torre} 还{ridare|huán} 给{a} 他们
Tre carri, sotto la pioggia, con le galline.
  en Three carts{carri}, in the rain{pioggia}, with the hens{galline}.
  de Drei Karren{carri}, im Regen{pioggia}, mit den Hühnern{galline}.
  ru Три теле́ги{carri} под{sotto} дождём{pioggia}, с ку́рами{galline}.
  zh 三 辆{(classificatore)} 车{carri}， 下 着 雨{pioggia}， 车{carri} 上 还{anche} 有 鸡{galline}。
Offrire oro al posto della torre
  en Offer{offrire} gold instead of{al posto di} the tower{torre}
  de Gold statt{al posto di} des Turms{torre} anbieten{offrire}
  ru Предложи́ть{offrire} зо́лото вме́сто{al posto di} ба́шни{torre}
  zh 给{dare} 钱， 不 给{dare} 楼{torre}
Bertrade pesa le monete, una per una, e ne rimanda indietro una falsa.
  en Bertrade weighs{pesa} the coins{monete} one by{per} one, and sends{manda} back{indietro} a false{falsa} one.
  de Bertrade wiegt{pesa} die Münzen{monete}, eine nach der anderen{altra}, und schickt{manda} eine falsche{falsa} zurück{indietro}.
  ru Бертра́да проверя́ет{controlla} ка́ждую{ogni} моне́ту{moneta} и возвраща́ет{rimanda indietro} одну́{una} фальши́вую{falsa}.
  zh 贝特拉 一 个 一 个 地 检查{controllare} 那些 钱{monete}， 还{ridare|huán} 回来{indietro} 一 个 假{falsa} 的。
La torre è del regno
  en The tower{torre} belongs{appartiene} to the kingdom
  de Der Turm{torre} gehört{appartiene} dem Reich
  ru Ба́шня{torre} — короле́вства{del regno}
  zh 楼{torre} 是 国家 的
La sera stessa, sulla torre, si accende una luce. Nessuna delle tre famiglie l’ha accesa.
  en That{quella} same{stessa} evening{sera} a light{luce} appears{appare} in the tower{torre}. None{nessuna} of the three families lit{ha accesa} it.
  de Noch am selben{stesso} Abend geht{(si accende)} im Turm{torre} ein Licht{luce} an{(si accende)}. Keine der drei Familien hat es angemacht{acceso}.
  ru В тот же{stessa} ве́чер{sera} на ба́шне{torre} загора́ется{si accende} свет{luce}. Никто́ из э́тих{queste} трёх{tre} семе́й{famiglie} его́ не зажига́л{ha acceso}.
  zh 那 天 晚上， 楼{torre} 上 有 一 个 灯{luce} 亮{accendersi} 了。 三 家{famiglie} 人 都 说 不 是 自己{loro stessi} 开{accendere} 的。
Gaspare Drest chiede di comandare lui le guardie della regina, per una stagione.
  en Gaspare Drest asks{chiede} to command{comandare} the queen's guards himself{lui stesso}, for one season{stagione}.
  de Gaspare Drest möchte{vorrebbe} die Wachen der Königin selbst{lui stesso} befehligen{comandare}, eine Jahreszeit{stagione} lang{per}.
  ru Га́спаре Дрест хо́чет{vuole} сам{lui stesso} кома́ндовать{comandare} стра́жей короле́вы{della regina}, то́лько три ме́сяца{mesi}.
  zh 加斯帕·德雷斯 想 自己{lui stesso} 来 管{comandare} 女王 的 卫兵， 管{comandare} 三 个 月{mesi}。
Le guardie marciano meglio. Rispondono anche a un’altra voce.
  en The guards march{marciano} better{meglio}. They also{anche} answer{rispondono} to another{altra} voice{voce}.
  de Die Wachen marschieren{marciano} besser{meglio}. Sie{loro} hören{ascoltano} auch auf{a} eine andere{altra} Stimme{voce}.
  ru Стра́жа хо́дит{marcia} лу́чше{meglio}. Но она́ слу́шает{ascolta} и{anche} друго́й{altra} го́лос{voce}.
  zh 卫兵 走{marciare} 得{(come)} 更 好 了。 他们 也 听{ascoltare} 另{altra} 一 个 声音{voce} 的 话{parole}。
Solo per addestrarle
  en Only to train{addestrare} them
  de Nur zur Ausbildung{addestramento}
  ru То́лько учи́ть{addestrare} их
  zh 只 让{lasciare} 他 教{insegnare|jiāo} 他们
Tre settimane, sei braccia rotte. Alla fine sanno parare un colpo che non si vede arrivare.
  en Three weeks, six{sei} broken{rotte} arms{braccia}. In the end{fine} they can{sanno} block{parare} a blow{colpo} they don't see{vedono} coming{arrivare}.
  de Drei Wochen, sechs{sei} gebrochene{rotte} Arme{braccia}. Am Ende{fine} können{sanno} sie{loro} einen Schlag{colpo} abwehren{parare}, den{che} man nicht kommen{arrivare} sieht{vede}.
  ru Три неде́ли, шесть{sei} сло́манных{rotte} рук{braccia}. Тепе́рь они́ мо́гут{sanno} останови́ть{fermare} уда́р{colpo}, кото́рый{che} не ви́дно{si vede}.
  zh 三 个 星期， 六 个 人 的 胳膊{braccia} 坏{rompersi} 了。 最后{alla fine}， 看不见{non si vede} 的 拳头{pugno} 他们 也 能 挡住{parare}。
«Peccato. Quelle porte le apro con un piede.»
  en “A pity{peccato}. I open{apro} those doors{porte} with one foot{piede}.”
  de „Schade{peccato}. Diese{quelle} Türen{porte} öffne{apro} ich mit einem Fuß{piede}.“
  ru «Жаль{peccato}. Э́ти{quelle} две́ри{porte} я открыва́ю{apro} одно́й{con un} ного́й{piede}».
  zh “ 可惜{peccato}。 那些 门， 我 用{con} 一 只{(classificatore)|zhī} 脚{piede} 就 能 打开{aprire}。”
I Drest vogliono fare guerra agli Oskarin, «una guerra piccola». Chiedono solo che la regina guardi altrove.
  en The Drest want{vogliono} to make{fare} war{guerra} on the Oskarin, “a small{piccola} war{guerra}”. All{tutto ciò che} they ask{chiedono} is that the queen look{guardi} the other{altra} way{parte}.
  de Die Drest wollen{vogliono} gegen{contro} die Oskarin Krieg{guerra} führen{fare}, „einen kleinen{piccola} Krieg{guerra}“. Sie{loro} bitten{chiedono} nur, dass die Königin wegsieht{guardi altrove}.
  ru Дом Дрест хо́чет{vuole} войны́{guerra} с до́мом{casa} Оскари́н, «ма́ленькой{piccola} войны́{guerra}». Короле́ва должна́{deve} то́лько смотре́ть{guardare} в другу́ю{altra} сто́рону{parte}.
  zh 德雷斯 家 想 跟{con} 奥斯卡林 家 “ 小小{un pochino} 地” 打{combattere} 一 次{volta}。 他们 只 要求{chiedere} 女王 看 别的{altro} 地方{posto}。
Guardare altrove
  en Look{guardare} the other{altra} way{parte}
  de Wegsehen{guardare altrove}
  ru Не смотре́ть{guardare}
  zh 看 别的{altro} 地方{posto}
Dura quattro notti. A sud il cielo resta viola per una settimana.
  en It lasts{dura} four nights. In the south{sud} the sky{cielo} stays{resta} purple{viola} for a week.
  de Es dauert{dura} vier Nächte. Im Süden{sud} bleibt{resta} der Himmel{cielo} eine Woche lang{per} violett{viola}.
  ru Э́то дли́тся{dura} четы́ре но́чи. На ю́ге{sud} не́бо{cielo} це́лую{intera} неде́лю фиоле́товое{viola}.
  zh 打{combattere} 了 四 个 晚上。 南边{sud} 的 天{cielo} 紫{viola} 了 一 个 星期。
Fare da arbitro
  en Act{fare} as referee{arbitro}
  de Schlichten{fare da arbitro}
  ru Помо́чь{aiutare} им{loro} договори́ться{mettersi d’accordo}
  zh 帮{aiutare} 他们 谈{discutere}
Ottavia si siede fra i due per nove ore. Alla fine sono d’accordo che ha un buon carattere.
  en Ottavia sits{si siede} between{fra} the two for nine{nove} hours{ore}. In the end{fine} they agree{concordano} that she has a good{buon} temper{carattere}.
  de Ottavia sitzt{è seduta} neun{nove} Stunden{ore} zwischen{fra} den beiden{due}. Am Ende{fine} sind sie{loro} sich einig{d’accordo}, dass sie einen guten{buon} Charakter{carattere} hat.
  ru Отта́вия де́вять{nove} часо́в{ore} сиди́т{siede} ме́жду{fra} ни́ми{loro}. В конце́{fine} они́ согла́сны{d’accordo}: у неё{lei} хоро́ший{buon} хара́ктер{carattere}.
  zh 奥塔维娅 在 他们 中间{in mezzo} 坐{sedere} 了 九 个 小时{ore}。 最后{alla fine} 他们 都 同意{essere d’accordo}： 她 的 脾气{carattere} 很 好。
Vietarlo
  en Forbid{vietare} it
  de Es verbieten{vietare}
  ru Запрети́ть{vietare}
  zh 不 允许{permettere}
«Un divieto», ripete Gaspare, come se assaggiasse la parola.
  en “Forbidden{vietato},” repeats{ripete} Gaspare, as if tasting{assaggiasse} the word{parola}.
  de „Verboten{vietato}“, wiederholt{ripete} Gaspare, als{come se} würde er das Wort{parola} probieren{assaggiare}.
  ru «Нельзя́{vietato}», — повторя́ет{ripete} Га́спаре. Как бу́дто{se} про́бует{assaggia} сло́во{parola} на{(a)} вкус{gusto}.
  zh “ 不 允许{permettere}。”加斯帕 又 说 了 一 遍{volta}， 好像{come se} 在 尝{assaggiare} 这 个 词{parola} 的 味道{sapore}。
Un duello: il campione dei Drest contro chiunque la regina scelga. «Per conoscersi.»
  en A duel{duello}: the Drest champion{campione} against{contro} whoever{chiunque} the queen chooses{sceglie}. “To get to know{conoscere} each other{a vicenda}.”
  de Ein Duell{duello}: der Kämpfer{campione} der Drest gegen{contro} wen{chi} auch immer die Königin wählt{sceglie}. „Um{per} sich kennenzulernen{conoscersi}.“
  ru Дуэ́ль{duello}: лу́чший{migliore} бое́ц{combattente} до́ма{casa} Дрест про́тив{contro} того́{quello}, кого́{che} вы́берет{sceglierà} короле́ва. «Что́бы познако́миться{conoscersi}».
  zh 一 场{(classificatore)} 比武{duello|bǐwǔ}： 德雷斯 家 最 厉害{forte} 的 人， 对{contro} 女王 选{scegliere} 的 人。 “ 认识{conoscersi} 一下。”
Mandare il capitano delle guardie
  en Send{mandare} the captain of the guards
  de Den Hauptmann der Wache schicken{mandare}
  ru Посла́ть{mandare} капита́на стра́жи{guardia}
  zh 让{fare} 卫兵 队长 去
Perde bene. Gaspare lo rimanda a casa con una spada nuova e un occhio in meno.
  en He loses{perde} well{bene}. Gaspare sends{manda} him home{a casa} with a new{nuova} sword{spada} and one eye{occhio} fewer{in meno}.
  de Er verliert{perde} gut{bene}. Gaspare schickt{manda} ihn mit einem neuen{nuova} Schwert{spada} und einem Auge{occhio} weniger{in meno} nach Hause{casa}.
  ru Он хорошо́{bene} прои́грывает{perde}. Га́спаре отправля́ет{manda} его́ домо́й{a casa} с но́вым{nuova} мечо́м{spada} и без одного́{un} гла́за{occhio}.
  zh 他 输{perdere} 得{(come)} 很 漂亮{bene}。 加斯帕 让{fare} 他 回 家 了， 多{in più} 了 一 把{(classificatore)} 新{nuova} 刀{spada}， 少{in meno} 了 一 只{(classificatore)|zhī} 眼睛{occhio}。
Presentarti tu
  en Go{andare} yourself{tu stesso}
  de Selbst{di persona} antreten{presentarsi}
  ru Пойти́{andare} ли́чно{di persona}
  zh 你 自己{di persona} 去
Resti in piedi undici secondi. Gaspare dice che è una bella media.
  en You stay{resti} on your feet{in piedi} for eleven{undici} seconds{secondi}. Gaspare says{dice} that's a fine{bella} average{media}.
  de Du bleibst{resti} elf{undici} Sekunden{secondi} auf{in} den Beinen{piedi}. Gaspare sagt{dice}, das sei ein guter{bella} Durchschnitt{media}.
  ru Ты стои́шь{stai in piedi} на нога́х{gambe} оди́ннадцать{undici} секу́нд{secondi}. Га́спаре говори́т{dice}, что{che} э́то хоро́ший{bella} результа́т{risultato}.
  zh 你 站{stare in piedi} 了 十一{undici|shíyī} 秒{secondi}。 加斯帕 说， 这 个 成绩{risultato} 不错{niente male}。
Declinare con garbo
  en Politely{con garbo} decline{declinare}
  de Höflich{con garbo} ablehnen{declinare}
  ru Ве́жливо{con garbo} отказа́ться{declinare}
  zh 礼貌{con garbo} 地 拒绝{declinare}
Il garbo non è la lingua giusta.
  en Politeness{il garbo} is the wrong{sbagliata} language{lingua}.
  de Höflichkeit{il garbo} ist die falsche{sbagliata} Sprache{lingua}.
  ru Ве́жливость{il garbo} здесь — чужо́й{straniera} язы́к{lingua}.
  zh 这里 的 人 听{capire ascoltando} 不 懂{capire} 礼貌{garbo} 的 话{parole}。
Hanno fame, su al nord. Gaspare lo scrive in una riga: «Mandate sangue o scendiamo a prenderlo».
  en They are hungry{affamati} up{su} north{nord}. Gaspare writes{scrive} it in one line{riga}: “Send{mandate} blood or we come{veniamo} down{giù} and take{prendiamo} it.”
  de Im Norden{nord} haben sie{loro} Hunger{fame}. Gaspare schreibt{scrive} es in einer Zeile{riga}: „Schickt{mandate} Blut, oder wir kommen{veniamo} runter{giù} und holen{prendiamo} es.“
  ru На се́вере{nord} го́лод{fame}. Га́спаре пи́шет{scrive} об{di} э́том одну́{una} стро́чку{riga}: «Присыла́йте{mandate} кровь, и́ли мы придём{verremo} за ней{essa} са́ми{noi stessi}».
  zh 北方{nord} 的 他们 饿{avere fame} 了。 加斯帕 只 写 了 一 句{(classificatore) frase}： “ 送{mandare} 血 来， 要不{se no|yàobù} 我们 下来{scendere} 拿{prendere}。”
Mandarlo
  en Send{mandare} it
  de Es schicken{mandare}
  ru Посла́ть{mandare}
  zh 送{mandare} 过去{là}
Quaranta persone fanno la fila in piazza, con la manica già su. Nessuna guarda le altre.
  en Forty{quaranta} people queue{fanno la fila} in the square{piazza} with their sleeve{manica} already{già} rolled up{tirata su}. Nobody looks at{guarda} the others{altri}.
  de Vierzig{quaranta} Menschen stehen{stanno} auf dem Platz{piazza} Schlange{(in fila)}, den Ärmel{manica} schon{già} hochgekrempelt{tirata su}. Keiner{nessuno} sieht{guarda} die anderen{altri} an{(verso)}.
  ru На пло́щади{piazza} о́чередь{fila}: со́рок{quaranta} челове́к, рука́в{manica} уже́ по́днят{tirata su}. Никто́ не смо́трит{guarda} на други́х{altri}.
  zh 四十{quaranta|sìshí} 个 人 在 广场{piazza} 上 排队{fare la fila}， 已经 把 袖子{manica} 拉{tirare} 起来{su}。 谁 也 不 看 别人{gli altri}。
Comprarlo dai Vetra
  en Buy{comprare} it from the Vetra
  de Es bei den Vetra kaufen{comprare}
  ru Купи́ть{comprare} у до́ма{casa} Ве́тра
  zh 从{da} 维特拉 家 买{comprare}
I Vetra vendono, e si fanno dire grazie.
  en The Vetra sell{vendono} it, and make sure{(fanno in modo)} they are thanked{ringraziati}.
  de Die Vetra verkaufen{vendono} es und lassen{fanno} sich dafür{per questo} danken{ringraziare}.
  ru Дом Ве́тра продаёт{vende} и ждёт{aspetta} «спаси́бо{grazie}».
  zh 维特拉 家 卖{vendere} 了， 还 要 听 你们{voi} 说 谢谢。
Rispondere in una riga: «Scendete»
  en Reply{rispondere} in one line{riga}: “Come{venite} down{giù}”
  de In einer Zeile{riga} antworten{rispondere}: „Kommt{venite} runter{giù}“
  ru Отве́тить{rispondere} одно́й{in una} стро́чкой{riga}: «Приходи́те{venite}»
  zh 只 回答{rispondere} 一 句{(classificatore) frase}： “ 下来{scendere} 吧”
Non scendono. Ma per tre notti si vedono i fuochi.
  en They don't come{vengono} down{giù}. But for three nights you can see the fires{fuochi}.
  de Sie{loro} kommen{vengono} nicht. Aber drei Nächte lang{per} sieht{vede} man die Feuer{fuochi}.
  ru Они́ не прихо́дят{vengono}. Но три но́чи вдали́{lontano} видны́{si vedono} огни́{fuochi}.
  zh 他们 没 下来{scendere}。 但是 三 个 晚上 都 能 看见{vedere} 火光{fuochi|huǒguāng}。
Violante dà un ballo in onore della regina. Sull’invito, in piccolo: «Gli specchi saranno coperti, per cortesia verso di noi».
  en Violante is giving{dà} a ball{ballo} in the queen's honour{onore}. On the invitation{invito}, in small{piccolo} print{scritta}: “The mirrors{specchi} will be covered{coperti}, out of{per} courtesy{cortesia} to us.”
  de Violante gibt{dà} einen Ball{ballo} zu Ehren{in onore} der Königin. Klein{in piccolo} auf der Einladung{invito}: „Die Spiegel{specchi} werden verhängt{coperti}, aus Höflichkeit{cortesia} uns gegenüber{verso}.“
  ru Виола́нте даёт{dà} бал{ballo} для{per} короле́вы. В приглаше́нии{invito} ма́ленькими{piccole} бу́квами{lettere (dell’alfabeto)}: «Зеркала́{specchi} бу́дут закры́ты{coperti}, из ве́жливости{cortesia} к нам».
  zh 维奥兰 为{per} 女王 开{dare} 一 个 晚会{festa}。 请帖{invito|qǐngtiě} 下面{in basso} 有 一 行{riga|háng} 小 字{scritta}： “ 镜子{specchi} 都 会 盖{coprire} 起来{(su)}， 这 是 对{verso} 我们 的 礼貌{cortesia}。”
Andare
  en Go{andare}
  de Hingehen{andare}
  ru Пойти́{andare}
  zh 去
Ottavia balla con tutti e cinque i signori. Con uno, due volte. Al mattino non ricorda quale.
  en Ottavia dances{balla} with all{tutti} five lords{signori}. With one of them, twice{due volte}. In the morning{mattino} she can't remember{ricorda} which{quale}.
  de Ottavia tanzt{balla} mit allen{tutti} fünf Fürsten{signori}. Mit einem{uno} zweimal{due volte}. Am Morgen{mattino} weiß{sa} sie nicht mehr{più}, mit welchem{quale}.
  ru Отта́вия танцу́ет{balla} со все́ми{tutti} пятью́{cinque}. С одни́м{uno} — два ра́за{volte}. У́тром{al mattino} она́ не по́мнит{ricorda}, с кем{chi}.
  zh 奥塔维娅 跟{con} 五 家 的 主人{signori} 都 跳{ballare} 了 舞{(danza)}。 跟{con} 其中{fra loro} 一 个 跳{ballare} 了 两 次{volte}。 早上{al mattino} 她 不 记得{ricordare} 是 哪{quale} 一 个 了。
Mandare un regalo
  en Send{mandare} a present{regalo}
  de Ein Geschenk{regalo} schicken{mandare}
  ru Посла́ть{mandare} пода́рок{regalo}
  zh 送{mandare} 礼物{regalo}
Violante apre il regalo davanti a tutti e non dice da chi viene.
  en Violante opens{apre} the present{regalo} in front of{davanti a} everyone and doesn't say{dice} who it is from.
  de Violante öffnet{apre} das Geschenk{regalo} vor{davanti a} allen{tutti} und sagt{dice} nicht, von wem{chi} es ist.
  ru Виола́нте при{davanti a} всех{tutti} открыва́ет{apre} пода́рок{regalo} и не говори́т{dice}, от{da} кого́{chi} он{esso}.
  zh 维奥兰 当{davanti a} 着 大家{tutti} 的 面{faccia} 打开{aprire} 礼物{regalo}， 可是 不 说 是 谁 送{regalare} 的。
Dare un ballo la stessa sera
  en Give{dare} a ball{ballo} the same{stessa} evening{sera}
  de Am selben{stessa} Abend einen Ball{ballo} geben{dare}
  ru Дать{dare} свой{il proprio} бал{ballo} в тот же{stessa} ве́чер{sera}
  zh 那 天 晚上 自己{noi stessi} 也 开{dare} 晚会{festa}
In piazza, con i violini del mercato. Vengono i Vetra e, a mezzanotte, mezzo ballo di Violante.
  en In the square{piazza}, with the market{mercato} fiddlers{violinisti}. The Vetra come{vengono} and, at midnight{mezzanotte}, half{mezzo} of Violante's ball{ballo}.
  de Auf dem Platz{piazza}, mit den Geigern{violinisti} vom Markt{mercato}. Es kommen{vengono} die Vetra und um{a} Mitternacht{mezzanotte} der halbe{mezzo} Ball{ballo} von Violante.
  ru На пло́щади{piazza}, со скрипача́ми{violinisti} с{da} ры́нка{mercato}. Прихо́дит{viene} дом Ве́тра, а в по́лночь{mezzanotte} — полови́на{metà} госте́й{invitati} Виола́нте.
  zh 就 在 广场{piazza} 上， 音乐{musica} 是 市场{mercato} 里 的 人 演奏{suonare} 的。 维特拉 家 来 了。 晚上 十二{dodici|shíèr} 点{ore}， 维奥兰 的 客人{invitati} 也 来 了 一半{metà}。
Un cugino di Violante chiede la mano di Ottavia. Ha trecentododici anni e, scrive, tutti i denti.
  en A cousin{cugino} of Violante's asks{chiede} for Ottavia's hand{mano}. He is three hundred{cento} and twelve{dodici} and has, he writes{scrive}, all{tutti} his teeth{denti}.
  de Ein Vetter{cugino} von Violante hält um{per} Ottavias Hand{mano} an{(chiede la mano)}. Er ist dreihundertzwölf{trecentododici} und hat, wie er schreibt{scrive}, noch alle{tutti} Zähne{denti}.
  ru Кузе́н{cugino} Виола́нте хо́чет{vuole} жени́ться{sposare} на Отта́вии. Ему́ три́ста{trecento} двена́дцать{dodici} лет, и он пи́шет{scrive}, что{che} все{tutti} зу́бы{denti} на ме́сте{posto}.
  zh 维奥兰 的 一 个 亲戚{parente, cugino} 想 跟{con} 奥塔维娅 结婚{sposarsi}。 他 三百一十二{trecentododici|sānbǎi yīshí'èr} 岁{anni}， 信 里 说， 牙{denti} 都 还 在{esserci}。
Fidanzamento lungo
  en A long{lungo} engagement{fidanzamento}
  de Eine lange{lungo} Verlobung{fidanzamento}
  ru До́лгая{lungo} помо́лвка{fidanzamento}
  zh 先{prima} 订婚{fidanzarsi|dìnghūn}， 很 久{a lungo} 以后 再{(solo allora)} 结婚{sposarsi}
Lungo quanto? «Quanto vi pare», dice Violante. «Noi restiamo.»
  en How long{lungo}? “As long{lungo} as you like{vi pare},” says{dice} Violante. “We remain{restiamo}.”
  de Wie lang{lungo}? „So lang{lungo} ihr{voi} wollt{volete}“, sagt{dice} Violante. „Wir bleiben{restiamo}.“
  ru Наско́лько{quanto} до́лгая{lungo}? «Ско́лько{quanto} хоти́те{volete}, — говори́т{dice} Виола́нте. — Мы остаёмся{restiamo}».
  zh 多{quanto} 久{a lungo}？ “ 你们{voi} 想 多{quanto} 久{a lungo} 就 多{quanto} 久{a lungo}。”维奥兰 说， “ 我们 不 走{andarsene}。”
Chiedere tempo
  en Ask for{chiedere} time{tempo}
  de Um{per} Zeit{tempo} bitten{chiedere}
  ru Попроси́ть{chiedere} вре́мя{tempo}
  zh 说 需要{avere bisogno di} 时间{tempo}
È la moneta che costa meno, da quelle parti.
  en In those parts{parti} it is the cheapest{che costa meno} coin{moneta} there is.
  de In dieser{quella} Gegend{zona} ist das die billigste{che costa meno} Münze{moneta}.
  ru В тех{quelle} места́х{parti} э́то са́мая{la più} дешёвая{economica} моне́та{moneta}.
  zh 在 那 种{tipo di} 地方{posto}， 时间{tempo} 是 最 便宜{economico} 的 钱{moneta}。
No
  en No{no}
  de Nein{no}
  ru Нет{no}
  zh 不 行{va bene}
Ottavia ride per la prima volta in un mese.
  en Ottavia laughs{ride} for the first{prima} time in a month{mese}.
  de Ottavia lacht{ride} zum ersten{prima} Mal{volta} seit{da} einem Monat{mese}.
  ru Отта́вия смеётся{ride}, пе́рвый{prima} раз{volta} за{in} ме́сяц{mese}.
  zh 奥塔维娅 笑{ridere} 了， 这 是 一 个 月{mese} 来{(da allora)} 第一{prima} 次{volta}。
Violante ti scrive in privato. Sa una cosa sul capitano delle guardie e vorrebbe scambiarla con una cosa sulla regina.
  en Violante writes{scrive} to you privately{in privato}. She knows{sa} something{qualcosa} about the captain of the guards and would like{vorrebbe} to swap{scambiare} it for something{qualcosa} about the queen.
  de Violante schreibt{scrive} dir vertraulich{in privato}. Sie weiß{sa} etwas über den Hauptmann der Wache und möchte{vorrebbe} es gegen{con} etwas über die Königin tauschen{scambiare}.
  ru Виола́нте пи́шет{scrive} тебе́ ли́чно{in privato}. Она́ зна́ет{sa} ко́е-что́{qualcosa} о{su} капита́не стра́жи{guardia} и хо́чет{vuole} за э́то узна́ть{sapere} ко́е-что́{qualcosa} о{su} короле́ве.
  zh 维奥兰 自己{di persona} 给{a} 你 写 信。 她 知道{sapere} 卫兵 队长 的 一 件 事{cosa}， 想 换{scambiare} 女王 的 一 件 事{cosa}。
Raccontare una sciocchezza
  en Tell{raccontare} her something{qualcosa} silly{sciocco}
  de Eine Kleinigkeit{sciocchezza} erzählen{raccontare}
  ru Рассказа́ть{raccontare} ерунду́{sciocchezza}
  zh 说 一 件 小事{sciocchezza|xiǎoshì}
Il capitano gioca d’azzardo. La regina ha paura dei tacchini. Affare fatto.
  en The captain gambles{gioca d’azzardo}. The queen is afraid{ha paura} of turkeys{tacchini}. Done{fatto} deal{affare}.
  de Der Hauptmann spielt{gioca} um{per} Geld{soldi}. Die Königin hat Angst{paura} vor{di} Truthähnen{tacchini}. Abgemacht{affare fatto}.
  ru Капита́н игра́ет{gioca} на{per} де́ньги{soldi}. Короле́ва бои́тся{ha paura} индюко́в{tacchini}. Договори́лись{affare fatto}.
  zh 队长 喜欢 赌钱{gioco d’azzardo|dǔqián}。 女王 怕{avere paura} 大{grosso} 鸡{tacchini, polli}。 说好{affare fatto|shuōhǎo} 了。
Rifiutare e dirlo a Ottavia
  en Refuse{rifiutare} and tell{dire} Ottavia
  de Ablehnen{rifiutare} und es Ottavia sagen{dire}
  ru Отказа́ться{rifiutare} и сказа́ть{dire} Отта́вии
  zh 拒绝{rifiutare}， 并{e} 告诉{dire a} 奥塔维娅
Ottavia tiene la lettera. «Che carta costosa», dice.
  en Ottavia keeps{tiene} the letter. “What{che} expensive{costosa} paper{carta},” she says{dice}.
  de Ottavia behält{tiene} den Brief. „Was für teures{costosa} Papier{carta}“, sagt{dice} sie.
  ru Отта́вия оставля́ет{tiene} письмо́ себе́{per sé}. «Кака́я{che} дорога́я{costosa} бума́га{carta}», — говори́т{dice} она́.
  zh 奥塔维娅 把 信 留下{tenere} 了。 “ 这 纸{carta} 真 贵{costosa}。”她 说。
Raccontare una cosa vera
  en Tell{raccontare} her something{qualcosa} true{vero}
  de Etwas Wahres{vero} erzählen{raccontare}
  ru Рассказа́ть{raccontare} пра́вду{verità}
  zh 说 一 件 真{vero} 事{cosa}
Il capitano gioca d’azzardo. E adesso Violante sa in quale stanza dorme la regina.
  en The captain gambles{gioca d’azzardo}. And now Violante knows{sa} which{quale} room{stanza} the queen sleeps{dorme} in.
  de Der Hauptmann spielt{gioca} um{per} Geld{soldi}. Und jetzt weiß{sa} Violante, in welchem{quale} Zimmer{stanza} die Königin schläft{dorme}.
  ru Капита́н игра́ет{gioca} на{per} де́ньги{soldi}. А Виола́нте тепе́рь зна́ет{sa}, в како́й{quale} ко́мнате{stanza} спит{dorme} короле́ва.
  zh 队长 喜欢 赌钱{gioco d’azzardo|dǔqián}。 现在 维奥兰 知道{sapere} 女王 睡{dormire} 哪{quale} 个 房间{stanza} 了。
Una dama dei Melisande è scomparsa a corte. Violante non accusa nessuno. Lo scrive sei volte.
  en A lady{dama} of the Melisande has disappeared{è scomparsa} at court. Violante accuses{accusa} no one{nessuno}. She writes{scrive} so six{sei} times{volte}.
  de Eine Dame{dama} der Melisande ist bei Hof verschwunden{scomparsa}. Violante beschuldigt{accusa} niemanden{nessuno}. Das schreibt{scrive} sie sechsmal{sei volte}.
  ru При дворе́ пропа́ла{è scomparsa} да́ма{dama} из до́ма{casa} Мелиза́нда. Виола́нте никого́{nessuno} не обвиня́ет{accusa}. Она́ пи́шет{scrive} об{di} э́том шесть{sei} раз{volte}.
  zh 梅丽桑 家 的 一 位{(classificatore)} 女士{dama} 在 王宫 里 不 见 了{è scomparsa}。 维奥兰 说， 她 没 说 是 谁。 这 句 话{frase} 她 写 了 六 次{volte}。
Farla cercare
  en Have{far} her searched{cercare} for
  de Sie suchen{cercare} lassen{far}
  ru Нача́ть{iniziare} по́иски{ricerche}
  zh 让{far} 人 去 找{cercare}
È in cantina, addormentata, con un biglietto: «Volevo vedere quanto ci mettevate».
  en She is in the cellar{cantina}, asleep{addormentata}, with a note{biglietto}: “I wanted{volevo} to see how long{quanto tempo} you would take{ci mettevate}.”
  de Sie liegt{è (sdraiata)} im Keller{cantina} und schläft{dorme}, mit einem Zettel{biglietto}: „Ich wollte{volevo} sehen{vedere}, wie lange{a lungo} ihr{voi} braucht{ci mettete}.“
  ru Она́ в подва́ле{cantina}, спит{dorme}, ря́дом{accanto} запи́ска{biglietto}: «Хоте́ла{volevo} посмотре́ть{vedere}, ско́лько{quanto} вре́мени{tempo} вам ну́жно{serve}».
  zh 她 在 地下室{cantina|dìxiàshì} 里 睡{dormire} 着 了， 手 里 有 一 张 纸条{biglietto|zhǐtiáo}： “ 我 想 看看 你们{voi} 要 找{cercare} 多{quanto} 久{a lungo}。”
Chiedere scusa e basta
  en Just{e basta} apologise{chiedere scusa}
  de Sich nur entschuldigen{chiedere scusa}
  ru Про́сто{semplicemente} извини́ться{chiedere scusa}
  zh 只 说 对不起{scusa}
Violante accetta le scuse. Ne chiederà altre.
  en Violante accepts{accetta} the apology{scuse}. She will ask{chiederà} for more{altre}.
  de Violante nimmt{accetta} die Entschuldigung{scuse} an{(accetta)}. Sie wird noch mehr{altre} verlangen{chiedere}.
  ru Виола́нте принима́ет{accetta} извине́ния{scuse}. Пото́м{poi} она́ попро́сит{chiederà} ещё.
  zh 维奥兰 接受{accettare} 了 道歉{scuse}。 以后{in seguito} 她 还{ancora} 会 要{chiedere}。
Rispondere che da voi la gente non scompare
  en Reply{rispondere} that people don't disappear{scompaiono} in your home{casa}
  de Antworten{rispondere}, dass bei euch{voi} keine{nessuna} Leute verschwinden{scompaiono}
  ru Отве́тить{rispondere}, что{che} у вас лю́ди не пропада́ют{scompaiono}
  zh 回答{rispondere}： 我们 这里 没有 人 会 不见{scomparire}
Una frase così, scritta a lei. A corte la ripetono per giorni.
  en A sentence{frase} like{come} that{quella}, written{scritta} to her. At court they repeat{ripetono} it for days{giorni}.
  de So ein Satz{frase}, an sie{lei} geschrieben{scritto}. Bei Hof wiederholt{ripete} man ihn tagelang{per giorni}.
  ru Така́я{così} фра́за{frase} — и ей{a lei}. При дворе́ её повторя́ют{ripetono} мно́го{molti} дней{giorni}.
  zh 敢{osare} 这样{così} 给{a} 她 写 信。 王宫 里 的 人 说 了 好几{parecchi} 天{giorni}。
Isidoro chiede di aprire una biblioteca nel palazzo. Vuole solo le stanze sotto terra.
  en Isidoro asks{chiede} to open{aprire} a library{biblioteca} in the palace. He only wants{vuole} the rooms{stanze} underground{sotto terra}.
  de Isidoro bittet{chiede} darum{(questo)}, im Palast eine Bibliothek{biblioteca} einzurichten{allestire}. Er will{vuole} nur die Räume{stanze} unter{sotto} der Erde{terra}.
  ru Исидо́ро хо́чет{vuole} откры́ть{aprire} во дворце́{palazzo} библиоте́ку{biblioteca}. Ему́ нужны́{servono} то́лько ко́мнаты{stanze} под{sotto} землёй{terra}.
  zh 伊西多 想 在 王宫 里 开{aprire} 一 个 图书馆{biblioteca}。 他 只 要 地下{sotto terra} 的 房间{stanze}。
Concederle
  en Grant{concedere} them
  de Sie{le (stanze)} ihm geben{dare}
  ru Дать{dare} их
  zh 给{dare} 他
Da sotto, di notte, arriva un rumore di pagine. E un altro.
  en From below{sotto}, at night, comes{arriva} a sound{rumore} of pages{pagine}. And another{un altro}.
  de Von unten{sotto} kommt{arriva} nachts{di notte} ein Geräusch{rumore} von Buchseiten{pagine}. Und noch eins{uno}.
  ru Но́чью сни́зу{da sotto} слы́шно{si sente}, как кто́-то листа́ет{sfoglia} страни́цы{pagine}. И ещё како́й-то{qualche} звук{rumore}.
  zh 到 了 晚上， 下面{sotto} 有 翻{sfogliare} 书 的 声音{rumore}。 还 有 别的{un altro} 声音{rumore}。
Offrire una torre
  en Offer{offrire} a tower{torre}
  de Einen Turm{torre} anbieten{offrire}
  ru Предложи́ть{offrire} ба́шню{torre}
  zh 给{offrire} 他 一 座{(classificatore)} 高 楼{torre}
«Troppa finestra», dice, ma ci mette i libri.
  en “Too{troppa} much{(tanta)} window{finestra},” he says{dice}, but he puts{mette} his books{libri} there.
  de „Zu{troppe} viele{(tante)} Fenster{finestre}“, sagt{dice} er, aber er stellt{mette} die Bücher{libri} hinein{dentro}.
  ru «Сли́шком{troppe} мно́го{(tante)} о́кон{finestre}», — говори́т{dice} он, но кни́ги{libri} туда́{là} ста́вит{mette}.
  zh “ 窗户 太{troppe} 多{tante} 了。”他 说， 不过 还是{comunque} 把 书 放{mettere} 进去{dentro} 了。
Passano due mesi. Poi arriva la risposta: «Capisco».
  en Two months{mesi} go by{passano}. Then the answer{risposta} arrives{arriva}: “I see{capisco}.”
  de Zwei Monate{mesi} vergehen{passano}. Dann kommt{arriva} die Antwort{risposta}: „Ich verstehe{capisco}.“
  ru Прохо́дят{passano} два ме́сяца{mesi}. Пото́м{poi} прихо́дит{arriva} отве́т{risposta}: «Понима́ю{capisco}».
  zh 过{passare} 了 两 个 月{mesi}， 回信{risposta} 才{solo allora} 来{arrivare}： “ 明白{capisco}。”
Gli Oskarin dicono di poter curare la tosse della regina. La medicina è nera e si muove un poco.
  en The Oskarin say{dicono} they can{possono} cure{curare} the queen's cough{tosse}. The medicine{medicina} is black{nera} and moves{si muove} a little{poco}.
  de Die Oskarin sagen{dicono}, sie{loro} können{possono} den Husten{tosse} der Königin heilen{curare}. Die Medizin{medicina} ist schwarz{nera} und bewegt{muove} sich ein wenig{poco}.
  ru Дом Оскари́н говори́т{dice}, что{che} мо́жет{può} вы́лечить{curare} ка́шель{tosse} короле́вы{della regina}. Лека́рство{medicina} чёрное{nera} и немно́го{un poco} дви́гается{si muove}.
  zh 奥斯卡林 家 说， 他们 能 治{curare} 女王 的 咳嗽{tosse}。 药{medicina} 是 黑色{nera} 的， 还{anche} 会 动{muoversi} 一点儿。
Fargliela bere
  en Make{far} her drink{bere} it
  de Sie davon{ne} trinken{bere} lassen{far}
  ru Дать{dare} ей вы́пить{bere}
  zh 让{far} 她 喝
La tosse passa in un’ora. Per tre notti Ottavia parla nel sonno, in una lingua piena di consonanti.
  en The cough{tosse} is gone{passa} in an hour{ora}. For three nights Ottavia talks{parla} in her{il suo} sleep{sonno}, in a language{lingua} full{piena} of consonants{consonanti}.
  de Der Husten{tosse} ist nach einer Stunde{ora} weg{passato}. Drei Nächte lang{per} spricht{parla} Ottavia im Schlaf{sonno}, in einer Sprache{lingua} voller{piena} Konsonanten{consonanti}.
  ru За{in} час{ora} ка́шель{tosse} прохо́дит{passa}. Три но́чи Отта́вия говори́т{parla} во сне{sonno} на{(in)} незнако́мом{sconosciuta} языке́{lingua}, без гла́сных{vocali}.
  zh 一 个 小时{ora} 以后， 不 咳嗽{tossire} 了。 三 个 晚上， 奥塔维娅 都 说 梦话{parole nel sonno|mènghuà}， 说 的 是 谁 也 听{capire ascoltando} 不 懂{capire} 的 语言{lingua}。
Farla provare a te
  en Try{provare} it yourself{su di te}
  de Sie{la (medicina)} selbst{su di te} probieren{provare}
  ru Снача́ла{prima} попро́бовать{provare} на себе́{te stesso}
  zh 你 自己{tu stesso} 先{prima} 试试{provare}
Per un giorno vedi i colori dei suoni. Poi la dai a lei, a metà dose.
  en For one day{giorno} you see the colours{colori} of sounds{suoni}. Then you give{dai} it to her, half{metà} the dose{dose}.
  de Einen Tag{giorno} lang{per} siehst{vedi} du die Farben{colori} der Töne{suoni}. Dann gibst{dai} du sie{la (medicina)} ihr{a lei}, die halbe{metà} Dosis{dose}.
  ru Це́лый{intero} день{giorno} ты ви́дишь{vedi} цвета́{colori} зву́ков{suoni}. Пото́м{poi} даёшь{dai} ей{a lei} полови́ну{metà}.
  zh 一整天{un giorno intero|yīzhěngtiān}， 你 能 看见{vedere} 声音{suoni} 的 颜色{colori}。 然后{poi} 你 给{dare a} 她 喝 了 一半{metà}。
Ringraziare e versarla nel fiume
  en Thank{ringraziare} them and pour{versare} it into the river{fiume}
  de Danken{ringraziare} und sie{la (medicina)} in den Fluss{fiume} schütten{versare}
  ru Поблагодари́ть{ringraziare} и вы́лить{versare} в ре́ку{fiume}
  zh 说 谢谢， 然后{poi} 倒{versare|dào} 进 河{fiume} 里
I pesci, il giorno dopo, nuotano in cerchio.
  en The next{dopo} day{giorno} the fish{pesci} swim{nuotano} in circles{in cerchio}.
  de Am nächsten{dopo} Tag{giorno} schwimmen{nuotano} die Fische{pesci} im Kreis{cerchio}.
  ru На друго́й{dopo, altro} день{giorno} ры́бы{pesci} пла́вают{nuotano} по{in} кру́гу{cerchio}.
  zh 第二天{il giorno dopo|dì-èrtiān}， 河{fiume} 里 的 鱼{pesci} 都 在 转{girare} 圈{cerchio}。
Una stella nuova, dice Isidoro. Non è una stella. Chiede che si spengano tutte le luci della città per una notte.
  en A new{nuova} star{stella}, says{dice} Isidoro. It is not a star{stella}. He asks{chiede} for all{tutte} the lights{luci} in the city to be put out{spente} for one night.
  de Ein neuer{nuova} Stern{stella}, sagt{dice} Isidoro. Es ist kein Stern{stella}. Er bittet{chiede}, für eine Nacht alle{tutte} Lichter{luci} der Stadt zu löschen{spegnere}.
  ru Но́вая{nuova} звезда́{stella}, говори́т{dice} Исидо́ро. Э́то не звезда́{stella}. Он про́сит{chiede} на{per} одну́{una} ночь погаси́ть{spegnere} весь{tutta} свет{luce} в го́роде{città}.
  zh 伊西多 说， 天 上 有 一 颗{(classificatore)} 新{nuova} 星星{stella}。 那 不 是 星星{stella}。 他 请{chiedere} 全{tutta} 城 关{spegnere} 灯{luci} 一 晚。
Spegnerle
  en Put{spegnere} them out{(spegnere)}
  de Sie{le (luci)} löschen{spegnere}
  ru Погаси́ть{spegnere}
  zh 关{spegnere} 灯{luci}
Buio. In quel buio qualcuno ha camminato per le strade, contando le porte.
  en Darkness{buio}. In that{quella} darkness{buio} someone walked{ha camminato} the streets{strade}, counting{contando} the doors{porte}.
  de Dunkel{buio}. In diesem{quel} Dunkel{buio} ist jemand durch{per} die Straßen{strade} gegangen{andato} und hat die Türen{porte} gezählt{contato}.
  ru Темно́{buio}. В э́той{quella} темноте́{oscurità} кто́-то ходи́л{camminava} по{per} у́лицам{strade} и счита́л{contava} две́ри{porte}.
  zh 外面{fuori} 都 黑{buio} 了。 这 时候， 有 人 走 在 街{strada} 上， 数{contare|shǔ} 着 一 家 一 家 的 门。
Solo quelle del palazzo
  en Only those{quelle} in the palace
  de Nur die{quelle} im Palast
  ru То́лько во дворце́{palazzo}
  zh 只 关{spegnere} 王宫 的
Lo vedi anche tu. Non è una stella.
  en You see it too. It is not a star{stella}.
  de Du siehst{vedi} es auch. Es ist kein Stern{stella}.
  ru Ты её{la (stella)} то́же ви́дишь{vedi}. Э́то не звезда́{stella}.
  zh 你 也 看见{vedere} 了。 那 不 是 星星{stella}。
«Vi avviserò quando sarà tardi», scrive.
  en “I will let{farò} you know{sapere} when it is too{troppo} late{tardi},” he writes{scrive}.
  de „Ich sage{dirò} euch Bescheid{(farò sapere)}, wenn es zu{troppo} spät{tardi} ist“, schreibt{scrive} er.
  ru «Я сообщу́{farò sapere} вам, когда́ бу́дет по́здно{tardi}», — пи́шет{scrive} он.
  zh “ 等{quando} 太{troppo} 晚{tardi} 了， 我 会 告诉{dire a} 你们 的。”他 写 道{(così)}。
Un apprendista degli Oskarin è scappato e chiede rifugio. Ha sedici anni e le mani bruciate.
  en An Oskarin apprentice{apprendista} has run{(è scappato)} away{via} and asks{chiede} for shelter{rifugio}. He is sixteen{sedici} and his hands{mani} are burnt{bruciate}.
  de Ein Lehrling{apprendista} der Oskarin ist weggelaufen{scappato} und bittet{chiede} um{(per)} Zuflucht{rifugio}. Er ist sechzehn{sedici} und hat verbrannte{bruciate} Hände{mani}.
  ru Учени́к{apprendista} из до́ма{casa} Оскари́н убежа́л{è scappato} и про́сит{chiede} по́мощи{aiuto}. Ему́ шестна́дцать{sedici}, ру́ки{mani} обожжены́{bruciate}.
  zh 奥斯卡林 家 的 一 个 学生{apprendista} 跑{scappare} 出来{fuori} 了， 想 留{restare} 在 这里。 他 十六{sedici|shíliù} 岁{anni}， 手 被{(da: passivo)} 火{fuoco} 烧伤{ustionare} 了。
Accoglierlo
  en Take{accoglierlo} him in{(dentro)}
  de Ihn aufnehmen{accogliere}
  ru Приня́ть{accogliere} его́
  zh 让{lasciare} 他 留下{restare}
Non parla per una settimana. Poi parla.
  en He doesn't speak{parla} for a week. Then he speaks{parla}.
  de Eine Woche lang{per} spricht{parla} er nicht. Dann spricht{parla} er.
  ru Неде́лю он молчи́т{tace}. Пото́м{poi} начина́ет{comincia} говори́ть{parlare}.
  zh 他 一 个 星期 没 说 话{parole}。 后来{poi}， 他 说 了。
Restituirlo
  en Hand{ridare} him back{indietro}
  de Ihn zurückgeben{restituire}
  ru Верну́ть{restituire} его́
  zh 把 他 送{mandare} 回去{indietro}
Vengono a prenderlo in due. Sono gentili. È quello, che ti resta.
  en Two of them come{vengono} for him. They are kind{gentili}. That{quello} is what stays{resta} with you.
  de Zu zweit{in due} holen{prendono} sie{loro} ihn ab{via}. Sie{loro} sind freundlich{gentili}. Das ist es, was dir bleibt{resta}.
  ru За ним прихо́дят{vengono} дво́е{due}. Они́ ве́жливые{gentili}. И́менно{proprio} э́то ты по́мнишь{ricordi} пото́м{dopo}.
  zh 两 个 人 来 接{venire a prendere} 他， 很 客气{gentili}。 你 忘{dimenticare} 不 了 的， 就是{proprio} 这 个 “ 客气{gentilezza}”。
Mandarlo dai Vetra
  en Send{mandare} him to the Vetra
  de Ihn zu den Vetra schicken{mandare}
  ru Отпра́вить{mandare} его́ в дом Ве́тра
  zh 送{mandare} 他 去 维特拉 家
Rosmunda lo mette a raccogliere mele. A quanto dicono, sorride.
  en Rosmunda sets{mette} him to picking{raccogliere} apples{mele}. Apparently{a quanto pare} he smiles{sorride}.
  de Rosmunda lässt{fa} ihn Äpfel{mele} pflücken{raccogliere}. Wie man hört{sente}, lächelt{sorride} er.
  ru Розму́нда даёт{dà} ему́ рабо́ту{lavoro}: собира́ть{raccogliere} я́блоки{mele}. Говоря́т{dicono}, он улыба́ется{sorride}.
  zh 罗斯蒙 让{fare} 他 去 摘{raccogliere} 苹果{mele}。 听说{a quanto si dice}， 他 会 笑{sorridere} 了。
Rosmunda chiede che i contadini della valle non paghino tasse, quest’anno. Hanno già dato altro.
  en Rosmunda asks{chiede} that the farmers{contadini} of the valley pay{paghino} no taxes{tasse} this year. They have already{già} given{dato} something else{altro}.
  de Rosmunda bittet{chiede}, dass die Bauern{contadini} im Tal dieses{quest’} Jahr keine Steuern{tasse} zahlen{paghino}. Sie{loro} haben schon{già} anderes{altro} gegeben{dato}.
  ru Розму́нда про́сит{chiede}, что́бы крестья́не{contadini} доли́ны{della valle} в э́том году́{anno} не плати́ли{pagassero} нало́ги{tasse}. Они́ уже́ о́тдали{hanno dato} друго́е{altro}.
  zh 罗斯蒙 说， 今年{quest’anno} 山谷 里 的 农民{contadini} 不 交{pagare} 税{tasse}。 他们 已经 交{dare} 了 别的{altro} 东西{cose}。
Arriva un carro di mele per la regina. Le mele sono solo mele, le hai fatte controllare.
  en A cart{carro} of apples{mele} arrives{arriva} for the queen. The apples{mele} are just{solo} apples{mele}; you had them checked{controllare}.
  de Ein Karren{carro} Äpfel{mele} für die Königin kommt{arriva} an{(arriva)}. Die Äpfel{mele} sind nur Äpfel{mele}, du hast sie{le (mele)} prüfen{controllare} lassen{fatte}.
  ru Приезжа́ет{arriva} теле́га{carro} я́блок{mele} для{per} короле́вы. Я́блоки{mele} — про́сто{solo} я́блоки{mele}. Их уже́ прове́рили{le hanno controllate}.
  zh 一 车{carro} 苹果{mele} 送{mandare} 到 了 女王 这儿。 苹果{mele} 就是{solo} 苹果{mele}， 你 让{far} 人 检查{controllare} 过 了。
Metà
  en Half{metà}
  de Die Hälfte{metà}
  ru Полови́ну{metà}
  zh 只 交{pagare} 一半{metà}
«Metà è una parola da mercanti», scrive. Ma ringrazia.
  en “Half{metà} is a merchant's{da mercanti} word{parola},” she writes{scrive}. But she thanks{ringrazia} you.
  de „Die Hälfte{metà} ist ein Wort{parola} für Händler{mercanti}“, schreibt{scrive} sie. Aber sie bedankt{ringrazia} sich.
  ru «Полови́на{metà} — э́то сло́во{parola} торго́вцев{mercanti}», — пи́шет{scrive} она́. Но благодари́т{ringrazia}.
  zh “ ‘ 一半{metà}’ 是 做 生意{affari} 的 人 说 的 话{parole}。”她 写 道{(così)}。 不过 她 还是{comunque} 说 了 谢谢。
Le tasse sono uguali per tutti
  en Taxes{tasse} are the same{uguali} for everyone
  de Die Steuern{tasse} sind für alle{tutti} gleich{uguali}
  ru Нало́ги{tasse} для{per} всех{tutti} одни́{uguali}
  zh 税{tasse}， 每{ogni} 个 人 都 一样{uguale}
Pagano. In monete piccole, contate davanti all’esattore, per nove ore.
  en They pay{pagano}. In small{piccole} coins{monete}, counted{contate} out in front of{davanti a} the tax collector{esattore}, for nine{nove} hours{ore}.
  de Sie{loro} zahlen{pagano}. In kleinen{piccole} Münzen{monete}, vor{davanti a} dem Steuereinnehmer{esattore} abgezählt{contate}, neun{nove} Stunden{ore} lang{per}.
  ru Они́ пла́тят{pagano}. Ме́лкими{piccole} моне́тами{monete}, и счита́ют{contano} их де́вять{nove} часо́в{ore}.
  zh 他们 交{pagare} 了， 全{tutto} 是 零钱{spiccioli}， 一 个 一 个 地 数{contare|shǔ}， 数{contare|shǔ} 了 九 个 小时{ore}。
Una contadina ha avuto un figlio da un Vetra. Le altre case vogliono che il bambino sparisca. Rosmunda vuole che viva a corte.
  en A farm{contadina} woman has had a child{figlio} by{da} a Vetra. The other{altre} houses{case} want{vogliono} the baby{bambino} to disappear{sparisca}. Rosmunda wants{vuole} him to live{viva} at court.
  de Eine Bäuerin{contadina} hat ein Kind{figlio} von einem Vetra. Die anderen{altre} Häuser{case} wollen{vogliono}, dass das Kind{bambino} verschwindet{sparisca}. Rosmunda will{vuole}, dass es bei Hof lebt{viva}.
  ru Крестья́нка{contadina} родила́{ha partorito} ребёнка{bambino} от{da} Ве́тра. Други́е{altre} дома́{case} хотя́т{vogliono}, что́бы он исче́з{sparisse}. Розму́нда хо́чет{vuole}, что́бы он жил{vivesse} при дворе́.
  zh 一 个 农民{contadina} 跟{con} 维特拉 家 的 人 有 了 孩子。 别的{altre} 家{case} 不 想 看见{vedere} 这 个 孩子。 罗斯蒙 想 让{fare} 孩子 住{vivere} 在 王宫 里。
Accoglierlo a corte
  en Welcome{accogliere} him at court
  de Das Kind{bambino} bei Hof aufnehmen{accogliere}
  ru Приня́ть{accogliere} его́ при дворе́
  zh 让{fare} 孩子 住{vivere} 进{dentro} 王宫
Dorme di giorno. Ottavia ha fatto mettere tende doppie.
  en He sleeps{dorme} by day{giorno}. Ottavia has had double{doppie} curtains{tende} put up{mettere}.
  de Es schläft{dorme} am Tag{giorno}. Ottavia hat doppelte{doppie} Vorhänge{tende} aufhängen{appendere} lassen{fatto}.
  ru Он спит{dorme} днём{di giorno}. Отта́вия веле́ла{ha ordinato} пове́сить{appendere} двойны́е{doppie} што́ры{tende}.
  zh 他 白天{di giorno} 睡觉{dormire}。 奥塔维娅 让{far} 人 挂{appendere} 了 两 层{strati} 窗帘{tende}。
Che resti nella valle, protetto
  en Let him stay{resti} in the valley, protected{protetto}
  de Es soll{deve} im Tal bleiben{restare}, unter{sotto} Schutz{protezione}
  ru Пусть{che} живёт{viva} в доли́не{valle}, под{sotto} охра́ной{protezione}
  zh 让{lasciare} 他 留{restare} 在 山谷， 保护{proteggere} 他
Quattro guardie davanti a una casa con le galline.
  en Four guards outside{davanti a} a house with hens{galline}.
  de Vier Wachen vor{davanti a} einem Haus mit Hühnern{galline}.
  ru Четы́ре стра́жника{guardie} у{davanti a} до́ма{casa}, где хо́дят{vanno in giro} ку́ры{galline}.
  zh 四 个 卫兵 站{stare in piedi} 在 一 个 养{allevare} 鸡{galline} 的 房子{casa} 前面{davanti}。
Non è affare della corona
  en It is no business{affare} of the crown's
  de Das geht{(riguarda)} die Krone nichts{niente} an{(riguarda)}
  ru Э́то не де́ло{affare} коро́ны{della corona}
  zh 这 不 是 王宫 的 事{affare}
Rosmunda non risponde. Ottavia nemmeno, fino a sera.
  en Rosmunda does not reply{risponde}. Neither{nemmeno} does Ottavia, until{fino a} evening{sera}.
  de Rosmunda antwortet{risponde} nicht. Ottavia auch nicht, bis{fino a} zum Abend.
  ru Розму́нда не отвеча́ет{risponde}. Отта́вия то́же молчи́т{tace} до{fino a} ве́чера{sera}.
  zh 罗斯蒙 没有{non} 回答{rispondere}。 奥塔维娅 也 没 说 话{parole}， 一直{(ininterrottamente)} 到 晚上。
I Vetra vogliono insegnare ai villaggi a donare il sangue senza paura. Una notte al mese, con vino e pane.
  en The Vetra want{vogliono} to teach{insegnare} the villages{villaggi} to give{donare} blood without fear{paura}. One night a month{mese}, with wine and bread{pane}.
  de Die Vetra wollen{vogliono} den Dörfern{villaggi} beibringen{insegnare}, ohne Angst{paura} Blut zu spenden{donare}. Eine Nacht im Monat{mese}, mit Wein und Brot{pane}.
  ru Дом Ве́тра хо́чет{vuole} научи́ть{insegnare} дере́вни{villaggi} дава́ть{donare} кровь без стра́ха{paura}. Одна́ ночь в ме́сяц{mese}, с вино́м{vino} и хле́бом{pane}.
  zh 维特拉 家 想 让{fare} 村子{villaggi} 里 的 人 不 害怕{avere paura} 地 献血{donare il sangue|xiànxiě}。 每{ogni} 个 月{mese} 一 个 晚上， 有 酒 有 面包{pane}。
Permetterlo
  en Allow{permettere} it
  de Es erlauben{permettere}
  ru Разреши́ть{permettere}
  zh 同意{permettere}
La prima notte viene poca gente. Alla seconda, qualcuno porta una fisarmonica.
  en Few{poca} people come{vengono} the first{prima} night. On the second{seconda}, someone brings{porta} an accordion{fisarmonica}.
  de In der ersten{prima} Nacht kommen{vengono} wenige{poche}. In der zweiten{seconda} bringt{porta} jemand ein Akkordeon{fisarmonica} mit{con sé}.
  ru В пе́рвую{prima} ночь прихо́дит{viene} ма́ло{poca} люде́й{gente}. Во втору́ю{seconda} кто́-то прино́сит{porta} аккордео́н{fisarmonica}.
  zh 第一{prima} 个 晚上 来 的 人 很 少{pochi}。 第二{seconda} 个 晚上， 有 人 带{portare} 来 了 音乐{musica}。
Solo nella loro valle
  en Only in their own{propria} valley
  de Nur in ihrem{loro} eigenen{proprio} Tal
  ru То́лько в их доли́не{valle}
  zh 只 能 在 他们 的 山谷 里
Funziona. I villaggi vicini cominciano a chiedere.
  en It works{funziona}. The nearby{vicini} villages{villaggi} start{cominciano} to ask{chiedere}.
  de Es funktioniert{funziona}. Die Nachbardörfer{villaggi vicini} fangen{cominciano} an{(cominciano)} zu fragen{chiedere}.
  ru Получа́ется{funziona}. Сосе́дние{vicini} дере́вни{villaggi} начина́ют{cominciano} спра́шивать{chiedere}.
  zh 很 成功{riuscire}。 旁边{vicini} 的 村子{villaggi} 也 开始{cominciare} 问{chiedere} 了。
La gente non sa se sentirsi più al sicuro o meno.
  en People can't tell{sanno dire} whether{se} they feel{si sentono} safer{più al sicuro} or less{meno} safe{al sicuro}.
  de Die Leute wissen{sanno} nicht, ob sie{loro} sich jetzt sicherer{più al sicuro} fühlen{sentono} oder weniger{meno} sicher{al sicuro}.
  ru Лю́ди не зна́ют{sanno}: тепе́рь им споко́йнее{più tranquillo} и́ли нет.
  zh 大家{tutti} 不 知道{sapere}， 现在 是 更 安全{al sicuro} 了， 还是{oppure} 更 不 安全{al sicuro} 了。
Rosmunda avvisa: qualcuno compra veleno al mercato della valle, a nome della corte.
  en Rosmunda warns{avvisa} you: someone is buying{compra} poison{veleno} at the valley market{mercato}, in the court's{della corte} name.
  de Rosmunda warnt{avvisa}: Jemand kauft{compra} auf dem Markt{mercato} im Tal Gift{veleno}, im Namen des Hofes.
  ru Розму́нда предупрежда́ет{avvisa}: кто́-то покупа́ет{compra} яд{veleno} на{a} ры́нке{mercato} доли́ны{della valle} от{a} и́мени{nome} двора́{della corte}.
  zh 罗斯蒙 提醒{avvisare} 你们： 有 人 在 山谷 的 市场{mercato} 上 买{comprare} 毒药{veleno|dúyào}， 说 是 王宫 要 的。
Mandare le guardie
  en Send{mandare} the guards
  de Die Wachen schicken{mandare}
  ru Посла́ть{mandare} стра́жу{guardie}
  zh 让{far} 卫兵 去
Il compratore scappa. Lascia un guanto.
  en The buyer{compratore} escapes{scappa}. He leaves{lascia} a glove{guanto} behind{dietro}.
  de Der Käufer{compratore} entkommt{scappa}. Er lässt{lascia} einen Handschuh{guanto} zurück{indietro}.
  ru Покупа́тель{compratore} убега́ет{scappa}. Остаётся{resta} то́лько перча́тка{guanto}.
  zh 买{comprare} 药{veleno} 的 人 跑{scappare} 了， 留下{lasciare} 一 只{(classificatore)|zhī} 手套{guanto}。
Lasciar fare e seguirlo
  en Wait{aspettare} and follow{seguire} him
  de Abwarten{aspettare} und ihm folgen{seguire}
  ru Не меша́ть{ostacolare} и следи́ть{seguire} за ним
  zh 先{prima} 不 管{occuparsi}， 跟{seguire} 着 他
Lo seguite fino alle mura. Poi, dove il muro è liscio, non c’è più.
  en You follow{seguite} him to the walls{mura}. Then, where the wall{muro} is smooth{liscio}, he is no longer{non più} there.
  de Ihr{voi} folgt{seguite} ihm bis{fino a} zur Mauer{mura}. Dann, wo die Mauer{muro} glatt{liscio} ist, ist er nicht mehr{più} da.
  ru Вы идёте{andate} за ним до{fino a} городско́й{della città} стены́{muro}. А пото́м{poi}, у гла́дкой{liscio} стены́{muro}, его́ уже́ нет.
  zh 你们 跟{seguire} 着 他 到 了 城墙{mura|chéngqiáng} 那儿。 那里 很 高， 可是 他 不 见 了{sparire}。
Ringraziare
  en Thank{ringraziare} her
  de Danke{grazie} sagen{dire}
  ru Поблагодари́ть{ringraziare}
  zh 说 谢谢
«Prego», risponde. Una parola sola, da una che non ne scrive mai meno di cento.
  en “You're welcome{prego},” she replies{risponde}. That{questo} is all, from someone who never writes{scrive} fewer{meno} than a hundred{cento} words{parole}.
  de „Bitte{prego}“, antwortet{risponde} sie. Ein einziges{solo} Wort{parola}, von einer, die{che} nie weniger{meno} als{di} hundert{cento} schreibt{scrive}.
  ru «Пожа́луйста{prego}», — отвеча́ет{risponde} она́. Одно́{una} сло́во{parola}. А обы́чно{di solito} она́ пи́шет{scrive} не ме́ньше{meno} ста{cento}.
  zh “ 不 客气{prego}。”她 只 回答{rispondere} 了 这 三 个 字{caratteri}。 平时{di solito} 她 写 信， 最 少{poco} 也 有 一百{cento|yìbǎi} 个 字{caratteri}。
Ottavia tossisce da una settimana. «Non dirlo a nessuno», dice. «A nessuno dei cinque.»
  en Ottavia has been coughing{tossisce} for a week. “Don't tell{dire} anyone{nessuno},” she says{dice}. “Not one of the five.”
  de Ottavia hustet{tossisce} seit{da} einer Woche. „Sag{di’} es niemandem{nessuno}“, sagt{dice} sie. „Keinem der{dei} fünf.“
  ru Отта́вия ка́шляет{tossisce} уже́ неде́лю. «Никому́{a nessuno} не говори́{dire}, — про́сит{chiede} она́. — Никому́{a nessuno} из пяти́{cinque}».
  zh 奥塔维娅 咳嗽{tossire} 一 个 星期 了。 “ 别{non (divieto)} 告诉{dire a} 别人{altri}。”她 说， “ 五 家 都 不 能 告诉{dire a}。”
Farla riposare e coprire tutto
  en Let her rest{riposare} and cover{coprire} up everything{tutto}
  de Sie ausruhen{riposare} lassen{far} und alles vertuschen{coprire}
  ru Дать{lasciare} ей отдохну́ть{riposare} и всё скрыть{nascondere}
  zh 让{far} 她 休息{riposare}， 什么 都 不 说
Per sette giorni firmi tu, con la sua mano sulla tua.
  en For seven{sette} days{giorni} you do the signing{firmare}, with her{la sua} hand{mano} on yours{la tua}.
  de Sieben{sette} Tage{giorni} lang{per} unterschreibst{firmi} du, ihre Hand{mano} auf deiner{tua}.
  ru Семь{sette} дней{giorni} подпи́сываешь{firmi} ты, а её рука́{mano} лежи́т{sta} на твое́й{tua}.
  zh 七 天{giorni}， 都 是 你 来 写 名字{firmare}， 她 的 手 放{mettere} 在 你 的 手 上。
Chiamare un medico della città
  en Call{chiamare} a doctor{medico} from the city
  de Einen Arzt{medico} aus der Stadt rufen{chiamare}
  ru Позва́ть{chiamare} городско́го{della città} врача́{medico}
  zh 请{chiamare} 城 里 的 医生{medico}
Il medico tace. La moglie del medico no.
  en The doctor{medico} keeps quiet{tace}. The doctor's{del medico} wife doesn't.
  de Der Arzt{medico} schweigt{tace}. Die Frau des Arztes{medico} nicht.
  ru Врач{medico} молчи́т{tace}. Жена́{moglie} врача́{del medico} — нет.
  zh 医生{medico} 没 说， 医生{medico} 的 妻子{moglie} 说 了。
Insistere perché si mostri
  en Insist{insistere} that she show{si mostri} herself
  de Darauf bestehen{insistere}, dass sie sich zeigt{mostri}
  ru Угова́ривать{insistere con} её вы́йти{uscire} к лю́дям{gente}
  zh 坚持{insistere} 让{fare} 她 出来{fuori} 见{vedere} 人
Sta in piedi quattro ore, dritta. Poi le gambe cedono, dietro una tenda.
  en She stands{sta in piedi} for four hours{ore}, straight{dritta}. Then her{le sue} legs{gambe} give way{cedono}, behind{dietro} a curtain{tenda}.
  de Vier Stunden{ore} steht{sta in piedi} sie, aufrecht{dritta}. Dann geben{cedono} ihr{a lei} die Beine{gambe} nach{(cedono)}, hinter{dietro} einem Vorhang{tenda}.
  ru Четы́ре часа́{ore} она́ стои́т{sta in piedi} пря́мо{dritta}. Пото́м{poi}, за што́рой{tenda}, но́ги{gambe} её не де́ржат{reggono}.
  zh 她 站{stare in piedi} 得{(come)} 很 好， 站{stare in piedi} 了 四 个 小时{ore}。 然后{poi}， 在 窗帘{tenda} 后面{dietro}， 她 的 腿{gambe} 没有 力气{forza} 了。
«Se un giorno te lo chiedessi», dice Ottavia guardando il fuoco, «mi faresti diventare come loro?»
  en “If I asked{chiedessi} you one day{giorno},” says{dice} Ottavia, looking{guardando} at the fire{fuoco}, “would you have me made{diventare} like{come} them?”
  de „Wenn ich dich eines{un} Tages{giorno} darum bitten{chiedere} würde“, sagt{dice} Ottavia und schaut{guarda} ins Feuer{fuoco}, „würdest{(condizionale)} du mich so werden{diventare} lassen{far} wie{come} sie{loro}?“
  ru «Е́сли одна́жды{un giorno} я попрошу́{chiederò}, — говори́т{dice} Отта́вия и смо́трит{guarda} на ого́нь{fuoco}, — ты помо́жешь{aiuterai} мне стать{diventare} тако́й{tale}, как они́?»
  zh 奥塔维娅 看 着 火{fuoco}， 说： “ 如果 有 一 天{giorno} 我 请{chiedere} 你， 你 会 让{far} 我 变成{diventare} 他们 那样{così} 吗？”
«Se fosse una scelta tua»
  en “If the choice{scelta} were yours{tua}”
  de „Wenn es deine Wahl{scelta} wäre{fosse}“
  ru «Е́сли э́то ваш{vostro} вы́бор{scelta}»
  zh “ 如果 是 您{Lei} 自己{stessa} 选{scegliere} 的”
Annuisce. Non ne parla più per settimane, ma ci pensa.
  en She nods{annuisce}. She doesn't mention{parla di} it for weeks, but she thinks{pensa} about it.
  de Sie nickt{annuisce}. Wochenlang{per settimane} spricht{parla} sie nicht mehr{più} davon{ne}, aber sie denkt{pensa} daran{ci}.
  ru Она́ кива́ет{annuisce}. Пото́м{poi} мно́го{molte} неде́ль молчи́т{tace} об{di} э́том, но ду́мает{pensa}.
  zh 她 点{annuire} 了 点头{annuire}。 后来{poi} 好几{parecchie} 个 星期 她 都 没 再{più} 说， 可是 她 一直{sempre} 在 想。
«Mai»
  en “Never”
  de „Niemals{mai}“
  ru «Никогда́»
  zh “ 不 会”
«Bene», dice. «Volevo sentire se avresti esitato.» Hai esitato.
  en “Good{bene},” she says{dice}. “I wanted{volevo} to hear{sentire} whether{se} you would hesitate{esitare}.” You hesitated{hai esitato}.
  de „Gut{bene}“, sagt{dice} sie. „Ich wollte{volevo} hören{sentire}, ob du zögerst{esiti}.“ Du hast gezögert{esitato}.
  ru «Хорошо́{bene}, — говори́т{dice} она́. — Я хоте́ла{volevo} узна́ть{sapere}, бу́дет ли{se} па́уза{pausa}». Па́уза{pausa} была́.
  zh “ 好{bene}。”她 说， “ 我 想 听听{sentire} 你 会 不 会 想 很 久{a lungo}。” 你 想 了 很 久{a lungo}。
«Perché me lo chiedete?»
  en “Why do you ask{chiedete}?”
  de „Warum fragt{chiedete} Ihr{Voi} mich das?“
  ru «Почему́ вы спра́шиваете{chiedete}?»
  zh “ 您{Lei} 为什么 问{chiedere} 我 这 个？”
«Perché ho trentun anni e la tosse, e loro mi ricordano da bambina.»
  en “Because I am thirty-one{trentuno} with a cough{tosse}, and they remember{ricordano} me as a child{bambina}.”
  de „Weil ich einunddreißig{trentuno} bin und huste{tossisco}, und sie{loro} erinnern{ricordano} sich an mich als Kind{bambina}.“
  ru «Потому́ что{che} мне три́дцать{trenta} оди́н год и я ка́шляю{tossisco}. А они́ по́мнят{ricordano} меня́ ребёнком{bambina}».
  zh “ 因为 我 三十一{trentuno|sānshíyī} 岁{anni} 了， 还{e in più} 咳嗽{tossire}。 可是 他们 都 记得{ricordare} 我 小时候{da bambina}。”
La regina vuole uscire da sola, di notte, vestita da lavandaia. Vuole sentire cosa dicono di lei.
  en The queen wants{vuole} to go{uscire} out alone{sola}, at night, dressed{vestita} as{da} a washerwoman{lavandaia}. She wants{vuole} to hear{sentire} what people say{dice} about her.
  de Die Königin will{vuole} nachts{di notte} allein hinaus{fuori}, als{come} Wäscherin{lavandaia} verkleidet{travestita}. Sie will{vuole} hören{sentire}, was man über sie redet{dice}.
  ru Короле́ва хо́чет{vuole} но́чью вы́йти{uscire} одна́, в оде́жде{vestiti} пра́чки{lavandaia}. Хо́чет{vuole} услы́шать{sentire}, что о{di} ней{lei} говоря́т{dicono}.
  zh 女王 想 晚上 一 个 人 出去{uscire}， 穿{indossare} 洗{lavare} 衣服{vestiti} 的 人 的 衣服{vestiti}。 她 想 听听{sentire} 大家{tutti} 怎么 说 她。
Seguirla da lontano
  en Follow{seguire} her from a distance{distanza}
  de Ihr{a lei} von weitem{lontano} folgen{seguire}
  ru Идти́{andare} за ней{lei} издалека́{da lontano}
  zh 远远{da lontano} 地 跟{seguire} 着 她
Dicono che è giovane e che ha un consigliere con la faccia storta.
  en They say{dicono} that she is young{giovane} and has an adviser{consigliere} with a crooked{storta} face{faccia}.
  de Man sagt{dice}, dass sie jung{giovane} ist und einen Berater{consigliere} mit schiefem{storta} Gesicht{faccia} hat.
  ru Лю́ди говоря́т{dicono}, что{che} она́ молода́я{giovane} и что{che} у её сове́тника{consigliere} криво́е{storta} лицо́{faccia}.
  zh 他们 说 她 很 年轻{giovane}， 还 说 她 有 个 脸{faccia} 长{crescere|zhǎng} 得{(come)} 很 怪{strano} 的 顾问{consigliere}。
Vietarglielo
  en Forbid{vietare} her to
  de Es ihr{a lei} verbieten{vietare}
  ru Запрети́ть{vietare} ей
  zh 不 让{lasciare} 她 去
Obbedisce. È la cosa che ti preoccupa di più.
  en She obeys{obbedisce}. That{questo} worries{preoccupa} you more{più} than anything{tutto}.
  de Sie gehorcht{obbedisce}. Genau{proprio} das macht{(ti preoccupa)} dir die größte{più grande} Sorge{preoccupazione}.
  ru Она́ слу́шается{obbedisce}. И вот{ecco} э́то беспоко́ит{preoccupa} тебя́ бо́льше{più} всего́{di tutto}.
  zh 她 听{ascoltare} 了 你 的 话{parole}。 最 让{fare} 你 担心{preoccuparsi} 的， 就是{proprio} 这 个。
Andare insieme
  en Go{andare} together{insieme}
  de Zusammen{insieme} gehen{andare}
  ru Пойти́{andare} вме́сте{insieme}
  zh 一起 去
Finite in una taverna. Perdete tutti e due a dadi contro un carbonaio.
  en You end up{finite} in a tavern{taverna}. You both{tutti e due} lose{perdete} at dice{dadi} to a charcoal burner{carbonaio}.
  de Ihr{voi} landet{finite} in einer Schenke{taverna}. Beide{tutti e due} verliert{perdete} ihr{voi} beim Würfeln{(gioco dei) dadi} gegen{contro} einen Köhler{carbonaio}.
  ru Ве́чер зака́нчивается{finisce} в тракти́ре{taverna}. Вы о́ба{tutti e due} прои́грываете{perdete} в ко́сти{dadi} рабо́чему{operaio}.
  zh 最后{alla fine}， 你们 到 了 一 家{(classificatore)} 小 酒馆{taverna|jiǔguǎn}， 跟{con} 一 个 工人{operaio} 打牌{giocare a carte|dǎpái}， 两 个 人 都 输{perdere} 了。
Il raccolto è andato male. Davanti al palazzo c’è gente seduta. Non grida, sta seduta.
  en The harvest{raccolto} was bad{cattivo}. There are people sitting{sedute} in front{davanti} of the palace. They don't shout{gridano}, they sit{siedono}.
  de Die Ernte{raccolto} war schlecht{cattivo}. Vor{davanti a} dem Palast sitzen{siedono} Leute. Sie{loro} schreien{gridano} nicht, sie{loro} sitzen{siedono}.
  ru Урожа́й{raccolto} плохо́й{cattivo}. Пе́ред{davanti a} дворцо́м{palazzo} сидя́т{siedono} лю́ди. Они́ не крича́т{gridano}, про́сто{solo} сидя́т{siedono}.
  zh 今年{quest’anno} 地{campi} 里 的 粮食{raccolto} 很 少{poco}。 王宫 前面{davanti} 坐{sedere} 着 很多{molte} 人。 他们 不 喊{gridare}， 就{solo} 坐{sedere} 着。
Aprire i granai
  en Open{aprire} the granaries{granai}
  de Die Kornspeicher{granai} öffnen{aprire}
  ru Дать{dare} лю́дям{alla gente} зерно́{grano}
  zh 把 王宫 的 粮食{grano} 分{distribuire} 给{a} 他们
Si alzano, prendono il sacco, qualcuno si inchina, qualcuno no.
  en They get up{si alzano} and take{prendono} their sack{sacco}. Some{alcuni} bow{si inchinano}, some{alcuni} don't.
  de Sie{loro} stehen{(si alzano)} auf{su}, nehmen{prendono} den Sack{sacco}, mancher{qualcuno} verbeugt{si inchina} sich, mancher{qualcuno} nicht.
  ru Они́ встаю́т{si alzano}, беру́т{prendono} мешо́к{sacco}. Кто́-то кла́няется{si inchina}, кто́-то — нет.
  zh 他们 站{alzarsi} 起来{su}， 拿{prendere} 了 袋子{sacco}。 有人{qualcuno} 说 谢谢， 有人{qualcuno} 没 说。
Comprare grano dai Melisande
  en Buy{comprare} grain{grano} from the Melisande
  de Getreide{grano} bei den Melisande kaufen{comprare}
  ru Купи́ть{comprare} зерно́{grano} у до́ма{casa} Мелиза́нда
  zh 从{da} 梅丽桑 家 买{comprare} 粮食{grano}
Il grano sa di cantina. Nessuno chiede perché ne avessero tanto.
  en The grain{grano} tastes{sa} of cellar{cantina}. Nobody asks{chiede} why they had so much{tanto}.
  de Das Getreide{grano} schmeckt{sa} nach Keller{cantina}. Niemand fragt{chiede}, warum sie{loro} so viel{tanto} davon{ne} hatten{avevano}.
  ru Зерно́{grano} па́хнет{odora di} подва́лом{cantina}. Никто́ не спра́шивает{chiede}, почему́ у них{loro} его́{ne} так мно́го{tanto}.
  zh 粮食{grano} 有 地下室{cantina|dìxiàshì} 的 味道{sapore}。 没有 人 问{chiedere}， 他们 怎么 会 有 这么{così} 多{tanto}。
Promettere
  en Promise{promettere}
  de Versprechungen{promesse} machen{fare}
  ru Обеща́ть{promettere}
  zh 只 说 “ 会 有 办法{modo} 的”
La settimana dopo sono di più.
  en The week after{dopo}, there are more{di più} of them.
  de In der Woche darauf{dopo} sind es mehr{di più}.
  ru Че́рез{fra, dopo} неде́лю их бо́льше{di più}.
  zh 下{prossima} 个 星期， 来 的 人 更 多{di più} 了。
Una predicatrice dice in piazza che i vampiri vanno bruciati, tutti, cominciando dal più gentile. La gente ascolta.
  en In the square{piazza} a woman is preaching{predica} that vampires must{devono} burn{bruciare}, all{tutti} of them, starting{cominciando} with the kindest{il più gentile}. People listen{ascoltano}.
  de Auf dem Platz{piazza} predigt{predica} eine Frau{donna}, die Vampire müssen{devono} brennen{bruciare}, alle{tutti}, der freundlichste{il più gentile} zuerst{per primo}. Die Leute hören{ascoltano} zu{(ascoltano)}.
  ru На пло́щади{piazza} же́нщина говори́т{dice}, что{che} всех{tutti} вампи́ров ну́жно{bisogna} сжечь{bruciare}, и пе́рвым{per primo} — са́мого{il più} до́брого{buono}. Лю́ди слу́шают{ascoltano}.
  zh 有 个 女人{donna} 在 广场{piazza} 上 说， 应该{si deve} 把 吸血鬼 都 烧{bruciare} 死{(a morte)}， 先{prima} 烧{bruciare} 最 好 的 那 个。 大家{tutti} 在 听。
Lasciarla parlare
  en Let{lasciare} her speak{parlare}
  de Sie reden{parlare} lassen{lasciare}
  ru Пусть{che} говори́т{parli}
  zh 让{lasciare} 她 说
Parla fino a sera. Dalle finestre alte la ascoltano in cinque.
  en She speaks{parla} until{fino a} evening{sera}. From the high{alte} windows, five listeners{ascoltatori}.
  de Sie redet{parla} bis{fino a} zum Abend. An{da} den hohen{alte} Fenstern hören{ascoltano} fünf zu{(ascoltano)}.
  ru Она́ говори́т{parla} до{fino a} ве́чера{sera}. Из высо́ких{alte} о́кон{finestre} её слу́шают{ascoltano} пя́теро{in cinque}.
  zh 她 一直{(ininterrottamente)} 说 到 晚上。 高 高 的 窗户 后面{dietro}， 有 五 个 人 在 听。
Arrestarla
  en Arrest{arrestare} her
  de Sie verhaften{arrestare}
  ru Арестова́ть{arrestare} её
  zh 把 她 关{chiudere (in cella)} 起来{(su)}
In cella canta. Si sente fino al mercato.
  en In her{la sua} cell{cella} she sings{canta}. You can hear{sentire} it as far as{fino a} the market{mercato}.
  de In der Zelle{cella} singt{canta} sie. Man hört{sente} es bis{fino a} zum Markt{mercato}.
  ru В тюрьме́{prigione} она́ поёт{canta}. Слы́шно{si sente} да́же{perfino} на ры́нке{mercato}.
  zh 她 在 里面{dentro} 唱歌{cantare}， 市场{mercato} 上 都 听得见{si sente|tīngdejiàn}。
Invitarla a parlare con la regina
  en Invite{invitare} her to speak{parlare} with the queen
  de Sie zu einem Gespräch{colloquio} mit der Königin einladen{invitare}
  ru Пригласи́ть{invitare} её на разгово́р{colloquio} с короле́вой{regina}
  zh 请{invitare} 她 来 跟{con} 女王 说话{parlare}
Due ore, porta chiusa. Esce senza torcia.
  en Two hours{ore}, door shut{chiusa}. She comes{esce} out{(fuori)} without a torch{torcia}.
  de Zwei Stunden{ore} bei{con} geschlossener{chiusa} Tür. Sie kommt{esce} ohne Fackel{torcia} heraus{fuori}.
  ru Два часа́{ore}, дверь закры́та{chiusa}. Она́ выхо́дит{esce} без фа́кела{torcia}.
  zh 两 个 小时{ore}， 关{chiusa} 着 门。 她 出来{uscire} 的 时候， 手 里 没有 火把{torcia|huǒbǎ} 了。
Hanno trovato un uomo dissanguato vicino alle mura. Nessuna casa dice niente, e lo dicono tutte allo stesso modo.
  en A man has been found{trovato} near{vicino a} the walls{mura}, drained{svuotato} of blood. No house says{dice} anything{niente}, and they all{tutte} say{dicono} it in the same{stesso} way{modo}.
  de Bei{vicino a} der Mauer{mura} wurde{(è stato)} ein Mann ohne Blut gefunden{trovato}. Kein Haus sagt{dice} etwas{qualcosa}, und alle{tutte} sagen{dicono} es auf{in} dieselbe{stesso} Weise{modo}.
  ru У городско́й{della città} стены́{muro} нашли́{hanno trovato} мёртвого{morto} челове́ка{uomo}, без кро́ви{sangue}. Все дома́{case} молча́т{tacciono}, и молча́т{tacciono} одина́ково{allo stesso modo}.
  zh 城墙{mura|chéngqiáng} 旁边{vicino} 发现{trovare} 了 一 个 死{morto} 人， 身体{corpo} 里 没有 血 了。 五 家 都 说 不 知道{sapere}， 说 得{(come)} 都 一样{uguale}。
Aprire un’indagine
  en Open{aprire} an inquiry{indagine}
  de Eine Untersuchung{indagine} einleiten{aprire}
  ru Нача́ть{aprire} рассле́дование{indagine}
  zh 开始{aprire} 调查{indagine}
I morsi sono due, e la distanza fra i denti si può misurare.
  en There are two bites{morsi}, and the distance{distanza} between{fra} the teeth{denti} can be measured{misurare}.
  de Es sind zwei Bisse{morsi}, und den Abstand{distanza} zwischen{fra} den Zähnen{denti} kann man messen{misurare}.
  ru Уку́сов{morsi} два, и расстоя́ние{distanza} ме́жду{fra} зуба́ми{denti} мо́жно{si può} изме́рить{misurare}.
  zh 咬{mordere} 了 两 次{volte}。 牙{denti} 和 牙{denti} 之间{fra} 的 距离{distanza} 是 可以 量{misurare|liáng} 的。
Seppellirlo in fretta
  en Bury{seppellire} him quickly{in fretta}
  de Ihn schnell{in fretta} begraben{seppellire}
  ru Бы́стро{in fretta} похорони́ть{seppellire}
  zh 快快{in fretta} 埋{seppellire} 了
Il becchino chiede doppia paga. Poi la rifiuta.
  en The gravedigger{becchino} asks{chiede} for double{doppia} pay{paga}. Then he refuses{rifiuta} it.
  de Der Totengräber{becchino} verlangt{chiede} doppelten{doppia} Lohn{paga}. Dann will{vuole} er ihn nicht.
  ru Моги́льщик{becchino} про́сит{chiede} двойну́ю{doppia} пла́ту{paga}. Пото́м{poi} он отка́зывается{rifiuta} от{(da)} неё{essa}.
  zh 埋{seppellire} 他 的 工人{operaio} 先{prima} 要 两 倍{doppio} 的 钱， 后来{poi} 又{invece} 不 要 了。
Funerale di stato
  en A state{di stato} funeral{funerale}
  de Ein Staatsbegräbnis{funerale di stato}
  ru Госуда́рственные{di stato} по́хороны{funerale}
  zh 给{per} 他 办{organizzare} 国家 的 葬礼{funerale}
Ottavia cammina dietro la bara. Era uno stagnino.
  en Ottavia walks{cammina} behind{dietro} the coffin{bara}. He was a tinsmith{stagnino}.
  de Ottavia geht{cammina} hinter{dietro} dem Sarg{bara}. Er war Klempner{stagnino}.
  ru Отта́вия идёт{cammina} за гро́бом{bara}. Э́то был про́сто{semplicemente} рабо́чий{operaio}.
  zh 奥塔维娅 走{camminare} 在 后面{dietro}， 送{accompagnare} 他 最后{ultimo} 一 段 路{strada}。 他 是 个 修{riparare} 锅{pentole} 的。
I mercanti chiedono strade sicure di notte. «Di notte» lo ripetono, piano.
  en The merchants{mercanti} ask{chiedono} for safe{sicure} roads{strade} at night. “At night” they say{dicono} twice{due volte}, quietly{piano}.
  de Die Händler{mercanti} verlangen{chiedono} sichere{sicure} Straßen{strade} bei Nacht. „Bei Nacht“ wiederholen{ripetono} sie{loro}, leise{piano}.
  ru Торго́вцы{mercanti} про́сят{chiedono} безопа́сные{sicure} доро́ги{strade} но́чью. «Но́чью», — ти́хо{piano} повторя́ют{ripetono} они́.
  zh 做 生意{affari} 的 人 希望{sperare} 晚上 的 路{strade} 安全{sicure} 一点儿。 “ 晚上”， 他们 小 声{voce} 地 又 说 了 一 遍{volta}。
Mettere guardie sulle strade
  en Put{mettere} guards on the roads{strade}
  de Wachen auf die Straßen{strade} schicken{mandare}
  ru Поста́вить{mettere} стра́жу{guardie} на доро́ги{strade}
  zh 让{far} 卫兵 去 路{strada} 上
I carri arrivano. Le guardie sulle mura sono la metà.
  en The carts{carri} arrive{arrivano}. There are half{metà} as many{quanti} guards on the walls{mura}.
  de Die Wagen{carri} kommen{arrivano} an{(arrivano)}. Auf der Mauer{mura} steht{sta} nur noch die Hälfte{metà} der Wachen.
  ru Теле́ги{carri} приезжа́ют{arrivano}. А на стена́х{mura} стра́жи{guardie} в два ра́за{volte} ме́ньше{meno}.
  zh 车{carri} 都 到{arrivare} 了。 城墙{mura|chéngqiáng} 上 的 卫兵 只 有 一半{metà} 了。
Pagare i Drest perché le proteggano
  en Pay{pagare} the Drest to protect{proteggere} them
  de Die Drest bezahlen{pagare}, damit{perché} sie{loro} für Schutz{protezione} sorgen{provvedano}
  ru Заплати́ть{pagare} до́му{casa} Дрест за охра́ну{protezione}
  zh 给{dare} 德雷斯 家 钱， 让{fare} 他们 保护{proteggere}
Nessun carro è mai arrivato così in fretta. I carrettieri non vogliono dire perché.
  en No cart{carro} has ever{mai} arrived{arrivato} so fast{in fretta}. The drivers{carrettieri} don't want{vogliono} to say{dire} why.
  de Noch nie ist ein Wagen{carro} so schnell{in fretta} angekommen{arrivato}. Die Fuhrleute{carrettieri} wollen{vogliono} nicht sagen{dire}, warum.
  ru Теле́ги{carri} никогда́ не приезжа́ли{arrivavano} так бы́стро{in fretta}. Почему́ — никто́ не хо́чет{vuole} говори́ть{dire}.
  zh 车{carri} 从来{mai} 没有{non} 这么{così} 快{in fretta} 到{arrivare} 过。 开车{guidare il carro} 的 人 不 想 说 为什么。
Viaggino di giorno
  en Let them travel{viaggino} by day{giorno}
  de Sie{loro} sollen{devono} am Tag{giorno} reisen{viaggiare}
  ru Пусть{che} е́здят{viaggino} днём{di giorno}
  zh 让{fare} 他们 白天{di giorno} 走
Un mercante su tre cambia regno.
  en One merchant{mercante} in three moves{cambia} to another{altro} kingdom.
  de Jeder{ogni} dritte{terzo} Händler{mercante} zieht{si trasferisce} in ein anderes{altro} Reich.
  ru Ка́ждый{ogni} тре́тий{terzo} торго́вец{mercante} уезжа́ет{se ne va} в друго́е{altro} короле́вство.
  zh 三 个 做 生意{affari} 的 人 里， 有 一 个 去 了 别的{altro} 国家{regno}。
Il capitano delle guardie ha bisogno di uomini, lame d’argento, e di qualcuno che gli dica che non è pazzo.
  en The captain of the guards needs{ha bisogno di} men, silver{d’argento} blades{lame}, and someone to tell{dica} him he isn't mad{pazzo}.
  de Der Hauptmann der Wache braucht{ha bisogno di} Männer{uomini}, Klingen{lame} aus Silber{argento} und jemanden{qualcuno}, der{che} ihm sagt{dica}, dass er nicht verrückt{pazzo} ist.
  ru Капита́ну стра́жи{guardia} нужны́{servono} лю́ди, сере́бряные{d’argento} мечи́{spade} и кто́-то, кто ска́жет{dirà} ему́: «Вы не сумасше́дший{pazzo}».
  zh 卫兵 队长 需要{avere bisogno di} 人， 需要{avere bisogno di} 银{argento} 刀{lame}， 还 需要{avere bisogno di} 有 人 告诉{dire a} 他， 他 没有{non} 疯{impazzire}。
Tutte e tre le cose
  en All{tutte} three
  de Alles drei{e tre}
  ru Всё сра́зу{in una volta}
  zh 三 件 事{cose} 都 做
«Non siete pazzo.» Dorme, per la prima volta da un mese.
  en “You are not mad{pazzo}.” He sleeps{dorme}, for the first{prima} time in a month{mese}.
  de „Ihr{voi} seid{siete} nicht verrückt{pazzo}.“ Er schläft{dorme}, zum ersten{prima} Mal{volta} seit{da} einem Monat{mese}.
  ru «Вы не сумасше́дший{pazzo}». Он спит{dorme}, пе́рвый{prima} раз{volta} за{in} ме́сяц{mese}.
  zh “ 您{Lei} 没有{non} 疯{impazzire}。” 他 睡{dormire} 着 了， 这 是 一 个 月{mese} 来{(da allora)} 第一{prima} 次{volta}。
Le lame
  en The blades{lame}
  de Die Klingen{lame}
  ru Мечи́{spade}
  zh 只 给{dare} 刀{lame}
Le lame brillano di un bianco che ai cinque non piace.
  en The blades{lame} shine{brillano} with a white{bianco} the five do not like{piace}.
  de Die Klingen{lame} glänzen{brillano} in einem Weiß{bianco}, das{che} den fünfen{cinque} nicht gefällt{piace}.
  ru Мечи́{spade} блестя́т{brillano} бе́лым{bianco} све́том{luce}. Пяти́{ai cinque} дома́м{casate} он не нра́вится{piace}.
  zh 刀{lame} 发{emettere} 着 白{bianca} 光{luce}， 五 家 都 不 喜欢 这 种{tipo di} 光{luce}。
Solo l’ultima
  en Only the last{ultima}
  de Nur das Letzte{ultima cosa}
  ru То́лько после́днее{ultima cosa}
  zh 只 告诉{dire a} 他， 他 没有{non} 疯{impazzire}
Gli basta, per ora.
  en It is enough{basta} for him, for now.
  de Das genügt{basta} ihm, fürs{per il} Erste{momento}.
  ru Ему́ хвата́ет{basta}. Пока́{per ora}.
  zh 对{per} 他 来说{(per quanto riguarda)}， 够{bastare} 了。 现在 够{bastare} 了。
Una guardia è stata morsa. Dice che sta bene. Ha chiesto il turno di notte.
  en A guard{guardia} has been bitten{morsa}. She says{dice} she is fine{bene}. She has asked{ha chiesto} for the night shift{turno}.
  de Eine Wache{guardia} ist gebissen{morsa} worden{stata}. Sie sagt{dice}, es gehe{(sta)} ihr{a lei} gut{bene}. Sie hat um{(per)} die Nachtschicht{turno di notte} gebeten{chiesto}.
  ru Стра́жника{una guardia} укуси́ли{hanno morso}. Он говори́т{dice}, что{che} всё хорошо́{bene}. И про́сит{chiede} рабо́тать{lavorare} то́лько но́чью.
  zh 有 个 卫兵 被{(da: passivo)} 咬{mordere} 了。 他 说 没事{niente di grave}。 他 想 以后{d’ora in poi} 都 上{fare (il turno)} 夜班{turno di notte|yèbān}。
Allontanarla con una pensione
  en Send{mandare} her away{via} with a pension{pensione}
  de Sie mit einer Pension{pensione} entlassen{allontanare}
  ru Отпусти́ть{lasciar andare} его́ с пе́нсией{pensione}
  zh 给{dare} 他 钱， 让{fare} 他 离开{andarsene}
Va a vivere dai Vetra. Manda una cartolina.
  en She goes{va} to live{vivere} with the Vetra. She sends{manda} a postcard{cartolina}.
  de Sie zieht{va a vivere} zu den Vetra. Sie schickt{manda} eine Postkarte{cartolina}.
  ru Он живёт{vive} тепе́рь у до́ма{casa} Ве́тра. Присыла́ет{manda} откры́тку{cartolina}.
  zh 他 去 维特拉 家 住{vivere} 了， 还 寄{spedire} 来 一 张 明信片{cartolina|míngxìnpiàn}。
Tenerla, sorvegliata
  en Keep{tenere} her, under watch{sorveglianza}
  de Sie behalten{tenere}, unter{sotto} Aufsicht{sorveglianza}
  ru Оста́вить{tenere} и следи́ть{sorvegliare} за ним
  zh 让{lasciare} 他 留下{restare}， 但是 看{sorvegliare|kān} 着 他
È la guardia migliore che abbiate. Il problema è proprio quello.
  en She is the best{migliore} guard{guardia} you have. That{quello} is exactly{proprio} the problem{problema}.
  de Sie ist die beste{migliore} Wache{guardia}, die{che} ihr{voi} habt{avete}. Genau{proprio} das ist das Problem{problema}.
  ru Э́то ваш{vostro} лу́чший{migliore} стра́жник{guardia}. В э́том и пробле́ма{problema}.
  zh 他 是 你们 最 好{bravo} 的 卫兵。 问题{problema} 就{proprio} 在 这里。
Chiederle chi è stato
  en Ask{chiedere} who it was
  de Fragen{chiedere}, wer es war
  ru Спроси́ть{chiedere}, кто э́то был
  zh 问{chiedere} 他 是 谁 咬{mordere} 的
Non lo sa. Ricorda una voce, e un profumo.
  en She doesn't know{sa}. She remembers{ricorda} a voice{voce}, and a perfume{profumo}.
  de Sie weiß{sa} es nicht. Sie erinnert{ricorda} sich an eine Stimme{voce} und an einen Duft{profumo}.
  ru Он не зна́ет{sa}. По́мнит{ricorda} го́лос{voce} и за́пах{profumo} духо́в{profumi}.
  zh 他 不 知道{sapere}。 他 只 记得{ricordare} 一 个 声音{voce}， 和 一 种{tipo di} 香味{profumo|xiāngwèi}。
`;
