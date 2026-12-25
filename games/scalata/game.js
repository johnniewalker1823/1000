import { Tavolo, bt, barra, esc } from '../../js/tavolo.js';
import { CARTE, POTERI, NEMICI, GRUPPI, RELIQUIE, EVENTI } from './dati.js';
const NODI = { lotta: ['Combattimento', 'var(--red)'], elite: ['Nemico scelto', 'var(--viola)'], riposo: ['Riposo', 'var(--mint)'], bottega: ['Bottega', 'var(--yel)'], evento: ['Ignoto', 'var(--sky)'], boss: ['Il signore del piano', 'var(--red)'] };
const FIG = { // figure essenziali, colorate per nemico
  lupo: 'M10 70l8-30 12-6 26 2 14-18 6 10 14 4-6 12-10 4-4 24h-7l-2-18-24 0-6 18h-7l0-20-8 6z', uomo: 'M50 8a11 11 0 1 1-.1 0zM34 36h32l6 30-9 2-4-14 1 38H53l-3-24-3 24H40l1-38-4 14-9-2z', verme: 'M10 78c0-30 14-30 18-14s12 14 14-8 20-34 38-18-4 30-14 24c4 14-10 26-24 24z', mago: 'M50 4l14 26-6 4 14 54H28l14-54-6-4z', ragno: 'M50 34a18 16 0 1 1-.1 0zM34 44L10 28l-4 18 4-10 22 14zM66 44l24-16 4 18-4-10-22 14zM34 56L8 64l0 20 5-16 23-4zM66 56l26 8 0 20-5-16-23-4z', spettro: 'M26 90V40c0-34 48-34 48 0v50l-8-10-8 10-8-10-8 10-8-10z', ali: 'M50 20a10 10 0 1 1-.1 0zM42 40L6 16l6 46 26-10 2 38h20l2-38 26 10 6-46-36 24z' };
export const testo = (f) => { const o = []; const s = (n, a, b) => n === 1 ? a : b;
  if (f.dan) o.push(`${f.dan[0]} danni${f.dan[1] ? `, ${f.dan[1]} volte` : ''}`); if (f.tutti) o.push(`${f.tutti[0]} danni a tutti${f.tutti[1] ? `, ${f.tutti[1]} volte` : ''}`); if (f.grazia) o.push(`${f.grazia} danni, doppi sotto metà vita`); if (f.x) o.push(`${f.x} danni a tutti per ogni energia`); if (f.corpo) o.push('Danni pari al tuo blocco');
  if (f.blo) o.push(`${f.blo} blocco`); if (f.bloX) o.push('Raddoppia il blocco'); if (f.vul) o.push(`Vulnerabile ${f.vul}`); if (f.deb) o.push(`Debole ${f.deb}`); if (f.vel) o.push(`Veleno ${f.vel}`); if (f.velT) o.push(`Veleno ${f.velT} a tutti`); if (f.velX) o.push(`Veleno ×${f.velX}`);
  if (f.for) o.push(`Forza +${f.for}`); if (f.des) o.push(`Destrezza +${f.des}`); if (f.spi) o.push(`Spine ${f.spi}`); if (f.cura) o.push(`Cura ${f.cura}`); if (f.perdi) o.push(`Perdi ${f.perdi} vita`); if (f.ene) o.push(`+${f.ene} energia`); if (f.pesca) o.push(`Pesca ${f.pesca}`); if (f.brucia) o.push('Scarta 1 a caso'); if (f.pot) o.push(POTERI[f.pot[0]](f.pot[1])); if (f.esa) o.push('Si consuma'); return o.join('. ') + (o.length ? '.' : 'Non si può giocare.'); };
