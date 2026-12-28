import { Base, C, NOTE, clamp, judge, text } from '../../js/base.js';
import { Tasti, quanti, wi, nero } from '../../js/tasti.js';
import { composeBase } from '../../js/music.js';
const T = { mag: ['maggiore', [0, 4, 7]], min: ['minore', [0, 3, 7]], set: ['settima', [0, 4, 7, 10]], dim: ['diminuito', [0, 3, 6]], sus: ['sospeso', [0, 5, 7]], min7: ['minore settima', [0, 3, 7, 10]], mag7: ['maggiore settima', [0, 4, 7, 11]], aum: ['aumentato', [0, 4, 8]], semi: ['semidiminuito', [0, 3, 6, 10]] };
// Cambia una nota: [livello, intervallo da toccare (null = aggiungi), spostamento (null = togli), nuovo tipo, nuova fondamentale]
const M = {
  mag: [[0, 4, -1, 'min', 0], [0, 7, 2, 'min', 9], [0, 0, -1, 'min', 4], [1, 4, 1, 'sus', 0], [1, null, 10, 'set', 0], [2, 7, 1, 'aum', 0], [2, null, 11, 'mag7', 0]], min: [[0, 3, 1, 'mag', 0], [0, 0, -2, 'mag', 3], [0, 7, 1, 'mag', 8], [1, 7, -1, 'dim', 0], [1, null, 10, 'min7', 0]],
  set: [[1, 4, -1, 'min7', 0], [1, 10, null, 'mag', 0], [2, 10, 1, 'mag7', 0]], min7: [[1, 3, 1, 'set', 0], [1, 10, null, 'min', 0], [2, 7, -1, 'semi', 0]], mag7: [[1, 11, -1, 'set', 0], [1, 11, null, 'mag', 0]], semi: [[2, 6, 1, 'min7', 0], [2, 10, null, 'dim', 0]], dim: [[1, 6, 1, 'min', 0]], sus: [[1, 5, -1, 'mag', 0]], aum: [[2, 8, -1, 'mag', 0]],
};
const nome = c => `${NOTE[c.r]} ${T[c.t][0]}`, pcs = a => new Set([...a].map(m => m % 12)), uguali = (a, b) => a.size === b.size && [...a].every(x => b.has(x));
export default class extends Base {
  constructor(api) {
    super(api); this.modo = api.opt.modo || 'costruisci'; this.K = new Tasti(this, { lo: 48, hi: 84, N: quanti(this.W) }); this.nomi = { si: 2, do: 1, no: 0 }[api.opt.nomi] ?? this.by(2, 1, 0);
    if (this.modo === 'giro') return this.giro(); this.n = 12; this.round = 0; this.right = 0; this.sel = new Set(); this.st = 'attesa'; this.after(.5, () => this.avanti());
  }
  suona(ms, at = 0, v = .6) { ms.forEach(m => this.play('piano', m, at ? this.ct + at : 0, 1.5, v)); }
  sgrana(ms, at = 0) { [...ms].sort((a, b) => a - b).forEach((m, i) => this.play('piano', m, this.ct + at + i * .42, .9, .8)); }
  posto(ms) { const lo = Math.min(...ms), hi = Math.max(...ms), N = this.K.N, a = wi(lo), b = wi(hi) + (nero(hi) ? 1 : 0); return clamp(a - this.r.int(0, Math.max(0, N - 1 - (b - a))), wi(48), wi(84) - N + 1); }
  avanti() {
    if (this.round >= this.n) return this.end(this.score >= this.n * 85 ? 3 : this.score >= this.n * 62 ? 2 : this.score >= this.n * 35 ? 1 : 0, [['Accordi giusti', `${this.right} su ${this.n}`]]);
    this.round++; this.tent = 0; this.aiuto = 0; this.rosse = []; this.st = 'tocca'; const r = this.r;
    if (this.modo === 'cambia') return this.cambia();
    let c; do { const t = r.pick(this.by(['mag', 'min'], ['mag', 'min', 'set', 'dim', 'sus', 'min7'], Object.keys(T))); c = { t, r: r.pick(this.by([0, 2, 4, 5, 7, 9], [0, 2, 3, 4, 5, 7, 9, 10], [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11])), v: this.lv && t !== 'aum' && r() < .4 ? r.int(1, 2) : 0 }; } while (this.c && c.r === this.c.r && c.t === this.c.t);
    let b = 60 + c.r; if (c.r > 5) b -= 12; c.m = T[c.t][1].map((x, i) => b + x + (i < c.v ? 12 : 0)).sort((x, y) => x - y); this.c = c; this.sel.clear(); this.K.x = this.posto(c.m); if (this.modo === 'orecchio') this.after(.3, () => { this.suona(c.m); this.sgrana(c.m, 1.4); });
  }
  cambia() {
    const r = this.r; if (!this.c) { const t = r.pick(['mag', 'min']), k = r.pick([0, 2, 4, 5, 7, 9]), b = k > 5 ? k + 48 : k + 60; this.c = { r: k, t, m: T[t][1].map(x => x + b) }; }
    const c = this.c, x0 = clamp(Math.round(wi(c.m[0]) - 1), wi(48), wi(84) - this.K.N + 1); this.K.x = x0; const dentro = m => wi(m) >= x0 && wi(m) + (nero(m) ? 1 : 0) < x0 + this.K.N, L = [];
    for (const [lv, iv, d, t, sh] of M[c.t]) { if (lv > this.lv) continue; const q = iv === null ? null : c.m.find(m => m % 12 === (c.r + iv) % 12); let ms; if (iv === null) { const a = c.m.find(m => m % 12 === c.r) + d, k = [a, a - 12].find(m => dentro(m) && !c.m.includes(m)); if (k === undefined) continue; ms = [...c.m, k]; } else ms = d === null ? c.m.filter(m => m !== q) : c.m.map(m => m === q ? m + d : m); if (new Set(ms).size === ms.length && ms.every(dentro)) L.push({ r: (c.r + sh) % 12, t, m: ms.sort((a, b) => a - b), come: iv === null ? 'aggiungi una nota' : d === null ? 'togli una nota' : 'sposta una nota' }); }
    this.z = r.pick(L.filter(x => x.r !== this.prec?.r || x.t !== this.prec?.t).length ? L.filter(x => x.r !== this.prec?.r || x.t !== this.prec?.t) : L); this.prec = c; this.sel = new Set(c.m); this.after(.2, () => this.suona(c.m));
  }
  tasto(m) {
    if (this.st !== 'tocca') return this.play('piano', m, 0, .6, .5); const fisse = this.fisse || [];
    if (this.sel.has(m)) { if (!fisse.includes(m)) this.sel.delete(m); } else { this.sel.add(m); this.play('piano', m, 0, .9, .85); }
    const B = this.modo === 'cambia' ? this.z : this.c, id = this.ver = (this.ver || 0) + 1; if (this.sel.size === B.m.length && !uguali(this.sel, new Set(this.modo === 'cambia' ? this.c.m : []))) this.after(.45, () => id === this.ver && this.valuta());
  }
  valuta() {
    const cam = this.modo === 'cambia', B = cam ? this.z : this.c, s = [...this.sel].sort((a, b) => a - b), giuste = pcs(B.m), ok = uguali(pcs(s), giuste) && s.length === B.m.length, basso = !B.v || cam || s[0] % 12 === B.m[0] % 12;
    this.suona(s); if (ok && basso) { const p = Math.max(10, Math.round([100, 60, 30][this.tent] / (1 + this.aiuto * .5))); this.score += p; if (p >= 50) this.right++; this.st = 'esito'; this.fisse = null; this.sgrana(s, .7); this.fx.say('+' + p, this.W / 2, this.H * .3, C.mint, 40); this.fx.burst(this.W / 2, this.H * .3, C.mint, 18); return this.dopo(B, 2.6); }
    this.tent++; this.api.buzz(60); const v = new Set(); this.rosse = ok ? [] : s.filter(m => { const x = !giuste.has(m % 12) || v.has(m % 12); v.add(m % 12); return x; }); this.st = 'errore'; this.fx.say(ok ? `IN BASSO CI VA IL ${NOTE[B.m[0] % 12].toUpperCase()}` : cam ? 'NON È QUESTO' : this.rosse.length === 1 ? 'UNA NOTA NON VA' : `${this.rosse.length} NOTE NON VANNO`, this.W / 2, this.H * .3, C.red, 28);
    this.after(1.2, () => { if (this.tent >= 3) { this.sel = new Set(B.m); this.rosse = []; this.st = 'esito'; this.suona(B.m); this.sgrana(B.m, 1); return this.dopo(B, 3.4); } if (cam) this.sel = new Set(this.c.m); else if (ok) this.sel.clear(); else this.rosse.forEach(m => this.sel.delete(m)); this.rosse = []; this.st = 'tocca'; });
  }
  dopo(B, s) { this.ver++; this.fra = [s, () => { this.fra = null; if (this.modo === 'cambia') this.c = B; this.avanti(); }]; }
  passi(c) { const iv = T[c.t][1]; return iv.slice(1).map((x, i) => x - iv[i]).join(' + '); }
  // ---- Il giro: accordi a tempo
  giro() {
    const s = composeBase({ seed: this.r.int(1, 1e9), bpm: this.by(70, 82, 98), form: [['A', 8, 1, 0], ['B', 8, 2, 0], ['A', 8, 2, 0], ['B', 8, 2, 0]] }), acc = []; for (let b = 0; b < s.beats; b += 4) acc.push([...new Set(s.tracks.chords.notes.filter(n => n[0] >= b && n[0] < b + 4).map(n => n[2] % 12))]);
    s.tracks.chords.notes = []; s.title = 'Il giro'; s.by = `${s.tonic === undefined ? '' : NOTE[s.tonic]} ${s.min ? 'minore' : 'maggiore'}`; this.startSong(s); this.K.x = wi(60); this.gr = []; this.i = 0;
    acc.forEach((p, i) => { const r = p[0], t = Object.keys(T).find(k => T[k][1].length === 3 && uguali(new Set(T[k][1].map(x => (x + r) % 12)), new Set(p))) || 'mag'; for (const b of this.by([0], [0, 2], [0, 1.5, 2.5])) this.gr.push({ t: (i * 4 + b) * this.spb, b: i, r, tp: t, m: p.map(x => 60 + x).sort((a, b) => a - b), got: new Map(), err: 0, st: 0 }); }); this.total = this.gr.length;
  }
  colpo(m, p, trascina) {
    const t = this.pl.pos(p.t), a = this.gr.filter(q => !q.st && t > q.t - .26 && t < q.t + this.dopoT).sort((x, y) => Math.abs(x.t - t) - Math.abs(y.t - t)); let q = a.find(q => q.m.includes(m) && !q.got.has(m));
    if (!q && !trascina) { q = a.find(q => q.m.some(x => !q.got.has(x) && this.K.vicino(p, x))); if (q) m = q.m.find(x => !q.got.has(x) && this.K.vicino(p, x)); }
    if (!q) { if (trascina) return; this.play('piano', m, 0, .5, .6); if (a[0] && !a[0].m.includes(m)) { a[0].err++; this.combo = 0; this.api.buzz(40); this.fx.say('FUORI DALL’ACCORDO', this.W / 2, this.H * .42, C.red, 22); } return; }
    this.play('piano', m, 0, 1.4, .75); q.got.set(m, t); if (q.got.size < q.m.length) return; q.st = 1; const e = Math.min(...q.got.values()) - q.t, j = judge(clamp(Math.abs(e) * .7 + q.err * .04, 0, .139)), [x, y, w] = this.K.rect(q.m[1]); this.good(j, x + w / 2, y - 10, C.mint);
  }
  get dopoT() { return Math.min(this.by(.8, .6, .42), (this.gr[1].t - this.gr[0].t) * .7); }
  move(p) { if (this.modo !== 'giro' || !this.K.held.has(p.id)) return; const m = this.K.sotto(p); if (m === null || m === this.K.held.get(p.id)) return; this.K.held.set(p.id, m); this.colpo(m, p, true); }
  lift(p) { this.K.held.delete(p.id); } cancel() { this.K.held.clear(); }
  suonaGiro(now) {
    const { g, W, H } = this, t = this.pl.pos(now), G = this.gr, h = clamp(H * .34, 130, 260), ky = H - h - 8; while (this.i < G.length && (G[this.i].st || t > G[this.i].t + this.dopoT)) { const q = G[this.i++]; if (!q.st) { q.st = 3; this.bad(W / 2, ky - 40); } }
    const q = G[this.i], pr = G.find(x => q && x.b > q.b), vic = q && q.t - t < this.by(9, 1.2, 0); this.K.draw(4, ky, W - 8, h, { nomi: this.nomi, on: (m, p) => this.colpo(m, p), fill: m => q && [...q.got.keys()].includes(m) ? C.yel : this.lv < 2 && vic && q.m.includes(m) ? C.mint : null });
    const see = this.by(3.4, 2.8, 2.4), px = (ky - H * .3) / see; g.save(); g.beginPath(); g.rect(0, H * .3, W, ky - H * .3); g.clip(); for (let i = this.i; i < G.length && G[i].t < t + see; i++) { const x = G[i], y = ky - (x.t - t) * px; if (this.lv === 2) { g.fillStyle = C.up; g.fillRect(8, y - 3, W - 16, 6); text(g, `${NOTE[x.r]} ${T[x.tp][0]}`, W / 2, y - 20, 20, C.dim); continue; } g.fillStyle = C.mid; const a = this.K.rect(x.m[0]), b = this.K.rect(x.m.at(-1)); g.fillRect(a[0], y - 13, b[0] + b[2] - a[0], 4); for (const m of x.m) { const [kx, , kw] = this.K.rect(m); g.fillStyle = x.got.has(m) ? C.yel : nero(m) ? C.sky : C.mint; g.beginPath(); g.roundRect(kx + 2, y - 22, kw - 4, 22, 5); g.fill(); } } g.restore(); g.fillStyle = C.red; g.fillRect(0, ky - 4, W, 4);
    this.hud(C.ink, this.mult > 1 ? '×' + this.mult : ''); if (t < 0) { this.say('Il giro', H * .14, 40); this.say(this.song.by, H * .14 + 34, 18, C.dim, 400); } else if (q) { this.say(`${NOTE[q.r]} ${T[q.tp][0]}`, H * .14, 42, C.mint); if (pr) this.say(`poi ${NOTE[pr.r]} ${T[pr.tp][0]}`, H * .14 + 38, 20, C.dim, 700); } if (t > this.pl.length + .8) this.byAcc();
  }
  frame(now) {
    this.begin(now); const { g, W, H } = this; if (this.modo === 'giro') { this.suonaGiro(now); return this.fx.draw(g, now); }
    const h = clamp(H * .34, 130, 260), c = this.c, es = this.st === 'esito', cam = this.modo === 'cambia', B = cam ? this.z : c; this.hud(C.ink, this.round ? `${Math.min(this.round, this.n)} di ${this.n}` : ''); const ore = this.modo === 'orecchio', guida = ore && this.lv < 2 && !es ? B?.m[0] : -1;
    if (this.fra) this.attendi(this.fra[0], this.fra[1], { k: this.round, t: '', y: H - h - 46 }); this.K.draw(4, H - h - 8, W - 8, h, { nomi: this.nomi, on: m => this.tasto(m), fill: m => this.rosse?.includes(m) ? C.red : this.sel.has(m) ? es ? C.mint : C.yel : m === guida || this.mostra === m ? '#8fd0c0' : null }); if (!B || !c) return this.fx.draw(g, now);
    const y = H * .17; if (ore && !es) { this.say('Che accordo è?', y, 36); this.say(this.lv < 2 ? `${B.m.length} note. La più bassa è quella colorata.` : `${B.m.length} note`, y + 36, 18, C.dim, 400); }
    else if (cam && !es) { this.say(`Da ${nome(c)}`, y - 22, 22, C.dim, 700); this.say(`a ${nome(B)}`, y + 16, 38, C.ink); this.say(this.lv < 2 ? `${B.come[0].toUpperCase()}${B.come.slice(1)}. Per toglierla, toccala.` : '', y + 50, 17, C.dim, 400); }
    else { this.say(nome(B), y, 42, es ? C.mint : C.ink); if (B.v) this.say(['', 'primo', 'secondo'][B.v] + ' rivolto', y + 36, 22, es ? C.mint : C.yel, 700); }
    if (es) { this.say(B.m.map(m => NOTE[m % 12]).join('  '), y + 74, 26); this.say(`Dalla fondamentale: ${this.passi(B)} tasti`, y + 104, 17, C.dim, 400); }
    if (this.st === 'tocca') { const by = H - h - 74, bw = Math.min(170, W / 2 - 20); if (ore) { this.btn('RIASCOLTA', W / 2 - bw - 6, by, bw, 50, () => this.suona(B.m), { px: 20 }); this.btn('UNA ALLA VOLTA', W / 2 + 6, by, bw, 50, () => this.sgrana(B.m), { px: 20 }); } else if (!cam) this.btn(this.aiuto ? `${this.passi(B)} TASTI` : 'AIUTO', W / 2 - bw / 2, by, bw, 50, () => { if (this.aiuto) return; this.aiuto = 1; this.mostra = B.m.find(m => m % 12 === B.r); this.after(2.5, () => { this.mostra = null; }); }, { px: 20, bg: this.aiuto ? C.mid : C.ink, fg: this.aiuto ? C.ink : C.bg }); }
    this.fx.draw(g, now);
  }
  demo(now) {
    if (this.modo === 'giro') { const t = this.pl.pos(now); for (const q of this.gr) if (!q.st && t >= q.t && t < q.t + .1) q.m.forEach(m => this.K.tocca(m, now)); return; }
    if (this.st !== 'tocca' || !this.ready(now, .3)) return; const B = this.modo === 'cambia' ? this.z : this.c, via = [...this.sel].find(m => !B.m.includes(m)), su = B.m.find(m => !this.sel.has(m)), k = via ?? su; if (k !== undefined) this.K.tocca(k, now);
  }
}
