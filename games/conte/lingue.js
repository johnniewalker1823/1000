// Le quattro lingue messe insieme per tests/lingue.mjs. Il gioco NON usa questo file: carica solo lingue/<lingua>.js quando serve (js/avvlingue.js).
// parole senza le quali questa storia non si può raccontare: si imparano nelle prime notti e si contano a parte
export const trama = '伯爵 城堡 镇长 墓室 铁桩 风扇 隧道 部里 请求信 文书 收条 借据 黑纱 账单 传言 水车 石磨 披风 客栈 寡妇 补锅匠 守林人 怪物 吸血鬼 大蒜 棺材 炸药 工程师 克朗 香肠 电报 墙 山谷 磨坊 磨坊主 铁路 女医生 镇上 镇 镇政府 神父 狼 章 印章 教堂 车厢 投票 棋 棋盘 棋子 下棋 象 堂哥 堂妹 去世 签字 蜡烛 门槛 十字架 爵位 摇篮 报社 警官 鹅 诅咒 墓碑 墓 委员 委员会 怀表 否认 手腕 大头针 血肠 丧事 根 公证人 租金 遗嘱 矿工 木头 石头 广场 炉子 灰 抽屉 手套 铁 长椅 窗帘 托盘 墨水 金子 戒指 喷泉 工地 书房 诊所 壁炉 杀 主人 夫人 签 签名 账 账本 盏 灭 砖 砌 证人 合同 呼及 家旅 形容词 副词 线 铃 窗口 文件夹 面粉 老板 移 绳子 钟 瓶 外衣 连载小说 镜框 木箱 铁盒子 门框 墓地 模型 橡树 桑树 圈 记录 口袋'.split(' ');
export async function insieme() {
  const { gioco: G } = await import('./logica.js'), { Traduci } = await import('../../js/avvlingue.js'), LI = ['en', 'de', 'ru', 'zh'], M = {}, T = {}; for (const l of LI) T[l] = new Traduci(l, M[l] = await import(`./lingue/${l}.js`), G);
  const F = [], viste = new Set(), metti = (it, di) => { const r = LI.map(l => di(T[l])), k = it + '\u0000' + r.join('\u0000'); if (viste.has(k)) return; viste.add(k); let n = it; for (let i = 2; viste.has('\u0001' + n); i++) n = `${it} [${i}]`; viste.add('\u0001' + n); F.push(n + '\n' + LI.map((l, i) => r[i] === undefined ? '' : `  ${l} ${r[i].replace(' · ', ' — ')}\n`).join('')); };
  for (const k of T.en.nomi.keys()) metti(k, t => t.nomi.get(k)); for (const [b, m] of T.en.brani) for (const k of m.keys()) metti(k, t => t.brani.get(b)?.get(k)); for (const k of T.en.gen.keys()) metti(k, t => t.gen.get(k));
  return { trama, default: F.join('\n'), voci: Object.fromEntries(LI.map(l => [l, M[l].voci])), guai: LI.flatMap(l => T[l].guai.map(x => l + ': ' + x)) };
}
