// Prove del motore: ogni carta in una situazione costruita, con il risultato che dice il suo testo. node games/reame/prova.mjs
import { C } from './carte.js';
import { nuovo, Partita } from './motore.js';
let ok = 0, no = 0; const R = 'rame', A = 'argento', O = 'oro', T = 'tenuta', D = 'ducato', P = 'provincia', M = 'maledizione';
// carta giocata da chi ha in mano h (oltre alla carta), mazzo m (la prima è in cima), altro: mano e mazzo dell'altro; ris: risposte in ordine
function gioca(k, o = {}, ris = [], np = 2) {
  const s = nuovo({ K: [...new Set([k, ...(o.K || []), 'klksbur', 'k18pj4dn', 'kum38u0', 'k19bezrl'])], np, z: 7 }), g = new Partita(s), f = L => (L || []).map(x => s.c.push(x) - 1);
  s.pl.forEach((x, p) => { const q = p ? (o['p' + p] || o.altro || {}) : o; x.h = f(q.h); x.m = f(q.m).reverse(); x.s = f(q.s); x.g = []; }); Object.assign(s, { az: 0, acq: 1, mon: 0, meno: 0, az_n: 0, piuRame: 0, mercanti: 0, argento_: 0, fase: 'azioni', dice: [] }); if (o.vuote) o.vuote.forEach(k => s.pile[k] = []); if (o.eli) s.eli = f(o.eli);
  const [u] = f([k]); s.pl[0].h.push(u); const it = g.gioca(0, u); let x = it.next(), i = 0; const chiesto = [];
  while (!x.done) { const d = x.value; if (d.t === 'mostra') { x = it.next(); continue; } chiesto.push(d.per || d.t); let r = ris[i++]; const dan = L => L.map(n => { const y = d.da.find(u => s.c[u] === n && !(dan.p ||= new Set()).has(u)); dan.p.add(y); return y; }); if (r === undefined) { console.log('  scelta non prevista', d.t, d.per); r = null; } else if (d.t === 'carte' || d.t === 'ordina') { dan.p = new Set(); r = dan([].concat(r)); } x = it.next(r); }
  const n = L => L.map(u => s.c[u]).sort().join(), q = p => ({ h: n(s.pl[p].h), m: s.pl[p].m.map(u => s.c[u]).reverse().join(), s: n(s.pl[p].s), g: n(s.pl[p].g) }); if (i < ris.length) chiesto.push('AVANZANO RISPOSTE'); return { ...q(0), a: q(1), b: np > 2 ? q(2) : null, az: s.az, mon: s.mon, acq: s.acq, eli: n(s.eli), chiesto: chiesto.join(), S: s, G: g };
}
function e(nome, r, att) { const L = Object.entries(att).filter(([k, v]) => k === 'a' || k === 'b' ? Object.entries(v).some(([z, w]) => String(r[k][z]) !== [].concat(w).sort?.().join() && String(r[k][z]) !== [].concat(w).join()) : String(r[k]) !== [].concat(v).sort().join() && String(r[k]) !== [].concat(v).join()); if (L.length || r.chiesto.includes('AVANZANO')) { no++; console.log('NO', nome, JSON.stringify(L), JSON.stringify({ ...r, S: 0, G: 0 })); } else ok++; }
const c = (n, k, o, ris, att, np) => e(n, gioca(k, o, ris, np), att);
c('scarta e ripesca', 'k60bsdm', { h: [T, T, R], m: [O, A, P] }, [[T, T]], { h: [A, O, R], s: [T, T], az: 1 });
c('elimina fino a 4', 'kc14cfi', { h: [T, T, R, R, R] }, [[T, T, R, R]], { h: [R], eli: [T, T, R, R] });
c('attacco parato', 'kd4nwg', { m: [R, A], altro: { h: ['kum38u0'] } }, [['kum38u0']], { h: [A, R], a: { s: [] } });
c('attacco non parato', 'kd4nwg', { m: [R, A], altro: { h: ['kum38u0'] } }, [[]], { a: { s: [M] } });
c('ultima maledizione al primo di turno', 'kd4nwg', { vuote: [M] }, [], { a: { s: [] } });
c('dagli scarti in cima', 'k1yh00dp', { m: [R, T], s: [O, T] }, [[O]], { h: [R], m: [O, T], s: [T], az: 1 });
c('prima carta scartata e giocata', 'k1voijrf', { m: ['k18pj4dn', R, R, R, O] }, [true], { h: [R, R, R], g: ['k18pj4dn', 'k1voijrf'], mon: 2 });
c('prima carta non azione', 'k1voijrf', { m: [O] }, [], { s: [O], mon: 2 });
c('ottiene fino a 4', 'k1qr5r8s', { }, ['k18pj4dn'], { s: ['k18pj4dn'] });
c('argento in cima, vittoria in cima', 'kfafwwf', { m: [R], altro: { h: [T, P, R], m: [O] } }, [[P]], { m: [A, R], a: { h: [R, T], m: [P, O] } });
c('senza vittorie mostra la mano', 'kfafwwf', { altro: { h: [R] } }, [], { a: { h: [R] } });
c('scende a tre', 'kouxn0m', { altro: { h: [R, A, O, T, P] } }, [[T, P]], { mon: 2, a: { h: [R, A, O], s: [T, P] } });
c('elimina un rame', 'k1gk43op', { h: [R, R] }, [true], { eli: [R], mon: 3 });
c('una per pila finita', 'k39095r', { h: [T, P, R], m: [A], vuote: [D, O] }, [[T, P]], { h: [A, R], s: [P, T], az: 1, mon: 1 });
c('elimina e cresce di 2', 'ki2z0u5', { h: [O, T] }, [[O], P], { eli: [O], s: [P], h: [T] });
c('due volte', 'k13acoty', { h: ['k18pj4dn'], m: [R, R, R, A, A, A, O] }, [['k18pj4dn']], { h: [A, A, A, R, R, R], g: ['k18pj4dn', 'k13acoty'] });
c('due volte il mercato', 'k13acoty', { h: ['k19bezrl'], m: [R, A, O] }, [['k19bezrl']], { h: [R, A], az: 2, acq: 3, mon: 2 });
c('oro, e tesoro diverso dal rame', 'k1be0s0b', { altro: { m: [A, R, O] } }, [], { s: [O], eli: [A], a: { s: [R], m: [O] } });
c('la vittima sceglie', 'k1be0s0b', { altro: { m: [A, O] } }, [[A]], { eli: [A], a: { s: [O] } });
c('tutti pescano', 'k1ap3xj3', { m: [R, R, R, R, O], altro: { m: [A] } }, [], { h: [R, R, R, R], acq: 2, a: { h: [A] } });
c('fino a sette', 'k1apck8g', { h: [T, T, T, T], m: [R, 'k18pj4dn', A, 'klksbur', O] }, [true, false], { h: [T, T, T, T, R, A, 'klksbur'], s: ['k18pj4dn'] });
c('tesoro migliore in mano', 'k1rnj8ie', { h: [A, R] }, [[A], O], { eli: [A], h: [O, R] });
c('elimina, scarta', 'k5b9e7e', { m: [R, T, A, O] }, [[T], []], { h: [R], eli: [T], m: [A, O], az: 1 });
c('le due rimesse in ordine', 'k5b9e7e', { m: [R, T, A, O] }, [[], [], [A, T]], { m: [A, T, O] });
c('in mano e una in cima', 'kbgg4ih', { h: [T], m: [O] }, [D, [T]], { h: [D], m: [T, O] });
c('mazzo fra gli scarti', 'kp6jnns', { m: [R, A] }, [true], { s: [A, R], m: [], mon: 2 });
c('si elimina', 'kca01b4', {}, [D], { eli: ['kca01b4'], s: [D], g: [] });
c('due volte ma si elimina una', 'k13acoty', { h: ['kca01b4'] }, [['kca01b4'], D, 'k19bezrl'], { eli: ['kca01b4'], s: [D, 'k19bezrl'] });
c('prime carte di tutti', 'kfhee9p', { m: [R, T, O], altro: { m: [O, R] } }, [true, true], { h: [R], s: [T], m: [O], a: { s: [O], m: [R] } });
c('tesoro rubato', 'k9g9co3', { altro: { m: [R, O, T] } }, [[O], [O]], { s: [O], eli: [], a: { s: [R], m: [T] } });
c('due tesori', 'kdjzqe3', { m: [T, R, P, A, O] }, [], { h: [A, R], s: [P, T], m: [O] });
{ const r = gioca('kt8dq7p', { h: [A, A], m: [R] }); const it = r.G.gioca(0, r.S.pl[0].h.find(u => r.S.c[u] === A)); it.next(); const it2 = r.G.gioca(0, r.S.pl[0].h.find(u => r.S.c[u] === A)); it2.next(); e('primo argento', { ...r, mon: r.S.mon }, { mon: 5 }); }
c('tre e una in cima', 'k1tw0q88', { m: [R, A, O, T] }, [[O]], { h: [A, R], m: [O, T] });
c('elimina dalle pile', 'kgmehc2', {}, [[0], 'k19bezrl'], { eli: ['k19bezrl'], az: 1 });
c('prende dalle eliminate', 'kgmehc2', { eli: ['k18pj4dn', R] }, [[1]], { eli: [R], s: ['k18pj4dn'] });
c('due diverse', 'k1ljl31n', { m: [O] }, [[0, 3]], { h: [O], mon: 1, az: 0, acq: 1 });
c('mani passate insieme', 'kedvmcf', { h: [T], m: [R, A], altro: { h: [M, O] } }, [[T], [M], []], { h: [A, M, R], a: { h: [O, T] } });
c('in tre, chi non ha carte è saltato', 'kedvmcf', { h: [T], m: [R, A], p1: { h: [] }, p2: { h: [M, O] } }, [[T], [M], [M]], { h: [A, R], eli: [M], b: { h: [O, T] } }, 3);
c('nessuna azione', 'k18kw9hy', { h: [T], m: [R, A] }, [], { h: [A, R, T], az: 2 });
c('con azione', 'k18kw9hy', { h: ['kum38u0'], m: [R, A] }, [], { h: ['kum38u0'], az: 2 });
c('elimina due', 'k9ek8kz', { h: [T, T, R] }, [[2], [T, T]], { eli: [T, T], h: [R] });
c('stesso costo', 'k1qoesqr', { altro: { m: [R] } }, [M], { mon: 2, eli: [R], a: { s: [M] } });
c('indovinata', 'ko87cui', { m: [R, O] }, [O], { h: [O, R], az: 1 });
c('non indovinata', 'ko87cui', { m: [R, O] }, [A], { h: [R], m: [O] });
c('scarta il podere', 'kqmbpwz', { h: [T, T] }, [true], { h: [T], s: [T], mon: 4, acq: 2 });
c('ottiene il podere', 'kqmbpwz', { h: [T] }, [false], { h: [T], s: [T], mon: 0 });
{ const r = gioca('k1nybcq8', {}); e('tutto costa uno in meno', { ...r, k: [r.G.costo(P), r.G.costo(R)].join() }, { mon: 1, acq: 2, k: '7,0' }); }
{ const r = gioca('k1b8tkfv', { m: [O] }); e('meno di tre azioni', r, { mon: 2, h: [], az: 0 }); r.S.az_n = 2; r.S.pl[0].h.push(r.S.pl[0].g.pop()); r.G.gioca(0, r.S.pl[0].h[0]).next(); e('terza azione', { ...r, h: r.S.pl[0].h.map(u => r.S.c[u]).join(), az: r.S.az }, { h: [O], az: 1 }); }
c('cinque carte o meno', 'k1718d7v', { h: [R, R, R], m: [A, A] }, [], { az: 2 });
c('sei carte', 'k1718d7v', { h: [R, R, R, R], m: [A, A] }, [], { az: 0 });
c('risposta: due e scarta tre', 'kouxn0m', { altro: { h: ['k1718d7v', T, T, R, R], m: [O, A] } }, [['k1718d7v'], [T, T, R], [R]], { a: { h: [O, A, 'k1718d7v'].sort(), s: [R, R, T, T] } });
c('azione vittoria: tutte e due', 'k1mzwwlb', { m: [O], K: ['k1t1prkz'] }, ['k1t1prkz'], { h: [O], az: 1, mon: 0 });
c('tesoro', 'k1mzwwlb', {}, [A], { mon: 1, s: [A] });
c('scarta due per due', 'k1t1prkz', { h: [T, T], m: [R] }, [[T, T]], { h: [R], mon: 2, az: 1 });
c('scarta una sola: niente', 'k1t1prkz', { h: [T, T], m: [R] }, [[T]], { mon: 0, s: [T] });
c('si elimina per due', 'k1m6rm3h', { m: [R] }, [true], { eli: ['k1m6rm3h'], mon: 2, az: 2, h: [R] });
c('in un punto del mazzo', 'k1o8sx21', { h: [T], m: [R, A, O, D] }, [[T], 1], { h: [A, R], m: [O, T, D] });
c('tre tipi, tre scelte', 'k19wbzao', { h: ['k1be0s0b'] }, [[0, 2]], { az: 1, mon: 3 });
c('nuove mani', 'k1wcit4j', { h: [T, T], m: [R, R, R, R], altro: { h: [T, T, T, T, T], m: [A, A, A, A] } }, [[1]], { h: [R, R, R, R], s: [T, T], a: { h: [A, A, A, A] } });
c('sotto cinque resta', 'k1wcit4j', { m: [R, R, R, R], altro: { h: [T, T, T, T] } }, [[1]], { a: { h: [T, T, T, T] } });
c('vittorie e maledizioni in mano', 'k1bw0x17', { m: [R, R, R, T, M, A, A] }, [], { h: [M, R, R, R, T], m: [A, A] });
c('vittoria: maledizione agli altri', 'k1rhr1wj', { h: [O] }, [P], { s: [P], a: { s: [M] } });
c('azione in cima', 'k1rhr1wj', { h: [T], m: [R] }, ['k18pj4dn'], { m: ['k18pj4dn', R], a: { s: [] } });
c('scarta due', 'k1lninue', { altro: { h: [R, T, T] } }, [[0], [T, T]], { a: { h: [R], s: [T, T] } });
c('maledizione in mano', 'k1lninue', { altro: { h: [R] } }, [[1]], { a: { h: [M, R] } });
c('due per un argento', 'k1lv8pe8', { h: [T, T] }, [], { eli: [T, T], h: [A] });
c('una sola: niente argento', 'k1lv8pe8', { h: [T] }, [], { eli: [T], h: [] });
c('esattamente uno in più', 'k3ofr4n', { h: [T], m: [R] }, [[T], A], { h: [R], eli: [T], s: [A], az: 1 });
c('tre carte o due azioni', 'kcv5gx4', { m: [R, R, R] }, [[0]], { h: [R, R, R], az: 0 });
c('scarta per monete', 'kf5ftnb', { h: [T, T, R] }, [[T, T]], { mon: 2, h: [R] });
c('risposta: due e due in cima', 'kouxn0m', { altro: { h: ['kf5ftnb', T, R], m: [O, A, D] } }, [['kf5ftnb'], [T, R]], { a: { h: [A, O, 'kf5ftnb'].sort() } });
{ const r = gioca('k1h6f2fb', { h: [R] }); r.G.gioca(0, r.S.pl[0].h[0]).next(); e('rame da due', { ...r, mon: r.S.mon }, { mon: 2 }); }
c('vittorie in mano', 'kt3jzj9', { m: [T, R, P, A, O] }, [[A, R]], { h: [P, T], m: [A, R, O], az: 1 });
c('una da tre in su', 'k19ml9v2', { altro: { m: [R, T, O, A] } }, [A], { eli: [O], a: { s: [A, R, T], m: [A] } });
c('nomi diversi', 'k1f11aao', { m: [R, R], altro: { m: ['k1t1prkz', A] } }, [], { az: 2, mon: 2, h: [R, R], a: { s: [A, 'k1t1prkz'].sort() } });
c('nomi uguali', 'k1f11aao', { altro: { m: [R, R] } }, [], { mon: 2 });
{ const s = nuovo({ K: ['k1hu0en9', 'kmxbgze', 'kp1t77q', 'k15mqp39'], np: 2, z: 3 }), g = new Partita(s); for (const k of ['k1hu0en9', 'kmxbgze', D, D, 'kp1t77q', 'k15mqp39', M]) s.pl[0].s.push(s.c.push(k) - 1); e('punti', { chiesto: '', v: g.punti(0) }, { v: 3 + 1 + 2 + 6 + 2 + 1 - 1 }); }
console.log(ok, 'giuste,', no, 'sbagliate,', Object.keys(C).length, 'carte'); process.exit(no ? 1 : 0);
