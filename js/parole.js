// Dizionari dei giochi di parole: forme valide e lessico con traduzione, definizione e frequenza (l'ordine del file).
// Fonti: Wiktionary, FrequencyWords e Leipzig Corpora attraverso i pacchetti @langle (CC BY-SA 4.0); paroleitaliane di F. Napoletano (MIT);
// an-array-of-english-words (MIT); hsk3.1-syllabus (MIT); CC-CEDICT (CC BY-SA 4.0). I file in js/parole/ sono CC BY-SA 4.0.
export const LINGUE = [['it', 'Italiano'], ['en', 'Inglese'], ['de', 'Tedesco'], ['ru', 'Russo'], ['zh', 'Cinese']];
export const VOCI = { it: 'it-IT', en: 'en-GB', de: 'de-DE', ru: 'ru-RU', zh: 'zh-CN' };
// lettere: [quante nel sacchetto, valore]
const S = (t, jolly) => ({ jolly, l: Object.fromEntries(t.split(' ').map(x => { const [c, n, p] = x.split(':'); return [c, [+n, +p]]; })) });
export const SACCO = {
  it: S('a:14:1 b:3:5 c:6:2 d:3:5 e:11:1 f:3:5 g:2:8 h:2:8 i:12:1 l:5:3 m:5:3 n:5:3 o:15:1 p:3:5 q:1:10 r:6:2 s:6:2 t:6:2 u:5:3 v:3:5 z:2:8', 2),
  en: S('a:9:1 b:2:3 c:2:3 d:4:2 e:12:1 f:2:4 g:3:2 h:2:4 i:9:1 j:1:8 k:1:5 l:4:1 m:2:3 n:6:1 o:8:1 p:2:3 q:1:10 r:6:1 s:4:1 t:6:1 u:4:1 v:2:4 w:2:4 x:1:8 y:2:4 z:1:10', 2),
  de: S('a:5:1 b:2:3 c:2:4 d:4:1 e:15:1 f:2:4 g:3:2 h:4:2 i:6:1 j:1:6 k:2:4 l:3:2 m:4:3 n:9:1 o:3:2 p:1:4 q:1:10 r:6:1 s:7:1 t:6:1 u:6:1 v:1:6 w:1:3 x:1:8 y:1:10 z:1:3 ä:1:6 ö:1:8 ü:1:6', 2),
  ru: S('а:8:1 б:2:3 в:4:1 г:2:3 д:4:2 е:9:1 ж:1:5 з:2:5 и:6:1 й:1:4 к:4:2 л:4:2 м:3:2 н:5:1 о:10:1 п:4:2 р:5:1 с:5:1 т:5:1 у:4:2 ф:1:10 х:1:5 ц:1:5 ч:1:5 ш:1:8 щ:1:10 ъ:1:15 ы:2:4 ь:2:3 э:1:8 ю:1:8 я:2:3', 3),
  py: S('a:11:1 b:2:4 c:2:4 d:4:2 e:8:1 f:2:4 g:7:1 h:8:1 i:13:1 j:4:3 k:2:4 l:4:2 m:2:3 n:12:1 o:6:1 p:1:5 q:2:4 r:2:4 s:4:2 t:3:3 u:9:1 w:2:4 x:3:3 y:4:2 z:4:2', 2),
};
export const TASTI = { it: ['qwertyuiop', 'asdfghjkl', 'zxcvbnm'], en: ['qwertyuiop', 'asdfghjkl', 'zxcvbnm'], de: ['qwertzuiopü', 'asdfghjklöä', 'yxcvbnm'], ru: ['йцукенгшщзхъ', 'фывапролджэ', 'ячсмитьбю'], zh: ['qwertyuiop', 'asdfghjkl', 'zxcvbnm'] };
export const piatta = (l, w) => { w = w.toLowerCase(); if (l === 'it') w = w.normalize('NFD').replace(/[\u0300-\u036f]/g, ''); if (l === 'de') w = w.replace(/ß/g, 'ss'); if (l === 'ru') w = w.replace(/ё/g, 'е'); return w; };
export const pinyin = p => p.replace(/[ǖǘǚǜü]/g, 'u').normalize('NFD').replace(/[^a-z]/gi, '').toLowerCase();
const url = f => new URL(`./parole/${f}.txt`, import.meta.url), testo = async f => { if (url(f).protocol === 'file:') return (await import('node:fs')).readFileSync(url(f), 'utf8'); const r = await fetch(url(f)); if (!r.ok) throw new Error(f); return r.text(); };
// le forme sono scritte una dopo l'altra: una maiuscola dice quante lettere iniziali restano dalla parola precedente
function sciogli(t) { const o = []; let p = '', i = 0; while (i < t.length) { let j = i + 1; while (j < t.length) { const c = t.charCodeAt(j); if (c > 64 && c < 91) break; j++; } p = p.slice(0, t.charCodeAt(i) - 65) + t.slice(i + 1, j); o.push(p); i = j; } return o; }
const cache = {};
export class Lingua {
  constructor(l, lex, forme) {
    this.l = l; this.lex = lex; this.per = new Map(); for (const [i, x] of lex.entries()) { x.i = i; if (!this.per.has(x.w)) this.per.set(x.w, x); }
    this.forme = forme || lex.map(x => x.w).sort(); this.tutte = new Set(this.forme);
  }
  ha(w) { return this.tutte.has(w); }
  // posizione della prima forma ≥ w
  posto(w) { let a = 0, b = this.forme.length; while (a < b) { const m = (a + b) >> 1; if (this.forme[m] < w) a = m + 1; else b = m; } return a; }
  inizio(w) { return this.forme[this.posto(w)]?.startsWith(w) || false; }
  conInizio(w, max = 1e9) { const o = []; for (let i = this.posto(w); i < this.forme.length && this.forme[i].startsWith(w) && o.length < max; i++) o.push(this.forme[i]); return o; }
  // come si scrive davvero, e che cosa vuol dire
  scritta(w) { return this.per.get(w)?.s || w; }
  senso(w) { const x = this.per.get(w); return x ? { ...x, tr: x.tr.replace(/^~/, ''), ingl: x.tr[0] === '~' || this.l === 'it' } : null; }
}
export async function carica(l, hsk = 7) {
  const k = l === 'zh' ? l + hsk : l; if (cache[k]) return cache[k];
  if (l === 'zh') { const lex = (await testo('lessico-zh')).split('\n').map(r => { const [w, h, p, t, tr] = r.split('|'); return { w, h: +h, p, t, tr, s: w, py: pinyin(p) }; }).filter(x => x.h <= hsk); return cache[k] = new Lingua(l, lex); }
  const [a, b] = await Promise.all([testo('lessico-' + l), testo('forme-' + l)]);
  return cache[k] = new Lingua(l, a.split('\n').map(r => { const [w, t, g, tr, d, s] = r.split('|'); return { w, t, g: g || '', tr: tr || '', d: d || '', s: s || w }; }), sciogli(b));
}
const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);
const ART = { m: 'der', f: 'die', n: 'das' };
// scheda di una parola per le pagine dei giochi
import { tastoParola } from './esperto.js';
export function scheda(D, w) {
  const x = D.senso(w), tk = tastoParola(D.l, D.scritta(w)), T = tk && `<div style="margin-top:6px">${tk}</div>`; if (!x) return `<div class="voce"><b lang="${D.l}">${esc(D.scritta(w))}</b> <span class="dim">parola valida, senza scheda nel dizionario</span>${T}</div>`;
  return `<div class="voce"><b lang="${D.l}">${D.l === 'de' && x.t === 'n' && ART[x.g] ? ART[x.g] + ' ' : ''}${esc(x.s)}</b>${x.p ? ' ' + esc(x.p) : ''} <span${x.ingl ? ' lang="en"' : ''}>${esc(x.tr)}</span>${x.d ? `<br><span class="dim" lang="${D.l}">${esc(x.d)}</span>` : ''}${T}</div>`;
}
export const OPZ = o => ({ l: o.lingua || 'it', h: +o.hsk || 3 });
// una traduzione uguale alla parola (amen = amen) non spiega niente e regala la risposta
export const uguale = x => x.tr.toLowerCase().split(/[^\p{L}]+/u).includes(x.w);
