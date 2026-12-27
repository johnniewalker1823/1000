// Le quattro lingue messe insieme per tests/lingue.mjs. Il gioco NON usa questo file: carica solo lingue/<lingua>.js quando serve (js/avvlingue.js).
// parole senza le quali questa fiaba non si può raccontare: si imparano nel primo atto e si contano a parte
export const trama = '王座 城堡 塔 磨坊 女巫 湖 沼泽 山洞 巨人 玻璃 窄 金子 烟囱 国王 王子 驴 狐狸 青蛙 泉水 老鹰 龙 剑 蓝色 丝带 黑莓 打铁 钳子 泉眼 鳞片 面粉 羊奶酪 红 毛线 马蹄铁 火炭 蜂蜡 海螺 珊瑚 梳子 金 盾牌 银 铁鞋 小鹰 帆布 金杯 哨子 王后 挂毯 蜡烛 乌鸦 井 马房 音乐盒 炉子 喷泉 石磨 蜂箱 苹果树 铁夹子 橡树 账本 柳树 石头 芦苇 桥栏杆 灯笼 线 盏 泥 铁台 锤子 金色 锅 竖琴 松树 窝 海浪 墙 影子 铁 旗子 水晶 裂缝 台阶 天平 金币 王冠 铁圈 锁链 柱子 印章 铁环 骑士 陛下 蜜饯 摇篮曲 庚 虞美人 王国 弦 仆人 长枪 翅膀 公主 蜜蜂 夫人 蓝宝石 麦子 斗篷 证据 骗 欠 砍 浴缸'.split(' ');
export async function insieme() {
  const { gioco: G } = await import('./logica.js'), { Traduci } = await import('../../js/avvlingue.js'), LI = ['en', 'de', 'ru', 'zh'], M = {}, T = {}; for (const l of LI) T[l] = new Traduci(l, M[l] = await import(`./lingue/${l}.js`), G);
  const F = [], viste = new Set(), metti = (it, di) => { const r = LI.map(l => di(T[l])), k = it + '\u0000' + r.join('\u0000'); if (viste.has(k)) return; viste.add(k); let n = it; for (let i = 2; viste.has('\u0001' + n); i++) n = `${it} [${i}]`; viste.add('\u0001' + n); F.push(n + '\n' + LI.map((l, i) => r[i] === undefined ? '' : `  ${l} ${r[i].replace(' · ', ' — ')}\n`).join('')); };
  for (const k of T.en.nomi.keys()) metti(k, t => t.nomi.get(k)); for (const [b, m] of T.en.brani) for (const k of m.keys()) metti(k, t => t.brani.get(b)?.get(k)); for (const k of T.en.gen.keys()) metti(k, t => t.gen.get(k));
  return { trama, default: F.join('\n'), voci: Object.fromEntries(LI.map(l => [l, M[l].voci])), guai: LI.flatMap(l => T[l].guai.map(x => l + ': ' + x)) };
}
