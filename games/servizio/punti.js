// Disegno a punti: tavolozza fissa di sedici colori, un carattere nostro, figure disegnate a mano un punto alla volta. Nessuna sfumatura, nessuna trasparenza.
const { round, abs, floor, max } = Math;
//                  0 nero   1 bianco   2 rosso    3 ciano    4 viola    5 verde    6 blu      7 giallo   8 arancio  9 marrone  10 rosa    11 grigio s 12 grigio  13 verde c 14 azzurro 15 grigio c
export const C64 = ['#000000', '#ffffff', '#dc4040', '#60f0f0', '#d058d8', '#40cc48', '#4040dc', '#ffff48', '#d08838', '#94683c', '#ffa0a0', '#545454', '#888888', '#a0ffa0', '#a0a0ff', '#c0c0c0'];
export const foglio = (w, h, f) => { const t = document.createElement('canvas'); t.width = max(1, round(w)); t.height = max(1, round(h)); const g = t.getContext('2d'); g.imageSmoothingEnabled = false; f?.(g, t); return t; };
export const R = (g, x, y, w, h, c) => { g.fillStyle = C64[c]; g.fillRect(round(x), round(y), round(w), round(h)); };
export const bordo = (g, x, y, w, h, c, s = 1) => { R(g, x, y, w, s, c); R(g, x, y + h - s, w, s, c); R(g, x, y, s, h, c); R(g, x + w - s, y, s, h, c); };
export const L = (g, x0, y0, x1, y1, c, s = 1) => { x0 = round(x0); y0 = round(y0); x1 = round(x1); y1 = round(y1); g.fillStyle = C64[c]; const dx = abs(x1 - x0), dy = -abs(y1 - y0), a = x0 < x1 ? 1 : -1, b = y0 < y1 ? 1 : -1; let e = dx + dy; for (;;) { g.fillRect(x0, y0, s, s); if (x0 === x1 && y0 === y1) break; const q = 2 * e; if (q >= dy) { e += dy; x0 += a; } if (q <= dx) { e += dx; y0 += b; } } };
export const D = (g, x, y, r, c, ry = r) => { x = round(x); y = round(y); g.fillStyle = C64[c]; for (let j = -floor(ry); j <= ry; j++) { const w = round(r * Math.sqrt(max(0, 1 - (j / (ry + .35)) ** 2))); g.fillRect(x - w, y + j, w * 2 + 1, 1); } };
export const trama = (g, x, y, w, h, c, p = 2) => { g.fillStyle = C64[c]; for (let j = 0; j < h; j++) for (let i = j % 2 * (p >> 1); i < w; i += p) g.fillRect(round(x) + i, round(y) + j, 1, 1); };
export const stelle = (g, w, h, n, s = 1) => { for (let i = 0; i < n; i++) { const a = Math.sin((i + s) * 127.1) * 43758.5, b = Math.sin((i + s) * 311.7) * 24634.6; R(g, (a - floor(a)) * w, (b - floor(b)) * h, 1, 1, [15, 12, 1, 11][i % 4]); } };

