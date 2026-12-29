import { Base, C, judge, text } from '../../js/base.js';
const PAD = [['kick', 'CASSA', C.red], ['snare', 'RULLANTE', C.yel], ['hat', 'PIATTO', C.sky]];
export default class extends Base {
  constructor(api) { super(api); this.np = this.by(2, 2, 3); this.spb = 60 / this.by(88, 100, 112); this.t0 = this.ct + 1; this.bar = -1; this.lives = 3; this.round = 0; this.sched = 0; this.tapsOk = 0; this.pat = []; this.flash = [0, 0, 0]; this.beatN = 0; }
  make() { const r = this.r, dens = Math.min(3 + (this.round >> 1), this.by(6, 8, 10)), grid = this.lv === 2 || this.round > 8 ? .25 : .5, slots = []; for (let b = 0; b < 4; b += grid) slots.push(b); const pick = [0]; while (pick.length < dens) { const b = r.pick(slots); if (!pick.includes(b) && (b % .5 === 0 || r() < .5)) pick.push(b); } return pick.sort((a, b) => a - b).map(b => ({ b, p: b % 2 === 1 && r() < .7 ? 1 : r.int(0, this.np - 1), st: 0 })); }
  hit(p, now) {
    this.play(PAD[p][0], 0, 0, .2, 1); this.flash[p] = 1; const k = Math.floor((now - this.t0) / this.spb / 4 + .06), odd = k % 2 === 1; if (!odd || k < 0) return; const s = this.t0 + k * 4 * this.spb;
    const n = this.pat.find(n => !n.st && n.p === p && Math.abs(now - s - n.b * this.spb) < .15), j = n && judge(now - s - n.b * this.spb); const x = this.W * (p + .5) / this.np, y = this.H * .72; if (!j) { this.extra++; this.bad(x, y, 'IN PIÙ'); return; } n.st = 1; this.good(j, x, y - 60, PAD[p][2]);
  }
  frame(now) {
    this.begin(now); const g = this.g, { W, H, spb } = this, k = Math.floor((this.ct + .25 - this.t0) / spb / 4); // programma la battuta in anticipo
    while (this.sched <= k) { const s = this.t0 + this.sched * 4 * spb; for (let i = 0; i < 4; i++) this.play('click', i ? 79 : 86, s + i * spb, .05, .25); if (this.sched % 2 === 0) { this.round++; this.coming = this.make(); this.coming.forEach(n => this.play(PAD[n.p][0], 0, s + n.b * spb, .2, 1)); } this.sched++; }
    const b = (now - this.t0) / spb, bar = Math.floor(b / 4), mine = bar % 2 === 1; if (bar !== this.bar) { if (this.bar >= 0 && this.bar % 2 === 1) this.close2(); this.bar = bar; if (bar >= 0 && bar % 2 === 0) { this.extra = 0; this.pat = this.coming || []; } if (this.over) return; }
    this.hud(C.ink, 'Giro ' + Math.max(1, this.round)); this.say(b < 0 ? 'Pronti' : mine ? 'Tocca a te' : 'Ascolta', H * .19, 50, mine ? C.mint : C.ink);
    const x0 = 20, w = W - 40, ph = ((b % 4) + 4) % 4, y = H * .34; for (let i = 0; i <= 8; i++) { g.fillStyle = i % 2 ? C.up : C.mid; g.fillRect(x0 + w * i / 8 - 1, y - 40, 2, 80); }
    this.pat.forEach(n => { if (!mine && this.lv && n.b > ph) return; if (mine && this.lv === 2 && !n.st) return; g.globalAlpha = mine && n.st ? .3 : 1; g.fillStyle = PAD[n.p][2]; g.beginPath(); g.arc(x0 + w * n.b / 4, y + (n.p - (this.np - 1) / 2) * 32, 11, 0, 7); g.fill(); g.globalAlpha = 1; }); if (b >= 0) { g.fillStyle = C.ink; g.fillRect(x0 + w * ph / 4 - 2, y - 50, 4, 100); }
    for (let p = 0; p < this.np; p++) { this.flash[p] = Math.max(0, this.flash[p] - this.dt * 6); this.btn(PAD[p][1], 10 + p * (W - 20) / this.np + 4, H * .5, (W - 20) / this.np - 8, H * .5 - 18, q => this.hit(p, q.t), { bg: this.flash[p] > .1 ? C.ink : PAD[p][2], px: 28 }); } this.fx.draw(g, now);
  }
  close2() { const p = this.pat; this.total += p.length; const ok = p.filter(n => n.st).length / p.length - this.extra * .1; if (ok < .6) { this.lives--; this.fx.say('PERSO IL GIRO', this.W / 2, this.H * .27, C.red, 32); if (!this.lives) this.end(this.round > 14 ? 3 : this.round > 9 ? 2 : this.round > 4 ? 1 : 0, [['Giri', this.round - 1], ['Colpi giusti', this.hits]]); } else if (ok > .99) { this.score += 500; this.fx.say('ECO PERFETTA', this.W / 2, this.H * .27, C.mint, 32); } this.extra = 0; }
  demo(now) { const k = Math.floor((now - this.t0) / this.spb / 4); if (k % 2 === 1) for (const n of this.pat) if (!n.st && now >= this.t0 + (k * 4 + n.b) * this.spb) this.hit(n.p, now); }
}
