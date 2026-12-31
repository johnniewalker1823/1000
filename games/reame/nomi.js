// Una carta si riconosce da un codice ricavato dal suo nome inglese: qui i nomi non ci sono.
const FISSI = { k1r76bg4: 'rame', kb03gw0: 'argento', ku4l1gz: 'oro', k1l8x7kl: 'tenuta', ktc60ag: 'ducato', k15zdv1h: 'provincia', k74jno5: 'maledizione', kssajit: 'platino', k9y34qn: 'colonia', k1bjfhfu: 'pozione' };
export const codice = t => { let h = 0x811c9dc5; for (const c of t) { h ^= c.charCodeAt(0); h = Math.imul(h, 0x01000193); } const k = 'k' + (h >>> 0).toString(36); return FISSI[k] || k; };