// ---------- il carattere: sei punti per sette, a tratto doppio
const F = {};
`A .####. ##..## ##..## ###### ##..## ##..## ##..##
B #####. ##..## ##..## #####. ##..## ##..## #####.
C .####. ##..## ##.... ##.... ##.... ##..## .####.
D ####.. ##.##. ##..## ##..## ##..## ##.##. ####..
E ###### ##.... ##.... ####.. ##.... ##.... ######
F ###### ##.... ##.... ####.. ##.... ##.... ##....
G .####. ##..## ##.... ##.### ##..## ##..## .#####
H ##..## ##..## ##..## ###### ##..## ##..## ##..##
I #### .##. .##. .##. .##. .##. ####
J ...### ....## ....## ....## ....## ##..## .####.
K ##..## ##.##. ####.. ###... ####.. ##.##. ##..##
L ##.... ##.... ##.... ##.... ##.... ##.... ######
M ##...## ###.### ####### ##.#.## ##...## ##...## ##...##
N ##..## ###.## ###### ###### ##.### ##..## ##..##
O .####. ##..## ##..## ##..## ##..## ##..## .####.
P #####. ##..## ##..## #####. ##.... ##.... ##....
Q .####. ##..## ##..## ##..## ##..## .####. ....##
R #####. ##..## ##..## #####. ####.. ##.##. ##..##
S .####. ##..## ##.... .####. ....## ##..## .####.
T ###### ..##.. ..##.. ..##.. ..##.. ..##.. ..##..
U ##..## ##..## ##..## ##..## ##..## ##..## .####.
V ##..## ##..## ##..## ##..## ##..## .####. ..##..
W ##...## ##...## ##...## ##.#.## ####### ###.### ##...##
X ##..## ##..## .####. ..##.. .####. ##..## ##..##
Y ##..## ##..## ##..## .####. ..##.. ..##.. ..##..
Z ###### ....## ...##. ..##.. .##... ##.... ######
0 .####. ##..## ##.### ###.## ##..## ##..## .####.
1 ..##.. ..##.. .###.. ..##.. ..##.. ..##.. ######
2 .####. ##..## ....## ...##. .##... ##.... ######
3 .####. ##..## ....## ..###. ....## ##..## .####.
4 ....## ...### ..#### ##..## ###### ....## ....##
5 ###### ##.... #####. ....## ....## ##..## .####.
6 .####. ##..## ##.... #####. ##..## ##..## .####.
7 ###### ##..## ...##. ..##.. ..##.. ..##.. ..##..
8 .####. ##..## ##..## .####. ##..## ##..## .####.
9 .####. ##..## ##..## .##### ....## ##..## .####.
. .. .. .. .. .. ## ##
, .. .. .. .. ## ## #.
: .. ## ## .. ## ## ..
! ## ## ## ## .. .. ##
' ## ## #. .. .. .. ..
+ ...... ..##.. ..##.. ###### ..##.. ..##.. ......
- ..... ..... ..... ##### ..... ..... .....
* ..... ##.## .###. ..#.. .###. ##.## .....
? .####. ##..## ....## ...##. ..##.. ...... ..##..`.split('\n').forEach(r => { const [k, ...q] = r.split(' '); F[k] = q; }); F[' '] = Array(7).fill('...');
const CAR = new Map(), piano = s => String(s).toUpperCase().replace(/À/g, "A'").replace(/[ÈÉ]/g, "E'").replace(/Ì/g, "I'").replace(/Ò/g, "O'").replace(/Ù/g, "U'").replace(/’/g, "'").replace(/…/g, '...');
export const largo = s => { let n = -1; for (const k of piano(s)) n += (F[k] || F['?'])[0].length + 1; return n; };
export function T(g, s, x, y, c = 1, al = 'left') { s = piano(s); const w = largo(s); x = round(al === 'center' ? x - w / 2 : al === 'right' ? x - w : x); y = round(y); for (const k of s) { const f = F[k] || F['?'], id = k + c; let t = CAR.get(id); if (!t) CAR.set(id, t = foglio(f[0].length, 7, q => f.forEach((r, j) => [...r].forEach((p, i) => { if (p === '#') R(q, i, j, 1, 1, c); })))); g.drawImage(t, x, y); x += f[0].length + 1; } return w; }
// parole su più righe che stanno in una larghezza
export const righe = (s, w) => { const O = ['']; for (const p of s.split(' ')) { const q = (O.at(-1) + ' ' + p).trim(); if (O.at(-1) && largo(q) > w) O.push(p); else O[O.length - 1] = q; } return O; };
// l'insegna inclinata a due colori, come i titoli di quegli anni
export function insegna(g, s, x, y, a, b) { const t = foglio(largo(s), 7, q => T(q, s, 0, 0, 1)), d = t.getContext('2d').getImageData(0, 0, t.width, 7).data; for (let j = 0; j < 14; j++) for (let i = 0; i < t.width; i++) if (d[((j >> 1) * t.width + i) * 4 + 3]) R(g, x + i + ((13 - j) >> 2), y + j, 1, 1, j < 7 ? a : b); return t.width + 4; }

