// Dai testi di una storia al gioco per js/avventura.js. Tutto ciò che si legge, e quando si legge, sta in testi/<storia>.js, una riga per cosa:
//   * luogo | Nome                      poi «chi: brera tullio?giorno» e «esce: piazza bottega?sa» (nome?condizione; più condizioni unite da +)
//   & persona | Nome | #colore          poi «g: che cosa si vede guardandola»
//   ~ persona                           poi «oggetto|oggetto(espr): risposta / replica» e «resto: una // due // tre»
//   @ luogo.cosa | Nome | Verbo ? cond  poi «g:» guardarla e «u:» usarla
//   $ oggetto | Nome                    poi «i:» com'è e «o: una // due» che cosa si dice quando lì non serve
//   % appunto | testo       = chiave | testo       ? aiuto | quando | finché | domanda | gradino | gradino | gradino
//   ## brano ? cond # resta fine        «> frase scelta», «>* scelta non detta», «chi(espr): battuta», [regia], «--» la volta dopo
// Nomi dei brani: persona.ciao, persona.voce (con «>» entra da sola nel suo menu), usa.luogo.cosa, guarda.…, con.oggetto.(persona|luogo.cosa), unisci.a.b, passa.luogo.dove, entra.luogo, prova.nome.esito.
// Più brani per la stessa cosa: in fondo «@2», «@3»; vale il primo la cui condizione è vera.
// Condizioni: fatto o oggetto in tasca, !negato, a|b, b:brano (già sentito), atto2, conto>=2. Regia: +oggetto −oggetto !fatto ^conto vai: menu: prova: atto: fine: suono: pausa
import { Storia, gesto } from '../../js/avventura.js';

