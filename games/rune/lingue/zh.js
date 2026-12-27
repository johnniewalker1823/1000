// Cinese HSK 3.0 livello 4, parole separate da spazi: chiave e frase, come in testi.js. Dopo ogni modifica: node tests/lingue.mjs rune
export default `
r.fuoco 火
r.acqua 水
r.aria 风
r.pietra 石头
r.luce 光
r.radice 树根
r.suono 声音
r.togli 拿走
r.spingi 推
r.attira 拉
r.ferma 停住
r.specchio 镜子
r.rompi 打破
r.raggio 直线
r.muro 墙
r.cerchio 圆
r.pioggia 雨
r.passaggio 通道
r.grande 大
r.lungo 长时间
r.dopo 晚点儿
r.due 两 次
q.fuoco 带来 热 ： 能 点火 ， 能 化 冰 ， 能 把 水 烧开 。
q.acqua 带来 水 ： 水 往 下 流 ， 能 灭 火 ， 也 能 把 轻 的 东西 带 上来 。
q.aria 带来 风 ： 风 能 吹动 轻 的 东西 ， 也 能 带走 火 。
q.pietra 带来 一 块 大 石头 。 它 也 管 铁 和 宝石 ： 所有 重 的 东西 。
q.luce 带来 光 。 它 也 管 玻璃 和 灯 。
q.radice 让 树枝 从 硬 的 东西 上 长 出来 。 它 也 管 木头 。
q.suono 送出 声音 ： 能 让 钟 响 ， 声音 很 大 的 时候 能 打破 玻璃 。
q.togli 拿走 后面 写 的 东西 ： 没有 火 就 很 冷 ， 没有 石头 就 没有 重量 。
q.spingi 把 后面 写 的 东西 推开 ， 方向 是 你 手指 走 的 方向 。
q.attira 把 后面 写 的 东西 叫 到 你 点 的 地方 。
q.ferma 让 后面 写 的 东西 停 一会儿 ， 在 空中 也 可以 。
q.specchio 到 这里 的 东西 ， 会 往 你 手指 走 的 方向 离开 。
q.rompi 打破 后面 写 的 东西 。 山 的 石头 打不破 。
q.raggio 魔法 从 你 的 手 开始 ， 直 着 走 到 你 点 的 地方 。
q.muro 魔法 变成 一 条 线 ， 跟 着 你 的 手指 走 。
q.cerchio 魔法 从 这个 点 向 周围 走 。
q.pioggia 魔法 从 上面 落 下来 。
q.passaggio 连接 两 个 点 ： 东西 从 第一 个 进去 ， 从 第二 个 出来 。
q.grande 更 大 ， 更 强 。
q.lungo 时间 是 平时 的 三 倍 。
q.dopo 等 三 秒 ， 然后 开始 。
q.due 先 来 一 次 ， 很快 再 来 一 次 。
n.cosa 东西
n.azione 动作
n.forma 样子
n.misura 大小
u.avanti 继续
u.libro 书
u.stanze 房间
u.lab 实验室
u.nuove 新 房间
u.anno 第 <n> 年
u.lezione 课 ： <a>
u.stanza 房间 ： <a>
u.esame 考试 ： <a>
u.sera 晚上
u.scena 继续 讲 故事
u.capito 明白 了
u.ancora 再 来 一 个 房间
u.altromodo 找 别的 办法
u.lascia 以后 再 做
u.scrivi 帮 我 写 符文
u.piu 再 帮 我 一下
u.finito 结束
u.incantesimi 魔法
u.modi 找到 的 办法 ： <n>
u.modie 找到 的 办法 ： <n> / <m>
u.resta 魔法 ： <n>
u.livello 第 <n> 级
u.rivedi 再 过 一 次 最后 的 夜晚
u.nessuno 你 做 出来 的 事情 ， 书 会 自己 写 下来 。
u.salta 我 以后 再 画
h.1 在 纸 上 一 个 一 个 地 画 符文 ， 手指 别 离开 纸 。 慢慢 画 ： 时间 会 等 你 。
h.2 然后 点 房间 里 你 想 用 魔法 的 地方 。 手指 拉 一下 ， 可以 选择 方向 。
h.3 符文 可以 放 在 一起 。 只 写 东西 ， 它 就 出现 ； 动作 会 改变 它 ； 样子 说明 在 哪儿 。
h.4 房间 有 自己 的 规则 ： 火 会 走 ， 水 往 下 流 ， 风 能 过 的 地方 就 过 。
h.5 答案 不 只 一 个 。 每 个 房间 最少 有 三 种 办法 。
l.guarda 先 看 这个 符号 ， 再 用 手指 跟 着 画 。
l.solo 现在 自己 在 白 纸 上 画 。
l.prova 试试 吧 ： 点 房间 里 的 一 个 地方 。
l.bene 很 好 。 这个 符文 已经 在 你 的 书 里 了 。
e.simile 有点儿 像 ： <a> 。
e.quale 是 哪 一 个 ？
e.piccola 符号 太 小 了 。 请 用 整 张 纸 。
e.aperta 最后 要 回到 开始 的 地方 。
e.manca 符号 少 了 一 部分 。
e.troppo 多 画 了 一 圈 。
e.storta 符号 的 方向 不 对 。
e.stretta 符号 太 宽 、 太 低 了 。
e.larga 符号 太 高 、 太 窄 了 。
e.spigoli 角 要 画 清楚 。
e.inizio 看看 开始 的 地方 ， 是 红 的 。
e.mezzo 看看 中间 的 地方 ， 是 红 的 。
e.fine 看看 最后 的 地方 ， 是 红 的 。
e.ignota 这个 符文 你 还 不 认识 。
e.nonvede 从 你 这儿 看不见 那个 地方 。
e.due 用 通道 的 时候 ， 先 点 第一 个 地方 ， 再 拉 到 第二 个 。
e.vuoto 只 有 样子 或者 大小 不 够 ， 还 要 东西 或者 动作 。
e.pieno 一 张 纸 只 能 写 五 个 符文 。
e.finiti 魔法 用完 了 。 重新 开始 吧 ， 学到 的 不 会 丢 。
e.persa 要 保护 的 东西 坏 了 。 从头 开始 。
e.uguale 这个 办法 用过 了 。 考试 要 另 一 个 办法 。
e.vinta 房间 成功 了 ！
e.vintae 又 一 个 办法 ！ 还 要 ： <n> 。
g.B 点 着 火盆 。
g.Q 把 光 送到 水晶 那儿 。
g.N 让 钟 响 起来 。
g.R 让 轮子 转 起来 。
g.V 让 花 开 。
g._ 在 铁板 上 放 重 的 东西 。
g.U 把 宝石 放进 篮子 里 。
g.X 给 狐狸 小灰 打开 一 条 路 。
g.T 把 水池 装满 。
g.S 灭掉 所有 的 火 。
g.Y 石头 眼睛 只 在 黑暗 里 开门 。
g.fine 奈瓦拉 以后 怎么样 ， 由 你 决定 。
k.B 火盆 只 要 够 热 就 会 着 ， 热 从 哪儿 来 都 行 。 旁边 有 火 也 可以 。
k.Q 水晶 要 光 ： 魔法 、 灯 ， 或者 旁边 的 火 。
k.N 声音 、 大 风 ， 或者 有 东西 碰到 它 ， 钟 都 会 响 。
k.R 风 、 落 下来 的 水 ， 或者 掉 在 上面 的 东西 ， 都 能 让 轮子 转 。
k.V 花 要 水 或者 光 。 能 让 东西 长大 的 符文 也 行 。
k._ 重要 的 是 重量 ： 大 石头 一 块 就 够 ， 箱子 要 两 个 。
k.U 宝石 很 重 ： 它 听 石头 的 话 ， 在 冰 上 会 滑 ， 下面 没有 东西 就 会 掉 。
k.X 小灰 能 上 小 台阶 ， 能 跳过 窄 的 洞 ， 能 爬 树枝 和 箱子 。 它 不 会 游泳 。
k.T 水 可以 从 符文 来 ， 从 高 的 水池 来 ， 或者 从 冰 来 。
k.S 有 水 、 很 冷 ， 或者 没有 空气 ， 火 就 会 灭 。
c.rune 按 顺序 试试 这些 符文 。
c.dove 点 金色 的 地方 。 房间 会 从头 开始 。
a.tilde 蒂尔达 给 你 一 个 箱子 ： 点 你 想 放 的 地方 。
a.corin 科林 比 你 会 算 ： 你 多 了 两 个 魔法 。
a.selva 塞尔瓦 拿 着 你 的 手 ： 下 一 个 符号 会 特别 强 。
f.acceso 有 东西 着火 了 。
f.spento 有 一 个 火 灭 了 。
f.gelo 水 变成 了 冰 。
f.disgelo 冰 化 了 。
f.vapore 水 变成 了 气 。
f.rotto 有 东西 破 了 。
f.crepa 热 的 石头 遇到 冷 ， 破 了 。
f.suona 钟 响 了 。
f.cresce 长 出 了 树枝 。
f.appiglio 树枝 要 从 硬 的 东西 上 开始 长 。
f.secca 植物 干 了 。
f.mosso 有 东西 动 了 。
f.lieve 有 东西 没有 重量 了 。
f.fermo 有 东西 停 在 了 原来 的 地方 。
f.specchio 有 东西 回头 走 了 。
f.passa 两 个 点 连接 起来 了 。
f.scorre 水 换 了 一 条 路 。
f.fiammata 火 跑 到 了 很 远 的 地方 。
f.cenere 只 剩下 灰 了 。
f.fiorisce 花 开 了 。
f.asciuga 水 不 见 了 。
f.caduto 有 东西 从 绳子 上 掉 下来 了 。
f.porta 有 一 个 门 开 了 。
f.buio 周围 黑 了 。
f.zitto 周围 安静 了 。
f.arriva 小灰 过去 了 。
f.poco 那儿 没有 地方 了 。
s.braciere 第一 个 火
i.braciere 那儿 已经 有 火 了 。 你 可以 再 做 一 个 ， 也 可以 让 它 走 过去 。
s.buca 洞
i.buca 箱子 可以 当 台阶 。 洞 里 那个 也 行 ， 只 要 有 东西 把 它 带 上来 。
s.campanile 高 处 的 钟
i.campanile 绳子 会 着 ， 掉 下来 的 东西 会 发出 声音 。
s.scaffale 图书馆 着火 了
i.scaffale 看看 火 的 上面 ： 那 块 冰 就 是 等 着 的 水 。
s.ruota 不 动 的 轮子
i.ruota 只 要 有 东西 从 中间 过去 就 行 ： 风 、 水 或者 木头 。
s.piastra 合适 的 重量
i.piastra 大 石头 在 绳子 上 。 那儿 还 有 两 个 箱子 。
s.stagno 小 水池
i.stagno 水 要是 够 冷 ， 狐狸 就 能 走 过去 。
s.grata 铁网 下面
i.grata 从 这儿 看不见 火盆 。 可是 树枝 能 到 它 那儿 。
s.gemma 冰 里 的 宝石
i.gemma 篮子 已经 在 冰 下面 了 。 只 要 中间 是 空 的 。
s.cisterna 大 水箱
i.cisterna 上面 有 很 多 水 ， 在 冰 门 的 后面 。
s.cortile 院子
i.cortile 先 看 铁板 ， 再 看 门 后面 的 水 。 门 开 了 ， 你 就 能 看 得 更 远 。
s.murovecchio 老 墙
i.murovecchio 砖 不 喜欢 一会儿 热 ， 一会儿 冷 。
s.pozzo 井
i.pozzo 慢慢 地 叫 宝石 过来 ， 从 一 个 点 到 下 一 个 点 。
s.gradino 高 台阶
i.gradino 把 箱子 或者 大 石头 放 在 墙边 ， 一 个 台阶 就 变成 两 个 。
s.giardino 干 花园
i.giardino 花 的 上面 有 整 个 冬天 ， 等 着 变成 水 。
s.parete 山 墙
i.parete 有 树枝 的 地方 ， 小灰 就 能 爬 上去 。
s.fosso 水沟
i.fosso 水 可以 变成 冰 ， 可以 用 树枝 盖上 ， 也 可以 让 它 停住 。
s.cristallo 水晶
i.cristallo 灯 的 光 向 每 个 方向 走 。 你 只 需要 一 个 方向 。
s.campanalontana 远 处 的 钟
i.campanalontana 声音 会 转弯 。 光 不 会 。
s.occhio 石头 眼睛
i.occhio 先 给 眼睛 黑暗 ， 再 给 水晶 光 。
s.ponterotto 坏 了 的 桥
i.ponterotto 上面 的 箱子 和 地上 的 箱子 都 可以 掉进 水 里 。 冰 也 能 当 桥 。
s.cucine 厨房
i.cucine 一 个 火 可能 就 够 做 两 件 事 ， 只 要 从 冰 旁边 过去 。
s.argano 开门 的 机器
i.argano 上面 的 轮子 能 开门 。 可以 从 下面 转 它 ， 也 可以 从 上面 转 。
s.roveto 刺 树
i.roveto 刺 很快 就 会 着 。 火 已经 在 房间 里 了 。
s.orologio 钟楼
i.orologio 两 条 绳子 ， 两 个 东西 ， 两 个 任务 。
s.mulino 冰 里 的 磨坊
i.mulino 先 让 轮子 自由 ， 再 给 它 一 个 转 的 理由 。
s.incendio 花房 着火 了
i.incendio 你 拿走 空气 ， 火 就 不 能 呼吸 了 。 然后 想想 花 。
s.guardiano 看 门 的
i.guardiano 眼睛 要 黑暗 ， 水晶 要 光 。 它们 中间 有 一 个 门 。
s.granaio 粮 房
i.granaio 小灰 自己 会 跳 下去 。 轮子 和 刺 是 你 的 事 。
s.tesoro 宝 房
i.tesoro 三 个 任务 。 放对 地方 ， 一 个 火 就 能 完成 两 个 。
s.crepaccio 山洞 里 的 河
i.crepaccio 河 很 宽 ： 分 两 次 让 它 变成 冰 ， 或者 让 树枝 从 这边 长到 那边 。
s.cuorebianco 白色 的 心
i.cuorebianco 光 能 过 冰 。 热 不 能 。
s.cancelli 两 个 大门
i.cancelli 第一 个 要 重量 ， 第二 个 要 钟声 。 绳子 能 帮 你 。
s.sigillo 印
i.sigillo 在 冰 上 ， 宝石 很 容易 滑 。 篮子 就 在 下面 。
s.duello 洛塔尔 的 大厅
i.duello 先 给 水晶 光 ， 再 灭掉 门 后面 的 火 。
s.valanga 雪 山 下来 了
i.valanga 小灰 在 那边 等 你 。 中间 是 石头 和 冰 。
s.casefuoco 山 上 的 房子
i.casefuoco 要 灭掉 两 个 火 ， 还 要 装满 水池 。 上面 的 冰 离 水池 很 近 。
s.diploma 三 位 老师 的 考试
i.diploma 为 埃利奥 让 钟 响 ， 为 维奥拉 让 花 开 ， 为 法尔科 点火 。
s.altare 老 石桌
i.altare 大 石头 能 开门 。 后面 还有 一 个 洞 和 一 个 水晶 。
s.nevara 奈瓦拉
i.nevara 钟 让 它 睡觉 ， 铁板 关住 它 ， 火盆 是 火 ， 打开 上面 的 冰 它 就 能 飞 。 或者 给 水晶 光 ， 再 给 它 一 朵 花 。
arrivo.1 蓬塔尔托 是 一 座 石头 桥 ， 上面 有 六 座 高楼 。 下面 是 河 ， 上面 是 去 山 里 的 路 。
arrivo.2 你 从 山 下 的 磨坊 来 ， 带 着 一 个 包 、 一 张 毯子 和 一 封 信 。
arrivo.3 在 这里 ， 魔法 是 写 出来 的 。 手 稳 的 人 开始 写 。 手 不 稳 的 人 开始 学 。
arrivo.4 我 叫 蒂尔达 。 我 爸爸 是 做 车 的 。 要是 东西 坏 了 ， 先 叫 我 ， 再 叫 魔法 。
arrivo.5 我 是 科林 。 我 从 海边 来 。 没有 人 告诉 我 学校 这么 高 。
arrivo.6 我 是 塞尔瓦 。 我 家 画 符文 已经 八 代 了 。 磨坊 里 呢 ？
arrivo.a 磨坊 里 做 面粉 。 你 吃 的 也 是 。
arrivo.b 磨坊 里 有 一 个 从来 不 停 的 轮子 。
arrivo.7 好 了 。 明天 从 火 开始 ， 因为 天气 很 冷 。
volpe.1 楼下 的 教室 里 住 着 一 只 灰色 的 狐狸 。 它 叫 小灰 ， 不 是 谁 的 。
volpe.2 我 来 以前 ， 小灰 就 在 这些 房间 里 走 了 。 路 安全 ， 它 就 过去 。 不 安全 ， 它 就 等 。
volpe.3 我 不 要 你们 给 我 对 的 答案 。 我 要 一 个 有用 的 答案 。
parapetto.1 有 一 天 夜里 ， 科林 停 在 桥 的 中间 。 风 很 大 ， 他 不 能 动 了 。
parapetto.2 大家 都 说 不 要 往 下 看 。 我 已经 看 了 。
parapetto.a 你 拉 着 他 的 手 ， 一起 数 走 了 几 步 。
parapetto.b 你 请 他 讲讲 大海 。
parapetto.a1 四十二 步 。 明天 我 自己 数 。
parapetto.b1 夜里 ， 要是 认真 听 ， 在 这儿 也 能 听见 大海 。
neve.1 五月 ， 考试 以后 的 那 一 天 ， 下雪 了 。
neve.2 花 已经 开 了 。 三十 年 了 ， 我 从来 没 见过 。
neve.3 只 是 一 场 雪 。
neve.4 可是 她 关 窗户 以前 ， 看 了 很 久 最 高 的 那 座 山 ： 白角山 。
secondo.1 我 的 考试 只 用 了 两 个 魔法 。 你 呢 ？
secondo.2 重要 的 是 做到 ， 不 是 数 。
secondo.3 今年 学 石头 、 大小 ， 还有 什么 都 反过来 。 拿走 比 放下 难 。
campane.1 半夜 ， 钟 自己 响 了 。 桌子 上 的 杯子 在 动 。
campane.2 不 是 风 。 是 山 在 动 。
campane.3 我 下去 看看 。 你 来 吗 ？ 还是 在 这儿 跟 杯子 一起 害怕 ？
campane.a 你 跟 塞尔瓦 去 桥 下面 。
campane.b 你 去 叫醒 校长 。
campane.a1 桥 下面 有 一 块 石头 ， 跟 门 一样 高 ， 上面 有 一 个 你 没 见过 的 符文 。 石头 破成 了 两 块 。
campane.a2 它 不 是 自己 破 的 。 是 有人 打破 的 。
campane.b1 回去 睡觉 。 马上 。
campane.b2 后来 你 看见 她 拿 着 灯 下去 。 她 回来 的 时候 ， 手 冷 得 像 冰 。
storia.1 秋天 ， 山 下 的 人 都 上来 了 。 才 九月 ， 地 就 已经 冻 了 。
storia.2 你们 应该 知道 了 。 白角山 下面 睡 着 奈瓦拉 ， 冬天 的 龙 。
storia.3 三百 年 以前 ， 七 位 魔法师 用 七 块 石头 让 它 睡觉 。 建 这个 学校 ， 就 是 为了 看 着 它 。
storia.4 两 块 石头 已经 破 了 。 第七 块 一 破 ， 它 就 会 醒 。
via.1 从 今年 开始 ， 你们 要 选 一 位 老师 。 别的 符文 以后 会 学 ， 但是 第一 条 路 会 留 在 手 里 。
via.a 法尔科 和 打铁 房 ： 打破 、 建 墙 、 拉 。
via.b 维奥拉 和 花房 ： 树根 、 让 东西 停住 、 雨 。
via.c 埃利奥 和 高楼 ： 光 、 声音 、 镜子 。
via.a1 我 以前 是 士兵 。 很 晚 我 才 明白 ， 墙 比 刀 有用 。
via.b1 植物 很 有 耐心 。 我 没有 那么 多 。 你 跟 它们 学 吧 。
via.c1 我 二十 年 看不见 了 。 我 教 你 光 ， 因为 我 记 得 很 清楚 。
ospite.1 第四 年 来 了 一 位 客人 ， 穿 着 浅 色 的 大衣 。 老师们 都 站 起来 了 。
ospite.2 我 是 洛塔尔 。 我 在 这儿 上过 学 。 我 的 名字 还 写 在 一 张 桌子 下面 。
ospite.3 他 是 我 哥哥 。 蓬塔尔托 最 好 的 学生 。
ospite.4 “ 到 现在 为止 。 ” 没有 人 的 时候 ， 我 妹妹 会 这么 说 。
offerta.1 老师们 教 你们 关门 。 我 可以 教 你 怎么 用 门 后面 的 东西 。
offerta.2 有 了 奈瓦拉 的 冷 ， 一 个 魔法师 就 能 让 一 支 军队 停 下来 。
offerta.a 你 同意 上 一 次 课 。
offerta.b 你 说 不 ， 然后 去 告诉 塞尔瓦 。
offerta.a1 课 很 好 。 最后 他 问 你 ， 校长 数过 几 块 石头 。
offerta.b1 我 哥哥 总是 问 问题 。 小 时候 他 也 问 我 ， 我 就 回答 了 。
quarta.1 考试 那 天 晚上 ， 又 有 四 块 石头 破 了 。 洛塔尔 的 房间 是 空 的 。
quarta.2 他 留下 了 大衣 。 里面 有 一 张 七 块 石头 的 地图 。 是 他 十二 岁 的 时候 画 的 。
inverno.1 冬天 没有 结束 。 六月 了 ， 河 上 还 都 是 冰 。
inverno.2 只 剩下 第七 块 石头 了 。 它 在 山 里 ， 洛塔尔 正在 找 它 。
soccorso.1 两 个 消息 ， 都 不 好 。 你 家 那儿 的 磨坊 被 冰 关住 了 。 花房 也 着火 了 。
soccorso.2 这么 冷 ， 火盆 白天 晚上 都 着 。 早晚 会 这样 的 。
soccorso.a 你 跑 去 磨坊 。
soccorso.b 你 跑 去 花房 。
dopomulino.1 轮子 又 转 了 。 妈妈 给 你 一 袋 面粉 ， 只 问 你 吃 得 够 不够 。
dopomulino.2 花房 的 事 我们 做完 了 。 房顶 还 剩 一半 。 就 是 我 做 的 那 一半 。
doposerra.1 三十 年 的 花 。 你 差不多 都 救 了 。
doposerra.2 法尔科 去 了 磨坊 。 他 说 你 妈妈 给 他 吃 了 三 次 饭 。
partenza.1 我 去 把 哥哥 找 回来 。 我 不 请 谁 跟 我 去 。
partenza.2 你 是 没 请 。 可是 雪 车 已经 准备 好 了 。
partenza.3 山 比 桥 高 。 很 好 。 这样 我 就 会 觉得 桥 很 低 。
salita.1 第六 年 ， 学校 的 人 分成 几 组 上山 ， 带 着 绳子 和 灯 。
salita.2 最后 的 符文 给 不 能 同时 在 两 个 地方 的 人 ： 通过 、 坚持 、 等 、 再 来 一 次 。
settima.1 第七 块 石头 在 一 个 冰 做 的 大厅 里 。 洛塔尔 已经 在 那儿 了 ， 他 的 手 拿不下来 。
settima.2 我 想要 它 的 冷 。 现在 是 它 拉 着 我 。
settima.3 我 打破 冰 ， 他 就 自由 了 。 可是 石头 也 会 破 。
settima.a 你们 救 洛塔尔 。
settima.b 你们 救 石头 。
settima.a1 石头 破成 了 两 块 。 洛塔尔 又 能 呼吸 了 。 你们 脚 下 有 一 只 眼睛 开 了 ， 像 轮子 一样 大 。
settima.b1 石头 还 能 坚持 几 个 月 。 冰 拿走 了 洛塔尔 的 魔法 ， 然后 让 他 走 了 。
settima.b2 他 能 活 着 回家 。 今天 ， 这样 就 够 了 。
sveglia.1 奈瓦拉 醒 了 。 它 在 白角山 上 一 圈 一 圈 地 飞 ， 每 一 圈 就 是 一 天 的 雪 。
sveglia.2 我 可以 说 你们 准备 好 了 。 可是 我 要 说 ： 现在 只 有 你们 了 。
sveglia.3 先 考试 。 下山 的 人 什么 都 要 会 ， 手 很 冷 也 要 会 。
vigilia.1 最后 一 个 晚上 ， 你们 四 个 人 在 桥 上 。 科林 坐 在 墙 上 ， 腿 在 外面 。
vigilia.2 我 放 了 两 个 钟 、 两 个 火盆 和 两 块 铁板 。 别的 你们 来 做 。
vigilia.3 用 钟 ， 它 会 睡 。 用 铁板 ， 它 会 被 关住 。 用 火 ， 它 会 死 。
vigilia.4 或者 我们 打开 上面 的 冰 ， 让 它 走 。
vigilia.5 还有 七 位 魔法师 的 水晶 。 他们 想 跟 它 说话 ， 可是 不 敢 。 听说 它 喜欢 花 。
sera.chi 今天 晚上 你 跟 谁 在 一起 ？
tilde.1.1 蒂尔达 在 修 一 把 椅子 。 椅子 不 是 她 的 。
tilde.1.2 它 总是 响 。 我 不 能 好好 想 事情 。
tilde.1.3 我 爸爸 说 ， 一 件 东西 不 再 需要 你 了 ， 才 算 做完 。 我 还 什么 都 没 做完 。
tilde.2.1 你 看 ， 纸 做 的 桥 。 能 放 三 本 书 。
tilde.2.2 能 放 四 本 。 放 第五 本 的 时候 ， 你们 一起 笑 了 。
tilde.2.3 有 一 天 我 要 做 一 座 真 的 。 不 用 魔法 ， 我 睡觉 的 时候 它 也 在 。
tilde.3.1 城 里 有人 给 我 一 个 工作 。 我 明天 就 可以 走 。
tilde.3.2 桌子 上 的 信 折 了 四 次 ， 后来 折 了 八 次 。
tilde.3.3 我 回答 说 ， 我 先 在 这儿 毕业 。 别 让 我 改变 主意 。
tilde.4.1 要是 不 成功 ， 桥 的 画儿 在 我 的 箱子 里 。
tilde.4.2 要是 成功 了 ， 我 算 大小 的 时候 ， 你 帮 我 拿 着 。
corin.1.1 科林 只 点 一 支 蜡烛 看 书 ， 他 不 想 用 两 支 。
corin.1.2 图书馆 里 有 一 本 讲 大海 的 书 。 在 这儿 没 什么 用 。 我 看 了 两 次 。
corin.1.3 你 想 听 的话 ， 我 给 你 读 一 段 。 有点儿 没意思 ， 可是 很 舒服 。
corin.2.1 我 发现 了 一 件 事 。 水 落 下来 的 时候 变成 冰 ， 就 会 留下 落 下来 的 样子 。
corin.2.2 他 给 你 看 一 条 冰 线 ， 像 头发 一样 细 。
corin.2.3 没 什么 用 。 可是 我 想 给 别人 看看 。
corin.3.1 昨天 我 跑 着 过 了 桥 。 四十二 步 。
corin.3.2 然后 他 脸 红 了 ， 因为 没有 人 看见 。
corin.3.3 现在 你 知道 了 。 这样 就 够 了 。
corin.4.1 妈妈 写信 说 ， 海边 都 是 冰 。 船 停 着 ， 像 画儿 一样 。
corin.4.2 以前 我 怕 自己 掉 下去 。 现在 我 怕 下面 的 人 出 事 。 我 觉得 这样 更 好 。
selva.1.1 塞尔瓦 把 一 个 符文 画 了 二十 次 。 第二十一 次 还是 一样 。
selva.1.2 你 看 什么 ？ 手 比 头 先 累 。 这 一点 应该 知道 。
selva.1.3 你 想 留下 就 留下 吧 。 别 说话 。
selva.2.1 你 的 水 往 左 转 。 这 是 错 的 。
selva.2.2 她 也 往 左 试 了 一下 。 然后 又 试 了 一 次 。
selva.2.3 是 错 的 ， 可是 流 得 更 好 。 别 告诉 别人 。
selva.3.1 每 封 信 里 ， 妈妈 都 问 我 还 是 不 是 第一 。
selva.3.2 她 从来 不 问 我 睡 得 好 不好 。
selva.3.3 你们 分 面包 。 她 把 大 的 给 你 ， 然后 什么 也 不 说 。
selva.4.1 小 时候 我 什么 都 学 洛塔尔 。 拿 笔 的 样子 也 学 。
selva.4.2 后来 我 换 了 一 只 手 。 用 了 一 年 。
selva.4.3 要是 明天 我 做 错 了 ， 告诉 我 。 你 说 的 我 会 听 。
sonno.t 长长 的 睡觉
sonno.1 钟 响 了 三 天 。 奈瓦拉 转过 身 ， 慢慢 闭上 了 眼睛 。
sonno.2 每年 最 长 的 那 一 夜 ， 蓬塔尔托 都 有人 上去 让 钟 响 。 第一 次 是 你 去 。
sonno.3 春天 三月 就 来 ， 应该 这样 。
catena.t 铁 的 办法
catena.1 铁板 下去 了 ， 铁门 关上 了 。 奈瓦拉 只 拉 了 一 次 ， 然后 看 着 山 下 。
catena.2 雪 停 了 。 夜里 ， 从 山 的 最 下面 能 听见 呼吸 的 声音 。
catena.3 你 留 在 蓬塔尔托 ， 每 天 检查 铁门 。 没有 人 说 这 是 错 的 。 也 没有 人 说 事情 结束 了 。
cuore.t 最后 的 火
cuore.1 两 个 火 在 它 上面 碰到 一起 。 最后 只 剩下 热 水 。
cuore.2 山 下 的 人 为 那 天 晚上 写 了 一 首 歌 。 你 从来 不 唱 。
cuore.3 第二 年 夏天 从来 没有 这么 干 。 现在 ， 冬天 要 用 手 来 做 了 。
volo.t 去 北方 的 路
volo.1 上面 的 冰 开 了 。 奈瓦拉 出来 了 ， 像 云 一样 大 ， 一 个 房顶 也 没 碰到 。
volo.2 它 飞 去 北方 ， 那儿 是 冬天 的 家 。
volo.3 蓬塔尔托 的 山 上 留下 了 一 个 洞 ， 从 那儿 能 看见 更 多 的 星星 。
patto.t 说 好 了
patto.1 光 进了 水晶 ， 花 开 了 。 奈瓦拉 慢慢 低下 头 ， 想 离 花 近 一点儿 。
patto.2 “ 从来 没有 人 送过 我 花 。 ” 它 的 声音 像 房顶 上 的 雪 。
patto.3 从 那 以后 ， 冬天 十二月 来 ， 三月 走 。 它 只 要 每年 一 朵 花 。
patto.4 你 在 蓬塔尔托 当 老师 。 第一 课 总是 在 外面 上 。
guardia.t 一 个 冬天 一 个 冬天 地 来
guardia.1 光 进了 水晶 ， 花 开 了 。 奈瓦拉 看 着 ， 可是 还 不 相信 你们 。
guardia.2 它 留 在 白角山 上 。 雪 在 房子 前面 停 下来 ， 每年 都 要 有人 再 去 跟 它 说话 。
guardia.3 你 去 。 有 一 年 冬天 ， 你 到 了 山 上 ， 看见 它 在 等 你 。
ep.tilde1 山 下 到处 都 有 蒂尔达 建 的 桥 。 每 座 桥 上 她 都 留下 一 个 小 符文 ， 就 是 你 画 的 第一 个 。
ep.tilde0 蒂尔达 在 城 里 建 桥 。 她 有时候 写信 来 。
ep.corin1 科林 住 在 最 高 的 楼 上 。 他 说 从 那儿 能 看见 大海 。 有 一 次 你 也 看见 了 。
ep.corin0 科林 回到 了 海边 。 他 在 灯塔 工作 ， 不 再 怕 高 了 。
ep.selva1 塞尔瓦 当 了 校长 。 你们 每 个 星期 都 吵架 ， 总是 在 一 张 桌子 旁边 。
ep.selva0 塞尔瓦 当 了 校长 。 见面 的 时候 她 先 跟 你 打招呼 。 对 她 来说 ， 这 已经 很 多 了 。
ep.lothar1 洛塔尔 在 修 他 打破 的 石头 ， 一 年 一 块 。 塞尔瓦 给 他 送 午饭 。
ep.lothar0 洛塔尔 不 再 画 符文 了 。 有时候 他 看 着 雪 ， 笑 一 笑 。
`;
export const nomi = '蒂尔达 科林 塞尔瓦 奥尔索拉 法尔科 维奥拉 埃利奥 洛塔尔', pinyin = 'Dì’ěrdá Kēlín Sài’ěrwǎ Ào’ěrsuǒlā Fǎ’ěrkē Wéi’àolā Āilì’ào Luòtǎ’ěr';
export const voci = `火=fuoco; 风=vento, aria; 石头=pietra, masso; 光=luce; 树根=radice; 声音=suono; 拿走=togliere; 推=spingere; 拉=tirare; 停住=fermare; 镜子=specchio; 打破=rompere; 直线=linea dritta; 墙=muro; 圆=cerchio; 雨=pioggia; 通道=passaggio; 长时间=a lungo; 晚点儿=più tardi|wǎndiǎnr; 次=volta; 带来=portare; 热=caldo; 点火=accendere; 化=sciogliere; 冰=ghiaccio; 烧开=far bollire; 往=verso; 流=scorrere; 灭=spegnere; 轻=leggero; 东西=cosa; 带=portare; 上来=su; 吹动=muovere soffiando; 带走=portare via; 块=(classificatore: pezzo); 管=governare; 铁=ferro; 宝石=gemma; 所有=tutto; 重=pesante; 玻璃=vetro; 灯=lampada; 让=fare, lasciare; 树枝=rami; 硬=duro; 长=crescere, lungo; 出来=fuori; 木头=legno; 送出=mandare; 钟=campana; 响=suonare; 后面=dopo, dietro; 冷=freddo; 重量=peso; 推开=spingere via; 方向=direzione; 手指=dito; 叫=chiamare, chiamarsi; 点=toccare, punto; 地方=posto; 停=fermarsi; 一会儿=un momento; 空中=in aria; 离开=andare via; 山=montagna; 打不破=non si rompe; 魔法=magia, incantesimo; 开始=cominciare; 直=dritto; 变成=diventare; 线=linea, filo; 跟=con, seguire; 这个=questo; 向=verso; 周围=intorno; 上面=sopra, in alto; 落=cadere; 下来=giù; 连接=unire; 第一=primo; 进去=entrare; 第二=secondo; 强=forte; 时间=tempo; 平时=di solito; 倍=volte tanto; 等=aspettare; 秒=secondo; 然后=poi; 先=prima; 很快=presto; 再=ancora; 动作=azione; 样子=forma, aspetto; 大小=misura; 继续=continuare; 房间=stanza; 实验室=laboratorio; 新=nuovo; 第=(numero d’ordine); 课=lezione; 考试=esame; 讲=raccontare; 故事=storia; 明白=capire; 找=cercare; 别的=altro; 办法=modo; 帮=aiutare; 符文=runa|fúwén; 结束=finire; 找到=trovare; /=su; 级=livello; 最后=ultimo, alla fine; 夜晚=notte; 事情=cosa, fatto; 画=disegnare; 纸=carta; 别=non (ordine); 慢慢=piano; 关系=(没关系: non importa); 用=usare; 选择=scegliere; 放=mettere; 出现=apparire; 改变=cambiare; 说明=spiegare; 规则=regola; 答案=risposta; 每=ogni; 最少=almeno; 种=tipo; 符号=segno; 白=bianco; 试试=provare; 有点儿=un po’; 像=somigliare; 哪=quale; 整=intero; 回到=tornare a; 少=mancare, poco; 部分=parte; 圈=giro; 宽=largo; 低=basso; 窄=stretto; 角=angolo; 清楚=chiaro; 红=rosso; 中间=mezzo; 认识=conoscere; 看不见=non vedere; 那个=quello; 或者=oppure; 够=bastare; 需要=aver bisogno; 用完=finire (di usare); 重新=di nuovo; 学到=imparare; 丢=perdere; 保护=proteggere; 坏=rompersi; 从头=da capo; 用过=già usato; 另=altro; 成功=riuscire; 火盆=braciere|huǒpén; 送到=portare a; 水晶=cristallo; 起来=(comincia a…); 轮子=ruota; 转=girare; 花=fiore; 开=aprirsi; 铁板=piastra di ferro|tiěbǎn; 放进=mettere dentro; 篮子=cesto|lánzi; 给=dare, a; 狐狸=volpe; 小灰=Cenere|Xiǎohuī; 打开=aprire; 路=strada; 水池=vasca; 装满=riempire; 灭掉=spegnere; 眼睛=occhio; 黑暗=buio; 开门=aprire la porta; 奈瓦拉=Nevara|Nàiwǎlā; 怎么样=come; 由=da (chi decide); 决定=decidere; 行=andare bene; 旁边=accanto; 碰到=urtare, toccare; 掉=cadere; 长大=crescere; 重要=importante; 箱子=cassa; 滑=scivolare; 下面=sotto; 台阶=gradino; 跳过=saltare oltre; 洞=buca; 爬=arrampicarsi; 游泳=nuotare; 空气=aria; 按=secondo, in base a; 顺序=ordine; 这些=questi; 金色=color oro|jīnsè; 起=(a partire da); 比=più di; 算=contare; 拿=tenere, prendere; 特别=particolarmente; 着火=prendere fuoco|zháohuǒ; 气=vapore; 破=rompersi; 遇到=incontrare; 出=fuori; 植物=pianta; 干=secco; 动=muoversi; 原来=di prima; 回头=tornare indietro; 换=cambiare; 跑=correre; 远=lontano; 剩下=restare; 灰=cenere; 绳子=corda; 黑=buio; 安静=silenzioso; 过去=passare; 当=fare da; 处=posto; 发出=mandare fuori; 图书馆=biblioteca; 合适=giusto; 铁网=grata; 空=vuoto; 水箱=cisterna|shuǐxiāng; 院子=cortile; 砖=mattone; 井=pozzo; 过来=venire qui; 墙边=contro il muro; 花园=giardino; 冬天=inverno; 上去=salire; 水沟=fosso; 盖上=coprire; 转弯=girare l’angolo; 桥=ponte; 地上=a terra; 掉进=cadere dentro; 可能=forse; 事=cosa, lavoro; 机器=macchina; 刺=spina; 树=albero; 钟楼=torre dell’orologio; 任务=compito; 磨坊=mulino|mòfáng; 自由=libero; 理由=ragione; 花房=serra|huāfáng; 呼吸=respirare; 想想=pensare un po’; 它们=loro; 粮=grano|liáng; 房=stanza|fáng; 跳=saltare; 下去=giù; 宝=tesoro; 放对=mettere giusto; 完成=finire; 山洞=grotta; 河=fiume; 分=dividere; 这边=questa parte; 长到=crescere fino a; 那边=quella parte; 白色=bianco; 心=cuore; 大门=cancello; 钟声=suono di campana; 印=sigillo; 容易=facile; 大厅=sala; 雪=neve; 离=distare da; 近=vicino; 位=(classificatore: persone); 老师=maestro; 为=per; 石桌=tavola di pietra, altare|shízhuō; 还有=e anche; 睡觉=dormire; 关住=tenere chiuso; 飞=volare; 朵=(classificatore: fiori); 蓬塔尔托=Pontalto|Péngtǎ’ěrtuō; 座=(classificatore: ponti, monti); 高楼=torre; 包=borsa; 毯子=coperta; 封=(classificatore: lettere); 稳=fermo; 学=studiare; 爸爸=papà; 车=carro; 海边=riva del mare; 告诉=dire a; 学校=scuola; 这么=così; 八=otto; 代=generazione; 面粉=farina; 吃=mangiare; 从来=mai; 天气=tempo; 楼下=di sotto; 教室=aula; 住=vivere; 灰色=grigio; 以前=prima; 安全=sicuro; 有用=utile; 夜里=di notte; 大家=tutti; 数=contare|shǔ; 几=quanti, alcuni; 步=passo; 讲讲=raccontare un po’; 大海=mare; 四十二=quarantadue; 认真=con attenzione; 听见=sentire; 五月=maggio; 下雪=nevicare; 三十=trenta; 见过=visto; 场=(classificatore: nevicate); 关=chiudere; 久=a lungo; 白角山=Corno Bianco|Báijiǎo Shān; 做到=riuscire a fare; 今年=quest’anno; 反过来=al contrario; 放下=mettere giù; 难=difficile; 半夜=mezzanotte; 桌子=tavolo; 杯子=bicchiere; 还是=oppure, ancora; 害怕=avere paura; 叫醒=svegliare; 校长=direttrice; 一样=uguale; 破成=rompersi in; 有人=qualcuno; 回去=tornare; 马上=subito; 后来=più tardi; 看见=vedere; 回来=tornare; 秋天=autunno; 才=solo; 九月=settembre; 冻=gelare; 应该=dovere; 知道=sapere; 睡=dormire; 龙=drago; 三百=trecento; 魔法师=mago|mófǎshī; 建=costruire; 为了=per; 第七=settimo; 醒=svegliarsi; 选=scegliere; 留=restare; 打铁=battere il ferro; 士兵=soldato; 刀=spada; 耐心=pazienza; 那么=così; 二十=venti; 教=insegnare; 记=ricordare; 第四=quarto; 客人=ospite; 穿=indossare; 浅=chiaro; 色=colore|sè; 大衣=mantello; 老师们=maestri|lǎoshīmen; 站=stare in piedi; 上过=frequentato; 名字=nome; 哥哥=fratello maggiore; 学生=allievo; 为止=fino a; 妹妹=sorella minore; 关门=chiudere la porta; 支=(classificatore); 军队=esercito; 同意=accettare; 问=chiedere; 数过=contato|shǔguo; 问题=domanda; 回答=rispondere; 留下=lasciare, restare; 里面=dentro; 地图=mappa; 十二=dodici; 岁=anni di età; 六月=giugno; 正在=(sta facendo); 消息=notizia; 白天=di giorno; 早晚=prima o poi; 这样=così; 妈妈=mamma; 袋=sacco|dài; 不够=non bastare; 做完=finire; 房顶=tetto|fángdǐng; 剩=restare; 一半=metà; 差不多=quasi; 救=salvare; 饭=pasto; 准备=preparare; 觉得=sembrare; 第六=sesto; 分成=dividere in; 组=gruppo; 上山=salire in montagna; 同时=nello stesso momento; 通过=passare; 坚持=resistere; 拿不下来=non si stacca; 想要=volere; 脚=piede; 月=mese; 活=vivo; 回家=tornare a casa; 下山=scendere dal monte; 坐=sedere; 腿=gamba; 外面=fuori; 死=morire; 说话=parlare; 敢=osare; 听说=si dice; 修=riparare; 椅子=sedia; 好好=bene; 本=(classificatore: libri); 第五=quinto; 笑=ridere; 工作=lavoro; 折=piegare|zhé; 毕业=diplomarsi; 主意=idea; 画儿=disegno, quadro|huàr; 蜡烛=candela; 的话=se; 读=leggere; 没意思=noioso; 舒服=piacevole; 发现=scoprire; 头发=capelli; 细=sottile; 别人=gli altri; 昨天=ieri; 脸=viso; 写信=scrivere una lettera; 船=barca; 怕=temere; 第二十一=ventunesimo; 头=testa; 累=stancarsi; 一点=punto, cosa; 左=sinistra; 错=sbagliato; 试=provare; 不好=male; 面包=pane; 笔=penna; 长长=lungo; 转过=girare; 身=corpo; 闭上=chiudere; 每年=ogni anno; 春天=primavera; 三月=marzo; 铁门=porta di ferro; 关上=chiudersi; 检查=controllare; 首=(classificatore: canzoni); 歌=canzone; 唱=cantare; 夏天=estate; 北方=nord; 云=nuvola; 星星=stelle; 进了=entrata; 低下=abbassare; 送过=regalato; 十二月=dicembre; 相信=fidarsi; 前面=davanti; 到处=dappertutto; 有时候=a volte|yǒushíhou; 楼=torre; 灯塔=faro; 吵架=litigare; 见面=incontrarsi; 打招呼=salutare; 来说=(对…来说: per); 送=portare; 午饭=pranzo`;