// ---------- figure: ogni lettera è un colore scelto da chi la chiede, il punto è vuoto
const S = {}, sp = (k, s) => { S[k] = s.trim().split(/\s+/); };
sp('nilo', `....aaaaa..... ...aaaaaaa.... ...aaaaaaaaaa. ...abbbbb..... ...abbabb..... ...bbbbbbbb... ....bbbbbb.... ....bbbb...... ...aabbbaa.... ..abaabbaba... ..abbaabbab... ..abbaabbab... ..abbabbaab...`);
sp('capo', `....bbbbb..... ...bbbbbbb.... ...abbbbbb.... ...abbabbab... ...bbbbbbbbb.. ...bbbaaaa.... ....bbbbb..... ...aabbbaa.... ..aaaabbaaaa.. ..aabaabbaaa.. ..aabaabbaba.. ..aabbaaabba.. ..aaaaaaaaaa..`);
sp('oste', `....aaaaa..... ...aaaaaaa.... ...aabbbbb.... ...abbabbab... ...abbbbbbbb.. ...bbbaaaaa... ....bbbbbb.... .....bbbb..... ...ccbbbccc... ..ccccbccccc.. ..cbcccccbcc.. ..cbbccccbbc.. ..cbbddddbbc..`);
sp('donna', `....aaaa...... ...aaaaaa..... ..aaaabbbb.... ..aaabbabb.... ..aaabbbbbb... ..aaabbbbb.... .aaaa.bb...... .aa..cccc..... .a..cccccc.... ...bcccccb.... ...bbcccbb.... ....bcccb..... .....ccc...... ....ccccc..... ....cccccc.... ...ccccccc.... ...cccccccc... .....bbb...... .....b.bb..... .....b..b..... ....aa..aa....`);
sp('g0', `...aaaaaaa.... ...aaaaaaa.... ...aaa.aaa.... ..aaa...aaa... ..aaa....aaa.. .aaa......aa.. .bbb......bbb. ..bb......bbbb`);
sp('g1', `...aaaaaaa.... ...aaaaaa..... ....aaaaa..... ....aaaaa..... ....aa.aa..... ....aa.aaa.... ....bb..bb.... ....bbbb......`);
sp('g2', `...aaaaaaa.... ...aaaaaaa.... ....aaaaaa.... ...aaa.aaa.... ...aa...aaa... ..aaa...aa.... ..bb....bbb... ..bbb...bbbb..`);
sp('gs', `...aaaaaaa.... ...aaaaaaaaa.. ..aaaa..aaaa.. .aaa......aab. bbaa......bb.. bb............`);
sp('gf', `...aaaaaaa.... ...aaaaaaa.... ...aaa.aaa.... ...aaa.aaa.... ...aaa.aaa.... ...aaa.aaa.... ...bbb.bbb.... ...bbbbbbbb...`);
sp('spettro', `....bbbbbbb..... ...baaaaaaab.... ...baaaaaaab.... .bbbaaaaaaabbb.. .baaaaaaaaaaab.. .bbbacaacaabbb.. ...baaaaaaab.... ...bbaaaaabb.... ..baaaaaaaaab... ..baaaaaaaaab... .baaabaaabaaab.. .baabbaaabbaabc. .baab.baaabbacc. .bccb.baaab.bcc. ..bb..baaab..b.. ......baaab..... .....baaaab..... .....baaab......`);
sp('sp0', `....baaab....... ....baab........ .....bb.........`); sp('sp1', `......baaab..... .......baab..... ........bb......`);
sp('carr', `...............bb... ..............b..... .c..dd.......b...... .c.dddd.cc..b....... aaaaaaaaaaaaa....... abaabaabaabaa....... aaaaaaaaaaaaa....... a...........a....... a.cc.ddd.cc.a....... aaaaaaaaaaaaa....... abaabaabaabaa....... aaaaaaaaaaaaa.......`);
sp('pianta', `.......aaa....aaa....... ....aaaaaaa..aaaaaa..... ...aa..aaaaaaaaa.aaa.... ..aa.aaaa.aaaa.aaa.aa... ..a.aa..aa.aa.aa.aaa.a.. .aa.a..aaaaaaaaaa..a.aa. .a.a..aa.a.aa.a.aa..a.a. .a.a.aa.aa.aa.aa.aa.a.a. ...a.a..a..aa..a..a.a... ...a.a.aa..aa..aa.a..... .....a.a...aa...a.a..... .......a...aa...a....... ...........aa........... ...........aa...........`);
sp('vasone', `bbbbbbbbbbbbbb bcbcbcbcbcbcbb .bbbbbbbbbbbb. .bcbbcbbcbbcb. .bbbbbbbbbbbb. ..bcbbcbbcbb.. ..bbbbbbbbbb.. ...bbbbbbbb...`);
// le figure piccole delle stanze
sp('nilo14', `..aaaa... .aaaaaaa. .abbbb... .bbabbb.. ..bbb.... .aabaa... abbabba.. ab.abab.. ..aaa....`); sp('n0', `..aaaa... .aa..aa.. aa....a.. bb....bb.`); sp('n1', `..aaa.... ..aaa.... ..a.a.... ..bbbb...`); sp('ns', `.aaaaa... aa...aab. b......b.`);
sp('donna14', `..aaaa... .aaabb... .aababb.. .aabbb... aa.cc.... a.cccc... ..bccb... ..cccc... ..cccc... .cccccc.. .cccccc.. ...b.b... ...b.b... ...a.a...`);
sp('nilo10', `..aaa.. .aaaaa. .abbb.. ..bbb.. ddccc.. ddcccb. dd.cc.. ..cc... ..c.c.. .bb.bb.`); sp('omino', `.bb..b. .bbaab. ..aaab. ..aaa.. .bbbb.. b.bb... ..bb... ..b.b.. .aa.aa.`); sp('omino2', `....... ..aa... .aaaa.. ..aaa.. .bbbb.. b.bb.b. ..bb... ..b.b.. .aa.aa.`);
sp('gall0', `.......cc.. ......bbb.. b.....babd. bb...bbbb.. bbbbbbbbc.. .bbbbbbb... ..bbbbb.... ...d.d..... ..dd.dd....`); sp('gall1', `.......cc.. b.....bbb.. bb....babd. bbb..bbbb.. .bbbbbbbc.. ..bbbbbb... ..bbbbb.... ....dd..... ....ddd....`);
sp('uovo', `.aa. aaaa aaaa aaaa .aa.`); sp('cuore', `.aa.aa. aaaaaaa aaaaaaa .aaaaa. ..aaa.. ...a...`); sp('cuore2', `.aaa..aaa. aaaaaaaaaa aabaaaaaaa abaaaaaaaa .aaaaaaaa. ..aaaaaa.. ...aaaa... ....aa....`);
sp('pall', `...aaaaa... ..aaaaaaa.. .aaabaaaaa. .aabaaaaaa. aaabaaaaaaa aaaaaaaaaaa aaaaaaaaaaa .aaaaaaaaa. .aaaaaaaaa. ..aaaaaaa.. ...aaaaa... ....aaa.... .....a..... ....aaa....`);
sp('arco', `....bb....... ...b.b..aaaa. ..b..b.aaaaaa .b...b.aacca. .b...b..cccca .b...b..ccc.. b....bccdddd. b..ccccddddd. b....b.ddddd. .b...b.ddddd. .b...b.ddddd. .b...b..ddd.. ..b..b..d.dd. ...b.b.dd..d. ....bb.aa..aa`);
sp('auto', `..dd....dd........ aaaaaaaaaaaaaaaa.. aabaaaaaaaabbaaae. aabaaaaaaaabbaaaa. aabaaaaaaaabbaaaa. aabaaaaaaaabbaaaa. aabaaaaaaaabbaaaa. aabaaaaaaaabbaaae. aaaaaaaaaaaaaaaa.. ..dd....dd........`.replace(/\.\.dd\.\.\.\.dd\.{8}/g, '..ddd.....ddd.....'));
sp('camion', `..ddd.............ddd........ aaaaaaaaaaaaaaaaaaa..bbbbbb.. aacaaaacaaaacaaaaca.bbbddbbe. aacaaaacaaaacaaaaca.bbbddbbb. aacaaaacaaaacaaaacabbbbddbbb. aacaaaacaaaacaaaacabbbbddbbb. aacaaaacaaaacaaaaca.bbbddbbb. aacaaaacaaaacaaaaca.bbbddbbe. aaaaaaaaaaaaaaaaaaa..bbbbbb.. ..ddd.............ddd........`);
sp('m00', `..a.....a.. ...a...a... ..aaaaaaa.. .aabaaabaa. aaaaaaaaaaa a.aaaaaaa.a a.a.....a.a ...aa.aa...`); sp('m01', `..a.....a.. a..a...a..a a.aaaaaaa.a aaabaaabaaa .aaaaaaaaa. ..aaaaaaa.. ..a.....a.. .a.......a.`);
sp('m10', `...aaaaa... .aaaaaaaaa. aaaaaaaaaaa aabbaaabbaa aaaaaaaaaaa ..aa.a.aa.. .aa.....aa. aa.......aa`); sp('m11', `...aaaaa... .aaaaaaaaa. aaaaaaaaaaa aabbaaabbaa aaaaaaaaaaa ...aa.aa... ..aa.a.aa.. ...aa.aa...`);
sp('m20', `....aaa.... ...aaaaa... ..aaaaaaa.. .aababbaba. .aaaaaaaaa. ...a...a... ..a.a.a.a.. .a.a...a.a.`.replace('aababbaba', 'aabaaabaa')); sp('m21', `....aaa.... ...aaaaa... ..aaaaaaa.. .aabaaabaa. .aaaaaaaaa. ..a..a..a.. .a.......a. ..a.....a..`);
sp('buggy', `......b....... ......b....... ...ccccccc.... ..ccaaaaacc... ..cabbabbac... .aaaaaaaaaaa.. aaaaaaaaaaaaa. abbaabbaabbaa. .bb..bb..bb...`); sp('cannone', `.....bbb...... .....bbb...... .....bbb...... .....bbb...... ....bbbbb..... ..aaaaaaaaa... .aaaaaaaaaaa.. aaaaaaaaaaaaa. ababababababa. .aaaaaaaaaaa..`);
sp('disco', `......ccccc...... .....ccccccc..... ....ccbcccbcc.... ..aaaaaaaaaaaaa.. aaaaaaaaaaaaaaaaa aadaadaadaadaadaa ..aaaaaaaaaaaaa.. .....a.....a.....`); sp('occhio', `....aaa.... ..aaaaaaa.. .aaabbbaaa. aaabbcbbaaa aaabbbbbaaa .aaabbbaaa. a.aaaaaaa.a a..a...a..a`);
sp('navicella', `.....ccc..... ....cbbbc.... .aaaaaaaaaaa. aaaaaaaaaaaaa .bbbbbbbbbbb. ...b.....b...`); sp('aspira', `.....bbb..... ....bbbbb.... .....bbb..... .....bbb..... ..aaaaaaaaa.. .aaaaaaaaaca. aaaaaaaaaaaaa aaaaaaaaaaaaa .dd.......dd. .dd.......dd.`);
sp('n0v', `...bbbbbbbbbb... .......b........ a...aaaaaaa..... aa.aaaaaaccaa... .aaaaaaaaccaaa.. ...aaaaaaaaaa... .....aaaaaa..... ....b.b.b.b.....`); sp('n1v', `................ .....aaaaa...... ...aaabbbaaa.... .aaaabbbbbaaaa.. aaaaaaaaaaaaaaaa ..cc..cc..cc.... ....aaaaaa......`); sp('n2v', `aaa............. .aaaa........... ..aaaaaaaa...... ccaaaaabbbaaaa.. ccaaaaabbbaaaaaa ..aaaaaaaa...... .aaaa........... aaa.............`);
sp('biplano', `...bbbbbbbbbbbb.... ......b....b....aa. ......bcc..b...aaa. d..aaaaccaaaaaaaaa. dbaaaaaaaaaaaaaaaaa d..aaaaaaaaaaaaaa.. ...bbbbbbbbbbbb.... ......d....d....... .....ddd..ddd......`);
sp('cane', `....aaaaaaaaaaaaaaaa.... ..aaabbbbbbbbbbbbbbaaa.. .aaabbbbbbbbbbbbbbbbaaa. aaaabbccccbbbbccccbbaaaa aaaabbccccbbbbccccbbaaaa aaaabbccccbbbbccccbbaaaa aaaabbbbbbbbbbbbbbbbaaaa aaaabbbbbbddddbbbbbbaaaa .aaabbbbbbddddbbbbbbaaa. .aa.bbbbbbbddbbbbbbb.aa. ....bbbbdbbddbbdbbbb.... .....bbbbddbbddbbbb..... ......bbbbbbbbbbbb...... .......bbbbeebbbb....... .........beeeb.......... .........bbbbb..........`);
sp('osso0', `.aa......aa. aaaa....aaaa aaaaaaaaaaaa .aaaaaaaaaa. aaaaaaaaaaaa aaaa....aaaa .aa......aa.`); sp('osso1', `......aa... .....aaaa.. .....aaaaaa ....aaaaaaa ...aaaaaaa. ..aaaaa.... .aaaaa..... aaaaaa..... aaaaaa..... ..aaaa..... ...aa......`); sp('osso2', `.aa.aa. aaaaaaa aaaaaaa .aaaaa. ..aaa.. ..aaa.. ..aaa.. ..aaa.. .aaaaa. aaaaaaa aaaaaaa .aa.aa.`);
sp('arrosto', `......aaaaaa...... ....aaaaaaaaaa.... ...aaaabbaaaaaa... c.aaaabbaaaaaaaa.c ccaaaaaaaaaaaaaacc c.aaaaaaaaaaaaaa.c ...aaaaaaaaaaaa... ddddeeeeeeeeeedddd ..dddddddddddddd..`); sp('arrosto2', `....aaaaaa.... ..aaabaaaaaa.. c.aabaaaaaaa.c ccaaaaaaaaaacc ..aaaaaaaaaa.. .dddddddddddd. ...dddddddd...`);
sp('tel', `.aaaaaaaaaaaaa. aaaaaaaaaaaaaaa aaa...aaa...aaa aa...aaaaa...aa ....aabbbaa.... ...aabbbbbaa... ..aabbbabbbaa.. ..aabbbbbbbaa.. .aaaaabbbaaaaa. .aaaaaaaaaaaaa. .aaaaaaaaaaaaa.`); sp('forca', `a.a.a a.a.a a.a.a aaaaa .aaa. ..a.. ..a.. ..a.. ..a.. ..a.. ..a..`); sp('carrello', `.....ccc..... ....ccccc.... ....ccccc.... .aaaaaaaaaaa. aaaaaaaaaaaaa .bb.......bb. .bb.......bb.`);
sp('v0', `..aaaa.. .aa.aaa. aa.aa.aa a.aaaa.a ...aa... bbbbbbbb .bbbbbb. .bbbbbb. ..bbbb..`); sp('v1', `...cc... ..caac.. ..caac.. ...cc... ...dd... bbbbbbbb .bbbbbb. .bbbbbb. ..bbbb..`.replace(/d/g, 'e')); sp('v2', `...aa... a..aa..a a..aa.aa aaaaaa.. ...aa... bbbbbbbb .bbbbbb. .bbbbbb. ..bbbb..`);
sp('cazz', `..........aa.... ..........aaaa.. bbbb..b...aaaaa. bbbbbbbbbbaaaaaa bbbb..b...aaaaa. ..........aaaa.. ..........aa....`); sp('cazzg', `...bbb... ...bbb... ...bbb... ....b.... ....b.... ...bbb... ....b.... aaaaaaaaa .aaaaaaa. .aaaaaaa. ..aaaaa.. ...aaa... ....a....`);
sp('sac', `.....bb...... .....bb...... ....bbbb..... ....bbbb..... ..ccccccccc.. ..aaaaaaaaa.. ..aaacccaaa.. .aaaacccaaaa. .aaaaaaaaaaa. aaaaaaaaaaaaa ccccccccccccc`); sp('boccale', `.bbbb. bbbbbb aaaaab.b aaaaaa.b aaaaaa.b aaaaaab. .aaaa.`.replace(/bbbbbb a/, 'bbbbbb.. a')); sp('vuoto', `c....c c....c.. c....ccc c....c.c c....ccc c....c.. cccccc`);
sp('ubriaco', `......aaaa.... ....aaaaaa.... ....aabbbbb... .....bbabbb... .....bbbbbbd.. ......bbbb.... ....ccccc..... ..cccccccc.... ..cccccbccc... .ccccccbbccbb. .cccccc.bbbbb. .cccccc....... ..cccccc......`);
sp('papera', `....aaa.. ...aaaaa. ...aabaacc ...aaaaa. a...aaa.. aaaaaaaa. aaaaaaaa. .aaaaaa..`); sp('nota', `..aaa ..a.a ..a.a aaa.. aaa..`);
// segni dei tasti
sp('i_Salta', `.....aaaaa..... ...aaa...aaa... ..aa.......aa.. .aa.........aa. .a...........a. aa.........aaaaa aa..........aaa. aa...........a..`); sp('i_Entra', `aaaaaaaaaa aa......aa aa......aa aa......aa aa...aa.aa aa...aa.aa aa......aa aa......aa aa......aa aa......aa`); sp('i_Ascensore', `....a........ ...aaa....... ..aaaaa...... .aaaaaaa..... ....a........ ....a....a... ....a....a... .........a... ......aaaaaaa .......aaaaa. ........aaa.. .........a...`); sp('i_Su', `......a...... .....aaa..... ....aaaaa.... ...aaaaaaa... ..aaaaaaaaa.. .aaaaaaaaaaa. ....aaaaa.... ....aaaaa.... ....aaaaa....`); S['i_Giù'] = [...S.i_Su].reverse();
sp('i_Spara', `.....aa..... .....aa..... ...aaaaaa... ..aa.aa.aa.. ..a......a.. aaaa.aa.aaaa aaaa.aa.aaaa ..a......a.. ..aa.aa.aa.. ...aaaaaa... .....aa..... .....aa.....`); S.i_Lancia = S.forca; sp('i_Lascia', `..aaaaa.. .aaaaaaa. aaaaaaaaa aaaaaaaaa aaaaaaaaa .aaaaaaa. ..aaaaa.. ...aaa... ....a.... ...aaa... ....a.... ....a....`); sp('i_Prendi', `aaaaaaaa.. a......aaa a......a.a aaaaaaaa.a aaaaaaaa.a aaaaaaaaaa aaaaaaaa.. .aaaaaa...`);
for (const k in S) { const w = max(...S[k].map(r => r.length)); S[k] = S[k].map(r => r.padEnd(w, '.')); }
const FIG = new Map();
// la figura k con i colori dati, voltata se d è minore di zero
export function fig(k, col, d = 1) { const id = k + '|' + col + (d < 0 ? '<' : ''); let t = FIG.get(id); if (!t) { const r = S[k], w = r[0].length; FIG.set(id, t = foglio(w, r.length, g => r.forEach((q, j) => { for (let i = 0; i < w; i++) { const c = q.charCodeAt(i) - 97; if (c >= 0) R(g, d < 0 ? w - 1 - i : i, j, 1, 1, col[c] ?? 1); } }))); } return t; }
// px: colonna di mezzo, py: riga sotto i piedi
export const P = (g, k, x, y, col, d = 1) => { const t = fig(k, col, d); g.drawImage(t, round(x - t.width / 2), round(y - t.height)); };
export const M = (g, k, x, y, col, d = 1) => { const t = fig(k, col, d); g.drawImage(t, round(x - t.width / 2), round(y - t.height / 2)); };
// ---------- persone intere: busto e gambe. Il passo dipende dalla strada fatta (via, in punti), mai dal tempo
export const NILO = [9, 10], CAPO = [6, 1];
export function gente(g, x, y, busto, col, gam, d, via, o = {}) { const q = o.salto ? 'gs' : o.fermo ? 'gf' : ['g0', 'g1', 'g2', 'g1'][floor(abs(via) / 5) & 3], b = fig(busto, col, d), l = fig(q, gam, d); x = round(x); y = round(y); g.drawImage(l, x - (l.width >> 1), y - 8); g.drawImage(b, x - (b.width >> 1), y - 21); if (o.su) for (const s of o.su === 2 ? [-1, 1] : [d]) R(g, x + s * 5 - 1, y - 21, 2, 9, col[1]); }
export const piccolo = (g, x, y, col, d, via, o = {}) => { P(g, o.salto ? 'ns' : floor(abs(via) / 4) & 1 ? 'n0' : 'n1', x, y, col, d); P(g, 'nilo14', x, y - (o.salto ? 3 : 4), col, d); };
