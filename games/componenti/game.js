import { Tavolo, bt, esc } from '../../js/tavolo.js';
import { trascina } from '../../js/trascina.js';
import { CARATTERI as PRIMI, TESSERE } from './hanzi.js';
import { ALTRI, MODI } from './altri.js'; import { TERZI } from './terzi.js';
import { TRADIZIONI, GRUPPI, modi, foglie, base, scrittura, scritture, larghe, sacco, strutture, metti, togli, prendi, scatole, zone, strada, BORDO } from './forma.js';
const CARATTERI = [...PRIMI, ...ALTRI, ...TERZI], PER = Object.fromEntries(CARATTERI.map(x => [x.c, x]));
for (const [c, m] of MODI) PER[c].m = [...PER[c].m, ...m];
const FORME = Object.fromEntries(TESSERE.map(t => [[...t][0], [...t].slice(1)]));
// come si riconosce ciò che è stato composto: dalla disposizione; dai soli pezzi quando di un carattere non si conosce la struttura
const chiave = m => [...m].sort().join(''), VERI = {}, LARGHI = {}, SACCHI = {}, INDICE = {}, agg = (I, k, x) => { const L = I[k] ??= []; if (!L.includes(x)) L.push(x); };
for (const x of CARATTERI) { for (const s of scritture(x.c)) { agg(VERI, s, x); agg(SACCHI, sacco(s), x); } for (const s of larghe(x.c)) agg(LARGHI, s, x); for (const m of x.m) agg(INDICE, chiave(m.map(base)), x); }
const LATO = { H: 'a', V: 'dt', E: 's' };
// un pezzo che il carattere tipografico del telefono non sa disegnare non si propone
const VISTI = {}; let tela; function siVede(c) { if (VISTI[c] !== undefined) return VISTI[c]; if (!tela) { const k = document.createElement('canvas'); k.width = k.height = 28; tela = k.getContext('2d', { willReadFrequently: true }); tela.font = '24px sans-serif'; } const foto = t => { tela.clearRect(0, 0, 28, 28); tela.fillText(t, 1, 23); return tela.getImageData(0, 0, 28, 28).data.join(); }; tela.vuoti ??= [foto('\u{2FFFD}'), foto('\u{3FFF0}'), foto('\uE5E5'), foto(' ')]; return VISTI[c] = !tela.vuoti.includes(foto(c)); }
const punti = n => [0, 5, 10, 25, 45, 70][n] || 70;
// 月 può venire da «carne» (parti del corpo) o da «luna»; 阝 a sinistra è una collina, a destra una città
const CORPO = new Set('肚脑脸脚腿胖胃肝肺肠肤胳膊胸脖肩背腰肾脾胆脏腹膝肌胞胎肪脂肥脉肢股肿腔臂臀脊肯育腐胀脱脆膏膜膀腺膨胶骨能服'.replace('服', '').replace('能', ''));
function origine(x) {
  const o = []; if (x.k.includes('月') && x.d !== 't') { if (CORPO.has(x.c)) o.push('Qui 月 è la forma stretta di 肉, «carne»: indica una parte del corpo.'); else if ('明朝期朗望胧朦朔'.includes(x.c)) o.push('Qui 月 è proprio la luna.'); }
  if (x.k.some(k => '阝⻖⻏'.includes(k)) && x.d === 'a') o.push('阝⻖⻏'.includes(x.k[0]) ? 'A sinistra 阝 viene da 阜, «altura».' : 'A destra 阝 viene da 邑, «città».'); return o.join(' ');
}
const senso = x => x.s === '~' ? '<span class="dim">significato non trovato nel dizionario</span>' : x.s[0] === '~' ? `<span lang="en">${esc(x.s.slice(1))}</span> <small class="dim">(in inglese)</small>` : esc(x.s);
const liv = l => l === 9 ? 'raro' : l === 7 ? 'HSK 7-9' : 'HSK ' + l;
const DOVE = { s: 'A sinistra', d: 'A destra', a: 'Sopra', b: 'Sotto', i: 'Dentro', f: 'Attorno' };
// disegnino di dove va il pezzo: pieno il pezzo nuovo, vuoto quello che c'è
const segno = d => { const R = { s: [[2, 2, 8, 20], [12, 2, 10, 20]], d: [[14, 2, 8, 20], [2, 2, 10, 20]], a: [[2, 2, 20, 8], [2, 12, 20, 10]], b: [[2, 14, 20, 8], [2, 2, 20, 10]], i: [[8, 8, 8, 8], [2, 2, 20, 20]], f: [[2, 2, 20, 20], [8, 8, 8, 8]] }[d], r = ([x, y, w, h], t) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="2" ${t}/>`; return `<svg viewBox="0 0 24 24">${d === 'f' ? r(R[0], 'fill="none" stroke="#ffc233" stroke-width="4"') + r(R[1], 'fill="none" stroke="#9fc0bd" stroke-width="1.6"') : r(R[1], 'fill="none" stroke="#9fc0bd" stroke-width="1.6"') + r(R[0], 'fill="#ffc233"')}</svg>`; };
// una striscia sottile si prende anche un poco più in fuori
const largo = q => { const M = .175, o = { ...q }; if (q.w < M) { o.w = M; if (q.x + q.w / 2 < .5) o.x = q.x + q.w - M; } if (q.h < M) { o.h = M; if (q.y + q.h / 2 < .5) o.y = q.y + q.h - M; } return o; };
const STILE = `<style>.cp-r{display:flex;gap:8px;align-items:stretch}.cp-q{position:relative;flex:none;width:clamp(204px,min(calc(var(--utile,100dvh) - 246px - var(--r)*72px),calc(100% - 84px)),420px);aspect-ratio:1;background:#0a1c1d;border-radius:12px;overflow:hidden}.cp-q canvas{position:absolute;inset:0;width:100%;height:100%}.cp-q p{position:absolute;inset:0;display:grid;place-items:center;margin:0;pointer-events:none}
.cp-z,.cp-p{position:absolute;padding:0;margin:0;border:0;background:none;display:grid;place-items:center;border-radius:6px;touch-action:none}.cp-z{border:1.5px dashed #5b8a86;background:#1c4a4755}.cp-z.bo{background:#1c4a47}.cp-z.in{border-color:#3d6662;background:none}.cp-z.in::after{content:'';position:absolute;background:#ffc233;border-radius:3px;opacity:.9}.cp-z.a::after{left:28%;right:28%;top:2px;height:5px}.cp-z.b::after{left:28%;right:28%;bottom:2px;height:5px}.cp-z.s::after{top:28%;bottom:28%;left:2px;width:5px}.cp-z.d::after{top:28%;bottom:28%;right:2px;width:5px}.cp-z.i::after,.cp-z.f::after{left:calc(50% - 6px);top:calc(50% - 6px);width:12px;height:12px}.cp-z.f::after{background:none;border:3px solid #ffc233}.cp-z svg{width:min(24px,80%);height:min(24px,80%);display:block}.cp-p{touch-action:none}
.cp-l{flex:1;min-width:0;display:flex;flex-direction:column;gap:6px}.cp-l #ult{flex:1;display:flex;flex-direction:column;justify-content:center;align-items:center;text-align:center;padding:2px;font-size:14px;background:var(--deep);border-radius:12px}.cp-l small{font-size:16px}.cp-l>:last-child{flex:none;height:46px}
.cp-t{font-size:30px;padding:3px 2px;line-height:1.1;height:62px}.cp-t small{display:block;font-size:15px;height:18px;line-height:18px}.cp-t.su{outline:3px solid #ffc233;outline-offset:-3px}.cp-f{position:fixed;left:0;right:0;bottom:var(--basso,0px);z-index:5;background:#12302f;border-radius:18px 18px 0 0;padding:14px;display:grid;gap:10px;box-shadow:0 -14px 40px #000a}</style>`;
export default class extends Tavolo {
  constructor(api) {
    super(api); this.max = +api.opt.hsk || 3; this.rari = api.opt.rari === 'si'; this.precisa = api.opt.posto !== 'basta'; this.secondi = +api.opt.tempo || 0; this.prima = null;
    const P = new Set([...TRADIZIONI[api.opt.pezzi] || TRADIZIONI.tutte].filter(siVede)); this.B = CARATTERI.filter(x => this.ammesso(x)).map(x => ({ x, t: modi(x.c, P).filter(strada) })).filter(q => q.t.length).map(q => ({ ...q, b: q.t.map(foglie) })); this.FREQ = {}; for (const q of this.B) for (const t of new Set(q.b.flat())) this.FREQ[t] = (this.FREQ[t] || 0) + 1; this.MODI = Object.fromEntries(this.B.map(q => [q.x.c, q]));
    trascina(this, { prendi: ['t', 'pz'], quando: () => !this.s.foglio && this.s.pagina !== 'fine', scelto: v => { const m = this.s.mano; return !!m && (m.da ?? m.t) === v; }, mete: ['metti'] }); this.avvia(); this.score = this.s.pt;
  }
  ammesso(x) { return x.l <= this.max || this.rari && x.l === 9; }
  // si parte da un carattere poco visto e si aggiungono i pezzi che ne aprono altri poco visti. mem: { v: quante volte ogni carattere è stato possibile, t: pezzi usati di recente }
  get mem() { return this.mem_ ??= { v: {}, t: {}, f: [], ...this.api.load?.('visti') }; }
  nuova() {
    const r = this.r, n = +this.api.opt.tessere || 8, M = this.mem, peso = c => 1 / (1 + 2.5 * (M.v[c] || 0)), pool = this.B.map(q => ({ x: q.x, w: peso(q.x.c), b: q.b.map(m => [...new Set(m)]).filter(m => m.length <= n) })).filter(q => q.b.length); let best = null; const minimo = Math.min(n, pool.length / 12);
    const sorte = () => { let s = pool.reduce((a, q) => a + q.w ** 2, 0) * r(); for (const q of pool) if ((s -= q.w ** 2) <= 0) return q; return pool.at(-1); }, stanco = t => 1 + 1.6 * (M.t[t] || 0);
    for (let g = 0; g < 9; g++) {
      const T = new Set(r.pick(sorte().b));
      while (T.size < n) {
        const v = {}; for (const q of pool) { let mm = 9, ch; for (const m of q.b) { const manca = m.filter(t => !T.has(t)); if (manca.length < mm) { mm = manca.length; ch = manca; } } if (mm === 1) v[ch[0]] = (v[ch[0]] || 0) + q.w; else if (mm === 2 && T.size < n - 1) for (const t of ch) v[t] = (v[t] || 0) + .1 * q.w; }
        const L = Object.entries(v).map(([t, k]) => [t, k * (.5 + r()) / this.FREQ[t] ** .3 / stanco(t)]).sort((a, b) => b[1] - a[1]); T.add(L.find(q => !T.has(q[0]))?.[0] || r.pick(sorte().b[0]));
      }
      const c = pool.filter(q => q.b.some(m => m.every(t => T.has(t)))), usati = new Set(c.flatMap(q => q.b.filter(m => m.every(t => T.has(t))).flat())), voto = Math.min(c.reduce((a, q) => a + q.w, 0), n * 1.6) + Math.min(0, c.length - minimo) * 1.2 - (n - [...T].filter(t => usati.has(t)).length) * 1.5; if (!best || voto > best.voto) best = { voto, T: [...T], c: c.map(q => q.x.c) };
    }
    for (const t in M.t) if ((M.t[t] *= .72) < .1) delete M.t[t]; for (const t of best.T) M.t[t] = (M.t[t] || 0) + 1; for (const c of best.c) M.v[c] = (M.v[c] || 0) + 1; this.api.save?.('visti', M);
    return { t: r.shuffle(best.T), tutti: best.c, A: null, mano: null, ok: [], extra: [], pt: 0, tempo: 0, aiuti: 0, ult: null, msg: 'Tocca un pezzo o trascinalo nel riquadro. Si può usare più volte.', sug: null, passo: 0, foglio: null };
  }
  a_t(v) { const s = this.s; if (s.mano && !s.mano.da && s.mano.t === v) s.mano = null; else if (!s.A && self.event?.type !== 'pointermove') { s.A = v; s.mano = null; s.msg = 'Ora un altro pezzo: lo metti accanto, sopra, sotto o dentro.'; } else if (foglie(s.A).length > 6) { s.msg = 'Il riquadro è pieno.'; return; } else { s.mano = { t: v }; s.msg = 'Dove lo metti? Il bordo vale per tutto, l’interno per il singolo pezzo.'; } this.play('rim', 0, 0, .1, .4); }
  // toccare un pezzo già messo lo solleva: si posa altrove o si lascia via
  a_pz(v) { const s = this.s; if (s.mano) { s.mano = null; return; } const via = v.slice(1), t = s.A && prendi(s.A, via); if (!t) return; s.A = togli(s.A, via); s.mano = { t, da: v }; s.msg = 'Posalo altrove, oppure toccalo qui a destra per toglierlo.'; }
  a_metti(v) { const s = this.s, [via, dove] = v.split('|'); if (!s.mano) return; s.A = metti(s.A, via, dove, s.mano.t); s.mano = null; s.msg = ''; this.play('rim', 0, 0, .12, .5); }
  a_vuota() { this.s.A = this.s.mano = null; this.s.msg = ''; }
  a_apri(c) { this.s.foglio = c; }
  a_chiudi() { this.s.foglio = null; }
  // i caratteri fatti così: prima chi ha proprio questa disposizione, poi chi le somiglia, poi chi ha questi pezzi e una struttura che non si conosce
  trova() {
    const A = this.s.A, k = scrittura(A), P = sacco(k), F = INDICE[chiave(foglie(A))] || [], stessi = [...new Set([...SACCHI[P] || [], ...F])]; let L = [...VERI[k] || []];
    for (const x of LARGHI[k] || []) if (!L.includes(x)) L.push(x); for (const x of F) if (!L.includes(x) && !scritture(x.c).some(s => sacco(s) === P) && (!strutture(x.c).length || x.d === 'o' || LATO[A.o].includes(x.d))) L.push(x); if (!this.precisa) L.push(...stessi.filter(x => !L.includes(x))); return { L, stessi };
  }
  a_fai() {
    const s = this.s; if (!s.A?.o || s.mano) return; const { L, stessi } = this.trova();
    if (!L.length) { s.msg = stessi.length ? 'I pezzi sono giusti, ma vanno disposti in un altro modo.' : this.manca() ? 'Così no, ma con un altro pezzo sì.' : 'Nessun carattere della tavola ufficiale (8105) è fatto così.'; this.suono('no'); this.api.buzz(40); return; }
    const x = L.find(x => !this.visto(x.c) && s.tutti.includes(x.c)) || L.find(x => !this.visto(x.c)) || L[0]; if (this.visto(x.c)) { s.msg = `${x.c} c’è già.`; s.ult = x.c; this.suono('no'); return; }
    const n = foglie(s.A).length, p = punti(n); s.pt += p; this.score = s.pt; (s.tutti.includes(x.c) ? s.ok : s.extra).push(x.c); s.ult = x.c; const F = this.mem.f; if (!F.includes(x.c)) { F.push(x.c); this.api.save?.('visti', this.mem); } s.msg = s.tutti.includes(x.c) ? '' : `${liv(x.l)}: vale lo stesso, in più.`; s.A = null; if (s.sug === x.c) { s.sug = null; s.passo = 0; } this.num('#ult', '+' + p, 'mint'); this.suono('si');
    if (s.ok.length === s.tutti.length) this.after(1.2, () => this.chiudi());
  }
  modo(c) { const q = this.MODI[c]; return q?.t[q.b.findIndex(m => m.every(t => this.s.t.includes(t)))]; }
  // ai pezzi scelti ne manca uno per fare un carattere che qui si può comporre
  manca() { const s = this.s, S = foglie(s.A); return s.tutti.some(c => !this.visto(c) && (this.MODI[c]?.b || []).some(m => { if (m.length <= S.length || !m.every(t => s.t.includes(t))) return false; const R = [...m]; return S.every(t => { const i = R.indexOf(t); if (i < 0) return false; R.splice(i, 1); return true; }); })); }
  visto(c) { return this.s.ok.includes(c) || this.s.extra.includes(c); }
  a_aiuto() {
    const s = this.s, L = s.tutti.filter(c => !this.visto(c) && this.modo(c)); if (!L.length) return; s.mano = null;
    if (!s.sug || this.visto(s.sug)) { s.sug = this.r.pick(L); s.passo = 0; s.msg = ''; } else { const S = strada(this.modo(s.sug)), n = S.length - 1; s.passo = Math.min(n, s.passo + 1); s.A = S[s.passo].A; s.msg = s.passo < n ? `Si comincia così. Ne ${n - s.passo === 1 ? 'manca uno' : 'mancano ' + (n - s.passo)}.` : 'Eccolo: ora tocca Componi.'; } s.aiuti++; s.pt = Math.max(0, s.pt - 5); this.score = s.pt;
  }
  a_leggi(c) { this.s.ult = c; }
  a_fine() { this.chiudi(); }
  a_esci() { const s = this.s, q = (s.ok.length + s.extra.length * .5) / Math.min(s.tutti.length, 24); this.fine(q > .7 ? 3 : q > .4 ? 2 : q > .15 ? 1 : 0, [['Caratteri', `${s.ok.length + s.extra.length}`], ['Possibili', s.tutti.length], ['Punti', s.pt], ['Aiuti', s.aiuti]], 'Componenti'); }
  chiudi() { if (this.s.pagina === 'fine') return; this.s.pagina = 'fine'; this.s.foglio = this.s.mano = null; this.suono('vinci'); this.salva(); this.disegna(); }
  tempo(now) { const s = this.s; if (!this.secondi || s.pagina === 'fine') { this.prima = now; return; } s.tempo += Math.min(.2, now - (this.prima ?? now)); this.prima = now; const l = Math.max(0, this.secondi - s.tempo), e = this.el.querySelector('#ora'); if (e) { e.textContent = `${Math.floor(l / 60)}:${String(Math.floor(l % 60)).padStart(2, '0')}`; e.style.color = l < 20 ? 'var(--red)' : ''; } if (!l) this.chiudi(); }
  carta(c) { const x = PER[c], o = origine(x), S = strutture(c)[0], P = S ? [...new Set(foglie(S))] : x.k.filter(k => k !== '?'); return `<div style="display:grid;grid-template-columns:auto 1fr;gap:14px;align-items:center;background:var(--deep);border-radius:12px;padding:12px 14px"><span lang="zh-Hans" style="font-size:66px;line-height:1.05">${c}</span><div><b style="font-size:22px">${x.p}</b> <span class="dim">${liv(x.l)}</span><br>${senso(x)}<br><span class="dim" lang="zh-Hans">${P.map(k => { const b = Object.entries(FORME).find(([, f]) => f.includes(k)); return b ? `${k} (${b[0]})` : k; }).join(' + ')}</span></div>${o ? `<p class="pic" style="grid-column:1/-1;margin:0">${o}</p>` : ''}</div>`; }
  html() {
    const s = this.s, z = 'lang="zh-Hans"';
    if (s.pagina === 'fine') { const manca = s.tutti.filter(c => !this.visto(c)); return `<h2 style="padding-right:56px">${s.ok.length} su ${s.tutti.length}${s.extra.length ? `, più ${s.extra.length}` : ''}</h2><p class="dim" style="margin:0">Trovati da sempre: ${this.mem.f.length}. Fino al livello scelto ce ne sono ${this.B.length}.</p>${s.ult ? this.carta(s.ult) : ''}<h3>Trovati</h3><div class="riga">${[...s.ok, ...s.extra].map(c => this.car(c, 'leggi')).join('') || '<p class="dim">Nessuno.</p>'}</div><h3>Mancavano</h3><div class="riga">${manca.map(c => this.car(c, 'leggi', 1)).join('') || '<p>Nessuno: li hai fatti tutti.</p>'}</div><p class="dim pic">Tocca un carattere per vedere pezzi, pronuncia e significato.</p><div class="fondo giu">${bt('Continua', 'esci', '', { c: 'p c' })}</div>`; }
    const est = q => q.via === '' && !(q.w > .5 && q.h > .5), pc = q => (q * 100).toFixed(2) + '%', sta = q => `left:${pc(q.x)};top:${pc(q.y)};width:${pc(q.w)};height:${pc(q.h)}`, m = s.mano, sug = s.sug && PER[s.sug], ult = s.ult && PER[s.ult], righe = Math.ceil(s.t.length / 4);
    const sopra = m ? zone(s.A, m.t).map(q => `<button class="cp-z ${est(q) ? 'bo' : 'in ' + q.dove}" data-a="metti" data-v="${q.via}|${q.dove}" style="${sta(q)}" aria-label="${DOVE[q.dove]}">${s.A && est(q) ? segno(q.dove) : ''}</button>`).join('') : s.A ? scatole(s.A, BORDO, BORDO, 1 - 2 * BORDO, 1 - 2 * BORDO).map(q => `<button class="cp-p" data-a="pz" data-v="p${q.via}" data-no style="${sta(largo(q.presa || q))}" aria-label="Sposta ${q.c}"></button>`).join('') : '';
    return `${STILE}<div class="riga" style="align-items:baseline;justify-content:space-between;padding-right:56px"><b style="font-size:22px">${s.ok.length + s.extra.length} <span class="dim" style="font-size:16px">su ${s.tutti.length}</span></b>${this.secondi ? '<b id="ora" style="font-size:22px"></b>' : ''}<b style="font-size:22px">${s.pt} <span class="dim" style="font-size:16px">punti</span></b></div>
<div class="cp-r"><div class="cp-q" style="--r:${righe}"><canvas id="cp"></canvas>${sopra}${s.A || m ? '' : '<p class="dim">Componi qui</p>'}</div>
<div class="cp-l">${ult ? `<button class="tb c" id="ult" data-a="apri" data-v="${ult.c}" data-no><span ${z} style="font-size:46px;line-height:1.1">${ult.c}</span><small>${ult.p}</small></button>` : '<div id="ult" class="dim">L’ultimo trovato</div>'}${m?.da ? `<button class="tb c" ${z} data-a="pz" data-v="${m.da}" data-no style="font-size:32px;padding:2px" aria-label="Togli ${m.t}">${m.t}</button>` : `<button class="tb c" data-a="vuota" data-v="" data-no style="font-size:15px;padding:2px" ${s.A || m ? '' : 'disabled'}>Svuota</button>`}</div></div>
<p style="margin:0;height:42px;line-height:21px;overflow:hidden;font-size:15px">${s.msg || (sug ? `Cerca questo: <b>${sug.p}</b>, ${senso(sug)}` : '')}</p>
<div class="g4" style="gap:6px">${s.t.map(t => `<button class="tb c cp-t${m && !m.da && m.t === t ? ' su' : ''}" ${z} data-a="t" data-v="${t}">${t}<small ${z}>${(FORME[t] || []).filter(siVede).slice(0, 3).join(' ')}</small></button>`).join('')}</div>
<div style="display:grid;grid-template-columns:1.3fr 1.2fr 1fr;gap:6px">${bt('Componi', 'fai', '', { c: 'y c', off: !s.A?.o || !!m })}${bt(sug ? 'Un pezzo (−5)' : 'Aiuto (−5)', 'aiuto', '', { c: 'c', s: 'font-size:15px;padding:4px' })}<button class="tb c" data-a="fine" data-v="" data-no style="font-size:15px;padding:4px">Ho finito</button></div>
<div style="display:flex;gap:6px;overflow-x:auto;min-height:46px;touch-action:pan-x">${[...s.ok, ...s.extra].reverse().map(c => this.car(c, this.H >= 740 && righe < 3 ? 'leggi' : 'apri')).join('')}</div>${this.H >= 740 && righe < 3 ? `<div style="min-height:112px">${ult ? this.carta(s.ult) : ''}</div>` : ''}${s.foglio ? `<div class="cp-f">${this.carta(s.foglio)}${bt('Chiudi', 'chiudi', '', { c: 'p c' })}</div>` : ''}`;
  }
  dopo() {
    const k = this.el.querySelector('#cp'); if (!k) return; const w = k.clientWidth, d = Math.min(3, devicePixelRatio || 1); if (!w) return; k.width = k.height = Math.round(w * d); const g = k.getContext('2d'); g.scale(d, d); if (!this.s.A) return; g.fillStyle = '#f4efe2'; g.textAlign = 'left'; g.textBaseline = 'alphabetic';
    const C = 1 - 2 * BORDO; for (const q of scatole(this.s.A, BORDO, BORDO, C, C)) { const c = siVede(q.g) ? q.g : q.c; g.font = '100px sans-serif'; const m = g.measureText(c), iw = m.actualBoundingBoxLeft + m.actualBoundingBoxRight || 80, ih = m.actualBoundingBoxAscent + m.actualBoundingBoxDescent || 80, pd = Math.min(q.w, q.h) * w * .06, W = q.w * w - pd * 2, H = q.h * w - pd * 2, t = q.posto === 'o' ? 2.4 : 1.7, s = Math.min(W / iw, H / ih), sx = Math.min(W / iw, s * t), sy = Math.min(H / ih, s * t); g.save(); g.translate(q.x * w + pd + (W - iw * sx) / 2, q.y * w + pd + (H - ih * sy) / 2); g.scale(sx, sy); g.fillText(c, m.actualBoundingBoxLeft, m.actualBoundingBoxAscent); g.restore(); }
  }
  car(c, a, d) { return `<button lang="zh-Hans" class="tb c" data-a="${a}" data-v="${c}" data-no style="flex:none;font-size:26px;padding:2px 9px${d ? ';opacity:.7' : ''}">${c}</button>`; }
  mossa() {
    const s = this.s; if (s.pagina === 'fine') return ['esci']; if (s.foglio) return ['chiudi']; if (this.quante === undefined) this.quante = Math.ceil(s.tutti.length * ({ facile: .5 }[this.api.opt.livello] || .75)); const c = s.tutti.find(c => !this.visto(c) && this.modo(c)); if (!c || s.ok.length >= this.quante) return ['fine'];
    const S = strada(this.modo(c)), q = S.find(q => JSON.stringify(q.A) === JSON.stringify(s.A)); if (!q || s.mano && s.mano.t !== q.pz) return ['vuota']; return !q.pz ? ['fai'] : s.mano ? ['metti', `${q.via}|${q.dove}`] : ['t', q.pz];
  }
}
