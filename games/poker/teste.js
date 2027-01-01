// Come ragiona chi siede al tavolo: uno stile suo, una lettura delle puntate, una memoria di ciò che si è visto, un umore.
// Tutto passa da ciò che si vede al tavolo: nessuno guarda le carte degli altri, e nessuna faccia dice niente.
const { min, max, exp, round } = Math, tra = (x, a, b) => max(a, min(b, x));
// vp: in quante mani entra · vr: con quante regge un rilancio · marg: quanto chiede in più (o in meno) del giusto per vedere
// sempre: quanto punta anche senza niente · furto: punta quando gli altri stanno zitti
// agg: quanto spinge con mani buone · blu: quanto bluffa · trap: quanto nasconde le mani forti · lg: quanto crede alle puntate altrui · mis: quanto punta, in parti di piatto
export const STILI = {
  muro: { vp: .2, vr: .09, marg: .06, agg: .85, blu: .1, trap: 0, lg: 1.1, mis: .65, t: 'entra in poche mani, quasi sempre buone: una sua puntata va presa sul serio' },
  curioso: { vp: .72, vr: .5, marg: -.16, agg: .2, blu: .05, trap: .1, lg: .35, mis: .5, t: 'vuole vedere tutto: entra quasi sempre e passa di rado, ma se punta ha una mano forte' },
  assalto: { vp: .55, vr: .28, marg: 0, agg: 1, blu: 2.4, sempre: .62, trap: 0, lg: .8, mis: .8, t: 'attacca di continuo, con la mano o senza' },
  trappola: { vp: .32, vr: .18, marg: 0, agg: .5, blu: .5, trap: .85, lg: 1, mis: .75, t: 'con una mano forte sta in silenzio, e colpisce alla fine' },
  ladro: { vp: .36, vr: .14, marg: .03, agg: .6, blu: .3, furto: 1, trap: 0, lg: 1, mis: .6, t: 'se nessuno punta prova a prendersi il piatto, e se qualcuno reagisce molla' },
  conti: { vp: .32, vr: .17, marg: .01, agg: .7, blu: 1, trap: .15, lg: 1, mis: .65, t: 'fa i conti: guarda quanto costa restare e quanto si può vincere, e ogni tanto bluffa' },
};
export const UMORE = ['un brutto colpo non cambia il suo gioco', 'dopo un brutto colpo perde la calma: per qualche mano entra di più e rischia di più'];
// il livello cambia quanto si ragiona bene: lg lettura delle puntate, mem memoria, rum errore nel valutare la propria mano, blu bluff
const LIV = [{ lg: .35, mem: 0, rum: .11, blu: .5, giri: 90 }, { lg: .8, mem: .7, rum: .04, blu: 1, giri: 160 }, { lg: 1, mem: 1, rum: .015, blu: 1.15, giri: 240 }];
// [stile, perde la calma] per ogni posto
export const sorteggia = (r, n) => { const K = r.shuffle(Object.keys(STILI)); return Array.from({ length: n }, (_, i) => i ? [K[(i - 1) % K.length], r() < .4 ? 1 : 0] : ['conti', 0]); };
// ---------- ciò che si vede di ognuno, e che chi sta attento ricorda
export const ricordo = () => ({ mani: 0, entra: 0, az: 0, att: 0, fronte: 0, cede: 0, sm: 0, bf: 0, visti: [] });
// quanto spesso bluffa, a giudicare da ciò che si è visto; m = quanta memoria ha chi giudica
export const bluffa = (o, m = 1) => tra(.2 + m * ((o.bf + .4) / (o.sm + 2) - .2 + .9 * ((o.att + 2.2) / (o.az + 8) - .27)), .02, .8);
export const cede = (o, m = 1) => .42 + m * ((o.cede + 1.7) / (o.fronte + 4) - .42);
// ---------- il racconto di una mano: t = quanto deve essere buona una mano per quelle puntate, b = puntate, z = giri in cui è stato zitto
export const inizio = () => ({ t: 0, b: 0, z: 0, s: 0 });
export function racconta(o, a, f, ultimo) { // f: quanto grande rispetto al piatto
  if (a === 'rilancia') { o.s = o.z && !o.b && ultimo ? .16 : 0; o.t = tra(max(o.t + .06, .42 + .28 * min(1.2, f)) + .05 * o.b - o.s * .5, 0, .93); o.b++; } else if (a === 'vedi' && f > 0) o.t = max(o.t, .24 + .6 * min(.5, f)); else if (a === 'vedi') o.z++;
}
// quanto è verosimile quel racconto con una mano di forza p (da 0 a 1)
export const torna = (o, p, bl) => { const b = o.b ? tra(bl + o.s, .02, .85) : .12; return (b + (1 - b) / (1 + exp((o.t - p) / .07))) * (o.z && !o.b ? 1 - .3 * p : 1); };
// ---------- la decisione: T = il tavolo visto da chi decide
// T: { lv, stile, um, n avversari, da quanto costa, P piatto, fi, pu, alta, bui, ri rilanci, str giro, ult ultimo giro, puo alzare, p forza della mano, zitti, eq(lg, mem) probabilità di vincere, av [[ricordo, racconto, fiches]], io [ricordo, racconto] }
export function decidi(T, r, o = {}) {
  const L = { ...LIV[T.lv], ...o.L }, S = STILI[T.stile], u = T.um || 0, lg = tra(L.lg * S.lg * (1 - .5 * u), 0, 1), n = T.n, M = T.fi / T.bui, q = T.da / (T.P + T.da || 1), agg = S.agg + .3 * u, blu = S.blu * L.blu * (1 + 1.3 * u), marg = S.marg - .09 * u + (L.cauto || 0), p = tra(T.p + (r() - .5) * 2 * L.rum, 0, 1);
  const punta = k => { k *= .8 + r() * .4; let t = T.alta + max(T.passo, round((T.P + T.da) * k / T.picc) * T.picc); const tutto = T.pu + T.fi; if (t - T.pu > T.fi * .6) t = tutto; return ['rilancia', min(tutto, max(t, min(tutto, T.alta + T.passo)))]; };
  // quanto è probabile che passino tutti: dipende da ciò che hanno mostrato, da quanto hanno promesso e da quanto mi si crede
  const passano = k => T.av.reduce((a, [m, c, f]) => a * (f ? tra(cede(m, L.mem) * (.72 + .45 * min(1.2, k)) * (1 - .55 * c.t) * (1.12 - .7 * bluffa(T.io[0], L.mem)) + (T.zitti ? .1 : 0), .02, .9) : 0), 1);
  const bluff = k => { const a = passano(k), g = a - (1 - a) * k * (T.ult ? 1 : .7); return g > 0 ? min(1, .25 + g * 1.5) : 0; };
  if (T.str === 0) {
    // primo giro: si sceglie se entrare
    const largo = n === 1 ? .45 : n === 2 ? .12 : 0, vp = tra(S.vp + (1 - S.vp) * largo + .25 * u, 0, .95), vr = tra(S.vr + (1 - S.vr) * largo * .6 + .15 * u, 0, .9);
    if (M < 7 && T.da) { const e = T.da >= T.fi * .9 ? T.eq(lg, L.mem) : 0; if (e ? e > q + marg * .5 : p > 1 - (T.ri ? vr + .08 : vp * .8 + .1)) return T.puo && !e ? ['rilancia', T.pu + T.fi] : ['vedi']; if (!e) return q < .17 && p > .3 ? ['vedi'] : ['passa']; return ['passa']; }
    const forte = p > 1 - vr * .75, muto = S.trap && p > .9 && r() < S.trap * .6;
    if (!T.da) return T.puo && !muto && (forte && r() < agg || r() < .08 * blu || S.furto && T.zitti && r() < .6) ? punta(S.mis) : ['vedi'];
    if (T.puo && !muto && T.ri < (p > .95 ? 4 : 2) && p > 1 - (T.ri ? vr * .35 : vr) && r() < agg) return punta(S.mis + .15);
    if (T.da > T.fi * .25) { const e = T.eq(lg, L.mem); return e > q + max(marg, -.06) + .02 ? ['vedi'] : ['passa']; }
    if (p > 1 - (T.ri ? vr + (q < .22 ? .15 : 0) : vp)) return ['vedi'];
    if (T.puo && !T.ri && r() < .05 * blu) return punta(S.mis); return q < .1 && p > .25 ? ['vedi'] : ['passa'];
  }
  const e = tra(T.eq(lg, L.mem) + (r() - .5) * 2 * L.rum, 0, 1), buona = 1 / (n + 1) + .16 - .09 * (S.blu > 2) + .08 * (S.agg < .3), K = S.mis;
  if (!T.da) {
    if (!T.puo) return ['vedi']; if (e > .78 && !T.ult && r() < S.trap) return ['vedi'];
    if (e > buona) return r() < agg || T.ult && e > .8 ? punta(e > .8 && S.trap > .5 ? 1 : K) : ['vedi'];
    if (S.furto && T.zitti && r() < .95) return punta(K);
    if (S.sempre && r() < S.sempre) return punta(K);
    return e < .45 && r() < bluff(K) * .42 * blu ? punta(K) : ['vedi'];
  }
  if (T.puo && e > max(.62, q + .2) && T.ri < (e > .85 ? 5 : 2) && !(S.trap && !T.ult && r() < S.trap) && r() < agg) return punta(K);
  if (e > q + marg + (T.ult ? .02 : .06) /* restare costa anche le puntate che verranno */ + (S.furto && T.io[1].b && e < .88 ? .5 : 0)) return ['vedi'];
  return T.puo && T.ri < 2 && T.da < T.fi * .25 && r() < (L.reag || 0) +  bluff(K + .3) * .1 * blu ? punta(K + .3) : ['passa'];
}
