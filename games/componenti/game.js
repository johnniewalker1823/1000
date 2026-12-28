import { Tavolo, bt, esc } from '../../js/tavolo.js';
import { TESSERE, CARATTERI } from './hanzi.js';
const FORME = Object.fromEntries(TESSERE.map(t => [[...t][0], [...t].slice(1)])), PER = Object.fromEntries(CARATTERI.map(x => [x.c, x])), FREQ = {};
for (const x of CARATTERI) for (const t of new Set(x.m.flat())) FREQ[t] = (FREQ[t] || 0) + 1;
const chiave = m => [...m].sort().join(''), INDICE = {};
for (const x of CARATTERI) for (const m of x.m) (INDICE[chiave(m)] ??= []).push({ x, m });
const DISP = { a: ['⿰', 'Affiancati'], d: ['⿱', 'Uno sopra l’altro'], s: ['⿴', 'Uno intorno all’altro'], t: ['⿱', 'A piramide'] };
const punti = n => [0, 5, 10, 25, 45, 70][n] || 70;
// 月 può venire da «carne» (parti del corpo) o da «luna»; 阝 a sinistra è una collina, a destra una città
const CORPO = new Set('肚脑脸脚腿胖胃肝肺肠肤胳膊胸脖肩背腰肾脾胆脏腹膝肌胞胎肪脂肥脉肢股肿腔臂臀脊肯育腐胀脱脆膏膜膀腺膨胶骨能服'.replace('服', '').replace('能', ''));
function origine(x) {
  const o = []; if (x.k.includes('月') && x.d !== 't') { if (CORPO.has(x.c)) o.push('Qui 月 è la forma stretta di 肉, «carne»: indica una parte del corpo.'); else if ('明朝期朗望胧朦朔'.includes(x.c)) o.push('Qui 月 è proprio la luna.'); }
  if (x.k.some(k => '阝⻖⻏'.includes(k)) && x.d === 'a') o.push('阝⻖⻏'.includes(x.k[0]) ? 'A sinistra 阝 viene da 阜, «altura».' : 'A destra 阝 viene da 邑, «città».'); return o.join(' ');
}
const senso = x => x.s[0] === '~' ? `<span lang="en">${esc(x.s.slice(1))}</span> <small class="dim">(in inglese)</small>` : esc(x.s);
const liv = l => l === 9 ? 'raro' : l === 7 ? 'HSK 7-9' : 'HSK ' + l;
export default class extends Tavolo {
  constructor(api) { super(api); this.max = +api.opt.hsk || 3; this.rari = api.opt.rari === 'si'; this.precisa = api.opt.disposizione === 'sempre'; this.secondi = +api.opt.tempo || 0; this.prima = null; this.avvia(); this.score = this.s.pt; }
  ammesso(x) { return x.l <= this.max || this.rari && x.l === 9; }
  // sceglie le tessere aggiungendo ogni volta quella che apre più caratteri
  nuova() {
    const r = this.r, n = +this.api.opt.tessere || 8, pool = CARATTERI.filter(x => this.ammesso(x)); let best = null;
    for (let g = 0; g < 14; g++) {
      const T = new Set(r.pick(pool).m[0]), cand = new Set(pool.flatMap(x => x.m[0]));
      while (T.size < n) {
        const v = {}; for (const x of pool) { let mm = 9, ch; for (const m of x.m) { const manca = [...new Set(m)].filter(t => !T.has(t)); if (manca.length < mm) { mm = manca.length; ch = manca; } } if (mm === 1) v[ch[0]] = (v[ch[0]] || 0) + 1; else if (mm === 2) for (const t of ch) v[t] = (v[t] || 0) + .12; }
        const L = Object.entries(v).filter(([t]) => cand.has(t) || n > 8).map(([t, k]) => [t, k * (.55 + r() * .9) / Math.pow(FREQ[t], .18)]).sort((a, b) => b[1] - a[1]); T.add(L[0]?.[0] || r.pick([...cand]));
      }
      const c = pool.filter(x => x.m.some(m => m.every(t => T.has(t)))), voto = Math.min(c.length, 40) + r() * 4; if (!best || voto > best.voto) best = { voto, T: [...T], c: c.map(x => x.c) };
    }
    return { t: r.shuffle(best.T), tutti: best.c, sel: [], ok: [], extra: [], pt: 0, tempo: 0, aiuti: 0, ult: null, msg: 'Tocca le tessere nell’ordine in cui si scrivono. La stessa tessera si può usare più volte.', sug: null };
  }
  a_t(v) { const s = this.s; if (s.sel.length >= 5) return; s.sel.push(v); s.msg = ''; this.play('rim', 0, 0, .1, .4); }
  a_via(i) { this.s.sel.splice(+i, 1); }
  a_vuota() { this.s.sel = []; }
  trova(d) { const s = this.s, L = INDICE[chiave(s.sel)] || []; return L.filter(({ x, m }) => (!d || x.d === d || x.d === 't' && d === 'd') && (!this.precisa || m.join('') === s.sel.join(''))).map(e => e.x).filter((x, i, a) => a.indexOf(x) === i); }
  a_fai(d) {
    const s = this.s, L = this.trova(d); if (s.sel.length < 2) return;
    if (!L.length) { const altri = INDICE[chiave(s.sel)]; s.msg = !altri ? 'Questi pezzi non formano nessun carattere dell’elenco.' : d && !altri.some(a => a.x.d === d || a.x.d === 't') ? 'I pezzi sono giusti, la disposizione no.' : 'I pezzi sono giusti, l’ordine no: si parte da sinistra, dall’alto o da fuori.'; this.suono('no'); this.api.buzz(40); return; }
    // stessi pezzi, caratteri diversi: decide l'ordine di tocco
    let x = L.length > 1 ? L.find(x => x.m.some(m => m.join('') === s.sel.join(''))) || L[0] : L[0]; if (this.visto(x.c)) { const y = L.find(y => !this.visto(y.c)); if (y && !this.precisa && L.length > 1) { s.msg = `${x.c} c’è già. Con gli stessi pezzi in un altro ordine se ne scrive un altro.`; this.suono('no'); return; } s.msg = `${x.c} c’è già.`; s.ult = x.c; s.sel = []; this.suono('no'); return; }
    const n = s.sel.length, p = punti(n); s.pt += p; this.score = s.pt; (s.tutti.includes(x.c) ? s.ok : s.extra).push(x.c); s.ult = x.c; s.msg = s.tutti.includes(x.c) ? '' : `${liv(x.l)}: vale lo stesso, in più.`; s.sel = []; if (s.sug === x.c) s.sug = null; this.num('#ult', '+' + p, 'mint'); this.suono('si');
    if (s.ok.length === s.tutti.length) this.after(1.2, () => this.chiudi());
  }
  visto(c) { return this.s.ok.includes(c) || this.s.extra.includes(c); }
  a_aiuto() { const s = this.s, L = s.tutti.filter(c => !this.visto(c)); if (!L.length) return; if (s.sug && !this.visto(s.sug)) { const m = PER[s.sug].m.filter(m => m.every(t => s.t.includes(t)))[0]; s.sel = [m[0]]; s.msg = `Comincia con ${m[0]}. I pezzi sono ${m.length}.`; } else { s.sug = this.r.pick(L); } s.aiuti++; s.pt = Math.max(0, s.pt - 5); this.score = s.pt; }
  a_leggi(c) { this.s.ult = c; }
  a_fine() { this.chiudi(); }
  a_esci() { const s = this.s, q = (s.ok.length + s.extra.length * .5) / Math.min(s.tutti.length, 24); this.fine(q > .7 ? 3 : q > .4 ? 2 : q > .15 ? 1 : 0, [['Caratteri', `${s.ok.length + s.extra.length}`], ['Possibili', s.tutti.length], ['Punti', s.pt], ['Aiuti', s.aiuti]], 'Componenti'); }
  chiudi() { if (this.s.pagina === 'fine') return; this.s.pagina = 'fine'; this.suono('vinci'); this.salva(); this.disegna(); }
  tempo(now) { const s = this.s; if (!this.secondi || s.pagina === 'fine') { this.prima = now; return; } s.tempo += Math.min(.2, now - (this.prima ?? now)); this.prima = now; const l = Math.max(0, this.secondi - s.tempo), e = this.el.querySelector('#ora'); if (e) { e.textContent = `${Math.floor(l / 60)}:${String(Math.floor(l % 60)).padStart(2, '0')}`; e.style.color = l < 20 ? 'var(--red)' : ''; } if (!l) this.chiudi(); }
  carta(c) { const x = PER[c], o = origine(x); return `<div id="ult" style="display:grid;grid-template-columns:auto 1fr;gap:14px;align-items:center;background:var(--deep);border-radius:12px;padding:10px 14px"><span lang="zh-Hans" style="font-size:66px;line-height:1.05">${c}</span><div><b style="font-size:22px">${x.p}</b> <span class="dim">${liv(x.l)}</span><br>${senso(x)}<br><span class="dim" lang="zh-Hans">${x.k.filter(k => k !== '?').map(k => { const b = Object.entries(FORME).find(([, f]) => f.includes(k)); return b ? `${k} (${b[0]})` : k; }).join(' + ')}</span></div>${o ? `<p class="pic" style="grid-column:1/-1;margin:0">${o}</p>` : ''}</div>`; }
  html() {
    const s = this.s, z = 'lang="zh-Hans"';
    if (s.pagina === 'fine') { const manca = s.tutti.filter(c => !this.visto(c)); return `<h2 style="padding-right:56px">${s.ok.length} su ${s.tutti.length}${s.extra.length ? `, più ${s.extra.length}` : ''}</h2>${s.ult ? this.carta(s.ult) : ''}<h3>Trovati</h3><div class="riga">${[...s.ok, ...s.extra].map(c => this.car(c)).join('') || '<p class="dim">Nessuno.</p>'}</div><h3>Mancavano</h3><div class="riga">${manca.map(c => this.car(c, 1)).join('') || '<p>Nessuno: li hai fatti tutti.</p>'}</div><p class="dim pic">Tocca un carattere per vedere pezzi, pronuncia e significato.</p><div class="fondo giu">${bt('Continua', 'esci', '', { c: 'p c' })}</div>`; }
    const due = s.sel.length > 1, L = due ? INDICE[chiave(s.sel)] : null, sug = s.sug && PER[s.sug];
    return `<div class="riga" style="align-items:baseline;justify-content:space-between;padding-right:56px"><b style="font-size:24px">${s.ok.length + s.extra.length} <span class="dim" style="font-size:17px">su ${s.tutti.length}</span></b>${this.secondi ? '<b id="ora" style="font-size:24px"></b>' : ''}<b style="font-size:24px">${s.pt} <span class="dim" style="font-size:17px">punti</span></b></div>
<div style="height:clamp(96px,calc(100dvh - var(--basso,0px) - 544px),158px);overflow-y:auto">${s.ult ? this.carta(s.ult) : '<div class="dim" style="height:100%;display:grid;place-items:center;text-align:center;background:var(--deep);border-radius:12px;padding:0 24px">Qui compare l’ultimo carattere trovato</div>'}</div>
<div style="display:flex;gap:6px;height:66px;overflow:hidden;align-items:center;background:#0a1c1d;border-radius:12px;padding:6px">${s.sel.length ? s.sel.map((t, i) => `<button class="tb c" ${z} data-a="via" data-v="${i}" data-no style="font-size:32px;padding:4px 0;flex:0 1 52px;min-width:0" aria-label="Togli ${t}">${t}</button>`).join('') + `<button class="tb c" data-a="vuota" data-no style="margin-left:auto;font-size:16px">Svuota</button>` : '<span class="dim" style="padding:0 10px">I pezzi scelti vanno qui</span>'}</div>
<p style="margin:0;height:46px;line-height:23px;overflow:hidden;font-size:16px">${s.msg || (sug ? `Cerca questo: <b>${sug.p}</b>, ${senso(sug)}` : '')}</p>
<div class="g4">${s.t.map(t => `<button class="tb c" ${z} data-a="t" data-v="${t}" style="font-size:34px;padding:6px 2px;line-height:1.1">${t}<small ${z} style="font-size:17px;min-height:21px">${FORME[t].join(' ')}</small></button>`).join('')}</div>
${this.precisa ? `<div class="g3">${['a', 'd', 's'].map(d => bt(`<span style="font-size:26px">${DISP[d][0]}</span><small>${DISP[d][1]}</small>`, 'fai', d, { c: 'y c', off: !due })).join('')}</div>` : bt('Componi', 'fai', '', { c: 'y c', off: !due })}
<div class="g2">${bt(sug ? 'Dammi il primo pezzo' : 'Un aiuto (−5)', 'aiuto', '', { c: 'c' })}<button class="tb c" data-a="fine" data-no>Ho finito</button></div>
<div style="display:flex;gap:6px;overflow-x:auto;min-height:50px;touch-action:pan-x">${[...s.ok, ...s.extra].reverse().map(c => this.car(c)).join('')}</div>`;
  }
  car(c, d) { return `<button lang="zh-Hans" class="tb c" data-a="leggi" data-v="${c}" data-no style="flex:none;font-size:28px;padding:4px 10px${d ? ';opacity:.7' : ''}">${c}</button>`; }
  mossa() { const s = this.s; if (s.pagina === 'fine') return ['esci']; if (this.quante === undefined) this.quante = Math.ceil(s.tutti.length * ({ facile: .5 }[this.api.opt.livello] || .75)); const c = s.tutti.find(c => !this.visto(c)); if (!c || s.ok.length >= this.quante) return ['fine']; const x = PER[c], m = x.m.find(m => m.every(t => s.t.includes(t))); if (m.slice(0, s.sel.length).join('') !== s.sel.join('')) return ['vuota']; return s.sel.length < m.length ? ['t', m[s.sel.length]] : ['fai', this.precisa ? x.d === 't' ? 'd' : x.d : '']; }
}
