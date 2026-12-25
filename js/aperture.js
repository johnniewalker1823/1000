// Aperture più giocate, in notazione italiana (T torre, C cavallo, A alfiere, D donna, R re).
const L = `Partita italiana|e4 e5 Cf3 Cc6 Ac4 Ac5 c3 Cf6 d3 d6
Partita italiana|e4 e5 Cf3 Cc6 Ac4 Ac5 O-O Cf6 d3 d6
Difesa dei due cavalli|e4 e5 Cf3 Cc6 Ac4 Cf6 d3 Ae7 O-O O-O
Partita spagnola|e4 e5 Cf3 Cc6 Ab5 a6 Aa4 Cf6 O-O Ae7 Te1 b5 Ab3 d6
Spagnola, difesa berlinese|e4 e5 Cf3 Cc6 Ab5 Cf6 O-O Cxe4 d4 Cd6
Partita scozzese|e4 e5 Cf3 Cc6 d4 exd4 Cxd4 Cf6 Cxc6 bxc6
Difesa russa|e4 e5 Cf3 Cf6 Cxe5 d6 Cf3 Cxe4 d4 d5
Partita viennese|e4 e5 Cc3 Cf6 f4 d5 fxe5 Cxe4
Gambetto di re|e4 e5 f4 exf4 Cf3 g5 h4 g4 Ce5 Cf6
Siciliana, variante Najdorf|e4 c5 Cf3 d6 d4 cxd4 Cxd4 Cf6 Cc3 a6
Siciliana, variante del Dragone|e4 c5 Cf3 d6 d4 cxd4 Cxd4 Cf6 Cc3 g6 Ae3 Ag7
Siciliana classica|e4 c5 Cf3 Cc6 d4 cxd4 Cxd4 Cf6 Cc3 d6
Siciliana, variante Alapin|e4 c5 c3 d5 exd5 Dxd5 d4 Cf6
Difesa francese|e4 e6 d4 d5 Cc3 Cf6 Ag5 Ae7 e5 Cfd7
Francese, variante di spinta|e4 e6 d4 d5 e5 c5 c3 Cc6 Cf3 Db6
Difesa Caro-Kann|e4 c6 d4 d5 Cc3 dxe4 Cxe4 Af5 Cg3 Ag6
Caro-Kann, variante di spinta|e4 c6 d4 d5 e5 Af5 Cf3 e6 Ae2 c5
Difesa scandinava|e4 d5 exd5 Dxd5 Cc3 Da5 d4 Cf6 Cf3 c6
Difesa Pirc|e4 d6 d4 Cf6 Cc3 g6 Cf3 Ag7 Ae2 O-O
Gambetto di donna rifiutato|d4 d5 c4 e6 Cc3 Cf6 Ag5 Ae7 e3 O-O
Gambetto di donna accettato|d4 d5 c4 dxc4 Cf3 Cf6 e3 e6 Axc4 c5
Difesa slava|d4 d5 c4 c6 Cf3 Cf6 Cc3 dxc4 a4 Af5
Sistema Londra|d4 d5 Af4 Cf6 e3 e6 Cf3 Ad6 Ag3 O-O
Difesa nimzoindiana|d4 Cf6 c4 e6 Cc3 Ab4 e3 O-O Ad3 d5
Difesa ovest-indiana|d4 Cf6 c4 e6 Cf3 b6 g3 Ab7 Ag2 Ae7
Difesa est-indiana|d4 Cf6 c4 g6 Cc3 Ag7 e4 d6 Cf3 O-O Ae2 e5
Difesa Grünfeld|d4 Cf6 c4 g6 Cc3 d5 cxd5 Cxd5 e4 Cxc3 bxc3 Ag7
Difesa olandese|d4 f5 g3 Cf6 Ag2 e6 Cf3 Ae7 O-O O-O
Difesa Benoni|d4 Cf6 c4 c5 d5 e6 Cc3 exd5 cxd5 d6
Apertura inglese|c4 e5 Cc3 Cf6 Cf3 Cc6 g3 d5 cxd5 Cxd5
Apertura Réti|Cf3 d5 c4 e6 g3 Cf6 Ag2 Ae7 O-O O-O`.split('\n').map(r => { const [n, m] = r.split('|'); return [n, m.split(' ')]; });
export const APERTURE = L;
// una mossa di repertorio che continui la partita N (elenco di mosse scritte), oppure ''
export function apertura(N, r) { const V = L.filter(([, m]) => m.length > N.length && N.every((x, i) => m[i] === x)); return V.length ? V[Math.floor(r() * V.length)][1][N.length] : ''; }
export function nomeApertura(N) { let b = '', n = 0; for (const [t, m] of L) { let i = 0; while (i < m.length && m[i] === N[i]) i++; if (i > n && i > 2) { n = i; b = t; } } return b; }
