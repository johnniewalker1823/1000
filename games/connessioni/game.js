import { segue } from '../../js/tavolo.js';
import { scorta } from '../../js/scorta.js';
import { Tavolo, bt, esc } from '../../js/tavolo.js';
import { carica, scheda, OPZ, LINGUE } from '../../js/parole.js';
import { ai } from '../../js/ai.js';
import { GRUPPI } from './gruppi.js';
const COL = ['#f3c33c', '#7ccf9a', '#6fb4e8', '#d58be0']; let D;
const LISTE = {}; const liste = l => LISTE[l] ??= GRUPPI[l].trim().split('\n').map(r => { const i = r.indexOf(':'); return { t: r.slice(0, i), w: r.slice(i + 1).split(',').map(x => x.trim()) }; });
scorta.banca('connessioni', liste('it'));
// quante ripartizioni in quattro quartetti sono possibili con le liste note (si ferma a 2)
function soluzioni(P, G) { const q = [0, 0, 0, 0], can = P.map(w => [0, 1, 2, 3].filter(k => G[k].has(w))); const o = can.map((_, i) => i).sort((a, b) => can[a].length - can[b].length); let n = 0; const va = i => { if (n > 1) return; if (i === 16) { n++; return; } for (const k of can[o[i]]) if (q[k] < 4) { q[k]++; va(i + 1); q[k]--; } }; va(0); return n; }
export default class extends Tavolo {
  static async prepara(o) { const { l, h } = OPZ(o); D = await carica(l, h); }
  constructor(api) { super(api); this.quanti = { 3: 3, 5: 5 }[api.opt.partita] || 1; this.avvia(); if (this.s.fase === 'ai') this.chiedi(); }
  nuova() { const s = { n: 0, punti: 0, vinte: 0, usati: this.api.load('usati:' + D.l) || [] }; this.schema(s); return s; }
  schema(s) {
    s.sel = []; s.fatti = []; s.err = 0; s.prov = []; s.msg = ''; s.n++; s.fase = 'gioca'; s.info = null;
    if (this.api.opt.ai === 'si') { s.fase = 'ai'; return; } const L = liste(D.l), r = this.r, vuoi = [0, 2, 4][this.lv]; let best = null;
    for (let t = 0; t < 400; t++) {
      const fr = L.filter(g => !s.usati.includes(g.t)), base = fr.length > 12 ? fr : L, G = [r.pick(base)];
      while (G.length < 4) { const vic = base.filter(g => !G.includes(g) && G.some(h => h.w.some(w => g.w.includes(w)))), g = vic.length && r() < .3 + this.lv * .25 ? r.pick(vic) : r.pick(base); if (!G.includes(g)) G.push(g); }
      const tutte = new Set(), Q = []; for (const g of G) { const fuori = G.filter(h => h !== g), w = r.shuffle(g.w.filter(x => !tutte.has(x))).sort((a, b) => fuori.some(h => h.w.includes(b)) - fuori.some(h => h.w.includes(a))); const q = this.lv ? w.slice(0, 4) : r.shuffle(w).slice(0, 4); if (q.length < 4) break; q.forEach(x => tutte.add(x)); Q.push({ t: g.t, w: q }); }
      if (Q.length < 4) continue; const ins = G.map(g => new Set(g.w)), P = Q.flatMap(q => q.w); if (soluzioni(P, ins) !== 1) continue;
      const tr = P.filter(w => ins.filter(x => x.has(w)).length > 1).length, v = -Math.abs(tr - vuoi); if (!best || v > best.v) best = { v, Q, tr }; if (!v) break;
    }
    s.G = best.Q; s.P = r.shuffle(best.Q.flatMap(q => q.w)); s.usati = [...best.Q.map(q => q.t), ...s.usati].slice(0, Math.floor(L.length * .55)); this.api.save('usati:' + D.l, s.usati);
  }
  async chiedi() {
    const s = this.s, nome = LINGUE.find(x => x[0] === D.l)[1].toLowerCase(); this.disegna();
    try {
      const o = await ai.chiedi(`Inventa uno schema del gioco Connections con parole in ${nome}: 4 gruppi di 4 parole, 16 parole tutte diverse, ${['facile, con legami chiari', 'di media difficoltà, con due o tre parole che sembrano stare in un altro gruppo', 'difficile, con parole a doppio senso e almeno cinque parole che sembrano stare in un altro gruppo'][this.lv]}. La soluzione deve essere una sola. Il titolo di ogni gruppo è in italiano, breve e preciso. Ordina i gruppi dal più facile al più difficile. Evita questi temi già usati: ${(this.api.load('temi') || []).join('; ') || 'nessuno'}.`, [], { type: 'object', additionalProperties: false, required: ['gruppi'], properties: { gruppi: { type: 'array', items: { type: 'object', additionalProperties: false, required: ['titolo', 'parole'], properties: { titolo: { type: 'string' }, parole: { type: 'array', items: { type: 'string' } } } } } } });
      const Q = o.gruppi.map(g => ({ t: g.titolo, w: g.parole.map(x => x.trim()) })), P = Q.flatMap(q => q.w); if (Q.length !== 4 || Q.some(q => q.w.length !== 4) || new Set(P).size !== 16) throw new Error('Lo schema ricevuto non era valido.');
      if (this.over) return; s.G = Q; s.P = this.r.shuffle([...P]); s.fase = 'gioca'; this.api.save('temi', [...Q.map(q => q.t), ...(this.api.load('temi') || [])].slice(0, 40));
    } catch (e) { if (this.over) return; const v = this.api.opt.ai; this.api.opt.ai = 'no'; s.n--; this.schema(s); this.api.opt.ai = v; s.msg = `${e.message} Uso uno schema dell’app.`; } this.salva(); this.disegna();
  }
  a_p(i) { const s = this.s, w = s.P[+i]; if (s.finito) { s.info = w; return; } const k = s.sel.indexOf(w); if (k >= 0) s.sel.splice(k, 1); else if (s.sel.length < 4) s.sel.push(w); s.msg = ''; }
  a_mescola() { this.r.shuffle(this.s.P); }
  a_togli() { this.s.sel = []; }
  a_prova() {
    const s = this.s; if (s.sel.length < 4) return; const k = [...s.sel].sort().join(); if (s.prov.includes(k)) { s.msg = 'Questi quattro li hai già provati.'; return; } s.prov.push(k);
    const c = s.G.map(g => g.w.filter(w => s.sel.includes(w)).length), m = Math.max(...c);
    if (m === 4) { const j = c.indexOf(4); s.fatti.push(j); s.P = s.P.filter(w => !s.sel.includes(w)); s.sel = []; s.punti += 25 + (4 - s.err) * 5; this.suono(s.fatti.length === 4 ? 'vinci' : 'si'); if (s.fatti.length === 4) { s.finito = 1; s.vinte++; s.msg = ['Nessun errore.', 'Un solo errore.', 'Due errori.', 'All’ultimo tentativo.'][s.err]; } return; }
    s.err++; this.suono('no'); this.api.buzz(60); s.msg = m === 3 ? 'Ne manca una: tre sono dello stesso gruppo.' : 'No.'; if (s.err >= 4) { s.finito = 2; s.msg = 'Tentativi finiti. Ecco i gruppi.'; for (let j = 0; j < 4; j++) if (!s.fatti.includes(j)) s.fatti.push(j); s.sel = []; }
  }
  a_parola(w) { this.s.info = w; }
  a_avanti() { const s = this.s; s.errTot = (s.errTot || 0) + s.err; if (s.n >= this.quanti) { this.score = s.punti; const m = s.errTot / this.quanti; this.fine(s.vinte < this.quanti ? s.vinte ? 1 : 0 : m <= 1 ? 3 : m <= 2 ? 2 : 1, [['Risolti', `${s.vinte} su ${this.quanti}`], ['Errori', s.errTot]], s.vinte === this.quanti ? 'Tutti trovati' : 'Fine'); return; } s.finito = 0; this.schema(s); if (s.fase === 'ai') this.chiedi(); }
  html() {
    const s = this.s, z = `lang="${D.l === 'zh' ? 'zh-Hans' : D.l}"`; if (s.fase === 'ai') return `<h2 style="margin-top:calc(var(--pieno,100dvh)*.3)">L’AI prepara lo schema</h2><p class="dim">Può volerci un minuto.</p>`;
    const chiave = w => { const p = w.toLowerCase().normalize('NFD').replace(/[\u0300\u0301]/g, '').replace(/ё/g, 'е').normalize('NFC'); return D.per.has(w) ? w : D.per.has(p) ? p : D.per.has(w.toLowerCase()) ? w.toLowerCase() : null; };
    const f = s.fatti.map(j => { const g = s.G[j]; return `<div class="voce" style="background:${COL[j]};color:#17292b;text-align:center;padding:10px 8px"><b style="font-size:17px">${esc(g.t)}</b><div ${z} style="display:flex;flex-wrap:wrap;justify-content:center;gap:2px 12px;font-size:${D.l === 'zh' ? 22 : 17}px">${g.w.map(w => s.finito && chiave(w) ? `<button data-a="parola" data-v="${esc(w)}" data-no style="all:unset;min-height:32px;text-decoration:underline dotted">${esc(w)}</button>` : `<span>${esc(w)}</span>`).join('')}</div></div>`; }).join('');
    const mis = w => D.l === 'zh' ? 24 : (k => k > 11 ? 11.5 : k > 9 ? 13 : k > 7 ? 14.5 : 17)(Math.max(...w.split(' ').map(x => x.length))), inf = s.info && chiave(s.info);
    return `<div class="dim" style="padding-right:56px;min-height:28px">${this.quanti > 1 ? `Schema ${s.n} di ${this.quanti}. ` : ''}Trova quattro gruppi di quattro.</div>${f}${s.finito ? '' : `<div class="g4" style="gap:6px" ${z}>${s.P.map((w, i) => `<button class="tb c ${s.sel.includes(w) ? 'y' : ''}" data-a="p" data-v="${i}" aria-pressed="${s.sel.includes(w)}" style="min-height:74px;padding:2px;font-size:${mis(w)}px;overflow-wrap:anywhere;line-height:1.1">${esc(w)}</button>`).join('')}</div>`}<p style="margin:0;min-height:24px">${esc(s.msg)}</p>${s.finito ? `${inf ? scheda(D, inf) : '<p class="dim">Tocca una parola sottolineata per sapere che cosa vuol dire.</p>'}<div class="fondo giu">${segue('avanti', s.finito === 1 ? 5 : 9)}</div>` : `<div class="riga" style="justify-content:center;gap:8px" aria-label="Errori ancora possibili: ${4 - s.err}">${[0, 1, 2, 3].map(i => `<i style="width:15px;height:15px;border-radius:50%;background:${i < 4 - s.err ? 'var(--ink)' : 'var(--up)'}"></i>`).join('')}</div><div class="fondo giu"><div class="g3">${bt('Mescola', 'mescola', '', { c: 'c' })}${bt('Togli', 'togli', '', { c: 'c', off: !s.sel.length })}${bt('Prova', 'prova', '', { c: 'p c', off: s.sel.length < 4 })}</div></div>`}`;
  }
  mossa() { const s = this.s; if (s.fase === 'ai') return ['nulla']; if (s.finito) return ['avanti']; if (s.sel.length === 4) return s.prov.includes([...s.sel].sort().join()) ? ['togli'] : ['prova']; const j = [0, 1, 2, 3].find(j => !s.fatti.includes(j)); const g = s.G[j].w; if (Math.random() < .1) return ['p', Math.random() * s.P.length | 0]; const fuori = s.sel.find(w => !g.includes(w)); return ['p', s.P.indexOf(fuori ?? g.find(w => !s.sel.includes(w)))]; }
}