const tipo = s => s.replaceAll("'", '’');
const prova1 = (s, t) => { let m; if (t[0] === '!') return !prova1(s, t.slice(1)); if ((m = /^(\w+)>=(\d+)$/.exec(t))) return (s.s.f[m[1]] || 0) >= +m[2]; if (/^atto\d$/.test(t)) return s.s.atto >= +t[4]; if (t.startsWith('b:')) return s.volte(t.slice(2)) > 0; return s.h(t) || s.ha(t); };
export const cond = t => { const L = (t || '').trim().split(/[\s+]+/).filter(Boolean).map(x => x.split('|')); return s => L.every(a => a.some(x => prova1(s, x))); };
export function componi(testo, extra = {}) {
  const N = { LUOGHI: {}, PERSONE: {}, COLORI: {}, OGGETTI: {}, COSE: {}, ATTI: {}, APPUNTI: {}, UI: {} }, B = new Map(), se = {}, segni = {}, G = { nomi: N, B, testi: [], scene: {}, menu: {}, usa: {}, guarda: {}, con: {}, unisci: {}, parla: {}, passa: {}, reazioni: {}, restano: {}, pool: {}, aiuti: [], finali: {}, prova: {}, luoghi: [], ...extra };
  const io = extra.io, dico = (chi, t, e) => ['l', chi === io || chi === undefined ? 'milo' : chi, t, ...(e ? [e] : [])]; let b, p, R, q, qv, luogo; const nuovo = id => { if (B.has(id)) throw new Error('brano doppio: ' + id); B.set(id, b = { id, parti: [p = { l: [] }] }); };
  const riga = s => { if (s === '--') { b.parti.push(p = { l: [] }); return; } if (s[0] === '>') { p.muta = s[1] === '*'; p.voce = s.slice(p.muta ? 2 : 1).trim(); if (!p.muta) p.l.push(dico(undefined, p.voce)); return; } if (s[0] === '[') { for (const m of s.matchAll(/\[([^\]]+)\]/g)) p.l.push(...gesto(m[1])); return; } const m = /^([a-z0-9_]+)(?:\(([a-z]+)\))?:\s*(.+)$/.exec(s); p.l.push(m ? dico(m[1], m[3], m[2]) : dico(undefined, s)); };
  for (const r0 of tipo(testo).split('\n')) {
    const s = r0.trim(); if (!s) continue; const k = s.slice(0, 2), T = s.slice(2).split('|').map(x => x.trim()); let m;
    if (s.startsWith('## ')) { const [a, f = ''] = s.slice(3).split('#').map(x => x.trim()), [id, c] = a.split('?').map(x => x.trim()); nuovo(id); se[id] = cond(c); segni[id] = f.split(/\s+/); R = q = null; continue; }
    if (k === '* ') { luogo = T[0]; N.LUOGHI[luogo] = T[1]; N.COSE[luogo] = {}; G.luoghi.push(luogo); G.scene[luogo] = { chi: () => [], uscite: () => ({}) }; q = R = null; continue; }
    if (k === '& ') { [q] = T; N.PERSONE[q] = T[1]; N.COLORI[q] = T[2]; qv = 'p'; R = null; continue; }
    if (k === '~ ') { R = G.reazioni[T[0]] = {}; G.restano[T[0]] = []; q = T[0]; qv = 'r'; continue; }
    if (k === '@ ') { const [v, c] = (T[2] || 'Tocca').split('?').map(x => x.trim()), [l, id] = T[0].split('.'); N.COSE[l][id] = [T[1], id, v]; se['@' + T[0]] = cond(c); q = T[0]; qv = 'c'; R = null; continue; }
    if (k === '$ ') { [q] = T; N.OGGETTI[q] = T[1]; G.pool[q] = []; qv = 'o'; R = null; continue; }
    if (k === '% ') { N.APPUNTI[T[0]] = T[1]; continue; } if (k === '= ') { const [a, v] = T; if (/^atto\d/.test(a)) N.ATTI[a.slice(4)] = v; else if (a.startsWith('fine.')) G.finali[a.slice(5)] = { titolo: v, testo: T[2] }; else N.UI[a] = v; continue; }
    if (k === '? ') { G.aiuti.push({ id: T[0], se: cond(T[1]), fatto: cond(T[2]) }); B.set('h.' + T[0], { id: 'h.' + T[0], parti: [{ l: T.slice(3).map(t => dico(undefined, t)) }] }); continue; }
    if (luogo && (m = /^(chi|esce):\s*(.*)$/.exec(s))) { const L = m[2].split(/\s+/).filter(Boolean).map(x => { const [n, c] = x.split('?'); return [n, cond(c)]; }); if (m[1] === 'chi') G.scene[luogo].chi = z => L.filter(x => x[1](z)).map(x => x[0]); else { G.scene[luogo].uscite = z => Object.fromEntries(L.filter(x => x[1](z)).map(x => ['a_' + x[0], x[0]])); G.scene[luogo].tutte = L.map(x => x[0]); } continue; }
    if (R && (m = /^([a-z0-9_|]+)(?:\(([a-z]+)\))?:\s*(.*)$/.exec(s))) { if (m[1] === 'resto') G.restano[q] = m[3].split(' // ').map(x => [[q, x.trim()]]); else for (const o of m[1].split('|')) R[o] = m[3].split(' / ').map((x, i) => [i % 2 ? 'milo' : q, x.trim(), ...(i || !m[2] ? [] : [m[2]])]); continue; }
    if (q && qv !== 'r' && (m = /^([guio]):\s*(.*)$/.exec(s))) { if (m[1] === 'o') { G.pool[q] = m[2].split(' // ').map(x => x.trim()); continue; } nuovo({ g: 'g.', u: 'usa.', i: 'i.' }[m[1]] + q); if (m[2]) riga(m[2]); continue; }
    if (!b) throw new Error('riga fuori posto: ' + s); riga(s);
  }
  // ---- le regole nascono dai nomi dei brani
  const primo = L => s => L.find(id => !se[id] || se[id](s)), gr = {}; for (const id of B.keys()) (gr[id.replace(/@\d+$/, '')] ||= []).push(id);
  for (const [id, L0] of Object.entries(gr)) { const L = [...L0].sort((a, z) => a.includes('@') === z.includes('@') ? 0 : a.includes('@') ? -1 : 1), t = id.split('.'), f = primo(L), via = t.slice(1); // chi ha una condizione passa prima
    if (t[0] === 'usa') G.usa[via.join('.')] = f; else if (t[0] === 'g' || t[0] === 'guarda') { const z = via.join('.'), prima = G.guarda[z]; G.guarda[z] = t[0] === 'g' ? s => prima?.(s) || f(s) : s => f(s) || prima?.(s); } else if (t[0] === 'i') (G.guardaOgg ||= {})[via[0]] = f; else if (t[0] === 'con') G.con[via[0] + '>' + via.slice(1).join('.')] = f; else if (t[0] === 'unisci') G.unisci[via.join('>')] = f; else if (t[0] === 'passa') G.passa[via[0] + '.a_' + via[1]] = f; else if (t[0] === 'prova') (G.prova[via[0]] ||= {})[via[1]] = f; else if (t[0] === 'entra') G.scene[via[0]].entra = L0.map(x => [x, se[x]]);
    else if (N.PERSONE[t[0]] && t[1] === 'ciao') G.parla[t[0]] = s => { const x = f(s); return { b: x, ...(segni[x].includes('solo') || !G.apribile(s, t[0]) ? {} : { menu: t[0] }) }; }; }
  for (const [id, { parti: [z] }] of B) if (z.voce && !id.startsWith('h.')) { const t = id.split('.')[0]; (G.menu[t] ||= { voci: [] }).voci.push({ b: id, se: se[id], resta: segni[id].includes('resta'), fine: segni[id].includes('fine') || z.l.some(x => ['vai', 'menu', 'prova', 'fine', 'atto'].includes(x[0])) }); }
  for (const [k, M] of Object.entries(G.menu)) if (N.PERSONE[k]) { if (!B.has(k + '.via')) { B.set(k + '.via', { id: k + '.via', parti: [{ muta: true, voce: N.UI.via || 'Basta così', l: [] }] }); segni[k + '.via'] = []; M.voci.push({ b: k + '.via', resta: true, fine: true }); } }
  G.apribile = (s, k) => !!G.menu[k] && G.menu[k].voci.some(o => !/\.via$/.test(o.b) && (!o.se || o.se(s)) && (o.resta || !s.volte(o.b)));
  for (const [l, S] of Object.entries(G.scene)) { S.cose = s => Object.keys(N.COSE[l]).filter(c => se[`@${l}.${c}`](s)); S.vista = s => extra.vista?.[l]?.(s) || {}; }
  G.se = se; G.segni = segni; G.mappa = s => !s.s.menu && G.mete(s).length > 1 && !extra.senzaMappa?.(s);
  // dove si arriva a piedi senza che nessuno fermi: solo posti già visti
  G.mete = s => { const V = [s.s.scena], S0 = s.s.scena; for (const l of V) { s.s.scena = l; for (const [k, d] of Object.entries(s.uscite())) if (!V.includes(d) && s.s.visti[d] && !G.passa[l + '.' + k]?.(s)) V.push(d); } s.s.scena = S0; return V; };
  return G;
}
export class Sera extends Storia {
  constructor(G, s) { super(G, s); this.s.prove ||= {}; }
  // la lista gira: mai due volte di fila la stessa risposta
  giro(k, L, chi) { const n = this.s.v['~' + k] = (this.s.v['~' + k] ?? -1) + 1, x = L[n % L.length]; this.s.coda.push(...(typeof x === 'string' ? [['l', chi, x]] : x.map(y => ['l', ...y]))); return true; }
  azioni(q) { return super.azioni(q); }
  verbo(q) { return this.G.nomi.COSE[this.s.scena]?.[q.id]?.[2] || this.G.mani?.[q.p] || 'Tocca'; }
  fai(verbo, id, ogg) {
    if (this.s.coda.length || this.s.menu || this.s.finito) return false; const G = this.G;
    if (verbo === 'con' && this.ha(ogg)) { const q = this.punti().find(x => x.id === id); if (!q) return false; if (q.p) { if (this.esito(G.con[ogg + '>' + q.p])) return true; const R = G.reazioni[q.p]?.[ogg]; if (R) { this.s.coda.push(...R.map(x => ['l', ...x])); return true; } if (!G.restano[q.p]?.length) { this.s.coda.push(['manca', ogg + '>' + q.p]); return true; } return this.giro(q.p, G.restano[q.p]); } if (q.tipo === 'cosa' && this.esito(G.con[ogg + '>' + this.s.scena + '.' + id])) return true; return this.giro('o.' + ogg, G.pool[ogg], 'milo'); }
    if (verbo === 'unisci') { if (id === ogg) return false; if (this.esito(G.unisci[id + '>' + ogg]) || this.esito(G.unisci[ogg + '>' + id])) return true; return this.giro('x', G.nomi.UI.unisci.split(' // '), 'milo'); }
    return super.fai(verbo, id, ogg);
  }
  scegli(b) { const s = this.s, m = s.menu, o = m && this.G.menu[m].voci.find(x => x.b === b); if (!o || s.coda.length || !this.voci().some(v => v.b === b)) return false; s.menu = null; this.metti(b); if (!o.fine) s.coda.push(['torna', m]); return true; }
  passo() {
    const s = this.s, N = this.G.nomi; while (s.coda.length) {
      const x = s.coda.shift(), [a, v] = x; if (a === 'l' || a === 'suono' || a === 'pausa' || a === 'prova') return x;
      if (a === 'manca') { (this.mancano ??= new Set()).add(v); continue; }
      if (a === 'b') { s.bb = v; const B = this.G.B.get(v); if (!B) throw new Error('manca il brano ' + v); const n = s.v[v] = (s.v[v] || 0) + 1; s.coda.unshift(...B.parti[Math.min(n, B.parti.length) - 1].l.map(y => [...y])); }
      else if (a === '+') { if (!N.OGGETTI[v]) throw new Error('oggetto? ' + v); if (!this.ha(v)) { s.inv.push(v); return ['preso', v]; } }
      else if (a === '-') { if (N.OGGETTI[v]) s.inv = s.inv.filter(o => o !== v); else delete s.f[v]; }
      else if (a === '^') s.f[v] = (s.f[v] || 0) + 1;
      else if (a === '!') { const nuovo = !s.f[v]; s.f[v] = 1; if (nuovo && N.APPUNTI[v]) return ['appunto', v]; }
      else if (a === 'vai') { this.arriva(v); return ['vai', v]; }
      else if (a === 'atto') { s.atto = v; return ['atto', v]; }
      else if (a === 'menu') s.menu = v || null;
      else if (a === 'torna') s.menu = this.G.apribile(this, v) || !N.PERSONE[v] ? v : null;
      else if (a === 'fine') { s.finito = v; s.coda = []; return ['fine', v]; }
      else throw new Error('regia: ' + a + ' ' + v);
    } return null;
  }
  // com'è andato un momento forte: si, no, oltre (o un esito suo)
  esitoProva(id, r) { const P = this.s.prove[id] ||= { n: 0 }; if (r === 'no') P.n++; P.st = null; if (!this.esito(this.G.prova[id]?.[r])) throw new Error(`prova senza seguito: ${id}.${r}`); }
}
