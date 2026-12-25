// Base dei giochi in cui si ascoltano dei discorsi e poi si risponde: voce del telefono, voce dell'app o testo scritto; elenchi da ricostruire e passi da riordinare.
import { Mente, bt, esc, clamp, ai } from './mente.js';
import { parla, zitto, cè } from './voce.js';
import { carica, voce, PERSONE } from './pico.js';
import { quiz, chiediAI, scegli } from './discorsi.js';
export { bt, esc, clamp, ai, quiz, chiediAI, scegli, PERSONE, parla, zitto, voce, carica, cè };
export class Ascolto extends Mente {
  get visti() { return this.api.load('visti') || []; } prendi(n, l) { const v = this.visti, D = scegli(this.r, n, l, this.api.opt.che || 'tutto', v); this.api.save('visti', v); return D; }
  nuova() { const s = super.nuova(); if (this.api.opt.ai === 'si') s.att = 'Scrivo dei discorsi nuovi'; return s; }
  fila() { return this.api.opt.ai === 'si' ? [] : this.monta(this.prendi(this.quanti, this.lv)); }
  conAI() { chiediAI(ai, this.quanti, this.api.opt.che, [7, 8, 11][this.lv]).then(D => { this.s.C = this.monta(D); }).catch(e => { this.s.C = this.monta(this.prendi(this.quanti, this.lv)); this.s.nota = `${e.message} Uso i discorsi già pronti.`; }).finally(() => { this.s.att = 0; if (!this.over) { this.salva(); this.disegna(); } }); }
  itala() { try { return cè() && speechSynthesis.getVoices().some(v => /^it/i.test(v.lang)); } catch { return false; } }
  persona(d, usate = []) { const f = d.chi ? /a$/.test(d.chi) : null, L = PERSONE.map((p, i) => i).filter(i => !usate.includes(i) && (f === null || [0, 2, 4].includes(i) === f)); return L.length ? this.r.pick(L) : 0; }
  via(s, at, lato, vol) { const n = s.via(at, this.bus, lato, vol); (this.nodi ||= []).push(n); return n; }
  taci() { zitto(); for (const n of this.nodi || []) try { n.stop(); } catch { } this.nodi = []; } close() { this.taci(); super.close?.(); }
  // passi da rimettere in ordine: si toccano uno dopo l'altro
  c_ord(d, chi = '') { const n = Math.min(d.ord.L.length, 7), L = d.ord.L.slice(0, n); return { k: 'ord', t: d.ord.t, chi, L, O: this.r.shuffle(L.map((_, i) => i)) }; }
  pag_ord(c, e) { const T = this.s.tk ||= []; return `${c.chi ? `<p class="dim" style="margin:0">${esc(c.chi)}</p>` : ''}<p style="font-size:20px;margin:0">${esc(c.t)}</p><div class="col">${e ? c.L.map((x, i) => `<div class="tb ${T[i] === i ? 'm' : 'r'}" style="text-align:left">${i + 1}. ${esc(x)}</div>`).join('') : c.O.map(i => { const j = T.indexOf(i); return `<button class="tb ${j >= 0 ? 'y' : ''}" data-a="or" data-v="${i}" style="text-align:left">${j >= 0 ? `${j + 1}. ` : ''}${esc(c.L[i])}</button>`; }).join('')}</div>${e ? `<p style="margin:0">${e.ok ? 'Tutto in ordine.' : 'Questo era l’ordine giusto.'}</p>${this.avanti}` : ''}`; }
  a_or(i) { const s = this.s, c = this.c, T = s.tk ||= []; if (s.esito) return; i = +i; const j = T.indexOf(i); if (j >= 0) T.splice(j); else T.push(i); if (T.length === c.L.length) { let g = 0, n = 0; for (let a = 0; a < T.length; a++) for (let b = a + 1; b < T.length; b++) { n++; if (T[a] < T[b]) g++; } const v = clamp((g / n - .5) * 2, 0, 1); s.esito = { ok: v === 1, v }; this.voto(v); } }
  bot_ord(c) { const T = this.s.tk || []; return ['or', [...c.L.keys()].find(i => !T.includes(i))]; }
  // elenco da ritrovare fra altre voci
  c_el(d, chi = '') { return { k: 'el', t: d.el.t, chi, si: d.el.si, O: this.r.shuffle([...d.el.si, ...d.el.no]) }; }
  pag_el(c, e) { const T = this.s.tk ||= []; return `${c.chi ? `<p class="dim" style="margin:0">${esc(c.chi)}</p>` : ''}<p style="font-size:20px;margin:0">${esc(c.t)}</p><div style="display:flex;flex-wrap:wrap;gap:8px">${c.O.map((x, i) => { const s = c.si.includes(x), t = T.includes(i); return `<button class="tb ${e ? s ? t ? 'm' : 'r' : t ? 'y' : '' : t ? 'y' : ''}" style="width:auto;padding:9px 13px${e ? ';opacity:1' : ''}" data-a="spu" data-v="${i}"${e ? ' disabled' : ''}>${esc(x)}</button>`; }).join('')}</div>${e ? `<p style="margin:0">${esc(e.t)}</p>${this.avanti}` : `<div class="fondo giu">${bt(`Conferma: ${T.length}`, 'conf', '', { c: 'p c', off: !T.length })}</div>`}`; }
  a_spu(i) { const T = this.s.tk ||= []; if (this.s.esito) return; i = +i; const j = T.indexOf(i); j >= 0 ? T.splice(j, 1) : T.push(i); }
  a_conf() { const s = this.s, c = this.c, T = s.tk || [], g = T.filter(i => c.si.includes(c.O[i])).length, f = T.length - g; const v = clamp((g - f) / c.si.length, 0, 1); s.esito = { ok: v === 1, v, t: v === 1 ? 'Tutte giuste.' : `Ne ricordavi ${g} su ${c.si.length}${f ? `, e ${f} non c’${f === 1 ? 'era' : 'erano'}` : ''}. In rosso quelle sfuggite.` }; this.voto(v); }
  bot_el(c) { const T = this.s.tk || [], i = c.O.findIndex((x, i) => c.si.includes(x) && !T.includes(i)); return i >= 0 && Math.random() < .95 ? ['spu', i] : T.length ? ['conf'] : ['spu', 0]; }
  a_ok() { this.s.tk = null; this.taci(); super.a_ok(); }
}
