// La compagnia che si porta avanti: uomini con nome e volto, feriti che tornano, caduti che restano nell'elenco. Senza disegno.
import { MISSIONI, missione, TIPO } from './missioni.js';
import { K, DOTI, uomini } from './regole.js';
import { rng } from '../../js/util.js';
const NOMI = ['Aldo', 'Bruno', 'Carlo', 'Dino', 'Elio', 'Ezio', 'Fausto', 'Gino', 'Guido', 'Ivo', 'Lino', 'Livio', 'Mario', 'Nello', 'Oreste', 'Piero', 'Remo', 'Rino', 'Sandro', 'Silvio', 'Tullio', 'Ugo', 'Vasco', 'Walter', 'Armando', 'Cesare', 'Duilio', 'Ettore', 'Franco', 'Italo', 'Luigi', 'Natale', 'Otello', 'Primo', 'Renzo', 'Secondo', 'Tino', 'Valerio'];
const COGNOMI = ['Baldi', 'Corsini', 'Ferrero', 'Tosi', 'Mancin', 'Pavan', 'Riva', 'Zanetti', 'Morelli', 'Galli', 'Serra', 'Fabbri', 'Conti', 'Marini', 'Rizzo', 'Lombardi', 'Barbieri', 'Fontana', 'Santoro', 'Mariani', 'Rinaldi', 'Caruso', 'Ferri', 'Bianco', 'Testa', 'Pellegrini', 'Palmieri', 'Bernardi', 'Martini', 'Grassi', 'Vitale', 'Longo', 'Leone', 'Gatti', 'Farina', 'Costa', 'Monti', 'Sala', 'Ruggeri', 'Donati', 'Cattaneo', 'Basile', 'Sartori', 'Silvestri', 'Bruno', 'Gentile', 'Villa', 'Ferretti', 'Piras', 'Messina', 'Negri', 'Coppola', 'Battaglia', 'Guerra', 'Moretti', 'Neri', 'Orsini', 'Poli', 'Pozzi', 'Bassi', 'Valenti', 'Bellini', 'Basso', 'Parisi', 'Giuliani', 'Molinari', 'Amato', 'Volpe', 'Milani', 'Cocco', 'Ferraro', 'Deiana', 'Rota', 'Zanin', 'Furlan', 'Brambilla', 'Cavalli', 'Merlo', 'Ronchi', 'Spada'];
// quando si aggiunge una squadra alla compagnia: indice della missione → tipo
const ARRIVI = { 0: ['fucilieri', 'fucilieri', 'mitraglieri'], 1: ['genieri'], 2: ['controcarro'], 3: ['mortaio'], 5: ['fucilieri'], 7: ['carro'], 9: ['genieri'], 11: ['mitraglieri'] };
const quanti = k => K[k].mezzo ? K[k].eq : K[k].armi.length;
const uomoNuovo = C => { const r = rng(C.seme + C.n * 911); C.n++; let c = 0, no; do { no = COGNOMI[r.int(0, COGNOMI.length - 1)]; } while (c++ < 300 && (no === 'Neri' || C.usati.includes(no) || C.S?.some(q => q.U.some(u => u.nome.endsWith(' ' + no))))); C.usati.push(no); if (C.usati.length > 34) C.usati.shift(); return { rid: C.n, nome: r.pick(NOMI) + ' ' + no, seme: r.int(1, 99999), eta: r.int(19, 38), mis: 0, f: 0 }; };
const squadraNuova = (C, k) => { const U = Array.from({ length: quanti(k) }, () => uomoNuovo(C)); return { rid: ++C.sq, k, nome: U[0].nome.split(' ').slice(1).join(' '), liv: 0, xp: 0, doti: [], U, ucc: 0 }; };
export function nuovaCampagna(seme) { const C = { ver: 1, seme, n: 1, sq: 0, usati: [], i: 0, S: [], caduti: [], fatte: [], scelte: [] }; arrivi(C); return C; }
function arrivi(C) { for (const k of ARRIVI[C.i] || []) C.S.push(squadraNuova(C, k)); }
export const inPiedi = q => q.U.filter(u => !u.f);
export const pronta = q => inPiedi(q).length > 0;
// chi parte: la proposta, da cambiare a piacere
export function proposta(C, id) { const L = [], T = TIPO[id], M = missione(id); for (const k of T) { const q = C.S.find(q => q.k === k && pronta(q) && !L.includes(q.rid)); if (q) L.push(q.rid); } for (const q of C.S) if (L.length < M.posti && !L.includes(q.rid) && pronta(q)) L.push(q.rid); return L.slice(0, M.posti); }
// l'ordine dei posti in campo: davanti chi regge, dietro mortaio e mezzi
export const schiera = (C, L) => L.map(r => C.S.find(q => q.rid === r)).filter(Boolean).map(q => ({ k: q.k, rid: q.rid, nome: q.nome, liv: q.liv, xp: q.xp, doti: q.doti, uomini: K[q.k].mezzo ? undefined : inPiedi(q).map(u => ({ rid: u.rid, nome: u.nome })) }));
// dopo una missione vinta: si contano i tornati, un caduto su tre era solo ferito
export function rientro(C, s, L) {
  const id = s.mis.id, r = rng(C.seme + C.i * 77 + 5), R = { id, caduti: [], feriti: [], nuovi: [], gradi: [] }; for (const q of C.S) for (const u of q.U) if (u.f > 0) { u.f--; if (!u.f) R.nuovi.push({ q: q.rid, u, torna: 1 }); }
  for (const rid of L) { const q = C.S.find(q => q.rid === rid); if (!q) continue; const e = s.S.find(e => e.mia === rid), z = s.mis.salvi.find(e => e.rid === rid), vivi = e ? e.v ? null : uomini(s, e).map(u => u.rid) : z ? K[q.k].mezzo ? null : z.u : []; const xp = e ? e.xp : z ? z.xp : q.xp, lv = e ? e.liv : z ? z.liv : q.liv, perso = !e && !z; q.ucc += max0(xp - q.xp);
    for (const u of q.U.slice()) { if (u.f) continue; const ok = vivi === null || vivi.includes(u.rid); if (ok) { u.mis++; continue; } if (r() < .34) { u.f = 2; R.feriti.push({ q: rid, u }); } else { q.U = q.U.filter(o => o !== u); C.caduti.push({ nome: u.nome, seme: u.seme, eta: u.eta, mis: missione(id).n, sq: q.nome, volte: u.mis }); R.caduti.push({ q: rid, u }); } }
    if (perso) { q.liv = 0; q.xp = 0; q.doti = []; } else { q.xp = xp; q.liv = max(q.liv, lv); while (q.doti.length + (R.gradi.filter(g => g.rid === rid).length) < q.liv) { const P = Object.keys(DOTI).filter(k => !q.doti.includes(k) && !R.gradi.some(g => g.rid === rid && g.due.includes(k)) && adatta(q.k, k)); if (P.length < 2) break; const a = r.int(0, P.length - 1); let b = r.int(0, P.length - 2); if (b >= a) b++; R.gradi.push({ rid, due: [P[a], P[b]] }); } } }
  for (const q of C.S) { while (q.U.length < quanti(q.k)) { const u = uomoNuovo(C); q.U.push(u); R.nuovi.push({ q: q.rid, u }); } if (!q.U.some(u => u.nome.endsWith(q.nome))) q.nome = q.U[0].nome.split(' ').slice(1).join(' '); }
  C.fatte.push({ id, t: Math.round(s.t), c: R.caduti.length, f: R.feriti.length }); C.i++; arrivi(C); return R;
}
const max = Math.max, max0 = v => Math.max(0, v), adatta = (k, d) => !(d === 'lanci' && !K[k].gr) && !(K[k].mezzo && ['passo', 'cura', 'scavo', 'freddo'].includes(d)) && !(d === 'passo' && k === 'controcarro');
export const finita = C => C.i >= MISSIONI.length;
