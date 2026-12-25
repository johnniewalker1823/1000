import { Tavolo, bt, esc } from '../../js/tavolo.js';
import { carica, scheda, TASTI, OPZ } from '../../js/parole.js';
let D; const RIGHE = { 1: 6, 2: 7, 4: 9 };
// colori di un tentativo: 2 posto giusto, 1 c'è ma altrove, 0 non c'è
const colora = (p, s) => { const o = Array(p.length).fill(0), resto = [...s]; for (let i = 0; i < p.length; i++) if (p[i] === s[i]) { o[i] = 2; resto[i] = null; } for (let i = 0; i < p.length; i++) if (!o[i]) { const k = resto.indexOf(p[i]); if (k >= 0) { o[i] = 1; resto[k] = null; } } return o; };
const COL = ['#0a1c1d', '#d79a1e', '#2f9c72'], BORDO = ['#2a5a5b', '#d79a1e', '#2f9c72'];
export default class extends Tavolo {
  static async prepara(o) { const { l, h } = OPZ(o); D = await carica(l, h); }
  constructor(api) {
    super(api); this.len = +api.opt.lunghezza || 5; this.quante = +api.opt.quante || 1; this.zh = D.l === 'zh'; this.duro = api.opt.regole === 'dure';
    // in cinese si indovina il pinyin senza toni: valgono i pinyin delle parole dell'elenco
    this.pool = [...new Set((this.zh ? D.lex.map(x => x.py) : D.lex.slice(0, [3500, 7000, 12000][this.lv]).filter(x => x.w === x.s.toLowerCase() || D.l !== 'en').map(x => x.w)).filter(w => w.length === this.len))]; this.valide = this.zh ? new Set(this.pool) : null; this.avvia();
  }
  nuova() { const fatte = new Set(this.api.load('fatte:' + D.l) || []), L = this.pool.filter(w => !fatte.has(w)); return { mete: this.r.shuffle(L.length > 20 ? L : this.pool).slice(0, this.quante), prove: [], cur: '', msg: '' }; }
  ok(w) { return this.zh ? this.valide.has(w) : D.ha(w); }
  risolta(k) { return this.s.prove.indexOf(this.s.mete[k]); }
  get max() { return RIGHE[this.quante]; }
  a_l(c) { const s = this.s; if (s.fine || s.cur.length >= this.len) return; s.cur += c; s.msg = ''; }
  a_canc() { this.s.cur = this.s.cur.slice(0, -1); this.s.msg = ''; }
  a_invio() {
    const s = this.s, w = s.cur; if (s.fine) return; const no = m => { s.msg = m; this.api.buzz(40); this.suono('no'); };
    if (w.length < this.len) return no(`Servono ${this.len} lettere.`); if (!this.ok(w)) return no(this.zh ? 'Non è il pinyin di una parola dell’elenco.' : 'Non è nel dizionario.'); if (s.prove.includes(w)) return no('L’hai già provata.');
    if (this.duro) for (const [k, m] of s.mete.entries()) { if (this.risolta(k) >= 0) continue; for (const p of s.prove) { const c = colora(p, m); for (let i = 0; i < p.length; i++) { if (c[i] === 2 && w[i] !== p[i]) return no(`La ${i + 1}ª lettera deve essere ${p[i].toUpperCase()}.`); if (c[i] === 1 && !w.includes(p[i])) return no(`Deve esserci ${p[i].toUpperCase()}.`); } } if (this.quante > 1) break; }
    s.prove.push(w); s.cur = ''; s.msg = ''; this.gira = s.prove.length - 1; this.play('pluck', 62 + 3 * s.mete.reduce((a, m) => a + colora(w, m).filter(x => x === 2).length, 0) / this.quante, 0, .3, .6);
    const tutte = s.mete.every(m => s.prove.includes(m)); if (tutte || s.prove.length >= this.max) { s.fine = tutte ? 1 : 2; this.suono(tutte ? 'vinci' : 'forte'); const f = this.api.load('fatte:' + D.l) || []; this.api.save('fatte:' + D.l, [...f, ...s.mete].slice(-1500)); const st = this.api.load('serie') || { v: 0, m: 0 }; st.v = tutte ? st.v + 1 : 0; st.m = Math.max(st.m, st.v); this.api.save('serie', st); s.serie = st; }
  }
  a_esci() { const s = this.s, n = s.prove.length, r = this.max - n; this.score = s.fine === 1 ? (r + 1) * 100 * this.quante : 0; this.fine(s.fine === 1 ? r >= 3 ? 3 : r >= 1 ? 2 : 1 : 0, [['Tentativi', `${n} su ${this.max}`], ['Vittorie di fila', s.serie?.v ?? 0], ['Serie migliore', s.serie?.m ?? 0]], s.fine === 1 ? 'Trovata' : 'Non trovata'); }
  // tastiera vera, se c'è
  dopo() { this.kd ??= addEventListener('keydown', this.kf = e => { if (this.over || document.querySelector('#over.on')) return; const k = e.key.toLowerCase(); if (k === 'enter') this.fai('invio'); else if (k === 'backspace') this.fai('canc'); else if (k.length === 1 && TASTI[D.l].join('').includes(k)) this.fai('l', k); }) || 1; this.gira = null; }
  stop() { removeEventListener('keydown', this.kf); super.stop(); }
  html() {
    const s = this.s, n = this.quante, L = this.len, px = n === 1 ? Math.min(58, 330 / L) : Math.min(34, 150 / L), h = n === 1 ? px : n === 4 ? 23 : px * .92;
    const griglia = (m, k) => { const ris = this.risolta(k); return `<div style="display:grid;grid-template-columns:repeat(${L},${px}px);gap:${n > 1 ? 3 : 5}px;justify-content:center;opacity:${ris >= 0 && n > 1 ? .55 : 1}">${Array.from({ length: this.max }, (_, r) => { const p = s.prove[r], vuota = ris >= 0 && r > ris, w = vuota ? '' : p || (r === s.prove.length && !s.fine ? s.cur : ''), c = p && !vuota ? colora(p, m) : null; return Array.from({ length: L }, (_, i) => `<span style="height:${h}px;display:grid;place-items:center;border-radius:${n > 1 ? 4 : 7}px;font:800 ${Math.min(px, h) * .58}px/1 Body,sans-serif;background:${c ? COL[c[i]] : 'transparent'};box-shadow:inset 0 0 0 2px ${c ? BORDO[c[i]] : w[i] ? 'var(--dim)' : '#1b4243'};color:${c && c[i] ? '#0d2526' : 'var(--ink)'}${this.gira === r && !vuota ? `;animation:cade .3s ${i * .06}s both` : ''}">${(w[i] || '').toUpperCase()}</span>`).join(''); }).join('')}</div>`; };
    const st = {}; for (const [k, m] of s.mete.entries()) { const ris = this.risolta(k); s.prove.forEach((p, r) => { if (ris >= 0 && r > ris) return; colora(p, m).forEach((c, i) => { (st[p[i]] ??= Array(n).fill(-1))[k] = Math.max(st[p[i]][k], c); }); }); }
    const tasto = c => { const v = st[c], tutto = v && v.every((x, k) => x === 0 || x < 0 && this.risolta(k) >= 0), f = v ? n === 1 ? v[0] < 0 ? '' : COL[v[0]] : `conic-gradient(${[0, 1, 3, 2].slice(0, n).map((k, i) => `${v[n === 4 ? [1, 3, 2, 0][i] : 1 - i] > 0 ? COL[v[n === 4 ? [1, 3, 2, 0][i] : 1 - i]] : '#163a3b'} ${i * 360 / n}deg ${(i + 1) * 360 / n}deg`).join(',')})` : ''; return `<button class="tb c" data-a="l" data-v="${c}" lang="${D.l}" style="flex:1;min-width:0;min-height:52px;padding:0;font-size:20px${f ? `;background:${tutto ? COL[0] : f}` : ''}${tutto ? ';color:#55716f' : v && Math.max(...v) > 0 && n === 1 ? ';color:#0d2526' : ''}">${c.toUpperCase()}</button>`; };
    const righe = TASTI[D.l], tast = righe.map((r, i) => `<div style="display:flex;gap:4px">${i === righe.length - 1 ? `<button class="tb y c" data-a="invio" data-no style="flex:1.7;min-width:0;min-height:52px;padding:0;font-size:15px">Invio</button>` : ''}${[...r].map(tasto).join('')}${i === righe.length - 1 ? `<button class="tb c" data-a="canc" data-no style="flex:1.5;min-width:0;min-height:52px;padding:0;font-size:20px" aria-label="Cancella">⌫</button>` : ''}</div>`).join('');
    const schede = s.mete.map(m => this.zh ? D.lex.filter(x => x.py === m).slice(0, 3).map(x => scheda(D, x.w)).join('') : scheda(D, m)).join('');
    return `<div style="padding-right:56px;min-height:30px" class="dim">${this.zh ? 'Pinyin senza toni, ' : ''}${L} lettere · tentativo ${Math.min(s.prove.length + 1, this.max)} di ${this.max}</div><div style="display:grid;gap:12px;grid-template-columns:${n > 1 ? '1fr 1fr' : '1fr'}">${s.mete.map(griglia).join('')}</div><p style="text-align:center;min-height:24px;margin:0">${esc(s.msg)}</p>${s.fine ? `<h2>${s.fine === 1 ? 'Trovata' : 'La soluzione'}</h2>${schede}<div class="giu">${bt('Continua', 'esci', '', { c: 'p c' })}</div>` : `<div class="giu" style="display:grid;gap:5px;padding-bottom:8px">${tast}</div>`}`;
  }
  // il giocatore automatico prova parole coerenti con i colori visti
  mossa() { const s = this.s; if (s.fine) return ['esci']; if (s.cur.length === this.len) return ['invio']; if (!this.pens || !this.pens.startsWith(s.cur) || !s.cur) { const k = s.mete.findIndex((_, k) => this.risolta(k) < 0), L = this.pool.filter(w => !s.prove.includes(w) && s.prove.every(p => colora(p, s.mete[k]).join() === colora(p, w).join())); this.pens = this.r.pick(L); } return ['l', this.pens[s.cur.length]]; }
}
