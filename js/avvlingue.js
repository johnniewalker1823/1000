// Un'avventura (js/avventura.js) in un'altra lingua. La storia continua a ragionare e a salvare in italiano: qui si traduce solo ciò che si vede.
// Il gioco ha un file per lingua, caricato solo se serve: lingue/<lingua>.js con export
//   testi      gli stessi file di testi italiani, stessi brani, stessa regia e stesse espressioni: cambiano solo le parole
//   reazioni   come le reazioni italiane
//   nomi       una riga per nome: italiano = traduzione (luoghi, persone, oggetti, cose, appunti, tasti)
//   voci       parola=significato; …   (oppure nella frase: parola{senso}; in cinese parole separate da spazi, in russo accento scritto)
// Si passa come V.lingua: vedi games/ladri/game.js
import { leggi, leggiReazioni } from './avventura.js';
import { pezzi, liscia, voci as leggiVoci } from './romanzo.js';
import { Testi, prepara, stile, tocca, togli } from './lingue.js';
const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);
const DIR = { en: 'Choose this', de: 'Das nehmen', ru: 'Выбрать', zh: '选这个' }, ITA = { en: 'Show or hide the Italian', de: 'Italienisch zeigen oder verbergen', ru: 'Показать или скрыть итальянский', zh: '显示或隐藏意大利语' };
export class Traduci {
  // G: la logica del gioco, con i testi italiani; m: il modulo della lingua
  constructor(l, m, G) {
    this.l = l; this.V = { ...new Testi({ default: '' }).V[l], ...leggiVoci(m.voci) }; this.brani = new Map(); this.gen = new Map(); this.nomi = new Map(); this.senza = new Set(); this.guai = []; this.scegli = DIR[l]; this.ita = ITA[l]; this.corpo = l === 'zh' ? 20 : 18;
    for (const r of m.nomi.split('\n')) { const k = r.indexOf(' = '); if (k > 0) this.nomi.set(r.slice(0, k).trim(), r.slice(k + 3).trim()); }
    const A = leggi(G.testi, G.alias), B = leggi(m.testi, G.alias), no = (...x) => this.guai.push(x.join(' ')), metti = (M, a, b) => { if (M.has(a) && M.get(a) !== b) return false; M.set(a, b); return true; };
    for (const k of B.keys()) if (!A.has(k)) no('brano di troppo', k);
    for (const [id, a] of A) {
      const b = B.get(id); if (!b) { no('manca il brano', id); continue; } if (a.parti.length !== b.parti.length) { no(id, 'varianti', a.parti.length, b.parti.length); continue; } const M = new Map(); this.brani.set(id, M);
      a.parti.forEach((p, i) => { const q = b.parti[i]; if (p.muta !== q.muta || !p.voce !== !q.voce) no(id, 'scelta diversa'); if (p.voce) { metti(M, p.voce, q.voce); if (!this.gen.has(p.voce)) this.gen.set(p.voce, q.voce); } if (p.l.length !== q.l.length) return no(id, 'righe', p.l.length, q.l.length);
        p.l.forEach((x, j) => { const y = q.l[j]; if (x[0] !== 'l') { if (x.join() !== y.join()) no(id, 'regia', x.join(), y.join()); return; } if (y[0] !== 'l' || x[1] !== y[1] || x[3] !== y[3]) no(id, 'chi parla', x[2]); if (!metti(M, x[2], y[2])) no(id, 'la stessa frase tradotta in due modi:', x[2]); if (!this.gen.has(x[2])) this.gen.set(x[2], y[2]); }); });
    }
    const R = leggiReazioni(m.reazioni); for (const [p, O] of Object.entries(G.reazioni || {})) for (const [o, L] of Object.entries(O)) { const T = R[p]?.[o]; if (!T && L.every(x => this.gen.has(x[1]))) continue; if (!T || T.length !== L.length) { no('reazione', p, o); continue; } L.forEach((x, i) => { if (x[2] !== T[i][2]) no('reazione', p, o, 'espressione'); if (!this.gen.has(x[1])) this.gen.set(x[1], T[i][1]); }); }
    this.memo = new Map(); stile(); prepara(l);
  }
  // frase italiana → traduzione con i significati dentro. Con un brano si cerca prima lì: la stessa frase può servire a due cose diverse
  di(x, b) { const t = b === undefined ? this.nomi.get(x) ?? this.gen.get(x) : this.brani.get(b)?.get(x) ?? this.gen.get(x) ?? this.nomi.get(x); if (t === undefined && /\p{L}/u.test(x)) this.senza.add(x); return t; }
  liscio(x, b) { if (typeof x !== 'string') return x; const t = this.di(x, b); if (t === undefined) return x; let r = this.memo.get(t); if (r === undefined) this.memo.set(t, r = liscia(t, this.l)); return r; }
  html(x, b) { const t = this.di(x, b), l = this.l; if (t === undefined) return esc(x); return `<span lang="${l}">${pezzi(t, l, this.V).map(p => p.s !== undefined ? esc(p.s) : !p.g && !p.p ? esc(p.w) : `<span class="pa" data-a="parola" data-w="${esc(l === 'ru' ? p.a : p.w)}" data-g="${esc(p.g)}"${p.p ? ` data-p="${esc(p.p)}"` : ''}>${esc(p.w)}</span>`).join('')}</span>`; }
  // la scheda della parola: resta dentro il gioco anche vicino ai bordi. Dice se adesso è aperta
  tocca(b, el) { tocca(b, el, this.l); const c = el.querySelector('.lsc'); if (!c) return false; const y = c.offsetTop, m = el.clientHeight - c.offsetHeight - 6; if (y > m) c.style.top = Math.max(6, b.getClientRects()[0].top - el.getBoundingClientRect().top - c.offsetHeight - 8) + 'px'; return true; }
  togli(el) { togli(el); }
}
// carica la lingua scelta, una volta sola; in italiano non carica niente
const PRONTE = {}; export async function traduci(l, carica, G) { return !l || l === 'it' ? null : PRONTE[l] ||= new Traduci(l, await carica(l), G); }
