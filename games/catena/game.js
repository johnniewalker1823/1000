import { Tavolo, bt, esc } from '../../js/tavolo.js';
import { carica, scheda, TASTI, OPZ } from '../../js/parole.js';
let D; const NOMI = ['Livia', 'Bruno', 'Irene'];
export default class extends Tavolo {
  static async prepara(o) { const { l, h } = OPZ(o); D = await carica(l, h); }
  constructor(api) {
    super(api); this.zh = D.l === 'zh'; this.k = this.zh ? 1 : +api.opt.lettere || 2; this.sec = +(api.opt.tempo ?? 25); this.suoni = this.zh && api.opt.cinese === 'suono'; this.prima = null;
    if (this.zh) { this.ini = {}; for (const x of D.lex) if (x.w.length > 1) { (this.ini[this.suoni ? this.sil(x, 0) : x.w[0]] ??= []).push(x.w); } }
    else { this.ini = {}; for (const x of D.lex) if (x.w.length >= 4) (this.ini[x.w.slice(0, this.k)] ??= []).push(x.w); }
    this.avvia(); this.score = this.s.pt;
  }
  // sillaba (senza tono) del primo o dell'ultimo carattere
  sil(x, dove) { const c = dove ? x.w.at(-1) : x.w[0], y = D.per.get(c); if (y) return y.py; const p = x.py; if (x.w.length === 2) { const q = D.per.get(dove ? x.w[0] : x.w[1])?.py; if (q && (dove ? p.startsWith(q) : p.endsWith(q))) return dove ? p.slice(q.length) : p.slice(0, -q.length); } return c; }
  coda(w) { return this.zh ? this.suoni ? this.sil(D.per.get(w), 1) : w.at(-1) : w.slice(-this.k); }
  testa(w) { return this.zh ? this.suoni ? this.sil(D.per.get(w), 0) : w[0] : w.slice(0, this.k); }
  nuova() { const L = D.lex.slice(0, this.zh ? 4000 : 2500).filter(x => x.w.length > (this.zh ? 1 : 3) && (this.ini[this.coda(x.w)] || []).length > (this.zh ? 2 : 8)), n = +this.api.opt.avversari || 1; const w = this.r.pick(L).w; return { cat: [[-1, w]], vite: Array(n + 1).fill(3), di: 0, cur: '', pt: 0, t: 0, msg: '', max: 1 }; }
  get serve() { return this.coda(this.s.cat.at(-1)[1]); }
  a_l(c) { const s = this.s; if (s.di || s.cur.length > 16) return; s.cur += c; s.msg = ''; }
  a_canc() { this.s.cur = this.s.cur.slice(0, -1); this.s.msg = ''; }
  perche(w) { const s = this.s; if (!w) return ''; if (this.testa(w) !== this.serve) return `Deve cominciare con ${this.serve.toUpperCase()}.`; if (w.length < (this.zh ? 2 : 4)) return 'Servono almeno quattro lettere.'; if (!D.ha(w)) return this.zh ? 'Non è nell’elenco.' : 'Non è nel dizionario.'; if (s.cat.some(x => x[1] === w)) return 'È già stata detta.'; return null; }
  a_invio(w) { const s = this.s; if (s.di || s.fin) return; w = w || (this.zh ? '' : this.serve + s.cur); const e = this.perche(w); if (e !== null) { s.msg = e; if (e) { this.api.buzz(40); this.suono('no'); } return; } this.metti(0, w); }
  metti(k, w) { const s = this.s; s.cat.push([k, w]); s.cur = ''; s.t = 0; s.msg = ''; if (!k) { s.pt += this.zh ? w.length * 5 : w.length + Math.max(0, w.length - 7) * 2; this.score = s.pt; } this.suono(k ? 'carta' : 'si'); this.avanti(k); }
  // chi non trova niente perde una vita e la catena riparte da una parola nuova
  sbaglia(k) { const s = this.s; s.vite[k]--; s.cur = ''; s.t = 0; const L = (this.ini[this.serve] || []).filter(w => !s.cat.some(x => x[1] === w)), es = L.slice(0, 3); s.msg = `${k ? NOMI[k - 1] + ' non trova' : 'Non hai trovato'} niente con ${this.serve.toUpperCase()}. ${es.length ? 'Andava bene: ' + es.join(', ') + '.' : 'Nel dizionario non c’era quasi nulla.'}`; this.suono('forte'); if (!s.vite[0] || s.vite.slice(1).every(v => !v)) { s.fin = true; return; } const P = Object.entries(this.ini).filter(([, x]) => x.length > (this.zh ? 3 : 15)).map(x => x[0]), M = D.lex.slice(0, 4000).filter(x => x.w.length > (this.zh ? 1 : 3) && P.includes(this.coda(x.w)) && !s.cat.some(y => y[1] === x.w)); s.cat.push([-1, this.r.pick(M).w]); this.avanti(k); }
  avanti(k) { const s = this.s; do k = (k + 1) % s.vite.length; while (!s.vite[k]); s.di = k; s.t = 0; this.attesa = k ? this.now + 1.2 + this.r() * 2.2 : undefined; }
  a_resa() { this.sbaglia(0); }
  // l'avversario conosce le parole più comuni; quando può sceglie finali difficili
  computer(k) { const s = this.s, noti = [2500, 6000, 99999][this.lv], dette = new Set(s.cat.map(x => x[1])), L = (this.ini[this.serve] || []).filter(w => !dette.has(w) && D.per.get(w).i < noti); if (!L.length || this.r() < [.1, .04, .01][this.lv]) return this.sbaglia(k); const v = w => (this.ini[this.coda(w)] || []).length; const c = [...Array(1 + this.lv * 3)].map(() => this.r.pick(L)).filter(w => v(w) > 0 || this.lv === 2); this.metti(k, c.sort((a, b) => v(a) - v(b))[0] || L[0]); }
  chiTocca() { const s = this.s; return s.fin ? '' : s.di ? { n: NOMI[s.di - 1], c: '#ff9fc4' } : 'tu'; }
  tempo(now) {
    const s = this.s, d = Math.min(.2, Math.max(0, now - (this.prima ?? now))); this.prima = now; if (s.fin) return;
    if (s.di) { this.attesa ??= now + 1.5; if (now >= this.attesa) { this.attesa = undefined; this.computer(s.di); this.salva(); this.disegna(); } return; }
    if (!this.sec) return; s.t += d; const b = this.el.querySelector('#tm'); if (b) { b.style.width = Math.max(0, 100 - s.t / this.sec * 100) + '%'; b.style.background = this.sec - s.t < 6 ? 'var(--red)' : 'var(--mint)'; } if (s.t >= this.sec) { this.sbaglia(0); this.salva(); this.disegna(); }
  }
  a_leggi(w) { this.s.letta = this.s.letta === w ? null : w; }
  a_esci() { const s = this.s, v = s.vite[0] > 0, mie = s.cat.filter(x => !x[0]).map(x => x[1]); this.fine(v ? s.vite[0] > 1 ? 3 : 2 : mie.length > 11 ? 1 : 0, [['Le tue parole', mie.length], ['Catena', s.cat.length], ['Più lunga', [...mie].sort((a, b) => b.length - a.length)[0] || 'nessuna']], v ? 'Hai vinto' : 'Hai perso'); }
  html() {
    const s = this.s, z = `lang="${D.l === 'zh' ? 'zh-Hans' : D.l}"`, serve = this.serve, ult = s.cat.at(-1)[1], cand = this.zh && s.cur.length > 1 ? D.lex.filter(x => x.w.length > 1 && x.py.startsWith(s.cur)).slice(0, 12) : [];
    const cat = s.cat.map(([k, w], i, a) => { const c = this.zh ? 1 : this.k, last = i === a.length - 1; return `<button data-a="leggi" data-v="${esc(w)}" data-no ${z} style="padding:6px 7px;min-width:40px;border-radius:9px;${last ? 'background:#0a1c1d;box-shadow:inset 0 0 0 2px var(--yel);' : ''}font:700 22px/28px Body,sans-serif;text-align:left;color:var(--${k < 0 ? 'dim' : k ? 'pink' : 'mint'})">${esc(w.slice(0, -c))}<span style="color:var(--yel)">${esc(w.slice(-c))}</span></button>`; }).join('');
    const tast = TASTI[D.l].map((r, i, R) => `<div style="display:flex;gap:4px">${[...r].map(c => `<button class="tb c" data-a="l" data-v="${c}" lang="${D.l}" style="flex:1;min-width:0;min-height:50px;padding:0;font-size:20px"${s.di ? ' disabled' : ''}>${c.toUpperCase()}</button>`).join('')}${i === R.length - 1 ? `<button class="tb c" data-a="canc" data-no style="flex:1.5;min-width:0;min-height:50px;padding:0" aria-label="Cancella">⌫</button>` : ''}</div>`).join('');
    return `<div style="display:flex;gap:16px;padding-right:56px">${s.vite.map((v, i) => `<span style="${s.di === i ? 'color:var(--yel)' : v ? '' : 'opacity:.4'}">${i ? NOMI[i - 1] : 'Tu'} <b>${'●'.repeat(v)}<span style="opacity:.25">${'●'.repeat(3 - v)}</span></b></span>`).join('')}<b style="margin-left:auto">${s.pt}</b></div>
<div id="cat" style="flex:1 1 0;min-height:88px;overflow-y:auto;overscroll-behavior:contain;display:flex;flex-wrap:wrap;gap:2px 6px;align-content:flex-start">${cat}</div>${s.letta ? `<div style="max-height:132px;overflow-y:auto">${scheda(D, s.letta)}</div>` : ''}<p style="margin:0;font-size:16px;line-height:20px;min-height:60px">${esc(s.msg)}</p>
${s.fin ? `<div class="giu">${bt('Continua', 'esci', '', { c: 'p c' })}</div>` : `<div class="giu" style="display:grid;gap:6px;padding-bottom:8px"><div style="height:6px;background:#0a1c1d;border-radius:3px;overflow:hidden"><i id="tm" style="display:block;height:100%;width:100%"></i></div>
<div ${z} style="height:50px;overflow:hidden;white-space:nowrap;background:#0a1c1d;border-radius:10px;padding:6px 14px;font:800 28px/38px Body,sans-serif">${s.di ? `<span class="dim" style="font-size:18px">Tocca a ${NOMI[s.di - 1]}</span>` : this.zh ? `<span style="color:var(--yel)">${this.suoni ? serve : ult.at(-1)}…</span> ${s.cur || '<span class="dim" style="font-size:16px">scrivi il pinyin della parola</span>'}` : `<span style="color:var(--yel)">${serve.toUpperCase()}</span>${s.cur.toUpperCase()}`}</div>
${this.zh ? `<div class="riga" style="height:96px;overflow-y:auto;align-content:start" ${z}>${cand.map(x => bt(x.w, 'invio', x.w, { s: 'flex:none;min-height:44px;font-size:22px;padding:4px 12px' })).join('')}</div>` : ''}${tast}<div class="g2"><button class="tb c" data-a="resa" data-no${s.di ? ' disabled' : ''}>Non mi viene (−1 vita)</button>${this.zh ? '' : bt('Invio', 'invio', '', { c: 'y c', off: !!s.di || !s.cur })}</div></div>`}`;
  }
  // la catena scorre da sola nel suo riquadro: ogni parola resta dov'è nata, e quando ne arriva una nuova si va in fondo
  scorri() { const c = this.el.querySelector('#cat'), n = this.s.cat.length; if (!c) return; if (this.catN !== n) { this.catN = n; c.scrollTop = c.scrollHeight; } else { c.scrollTop = this.catY || 0; const b = this.s.letta && [...c.children].find(x => x.dataset.v === this.s.letta); if (b && b.offsetTop + b.offsetHeight > c.offsetTop + c.scrollTop + c.clientHeight) b.scrollIntoView({ block: 'nearest' }); } this.catY = c.scrollTop; c.onscroll = () => { this.catY = c.scrollTop; }; }
  dopo() { this.scorri(); this.kf || addEventListener('keydown', this.kf = e => { if (this.over) return; const k = e.key.toLowerCase(); if (k === 'enter') this.fai('invio'); else if (k === 'backspace') this.fai('canc'); else if (k.length === 1 && TASTI[D.l].join('').includes(k)) this.fai('l', k); }); }
  stop() { removeEventListener('keydown', this.kf); super.stop(); }
  mossa() { const s = this.s; if (s.fin) return ['esci']; if (s.di) return ['nulla']; const L = (this.ini[this.serve] || []).filter(w => !s.cat.some(x => x[1] === w)), w = this.meta?.[0] === s.cat.length ? this.meta[1] : L[Math.floor(this.r() * L.length)]; if (!w || s.cat.length > 60 && this.r() < .3) return ['resa']; this.meta = [s.cat.length, w]; if (this.zh) return ['invio', w]; const r = w.slice(this.k); return s.cur.length < r.length ? ['l', r[s.cur.length]] : ['invio']; }
}
