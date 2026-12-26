// Le quattro lingue messe insieme per tests/lingue.mjs. Il gioco NON usa questo file: carica solo lingue/<lingua>.js quando serve (js/avvlingue.js).
// parole senza le quali questa storia non si può raccontare: si imparano nel primo atto e si contano a parte
export const trama = '钟 钟声 鹅 鹅蛋 偷 小偷 锁 开锁 锁匠 法官 夫人 勋爵 船长 金币 港口 印章 保险箱 灯塔 灯罩 沙哑 沙子 证人 传票 账本 记录本 报案 宝物 墨水 墨鱼 酒馆 公会 当铺 卫队 总督 牢房 蜡烛台 铜 帆 画框 石台 贝壳'.split(' ');
export async function insieme() {
  const { gioco: G } = await import('./logica.js'), { Traduci } = await import('../../js/avvlingue.js'), LI = ['en', 'de', 'ru', 'zh'], M = {}, T = {}; for (const l of LI) T[l] = new Traduci(l, M[l] = await import(`./lingue/${l}.js`), G);
  const F = [], viste = new Set(), metti = (it, di) => { const r = LI.map(l => di(T[l])), k = it + '\u0000' + r.join('\u0000'); if (viste.has(k)) return; viste.add(k); let n = it; for (let i = 2; viste.has('\u0001' + n); i++) n = `${it} [${i}]`; viste.add('\u0001' + n); F.push(n + '\n' + LI.map((l, i) => r[i] === undefined ? '' : `  ${l} ${r[i].replace(' · ', ' — ')}\n`).join('')); };
  for (const k of T.en.nomi.keys()) metti(k, t => t.nomi.get(k)); for (const [b, m] of T.en.brani) for (const k of m.keys()) metti(k, t => t.brani.get(b)?.get(k)); for (const k of T.en.gen.keys()) metti(k, t => t.gen.get(k));
  return { trama, default: F.join('\n'), voci: Object.fromEntries(LI.map(l => [l, M[l].voci])), guai: LI.flatMap(l => T[l].guai.map(x => l + ': ' + x)) };
}
