// I testi di Una mossa alla volta nelle altre quattro lingue: la frase italiana è la chiave. Come funziona: js/lingue.js. Prova: node tests/lingue.mjs talento
// Russo: i nomi che cambiano stanno sempre al nominativo; <lui|lei> decide secondo chi si allena, o secondo chi c'è di fronte.
const nomi = `Nina|Ни́на|妮娜;Samir|Сами́р|萨米尔;Livia|Ли́вия|莉维亚;Renzo|Ре́нцо|伦佐;Edoardo|Эдоа́рдо|爱德华多;Giulia|Джу́лия|茱莉亚;Matteo|Матте́о|马泰奥;Irene|Ире́не|伊蕾内;Davide|Да́виде|达维德;Sofia|Софи́я|索菲亚;Pietro|Пье́тро|彼得罗;Greta|Гре́та|格蕾塔;Tommaso|Томма́зо|托马索;Alice|Али́че|爱丽丝;Luca|Лу́ка|卢卡;Bianca|Бья́нка|比安卡;Nicolò|Николо́|尼科洛;Emma|Э́мма|艾玛;Filippo|Фили́ппо|菲利波;Viola|Вио́ла|维奥拉;Jacopo|Я́копо|雅各布;Marco|Ма́рко|马可;Teresa|Тере́за|特蕾莎;Andrea|Андре́а|安德烈亚;Carlo|Ка́рло|卡洛`.split(';').map(x => x.split('|'));
const pin = { 妮娜: 'Nīnà', 萨米尔: 'Sàmǐ’ěr', 莉维亚: 'Lìwéiyà', 伦佐: 'Lúnzuǒ', 爱德华多: 'Àidéhuáduō', 茱莉亚: 'Zhūlìyà', 马泰奥: 'Mǎtài’ào', 伊蕾内: 'Yīlěinèi', 达维德: 'Dáwéidé', 索菲亚: 'Suǒfēiyà', 彼得罗: 'Bǐdéluó', 格蕾塔: 'Gélěitǎ', 托马索: 'Tuōmǎsuǒ', 爱丽丝: 'Àilìsī', 卢卡: 'Lúkǎ', 比安卡: 'Bǐ’ānkǎ', 尼科洛: 'Níkēluò', 艾玛: 'Àimǎ', 菲利波: 'Fēilìbō', 维奥拉: 'Wéi’àolā', 雅各布: 'Yǎgèbù', 马可: 'Mǎkě', 特蕾莎: 'Tèlěishā', 安德烈亚: 'Āndéliè’yà', 卡洛: 'Kǎluò' };
const testi = `
Una mossa alla volta
  en One move at a time
  de Ein Zug nach dem anderen
  ru Ход за хо́дом
  zh 一 步 一 步 来
Al circolo di scacchi sono arrivati tre talenti. Renzo, il presidente, ti chiede di allenarne uno per un anno, fino al campionato nazionale. Quale?
  en Three talented children have joined the chess club. Renzo, the president, asks you to train one of them for a year, up to the national championship. Which one?
  de In den Schachklub sind drei Talente gekommen. Renzo, der Vorsitzende, bittet dich, eines davon ein Jahr lang zu trainieren, bis zur nationalen Meisterschaft. Welches?
  ru В ша́хматный клуб пришли́ три тала́нтливых ребёнка. Ре́нцо, президе́нт клу́ба, про́сит тебя́ тренирова́ть одного́ из них це́лый год, до чемпиона́та страны́. Кого́ ты вы́берешь?
  zh 国际象棋 俱乐部 来 了 三 个 很 有 天赋 的 孩子 。 主席 伦佐 请 你 教 其中 一 个 ， 教 一 年 ， 一直 到 全国 比赛 。 你 选 谁 ？
<c>, <n> anni
  en <c>, aged <n>
  de <c>, <n> Jahre
  ru <c>, <n> лет
  zh <c> ， <n> 岁
Scelgo <c>
  en I choose <c>
  de Ich nehme <c>
  ru Мой вы́бор: <c>
  zh 我 选 <c>
Tocca a <c>
  en <c> to move
  de <c> ist am Zug
  ru Хо́дит <c>
  zh 轮到 <c>
I genitori hanno il forno in piazza.
  en Her parents run the bakery in the square.
  de Ihre Eltern haben die Bäckerei am Platz.
  ru У её роди́телей пека́рня на пло́щади.
  zh 她 父母 在 广场 上 开 面包店 。
Attacca sempre. Quando perde se la prende, e per qualche giorno non vuole più giocare.
  en She always attacks. When she loses she takes it badly, and for a few days she doesn't want to play.
  de Sie greift immer an. Wenn sie verliert, nimmt sie es schwer und will ein paar Tage lang nicht mehr spielen.
  ru Всегда́ атаку́ет. Когда́ прои́грывает, о́чень расстра́ивается и не́сколько дней не хо́чет игра́ть.
  zh 她 总是 进攻 。 输 了 就 很 难过 ， 好几 天 不 想 下棋 。
Il padre guida l’autobus, la madre studia da infermiera.
  en His father drives a bus, his mother is training to be a nurse.
  de Der Vater fährt Bus, die Mutter macht eine Ausbildung zur Krankenschwester.
  ru Его́ оте́ц во́дит авто́бус, а мать у́чится на медсестру́.
  zh 他 爸爸 开 公共汽车 ， 妈妈 在 学 当 护士 。
Studia tutto sui libri. Contro chi è più forte si agita.
  en He learns everything from books. Against stronger players he gets nervous.
  de Er lernt alles aus Büchern. Gegen Stärkere wird er nervös.
  ru Всё изуча́ет по кни́гам. Когда́ проти́вник сильне́е, не́рвничает.
  zh 他 什么 都 看 书 学 。 对手 比 他 强 ， 他 就 紧张 。
Vive con il nonno, che le ha insegnato a giocare.
  en She lives with her grandfather, who taught her to play.
  de Sie lebt bei ihrem Großvater, der ihr das Spiel beigebracht hat.
  ru Живёт с де́душкой, кото́рый научи́л её игра́ть.
  zh 她 和 爷爷 住 在 一起 ， 是 爷爷 教 她 下棋 的 。
Paziente, non ha paura di nessuno. Si stanca presto.
  en Patient, and afraid of nobody. She gets tired quickly.
  de Geduldig, hat vor niemandem Angst. Wird schnell müde.
  ru Терпели́вая, никого́ не бои́тся. Бы́стро устаёт.
  zh 她 很 有 耐心 ， 谁 都 不 怕 。 但是 很 快 就 累 。
Difesa
  en Defence
  de Verteidigung
  ru Защи́та
  zh 防守
Attacco
  en Attack
  de Angriff
  ru Ата́ка
  zh 进攻
Aperture
  en Openings
  de Eröffnung
  ru Дебю́т
  zh 开局
Finali
  en Endgames
  de Endspiel
  ru Э́ндшпиль
  zh 残局
Accorgersi di che cosa minaccia l’altro, prima di muovere.
  en Noticing what the other player threatens, before moving.
  de Merken, was der andere droht, bevor man zieht.
  ru Заме́тить, чем грози́т проти́вник, пре́жде чем сде́лать ход.
  zh 走 棋 以前 ， 先 看出 对手 想 做 什么 。
Vedere il colpo quando c’è: un pezzo da prendere, un matto.
  en Seeing the shot when it's there: a piece to take, a mate.
  de Die Chance sehen, wenn sie da ist: eine Figur zu schlagen, ein Matt.
  ru Уви́деть уда́р, когда́ он есть: взять фигу́ру и́ли поста́вить мат.
  zh 有 机会 就 看 得 见 ： 吃 一 个 子 ， 或者 将死 。
Mettere fuori i pezzi in fretta, nelle prime mosse.
  en Bringing the pieces out quickly, in the first moves.
  de Die Figuren schnell ins Spiel bringen, in den ersten Zügen.
  ru Бы́стро вы́вести фигу́ры в пе́рвые ходы́.
  zh 开始 的 几 步 ， 快 点儿 把 子 走 出来 。
Giocare bene quando restano pochi pezzi.
  en Playing well when only a few pieces are left.
  de Gut spielen, wenn nur noch wenige Figuren da sind.
  ru Хорошо́ игра́ть, когда́ фигу́р оста́лось ма́ло.
  zh 剩下 的 子 很 少 的 时候 ， 也 下 得 好 。
Energia
  en Energy
  de Energie
  ru Си́лы
  zh 体力
Voglia
  en Desire
  de Lust
  ru Жела́ние
  zh 兴趣
Scuola
  en School
  de Schule
  ru Шко́ла
  zh 学习
Martedì
  en Tuesday
  de Dienstag
  ru Вто́рник
  zh 星期二
Giovedì
  en Thursday
  de Donnerstag
  ru Четве́рг
  zh 星期四
Sabato
  en Saturday
  de Samstag
  ru Суббо́та
  zh 星期六
Settimana <n>
  en Week <n>
  de Woche <n>
  ru Неде́ля <n>
  zh 第 <n> 周
Settimana <n> di <m>
  en Week <n> of <m>
  de Woche <n> von <m>
  ru Неде́ля <n> из <m>
  zh 第 <n> 周 ， 一共 <m> 周
La scuola va male: oggi la famiglia di <c> vuole vedere i compiti fatti.
  en School is going badly: today the family wants to see the homework done. <c> stays at home.
  de In der Schule läuft es schlecht: Heute will die Familie die Hausaufgaben sehen. <c> bleibt zu Hause.
  ru В шко́ле дела́ иду́т пло́хо: сего́дня семья́ хо́чет уви́деть гото́вые уро́ки. <c> сиди́т до́ма.
  zh 学习 不 太 好 ： 今天 家里 人 要 看 作业 。 <c> 得 先 写 完 作业 。
<l> fra una settimana.
  en <l>: in one week.
  de <l>: in einer Woche.
  ru <l>: че́рез неде́лю.
  zh <l> ： 一 周 以后 。
<l> fra <n> settimane.
  en <l>: in <n> weeks.
  de <l>: in <n> Wochen.
  ru <l>: че́рез <n> неде́ли.
  zh <l> ： <n> 周 以后 。
<l>: comincia domenica.
  en <l>: it starts on Sunday.
  de <l>: Am Sonntag geht es los.
  ru <l>: нача́ло в воскресе́нье.
  zh <l> ： 星期天 开始 。
dopo l’errore visto
  en after the mistake you saw
  de nach dem Fehler von eben
  ru по́сле ва́шей оши́бки
  zh 看 过 错误 以后
mai provata
  en never tried
  de noch nie geübt
  ru ещё нет
  zh 还 没 练习 过
<n> su 10, facili
  en <n> out of 10, easy
  de <n> von 10, leicht
  ru <n> из 10, лёгкие
  zh 10 题 对 <n> 题 ， 容易
<n> su 10, medi
  en <n> out of 10, medium
  de <n> von 10, mittel
  ru <n> из 10, сре́дние
  zh 10 题 对 <n> 题 ， 中等
<n> su 10, difficili
  en <n> out of 10, hard
  de <n> von 10, schwer
  ru <n> из 10, тру́дные
  zh 10 题 对 <n> 题 ， 难
Partita di prova
  en Practice game
  de Übungspartie
  ru Па́ртия
  zh 练习 比赛
contro Renzo
  en against Renzo
  de gegen Renzo
  ru с Ре́нцо
  zh 对手 是 伦佐
Pomeriggio libero
  en Free afternoon
  de Freier Nachmittag
  ru О́тдых
  zh 休息 一 个 下午
riposo e amici
  en rest and friends
  de Ruhe und Freunde
  ru день с друзья́ми
  zh 休息 ， 见 朋友
Compiti
  en Homework
  de Hausaufgaben
  ru Уро́ки
  zh 写 作业
la scuola risale
  en school goes up
  de gut für die Schule
  ru для шко́лы
  zh 学习 会 变 好
Il tuo quaderno
  en Your notebook
  de Dein Heft
  ru Твоя́ тетра́дь
  zh 你 的 本子
che cosa hai visto finora
  en what you've seen so far
  de deine Notizen
  ru что уже́ изве́стно
  zh 你 看到 了 什么
Indietro
  en Back
  de Zurück
  ru Наза́д
  zh 返回
Quanto è forte <c>? I numeri non lo dicono: lo dicono le partite e gli esercizi.
  en How strong is <c>? The numbers don't say: the games and the exercises do.
  de Wie stark ist <c>? Das sagen keine Zahlen, das sagen die Partien und die Übungen.
  ru <c> игра́ет хорошо́? Ци́фры э́того не ска́жут: ска́жут па́ртии и упражне́ния.
  zh <c> 有 多 强 ？ 数字 不 告诉 你 ： 要 看 比赛 和 练习 。
In partita: <a> volte bene su <b>.
  en In games: right <a> times out of <b>.
  de In Partien: <a> von <b> Mal richtig.
  ru В па́ртиях: пра́вильно <a> из <b>.
  zh 比赛 里 ： <b> 次 中 对 了 <a> 次 。
In partita: ancora niente.
  en In games: nothing yet.
  de In Partien: noch nichts.
  ru В па́ртиях: пока́ ничего́.
  zh 比赛 里 ： 还 没有 。
Esercizi:
  en Exercises:
  de Übungen:
  ru Упражне́ния:
  zh 练习 ：
Esercizi: nessuno.
  en Exercises: none.
  de Übungen: keine.
  ru Упражне́ния: пока́ нет.
  zh 练习 ： 还 没有 。
Tornei:
  en Tournaments:
  de Turniere:
  ru Турни́ры:
  zh 比赛 ：
<l>, <p> su <n>
  en <l>, <p> out of <n>
  de <l>, <p> von <n>
  ru <l>, <p> из <n>
  zh <l> ， <n> 分 里 得 了 <p> 分
<p> su <n>, posto <q>
  en <p> out of <n>, place <q>
  de <p> von <n>, Platz <q>
  ru <p> из <n>, ме́сто <q>
  zh <n> 分 得 <p> 分 ， 第 <q> 名
Dieci esercizi. Si impara di più quando ne riescono sei, sette, otto: se riescono tutti sono troppo facili, se ne riescono pochi sono troppo difficili.
  en Ten exercises. You learn most when six, seven or eight of them go right: if they all do, they're too easy; if only a few do, they're too hard.
  de Zehn Übungen. Man lernt am meisten, wenn sechs, sieben oder acht gelingen: Gelingen alle, sind sie zu leicht, gelingen nur wenige, sind sie zu schwer.
  ru Де́сять упражне́ний. Лу́чше всего́, когда́ пра́вильных шесть, семь и́ли во́семь. Все пра́вильные: сли́шком легко́. Ма́ло: сли́шком тру́дно.
  zh 十 道 题 。 做 对 六 、 七 、 八 道 的 时候 ， 学 得 最 多 ： 都 对 ， 说明 太 容易 ； 对 得 很 少 ， 说明 太 难 。
L’ultima volta: <n> su 10 con esercizi facili.
  en Last time: <n> out of 10 with easy exercises.
  de Letztes Mal: <n> von 10 mit leichten Übungen.
  ru В про́шлый раз: <n> из 10, лёгкие упражне́ния.
  zh 上次 ： 容易 的 题 ， 10 题 对 了 <n> 题 。
L’ultima volta: <n> su 10 con esercizi medi.
  en Last time: <n> out of 10 with medium exercises.
  de Letztes Mal: <n> von 10 mit mittleren Übungen.
  ru В про́шлый раз: <n> из 10, сре́дние упражне́ния.
  zh 上次 ： 中等 的 题 ， 10 题 对 了 <n> 题 。
L’ultima volta: <n> su 10 con esercizi difficili.
  en Last time: <n> out of 10 with hard exercises.
  de Letztes Mal: <n> von 10 mit schweren Übungen.
  ru В про́шлый раз: <n> из 10, тру́дные упражне́ния.
  zh 上次 ： 难 的 题 ， 10 题 对 了 <n> 题 。
È la prima lezione su questo.
  en This is the first lesson on this.
  de Das ist die erste Stunde dazu.
  ru Э́то пе́рвый уро́к на э́ту те́му.
  zh 这 是 这个 内容 的 第一 课 。
L’errore visto insieme è ancora fresco: questa lezione rende di più.
  en The mistake you looked at together is still fresh: this lesson is worth more.
  de Der gemeinsam angesehene Fehler ist noch frisch: Diese Stunde bringt mehr.
  ru Оши́бку вы разобра́ли неда́вно: э́тот уро́к даст бо́льше.
  zh 一起 看 过 的 错误 还 记得 很 清楚 ： 这 节 课 效果 更 好 。
Esercizi facili
  en Easy exercises
  de Leichte Übungen
  ru Лёгкие упражне́ния
  zh 容易 的 题
Esercizi medi
  en Medium exercises
  de Mittlere Übungen
  ru Сре́дние упражне́ния
  zh 中等 的 题
Esercizi difficili
  en Hard exercises
  de Schwere Übungen
  ru Тру́дные упражне́ния
  zh 难 的 题
<t>, esercizi facili
  en <t>, easy exercises
  de <t>, leichte Übungen
  ru <t>, лёгкие упражне́ния
  zh <t> ， 容易 的 题
<t>, esercizi medi
  en <t>, medium exercises
  de <t>, mittlere Übungen
  ru <t>, сре́дние упражне́ния
  zh <t> ， 中等 的 题
<t>, esercizi difficili
  en <t>, hard exercises
  de <t>, schwere Übungen
  ru <t>, тру́дные упражне́ния
  zh <t> ， 难 的 题
<t>: due volte male
  en <t>: wrong both times
  de <t>: beide Male falsch
  ru <t>: оба́ ра́за пло́хо
  zh <t> ： 两 次 都 不 好
<t>: una bene, una male
  en <t>: once right, once wrong
  de <t>: einmal richtig, einmal falsch
  ru <t>: раз хорошо́, раз пло́хо
  zh <t> ： 一 次 好 ， 一 次 不 好
<t>: due volte bene
  en <t>: right both times
  de <t>: beide Male richtig
  ru <t>: оба́ ра́за хорошо́
  zh <t> ： 两 次 都 好
Partita a pallone in piazza, fino al buio.
  en Football in the square, until dark.
  de Fußball auf dem Platz, bis es dunkel wird.
  ru Футбо́л на пло́щади, до темноты́.
  zh 在 广场 上 踢 足球 ， 一直 踢 到 天 黑 。
Un film, e i popcorn anche sul divano.
  en A film, and popcorn all over the sofa.
  de Ein Film, und Popcorn auch auf dem Sofa.
  ru Фильм, и попко́рн да́же на дива́не.
  zh 看 了 一 个 电影 ， 沙发 上 也 都 是 爆米花 。
Bicicletta lungo il fiume, con due compagni di classe.
  en Cycling along the river, with two classmates.
  de Radfahren am Fluss, mit zwei aus der Klasse.
  ru На велосипе́де вдоль реки́, с двумя́ однокла́ссниками.
  zh 和 两 个 同学 在 河 边 骑 自行车 。
Una dormita di due ore. Serviva.
  en A two-hour nap. It was needed.
  de Zwei Stunden Schlaf. Das war nötig.
  ru Два часа́ сна. Э́то бы́ло ну́жно.
  zh 睡 了 两 个 小时 。 真 需要 。
Al parco con gli amici. Nessuno ha parlato di scacchi.
  en At the park with friends. Nobody talked about chess.
  de Im Park mit Freunden. Niemand hat über Schach gesprochen.
  ru В па́рке с друзья́ми. Никто́ не говори́л о ша́хматах.
  zh 和 朋友 去 公园 。 没有 人 说 下棋 的 事 。
Un gelato, e il giro lungo per tornare.
  en An ice cream, and the long way home.
  de Ein Eis, und der lange Weg nach Hause.
  ru Моро́женое и дли́нная доро́га домо́й.
  zh 吃 了 一 个 冰淇淋 ， 走 远 路 回 家 。
Storia, dieci pagine. Le guerre puniche spiegate con gli alfieri.
  en History, ten pages. The Punic Wars, explained with bishops.
  de Geschichte, zehn Seiten. Die Punischen Kriege, erklärt mit Läufern.
  ru Исто́рия, де́сять страни́ц. Дре́вний Рим и его́ во́йны: объясня́ем на слона́х.
  zh 历史 ， 十 页 。 用 棋子 解释 古 罗马 的 战争 。
Un tema di due facciate. Titolo: «Un luogo che conosco bene». Parla del circolo.
  en A two-page essay. Title: “A place I know well”. It's about the club.
  de Ein Aufsatz, zwei Seiten. Titel: „Ein Ort, den ich gut kenne“. Er handelt vom Klub.
  ru Сочине́ние на две страни́цы. Те́ма: «Ме́сто, кото́рое я хорошо́ зна́ю». Оно́ о клу́бе.
  zh 两 页 的 作文 。 题目 ： “ 我 很 熟悉 的 地方 ” 。 写 的 是 俱乐部 。
Le equazioni tornano tutte, tranne la numero sei.
  en All the equations come out right, except number six.
  de Alle Gleichungen gehen auf, nur die Nummer sechs nicht.
  ru Все уравне́ния реши́лись, кро́ме шесто́го.
  zh 数学 题 都 做 对 了 ， 除了 第六 题 。
Inglese ad alta voce, con Renzo che corregge e sbaglia.
  en English out loud, with Renzo correcting and getting it wrong.
  de Englisch laut gelesen. Renzo verbessert und macht selbst Fehler.
  ru Англи́йский вслух. Ре́нцо исправля́ет и сам ошиба́ется.
  zh 大声 读 英语 。 伦佐 在 旁边 改 ， 自己 也 说 错 。
Geografia: i fiumi, dalla sorgente alla foce.
  en Geography: rivers, from the source to the sea.
  de Erdkunde: die Flüsse, von der Quelle bis zum Meer.
  ru Геогра́фия: ре́ки, от нача́ла до мо́ря.
  zh 地理 ： 河 从 哪儿 来 ， 到 哪儿 去 。
Un’ora e mezza di analisi logica. Finita, davvero.
  en An hour and a half of grammar. Finished, really.
  de Anderthalb Stunden Grammatik. Fertig, wirklich.
  ru Полтора́ часа́ грамма́тики. Зако́нчили, пра́вда.
  zh 一 个 半 小时 的 语法 。 真 的 做 完 了 。
<n> su 10.
  en <n> out of 10.
  de <n> von 10.
  ru <n> из 10.
  zh 10 题 对 了 <n> 题 。
Troppo facili: ormai li sa fare.
  en Too easy: that's already known.
  de Zu leicht: Das sitzt schon.
  ru Сли́шком легко́: э́то уже́ поня́тно.
  zh 太 容易 了 ： 这些 已经 会 了 。
La misura giusta.
  en Just the right level.
  de Genau das richtige Maß.
  ru То, что ну́жно.
  zh 难度 正 合适 。
Difficili, ma qualcosa è rimasto.
  en Hard, but something has stuck.
  de Schwer, aber etwas ist geblieben.
  ru Тру́дно, но ко́е-что́ оста́лось в голове́.
  zh 有点儿 难 ， 但是 学到 了 一些 。
Troppo difficili per adesso.
  en Too hard for now.
  de Im Moment noch zu schwer.
  ru Пока́ сли́шком тру́дно.
  zh 现在 还 太 难 。
<c> ci pensa.
  en <c> is thinking.
  de <c> überlegt.
  ru <c> ду́мает.
  zh <c> 在 想 。
Avanti
  en Next
  de Weiter
  ru Да́льше
  zh 继续
Torneo del circolo
  en Club tournament
  de Klubturnier
  ru Турни́р клу́ба
  zh 俱乐部 比赛
Campionato provinciale
  en Provincial championship
  de Provinzmeisterschaft
  ru Чемпиона́т прови́нции
  zh 全市 比赛
Campionato regionale
  en Regional championship
  de Regionalmeisterschaft
  ru Чемпиона́т о́бласти
  zh 全省 比赛
Campionato nazionale
  en National championship
  de Nationale Meisterschaft
  ru Чемпиона́т страны́
  zh 全国 比赛
La sala di sempre. Sei tavoli, il termosifone che batte.
  en The usual room. Six tables, and a radiator that knocks.
  de Der Saal wie immer. Sechs Tische, die Heizung klopft.
  ru Знако́мый зал. Шесть столо́в, стучи́т батаре́я.
  zh 还 是 那 个 房间 。 六 张 桌子 ， 暖气 一直 在 响 。
La palestra di una scuola media, con le linee del basket sotto i tavoli.
  en The gym of a middle school, with basketball lines under the tables.
  de Die Turnhalle einer Schule, mit Basketball-Linien unter den Tischen.
  ru Спорти́вный зал шко́лы, под стола́ми ли́нии для баскетбо́ла.
  zh 一 个 中学 的 体育馆 ， 桌子 下面 是 篮球 场 的 线 。
Un albergo vicino alla stazione. Chi non arriva a due punti si ferma qui.
  en A hotel near the station. Anyone who doesn't reach two points stops here.
  de Ein Hotel beim Bahnhof. Wer keine zwei Punkte schafft, für den ist hier Schluss.
  ru Гости́ница о́коло вокза́ла. Кто не наберёт два очка́, да́льше не идёт.
  zh 火车站 附近 的 一 家 宾馆 。 得 不 到 两 分 的 人 ， 就 到 这儿 了 。
Un teatro. Le partite del primo tavolo si vedono sullo schermo grande.
  en A theatre. The games at table one are shown on the big screen.
  de Ein Theater. Die Partien am ersten Tisch sieht man auf der großen Leinwand.
  ru Теа́тр. Па́ртии за пе́рвым столо́м пока́зывают на большо́м экра́не.
  zh 一 个 剧院 。 第一 桌 的 比赛 会 出现 在 大 屏幕 上 。
Finito. <c> chiude al posto <q>, con <p> su <n>.
  en It's over. <c> finishes in place <q>, with <p> out of <n>.
  de Fertig. <c> kommt auf Platz <q>, mit <p> von <n>.
  ru Коне́ц. <c>: ме́сто <q>, очки́ <p> из <n>.
  zh 结束 了 。 <c> 是 第 <q> 名 ， <n> 分 里 得 了 <p> 分 。
Turno <n> di <m> giocato.
  en Round <n> of <m> played.
  de Runde <n> von <m> gespielt.
  ru Тур <n> из <m> сы́гран.
  zh 第 <n> 轮 下 完 了 ， 一共 <m> 轮 。
Turno <n>: chi c’è di fronte
  en Round <n>: who's the opponent
  de Runde <n>: Wer ist der Gegner?
  ru Тур <n>: кто проти́вник
  zh 第 <n> 轮 ： 对手 是 谁
Turno <n>: <c> contro <d>
  en Round <n>: <c> against <d>
  de Runde <n>: <c> gegen <d>
  ru Тур <n>: <c> и <d>
  zh 第 <n> 轮 ： <c> 对 <d>
<c> ha gli occhi stanchi.
  en <c> has tired eyes.
  de <c> hat müde Augen.
  ru <c>: глаза́ уста́лые.
  zh <c> 的 眼睛 很 累 。
<c> sa che dall’altra parte c’è qualcuno di molto forte.
  en <c> knows there's someone very strong on the other side.
  de <c> weiß, dass auf der anderen Seite jemand sehr Starkes sitzt.
  ru <c> зна́ет, что напро́тив сиди́т о́чень си́льный проти́вник.
  zh <c> 知道 对手 非常 强 。
<c> pensa ancora all’ultima sconfitta.
  en <c> is still thinking about the last defeat.
  de <c> denkt noch an die letzte Niederlage.
  ru <c> всё ещё ду́мает о после́днем пораже́нии.
  zh <c> 还 在 想 上次 输 的 那 场 。
<c> guarda lo schermo grande e il pubblico.
  en <c> looks at the big screen and the audience.
  de <c> schaut auf die große Leinwand und ins Publikum.
  ru <c> смо́трит на большо́й экра́н и на зри́телей.
  zh <c> 看着 大 屏幕 和 观众 。
<c> avrebbe voluto restare a casa.
  en <c> would have liked to stay at home.
  de <c> wäre lieber zu Hause geblieben.
  ru <c> хо́чет домо́й.
  zh <c> 其实 想 留 在 家里 。
<c> è tranquill{o|a}.
  en <c> is calm.
  de <c> ist ruhig.
  ru <c> не волну́ется.
  zh <c> 不 紧张 。
Che cosa si sa di <c>.
  en What we know: <c>.
  de Was man weiß: <c>.
  ru Что изве́стно: <c>.
  zh 我们 知道 的 ： <c> 。
Ha perso tre partite su quattro per un pezzo lasciato in presa.
  en Lost three games out of four by leaving a piece hanging.
  de Hat drei von vier Partien verloren, weil eine Figur ungeschützt stand.
  ru <Проигра́л|Проигра́ла> три па́ртии из четырёх, потому́ что <оста́вил|оста́вила> фигу́ру без защи́ты.
  zh 四 场 输 了 三 场 ， 都 是 因为 有 一 个 子 没有 保护 。
Muove in fretta, e spesso non guarda la minaccia.
  en Moves fast, and often doesn't look at the threat.
  de Zieht schnell und sieht oft die Drohung nicht.
  ru Хо́дит бы́стро и ча́сто не ви́дит угро́зу.
  zh 走 得 很 快 ， 常常 没 看见 危险 。
Aveva un matto in due e non lo ha visto. È già la seconda volta.
  en Had a mate in two and didn't see it. That's the second time already.
  de Hatte ein Matt in zwei Zügen und hat es nicht gesehen. Schon das zweite Mal.
  ru <Мог|Могла́> поста́вить мат в два хо́да и не <уви́дел|уви́дела>. Уже́ второ́й раз.
  zh 两 步 就 能 将死 ， 可是 没 看见 。 已经 是 第二 次 了 。
Vince di rado: arriva in vantaggio e non trova il colpo.
  en Rarely wins: gets ahead and doesn't find the shot.
  de Gewinnt selten: steht besser und findet den entscheidenden Zug nicht.
  ru Ре́дко выи́грывает: стои́т лу́чше, но не нахо́дит уда́р.
  zh 很 少 赢 ： 下 得 比 对手 好 ， 但是 找 不 到 最后 一 步 。
Dopo dieci mosse ha quasi sempre i cavalli ancora a casa.
  en After ten moves the knights are almost always still at home.
  de Nach zehn Zügen stehen die Springer fast immer noch zu Hause.
  ru По́сле десяти́ хо́дов ко́ни почти́ всегда́ ещё до́ма.
  zh 走 了 十 步 ， 马 差不多 总是 还 在 原来 的 地方 。
Le ultime due sconfitte: in guai dopo dodici mosse.
  en The last two defeats: in trouble after twelve moves.
  de Die letzten zwei Niederlagen: nach zwölf Zügen schon in Not.
  ru Два после́дних пораже́ния: пробле́мы уже́ по́сле двена́дцати хо́дов.
  zh 最近 输 的 两 场 ： 走 了 十二 步 就 有 麻烦 了 。
Le ultime tre sconfitte sono tutte nel finale.
  en The last three defeats all came in the endgame.
  de Die letzten drei Niederlagen kamen alle im Endspiel.
  ru Три после́дних пораже́ния: все в э́ндшпиле.
  zh 最近 输 的 三 场 ， 都 是 输 在 残局 。
Con pochi pezzi pareggia partite già vinte.
  en With few pieces left, draws games that were already won.
  de Mit wenigen Figuren werden gewonnene Partien nur remis.
  ru Когда́ фигу́р ма́ло, вы́игранные па́ртии конча́ются вничью́.
  zh 子 少 的 时候 ， 本来 能 赢 的 比赛 也 下 成 平局 。
In tutto il torneo non ha lasciato un pezzo in presa.
  en Hasn't left a single piece hanging in the whole tournament.
  de Hat im ganzen Turnier keine Figur ungeschützt gelassen.
  ru За весь турни́р ни ра́зу не <оста́вил|оста́вила> фигу́ру без защи́ты.
  zh 整 个 比赛 ， 没有 一 个 子 忘 了 保护 。
Ha vinto due partite di matto, prima della mossa trenta.
  en Won two games by checkmate, before move thirty.
  de Hat zwei Partien durch Matt gewonnen, vor dem dreißigsten Zug.
  ru <Вы́играл|Вы́играла> две па́ртии ма́том, ещё до тридца́того хо́да.
  zh 不 到 三十 步 就 将死 对手 ， 赢 了 两 场 。
Esce sempre bene dall’apertura.
  en Always comes out of the opening well.
  de Kommt immer gut aus der Eröffnung.
  ru Дебю́т всегда́ игра́ет хорошо́.
  zh 开局 总是 下 得 很 好 。
Nei finali ha vinto quattro volte su quattro.
  en In endgames, has won four times out of four.
  de Hat im Endspiel vier von vier Partien gewonnen.
  ru В э́ндшпиле <вы́играл|вы́играла> четы́ре ра́за из четырёх.
  zh 残局 四 场 都 赢 了 。
Il piano
  en The plan
  de Der Plan
  ru План
  zh 计划
Partita aperta
  en Open game
  de Offene Partie
  ru Откры́тая игра́
  zh 打开 中间
Partita chiusa
  en Closed game
  de Geschlossene Partie
  ru Закры́тая игра́
  zh 关上 中间
Cambia i pezzi
  en Trade pieces
  de Figuren tauschen
  ru Меня́ть фигу́ры
  zh 多 换 子
Scambia i pedoni al centro, tiene i pezzi. Tanti colpi, da una parte e dall’altra.
  en Trades pawns in the centre, keeps the pieces. Many shots, on both sides.
  de Tauscht die Bauern im Zentrum, behält die Figuren. Viele Chancen, auf beiden Seiten.
  ru Меня́ем пе́шки в це́нтре, фигу́ры оставля́ем. Мно́го уда́ров с обе́их сторо́н.
  zh 在 中间 换 兵 ， 留下 别 的 子 。 两 边 都 有 很 多 机会 。
Tiene chiuso il centro e arrocca. Pochi colpi, partita lunga.
  en Keeps the centre closed and castles. Few shots, a long game.
  de Hält das Zentrum geschlossen und rochiert. Wenige Chancen, lange Partie.
  ru Центр закры́т, коро́ль в безопа́сном ме́сте. Ма́ло уда́ров, до́лгая па́ртия.
  zh 关上 中间 ， 把 王 放 在 安全 的 地方 。 机会 少 ， 时间 长 。
Scambia appena può. Si arriva presto al finale.
  en Trades whenever possible. The endgame comes early.
  de Tauscht, sobald es geht. Das Endspiel kommt früh.
  ru Меня́ем, как то́лько мо́жно. Э́ндшпиль начина́ется ра́но.
  zh 能 换 就 换 。 很 快 就 到 残局 。
L’ultima cosa che dici
  en The last thing you say
  de Das Letzte, was du sagst
  ru Твои́ после́дние слова́
  zh 你 最后 说 的 话
«Prima di muovere, guarda che cosa minaccia.»
  en “Before you move, look at the threat.”
  de „Bevor du ziehst, schau, was droht.“
  ru «Снача́ла посмотри́, чем он грози́т, пото́м ходи́».
  zh “ 走 以前 ， 先 看看 对手 想 做 什么 。 ”
«Cerca il colpo. C’è quasi sempre.»
  en “Look for the shot. It's almost always there.”
  de „Such den starken Zug. Fast immer gibt es einen.“
  ru «Ищи́ уда́р. Он почти́ всегда́ есть».
  zh “ 找 机会 。 差不多 每 次 都 有 。 ”
«Respira. È una partita come le altre.»
  en “Breathe. It's a game like any other.”
  de „Atme. Es ist eine Partie wie jede andere.“
  ru «Дыши́. Э́то обы́чная па́ртия».
  zh “ 别 紧张 。 这 场 和 别 的 比赛 一样 。 ”
Difende meglio, attacca un po’ meno.
  en Better defence, a little less attack.
  de Bessere Verteidigung, etwas weniger Angriff.
  ru Защи́та лу́чше, ата́ка чуть слабе́е.
  zh 防守 更 好 ， 进攻 少 一点儿 。
Attacca meglio, difende un po’ meno.
  en Better attack, a little less defence.
  de Besserer Angriff, etwas weniger Verteidigung.
  ru Ата́ка лу́чше, защи́та чуть слабе́е.
  zh 进攻 更 好 ， 防守 少 一点儿 。
Se è in ansia, la calma. Se è tranquill{o|a}, non cambia niente.
  en Calms the nerves. If there are none, nothing changes.
  de Beruhigt die Nerven. Wer schon ruhig ist, dem hilft es nicht.
  ru Помога́ет, е́сли есть волне́ние. Е́сли нет, ничего́ не меня́ет.
  zh 紧张 的 时候 有 用 。 不 紧张 ， 就 没有 变化 。
Guarda la minaccia
  en Look at the threat
  de Achte auf die Drohung
  ru Смотри́ на угро́зу
  zh 小心 危险
Cerca il colpo
  en Look for the shot
  de Such die Chance
  ru Ищи́ уда́р
  zh 找 机会
Respira
  en Breathe
  de Atme
  ru Дыши́
  zh 别 紧张
Si comincia
  en Begin
  de Los geht's
  ru Начина́ем
  zh 开始
Segna l’errore
  en Mark the mistake
  de Fehler merken
  ru Э́то оши́бка
  zh 这 步 错 了
Segnata la mossa <n> di <c>.
  en Marked: <c>, move <n>.
  de Gemerkt: <c>, Zug <n>.
  ru Отме́чено: <c>, ход <n>.
  zh 记 下来 了 ： <c> ， 第 <n> 步 。
Più veloce
  en Faster
  de Schneller
  ru Быстре́е
  zh 快 一点儿
Verso la fine
  en To the end
  de Zum Ende
  ru К концу́
  zh 看 结果
Con calma
  en Slowly
  de In Ruhe
  ru Споко́йно
  zh 慢 一点儿
<c> ha i bianchi.
  en <c> has White.
  de <c> hat Weiß.
  ru <c> игра́ет бе́лыми.
  zh <c> 拿 白 棋 。
<c> dà scacco.
  en <c> gives check.
  de <c> gibt Schach.
  ru <c> даёт шах.
  zh <c> 将军 。
<c> mangia il pedone in <k>.
  en <c> takes the pawn on <k>.
  de <c> schlägt den Bauern auf <k>.
  ru <c> берёт пе́шку на <k>.
  zh <c> 在 <k> 吃 了 兵 。
<c> mangia il cavallo in <k>.
  en <c> takes the knight on <k>.
  de <c> schlägt den Springer auf <k>.
  ru <c> берёт коня́ на <k>.
  zh <c> 在 <k> 吃 了 马 。
<c> mangia l’alfiere in <k>.
  en <c> takes the bishop on <k>.
  de <c> schlägt den Läufer auf <k>.
  ru <c> берёт слона́ на <k>.
  zh <c> 在 <k> 吃 了 象 。
<c> mangia la torre in <k>.
  en <c> takes the rook on <k>.
  de <c> schlägt den Turm auf <k>.
  ru <c> берёт ладью́ на <k>.
  zh <c> 在 <k> 吃 了 车 。
<c> mangia la donna in <k>.
  en <c> takes the queen on <k>.
  de <c> schlägt die Dame auf <k>.
  ru <c> берёт ферзя́ на <k>.
  zh <c> 在 <k> 吃 了 后 。
Scacco matto. Vince <c>.
  en Checkmate. <c> wins.
  de Schachmatt. <c> gewinnt.
  ru Мат. Побежда́ет <c>.
  zh 将死 。 <c> 赢 了 。
<d> abbandona. Vince <c>.
  en <d> resigns. <c> wins.
  de <d> gibt auf. <c> gewinnt.
  ru <d> сдаётся. Побежда́ет <c>.
  zh <d> 放弃 了 。 <c> 赢 了 。
Stallo: è patta.
  en Stalemate: it's a draw.
  de Patt: Es ist remis.
  ru Пат: ничья́.
  zh 没有 棋 可以 走 ： 平局 。
Patta.
  en Draw.
  de Remis.
  ru Ничья́.
  zh 平局 。
Mossa <n>: che cosa è sfuggito?
  en Move <n>: what was missed?
  de Zug <n>: Was wurde übersehen?
  ru Ход <n>: что не заме́чено?
  zh 第 <n> 步 ： 没 看到 什么 ？
La minaccia dell’altro
  en The other player's threat
  de Die Drohung des anderen
  ru Угро́за проти́вника
  zh 对手 的 威胁
Un colpo mancato
  en A missed shot
  de Eine verpasste Chance
  ru Пропу́щенный уда́р
  zh 没 看见 的 机会
Lo sviluppo
  en Development
  de Die Entwicklung
  ru Разви́тие фигу́р
  zh 子 没 走 出来
Il finale
  en The endgame
  de Das Endspiel
  ru Э́ндшпиль
  zh 残局
L’altro minacciava qualcosa, e non se n’è accort{o|a}.
  en The other player was threatening something, and <he|she> didn't notice.
  de Der andere hat etwas gedroht, und <er|sie> hat es nicht gemerkt.
  ru Проти́вник че́м-то грози́л, а <он не заме́тил|она́ не заме́тила>.
  zh 对手 的 棋 很 危险 ， 可是 <他|她> 没 发现 。
C’era un pezzo da vincere o un matto da dare, e non l’ha vist{o|a}.
  en There was a piece to win or a mate to give, and <he|she> didn't see it.
  de Man konnte eine Figur gewinnen oder matt setzen, und <er|sie> hat es nicht gesehen.
  ru Мо́жно бы́ло вы́играть фигу́ру и́ли поста́вить мат, а <он не уви́дел|она́ не уви́дела>.
  zh 本来 可以 吃 一 个 子 ， 或者 将死 ， 可是 <他|她> 没 看见 。
Siamo nelle prime mosse, e i pezzi restano a casa.
  en These are the first moves, and the pieces stay at home.
  de Es sind die ersten Züge, und die Figuren bleiben zu Hause.
  ru Э́то пе́рвые ходы́, а фигу́ры стоя́т до́ма.
  zh 这 是 开始 的 几 步 ， 可是 子 还 在 原来 的 地方 。
Restano pochi pezzi, e la mossa giusta era un’altra.
  en Few pieces are left, and the right move was a different one.
  de Es sind nur wenige Figuren übrig, und der richtige Zug war ein anderer.
  ru Фигу́р оста́лось ма́ло, и пра́вильный ход был друго́й.
  zh 剩下 的 子 很 少 ， 对 的 走法 是 另 一 步 。
La freccia gialla è la mossa di <c>.
  en The yellow arrow is the move played by <c>.
  de Der gelbe Pfeil ist der Zug von <c>.
  ru Жёлтая стре́лка: так <сыгра́л|сыгра́ла> <c>.
  zh 黄色 的 线 是 <c> 走 的 棋 。
Al massimo quattro pezzi oltre a re e pedoni: è il finale. Altrimenti, se l’altro minacciava di vincere un pezzo o di dare matto, è la minaccia; se c’era qualcosa da vincere, è il colpo; se no, è lo sviluppo.
  en At most four pieces besides kings and pawns: it's the endgame. Otherwise, if the other player was threatening to win a piece or give mate, it's the threat; if there was something to win, it's the shot; if not, it's development.
  de Höchstens vier Figuren außer Königen und Bauern: Es ist das Endspiel. Sonst: Wollte der andere eine Figur gewinnen oder matt setzen, ist es die Drohung; gab es etwas zu gewinnen, ist es die Chance; wenn nicht, ist es die Entwicklung.
  ru Кро́ме короле́й и пе́шек не бо́льше четырёх фигу́р: э́то э́ндшпиль. Ина́че так: проти́вник хоте́л вы́играть фигу́ру и́ли поста́вить мат, э́то угро́за; мо́жно бы́ло что́-то вы́играть, э́то уда́р; е́сли нет, э́то разви́тие.
  zh 除了 王 和 兵 ， 最 多 还 有 四 个 子 ： 是 残局 。 不 是 的 话 ： 对手 想 吃 一 个 子 或者 将死 ， 就 是 威胁 ； 我们 可以 吃 子 或者 将死 ， 就 是 机会 ； 都 没有 ， 就 是 子 没 走 出来 。
Giusto.
  en Right.
  de Richtig.
  ru Ве́рно.
  zh 对 了 。
Era: <e>.
  en It was: <e>.
  de Es war: <e>.
  ru Пра́вильный отве́т: <e>.
  zh 答案 是 ： <e> 。
La freccia verde è la mossa buona, la rossa la minaccia, la gialla quella giocata.
  en The green arrow is the good move, the red one the threat, the yellow one the move played.
  de Der grüne Pfeil ist der gute Zug, der rote die Drohung, der gelbe der gespielte Zug.
  ru Зелёная стре́лка: хоро́ший ход, кра́сная: угро́за, жёлтая: ход в па́ртии.
  zh 绿色 的 线 是 好 棋 ， 红色 的 是 威胁 ， 黄色 的 是 刚才 走 的 棋 。
La freccia verde è la mossa buona, la gialla quella giocata.
  en The green arrow is the good move, the yellow one the move played.
  de Der grüne Pfeil ist der gute Zug, der gelbe der gespielte Zug.
  ru Зелёная стре́лка: хоро́ший ход, жёлтая: ход в па́ртии.
  zh 绿色 的 线 是 好 棋 ， 黄色 的 是 刚才 走 的 棋 。
La prossima lezione su questo tema renderà di più.
  en The next lesson on this topic will be worth more.
  de Die nächste Stunde zu diesem Thema bringt mehr.
  ru Сле́дующий уро́к на э́ту те́му даст бо́льше.
  zh 下次 练习 这个 内容 ， 效果 会 更 好 。
L’avevi segnata durante la partita: a rivederla subito, qualcosa è già rimasto.
  en You marked it during the game: looking at it right away, something has already stuck.
  de Du hattest ihn während der Partie gemerkt: Beim schnellen Ansehen ist schon etwas geblieben.
  ru Во вре́мя па́ртии э́та оши́бка уже́ отме́чена: по́льза уже́ есть.
  zh 比赛 的 时候 你 就 记 下来 了 ： 马上 再 看 一 遍 ， 已经 学到 了 一些 。
<p> punti: <c> va al campionato nazionale. Renzo telefona a tutto il circolo, compresi quelli che dormono.
  en Points: <p>. <c> is going to the national championship. Renzo phones the whole club, including those who are asleep.
  de Punkte: <p>. <c> fährt zur nationalen Meisterschaft. Renzo ruft den ganzen Klub an, auch die, die schon schlafen.
  ru Очки́: <p>. <c> е́дет на чемпиона́т страны́. Ре́нцо звони́т всему́ клу́бу, да́же тем, кто спит.
  zh 得 了 <p> 分 ： <c> 要 参加 全国 比赛 了 。 伦佐 给 俱乐部 的 每 个 人 打 电话 ， 睡觉 的 人 也 打 。
Primo posto. La coppa è di plastica, e <c> la tiene in braccio per tutto il viaggio di ritorno.
  en First place. The cup is plastic, and <c> holds it all the way home.
  de Erster Platz. Der Pokal ist aus Plastik, und <c> hält ihn auf der ganzen Rückfahrt im Arm.
  ru Пе́рвое ме́сто. Ку́бок из пла́стика, но <c> де́ржит его́ в рука́х всю доро́гу домо́й.
  zh 第一 名 。 奖杯 是 塑料 的 ， 可是 回 家 的 路 上 ， <c> 一直 拿着 它 。
Sul podio. In macchina si parla di una sola partita, quella persa.
  en On the podium. In the car you talk about only one game, the lost one.
  de Auf dem Podest. Im Auto spricht man nur über eine Partie, die verlorene.
  ru В пе́рвой тро́йке. В маши́не говоря́т то́лько об одно́й па́ртии, о прои́гранной.
  zh 进 了 前 三 名 。 在 车 上 大家 只 说 一 场 比赛 ， 就 是 输 的 那 场 。
Non è andata come si sperava. <c> guarda fuori dal finestrino, poi chiede il quaderno.
  en It didn't go as hoped. <c> looks out of the window, then asks for the notebook.
  de Es lief nicht wie erhofft. <c> schaut aus dem Fenster und fragt dann nach dem Heft.
  ru Не так, как хоте́лось. <c> смо́трит в окно́, а пото́м про́сит тетра́дь.
  zh 没有 希望 的 那么 好 。 <c> 看着 窗 外 ， 后来 说 要 看 本子 。
Prossimo: <l>.
  en Next: <l>.
  de Als Nächstes: <l>.
  ru Да́льше: <l>.
  zh 下 一 个 ： <l> 。
Servono almeno due punti su quattro per arrivare al nazionale.
  en You need at least two points out of four to reach the nationals.
  de Man braucht mindestens zwei von vier Punkten für die nationale Meisterschaft.
  ru Ну́жно ми́нимум два очка́ из четырёх, что́бы пое́хать на чемпиона́т страны́.
  zh 四 分 里 至少 要 得 两 分 ， 才 能 参加 全国 比赛 。
Si torna al lavoro
  en Back to work
  de Zurück an die Arbeit
  ru Продолжа́ем рабо́ту
  zh 继续 练习
La fine dell’anno
  en The end of the year
  de Das Ende des Jahres
  ru Коне́ц го́да
  zh 一 年 结束 了
Al regionale servivano due punti, e ne sono arrivati <p>. Il nazionale lo giocano altri. A settembre <c> è di nuovo al circolo, prim{o|a} ad arrivare.
  en The regional needed two points; the total was <p>. Others will play the nationals. In September <c> is back at the club, the first to arrive.
  de In der Region waren zwei Punkte nötig, es wurden <p>. Die nationale Meisterschaft spielen andere. Im September ist <c> wieder im Klub, als <Erster|Erste>.
  ru Нужны́ бы́ли два очка́, а набра́ли <p>. На чемпиона́т страны́ пое́дут други́е. В сентябре́ <c> сно́ва в клу́бе и прихо́дит ра́ньше всех.
  zh 全省 比赛 需要 两 分 ， 只 得 了 <p> 分 。 参加 全国 比赛 的 是 别人 。 九月 ， <c> 又 来 到 俱乐部 ， 是 第一 个 到 的 。
Il primo posto. Sullo schermo grande c’è il nome di <c>, scritto giusto. Renzo si toglie gli occhiali e li pulisce due volte.
  en First place. The big screen shows a name, spelled right: <c>. Renzo takes off his glasses and cleans them twice.
  de Der erste Platz. Auf der großen Leinwand steht ein Name, richtig geschrieben: <c>. Renzo nimmt die Brille ab und putzt sie zweimal.
  ru Пе́рвое ме́сто. На большо́м экра́не и́мя, напи́сано без оши́бок: <c>. Ре́нцо снима́ет очки́ и два ра́за их протира́ет.
  zh 第一 名 。 大 屏幕 上 有 <c> 的 名字 ， 没有 写 错 。 伦佐 拿 下 眼镜 ， 擦 了 两 次 。
Sul podio nazionale. <c> stringe la mano a Edoardo e gli chiede una rivincita per l’anno prossimo.
  en On the national podium. <c> shakes Edoardo's hand and asks him for a rematch next year.
  de Auf dem nationalen Podest. <c> gibt Edoardo die Hand und bittet um eine Revanche im nächsten Jahr.
  ru В тро́йке лу́чших в стране́. <c> жмёт ру́ку Эдоа́рдо и предлага́ет сыгра́ть ещё раз че́рез год.
  zh 全国 前 三 名 。 <c> 和 爱德华多 握手 ， 说 明年 再 比 一 次 。
Posto <q> in Italia. In treno <c> tira fuori la scacchiera da viaggio: «Fammi vedere dove ho sbagliato».
  en Place <q> in Italy. On the train <c> takes out the travel chessboard: “Show me where I went wrong.”
  de Platz <q> in Italien. Im Zug{treno} holt <c> das Reiseschach heraus: „Zeig mir, wo ich Fehler gemacht habe.“
  ru Ме́сто <q> в Ита́лии. В по́езде <c> достаёт ма́ленькие ша́хматы: «Покажи́, где я <ошиба́лся|ошиба́лась>».
  zh 意大利 第 <q> 名 。 在 火车 上 ， <c> 拿 出 小 棋盘 ： “ 告诉 我 哪儿 走 错 了 。 ”
Alla fine dell’anno, su 100:
  en At the end of the year, out of 100:
  de Am Ende des Jahres, von 100:
  ru В конце́ го́да, из 100:
  zh 一 年 以后 ， 最 高 100 ：
Fine
  en End
  de Ende
  ru Коне́ц
  zh 结束
Punti nei tornei
  en Tournament points
  de Turnierpunkte
  ru Очки́ в турни́рах
  zh 比赛 得分
Ultimo posto in classifica
  en Last placing
  de Letzte Platzierung
  ru После́днее ме́сто в табли́це
  zh 最后 一 次 的 名次
Primo posto nazionale
  en National champion
  de Nationaler Meistertitel
  ru Пе́рвое ме́сто в стране́
  zh 全国 第一
Il campionato nazionale
  en The national championship
  de Die nationale Meisterschaft
  ru Чемпиона́т страны́, фина́л
  zh 参加 了 全国 比赛
L’anno è finito
  en The year is over
  de Das Jahr ist vorbei
  ru Год зако́нчился
  zh 一 年 过去 了
Renzo, il presidente del circolo, tira fuori da un cassetto un vecchio orologio da torneo. «Era il mio. Lo do a chi lo usa.»
  en Renzo, the club president, takes an old tournament clock out of a drawer. “It was mine. I give it to whoever uses it.”
  de Renzo, der Vorsitzende, holt eine alte Turnieruhr aus einer Schublade. „Sie gehörte mir. Wer sie benutzt, bekommt sie.“
  ru Ре́нцо, президе́нт клу́ба, достаёт из я́щика ста́рые турни́рные часы́. «Э́то мои́ часы́. Отда́м тому́, кто бу́дет и́ми по́льзоваться».
  zh 俱乐部 主席 伦佐 拿 出 一 个 比赛 用 的 旧 钟 。 “ 这 是 我 的 。 谁 用 ， 就 给 谁 。 ”
Usarlo già da oggi, in ogni partita
  en Use it from today, in every game
  de Sie ab heute benutzen, in jeder Partie
  ru Игра́ть с ни́ми уже́ сего́дня, ка́ждую па́ртию
  zh 今天 就 开始 用 ， 每 场 都 用
<c> impara a guardare le lancette senza spaventarsi.
  en <c> learns to look at the hands of the clock without getting scared.
  de <c> lernt, auf die Uhr zu schauen, ohne zu erschrecken.
  ru <c> у́чится смотре́ть на часы́ споко́йно, без стра́ха.
  zh <c> 学会 了 看着 时间 ， 但是 不 害怕 。
Conservarlo per il primo torneo vinto
  en Keep it for the first tournament won
  de Sie für den ersten Turniersieg aufheben
  ru Оста́вить их до пе́рвой побе́ды в турни́ре
  zh 等 第一 次 赢 了 比赛 再 用
<c> passa davanti a quel cassetto ogni pomeriggio.
  en <c> walks past that drawer every afternoon.
  de <c> geht jeden Nachmittag an dieser Schublade vorbei.
  ru <c> ка́ждый день прохо́дит ми́мо э́того я́щика.
  zh <c> 每 天 下午 都 要 去 看看 那 个 钟 。
Giovedì c’è la verifica di matematica, e <c> non ha aperto il libro.
  en There's a maths test on Thursday, and <c> hasn't opened the book.
  de Am Donnerstag ist die Mathearbeit, und <c> hat das Buch nicht aufgemacht.
  ru В четве́рг контро́льная по матема́тике, а <c> ещё не <открыва́л|открыва́ла> уче́бник.
  zh 星期四 有 数学 考试 ， 可是 <c> 还 没 打开 过 书 。
Studiare insieme al circolo, oggi
  en Study together at the club, today
  de Heute zusammen im Klub lernen
  ru Занима́ться вме́сте в клу́бе, сего́дня
  zh 今天 在 俱乐部 一起 学习
Le frazioni si capiscono bene con i pezzi in mano.
  en Fractions are easy to understand with chess pieces in your hands.
  de Brüche versteht man gut mit Schachfiguren in der Hand.
  ru Дро́би легко́ поня́ть, когда́ в рука́х фигу́ры.
  zh 用 棋子 讲 数学 ， 一 听 就 懂 。
Fidarsi: se la caverà
  en Trust: it will be fine
  de Vertrauen haben: Es wird schon gehen
  ru Дове́рие: всё бу́дет хорошо́
  zh 相信 <他|她> ： 应该 没 问题
Cinque e mezzo. La madre ha firmato senza dire niente.
  en Five and a half, not quite a pass. The mother signed without saying a word.
  de Knapp nicht bestanden. Die Mutter hat unterschrieben, ohne etwas zu sagen.
  ru Пло́хо: чуть-чу́ть не хвати́ло. Мать подписа́ла и ничего́ не сказа́ла.
  zh 差 一点儿 就 通过 了 。 妈妈 签 了 名字 ， 什么 也 没 说 。
Sabato un compagno di classe festeggia il compleanno. È lo stesso pomeriggio della lezione.
  en On Saturday a classmate has a birthday party. It's the same afternoon as the lesson.
  de Am Samstag feiert ein Mitschüler Geburtstag. Am selben Nachmittag ist die Stunde.
  ru В суббо́ту у однокла́ссника день рожде́ния. Уро́к в то же вре́мя.
  zh 星期六 有 个 同学 过 生日 。 正好 是 上课 的 那 个 下午 。
Mandare <c> alla festa
  en Let <c> go to the party
  de <c> zur Feier gehen lassen
  ru Пусть <c> идёт на пра́здник
  zh 让 <c> 去 参加 生日 会
Torna con la torta per tutto il circolo.
  en <He|She> comes back with cake for the whole club.
  de <Er|Sie> kommt mit Kuchen für den ganzen Klub zurück.
  ru И прино́сит торт для всего́ клу́ба.
  zh 回来 的 时候 ， 给 俱乐部 带 了 蛋糕 。
Tenere la lezione
  en Keep the lesson
  de Die Stunde halten
  ru Провести́ уро́к
  zh 还是 上课
Lezione buona. Alla fine <c> ha guardato l’ora tre volte.
  en A good lesson. Towards the end <c> checked the time three times.
  de Eine gute Stunde. Am Ende hat <c> dreimal auf die Uhr geschaut.
  ru Хоро́ший уро́к. В конце́ <c> три ра́за <смотре́л|смотре́ла> на часы́.
  zh 课 上 得 很 好 。 快 结束 的 时候 ， <c> 看 了 三 次 时间 。
<c> ha visto un filmato con un’apertura «che vince sempre» e vuole usarla in torneo.
  en <c> has seen a video with an opening that “always wins” and wants to use it in a tournament.
  de <c> hat ein Video mit einer Eröffnung gesehen, die „immer gewinnt“, und will sie im Turnier spielen.
  ru <c> <уви́дел|уви́дела> ви́део про дебю́т, кото́рый «всегда́ выи́грывает», и хо́чет сыгра́ть его́ на турни́ре.
  zh <c> 看 了 一 个 视频 ， 里面 的 开局 “ 每 次 都 赢 ” 。 <他|她> 想 比赛 的 时候 用 。
Provarla insieme e vedere dove non regge
  en Try it together and see where it breaks
  de Sie zusammen testen und die Schwäche finden
  ru Попро́бовать вме́сте и найти́ сла́бое ме́сто
  zh 一起 试试 ， 看看 问题 在 哪儿
Alla quinta partita <c> trova da sé la risposta che la rovina.
  en In the fifth game <c> finds, without help, the answer that ruins it.
  de In der fünften Partie findet <c> allein die Antwort, die sie kaputt macht.
  ru В пя́той па́ртии <c> без по́мощи нахо́дит отве́т, кото́рый всё лома́ет.
  zh 下 到 第五 场 ， <c> 自己 找到 了 不 让 它 赢 的 办法 。
Dire di lasciar perdere
  en Say to forget it
  de Sagen, dass das nichts bringt
  ru Сказа́ть, что э́то не ну́жно
  zh 说 别 用 它
<c> la prova lo stesso, di nascosto, contro Renzo. Perde.
  en <c> tries it anyway, in secret, against Renzo. And loses.
  de <c> probiert sie trotzdem, heimlich, gegen Renzo. Und verliert.
  ru <c> всё равно́ про́бует, та́йно, про́тив Ре́нцо. И прои́грывает.
  zh <c> 还是 用 了 ， 没 告诉 你 ， 对手 是 伦佐 。 输 了 。
Oggi <c> non ha tirato fuori la scacchiera dallo zaino. «Non ho voglia.»
  en Today <c> hasn't taken the chessboard out of the backpack. “I don't feel like it.”
  de Heute hat <c> das Schachbrett nicht aus dem Rucksack geholt. „Keine Lust.“
  ru Сего́дня <c> не <доста́л|доста́ла> до́ску из рюкзака́. «Не хочу́».
  zh 今天 <c> 没有 把 棋盘 从 书包 里 拿 出来 。 “ 不 想 下 。 ”
Fare una passeggiata e parlare d’altro
  en Go for a walk and talk about something else
  de Spazieren gehen und über anderes reden
  ru Погуля́ть и поговори́ть о друго́м
  zh 去 散步 ， 聊 点儿 别 的
Al ritorno chiede: «E se avesse mangiato con il cavallo?»
  en On the way back comes a question: “What if he had taken with the knight?”
  de Auf dem Rückweg kommt eine Frage: „Und wenn er mit dem Springer geschlagen hätte?“
  ru На обра́тном пути́ вопро́с: «А е́сли бы он взял конём?»
  zh 回来 的 路 上 <他|她> 问 ： “ 要是 用 马 吃 呢 ？ ”
Cominciare con un problema facile
  en Start with an easy problem
  de Mit einer leichten Aufgabe anfangen
  ru Нача́ть с лёгкой зада́чи
  zh 先 做 一 道 容易 的 题
Il primo lo risolve sbuffando. Il quarto lo chiede.
  en <He|She> sighs over the first one. The fourth, <he|she> asks for.
  de Bei der ersten seufzt <er|sie>. Um die vierte bittet <er|sie>.
  ru Пе́рвую реша́ет без интере́са. Четвёртую про́сит <сам|сама́>.
  zh 做 第一 道 的 时候 很 不 高兴 。 第四 道 是 <他|她> 自己 要 做 的 。
Al circolo arrivano sei bambini di sette anni. Serve qualcuno che spieghi come si muove il cavallo.
  en Six seven-year-olds arrive at the club. Someone has to explain how the knight moves.
  de Sechs Kinder, sieben Jahre alt, kommen in den Klub. Jemand muss erklären, wie der Springer zieht.
  ru В клуб пришли́ шесть дете́й, им по семь лет. Ну́жно объясни́ть, как хо́дит конь.
  zh 俱乐部 来 了 六 个 七 岁 的 孩子 。 需要 有 人 教 他们 马 怎么 走 。
Chiederlo a <c>
  en Ask <c>
  de <c> darum bitten
  ru Пусть объясни́т <c>
  zh 让 <c> 教
Spiegando agli altri <c> rallenta, e comincia a guardare meglio.
  en Explaining to others, <c> slows down and starts to look more carefully.
  de Beim Erklären wird <c> langsamer und schaut genauer hin.
  ru Когда́ <c> объясня́ет други́м, то ду́мает ме́дленнее и ви́дит бо́льше.
  zh 教 别人 的 时候 ， <c> 慢 下来 了 ， 也 看 得 更 清楚 了 。
Pensarci Renzo, <c> si allena
  en Renzo does it, <c> trains
  de Renzo macht das, <c> trainiert
  ru Объясни́т Ре́нцо, а <c> трениру́ется
  zh 让 伦佐 教 ， <c> 练习
Un’ora di finali, con sei bambini che urlano nella stanza accanto.
  en An hour of endgames, with six children shouting in the next room.
  de Eine Stunde Endspiele, und nebenan schreien sechs Kinder.
  ru Час э́ндшпиля, а ря́дом крича́т шесть дете́й.
  zh 练习 了 一 个 小时 残局 ， 旁边 的 房间 里 六 个 孩子 在 大 叫 。
Una maestra internazionale passa in città e gioca contro venti persone insieme. C’è ancora un posto.
  en An international master is in town and plays twenty people at once. There's one place left.
  de Eine Internationale Meisterin ist in der Stadt und spielt gegen zwanzig Leute gleichzeitig. Ein Platz ist noch frei.
  ru В го́род прие́хала изве́стная шахмати́стка. Она́ игра́ет сра́зу с двадцатью́ людьми́. Есть ещё одно́ ме́сто.
  zh 一 位 国际 大师 来 到 我们 城市 ， 她 同时 和 二十 个 人 下棋 。 还 有 一 个 位子 。
Iscrivere <c>
  en Sign <c> up
  de <c> anmelden
  ru Пусть <c> сыгра́ет
  zh 给 <c> 报名
Perde alla mossa trentuno. Lei si ferma, e gli mostra dove.
  en <He|She> loses on move thirty-one. The master stops and shows <him|her> where.
  de <Er|Sie> verliert im einunddreißigsten Zug. Die Meisterin bleibt stehen und zeigt <ihm|ihr>, wo.
  ru Прои́грыш на три́дцать пе́рвом ходу́. Шахмати́стка остана́вливается и пока́зывает, где оши́бка.
  zh 走 到 第 三十一 步 ， 输 了 。 大师 停 下来 ， 告诉 <他|她> 哪儿 走 错 了 。
Perde alla mossa trentuno. La maestra si ferma, e le mostra dove.
  en <He|She> loses on move thirty-one. The master stops and shows <him|her> where.
  de <Er|Sie> verliert im einunddreißigsten Zug. Die Meisterin bleibt stehen und zeigt <ihm|ihr>, wo.
  ru Прои́грыш на три́дцать пе́рвом ходу́. Шахмати́стка остана́вливается и пока́зывает, где оши́бка.
  zh 走 到 第 三十一 步 ， 输 了 。 大师 停 下来 ， 告诉 <他|她> 哪儿 走 错 了 。
Andare a guardare, con il quaderno
  en Go and watch, with the notebook
  de Zuschauen, mit dem Heft
  ru Пойти́ посмотре́ть, с тетра́дью
  zh 带着 本子 去 看
Venti partite trascritte, di cui tre leggibili.
  en Twenty games written down, three of them readable.
  de Zwanzig Partien aufgeschrieben, drei davon kann man lesen.
  ru Запи́сано два́дцать па́ртий, прочита́ть мо́жно три.
  zh 写 下来 二十 场 比赛 ， 看 得 清楚 的 只 有 三 场 。
Raffreddore, e un po’ di febbre.
  en A cold, and a slight fever.
  de Schnupfen und ein bisschen Fieber.
  ru На́сморк и небольша́я температу́ра.
  zh 感冒 了 ， 有点儿 发烧 。
Tutta la settimana a riposo
  en The whole week resting
  de Die ganze Woche Ruhe
  ru Всю неде́лю отдыха́ть
  zh 休息 一 个 星期
Tre giorni a letto. <c> torna con gli occhi svegli.
  en Three days in bed. <c> comes back with bright eyes.
  de Drei Tage im Bett. <c> kommt mit wachen Augen zurück.
  ru Три дня в посте́ли. <c> возвраща́ется, в глаза́х мно́го сил.
  zh 在 床 上 躺 了 三 天 。 <c> 回来 的 时候 很 有 精神 。
Una lezione leggera al telefono
  en A light lesson on the phone
  de Eine leichte Stunde am Telefon
  ru Лёгкий уро́к по телефо́ну
  zh 打 电话 上 一 节 轻松 的 课
«Re in e6.» Starnuto. «Re in e7.»
  en “King to e6.” A sneeze. “King to e7.”
  de „König nach e6.“ Ein Niesen. „König nach e7.“
  ru «Коро́ль на e6». Апчхи́! «Коро́ль на e7».
  zh “ 王 走 到 e6 。 ” 阿嚏 ！ “ 王 走 到 e7 。 ”
I genitori di Edoardo hanno detto in giro che <c> vince solo per fortuna.
  en Edoardo's parents have been telling people that <c> only wins by luck.
  de Edoardos Eltern erzählen überall, dass <c> nur durch Glück gewinnt.
  ru Роди́тели Эдоа́рдо всем расска́зывают, что <c> выи́грывает то́лько случа́йно.
  zh 爱德华多 的 父母 跟 别人 说 ， <c> 赢 只 是 因为 运气 好 。
Rispondere sulla scacchiera, e basta
  en Answer on the chessboard, and that's all
  de Nur auf dem Schachbrett antworten
  ru Отве́тить то́лько на доске́
  zh 不 说 话 ， 用 比赛 回答
<c> ha copiato la frase sul quaderno, in rosso.
  en <c> has copied the sentence into the notebook, in red.
  de <c> hat den Satz ins Heft geschrieben, in Rot.
  ru <c> <записа́л|записа́ла> э́ту фра́зу в тетра́дь кра́сным.
  zh <c> 把 这 句 话 写 在 本子 上 ， 用 红色 写 的 。
Andare a parlare con loro
  en Go and talk to them
  de Mit ihnen reden
  ru Поговори́ть с ни́ми
  zh 去 和 他们 谈谈
Scuse a denti stretti. Edoardo guarda per terra.
  en They apologise, unwillingly. Edoardo looks at the floor.
  de Sie entschuldigen sich, aber nicht gern. Edoardo schaut auf den Boden.
  ru Они́ извиня́ются, но без жела́ния. Эдоа́рдо смо́трит в пол.
  zh 他们 说 了 对不起 ， 但是 不 太 愿意 。 爱德华多 低着 头 。
Il nonno di Livia viene al circolo con una scacchiera di legno: «L’ho fatta io. Una casella è storta.»
  en Livia's grandfather comes to the club with a wooden chessboard: “I made it myself. One square is crooked.”
  de Livias Großvater kommt mit einem Schachbrett aus Holz in den Klub: „Das habe ich selbst gemacht. Ein Feld ist schief.“
  ru Де́душка Ли́вии пришёл в клуб с деревя́нной доско́й: «Я сам её сде́лал. Одна́ кле́тка крива́я».
  zh 莉维亚 的 爷爷 带着 一 个 木 棋盘 来 到 俱乐部 ： “ 这 是 我 自己 做 的 。 有 一 个 格子 不 直 。 ”
Giocare un finale con lui
  en Play an endgame with him
  de Ein Endspiel mit ihm spielen
  ru Сыгра́ть с ним э́ндшпиль
  zh 和 爷爷 下 一 个 残局
Pari, dopo due ore. Nessuno dei due voleva smettere.
  en A draw, after two hours. Neither of them wanted to stop.
  de Remis, nach zwei Stunden. Keiner von beiden wollte aufhören.
  ru Ничья́ че́рез два часа́. Никто́ не хоте́л остана́вливаться.
  zh 两 个 小时 以后 ， 平局 。 两 个 人 都 不 想 停 。
Usarla da oggi per le lezioni
  en Use it for lessons from today
  de Es ab heute in den Stunden benutzen
  ru Тепе́рь занима́ться на э́той доске́
  zh 从 今天 开始 上课 用 它
La casella storta è h1. Livia ci mette sempre una torre.
  en The crooked square is h1. Livia always puts a rook there.
  de Das schiefe Feld ist h1. Livia stellt immer einen Turm darauf.
  ru Крива́я кле́тка: h1. Ли́вия всегда́ ста́вит туда́ ладью́.
  zh 不 直 的 格子 是 h1 。 莉维亚 总是 把 车 放 在 那儿 。
Al forno manca una persona, e i genitori di Nina chiedono aiuto per due sere.
  en The bakery is one person short, and Nina's parents ask for help for two evenings.
  de In der Bäckerei fehlt jemand, und Ninas Eltern bitten für zwei Abende um Hilfe.
  ru В пека́рне не хвата́ет челове́ка. Роди́тели Ни́ны про́сят по́мощи на два ве́чера.
  zh 面包店 少 一 个 人 ， 妮娜 的 父母 请 她 帮 两 个 晚上 的 忙 。
Lasciarla andare ad aiutare
  en Let her go and help
  de Sie helfen lassen
  ru Пусть Ни́на им помо́жет
  zh 让 她 去 帮忙
Arriva al circolo con la farina nei capelli e otto panini.
  en She arrives at the club with flour in her hair and eight rolls.
  de Sie kommt mit Mehl im Haar und acht Brötchen in den Klub.
  ru Прихо́дит в клуб: в волоса́х мука́, в рука́х во́семь бу́лочек.
  zh 她 来 到 俱乐部 的 时候 ， 头发 上 有 面粉 ， 手 里 拿着 八 个 面包 。
Chiedere di trovare un’altra soluzione
  en Ask them to find another solution
  de Sie bitten, eine andere Lösung zu finden
  ru Попроси́ть найти́ друго́е реше́ние
  zh 请 他们 想 别 的 办法
Ci pensa lo zio. Nina, però, voleva andarci.
  en Her uncle takes care of it. But Nina wanted to go.
  de Der Onkel hilft aus. Nina wollte aber gern hingehen.
  ru Помога́ет дя́дя. Но Ни́на хоте́ла пойти́ сама́.
  zh 叔叔 去 帮忙 了 。 可是 妮娜 自己 很 想 去 。
Il padre di Samir ha il turno di notte, e nessuno può accompagnarlo il sabato.
  en Samir's father is on the night shift, and nobody can bring him on Saturdays.
  de Samirs Vater hat Nachtschicht, und samstags kann ihn niemand bringen.
  ru Оте́ц Сами́ра рабо́тает но́чью, и в суббо́ту ма́льчика не́кому привезти́.
  zh 萨米尔 的 爸爸 晚上 上班 ， 星期六 没有 人 能 送 他 来 。
Passare a prenderlo
  en Go and pick him up
  de Ihn abholen
  ru Зае́хать за ним
  zh 去 接 他
In macchina si ripassano le partite a voce, senza scacchiera.
  en In the car you go over the games aloud, without a chessboard.
  de Im Auto geht man die Partien durch, laut und ohne Brett.
  ru В маши́не повторя́ем па́ртии вслух, без доски́.
  zh 在 车 上 复习 比赛 ， 只 用 嘴 说 ， 不 用 棋盘 。
Fare lezione a casa sua
  en Hold the lesson at his home
  de Die Stunde bei ihm zu Hause machen
  ru Провести́ уро́к у него́ до́ма
  zh 去 他 家 上课
La madre studia anatomia allo stesso tavolo. C’è molto silenzio.
  en His mother studies anatomy at the same table. It's very quiet.
  de Die Mutter lernt am selben Tisch Anatomie. Es ist sehr still.
  ru За тем же столо́м мать у́чит анато́мию. О́чень ти́хо.
  zh 妈妈 在 同 一 张 桌子 上 看 医学 书 。 非常 安静 。
Il negozio di giocattoli offre le magliette del circolo. In cambio vuole <c> in vetrina, tutto il sabato.
  en The toy shop offers T-shirts for the club. In return, <c> has to sit in the shop window all Saturday.
  de Der Spielzeugladen spendiert T-Shirts für den Klub. Dafür soll <c> den ganzen Samstag im Schaufenster sitzen.
  ru Магази́н игру́шек да́рит клу́бу футбо́лки. Но за э́то <c> <до́лжен|должна́> сиде́ть в витри́не всю суббо́ту.
  zh 玩具 店 想 送 俱乐部 新 衣服 。 但是 星期六 一 天 ， <c> 要 坐 在 店 的 窗户 里 下棋 。
Accettare
  en Accept
  de Annehmen
  ru Согласи́ться
  zh 同意
Quaranta partite contro chi passa. Trentotto vinte.
  en Forty games against passers-by. Thirty-eight won.
  de Vierzig Partien gegen Leute, die vorbeikommen. Achtunddreißig gewonnen.
  ru Со́рок па́ртий с прохо́жими. Три́дцать во́семь побе́д.
  zh 和 路过 的 人 下 了 四十 场 。 赢 了 三十八 场 。
Ringraziare, e giocare con le magliette vecchie
  en Say thanks, and play in the old T-shirts
  de Danke sagen und in den alten T-Shirts spielen
  ru Сказа́ть спаси́бо и игра́ть в ста́рых футбо́лках
  zh 谢谢 他们 ， 还 穿 旧 衣服
Quelle nuove erano arancioni.
  en The new ones were orange.
  de Die neuen waren orange.
  ru Но́вые бы́ли ора́нжевые.
  zh 新 的 是 橙色 的 。
Arriva la pagella.
  en The school report arrives.
  de Das Zeugnis kommt.
  ru Пришли́ шко́льные оце́нки.
  zh 学校 的 成绩 出来 了 。
Guardarla insieme, voto per voto
  en Look at it together, mark by mark
  de Es zusammen ansehen, Note für Note
  ru Посмотре́ть вме́сте ка́ждую оце́нку
  zh 一起 看 ， 一 门 一 门 地 看
C’è un quattro. Si decide insieme quando recuperarlo.
  en There's one very low mark. You decide together when to make up for it.
  de Eine sehr schlechte Note ist dabei. Ihr plant zusammen, wann sie verbessert wird.
  ru Одна́ о́чень плоха́я оце́нка. Вме́сте реша́ем, когда́ её испра́вить.
  zh 有 一 门 考 得 很 差 。 你们 一起 决定 什么 时候 补 。
Chiedere soltanto com’è andata
  en Just ask how it went
  de Nur fragen, wie es war
  ru То́лько спроси́ть, как дела́
  zh 只 问 考 得 怎么样
«Bene.» Una parola sola, detta in fretta.
  en “Fine.” Just one word, said quickly.
  de „Gut.“ Ein einziges Wort, schnell gesagt.
  ru «Норма́льно». Одно́ сло́во, о́чень бы́стро.
  zh “ 还 行 。 ” 说 得 很 快 。
`;
export default nomi.map(([n, ru, zh]) => `${n}\n  en ${n}\n  de ${n}\n  ru ${ru}\n  zh ${zh}`).join('\n') + testi;
const N = i => nomi.map(x => `${x[i].normalize('NFD').replace(/\u0301/g, '').normalize('NFC').toLowerCase()}=${x[0]}${pin[x[i]] ? '|' + pin[x[i]] : ''}`).join('; ') + '; ';
// frasi che il gioco compone a pezzi: ogni forma vera ha la sua riga qui sopra
export const fuori = ['L’ultima volta: Corvara su 10 con esercizi Corvara.', 'Corvara Corvara.', 'Corvara mangia Corvara in Corvara.', 'Al regionale servivano due punti, e ne sono arrivati Corvara. Il nazionale lo giocano altri. A settembre Corvara è di nuovo al circolo, Corvara ad arrivare.'];
// le parole degli scacchi, portanti in tutto il gioco: si contano a parte
export const trama = '国际象棋 下棋 棋 棋子 棋盘 对手 俱乐部 防守 进攻 开局 残局 平局 将军 兵 王 象 威胁 轮 大师'.split(' ');
export const voci = {
  en: N(0) + `move=mossa, muovere; talented=di talento; children=bambini, ragazzi; joined=si sono iscritti a; chess=scacchi; club=circolo; president=presidente; asks=chiede; train=allenare, treno; national=nazionale; championship=campionato; which=quale; aged=di età; choose=scelgo; parents=genitori; run=mandano avanti; bakery=forno; square=piazza, casella; attacks=attacca; loses=perde; takes=prende; badly=male; few=pochi, qualche; days=giorni; want=volere; play=giocare; father=padre; drives=guida; bus=autobus; mother=madre; training=che studia, che si allena; nurse=infermiera; learns=impara; everything=tutto; books=libri; against=contro; stronger=più forti; players=giocatori; gets=diventa; nervous=in ansia; lives=vive; grandfather=nonno; taught=ha insegnato; patient=paziente; afraid=che ha paura; tired=stanco; quickly=in fretta; defence=difesa; attack=attacco; openings=aperture; endgames=finali; noticing=accorgersi; other=altro; player=giocatore; threatens=minaccia; moving=muovere; seeing=vedere; shot=colpo; piece=pezzo; mate=matto; bringing=portare; pieces=pezzi; first=primo; moves=mosse, muove; playing=giocare; well=bene; energy=energia; desire=voglia; school=scuola; tuesday=martedì; thursday=giovedì; saturday=sabato; going=che va; today=oggi; wants=vuole; homework=compiti; done=fatti; stays=resta; home=a casa; starts=comincia; sunday=domenica; mistake=errore; saw=hai visto; tried=provato; easy=facile; medium=medio; hard=difficile; practice=di prova; game=partita; free=libero; afternoon=pomeriggio; rest=riposo; friends=amici; goes=va; notebook=quaderno; you've=tu hai; seen=visto; strong=forte; numbers=numeri; say=dire; games=partite; exercises=esercizi; right=giusto, bene; times=volte; yet=ancora; none=nessuno; tournaments=tornei; place=posto, luogo; ten=dieci; learn=impari; most=di più; six=sei; seven=sette; eight=otto; they're=sono; last=ultimo; lesson=lezione; looked=avete guardato; together=insieme; fresh=fresco; worth=che vale; more=di più; wrong=sbagliato; both=tutte e due; once=una volta; football=calcio; until=fino a; dark=buio; film=film; popcorn=popcorn; over=sopra, finito; sofa=divano; cycling=andare in bicicletta; along=lungo; river=fiume; classmates=compagni di classe; two-hour=di due ore; nap=sonnellino; needed=necessario; park=parco; talked=ha parlato; ice=ghiaccio, (ice cream) gelato; cream=crema, (ice cream) gelato; long=lungo; way=strada; history=storia; pages=pagine; punic=puniche; wars=guerre; explained=spiegate; bishops=alfieri; two-page=di due pagine; essay=tema; title=titolo; equations=equazioni; come=vengono; except=tranne; number=numero; english=inglese; loud=(out loud) ad alta voce; correcting=che corregge; getting=(getting it wrong) che sbaglia; geography=geografia; rivers=fiumi; source=sorgente; sea=mare; hour=ora; half=mezzo; grammar=grammatica; finished=finito; really=davvero; already=già; known=saputo; level=livello; stuck=rimasto in testa; thinking=che pensa; next=prossimo, avanti; tournament=torneo; provincial=provinciale; regional=regionale; usual=solita; room=stanza; tables=tavoli; radiator=termosifone; knocks=batte; gym=palestra; middle=(middle school) scuola media; basketball=pallacanestro; lines=linee; hotel=albergo; near=vicino a; station=stazione; reach=raggiungere; points=punti; stops=si ferma; theatre=teatro; table=tavolo; shown=mostrate; big=grande; screen=schermo; finishes=finisce; round=turno; played=giocato; who's=chi è; opponent=avversario; eyes=occhi; knows=sa; there's=c’è; very=molto; side=parte; defeat=sconfitta; looks=guarda; audience=pubblico; liked=(would have liked) avrebbe voluto; stay=restare; calm=tranquillo; lost=perso; leaving=lasciando; hanging=in presa, senza difesa; fast=in fretta; often=spesso; look=guardare; threat=minaccia; second=secondo; rarely=di rado; wins=vince; ahead=in vantaggio; find=trovare; knights=cavalli; almost=quasi; defeats=sconfitte; trouble=guai; twelve=dodici; endgame=finale; draws=pareggia; won=vinto; hasn't=non ha; single=solo; whole=intero; checkmate=scacco matto; thirty=trenta; opening=apertura; plan=piano; open=aperto; closed=chiuso; trade=scambiare; trades=scambia; pawns=pedoni; centre=centro; keeps=tiene; shots=colpi; sides=parti; castles=arrocca; whenever=ogni volta che; possible=possibile; early=presto; thing=cosa; breathe=respira; like=come, volere; any=qualunque; better=migliore; little=poco; less=meno; calms=calma; nerves=nervi; changes=cambia; begin=cominciare; mark=segnare, voto; marked=segnato; faster=più veloce; slowly=piano, con calma; white=bianco; gives=dà; check=scacco; pawn=pedone; knight=cavallo; bishop=alfiere; rook=torre; queen=donna; resigns=abbandona; stalemate=stallo; draw=patta; missed=mancato, sfuggito; player's=del giocatore; development=sviluppo; threatening=che minacciava; notice=accorgersi; win=vincere; these=queste; different=diverso; yellow=giallo; arrow=freccia; besides=oltre a; kings=re; otherwise=altrimenti; green=verde; good=buono; red=rosso; topic=argomento; during=durante; looking=guardare; phones=telefona a; including=compresi; asleep=addormentato; cup=coppa; plastic=di plastica; holds=tiene; podium=podio; car=macchina; talk=parlare; hoped=sperato; need=hai bisogno di; least=(at least) almeno; nationals=campionato nazionale; work=lavoro; total=totale; others=altri; september=settembre; arrive=arrivare; shows=mostra; spelled=scritto; off=(take off) togliere; glasses=occhiali; cleans=pulisce; twice=due volte; shakes=(shake hands) stringe; edoardo's=di Edoardo; hand=mano; rematch=rivincita; italy=Italia; travel=da viaggio; chessboard=scacchiera; show=mostrare; placing=posto in classifica; champion=campione; clock=orologio; drawer=cassetto; mine=mio; whoever=chiunque; uses=usa; use=usare; every=ogni; hands=mani, lancette; scared=spaventato; keep=tenere; walks=cammina; past=davanti a; maths=matematica; test=verifica; opened=aperto; study=studiare; fractions=frazioni; understand=capire; trust=fidarsi; fine=bene; quite=proprio; pass=sufficienza; signed=ha firmato; saying=dire; word=parola; classmate=compagno di classe; birthday=compleanno; party=festa; same=stesso; cake=torta; towards=verso; checked=ha controllato; video=filmato; try=provare; breaks=cede; fifth=quinto; finds=trova; help=aiuto, aiutare; answer=risposta, rispondere; ruins=rovina; forget=dimenticare, lasciar perdere; tries=prova; anyway=lo stesso; secret=segreto; taken=preso, tirato; backpack=zaino; feel=(feel like) avere voglia; walk=passeggiata; else=altro; question=domanda; start=cominciare; problem=problema; sighs=sbuffa; fourth=quarto; seven-year-olds=bambini di sette anni; explain=spiegare; explaining=spiegando; slows=rallenta; carefully=con attenzione; trains=si allena; shouting=che urlano; international=internazionale; master=maestra; town=città; plays=gioca con; twenty=venti; sign=(sign up) iscrivere; thirty-one=trentuno; watch=guardare; written=scritto; readable=leggibile; cold=raffreddore; slight=leggero; fever=febbre; resting=a riposo; bed=letto; bright=svegli; light=leggero; phone=telefono; king=re; e6=(casella); sneeze=starnuto; e7=(casella); telling=che dicono; luck=fortuna; copied=copiato; sentence=frase; apologise=chiedono scusa; unwillingly=di malavoglia; floor=pavimento; livia's=di Livia; wooden=di legno; made=fatto; myself=da me; crooked=storto; hours=ore; neither=nessuno dei due; wanted=voleva; stop=smettere; lessons=lezioni; h1=(casella); puts=mette; person=persona; short=(one person short) che manca; nina's=di Nina; evenings=sere; arrives=arriva; flour=farina; hair=capelli; rolls=panini; another=un altro; solution=soluzione; uncle=zio; care=(take care) pensarci; samir's=di Samir; shift=turno di lavoro; bring=portare; saturdays=i sabati; pick=(pick up) andare a prendere; aloud=ad alta voce; hold=tenere; studies=studia; anatomy=anatomia; quiet=silenzioso; toy=di giocattoli; shop=negozio; offers=offre; t-shirts=magliette; return=(in return) in cambio; sit=sedere; accept=accettare; forty=quaranta; passers-by=chi passa; thirty-eight=trentotto; thanks=grazie; new=nuovo; ones=quelle; orange=arancione; report=(school report) pagella; low=basso; decide=decidete; said=detta`,
  de: N(0) + `zug=mossa; anderen=altro, altri; schachklub=circolo di scacchi; talente=talenti; gekommen=arrivati; vorsitzende=presidente; bittet=chiede; eines=uno; davon=di questi; lang=per la durata di; trainieren=allenare; nationalen=nazionale; meisterschaft=campionato; welches=quale; nehme=prendo; eltern=genitori; bäckerei=forno; platz=piazza, posto; greift=(greift an) attacca; verliert=perde; nimmt=prende; schwer=difficile, male; paar=paio, qualche; tage=giorni; mehr=più; spielen=giocare; vater=padre; fährt=guida, va; bus=autobus; mutter=madre; macht=fa; ausbildung=corso, formazione; krankenschwester=infermiera; lernt=impara, studia; büchern=libri; gegen=contro; stärkere=più forti; nervös=in ansia; lebt=vive; ihrem=suo; großvater=nonno; spiel=gioco; beigebracht=insegnato; geduldig=paziente; niemandem=nessuno; angst=paura; schnell=in fretta; müde=stanco; verteidigung=difesa; angriff=attacco; eröffnung=apertura; endspiel=finale; merken=accorgersi, segnare; andere=altro, altri; droht=minaccia; zieht=muove; chance=occasione, colpo; sehen=vedere; figur=pezzo; schlagen=mangiare (un pezzo); matt=matto; figuren=pezzi; bringen=portare; ersten=primi, primo; zügen=mosse; gut=bene, buono; wenige=pochi; energie=energia; lust=voglia; schule=scuola; dienstag=martedì; donnerstag=giovedì; samstag=sabato; läuft=va; schlecht=male; hausaufgaben=compiti; bleibt=resta; hause=(zu Hause) a casa; sonntag=domenica; geht=va; los=(si parte); fehler=errore; eben=poco fa; geübt=esercitato; leicht=facile; mittel=medio; übungspartie=partita di prova; freier=libero; nachmittag=pomeriggio; ruhe=riposo, calma; freunde=amici; besser=meglio; heft=quaderno; bisher=finora; gesehen=visto; zurück=indietro; stark=forte; sagen=dire; zahlen=numeri; partien=partite; übungen=esercizi; mal=volta, volte; richtig=giusto; turniere=tornei; zehn=dieci; meisten=(am meisten) di più; sechs=sei; sieben=sette; acht=otto; gelingen=riescono; letztes=ultima; leichten=facili; mittleren=medi; schweren=difficili; erste=primo; stunde=lezione, ora; dazu=su questo; gemeinsam=insieme; angesehene=guardato; frisch=fresco; diese=questa; bringt=porta, rende; leichte=facile, leggera; mittlere=medi; schwere=difficili; beide=tutte e due; male=volte; falsch=sbagliato; einmal=una volta; fußball=calcio; dunkel=buio; film=film; popcorn=popcorn; sofa=divano; radfahren=andare in bicicletta; fluss=fiume; klasse=classe; stunden=ore, lezioni; schlaf=sonno; nötig=necessario; park=parco; freunden=amici; schach=scacchi, scacco; gesprochen=parlato; eis=gelato; lange=lungo; weg=strada; geschichte=storia; seiten=pagine, parti; punischen=puniche; kriege=guerre; erklärt=spiegate; läufern=alfieri; aufsatz=tema; titel=titolo; ort=luogo; kenne=conosco; handelt=parla (di); klub=circolo; gleichungen=equazioni; gehen=andare; nummer=numero; englisch=inglese; laut=ad alta voce; gelesen=letto; verbessert=corregge, migliorato; selbst=da sé; erdkunde=geografia; flüsse=fiumi; quelle=sorgente; meer=mare; anderthalb=una e mezza; grammatik=grammatica; fertig=finito; wirklich=davvero; sitzt=è saputo, siede; schon=già; genau=proprio; richtige=giusto; maß=misura; geblieben=rimasto; moment=momento; überlegt=ci pensa; weiter=avanti; klubturnier=torneo del circolo; provinzmeisterschaft=campionato provinciale; regionalmeisterschaft=campionato regionale; nationale=nazionale; saal=sala; tische=tavoli; heizung=termosifone; klopft=batte; turnhalle=palestra; basketball-linien=linee da pallacanestro; unter=sotto; tischen=tavoli; hotel=albergo; bahnhof=stazione; punkte=punti; schafft=riesce a fare; schluss=fine; theater=teatro; tisch=tavolo; sieht=vede; großen=grande; leinwand=schermo; kommt=viene, arriva; runde=turno; gespielt=giocato; gegner=avversario; augen=occhi; weiß=sa, bianco; seite=parte; sehr=molto; starkes=forte; denkt=pensa; letzte=ultima; niederlage=sconfitta; schaut=guarda; große=grande; publikum=pubblico; wäre=sarebbe; lieber=più volentieri; ruhig=tranquillo; verloren=perso; ungeschützt=senza difesa; stand=stava; oft=spesso; drohung=minaccia; zweite=secondo; gewinnt=vince; selten=di rado; steht=sta; findet=trova; entscheidenden=decisiva; stehen=stanno, stehen bleiben: fermarsi; springer=cavallo; fast=quasi; letzten=ultime; niederlagen=sconfitte; zwölf=dodici; not=guai; kamen=sono arrivate; wenigen=pochi; gewonnene=vinte; remis=patta; ganzen=intero; turnier=torneo; gelassen=lasciato; durch=per, attraverso; gewonnen=vinto; dreißigsten=trentesima; plan=piano; offene=aperta; partie=partita; geschlossene=chiusa; tauschen=scambiare; tauscht=scambia; bauern=pedoni, pedone; zentrum=centro; behält=tiene; viele=molti; chancen=occasioni, colpi; beiden=tutti e due; geschlossen=chiuso; rochiert=arrocca; sobald=appena; früh=presto; sagst=dici; ziehst=muovi; schau=guarda; such=cerca; starken=forte; gibt=dà, (es gibt) c’è; atme=respira; jede=ogni; bessere=migliore; weniger=meno; besserer=migliore; beruhigt=calma; nerven=nervi; hilft=aiuta; achte=(achte auf) fai attenzione a; geht's=(los geht’s) si comincia; gemerkt=accorto, segnato; schneller=più veloce; ende=fine; schlägt=mangia; läufer=alfiere; turm=torre; dame=donna; schachmatt=scacco matto; patt=stallo; wurde=è stato; übersehen=sfuggito; verpasste=mancata; entwicklung=sviluppo; gedroht=minacciato; konnte=si poteva; gewinnen=vincere; setzen=mettere, (matt setzen) dare matto; züge=mosse; bleiben=restano; übrig=rimasti; anderer=un altro; gelbe=gialla; pfeil=freccia; höchstens=al massimo; außer=oltre a; königen=re; sonst=altrimenti; wollte=voleva; gab=(es gab) c’era; grüne=verde; gute=buona; rote=rossa; gespielte=giocata; nächste=prossima; diesem=questo; thema=argomento; hattest=avevi; während=durante; schnellen=veloce; ansehen=guardare; ruft=(ruft an) telefona a; schlafen=dormono; erster=primo; pokal=coppa; plastik=plastica; rückfahrt=viaggio di ritorno; arm=braccio; podest=podio; auto=macchina; spricht=parla; verlorene=persa; lief=è andata; erhofft=sperato; fragt=chiede; nächstes=(als Nächstes) dopo; braucht=ha bisogno di; mindestens=almeno; punkten=punti; arbeit=lavoro; jahres=dell’anno; region=regione; wurden=sono stati; september=settembre; geschrieben=scritto; brille=occhiali; ab=da, via; putzt=pulisce; zweimal=due volte; hand=mano; revanche=rivincita; nächsten=prossimo; italien=Italia; holt=prende, tira (fuori); reiseschach=scacchi da viaggio; heraus=fuori; zeig=mostra; gemacht=fatto; turnierpunkte=punti nei tornei; platzierung=posto in classifica; nationaler=nazionale; meistertitel=titolo di campione; vorbei=passato, finito; turnieruhr=orologio da torneo; schublade=cassetto; gehörte=era di; benutzt=usa; bekommt=riceve; benutzen=usare; jeder=ogni; uhr=orologio; schauen=guardare; erschrecken=spaventarsi; turniersieg=vittoria in torneo; aufheben=conservare; dieser=questo; mathearbeit=verifica di matematica; buch=libro; aufgemacht=aperto; zusammen=insieme; lernen=studiare; brüche=frazioni; versteht=capisce; schachfiguren=pezzi degli scacchi; vertrauen=fiducia; knapp=per poco; bestanden=promosso; unterschrieben=firmato; feiert=festeggia; mitschüler=compagno di classe; geburtstag=compleanno; selben=stesso; feier=festa; lassen=lasciare; kuchen=torta; halten=tenere; dreimal=tre volte; geschaut=guardato; video=filmato; testen=provare; schwäche=punto debole; finden=trovare; fünften=quinta; antwort=risposta; kaputt=rotto; probiert=prova; trotzdem=lo stesso; heimlich=di nascosto; schachbrett=scacchiera; rucksack=zaino; geholt=preso, tirato fuori; spazieren=(spazieren gehen) passeggiare; anderes=altro; reden=parlare; rückweg=via del ritorno; frage=domanda; geschlagen=mangiato (un pezzo); hätte=avesse; aufgabe=problema, compito; anfangen=cominciare; seufzt=sbuffa; vierte=quarto; kinder=bambini; kommen=vengono; erklären=spiegare; bitten=chiedere, pregare; langsamer=più lento; genauer=con più attenzione; hin=(hinschauen) guardare; trainiert=si allena; endspiele=finali; nebenan=accanto; schreien=urlano; internationale=internazionale; meisterin=maestra; spielt=gioca; zwanzig=venti; gleichzeitig=nello stesso tempo; frei=libero; anmelden=iscrivere; einunddreißigsten=trentunesima; zeigt=mostra; zuschauen=stare a guardare; aufgeschrieben=scritto; lesen=leggere; schnupfen=raffreddore; bisschen=un po’; fieber=febbre; ganze=intera; bett=letto; wachen=svegli; telefon=telefono; könig=re; e6=(casella); niesen=starnuto; e7=(casella); edoardos=di Edoardo; erzählen=raccontano; überall=dappertutto; glück=fortuna; antworten=rispondere; satz=frase; rot=rosso; ihnen=loro; entschuldigen=(sich entschuldigen) chiedono scusa; gern=volentieri; boden=pavimento; livias=di Livia; holz=legno; feld=casella; schief=storto; keiner=nessuno; aufhören=smettere; schiefe=storta; h1=(casella); stellt=mette; fehlt=manca; ninas=di Nina; abende=sere; hilfe=aiuto; helfen=aiutare; mehl=farina; haar=capelli; brötchen=panini; lösung=soluzione; onkel=zio; hingehen=andarci; samirs=di Samir; nachtschicht=turno di notte; samstags=il sabato; abholen=andare a prendere; brett=scacchiera; machen=fare; anatomie=anatomia; still=silenzioso; spielzeugladen=negozio di giocattoli; spendiert=offre; t-shirts=magliette; dafür=in cambio; soll=deve; schaufenster=vetrina; sitzen=sedere; annehmen=accettare; vierzig=quaranta; vorbeikommen=passano di qui; achtunddreißig=trentotto; danke=grazie; alten=vecchie; neuen=nuove; orange=arancioni; zeugnis=pagella; notizen=appunti; note=voto; schlechte=brutto; dabei=fra questi; plant=decidete; wann=quando; fragen=chiedere; einziges=solo; wort=parola; gesagt=detta; edoardo=Edoardo; aus=da, di, fuori`,
  ru: N(1) + `ход=mossa; ходом=mossa; шахматный=di scacchi; клуб=circolo; пришли=sono arrivati; талантливых=di talento; ребёнка=bambini, ragazzi; президент=presidente; клуба=circolo; просит=chiede; тренировать=allenare; одного=uno; них=loro; целый=intero; до=fino a, prima di; чемпионата=campionato; страны=paese, nazione; кого=chi; выберешь=sceglierai; выбор=scelta; ходит=muove, va; родителей=genitori; пекарня=forno; площади=piazza; атакует=attacca; проигрывает=perde; очень=molto; расстраивается=ci resta male; несколько=alcuni; дней=giorni; хочет=vuole; играть=giocare; отец=padre; водит=guida; автобус=autobus; мать=madre; учится=studia, impara; медсестру=infermiera; изучает=studia; книгам=libri; противник=avversario; сильнее=più forte; нервничает=si agita; живёт=vive; дедушкой=nonno; который=che, il quale; научил=ha insegnato; терпеливая=paziente; никого=nessuno; боится=ha paura; быстро=in fretta; устаёт=si stanca; защита=difesa; атака=attacco; дебют=apertura; эндшпиль=finale (di partita); заметить=accorgersi; грозит=minaccia; прежде=prima; сделать=fare; увидеть=vedere; удар=colpo; есть=c’è; взять=prendere; фигуру=pezzo; поставить=mettere, (мат) dare matto; мат=matto; вывести=portare fuori; фигуры=pezzi; первые=prime; ходы=mosse; хорошо=bene; фигур=pezzi; осталось=sono rimasti; мало=poco; силы=forze, energia; желание=voglia; школа=scuola; вторник=martedì; четверг=giovedì; суббота=sabato; школе=scuola; дела=le cose, gli affari; идут=vanno; плохо=male; готовые=finiti; уроки=compiti; сидит=sta (seduto); дома=a casa; через=fra, dopo; начало=inizio; воскресенье=domenica; занимались=si è fatta lezione; вашей=vostro; ошибки=errore, errori; лёгкие=facili; средние=medi; трудные=difficili; учебная=di prova; партия=partita; свободный=libero; день=giorno, giornata; отдых=riposo; друзья=amici; лучше=meglio; тетрадь=quaderno; видишь=vedi; назад=indietro; играет=gioca; цифры=numeri; скажут=diranno; партии=partite, partita; упражнения=esercizi; партиях=partite; правильно=giusto; пока=per ora; ничего=niente; турниры=tornei; место=posto, luogo; десять=dieci; упражнений=esercizi; больше=di più, più; всего=di tutto, (больше всего) di più; пользы=utilità; правильных=giusti; шесть=sei; семь=sette; восемь=otto; решить=risolvere; слишком=troppo; прошлый=scorso; раз=volta; первый=primo; урок=lezione; эту=questa; тему=argomento, tema; ошибку=errore; разобрали=avete analizzato; недавно=da poco; даст=darà; оба=tutte e due; раза=volte; футбол=calcio; темноты=buio; фильм=film; попкорн=popcorn; даже=anche, perfino; диване=divano; велосипеде=bicicletta; вдоль=lungo; реки=fiume, fiumi; двумя=due; одноклассниками=compagni di classe; часа=ore; сна=sonno; нужно=bisogna, serve; парке=parco; друзьями=amici; эта=questo; отмечена=segnato; правильные=giusti; говорил=parlava; шахматах=scacchi; мороженое=gelato; длинная=lunga; дорога=strada; домой=verso casa; история=storia; страниц=pagine; древний=antica; рим=Roma; войны=guerre; объясняем=spieghiamo; слонах=alfieri; сочинение=tema (di scuola); страницы=pagine; тема=argomento, tema; которое=che, il quale; знаю=conosco; клубе=circolo; уравнения=equazioni; решились=sono risolte; кроме=tranne, oltre a; шестого=sesta; английский=inglese; вслух=ad alta voce; исправляет=corregge; ошибается=sbaglia; география=geografia; начала=inizio; моря=mare; полтора=uno e mezzo; грамматики=grammatica; закончили=finito; правда=davvero; легко=facile; понятно=chiaro; трудно=difficile; кое-что=qualcosa; голове=testa; думает=pensa; дальше=avanti; турнир=torneo; чемпионат=campionato; провинции=provincia; области=regione; знакомый=conosciuto, di sempre; зал=sala; столов=tavoli; стучит=batte; батарея=termosifone; спортивный=(спортивный зал) palestra; школы=scuola; под=sotto; столами=tavoli; линии=linee; для=per; баскетбола=pallacanestro; гостиница=albergo; около=vicino a; вокзала=stazione; наберёт=raccoglierà; очка=punti; идёт=va; театр=teatro; первым=primo; столом=tavolo; показывают=si mostrano; большом=grande; экране=schermo; конец=fine; очки=punti; тур=turno; сыгран=giocato; глаза=occhi; усталые=stanchi; знает=sa; напротив=di fronte; сильный=forte; последнем=ultima; поражении=sconfitta; смотрит=guarda; большой=grande; экран=schermo; зрителей=pubblico; волнуется=è in ansia; известно=si sa; проиграл=ha perso; проиграла=ha perso; четырёх=quattro; оставил=ha lasciato; оставила=ha lasciato; защиты=difesa; часто=spesso; видит=vede; угрозу=minaccia; мог=poteva; могла=poteva; хода=mosse, mossa; увидел=ha visto; увидела=ha visto; второй=secondo; редко=di rado; выигрывает=vince; стоит=sta; находит=trova; десяти=dieci; ходов=mosse; кони=cavalli; почти=quasi; последних=ultime; поражения=sconfitte; проблемы=guai; двенадцати=dodici; эндшпиле=finale (di partita); выигранные=vinte; кончаются=finiscono; вничью=in parità; весь=tutto; разу=(ни разу) neanche una volta; выиграл=ha vinto; выиграла=ha vinto; матом=di matto; тридцатого=trentesima; план=piano; открытая=aperta; игра=gioco; закрытая=chiusa; менять=scambiare; меняем=scambiamo; пешки=pedoni; центре=centro; оставляем=lasciamo; много=molti; ударов=colpi; обеих=tutte e due; сторон=parti; центр=centro; закрыт=chiuso; король=re; безопасном=sicuro; месте=posto; долгая=lunga; можно=si può; начинается=comincia; рано=presto; твои=tue; последние=ultime; слова=parole; сначала=prima; посмотри=guarda; потом=poi; ходи=muovi; ищи=cerca; дыши=respira; обычная=come le altre; чуть=un po’; слабее=più debole; помогает=aiuta; волнение=ansia; меняет=cambia; смотри=guarda; начинаем=cominciamo; ошибка=errore; отмечено=segnato; быстрее=più veloce; концу=fine; спокойно=con calma; белыми=con i bianchi; даёт=dà; шах=scacco; берёт=prende; пешку=pedone; коня=cavallo; слона=alfiere; ладью=torre; ферзя=donna (pezzo); побеждает=vince; сдаётся=abbandona; пат=stallo; ничья=patta; замечено=notato; угроза=minaccia; противника=avversario; пропущенный=mancato; развитие=sviluppo; чем-то=con qualcosa; грозил=minacciava; заметил=si è accorto; заметила=si è accorta; выиграть=vincere; стоят=stanno; правильный=giusto; другой=altro; жёлтая=gialla; стрелка=freccia; сыграл=ha giocato; сыграла=ha giocato; королей=re; пешек=pedoni; иначе=altrimenti; хотел=voleva; что-то=qualcosa; верно=giusto; ответ=risposta; зелёная=verde; хороший=buono; красная=rossa; следующий=prossimo; время=tempo; польза=utilità; едет=va (con un mezzo); звонит=telefona; всему=a tutto; клубу=circolo; тем=a quelli; спит=dorme; первое=primo; кубок=coppa; пластика=plastica; держит=tiene; руках=mani, braccia; всю=tutta; дорогу=strada; первой=prima; тройке=terzetto, primi tre; машине=macchina; говорят=parlano; об=di; одной=una; проигранной=persa; хотелось=si voleva; минимум=almeno; поехать=andare; продолжаем=continuiamo; работу=lavoro; года=anno; нужны=servono; набрали=raccolto; поедут=andranno; другие=altri; сентябре=settembre; приходит=arriva; раньше=prima; всех=di tutti; имя=nome; написано=scritto; ошибок=errori; снимает=toglie; протирает=pulisce; лучших=migliori; стране=paese, nazione; жмёт=stringe; руку=mano; предлагает=propone; сыграть=giocare; италии=Italia; поезде=treno; достаёт=tira fuori; маленькие=piccoli; шахматы=scacchi; покажи=mostra; ошибался=ho sbagliato; ошибалась=ho sbagliato; конце=fine; турнирах=tornei; последнее=ultimo; таблице=classifica; финал=finale; закончился=è finito; ящика=cassetto; старые=vecchi; турнирные=da torneo; часы=orologio; мои=miei; отдам=darò; тому=a quello; ими=con essi; пользоваться=usare; ними=essi, loro; каждую=ogni; партию=partita; смотреть=guardare; страха=paura; оставить=lasciare; победы=vittoria; турнире=torneo; каждый=ogni; проходит=passa; мимо=davanti a, accanto a; контрольная=verifica; математике=matematica; открывал=ha aperto; открывала=ha aperto; учебник=libro di scuola; заниматься=studiare, fare lezione; вместе=insieme; дроби=frazioni; понять=capire; доверие=fiducia; чуть-чуть=pochissimo; хватило=è bastato; подписала=ha firmato; сказала=ha detto; субботу=sabato; одноклассника=compagno di classe; рождения=(день рождения) compleanno; пусть=che…, lasciare che; праздник=festa; приносит=porta; торт=torta; провести=tenere, fare; смотрел=ha guardato; смотрела=ha guardato; видео=filmato; про=su, di; попробовать=provare; найти=trovare; слабое=debole; пятой=quinta; помощи=aiuto; ломает=rompe, rovina; сказать=dire; равно=(всё равно) lo stesso; пробует=prova; тайно=di nascosto; против=contro; достал=ha tirato fuori; достала=ha tirato fuori; доску=scacchiera; рюкзака=zaino; хочу=voglio; погулять=passeggiare; поговорить=parlare; другом=altro; обратном=di ritorno; пути=strada; вопрос=domanda; взял=avesse preso; конём=con il cavallo; начать=cominciare; лёгкой=facile; задачи=problema; первую=primo; решает=risolve; интереса=interesse; четвёртую=quarto; сама=da sola; детей=bambini; объяснить=spiegare; конь=cavallo; объяснит=spiegherà; объясняет=spiega; другим=agli altri; медленнее=più piano; тренируется=si allena; час=ora; эндшпиля=finale (di partita); рядом=accanto; кричат=urlano; приехала=è arrivata; известная=famosa; шахматистка=giocatrice di scacchi; сразу=insieme, subito; двадцатью=venti; людьми=persone; одно=uno; сыграет=giocherà; проигрыш=sconfitta; тридцать=trenta; первом=prima; ходу=mossa; останавливается=si ferma; показывает=mostra; пойти=andare; посмотреть=guardare; тетрадью=quaderno; записано=scritte; двадцать=venti; партий=partite; прочитать=leggere; насморк=raffreddore; небольшая=leggera; температура=febbre; отдыхать=riposare; дня=giorni; постели=letto; возвращается=torna; глазах=occhi; сил=energia; лёгкий=leggero; телефону=telefono; e6=(casella); апчхи=(starnuto); e7=(casella); родители=genitori; всем=a tutti; рассказывают=raccontano; случайно=per caso; ответить=rispondere; доске=scacchiera; записал=ha scritto; записала=ha scritto; фразу=frase; красным=in rosso; извиняются=chiedono scusa; желания=voglia; пол=pavimento; дедушка=nonno; ливии=di Livia; пришёл=è venuto; деревянной=di legno; доской=scacchiera; клетка=casella; кривая=storta; останавливаться=fermarsi; h1=(casella); ставит=mette; туда=là; пекарне=forno; хватает=basta, (не хватает) manca; человека=persona; нины=di Nina; просят=chiedono; вечера=sere; поможет=aiuterà; волосах=capelli; мука=farina; булочек=panini; попросить=chiedere; другое=altra; решение=soluzione; дядя=zio; хотела=voleva; самира=di Samir; работает=lavora; мальчика=ragazzino; некому=non c’è nessuno che possa; привезти=portare; заехать=passare a prendere; повторяем=ripassiamo; доски=scacchiera; него=lui; учит=studia; анатомию=anatomia; тихо=silenzio; магазин=negozio; игрушек=giocattoli; дарит=regala; футболки=magliette; должен=deve; должна=deve; сидеть=stare seduto; витрине=vetrina; согласиться=accettare; сорок=quaranta; прохожими=chi passa; побед=vittorie; спасибо=grazie; старых=vecchie; футболках=magliette; новые=nuove; оранжевые=arancioni; школьные=di scuola; оценки=voti; оценку=voto; плохая=brutto; оценка=voto; решаем=decidiamo; исправить=correggere; спросить=chiedere; нормально=tutto bene; слово=parola; из=di, da; свою=sua; или=o; так=così`,
  zh: N(2) + `步=passo, mossa; 国际象棋=scacchi|guójì xiàngqí; 俱乐部=circolo; 天赋=talento; 主席=presidente; 教=insegnare|jiāo; 其中=fra questi; 一直=sempre, fino; 全国=nazionale; 比赛=partita, torneo; 选=scegliere; 岁=anni (d’età); 轮到=tocca a; 父母=genitori; 广场=piazza; 开=aprire, guidare; 面包店=forno|miànbāodiàn; 进攻=attacco; 输=perdere; 难过=triste; 好几=parecchi; 下棋=giocare a scacchi|xiàqí; 爸爸=papà; 公共汽车=autobus|gōnggòng qìchē; 妈妈=mamma; 学=studiare; 当=fare il (lavoro); 护士=infermiera; 对手=avversario; 比=in confronto a, giocare contro; 强=forte; 紧张=in ansia; 爷爷=nonno; 住=abitare; 耐心=pazienza; 怕=avere paura; 快=presto, veloce; 累=stanco; 防守=difesa; 开局=apertura; 残局=finale (di partita); 棋=scacchi, mossa|qí; 以前=prima; 先=prima; 看出=accorgersi; 机会=occasione; 吃=mangiare; 子=pezzo|zǐ; 或者=oppure; 将死=scacco matto|jiāngsǐ; 开始=cominciare; 几=alcuni; 点儿=un po’|diǎnr; 出来=fuori; 剩下=restare; 少=poco; 体力=energia; 兴趣=voglia, interesse; 学习=studio; 星期二=martedì|xīngqī'èr; 星期四=giovedì|xīngqīsì; 星期六=sabato|xīngqīliù; 第=(numero d’ordine); 周=settimana; 一共=in tutto; 家里=in casa; 作业=compiti; 完=finire; 星期天=domenica; 错误=errore; 练习=esercizio, allenarsi; 题=esercizio, problema; 容易=facile; 中等=medio; 难=difficile; 休息=riposo; 下午=pomeriggio; 朋友=amico; 变=diventare; 本子=quaderno; 看到=vedere; 返回=indietro; 数字=numero; 告诉=dire, raccontare; 次=volta; 中=su, dentro; 分=punto; 名=posto (in classifica); 道=(classificatore); 八=otto; 说明=vuol dire; 上次=l’ultima volta; 这个=questo; 内容=argomento; 第一=primo; 课=lezione; 记得=ricordare; 清楚=chiaro; 节=(classificatore: lezioni); 效果=effetto; 踢=calciare; 足球=calcio; 黑=buio; 电影=film; 沙发=divano; 爆米花=popcorn; 同学=compagno di classe; 河=fiume; 边=riva, lato; 骑=andare (in bicicletta); 自行车=bicicletta; 睡=dormire; 小时=ora; 需要=avere bisogno; 公园=parco; 事=cosa, faccenda; 冰淇淋=gelato|bīngqílín; 远=lontano, lungo; 路=strada; 历史=storia; 页=pagina; 用=usare; 棋子=pezzo degli scacchi; 解释=spiegare; 古=antico; 罗马=Roma|Luómǎ; 战争=guerra; 作文=tema; 题目=titolo; 熟悉=conoscere bene; 地方=luogo; 数学=matematica; 除了=tranne; 第六=sesto; 大声=ad alta voce; 读=leggere; 英语=inglese|Yīngyǔ; 旁边=accanto; 改=correggere; 错=sbagliato; 地理=geografia; 半=mezzo; 语法=grammatica; 这些=questi; 难度=difficoltà; 正=proprio; 合适=adatto; 有点儿=un po’; 学到=imparare; 继续=continuare; 全市=di tutta la città; 全省=di tutta la regione; 房间=stanza; 桌子=tavolo; 暖气=termosifone; 响=fare rumore; 中学=scuola media; 体育馆=palestra; 下面=sotto; 篮球=pallacanestro; 场=campo, (classificatore: partite); 线=linea; 火车站=stazione; 附近=vicino; 宾馆=albergo; 剧院=teatro; 桌=tavolo|zhuō; 出现=apparire; 屏幕=schermo; 结束=finire; 轮=turno; 眼睛=occhi; 知道=sapere; 非常=molto; 看着=guardare; 观众=pubblico; 其实=in realtà; 留=restare; 保护=difendere; 常常=spesso; 看见=vedere; 危险=pericolo; 第二=secondo; 赢=vincere; 找=cercare; 最后=ultimo; 马=cavallo; 差不多=quasi; 原来=di prima; 最近=di recente; 十二=dodici; 麻烦=guaio; 本来=in partenza; 成=diventare; 平局=patta; 整=intero; 忘=dimenticare; 三十=trenta; 计划=piano; 打开=aprire; 中间=centro; 关上=chiudere; 换=scambiare; 兵=pedone; 留下=tenere; 别=altro, non (fare); 王=re|wáng; 放=mettere; 安全=sicuro; 时间=tempo; 长=lungo; 每=ogni; 一样=uguale; 变化=cambiamento; 小心=attenzione; 记=segnare; 下来=giù, (fissare); 结果=risultato; 慢=lento; 拿=prendere, avere; 白=bianco; 将军=dare scacco; 象=alfiere|xiàng; 车=torre (pezzo), macchina; 后=donna (pezzo), dopo; 放弃=abbandonare; 威胁=minaccia; 发现=accorgersi; 走法=mossa; 另=un altro; 黄色=giallo; 答案=risposta; 绿色=verde; 红色=rosso; 刚才=poco fa; 下次=la prossima volta; 马上=subito; 再=di nuovo; 遍=volta; 参加=partecipare; 给=dare, a; 打=fare (una telefonata); 电话=telefono; 睡觉=dormire; 奖杯=coppa; 塑料=plastica; 拿着=tenere in mano; 前=primi, davanti; 大家=tutti; 希望=sperare; 那么=così; 窗=finestra; 外=fuori; 后来=poi; 至少=almeno; 才=solo allora; 别人=gli altri; 九月=settembre; 名字=nome; 眼镜=occhiali; 擦=pulire; 握手=stringersi la mano; 明年=l’anno prossimo; 意大利=Italia|Yìdàlì; 火车=treno; 出=fuori; 棋盘=scacchiera|qípán; 得分=punteggio; 名次=posto in classifica; 过去=passato; 旧=vecchio; 钟=orologio; 学会=imparare; 害怕=avere paura; 等=aspettare; 考试=esame, verifica; 讲=spiegare; 懂=capire; 相信=fidarsi; 应该=dovrebbe; 问题=problema; 差=mancare, scarso; 通过=superare (un esame); 签=firmare; 生日=compleanno; 正好=proprio; 上课=fare lezione; 让=lasciare, far fare; 回来=tornare; 带=portare; 蛋糕=torta; 还是=comunque, ancora; 视频=filmato; 里面=dentro; 试试=provare; 第五=quinto; 找到=trovare; 办法=modo; 书包=zaino; 散步=passeggiata; 聊=chiacchierare; 问=chiedere; 高兴=contento; 第四=quarto; 叫=gridare; 位=(classificatore: persone); 国际=internazionale; 大师=maestro; 城市=città; 同时=nello stesso tempo; 二十=venti; 位子=posto; 报名=iscrivere; 三十一=trentuno; 停=fermarsi; 带着=portando; 感冒=raffreddore; 发烧=avere la febbre; 床=letto; 躺=stare a letto; 精神=energia, vivacità; 轻松=leggero; e6=(casella); 阿嚏=etciù|ātì; e7=(casella); 跟=con, a; 运气=fortuna; 回答=rispondere; 谈谈=parlare; 对不起=scusa; 愿意=volere, essere disposto; 低着=tenere basso; 头=testa; 木=di legno|mù; 格子=casella; 直=dritto; h1=(casella); 帮=aiutare; 忙=(帮忙) aiuto; 帮忙=aiutare; 头发=capelli; 面粉=farina; 面包=pane, panino; 叔叔=zio; 上班=lavorare; 送=accompagnare, regalare; 接=andare a prendere; 复习=ripassare; 嘴=bocca; 同=stesso; 医学=medicina; 安静=silenzioso; 玩具=giocattolo; 店=negozio; 新=nuovo; 衣服=vestiti; 坐=sedere; 同意=accettare; 路过=passare di lì; 四十=quaranta; 三十八=trentotto; 穿=indossare; 橙色=arancione|chéngsè; 学校=scuola; 成绩=voti; 考=fare l’esame; 决定=decidere; 补=recuperare; 怎么样=come; 行=andare bene|xíng; 得=ottenere, (come); 过=(esperienza), festeggiare; 门=materia; 会=saper fare, (futuro), festa; 上=su, sopra`,
};
