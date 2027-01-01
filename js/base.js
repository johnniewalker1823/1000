// Base dei giochi: punteggio, pulsanti, tastiera, cadenze, frasi e temporizzatori legati all'audio.
import { text, clamp, judge, rng } from './util.js';
import { Player } from './audio.js';
import { getSong } from './music.js';
import { store } from './store.js';
import { segna, togli } from './turno.js';

export const C = { bg: '#0d2526', deep: '#0a1c1d', up: '#163a3b', mid: '#2a5a5b', ink: '#f6ecd6', dim: '#a9c0b6', red: '#ff5a3c', yel: '#ffc233', mint: '#5fe0b0', sky: '#6cc4ff', pink: '#ff8fb8', brown: '#c98a5a' };
export const LANE = [C.red, C.yel, C.mint, C.sky, C.pink, C.brown, C.ink];
export const MAJ = [0, 2, 4, 5, 7, 9, 11], MIN = [0, 2, 3, 5, 7, 8, 10];
export const NOTE = ['do', 'do♯', 're', 'mi♭', 'mi', 'fa', 'fa♯', 'sol', 'la♭', 'la', 'si♭', 'si'];
const BLACK = [1, 3, 6, 8, 10];

// secondi d'attesa dopo un esito: giusto si passa in fretta, sbagliato si guarda con calma, e in più il tempo di leggere. 0 = c'è troppo da leggere, si aspetta un tocco
const RIT = { calmo: 1, normale: .85, svelto: .65 };
export const quanto = (ok, testo = '') => { const n = String(testo ?? '').replace(/<[^>]*>/g, ' ').split(/\s+/).filter(x => /[\p{L}\d]/u.test(x)).length; return n > 45 ? 0 : Math.round(((ok ? 1.2 : 2.4) + n * (ok ? .2 : .28)) * (RIT[store.get('ritmo', 'calmo')] || 1) * 10) / 10; };
export class Base {
  constructor(api) {
    this.api = api; this.A = api.audio; this.bus = this.A.bus(1); this.score = 0; this.combo = 0; this.maxCombo = 0; this.hits = 0; this.perf = 0; this.total = 0;
    this.ui = []; this.q = []; this.r = rng(Math.random() * 1e9); this.lv = Math.max(0, ['facile', 'medio', 'difficile'].indexOf(api.opt.livello)); this.now = this.A.heard(performance.now()); this.dt = 0; this.dm = 0; this.over = false;
  }
  get g() { return this.api.g; } get W() { return this.api.W; } get H() { return this.api.H; } get fx() { return this.api.fx; } get ct() { return this.A.ora; }
  by(a, b, c) { return [a, b, c][this.lv]; }
  play(inst, m = 0, at = 0, d = .3, v = .8) { this.A.play(inst, m, at, d, v, this.bus); }
  after(s, fn) { this.q.push([this.now + s, fn]); }
  begin(now, color = C.bg) {
    this.dt = clamp(now - this.now, 0, .05); this.now = now; this.ui = []; this.g.fillStyle = color; this.g.fillRect(0, 0, this.W, this.H);
    const due = this.q.filter(x => x[0] <= now); if (due.length) { this.q = this.q.filter(x => x[0] > now); due.forEach(x => x[1]()); }
    if (this.chiTocca && (!this.el || this.turnoVivo)) segna(this, this.chiTocca());
  }
  btn(label, x, y, w, h, fn, o = {}) {
    const g = this.g; g.globalAlpha = o.off ? .35 : 1; g.fillStyle = o.bg || C.ink; g.beginPath(); g.roundRect(x, y, w, h, 9); g.fill();
    if (label !== '') text(g, label, x + w / 2, y + h / 2 + 1, o.px || Math.min(26, h * .55), o.fg || C.bg); g.globalAlpha = 1; if (o.off) return; if (o.seg !== undefined) { this.attendi(o.seg, fn, { t: '', k: label, x: x + 12, y: y + h - 24, w: w - 24, fg: o.fg || C.bg }); this.ui.push({ x, y, w, h, fn: q => q?.id === undefined ? this._parti() : this.ui[0].fn(q), k: label }); return; } this.ui.push({ x, y, w, h, fn, k: label }); // seg: il tasto fa anche da attesa, vedi attendi
  }
  // Griglia di pulsanti: opts(i) restituisce colori o stato
  grid(items, y, cols, h, fn, opts, gap = 8) { const w = Math.min(this.W - 24, 620), x0 = (this.W - w) / 2, cw = (w - gap * (cols - 1)) / cols; items.forEach((s, i) => this.btn(s, x0 + (i % cols) * (cw + gap), y + Math.floor(i / cols) * (h + gap), cw, h, p => fn(i, p), opts?.(i))); }
  // Attesa dopo un esito nei giochi disegnati, da chiamare a ogni fotogramma al posto di un tasto «Avanti»: una barra sottile, e alla fine fn().
  // Un tocco dovunque (dove non c'è un altro tasto) anticipa, un dito tenuto giù sospende. sec 0 = si aspetta il tocco. o: x, y, w della barra, fg, t scritta, k = quale attesa è (se cambia si ricomincia)
  attendi(sec, fn, o = {}) {
    const g = this.g, w = o.w || Math.min(this.W - 40, 200), x = o.x ?? (this.W - w) / 2, y = o.y ?? this.H - 40; let a = this._att; if (!a || a.k !== o.k || this.now - a.u > .4) a = this._att = { k: o.k, t: 0, da: this.now, giu: new Map() }; a.u = this.now; a.sec = sec; a.fn = fn; if (!a.giu.size) a.t += this.dt; const p = sec ? clamp(a.t / sec, 0, 1) : 0, c = o.fg || C.yel;
    if (o.t !== '') text(g, o.t || 'Tocca per proseguire', x + w / 2, y + 2, 15, o.dim || o.fg || C.dim, 'center', 700); if (sec) { g.globalAlpha = .25; g.fillStyle = c; g.beginPath(); g.roundRect(x, y + 16, w, 5, 2.5); g.fill(); g.globalAlpha = 1; g.beginPath(); g.roundRect(x, y + 16, Math.max(5, w * p), 5, 2.5); g.fill(); }
    this.ui.unshift({ x: 0, y: 0, w: this.W, h: this.H, fn: q => { if (this.now > a.da + .35 && q.id !== undefined) a.giu.set(q.id, [q.x, q.y, this.now]); } }); if (sec && a.t >= sec) this._parti();
  }
  _parti() { const a = this._att; if (!a) return; this._att = null; this._sordo = this.now + .3; a.fn(); }
  down(p) { if (this.now < (this._sordo || 0) && p.id !== undefined) return; for (let i = this.ui.length - 1; i >= 0; i--) { const b = this.ui[i]; if (p.x >= b.x && p.x < b.x + b.w && p.y >= b.y && p.y < b.y + b.h) { this.api.buzz(8); b.fn(p); return; } } this.touch?.(p); }
  say(s, y, px, color = C.ink, w = 800) { text(this.g, s, this.W / 2, y, px, color, 'center', w); }
  hud(color = C.ink, sub = '') { text(this.g, Math.round(this.score).toLocaleString('it-IT'), 18, 30, 34, color, 'left'); if (sub) text(this.g, sub, 18, 61, 17, color, 'left', 700); if (this.lives !== undefined) for (let i = 0; i < this.lives; i++) { this.g.fillStyle = color === C.bg ? '#d93a1e' : C.red; this.g.beginPath(); this.g.arc(this.W - 78 - i * 20, 28, 7, 0, 7); this.g.fill(); } }
  get mult() { return Math.min(4, 1 + Math.floor(this.combo / 10)); }
  good(j, x, y, color) { this.combo++; this.maxCombo = Math.max(this.combo, this.maxCombo); this.hits++; if (j.pts === 300) this.perf++; this.score += j.pts * this.mult; this.api.buzz(12); this.fx.burst(x, y, color || j.color, 9); this.fx.say(j.name, x, y - 44, j.color, 26); }
  bad(x, y, s = 'MANCATO') { if (this.combo > 9) this.api.buzz(40); this.combo = 0; if (x !== undefined) this.fx.say(s, x, y, C.dim, 22); }
  end(stars, stats = [], title) { if (this.over) return; this.over = true; this.api.finish({ score: Math.max(0, this.score), stars, stats, title }); }
  byAcc(extra = []) { const a = this.hits / Math.max(1, this.total); this.end(a >= .93 ? 3 : a >= .78 ? 2 : a >= .5 ? 1 : 0, [['Note prese', `${this.hits} su ${this.total}`], ['Perfette', this.perf], ['Serie migliore', this.maxCombo], ...extra], this.song?.title); }
  startSong(s, o = {}) { this.song = typeof s === 'string' ? getSong(s) : s; this.pl = new Player(this.song, { delay: 2.6, ...o }); if (o.count !== 0) this.pl.countIn(this.song.bar || 4); this.spb = this.pl.spb; return this.pl; }
  ready(now, gap = .25) { if (now < this.dm) return false; this.dm = now + gap; return true; } // per il giocatore automatico
  // I–IV–V7–I. Restituisce la durata
  cadence(tonic, min, at = this.ct + .15) {
    const t = 60 + (tonic > 6 ? tonic - 12 : tonic), k = min ? 3 : 4, s = .5;
    [[0, [0, k, 7]], [5, [0, 5, k + 5]], [-5, [-1, 2, 5, 7]], [0, [0, k, 7]]].forEach(([b, up], i) => { const d = i === 3 ? 1 : .44; this.play('piano', t - 12 + b, at + i * s, d, .6); up.forEach(x => this.play('piano', t + x, at + i * s, d, .42)); });
    return at - this.ct + 4 * s + .7;
  }
  phrase(len, tonic, min, lo, hi, { chrom = 0, rhythm = true, scale = min ? MIN : MAJ } = {}) {
    const r = this.r, pool = []; for (let m = lo; m <= hi; m++) if (scale.includes((m - tonic + 120) % 12)) pool.push(m);
    let i = r.int(0, pool.length - 1), dir = r.pick([-1, 1]), b = 0; const out = [];
    for (let k = 0; k < len; k++) {
      let m = pool[i]; if (chrom && k && k < len - 1 && r() < chrom) m = clamp(m + r.pick([-1, 1]), lo, hi);
      const d = k === len - 1 ? 1 : rhythm ? r.pick([1, 1, .5, .5, 1.5]) : 1; out.push({ m, b, d }); b += d;
      if (r() < .3) dir = -dir; const st = r() < .3 ? 2 : 1; if (i + dir * st < 0 || i + dir * st >= pool.length) dir = -dir; i = clamp(i + dir * st, 0, pool.length - 1);
    }
    const rest = pool.filter(m => [0, min ? 3 : 4, 7].includes((m - tonic + 120) % 12)), z = out.at(-1); z.m = rest.reduce((a, m) => Math.abs(m - z.m) < Math.abs(a - z.m) ? m : a); return out;
  }
  playPhrase(ph, at, spb, inst = 'piano') { ph.forEach(n => this.play(inst, n.m, at + n.b * spb, n.d * spb, .85)); const z = ph.at(-1); return (z.b + z.d) * spb; }
  // Tastiera: fill(m) colore opzionale, note(m, p) quando si suona
  kb(lo, hi, o = {}) {
    const g = this.g, h = o.h || clamp(this.H * .32, 120, 250), y = o.y ?? this.H - h - 12, w = Math.min(this.W - 10, 760), x0 = (this.W - w) / 2, whites = []; for (let m = lo; m <= hi; m++) if (!BLACK.includes(m % 12)) whites.push(m);
    const kw = w / whites.length, held = this.heldKeys ||= new Map(), rect = m => { const wi = whites.indexOf(m); if (wi >= 0) return [x0 + wi * kw, y, kw, h]; const a = whites.indexOf(m - 1); return [x0 + (a + 1) * kw - kw * .32, y, kw * .64, h * .6]; }; this.keyRect = rect;
    for (const bl of [false, true]) for (let m = lo; m <= hi; m++) {
      if (BLACK.includes(m % 12) !== bl) continue; const [x, yy, ww, hh] = rect(m); g.fillStyle = [...held.values()].includes(m) ? C.sky : o.fill?.(m) || (bl ? '#0d2526' : C.ink); g.fillRect(x + 1, yy, ww - 2, hh); if (bl) { g.strokeStyle = C.mid; g.lineWidth = 1; g.strokeRect(x + 1, yy, ww - 2, hh); }
      if (o.dot !== undefined && m % 12 === o.dot) { g.fillStyle = bl ? C.ink : C.bg; g.beginPath(); g.arc(x + ww / 2, yy + hh - 14, 5, 0, 7); g.fill(); }
      this.ui.push({ x, y: yy, w: ww, h: hh, fn: p => { held.set(p.id, m); (o.on || (k => this.note(k, p)))(m, p); } });
    }
    return y;
  }
  tapKey(m, t) { const [x, y, w, h] = this.keyRect(m); this.down({ id: 'k', x: x + w / 2, y: y + h - 4, t }); this.heldKeys.delete('k'); }
  up(p) { this.heldKeys?.delete(p.id); const a = this._att, d = a?.giu.get(p.id); if (d) { a.giu.delete(p.id); if (this.now - d[2] < .45 && Math.hypot(p.x - d[0], p.y - d[1]) < 14) this._parti(); return; } this.lift?.(p); }
  cancel() { this.heldKeys?.clear(); this._att?.giu.clear(); }
  stop() { this.over = true; togli(this); this.pl?.stop(); this.bus.disconnect(); this.close?.(); }
}
export { text, clamp, judge };

