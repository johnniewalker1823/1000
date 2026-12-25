// Ricerca delle parole piazzabili su un tabellone a incastro. t = lettere del tabellone ('' = vuota), n = lato.
// Ogni prefisso è un intervallo dell'elenco ordinato: si restringe lettera per lettera, senza costruire alberi in memoria.
export class Cerca {
  constructor(D, parole) { this.f = parole || D.forme; this.set = parole ? new Set(parole) : D.tutte; }
  // [da, a) delle parole che nella posizione k hanno la lettera c, dentro l'intervallo [da, a) che condivide le prime k lettere
  stringi(da, a, k, c) { const f = this.f; let x = da, y = a; while (x < y) { const m = (x + y) >> 1, d = f[m][k]; if (d === undefined || d < c) x = m + 1; else y = m; } const inizio = x; y = a; while (x < y) { const m = (x + y) >> 1; if (f[m][k] === c) x = m + 1; else y = m; } return [inizio, x]; }
  // tutte le giocate legali: {w, celle: [[i, lettera, jolly]], o: orizzontale, da}
  mosse(t, n, mano, lettere) {
    const out = [], vuoto = t.every(x => !x), centro = (n >> 1) * n + (n >> 1), conta = {}; let jolly = 0; for (const c of mano) c === '*' ? jolly++ : conta[c] = (conta[c] || 0) + 1;
    for (const o of [1, 0]) {
      const passo = o ? 1 : n, tras = o ? n : 1, cx = i => o ? i % n : i / n | 0, cy = i => o ? i / n | 0 : i % n, inc = {};
      const croce = i => { if (inc[i] !== undefined) return inc[i]; let a = '', b = ''; for (let j = i - tras, r = cy(i); r > 0 && t[j]; j -= tras, r--) a = t[j] + a; for (let j = i + tras, r = cy(i); r < n - 1 && t[j]; j += tras, r++) b += t[j]; return inc[i] = a || b ? new Set(lettere.filter(c => this.set.has(a + c + b))) : null; };
      for (let riga = 0; riga < n; riga++) for (let col = 0; col < n - 1; col++) {
        const da = riga * tras + col * passo; if (col && t[da - passo]) continue; const celle = [];
        const va = (i, k, x, a, tocca) => {
          const fuori = cx(da) + k >= n; if (k > 1 && celle.length && tocca && (fuori || !t[i]) && this.f[x]?.length === k) out.push({ w: this.f[x], celle: celle.map(c => [...c]), o, da });
          if (fuori || a - x < 1) return; if (t[i]) { const [p, q] = this.stringi(x, a, k, t[i]); if (q > p) va(i + passo, k + 1, p, q, true); return; }
          if (celle.length >= mano.length) return; const cr = croce(i), tc = tocca || !!cr || vuoto && i === centro;
          for (const c of lettere) { const ho = conta[c] > 0; if (!ho && !jolly || cr && !cr.has(c)) continue; const [p, q] = this.stringi(x, a, k, c); if (q <= p) continue; if (ho) conta[c]--; else jolly--; celle.push([i, c, !ho]); va(i + passo, k + 1, p, q, tc); celle.pop(); if (ho) conta[c]++; else jolly++; }
        };
        va(da, 0, 0, this.f.length, false);
      }
    }
    return out;
  }
}
