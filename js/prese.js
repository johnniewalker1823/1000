// Giochi a prese con le carte italiane (briscola, tressette). Il gioco dice forza, valore e se si risponde al seme.
import { Carte, bt, it, griglia, sem, val, nome, mazzo40, dorso } from './carte.js';
export { bt, it, sem, val, nome, mazzo40, griglia };
export class Prese extends Carte {
  static vol = .22;
  // forza(c) più alto vince; valore(c); this.obbligo = bisogna rispondere al seme
  dai(s) { const n = s.n, d = this.r.shuffle(mazzo40()); s.mani = Array.from({ length: n }, () => d.splice(0, this.inMano)); s.d = d; s.br = this.briscole ? d[d.length - 1] ?? s.mani[s.maz][0] : null; s.sb = s.br ? sem(s.br) : -1; s.pre = [[], []]; s.pu = [0, 0]; s.ban = []; s.vis = []; s.senza = Array.from({ length: n }, () => []); s.mano++; s.maz = (s.maz + 1) % n; s.primo = s.tu = (s.maz + 1) % n; s.fase = 'gioca'; s.ulti = null; s.det = null; this.mani_(s); this.inizio?.(s); return s; }
  mani_(s) { const o = c => (sem(c) === s.sb ? 1000 : sem(c) * 100) + this.forza(c); s.mani.forEach(m => m.sort((a, b) => o(a) - o(b))); }
  lecite(m, ban) { if (!this.obbligo || !ban.length) return m; const x = m.filter(c => sem(c) === sem(ban[0])); return x.length ? x : m; }
  vince(ban, sb) { let b = 0; for (let i = 1; i < ban.length; i++) { const x = ban[i], y = ban[b]; if (sem(x) === sem(y) ? this.forza(x) > this.forza(y) : sem(x) === sb) b = i; } return b; }
  val_(l) { return l.reduce((a, c) => a + this.valore(c), 0); }
  // regola pratica: usata dai livelli bassi e per finire le partite immaginate
  istinto(m, ban, sb, n, resto) {
    const L = this.lecite(m, ban); if (L.length === 1) return L[0]; const V = c => this.valore(c), F = c => this.forza(c), t = c => sem(c) === sb, costo = c => V(c) * 1.2 + F(c) * .12 + (t(c) ? 4 + F(c) * .3 : 0), min = l => l.reduce((a, c) => costo(c) < costo(a) ? c : a), max = l => l.reduce((a, c) => V(c) > V(a) || (V(c) === V(a) && costo(c) < costo(a)) ? c : a);
    if (!ban.length) { if (!this.obbligo) return min(L); const sic = L.filter(c => F(c) >= 9 && V(c) < 3); return sic.length && resto > 1 ? sic.reduce((a, c) => F(c) > F(a) ? c : a) : min(L); }
    const w = this.vince(ban, sb), io = ban.length, amico = n === 4 && (io - w) % 2 === 0, tot = this.val_(ban), vin = L.filter(c => this.vince([...ban, c], sb) === io); if (amico) { const ult = io === n - 1; return ult || F(ban[w]) >= 9 ? max(L.filter(c => !t(c)).length ? L.filter(c => !t(c)) : L) : min(L); }
    if (!vin.length) return min(L); const sen = vin.filter(c => !t(c)), ult = io === n - 1; if (sen.length && (ult || this.obbligo)) return ult ? max(sen) : sen.reduce((a, c) => F(c) > F(a) ? c : a); if (tot >= (this.obbligo ? 1 : 10) || (tot > 0 && sen.length)) return min(vin); return min(L);
  }
  // partite immaginate: distribuisce a caso le carte non viste e gioca fino in fondo
  studia(g, giri) {
    const s = this.s, L = this.lecite(s.mani[g], s.ban); if (L.length === 1) return L[0]; const n = s.n, tot = new Map(L.map(c => [c, 0])), nascoste = [...s.mani.flatMap((m, i) => i === g ? [] : m), ...s.d].filter(c => c !== s.br || !s.d.length || !this.briscole), fondo = this.briscole && s.d.length ? [s.br] : [];
    for (let k = 0; k < giri; k++) { let mani = null; for (let t = 0; t < 12 && !mani; t++) { const p = this.r.shuffle([...nascoste]), mm = s.mani.map((m, i) => i === g ? [...m] : []); let ok = true; for (const i of s.mani.map((_, i) => i).filter(i => i !== g).sort((a, b) => s.senza[b].length - s.senza[a].length)) for (let j = 0; j < s.mani[i].length; j++) { let q = p.findIndex(c => !s.senza[i].includes(sem(c))); if (q < 0) { if (t < 11) { ok = false; break; } q = 0; } mm[i].push(p.splice(q, 1)[0]); } if (ok) mani = { mm, d: [...p, ...fondo] }; }
      for (const c0 of L) { const mm = mani.mm.map(m => [...m]), d = [...mani.d]; let ban = [...s.ban], pr = s.primo, tu = g, p = [0, 0], c = c0; for (;;) { mm[tu].splice(mm[tu].indexOf(c), 1); ban.push(c); if (ban.length === n) { const w = (pr + this.vince(ban, s.sb)) % n; p[w % 2] += this.val_(ban); if (d.length) for (let i = 0; i < n; i++) if (d.length) mm[(w + i) % n].push(d.shift()); ban = []; pr = tu = w; if (!mm[tu].length) { p[w % 2] += this.ultimaPresa || 0; break; } } else tu = (tu + 1) % n; c = this.istinto(mm[tu], ban, s.sb, n, mm[tu].length); } tot.set(c0, tot.get(c0) + p[g % 2] - p[1 - g % 2]); } }
    return L.reduce((a, c) => tot.get(c) > tot.get(a) ? c : a);
  }
  scegli(g) { const s = this.s; const x = this.segnale?.(g); if (x) return x; if (g && this.lv === 0) return this.r() < .3 ? this.r.pick(this.lecite(s.mani[g], s.ban)) : this.istinto(s.mani[g], s.ban, s.sb, s.n, s.mani[g].length); return this.studia(g, g ? this.by(1, 10, 34) : 10); }
  butta(g, c) { const s = this.s; if (s.ban.length && this.obbligo && sem(c) !== sem(s.ban[0]) && !s.senza[g].includes(sem(s.ban[0]))) s.senza[g].push(sem(s.ban[0])); s.mani[g].splice(s.mani[g].indexOf(c), 1); s.ban.push(c); s.vis.push(c); this.suono('carta'); if (s.ban.length === s.n) s.fase = 'presa'; else s.tu = (s.tu + 1) % s.n; }
  risolvi() { const s = this.s, w = (s.primo + this.vince(s.ban, s.sb)) % s.n, q = w % 2, v = this.val_(s.ban); s.pre[q].push(...s.ban); s.pu[q] += v; s.ulti = { c: [...s.ban], w, primo: s.primo }; this.suono(q ? 'colpo' : v ? 'oro' : 'si'); s.ban = []; s.primo = s.tu = w; s.det = null; s.fase = 'gioca'; if (s.d.length) { const pes = []; for (let i = 0; i < s.n; i++) { const c = s.d.shift(); s.mani[(w + i) % s.n].push(c); pes.push([(w + i) % s.n, c]); } s.pes = pes; this.mani_(s); } if (!s.mani[w].length) { s.pu[q] += this.ultimaPresa || 0; this.conta(w); } }
  ritardo() { const s = this.s; return s.fase === 'presa' ? 1.15 : s.fase === 'gioca' && s.tu ? .55 : null; }
  avanza() { const s = this.s; if (s.fase === 'presa') { this.versoChi = String((s.primo + this.vince(s.ban, s.sb)) % s.n); return this.risolvi(); } this.butta(s.tu, this.scegli(s.tu)); }
  a_carta(v) { const s = this.s, c = +v; if (s.fase === 'gioca' && !s.tu && this.lecite(s.mani[0], s.ban).includes(c)) this.butta(0, c); }
  // la carta giocata sta davanti a chi l'ha messa
  giocata(g) { const s = this.s, i = (g - s.primo + s.n) % s.n, w = s.fase === 'presa' ? (s.primo + this.vince(s.ban, s.sb)) % s.n : -1, c = s.ban[i]; return `<span style="display:block;width:${s.n > 2 ? 54 : 72}px">${c ? it(c, { c: g === w ? 'on' : '' }) : '<span style="display:block;aspect-ratio:60/98"></span>'}</span>`; }
  // P: righe sotto i nomi; si gira in senso antiorario, come da tradizione
  cerchio(P, centro = '') { const s = this.s; return this.tavolone(P.map((p, i) => ({ ...p, u: s.fase === 'presa' ? (i + 1) % 2 === (s.primo + this.vince(s.ban, s.sb)) % s.n % 2 ? this.val_(s.ban) > 9 ? 'ride' : 'crede' : this.val_(s.ban) > 9 ? 'male' : '' : undefined, sotto: this.giocata(i + 1) })), centro, { anti: 1, mio: this.giocata(0), cy: s.n > 2 ? 56 : 57, h: 'clamp(330px,calc(var(--pieno,100dvh)*.5),430px)' }); }
  manoHtml() { const s = this.s, m = s.mani[0], ok = s.fase === 'gioca' && !s.tu, L = ok ? this.lecite(m, s.ban) : m; return `<div class="fondo">${griglia(m.length > 5 ? 5 : Math.max(3, m.length), m.length > 5 ? 66 : 88, m.map(c => it(c, { a: 'carta', v: c, c: L.includes(c) ? '' : 'no', off: !ok || !L.includes(c) })).join(''))}</div>`; }
  mossa() { const s = this.s; return s.fase === 'conti' ? ['poi'] : ['carta', this.scegli(0)]; }
}
