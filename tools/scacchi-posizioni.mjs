// Crea posizioni di scacchi facendo giocare il motore contro sé stesso, con errori umani. Uso: node tools/scacchi-posizioni.mjs seme secondi uscita.json
import { writeFileSync } from 'node:fs';
import { Motore, scegli, da, a, tipo, MATTO } from '../js/motore.js';
import { rng } from '../js/util.js';
const [seme, sec, out] = process.argv.slice(2), r = rng(+seme), fine = Date.now() + sec * 1000, B = { tat: [], min: [], val: [] };
const conta = M => M.b.filter(p => p).length;
while (Date.now() < fine) {
  const M = new Motore(); let e = '', vp = null, errp = 0; const lv = [{ prof: 2, err: 40, svista: .16 }, { prof: 3, err: 28, svista: .15 }, { prof: 4, err: 22, svista: .15 }, { prof: 5, err: 12, svista: .13 }], f = r.pick(lv); let ultimo = 0;
  for (let k = 0; k < 130 && !(e = M.esito()) && Date.now() < fine; k++) {
    if (k > 9) {
      const R = M.analizza({ ms: 130, tante: 3 }), v = R[0].v, w = R[1]?.v ?? -MATTO, fen = M.fen();
      // tattica: una sola mossa vince, e prima dell'errore non si stava già vincendo
      if (R.length > 2 && vp !== null && -vp < 130 && v > 190 && v - w > 170 && w < 170) { const A = M.analizza({ ms: 900, tante: 2 }); if (A[0].m === R[0].m && A[0].v > 190 && A[0].v - A[1].v > 170 && A[1].v < 180) { const m = A[0].m, x = Math.abs(M.b[a(m)]), ric = ultimo && a(ultimo) === a(m) && x; let p = 1; for (; p < 9; p++) if (M.analizza({ ms: 400, prof: p })[0].m === m) break; if (!(ric && p < 3)) B.tat.push([fen, A[0].L, ultimo, Math.min(3000, A[0].v), Math.max(-3000, A[1].v), p]); } }
      // minaccia: se chi deve muovere passasse, che cosa succederebbe?
      if (ultimo && !M.scacco() && Math.abs(v) < 500 && r() < .3) { M.passa(); const N = M.analizza({ ms: 130, tante: 2 }); let ok = N.length && !M.scacco(-M.t); const g = N.length ? N[0].v + v : 0; M.ripassa(); if (ok && (g > 230 || g < 70 && r() < .1)) { M.disfa(); const f0 = M.fen(); /* la minaccia c'era già prima? */ const P = M.analizza({ ms: 60, tante: 1 }); M.fa(ultimo); B.min.push([f0, ultimo, g > 230 ? N[0].m : 0, Math.min(2000, g), N[0].L.slice(0, 4), R[0].m, 1]); } }
      if (k > 16 && r() < .035 && conta(M) > 9 && !M.scacco() && Math.abs(v - (R[1]?.v ?? v)) < 90 && Math.abs(v) < 700) { const A = M.analizza({ ms: 700 }); B.val.push([fen, A[0].v * M.t, A[0].L.slice(0, 5), M.prof]); }
      vp = v; if (Math.abs(v) > 900) break;
    }
    ultimo = scegli(M, { ...f, ms: 90, ...(k < 8 ? { err: 45, svista: 0, prof: 3 } : {}) }, r); M.fa(ultimo);
  }
  writeFileSync(out, JSON.stringify(B));
}
