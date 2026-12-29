// Le parole giapponesi della storia: ideogrammi, kana, lettura, significato nelle cinque lingue. Tre per lezione.
export const PAROLE = `学校 がっこう gakkō scuola|school|Schule|школа|学校
先生 せんせい sensei insegnante|teacher|Lehrer|учитель|老师
友達 ともだち tomodachi amico|friend|Freund|друг|朋友
駅 えき eki stazione|station|Bahnhof|станция|车站
本 ほん hon libro|book|Buch|книга|书
川 かわ kawa fiume|river|Fluss|река|河
山 やま yama montagna|mountain|Berg|гора|山
海 うみ umi mare|sea|Meer|море|海
魚 さかな sakana pesce|fish|Fisch|рыба|鱼
犬 いぬ inu cane|dog|Hund|собака|狗
猫 ねこ neko gatto|cat|Katze|кошка|猫
水 みず mizu acqua|water|Wasser|вода|水
朝 あさ asa mattina|morning|Morgen|утро|早上
夜 よる yoru notte|night|Nacht|ночь|夜晚
空 そら sora cielo|sky|Himmel|небо|天空
雨 あめ ame pioggia|rain|Regen|дождь|雨
花 はな hana fiore|flower|Blume|цветок|花
桜 さくら sakura ciliegio|cherry tree|Kirschbaum|сакура|樱花
町 まち machi cittadina|town|Stadt|город|城镇
道 みち michi strada|road|Weg|дорога|路
橋 はし hashi ponte|bridge|Brücke|мост|桥
手紙 てがみ tegami lettera|letter|Brief|письмо|信
電車 でんしゃ densha treno|train|Zug|поезд|电车
切符 きっぷ kippu biglietto|ticket|Fahrkarte|билет|车票
祭り まつり matsuri festa|festival|Fest|праздник|节日
花火 はなび hanabi fuochi d’artificio|fireworks|Feuerwerk|салют|烟花
夏 なつ natsu estate|summer|Sommer|лето|夏天
秋 あき aki autunno|autumn|Herbst|осень|秋天
冬 ふゆ fuyu inverno|winter|Winter|зима|冬天
春 はる haru primavera|spring|Frühling|весна|春天
雪 ゆき yuki neve|snow|Schnee|снег|雪
店 みせ mise negozio|shop|Laden|магазин|商店
薬 くすり kusuri medicina|medicine|Medizin|лекарство|药
弓 ゆみ yumi arco|bow|Bogen|лук|弓
筆 ふで fude pennello|brush|Pinsel|кисть|毛笔
写真 しゃしん shashin fotografia|photograph|Foto|фотография|照片
声 こえ koe voce|voice|Stimme|голос|声音
手 て te mano|hand|Hand|рука|手
足 あし ashi piede, gamba|foot, leg|Fuß, Bein|нога|脚
心 こころ kokoro cuore, animo|heart, mind|Herz|сердце|心
夢 ゆめ yume sogno|dream|Traum|мечта|梦想
光 ひかり hikari luce|light|Licht|свет|光
風 かぜ kaze vento|wind|Wind|ветер|风
月 つき tsuki luna|moon|Mond|луна|月亮
星 ほし hoshi stella|star|Stern|звезда|星星
約束 やくそく yakusoku promessa|promise|Versprechen|обещание|约定
旅行 りょこう ryokō viaggio|journey|Reise|путешествие|旅行
京都 きょうと Kyōto Kyoto|Kyoto|Kyoto|Киото|京都
神社 じんじゃ jinja santuario|shrine|Schrein|храм|神社
絵 え e disegno|picture|Bild|рисунок|画
紙 かみ kami carta|paper|Papier|бумага|纸
家族 かぞく kazoku famiglia|family|Familie|семья|家人
今日 きょう kyō oggi|today|heute|сегодня|今天
明日 あした ashita domani|tomorrow|morgen|завтра|明天
時間 じかん jikan tempo|time|Zeit|время|时间
試合 しあい shiai partita|match|Spiel|матч|比赛
練習 れんしゅう renshū allenamento|practice|Übung|тренировка|练习
仕事 しごと shigoto lavoro|work|Arbeit|работа|工作
世界 せかい sekai mondo|world|Welt|мир|世界
未来 みらい mirai futuro|future|Zukunft|будущее|未来
思い出 おもいで omoide ricordo|memory|Erinnerung|воспоминание|回忆
門 もん mon cancello|gate|Tor|ворота|大门
卒業 そつぎょう sotsugyō diploma|graduation|Schulabschluss|выпуск|毕业`.split('\n').map(r => { const m = /^(\S+(?: り)?) (\S+) (\S+) (.+)$/.exec(r), [it, en, de, ru, zh] = m[4].split('|'); return { k: m[1], y: m[2], r: m[3], s: { it, en, de, ru, zh } }; });
