// Collegamento facoltativo a un'AI: la chiave resta su questo telefono e va solo al servizio scelto.
import { store } from './store.js';
export const SERVIZI = {
  claude: { n: 'Claude (Anthropic)', dove: 'https://platform.claude.com/settings/keys', nota: 'A pagamento: con Opus una partita con le foto costa qualche centesimo, con Haiku molto meno.', mod: [['claude-opus-5-6', 'Opus, più preciso'], ['claude-haiku-5-5', 'Haiku, più economico']] },
  gemini: { n: 'Gemini (Google)', dove: 'https://aistudio.google.com/apikey', nota: 'Ha un uso gratuito con limiti. Nell’uso gratuito Google può usare ciò che invii per migliorare i suoi prodotti.', mod: [['gemini-flash-latest', 'Flash']] },
  openrouter: { n: 'OpenRouter', dove: 'https://openrouter.ai/settings/keys', nota: 'Una sola chiave per molti modelli, a credito prepagato. Quando crei la chiave metti un tetto di spesa: finito quello, la chiave smette di funzionare.', mod: [['opus', 'Claude Opus'], ['haiku', 'Claude Haiku, economico'], ['flash', 'Gemini Flash']] },
};
// ogni lavoro ha il suo servizio e il suo modello: chi scrive bene non è detto che ascolti o disegni. mod: { servizio: [[modello, nome]] }, il primo è quello di partenza
const TESTI = Object.fromEntries(Object.entries(SERVIZI).map(([k, x]) => [k, x.mod]));
export const LAVORI = {
  testi: { n: 'Scrivere e giudicare testi', d: 'Storie nuove, domande, definizioni, risposte da valutare.', mod: TESTI },
  foto: { n: 'Guardare foto e disegni', d: 'Domande sulle tue foto, disegni da indovinare, pagine di ricettari.', mod: TESTI },
  ascolto: { n: 'Ascoltare la tua voce', d: 'Dizione e recitazione. Nel banco di prova di Dizione puoi comunque chiedere a tutti i modelli del servizio scelto.', mod: { gemini: [['gemini-pro-latest', 'Gemini Pro'], ['gemini-flash-latest', 'Gemini Flash, economico']], openrouter: [['~google/gemini-pro-latest', 'Gemini Pro'], ['~google/gemini-flash-latest', 'Gemini Flash, economico'], ['openai/gpt-audio', 'GPT Audio']] }, no: 'Claude non riceve l’audio.' },
  immagini: { n: 'Creare immagini', d: 'Volti, disegni da ricordare, figure dei rebus.', mod: { openrouter: [['seedream', 'Seedream, economico'], ['banana', 'Nano Banana, più caro']] }, no: 'Claude non crea immagini.' },
  voce: { n: 'Leggere ad alta voce', d: 'Una voce espressiva al posto di quella del telefono, dove il gioco lo prevede.', mod: { openrouter: [['tts', 'Gemini, voce']] }, no: 'Claude non ha una voce.' },
};
const leggi = () => store.get('ai', {});
export const ai = {
  // servizio, modello e chiave per un lavoro. Se non è stato scelto vale il vecchio servizio unico, se quel lavoro lo sa fare; altrimenti il primo che lo sa fare e ha già una chiave
  per(l) { const D = leggi(), M = LAVORI[l].mod, S = Object.keys(M), v = D.fn?.[l], ha = k => !!D['k_' + k], s = S.includes(v?.s) ? v.s : S.includes(D.s) && (ha(D.s) || l === 'testi') ? D.s : S.find(ha) || (S.includes(D.s) ? D.s : S[0]), vuole = v?.m?.[s] ?? D.m; return { s, m: M[s].some(x => x[0] === vuole) ? vuole : M[s][0][0], k: D['k_' + s] || '' }; },
  scegli(l, s, m) { const D = leggi(), v = D.fn?.[l] || {}, x = { s, m: { ...v.m, ...(m ? { [s]: m } : {}) } }; this.metti({ fn: { ...D.fn, [l]: x } }); },
  puo(l) { return !!this.per(l).k; }, haChiave(s) { return !!leggi()['k_' + s]; }, nome(l) { return SERVIZI[this.per(l).s].n; },
  // perché un lavoro non si può fare, o ''
  manca(l) { return this.puo(l) ? '' : `Per ${LAVORI[l].n.toLowerCase()} serve una chiave di ${Object.keys(LAVORI[l].mod).map(k => ({ claude: 'Claude', gemini: 'Gemini', openrouter: 'OpenRouter' })[k]).join(' o ')}: si mette nelle Opzioni dell’app, «Intelligenza artificiale».`; },
  get chiave() { return this.per('testi').k; }, // c'è di che scrivere testi
  metti(o) { store.set('ai', { ...leggi(), ...o }); },
  // chiede una risposta che rispetti lo schema; immagini = [base64 jpeg]
  async chiedi(testo, immagini, schema) {
    const l = immagini?.length ? 'foto' : 'testi', q = pronto(l), t = await ({ claude, openrouter, gemini })[q.s](q, testo, immagini || [], schema);
    try { return JSON.parse(t); } catch { throw new Error('La risposta è arrivata incompleta. Riprova.'); }
  },
  // crea un'immagine, con o senza foto di riferimento (solo OpenRouter) → { url, costo in dollari }
  async immagine(testo, rif) {
    const q = pronto('immagini'); this.mi = await this.modelloImmagini(q.m, true);
    const j = await manda(R + 'images', { method: 'POST', headers: { authorization: 'Bearer ' + q.k, 'content-type': 'application/json' }, body: JSON.stringify({ model: this.mi, prompt: testo, resolution: '1K', aspect_ratio: '4:5', ...(rif ? { input_references: [{ type: 'image_url', image_url: { url: rif } }] } : {}) }) }), d = j.data?.[0]; if (!d?.b64_json) throw new Error('L’AI non ha creato l’immagine. Riprova.'); return { url: `data:${d.media_type || 'image/png'};base64,${d.b64_json}`, costo: j.usage?.cost };
  },
  // il nome preciso si prende dall'elenco del momento
  async modelloImmagini(m, rif) { const l = (this.elenco ||= (await manda(R + 'images/models', {})).data || []).filter(x => !rif || x.supported_parameters?.input_references), A = { seedream: /^bytedance-seed\/seedream-[\d.-]+-flash$/, banana: /^google\/gemini-nano-banana-[\d.]+$/ }, id = [A[m], A.seedream, A.banana].map(e => ultimo(l, e)).find(Boolean); if (!id) throw new Error('Su OpenRouter non trovo un modello per le immagini.'); return id; },
  // legge un testo con voce espressiva (solo OpenRouter) → Blob wav; modo = come dirlo
  async voce(testo, modo = '', voce = 'Sulafat') {
    const q = pronto('voce');
    this.mv ??= ultimo((await manda(R + 'models?output_modalities=speech', {})).data, /^google\/gemini-[\d.]+-flash-tts$/); if (!this.mv) throw new Error('Su OpenRouter non trovo un modello per la voce.');
    return manda(R + 'audio/speech', { method: 'POST', headers: { authorization: 'Bearer ' + q.k, 'content-type': 'application/json' }, body: JSON.stringify({ model: this.mv, input: testo, voice: voce, response_format: 'wav', ...(modo ? { instructions: modo } : {}) }) }, 'blob');
  },
  get avvisoCosto() { return this.per('immagini').m === 'banana' ? ' La stima vale per Seedream: con Nano Banana, che hai scelto nelle Opzioni, costa di più.' : ''; },
  get sente() { return this.puo('ascolto'); },
  // ascolta una registrazione (wav in base64) e risponde secondo lo schema; Claude non riceve audio
  // modelli che ascoltano, dal più capace: [id, nome]. L’id è l’ultimo argomento, facoltativo, di ascolta; senza, si usa quello scelto nelle Opzioni
  get orecchie() { return !this.sente ? [] : LAVORI.ascolto.mod[this.per('ascolto').s].map(([k, n]) => [k, n.split(',')[0]]); },
  // dopo la risposta ai.speso è il costo in dollari, se il servizio lo dice
  async ascolta(wav, testo, schema, modello) {
    const q = pronto('ascolto'); let t; this.speso = null; modello ||= q.m;
    if (q.s === 'gemini') { const c = (await manda(`${G}models/${modello}:generateContent`, { method: 'POST', headers: { 'x-goog-api-key': q.k, 'content-type': 'application/json' }, body: JSON.stringify({ contents: [{ role: 'user', parts: [{ inlineData: { mimeType: 'audio/wav', data: wav } }, { text: testo }] }], generationConfig: { responseMimeType: 'application/json', responseSchema: google(schema) } }) })).candidates?.[0]; t = c?.content?.parts?.filter(p => !p.thought).map(p => p.text || '').join(''); }
    else { const m = modello, j = await manda(R + 'chat/completions', { method: 'POST', headers: { authorization: 'Bearer ' + q.k, 'content-type': 'application/json' }, body: JSON.stringify({ model: m, max_tokens: 8000, messages: [{ role: 'user', content: [{ type: 'text', text: testo }, { type: 'input_audio', input_audio: { data: wav, format: 'wav' } }] }], response_format: { type: 'json_schema', json_schema: { name: 'risposta', strict: true, schema } }, provider: { require_parameters: true, data_collection: 'deny' } }) }); this.speso = j.usage?.cost ?? null; t = j.choices?.[0]?.message?.content; }
    if (!t) throw new Error('L’AI ha preferito non rispondere. Riprova.'); try { return JSON.parse(t); } catch { throw new Error('La risposta è arrivata incompleta. Riprova.'); }
  },
  // controlla la chiave di un servizio senza spendere; OpenRouter dice anche il tetto rimasto
  async prova(s) {
    const k = leggi()['k_' + s]; if (s === 'openrouter') { const d = (await manda(R + 'key', { headers: { authorization: 'Bearer ' + k } })).data || {}; return d.limit == null ? 'Attenzione: questa chiave non ha un tetto di spesa.' : `Restano ${Number(d.limit_remaining ?? d.limit).toFixed(2).replace('.', ',')} dollari su questa chiave.`; }
    if (s === 'claude') await manda('https://api.anthropic.com/v1/models/' + SERVIZI.claude.mod[0][0], { headers: testa(k) }); else await manda(G + 'models?pageSize=1', { headers: { 'x-goog-api-key': k } });
  },
};
const pronto = l => { const m = ai.manca(l); if (m) throw new Error(m); if (!navigator.onLine) throw new Error('Sei senza connessione. Riprova appena torna la rete.'); return ai.per(l); };
const testa = k => ({ 'x-api-key': k, 'anthropic-version': '2026-10-21', 'anthropic-dangerous-direct-browser-access': 'true' });
const R = 'https://openrouter.ai/api/v1/', ultimo = (L, re) => (L || []).filter(x => re.test(x.id)).sort((a, b) => (b.created || 0) - (a.created || 0))[0]?.id;
const G = 'https://generativelanguage.googleapis.com/v1beta/';
async function manda(url, o, come = 'json') {
  let r; try { r = await fetch(url, { ...o, signal: AbortSignal.timeout(180000) }); } catch (e) { throw new Error(e.name === 'TimeoutError' ? 'Il servizio AI non ha risposto in tempo. Riprova.' : 'Non riesco a raggiungere il servizio AI. Controlla la connessione.'); }
  if (r.ok) return r[come](); const j = await r.json().catch(() => null), m = j?.error?.message || '', e = new Error([401, 403].includes(r.status) || /api key/i.test(m) ? 'Il servizio AI non accetta la chiave. Controllala nelle Opzioni.' : r.status === 402 ? 'Il credito del servizio AI è finito.' : r.status === 429 ? 'Hai raggiunto il limite del servizio AI. Riprova fra un po’.' : r.status >= 500 ? 'Il servizio AI è sovraccarico. Riprova fra un minuto.' : `Il servizio AI ha rifiutato la richiesta: ${m || r.status}`); e.stato = r.status; throw e;
}
async function claude(q, testo, immagini, schema) {
  const haiku = q.m.includes('haiku'), corpo = { model: q.m, max_tokens: 16000, output_config: { effort: 'medium', format: { type: 'json_schema', schema } }, messages: [{ role: 'user', content: [...immagini.flatMap((d, i) => [{ type: 'text', text: `Fotogramma ${i + 1}:` }, { type: 'image', source: { type: 'base64', media_type: 'image/jpeg', data: d } }]), { type: 'text', text: testo }] }], ...(haiku ? {} : { fallbacks: 'default' }) };
  const j = await manda('https://api.anthropic.com/v1/messages', { method: 'POST', headers: { ...testa(q.k), 'content-type': 'application/json', ...(haiku ? {} : { 'anthropic-beta': 'server-side-fallback-2026-07-01' }) }, body: JSON.stringify(corpo) });
  if (j.stop_reason === 'refusal') throw new Error('L’AI ha preferito non rispondere. Prova con altro materiale.'); if (j.stop_reason !== 'end_turn') throw new Error('La risposta è arrivata incompleta. Riprova.');
  return j.content.filter(b => b.type === 'text').map(b => b.text).join('');
}
// Google vuole i tipi in maiuscolo e non conosce additionalProperties
const google = s => Object.fromEntries(Object.entries(s).filter(([k]) => k !== 'additionalProperties').map(([k, v]) => [k, k === 'type' ? v.toUpperCase() : k === 'properties' ? Object.fromEntries(Object.entries(v).map(([a, b]) => [a, google(b)])) : k === 'items' ? google(v) : v]));
async function gemini(q, testo, immagini, schema) {
  const h = { 'x-goog-api-key': q.k, 'content-type': 'application/json' }, body = JSON.stringify({ contents: [{ role: 'user', parts: [...immagini.flatMap((d, i) => [{ text: `Fotogramma ${i + 1}:` }, { inlineData: { mimeType: 'image/jpeg', data: d } }]), { text: testo }] }], generationConfig: { responseMimeType: 'application/json', responseSchema: google(schema) } }), va = m => manda(`${G}models/${m}:generateContent`, { method: 'POST', headers: h, body });
  let j; try { j = await va(q.m); } catch (e) { if (e.stato !== 404) throw e; const l = (await manda(G + 'models?pageSize=200', { headers: h })).models || [], m = l.filter(x => /models\/gemini-[\d.]+-flash$/.test(x.name) && x.supportedGenerationMethods?.includes('generateContent')).map(x => x.name.slice(7)).sort().at(-1); if (!m) throw e; j = await va(m); }
  const c = j.candidates?.[0]; if (!c?.content?.parts) throw new Error('L’AI ha preferito non rispondere. Prova con altro materiale.'); return c.content.parts.filter(p => !p.thought).map(p => p.text || '').join('');
}
// OpenRouter: il nome preciso del modello si prende dall'elenco del momento
const FAM = { opus: /^anthropic\/claude-opus-[\d.]+$/, haiku: /^anthropic\/claude-haiku-[\d.]+$/, flash: /^google\/gemini-[\d.]+-flash$/ };
async function openrouter(q, testo, immagini, schema) {
  const l = (await manda(R + 'models', {})).data || [], m = l.filter(x => FAM[q.m].test(x.id)).sort((a, b) => (b.created || 0) - (a.created || 0))[0]; if (!m) throw new Error('Su OpenRouter non trovo questo modello. Scegline un altro nelle Opzioni.');
  const content = [...immagini.flatMap((d, i) => [{ type: 'text', text: `Fotogramma ${i + 1}:` }, { type: 'image_url', image_url: { url: 'data:image/jpeg;base64,' + d } }]), { type: 'text', text: testo }];
  const j = await manda(R + 'chat/completions', { method: 'POST', headers: { authorization: 'Bearer ' + q.k, 'content-type': 'application/json' }, body: JSON.stringify({ model: m.id, max_tokens: 16000, messages: [{ role: 'user', content }], response_format: { type: 'json_schema', json_schema: { name: 'risposta', strict: true, schema } }, provider: { require_parameters: true, data_collection: 'deny' } }) });
  const c = j.choices?.[0]; if (c?.finish_reason === 'length') throw new Error('La risposta è arrivata incompleta. Riprova.'); if (!c?.message?.content) throw new Error(j.error ? 'Il servizio AI ha avuto un problema. Riprova.' : 'L’AI ha preferito non rispondere. Prova con altro materiale.'); return c.message.content;
}