// Prove d'orecchio a turni: next() prepara, answer(ok, punti) passa oltre
export class Quiz extends Base {
  constructor(api, n = 10) { super(api); this.n = n; this.round = 0; this.right = 0; this.state = 'attesa'; this.after(.5, () => this.advance()); }
  advance() { if (this.round >= this.n) return this.end(this.score >= this.n * 85 ? 3 : this.score >= this.n * 65 ? 2 : this.score >= this.n * 35 ? 1 : 0, [['Risposte giuste', `${this.right} su ${this.n}`], ...(this.stats?.() || [])]); this.round++; this.used = 0; this.next(); }
  answer(pts, msg, wait = 1.6) { // pts 0..100
    pts = Math.round(clamp(pts / (1 + this.used * .25), 0, 100)); this.score += pts; const ok = pts > 0; if (pts >= 50) this.right++; this.state = 'esito'; this.play('pluck', pts >= 50 ? 84 : 55, 0, .3, .6); this.fx.say(msg || (ok ? '+' + pts : 'SBAGLIATO'), this.W / 2, this.H * .2, C.bg, 40); if (ok) this.fx.burst(this.W / 2, this.H * .2, C.bg, 14); this.fra = wait;
  }
  // dopo l'esito si passa oltre da soli, con la barra sottile in fondo; un tocco dovunque anticipa (vedi attendi)
  begin(now, color) { super.begin(now, color); if (this.fra && !this.over) this.attendi(this.fra, () => { this.fra = 0; this.zitto?.(); this.advance(); }, { t: '', k: this.round, y: this.H - 23, w: this.W - 40, fg: C.bg }); }
  down(p) { if (this.fra && p.id !== undefined) { if (this._att) this.ui[0]?.fn(p); return; } super.down(p); }
  head(title, sub = '') { this.hud(C.bg, `${this.round} di ${this.n}`); if (this.state === 'esito') return; this.say(title, this.H * .135 + 14, 40, C.bg); if (sub) this.say(sub, this.H * .135 + 46, 16, C.bg, 400); }
}
