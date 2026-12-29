// Regole senza disegno, si provano con node (prova.mjs). Fonte del meccanismo: voce «Reazione a catena - L'intesa vincente» di Wikipedia in italiano, gioco L'intesa vincente:
//  · tre per squadra: due danno la definizione dicendo una parola a testa, il terzo ferma il tempo e risponde entro pochi secondi; sessanta secondi, tre «passo»
//  · giusto +1, errore -1; sono errori la parola con la stessa radice, la traduzione in un'altra lingua, più di cinque secondi fra una parola e l'altra
// Nostri: le sei scelte per rispondere, le tre scelte per suggerire, le tre manche, l'articolo che non conta come parola, i nomi e le definizioni.
export const PASSI = 3, PARLA = 5, MANCHE = ['ind', 'sug', 'ind'];
export const LIVELLI = [{ sec: 60, ogni: 1.3, scelte: 4, scegli: 7, altri: [3, 5], sbaglia: .16 }, { sec: 60, ogni: 1.15, scelte: 6, scegli: 6, altri: [5, 8], sbaglia: .12 }, { sec: 55, ogni: 1.05, scelte: 6, scegli: 5, altri: [7, 10], sbaglia: .07 }];
// il turno degli altri: una parola alla volta, giusta o sbagliata
export function altri(lv, manche, r) { const L = LIVELLI[lv], n = L.altri[0] + Math.floor(r() * (L.altri[1] - L.altri[0] + 1)) - (manche === 1 ? 1 : 0), o = []; let g = 0; while (g < n && o.length < 14) { const ok = r() >= L.sbaglia; o.push(ok ? 1 : -1); if (ok) g++; } return o; }
// chi indovina la nostra definizione: capisce solo da quante parole utili ha sentito. dette = scelte fatte finora, utili = quante servivano davvero
export const capisce = (utili, dette) => dette >= 3 ? [.08, .4, .85, 1][utili] : [0, .3, .8][utili];
export const prova = (utili, dette, r) => { const p = capisce(utili, dette); return r() < p ? 'giusta' : dette >= 3 ? 'sbagliata' : ''; };
// le parole attaccate con l'apostrofo si dicono insieme
export const pezzi = f => { const L = []; for (let i = 0; i < f.length; i++) { const x = f[i], pre = i && typeof f[i - 1] === 'string' && f[i - 1].endsWith('’') ? f[i - 1].match(/[^ ]*$/)[0] : ''; if (Array.isArray(x)) L.push({ mie: x.map(w => pre && /^[aeiouhàèéìòù]/i.test(w) ? pre + w : w) }); else if (!x.endsWith('’')) { const u = L[L.length - 1]; if (u?.sua) u.sua += ' ' + x; else L.push({ sua: x }); } else if (L[L.length - 1]?.sua === undefined && x.length > 3) L.push({ sua: '…' }); } return L; };
export const vince = (a, b) => a > b ? 1 : a === b ? 0 : -1;
// la parola vietata è la traduzione oppure è della stessa famiglia: serve a dire il motivo giusto
const FUORI = 'umbrella cat bread book sea snow school doctor moon sun dog train oven nose boat fire rain grandmother salt airplane ice-cream bed door horse bike shoe clock flower tree cheese egg king ghost bee football guitar newborn mirror dragon coffee mountain fish wine Christmas'.split(' ');
export const straniera = (w, B, x) => FUORI.includes(x);
