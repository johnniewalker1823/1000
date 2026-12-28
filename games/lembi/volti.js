// Le facce dei personaggi come figure pronte da mettere sulla tela, una per espressione. Si preparano da sole la prima volta che servono.
// Riusabile: volto(personaggio, espressione) → tela rotonda, o null finché non è pronta. personaggio = { id, c, p } come in personaggi.js
import { cartone } from '../../js/ritratti.js';
import { FACCE } from './personaggi.js';
const M = new Map(), LATO = 132;
const misto = (c, k) => { const n = parseInt(c.slice(1), 16), f = v => Math.round(k > 0 ? v + (255 - v) * k : v * (1 + k)); return '#' + [n >> 16, n >> 8 & 255, n & 255].map(v => f(v).toString(16).padStart(2, '0')).join(''); };
export { misto };
export function disegnoVolto(c, es = 'calmo') { return cartone({ ...c.p, es: FACCE[es] || undefined, tr: { ...c.p.tr, ab: misto(c.c, -.25), sf: misto(c.c, .62), ...(es === 'calmo' ? {} : { oc: es === 'paura' ? 'grandi' : c.p.tr.oc }) } }, 'carta'); }
export function volto(c, es = 'calmo') {
  const k = c.id + '/' + es, v = M.get(k); if (v) return v.tela; const o = { tela: null }; M.set(k, o); const im = new Image(); im.onload = () => { const t = document.createElement('canvas'); t.width = t.height = LATO; const g = t.getContext('2d'); g.beginPath(); g.arc(LATO / 2, LATO / 2, LATO / 2, 0, 7); g.clip(); g.drawImage(im, 0, 0, LATO, LATO); o.tela = t; };
  im.src = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(disegnoVolto(c, es).replace('<svg viewBox="0 0 240 290" style="display:block;width:100%;border-radius:10px"', `<svg xmlns="http://www.w3.org/2000/svg" width="${LATO * 2}" height="${LATO * 2}" viewBox="38 50 164 164"`)); return null;
}
export const pronti = (L, es = Object.keys(FACCE)) => L.forEach(c => es.forEach(e => volto(c, e)));
