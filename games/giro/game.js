import { Quiz, C } from '../../js/base.js';
import { MAJN, keyName } from '../../js/staff.js';
const RM = ['I', 'ii', 'iii', 'IV', 'V', 'vi', 'vii°'], SC = [0, 2, 4, 5, 7, 9, 11], Q = ['', '-', '-', '', '', '-', '°'];
export default class extends Quiz {
  constructor(api) { super(api, 8); }
  chord(d) { const x = [0, 2, 4, ...(this.lv > 1 ? [6] : [])].map(k => SC[(d + k) % 7] + 12 * Math.floor((d + k) / 7)); return { d, notes: x.map(n => { let m = this.root + n; while (m > 73) m -= 12; return m; }), b: this.root - 24 + SC[d] }; }
  next() { const r = this.r; this.tonic = this.lv ? r.int(0, 11) : 0; this.root = 60 + (this.tonic > 6 ? this.tonic - 12 : this.tonic); const pool = this.by([0, 3, 4, 5], [0, 1, 3, 4, 5], [0, 1, 2, 3, 4, 5, 6]), rest = r.shuffle(pool.filter(x => x)); this.sol = this.round % 2 ? [0, ...rest.slice(0, 3)] : r.shuffle([0, ...rest.slice(0, 3)]); this.tiles = r.shuffle(this.lv === 2 ? [...this.sol, ...rest.slice(3, 5)] : [...this.sol]); this.mine = []; this.listen(this.cadence(this.tonic, false)); }
  strum(d, at = 0, dur = 1) { const c = this.chord(d); this.play('piano', c.b, at, dur, .8); c.notes.forEach(m => this.play('piano', m, at, dur, .5)); }
  listen(w = .3) { this.state = 'ascolta'; this.t0 = this.ct + w; this.sol.forEach((d, i) => this.strum(d, this.t0 + i * 1.1, 1)); this.after(w + 4.4, () => { this.state = 'scegli'; }); }
  put(d) { if (this.state !== 'scegli') return; this.strum(d); if (this.mine.length < 4 && !this.mine.includes(d)) this.mine.push(d); }
  check() { const ok = this.sol.filter((x, i) => x === this.mine[i]).length; this.answer(ok === 4 ? 100 : ok * 20, ok === 4 ? 'GIRO GIUSTO' : `${ok} su 4`, 2.4); }
  frame(now) {
    this.begin(now, C.yel); const { H } = this, on = this.state === 'scegli', nm = d => MAJN[(this.tonic + SC[d]) % 12] + Q[d] + (this.lv > 1 ? '7' : ''); this.head(this.state === 'ascolta' ? 'Ascolta il giro' : 'Rimettilo in ordine', this.sol ? keyName(this.tonic, false) : ''); if (!this.sol) return; const k = Math.floor((now - this.t0) / 1.1);
    this.grid([0, 1, 2, 3].map(i => { const d = this.state === 'esito' ? this.sol[i] : this.mine[i]; return d === undefined ? '' : nm(d); }), H * .3, 4, 86, i => { if (on) this.mine.splice(i); }, i => ({ px: 30, bg: this.state === 'esito' ? (this.sol[i] === this.mine[i] ? C.mint : C.red) : this.state === 'ascolta' && k === i ? C.ink : 'rgba(13,37,38,.16)' }));
    this.grid(this.tiles.map(d => `${nm(d)}  ${RM[d]}`), H * .3 + 120, 2, Math.min(74, H * .1), i => this.put(this.tiles[i]), i => ({ off: !on, bg: this.mine.includes(this.tiles[i]) ? 'rgba(246,236,214,.45)' : C.ink, px: 28 })); this.grid(['Riascolta', 'Cancella', 'Controlla'], H - 76, 3, 56, i => { if (i === 0) { this.used++; this.listen(); } else if (i === 1) this.mine.pop(); else this.check(); }, i => ({ bg: C.bg, fg: C.ink, off: !on || (i === 2 && this.mine.length < 4) })); this.fx.draw(this.g, now);
  }
  demo(now) { if (this.state === 'scegli' && this.ready(now)) this.mine.length < 4 ? this.put(this.sol[this.mine.length]) : this.check(); }
}
