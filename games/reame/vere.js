// Nomi e testi originali in inglese: non stanno nel progetto. Li scarica chi gioca, dal progetto libero «dominiontabs» su GitHub, e restano sul suo telefono.
import { store } from '../../js/store.js';
import { codice } from './nomi.js';
import { C, SERIE } from './carte.js';
const DA = 'https://raw.githubusercontent.com/sumpfork/dominiontabs/66219296e2c54220b4f5dad7514e76d918d2ee26/card_db_src/en_us/', K = 'reame:vere';
let V = null;
export const vere = () => V ??= store.get(K) || null;
export const ci = () => !!vere();
// carte aggiunte al gioco dopo l'ultima volta che si è scaricato
export const mancano = () => ci() ? Object.keys(C).filter(k => !vere().c[k]).length : 0;
export const ha = L => ci() && L.every(k => vere().c[k]);
export const togli = () => { store.set(K, null); V = null; };
export async function scarica() {
  const prendi = async f => { const r = await fetch(DA + f).catch(() => { throw new Error('Non riesco a raggiungere l’archivio. Controlla la connessione e riprova.'); }); if (!r.ok) throw new Error(`L’archivio non risponde (${r.status}). Riprova più tardi.`); return r.json(); };
  const [T, S] = await Promise.all([prendi('cards_en_us.json'), prendi('sets_en_us.json')]), c = {}, s = {};
  for (const n in T) { const k = codice(n); if (C[k]) c[k] = [String(T[n].name || n), String(T[n].description || ''), String(T[n].extra || '')]; }
  for (const n in S) { const k = codice(n); if (SERIE.some(x => x.k === k)) s[k] = String(S[n].set_name || n); }
  if (Object.keys(c).length < 20) throw new Error('Il file è arrivato rovinato. Riprova.'); V = { c, s }; store.set(K, V); if (!store.get(K)) { V = null; throw new Error('Sul telefono non c’è spazio per salvarle.'); }
}
const esc = s => s.replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);
const VIR = [['carte', 'carta'], ['azioni', 'azione'], ['monete', 'moneta'], ['acquisti', 'acquisto']];
export const nome = k => vere()?.c[k]?.[0] || C[k].n || '?';
export const nomeSerie = x => vere()?.s[x.k] || x.n;
// testo della carta in html: l'originale, o il nostro
export function testo(k) {
  const v = vere()?.c[k]?.[1]; if (v) return esc(v).replace(/&lt;line&gt;/g, '<hr>').replace(/&lt;(br|n)&gt;/g, '<br>').replace(/&lt;\*?(COIN|VP|POTION|DEBT)\*?&gt;/g, (_, x) => ({ COIN: 'Coins', VP: 'VP', POTION: 'Potion', DEBT: 'Debt' })[x]).replace(/&lt;\/?[a-z*]+&gt;/gi, '').replace(/(<br>\s*)+$/, '').replace(/(\+\d+ (?:Cards?|Actions?|Buys?|Coins?))/g, '<b>$1</b>');
  const d = C[k], o = (d.e || []).map((n, i) => n ? `<b>+${n} ${VIR[i][n > 1 ? 0 : 1]}</b>` : '').filter(Boolean); if (d.m) o.push(`Vale ${d.m} ${d.m > 1 ? 'monete' : 'moneta'}.`); if (typeof d.pv === 'number') o.push(`${d.pv} ${Math.abs(d.pv) > 1 ? 'punti' : 'punto'} a fine partita.`); return o.join(', ') + (d.d ? (o.length ? '. ' : '') + d.d : '');
}
export const spiega = k => esc(vere()?.c[k]?.[2] || '').replace(/&lt;(br|n|line)&gt;/g, '<br>').replace(/&lt;\*?(COIN|VP|POTION|DEBT)\*?&gt;/g, (_, x) => ({ COIN: 'Coins', VP: 'VP', POTION: 'Potion', DEBT: 'Debt' })[x]).replace(/&lt;\/?[a-z*]+&gt;/gi, '');