export default class extends Tavolo {
  static musica = 'epico:oscuro:92'; static vol = .3;
  constructor(api) { super(api); this.sel = null; this.avvia(); this.score = this.s.punti; }
  nuova() {
    const hp = this.by(82, 74, 66), s = { pagina: 'mappa', hp, max: hp, oro: 60, atto: 0, passo: 0, punti: 0, mazzo: [...Array(5).fill('fendente'), ...Array(4).fill('parata'), 'spallata'].map(x => [x, 0]), rel: ['sasso'], pen: 0, visti: [] };
    this.s = s; this.mappa(); return s;
  }
  // ogni atto: sette tappe con due o tre strade, poi il signore del piano
  mappa() { const r = this.r, s = this.s; s.strade = [...Array(7)].map((_, i) => i === 0 ? ['lotta', 'lotta'] : i === 3 ? ['bottega', 'evento', 'elite'] : i === 6 ? ['riposo', 'bottega'] : r.shuffle(['lotta', r.pick(['evento', 'lotta', 'evento']), i > 1 ? r.pick(['elite', 'riposo', 'evento']) : 'evento'])).concat([['boss']]); }
  /* ---- aiuti per eventi e premi ---- */
  oro(n) { this.s.oro += n; } cura(n) { this.s.hp = Math.min(this.s.max, this.s.hp + n); } ferisci(n) { this.s.hp = Math.max(1, this.s.hp - n); }
  reliquia() { const s = this.s, l = Object.keys(RELIQUIE).filter(k => !s.rel.includes(k)); if (!l.length) { s.oro += 80; return 'Non c’è più niente da trovare: 80 monete.'; } const k = this.r.pick(l); s.rel.push(k); if (k === 'cuore') { s.max += 15; s.hp += 15; } if (k === 'cote') this.r.shuffle(s.mazzo.filter(c => !c[1] && c[0] !== 'ferita')).slice(0, 2).forEach(c => c[1] = 1); return `${RELIQUIE[k][0]}. ${RELIQUIE[k][1]}`; }
  tre(min = 1) { const r = this.r, out = []; while (out.length < 3) { const x = r(), rar = min > 1 ? min : x < .6 ? 1 : x < .92 ? 2 : 3, k = r.pick(Object.keys(CARTE).filter(k => CARTE[k].r === rar)); if (!out.some(o => o[0] === k)) out.push([k, r() < this.s.atto * .15 ? 1 : 0]); } return out; }
  premioCarta(min) { this.s.pagina = 'premio'; this.s.premi = this.tre(min); return null; }
  scegli(come) { this.s.pagina = 'scegli'; this.s.come = come; return null; }
  avanti() { const s = this.s; s.passo++; s.pagina = 'mappa'; if (s.passo >= s.strade.length) { s.atto++; s.passo = 0; s.punti += 250; if (s.atto >= 3) return this.esito(true); this.cura(Math.round(s.max * .4)); this.mappa(); } this.score = s.punti; }
  esito(v) { const s = this.s; this.score = s.punti + s.oro + (v ? s.hp * 10 + 500 : 0); this.suono(v ? 'vinci' : 'no'); this.fine(v ? 3 : s.atto === 2 ? 2 : s.atto === 1 ? 1 : 0, [['Piani superati', `${s.atto} su 3`], ['Carte nel mazzo', s.mazzo.length], ['Reliquie', s.rel.length]], v ? 'In cima' : 'Caduto'); }
  a_strada(k) {
    const s = this.s, t = s.strade[s.passo][k]; if (['lotta', 'elite', 'boss'].includes(t)) { const g = t === 'lotta' ? this.r.pick(GRUPPI[s.atto].slice(s.passo < 2 ? 0 : 1, s.passo < 2 ? 3 : 6)) : [this.r.pick(Object.keys(NEMICI).filter(k => t === 'boss' ? NEMICI[k].b === s.atto + 1 : NEMICI[k].e === s.atto + 1))]; this.lotta(g, t); }
    else if (t === 'evento') { let l = EVENTI.map((_, i) => i).filter(i => !s.visti.includes(i)); if (!l.length) { s.visti = []; l = EVENTI.map((_, i) => i); } s.ev = this.r.pick(l); s.visti.push(s.ev); s.dopoEv = null; s.pagina = 'evento'; }
    else if (t === 'bottega') { s.pagina = 'bottega'; const c = [...this.tre(), ...this.tre(2).slice(0, 1), ...this.tre(3).slice(0, 1)]; s.merce = c.map(x => ({ c: x, p: [0, 45, 75, 140][CARTE[x[0]].r] + Math.floor(this.r() * 12) })); const l = Object.keys(RELIQUIE).filter(k => !s.rel.includes(k)); s.relB = l.length ? [this.r.pick(l), 150 + Math.floor(this.r() * 30)] : null; s.taglio = 70; }
    else s.pagina = 'riposo';
  }
  /* ---- combattimento ---- */
  lotta(ids, tipo) {
    const s = this.s, r = this.r, k = this.by(.82, .95, 1.1), has = x => s.rel.includes(x); s.pagina = 'lotta';
    s.b = { tipo, t: 0, en: ids.map((id, i) => { const h = Math.round(r.int(...NEMICI[id].h) * k); return { id, hp: h, max: h, bl: 0, f: (has('corona') ? 1 : 0) + (this.lv === 2 && s.atto ? 1 : 0), v: has('corno') ? 1 : 0, d: 0, w: has('ampolla') ? 3 : 0, m: r.int(0, NEMICI[id].m.length - 1) % (tipo === 'boss' ? 1 : 99) + i * 0 }; }), pila: r.shuffle(s.mazzo.map((_, i) => i)), mano: [], sc: [], bl: has('anello') ? 10 : 0, f: has('dente') ? 1 : 0, de: has('guanto') ? 1 : 0, v: 0, d: 0, w: 0, sp: 0, pot: {}, extra: [], log: '' };
    this.sel = null; this.turno();
  }
  carta(i) { return i < 1000 ? this.s.mazzo[i] : this.s.b.extra[i - 1000]; }
  pesca(n) { const b = this.s.b; while (n-- > 0 && b.mano.length < 9) { if (!b.pila.length) { if (!b.sc.length) return; b.pila = this.r.shuffle(b.sc); b.sc = []; } b.mano.push(b.pila.pop()); } }
  turno() { const s = this.s, b = s.b, has = x => s.rel.includes(x); b.t++; if (!b.pot.fortezza && b.t > 1) b.bl = 0; b.ene = 3 + (has('corona') ? 1 : 0) + (b.pot.slancio || 0) + (b.t === 1 && has('lanterna') ? 1 : 0); b.f += b.pot.patto || 0; b.att = 0; if (b.w) { s.hp -= b.w; this.num('#io', '-' + b.w, 'mint'); b.w--; if (this.morto()) return; } this.pesca(5 + (b.pot.ritmo || 0) + (b.t === 1 && has('borsa') ? 2 : 0)); }
  morto() { const s = this.s; if (s.hp > 0) return false; if (s.rel.includes('osso')) { s.rel.splice(s.rel.indexOf('osso'), 1); s.hp = 25; return false; } s.hp = 0; this.esito(false); return true; }
  danno(e, n) { const b = this.s.b; if (e.hp <= 0) return; n = Math.max(0, n + b.f); if (b.d) n = Math.floor(n * .75); if (e.v) n = Math.floor(n * 1.5); if (b.dop) n *= 2; const p = Math.min(e.bl, n); e.bl -= p; const q = n - p; e.hp -= q; this.num('#n' + b.en.indexOf(e), q ? '-' + q : 'parato', q ? 'red' : 'dim'); if (q && b.pot.tossina) e.w += b.pot.tossina; this.cade(e); }
  cade(e) { if (e.hp <= 0 && !e.x) { e.x = 1; if (this.s.rel.includes('calice')) this.cura(2); } }
  vivi() { return this.s.b.en.filter(e => e.hp > 0); }
  a_carta(k) { k = +k; const b = this.s.b, c = this.carta(b.mano[k]), C = CARTE[c[0]]; if (C.no || (C.c > b.ene)) return; const mira = C.t !== 'p' && ['dan', 'grazia', 'vul', 'deb', 'vel', 'velX', 'corpo'].some(x => C.f[x]) && this.vivi().length > 1; if (mira && this.sel !== k) { this.sel = k; return; } if (mira) { this.sel = null; return; } this.gioca(k, this.vivi()[0]); }
  a_nemico(i) { if (this.sel === null) return; const e = this.s.b.en[i]; if (e.hp > 0) this.gioca(this.sel, e); }
  gioca(k, e) {
    const s = this.s, b = s.b, id = b.mano[k], c = this.carta(id), C = CARTE[c[0]], f = c[1] ? C.u : C.f, x = C.c < 0 ? b.ene : 0; b.ene -= C.c < 0 ? b.ene : C.c; b.mano.splice(k, 1); this.sel = null; this.suono(C.t === 'a' ? 'colpo' : 'carta');
    if (C.t === 'a') { b.att++; s.pen++; b.dop = s.rel.includes('penna') && s.pen % 11 === 0; if (s.rel.includes('ventaglio') && b.att % 3 === 0) b.bl += 5; }
    if (f.perdi) { s.hp -= f.perdi; if (this.morto()) return; }
    if (f.vul && f.dan === undefined) e.v += f.vul;
    if (f.dan) for (let i = 0; i < (f.dan[1] || 1); i++) this.danno(e, f.dan[0]); if (f.tutti) for (let i = 0; i < (f.tutti[1] || 1); i++) this.vivi().forEach(q => this.danno(q, f.tutti[0])); if (f.grazia) this.danno(e, f.grazia * (e.hp < e.max / 2 ? 2 : 1)); if (f.x) for (let i = 0; i < x; i++) this.vivi().forEach(q => this.danno(q, f.x)); if (f.corpo) this.danno(e, b.bl); b.dop = false;
    if (f.vul && f.dan) e.v += f.vul; if (f.deb) e.d += f.deb; if (f.vel) e.w += f.vel; if (f.velT) this.vivi().forEach(q => q.w += f.velT); if (f.velX) e.w *= f.velX;
    if (f.blo) { const n = Math.max(0, f.blo + b.de); b.bl += n; this.num('#io', '+' + n, 'sky'); } if (f.bloX) b.bl *= 2; if (f.for) b.f += f.for; if (f.des) b.de += f.des; if (f.spi) b.sp += f.spi; if (f.cura) this.cura(f.cura); if (f.ene) b.ene += f.ene; if (f.pot) b.pot[f.pot[0]] = (b.pot[f.pot[0]] || 0) + f.pot[1];
    if (C.t === 'p') { if (s.rel.includes('libro')) this.pesca(1); } else if (!f.esa) b.sc.push(id); if (f.pesca) this.pesca(f.pesca); if (f.brucia && b.mano.length) b.sc.push(...b.mano.splice(this.r.int(0, b.mano.length - 1), 1));
    if (b.pot.tagli) this.vivi().forEach(q => { q.hp -= b.pot.tagli; this.cade(q); }); this.vinta();
  }
  vinta() { const s = this.s, b = s.b; if (this.vivi().length) return false; if (s.rel.includes('sasso')) this.cura(6); const el = b.tipo === 'elite', bo = b.tipo === 'boss', o = Math.round((bo ? 90 : el ? 40 : 18 + this.r.int(0, 10)) * (s.rel.includes('moneta') ? 1.4 : 1)); s.oro += o; s.punti += bo ? 300 : el ? 120 : 50; this.score = s.punti; s.msg = `${o} monete.` + (el || bo ? ' ' + this.reliquia() : ''); this.suono('vinci'); s.b = null; this.premioCarta(bo ? 3 : 1); return true; }
  a_fine() {
    const s = this.s, b = s.b; this.sel = null; if (b.pot.bastione) b.bl += b.pot.bastione; if (!b.bl && s.rel.includes('stivali')) b.bl = 6; b.sc.push(...b.mano.filter(i => i < 1e6)); b.mano = [];
    for (const e of this.vivi()) { if (e.w) { e.hp -= e.w; this.num('#n' + b.en.indexOf(e), '-' + e.w, 'mint'); e.w--; this.cade(e); } } if (this.vinta()) return;
    for (const e of this.vivi()) {
      const N = NEMICI[e.id], m = N.m[e.m % N.m.length]; e.bl = 0; if (m.a) for (let i = 0; i < (m.a[1] || 1) && e.hp > 0; i++) { const n = this.quanto(e, m), p = Math.min(b.bl, n); b.bl -= p; s.hp -= n - p; if (n - p) this.num('#io', '-' + (n - p), 'red'); if (b.sp) { e.hp -= b.sp; this.cade(e); } if (this.morto()) return; }
      if (m.b) e.bl += m.b; if (m.f) e.f += m.f; if (m.v) b.v += m.v + (b.v ? 0 : 1); if (m.d) b.d += m.d + (b.d ? 0 : 1); if (m.w) b.w += m.w; if (m.s) for (let i = 0; i < m.s; i++) { b.extra.push(['ferita', 0]); b.sc.push(999 + b.extra.length); } e.m++;
    }
    if (this.vinta()) return; this.suono('forte'); for (const e of b.en) { if (e.v) e.v--; if (e.d) e.d--; } if (b.v) b.v--; if (b.d) b.d--; this.turno();
  }
  quanto(e, m) { let n = Math.max(0, m.a[0] + e.f + (this.lv === 2 ? 1 : 0)); if (e.d) n = Math.floor(n * .75); if (this.s.b.v) n = Math.floor(n * 1.5); return n; }
  /* ---- altre scelte ---- */
  a_prendi(k) { this.s.mazzo.push(this.s.premi[k]); this.suono('carta'); this.s.msg = ''; this.avanti(); } a_salta() { this.s.msg = ''; this.avanti(); }
  a_ev(k) { const s = this.s, o = EVENTI[s.ev].o[k]; if (o[3] && !o[3](this)) return; const t = o[2](this); if (t !== null) s.dopoEv = t; }
  a_scelta(i) { const s = this.s, c = s.mazzo[i]; if (s.come === 'up') c[1] = 1; else if (s.come === 'via') s.mazzo.splice(i, 1); else s.mazzo.push([...c]); this.suono('si'); if (s.torna) { s.pagina = s.torna; s.torna = null; } else this.avanti(); }
  a_dormi() { this.cura(Math.round(this.s.max * .32)); this.avanti(); } a_affila() { this.scegli('up'); }
  a_compra(i) { const s = this.s, m = s.merce[i]; if (s.oro < m.p) return; s.oro -= m.p; s.mazzo.push(m.c); s.merce.splice(i, 1); this.suono('oro'); }
  a_comprarel() { const s = this.s; if (!s.relB || s.oro < s.relB[1]) return; s.oro -= s.relB[1]; s.rel.push(s.relB[0]); if (s.relB[0] === 'cuore') { s.max += 15; s.hp += 15; } if (s.relB[0] === 'cote') this.r.shuffle(s.mazzo.filter(c => !c[1] && c[0] !== 'ferita')).slice(0, 2).forEach(c => c[1] = 1); s.relB = null; this.suono('oro'); }
  a_taglia() { const s = this.s; if (s.oro < s.taglio) return; s.oro -= s.taglio; s.taglio = 1e9; s.torna = 'bottega'; this.scegli('via'); }
  a_mazzo() { this.s.pre = this.s.pagina; this.s.pagina = 'mazzo'; } a_torna() { this.s.pagina = this.s.pre || 'mappa'; }
  /* ---- pagine ---- */
  cv(c, a, v, o = {}) { const C = CARTE[c[0]], col = { a: '#d93a1e', d: '#1f6f9a', p: '#7a4fc0', x: '#666' }[C.t]; return `<${a ? 'button' : 'div'} class="carta ${o.on ? 'on' : ''}" ${a ? `data-a="${a}" data-v="${v}"` : ''} ${o.off ? 'disabled' : ''} style="border-top:7px solid ${col}"><span class="co">${C.c < 0 ? 'X' : C.c > 8 ? '–' : C.c}</span><b>${C.n}${c[1] ? '+' : ''}</b><span>${testo(c[1] ? C.u : C.f)}</span>${o.pie ? `<span class="pie">${o.pie}</span>` : ''}</${a ? 'button' : 'div'}>`; }
  testa() { const s = this.s; return `<div class="testa"><b>Vita ${s.hp}/${s.max}</b><span>${s.oro} monete</span><span>Piano ${s.atto + 1}</span>${s.pagina !== 'lotta' && s.pagina !== 'mazzo' ? `<button class="link" data-a="mazzo" data-no>Mazzo (${s.mazzo.length})</button>` : ''}</div>`; }
  html() {
    const s = this.s, p = s.pagina, T = this.testa(); if (p === 'lotta') return this.campo(T);
    if (p === 'mappa') return T + `<h2>Scegli la strada</h2>${s.strade.slice(s.passo).map((l, i) => `<div class="riga">${l.map((t, k) => i === 0 ? bt(NODI[t][0], 'strada', k, { c: 'c', s: `background:${NODI[t][1]};color:var(--bg);min-height:76px` }) : `<span class="tb c" style="flex:1;opacity:${Math.max(.35, .95 - i * .12)};border-bottom:4px solid ${NODI[t][1]};font-size:14px;min-height:0;padding:7px 4px">${NODI[t][0]}</span>`).join('')}</div>`).join('')}<div class="col">${s.rel.map(k => `<p class="pic"><b>${RELIQUIE[k][0]}.</b> <span class="dim">${RELIQUIE[k][1]}</span></p>`).join('')}</div>`;
    if (p === 'premio') return T + `<h2>Una carta nuova</h2>${s.msg ? `<p>${s.msg}</p>` : ''}<div class="mano">${s.premi.map((c, i) => this.cv(c, 'prendi', i)).join('')}</div>${bt('Nessuna', 'salta', '', { c: 'c' })}<p class="dim pic">Un mazzo piccolo pesca più spesso le carte forti.</p>`;
    if (p === 'evento') { const e = EVENTI[s.ev]; return T + `<h2>${e.t}</h2><p>${s.dopoEv || e.d}</p><div class="col">${s.dopoEv ? bt('Prosegui', 'avantiEv', '', { c: 'p c' }) : e.o.map((o, i) => bt(`${o[0]}${o[1] ? `<small>${o[1]}</small>` : ''}`, 'ev', i, { off: o[3] && !o[3](this) })).join('')}</div>`; }
    if (p === 'scegli') { const l = s.mazzo.map((c, i) => [c, i]).filter(([c]) => s.come !== 'up' || (!c[1] && c[0] !== 'ferita')); return T + `<h2>${{ up: 'Quale potenzi?', via: 'Quale togli?', copia: 'Quale copi?' }[s.come]}</h2><div class="g3">${l.map(([c, i]) => this.cv(s.come === 'up' ? [c[0], 1] : c, 'scelta', i)).join('')}</div>${l.length ? '' : bt('Niente da scegliere', 'salta', '', { c: 'p c' })}`; }
    if (p === 'riposo') return T + `<h2>Un fuoco acceso</h2><p>Per qualche ora nessuno sale queste scale.</p><div class="col">${bt(`Dormi<small>Recuperi ${Math.round(s.max * .32)} vita</small>`, 'dormi')}${bt('Affila le armi<small>Potenzi una carta</small>', 'affila')}</div>`;
    if (p === 'bottega') return T + `<h2>Bottega</h2><div class="g3">${s.merce.map((m, i) => this.cv(m.c, 'compra', i, { off: s.oro < m.p, pie: m.p + ' monete' })).join('')}</div><div class="col">${s.relB ? bt(`${RELIQUIE[s.relB[0]][0]}, ${s.relB[1]} monete<small>${RELIQUIE[s.relB[0]][1]}</small>`, 'comprarel', '', { off: s.oro < s.relB[1] }) : ''}${s.taglio < 1e8 ? bt(`Togli una carta dal mazzo, ${s.taglio} monete`, 'taglia', '', { off: s.oro < s.taglio }) : ''}${bt('Esci', 'salta', '', { c: 'p c' })}</div>`;
    return T + `<h2>Il tuo mazzo</h2><div class="g3">${s.mazzo.map(c => this.cv(c)).join('')}</div>${bt('Torna', 'torna', '', { c: 'p c' })}`;
  }
  a_avantiEv() { this.avanti(); }
  stati(o, me) { return [[o.f, 'Forza', 'yel'], [me ? o.de : 0, 'Destrezza', 'sky'], [o.v, 'Vulnerabile', 'red'], [o.d, 'Debole', 'dim'], [o.w, 'Veleno', 'mint'], [me ? o.sp : 0, 'Spine', 'ora']].filter(x => x[0]).map(x => `<span style="color:var(--${x[2]})">${x[1]} ${x[0]}</span>`).join(' '); }
  campo(T) {
    const s = this.s, b = s.b, arma = this.sel !== null; return T + `<div class="riga" style="flex:1 1 auto;align-items:flex-end;justify-content:center;gap:12px;min-height:200px">${b.en.map((e, i) => { const N = NEMICI[e.id], m = N.m[e.m % N.m.length]; if (e.hp <= 0) return ''; const it = [m.a && `Attacca ${this.quanto(e, m)}${m.a[1] ? ' × ' + m.a[1] : ''}`, m.b && 'Si difende', m.f && 'Si rafforza', (m.v || m.d) && 'Ti indebolisce', m.w && 'Ti avvelena', m.s && 'Ti ferisce'].filter(Boolean).join(', '); return `<button id="n${i}" class="tb c" data-a="nemico" data-v="${i}" ${arma ? '' : 'data-no'} style="flex:1 1 0;max-width:190px;background:${arma ? 'var(--up)' : 'none'};padding:6px 4px"><span style="color:${m.a ? 'var(--red)' : 'var(--sky)'};font-size:15px">${it}</span><svg viewBox="0 0 100 100" style="width:${N.b ? 150 : N.e ? 124 : 92}px;max-width:100%;display:block;margin:4px auto"><path d="${FIG[N.g]}" fill="${N.col}"/></svg><span style="display:block;font-size:15px;margin-bottom:4px">${N.n}</span>${barra(e.hp, e.max)}<small>${e.bl ? `Blocco ${e.bl} ` : ''}${this.stati(e)}</small></button>`; }).join('')}</div>
    <div class="quad" id="io">${barra(s.hp, s.max, 'var(--mint)')}<div class="testa" style="min-height:32px;padding:6px 0 0"><b style="color:var(--yel)">Energia ${b.ene}</b><b style="color:var(--sky)">Blocco ${b.bl}</b><span class="pic">${this.stati(b, 1)}</span></div>${Object.entries(b.pot).map(([k, v]) => `<div class="pic dim">${POTERI[k](v)}</div>`).join('')}</div>
    <p style="text-align:center;font-weight:700;color:var(--yel);${arma ? '' : 'visibility:hidden'}">Tocca il nemico da colpire</p><div class="mano" style="flex-wrap:wrap">${b.mano.map((i, k) => { const c = this.carta(i), C = CARTE[c[0]]; return this.cv(c, 'carta', k, { on: this.sel === k, off: C.no || C.c > b.ene }).replace('class="carta', 'style="flex:0 0 calc(20% - 7px);border-top:7px solid ' + { a: '#d93a1e', d: '#1f6f9a', p: '#7a4fc0', x: '#666' }[C.t] + '" class="carta').replace(/style="border-top[^"]*"/, ''); }).join('')}</div>
    <div class="riga fondo" style="align-items:center"><span class="dim pic" style="flex:1">Da pescare ${b.pila.length}, scartate ${b.sc.length}</span>${bt('Fine turno', 'fine', '', { c: 'y c' })}</div>`;
  }
  // giocatore automatico ragionevole: para quando serve, poi colpisce
  mossa() {
    const s = this.s, b = s.b; if (s.pagina === 'mappa') { const l = s.strade[s.passo], v = t => ({ riposo: s.hp < s.max * .55 ? 9 : 2, elite: s.hp > s.max * .75 ? 5 : -5, evento: 4, lotta: 3, bottega: s.oro > 90 ? 6 : 1, boss: 1 })[t]; return ['strada', l.indexOf([...l].sort((a, c) => v(c) - v(a))[0])]; }
    if (s.pagina === 'riposo') return [s.hp < s.max * .6 ? 'dormi' : 'affila']; if (s.pagina === 'premio') return s.mazzo.length > 24 ? ['salta'] : ['prendi', s.premi.map((c, i) => [CARTE[c[0]].r + this.r(), i]).sort((a, c) => c[0] - a[0])[0][1]]; if (s.pagina !== 'lotta') return null;
    if (this.sel !== null) { const v = b.en.map((e, i) => [e.hp, i]).filter(x => x[0] > 0).sort((a, c) => a[0] - c[0]); return ['nemico', v[0][1]]; }
    const inc = this.vivi().reduce((t, e) => { const m = NEMICI[e.id].m[e.m % NEMICI[e.id].m.length]; return t + (m.a ? this.quanto(e, m) * (m.a[1] || 1) : 0); }, 0) - b.bl; let best = [0]; b.mano.forEach((i, k) => { const c = this.carta(i), C = CARTE[c[0]], f = c[1] ? C.u : C.f; if (C.no || C.c > b.ene) return; const n = this.vivi().length; let v = (f.dan ? (f.dan[0] + b.f) * (f.dan[1] || 1) : 0) + (f.tutti ? (f.tutti[0] + b.f) * (f.tutti[1] || 1) * n : 0) + (f.grazia || 0) + (f.x ? f.x * b.ene * n : 0) + (f.corpo ? b.bl : 0) + Math.min(Math.max(0, inc), f.blo || 0) * 1.5 + (f.vul || 0) * 4 + (f.deb || 0) * 3 + (f.vel || 0) * 2 + (f.velT || 0) * 2 * n + (f.pesca || 0) * 3 + (f.ene || 0) * 5 + (f.for || 0) * 6 + (f.des || 0) * 5 + (f.pot ? 14 : 0) - (f.perdi || 0); v /= Math.max(.6, C.c < 0 ? b.ene || .1 : C.c); if (v > best[0]) best = [v, k]; }); return best[0] > 0 ? ['carta', best[1]] : ['fine'];
  }
}
