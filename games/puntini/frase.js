// Mette le risposte nella frase: unisce la preposizione all'articolo, accorda il verbo, sistema maiuscole e punti. Non sa niente di gusti o punteggi.
const ART = { il: ['del', 'al', 'dal', 'nel', 'sul'], lo: ['dello', 'allo', 'dallo', 'nello', 'sullo'], la: ['della', 'alla', 'dalla', 'nella', 'sulla'], i: ['dei', 'ai', 'dai', 'nei', 'sui'], gli: ['degli', 'agli', 'dagli', 'negli', 'sugli'], le: ['delle', 'alle', 'dalle', 'nelle', 'sulle'] }, P = ['di', 'a', 'da', 'in', 'su'];
export function unisci(prep, t) { const i = P.indexOf(prep), m = t.match(/^(il|lo|la|i|gli|le) (.*)$/s), l = t.match(/^l’(.*)$/s); if (m) return `${ART[m[1]][i]} ${m[2]}`; if (l) return ART.lo[i].replace('llo', 'll’').replace('lo', 'l’') + l[1]; if (prep === 'a' && /^a/i.test(t)) return 'ad ' + t; return `${prep} ${t}`; }
// → pezzi [{ t, r }]: r = indice della risposta, o undefined per il testo della frase. Senza risposta resta il vuoto
export function pezzi(f, L) {
  const o = []; let n = 0; const su = () => { const p = o.map(x => x.t).join('').trimEnd(); return !p || /[.?!:]$/.test(p) && !/:$/.test(p) || /[«]$/.test(p) && !/: «$/.test(p) && false; };
  const N = i => L[i]?.n === 'p' ? 1 : 0; const T = f.t.replace(/\{([^{}|]*)\|([^{}|]*)\}/g, (_, a, b, dove, tutto) => { const i = (tutto.slice(0, dove).match(/_/g) || []).length; return [a, b][N(i)]; });
  for (const x of T.split(/(\{(?:di|a|da|in|su)\}_|_)/)) { if (!x) continue; const m = x.match(/^(?:\{(\w+)\})?_$/); if (!m) { o.push({ t: x }); continue; } const c = L[n]; let t = c ? m[1] ? unisci(m[1], c.t) : c.t : (m[1] ? m[1] + ' ' : '') + '_____'; if (c && su()) t = t[0].toUpperCase() + t.slice(1); o.push({ t, r: n++, v: !c }); }
  // una risposta che finisce col punto o con le virgolette non raddoppia la punteggiatura
  o.forEach((x, i) => { const p = o[i - 1]; if (p?.r !== undefined && /[.!?…]$/.test(p.t) && /^[.!?]/.test(x.t)) x.t = x.t.slice(1); if (p?.r !== undefined && !p.v && p.t.includes(', ') && /^ [a-zè]/.test(x.t)) x.t = ',' + x.t; }); return o;
}
export const intera = (f, L) => pezzi(f, L).map(x => x.t).join('');
