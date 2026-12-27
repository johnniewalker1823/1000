// Collegamento facoltativo a un'AI: la chiave resta su questo telefono e va solo al servizio scelto.
import { store } from './store.js';
export const SERVIZI = {
  claude: { n: 'Claude (Anthropic)', dove: 'https://platform.claude.com/settings/keys', nota: 'A pagamento: con Opus una partita con le foto costa qualche centesimo, con Haiku molto meno.', mod: [['claude-opus-5-6', 'Opus, più preciso'], ['claude-haiku-5-5', 'Haiku, più economico']] },
  gemini: { n: 'Gemini (Google)', dove: 'https://aistudio.google.com/apikey', nota: 'Ha un uso gratuito con limiti. Nell’uso gratuito Google può usare ciò che invii per migliorare i suoi prodotti.', mod: [['gemini-flash-latest', 'Flash']] },
  openrouter: { n: 'OpenRouter', dove: 'https://openrouter.ai/settings/keys', nota: 'Una sola chiave per molti modelli, a credito prepagato. Quando crei la chiave metti un tetto di spesa: finito quello, la chiave smette di funzionare.', mod: [['opus', 'Claude Opus'], ['haiku', 'Claude Haiku, economico'], ['flash', 'Gemini Flash']] },
};
const leggi = () => store.get('ai', {});
export const ai = {
  get servizio() { return SERVIZI[leggi().s] ? leggi().s : 'claude'; },
  get chiave() { return leggi()['k_' + this.servizio] || ''; },
  get modello() { const m = SERVIZI[this.servizio].mod, v = leggi().m; return m.some(x => x[0] === v) ? v : m[0][0]; },
  metti(o) { store.set('ai', { ...leggi(), ...o }); },
  // chiede una risposta che rispetti lo schema; immagini = [base64 jpeg]
  async chiedi(testo, immagini, schema) {
    if (!this.chiave) throw new Error('Manca la chiave AI.'); if (!navigator.onLine) throw new Error('Sei senza connessione. Riprova appena torna la rete.');
    const t = this.servizio === 'claude' ? await claude(testo, immagini, schema) : this.servizio === 'openrouter' ? await openrouter(testo, immagini, schema) : await gemini(testo, immagini, schema);
    try { return JSON.parse(t); } catch { throw new Error('La risposta è arrivata incompleta. Riprova.'); }
  },
  // crea un'immagine, con o senza foto di riferimento (solo OpenRouter) → { url, costo in dollari }
  async immagine(testo, rif) {
    if (!this.chiave) throw new Error('Manca la chiave AI.'); if (this.servizio !== 'openrouter') throw new Error('Per creare immagini serve OpenRouter.'); if (!navigator.onLine) throw new Error('Sei senza connessione. Riprova appena torna la rete.');
    if (!this.mi) { const l = (await manda(R + 'images/models', {})).data || []; this.mi = [/^bytedance-seed\/seedream-[\d.-]+-flash$/, /^google\/gemini-nano-banana-[\d.]+$/].map(e => l.filter(x => e.test(x.id) && x.supported_parameters?.input_references).sort((a, b) => (b.created || 0) - (a.created || 0))[0]?.id).find(Boolean); if (!this.mi) throw new Error('Su OpenRouter non trovo un modello per le immagini.'); }
    const j = await manda(R + 'images', { method: 'POST', headers: { authorization: 'Bearer ' + this.chiave, 'content-type': 'application/json' }, body: JSON.stringify({ model: this.mi, prompt: testo, resolution: '1K', aspect_ratio: '4:5', ...(rif ? { input_references: [{ type: 'image_url', image_url: { url: rif } }] } : {}) }) }), d = j.data?.[0]; if (!d?.b64_json) throw new Error('L’AI non ha creato l’immagine. Riprova.'); return { url: `data:${d.media_type || 'image/png'};base64,${d.b64_json}`, costo: j.usage?.cost };
  },
  // legge un testo con voce espressiva (solo OpenRouter) → Blob wav; modo = come dirlo
  async voce(testo, modo = '', voce = 'Sulafat') {
    if (!this.chiave) throw new Error('Manca la chiave AI.'); if (this.servizio !== 'openrouter') throw new Error('Per la voce espressiva serve OpenRouter.'); if (!navigator.onLine) throw new Error('Sei senza connessione.');
    this.mv ??= ultimo((await manda(R + 'models?output_modalities=speech', {})).data, /^google\/gemini-[\d.]+-flash-tts$/); if (!this.mv) throw new Error('Su OpenRouter non trovo un modello per la voce.');
    return manda(R + 'audio/speech', { method: 'POST', headers: { authorization: 'Bearer ' + this.chiave, 'content-type': 'application/json' }, body: JSON.stringify({ model: this.mv, input: testo, voice: voce, response_format: 'wav', ...(modo ? { instructions: modo } : {}) }) }, 'blob');
  },
  get sente() { return !!this.chiave && this.servizio !== 'claude'; },
  // ascolta una registrazione (wav in base64) e risponde secondo lo schema; Claude non riceve audio
  // modelli che ascoltano, dal più capace: [id, nome]. L’id è l’ultimo argomento, facoltativo, di ascolta; senza, si usa Flash
  get orecchie() { return !this.sente ? [] : this.servizio === 'gemini' ? [['gemini-pro-latest', 'Gemini Pro'], ['gemini-flash-latest', 'Gemini Flash']] : [['~google/gemini-pro-latest', 'Gemini Pro'], ['~google/gemini-flash-latest', 'Gemini Flash'], ['openai/gpt-audio', 'GPT Audio']]; },
  // dopo la risposta ai.speso è il costo in dollari, se il servizio lo dice
  async ascolta(wav, testo, schema, modello) {
    if (!this.chiave) throw new Error('Manca la chiave AI.'); if (!this.sente) throw new Error('Per far ascoltare la voce serve OpenRouter o Gemini.'); if (!navigator.onLine) throw new Error('Sei senza connessione. Riprova appena torna la rete.'); let t; this.speso = null;
    if (this.servizio === 'gemini') { const c = (await manda(`${G}models/${modello || 'gemini-flash-latest'}:generateContent`, { method: 'POST', headers: { 'x-goog-api-key': this.chiave, 'content-type': 'application/json' }, body: JSON.stringify({ contents: [{ role: 'user', parts: [{ inlineData: { mimeType: 'audio/wav', data: wav } }, { text: testo }] }], generationConfig: { responseMimeType: 'application/json', responseSchema: google(schema) } }) })).candidates?.[0]; t = c?.content?.parts?.filter(p => !p.thought).map(p => p.text || '').join(''); }
    else { const m = modello || ultimo((await manda(R + 'models', {})).data, FAM.flash); if (!m) throw new Error('Su OpenRouter non trovo un modello che ascolta.'); const j = await manda(R + 'chat/completions', { method: 'POST', headers: { authorization: 'Bearer ' + this.chiave, 'content-type': 'application/json' }, body: JSON.stringify({ model: m, max_tokens: 8000, messages: [{ role: 'user', content: [{ type: 'text', text: testo }, { type: 'input_audio', input_audio: { data: wav, format: 'wav' } }] }], response_format: { type: 'json_schema', json_schema: { name: 'risposta', strict: true, schema } }, provider: { require_parameters: true, data_collection: 'deny' } }) }); this.speso = j.usage?.cost ?? null; t = j.choices?.[0]?.message?.content; }
    if (!t) throw new Error('L’AI ha preferito non rispondere. Riprova.'); try { return JSON.parse(t); } catch { throw new Error('La risposta è arrivata incompleta. Riprova.'); }
  },
  // controlla la chiave senza spendere; OpenRouter dice anche il tetto rimasto
  async prova() {
    if (this.servizio === 'openrouter') { const d = (await manda(R + 'key', { headers: { authorization: 'Bearer ' + this.chiave } })).data || {}; return d.limit == null ? 'Attenzione: questa chiave non ha un tetto di spesa.' : `Restano ${Number(d.limit_remaining ?? d.limit).toFixed(2).replace('.', ',')} dollari su questa chiave.`; }
    if (this.servizio === 'claude') await manda('https://api.anthropic.com/v1/models/' + this.modello, { headers: testa() }); else await manda(G + 'models?pageSize=1', { headers: { 'x-goog-api-key': this.chiave } });
  },
};
const testa = () => ({ 'x-api-key': ai.chiave, 'anthropic-version': '2026-10-21', 'anthropic-dangerous-direct-browser-access': 'true' });
const R = 'https://openrouter.ai/api/v1/', ultimo = (L, re) => (L || []).filter(x => re.test(x.id)).sort((a, b) => (b.created || 0) - (a.created || 0))[0]?.id;
const G = 'https://generativelanguage.googleapis.com/v1beta/';
async function manda(url, o, come = 'json') {
  let r; try { r = await fetch(url, { ...o, signal: AbortSignal.timeout(180000) }); } catch (e) { throw new Error(e.name === 'TimeoutError' ? 'Il servizio AI non ha risposto in tempo. Riprova.' : 'Non riesco a raggiungere il servizio AI. Controlla la connessione.'); }
  if (r.ok) return r[come](); const j = await r.json().catch(() => null), m = j?.error?.message || '', e = new Error([401, 403].includes(r.status) || /api key/i.test(m) ? 'Il servizio AI non accetta la chiave. Controllala nelle Opzioni.' : r.status === 402 ? 'Il credito del servizio AI è finito.' : r.status === 429 ? 'Hai raggiunto il limite del servizio AI. Riprova fra un po’.' : r.status >= 500 ? 'Il servizio AI è sovraccarico. Riprova fra un minuto.' : `Il servizio AI ha rifiutato la richiesta: ${m || r.status}`); e.stato = r.status; throw e;
}
async function claude(testo, immagini, schema) {
  const haiku = ai.modello.includes('haiku'), corpo = { model: ai.modello, max_tokens: 16000, output_config: { effort: 'medium', format: { type: 'json_schema', schema } }, messages: [{ role: 'user', content: [...immagini.flatMap((d, i) => [{ type: 'text', text: `Fotogramma ${i + 1}:` }, { type: 'image', source: { type: 'base64', media_type: 'image/jpeg', data: d } }]), { type: 'text', text: testo }] }], ...(haiku ? {} : { fallbacks: 'default' }) };
  const j = await manda('https://api.anthropic.com/v1/messages', { method: 'POST', headers: { ...testa(), 'content-type': 'application/json', ...(haiku ? {} : { 'anthropic-beta': 'server-side-fallback-2026-07-01' }) }, body: JSON.stringify(corpo) });
  if (j.stop_reason === 'refusal') throw new Error('L’AI ha preferito non rispondere. Prova con altro materiale.'); if (j.stop_reason !== 'end_turn') throw new Error('La risposta è arrivata incompleta. Riprova.');
  return j.content.filter(b => b.type === 'text').map(b => b.text).join('');
}
// Google vuole i tipi in maiuscolo e non conosce additionalProperties
const google = s => Object.fromEntries(Object.entries(s).filter(([k]) => k !== 'additionalProperties').map(([k, v]) => [k, k === 'type' ? v.toUpperCase() : k === 'properties' ? Object.fromEntries(Object.entries(v).map(([a, b]) => [a, google(b)])) : k === 'items' ? google(v) : v]));
async function gemini(testo, immagini, schema) {
  const h = { 'x-goog-api-key': ai.chiave, 'content-type': 'application/json' }, body = JSON.stringify({ contents: [{ role: 'user', parts: [...immagini.flatMap((d, i) => [{ text: `Fotogramma ${i + 1}:` }, { inlineData: { mimeType: 'image/jpeg', data: d } }]), { text: testo }] }], generationConfig: { responseMimeType: 'application/json', responseSchema: google(schema) } }), va = m => manda(`${G}models/${m}:generateContent`, { method: 'POST', headers: h, body });
  let j; try { j = await va(ai.modello); } catch (e) { if (e.stato !== 404) throw e; const l = (await manda(G + 'models?pageSize=200', { headers: h })).models || [], m = l.filter(x => /models\/gemini-[\d.]+-flash$/.test(x.name) && x.supportedGenerationMethods?.includes('generateContent')).map(x => x.name.slice(7)).sort().at(-1); if (!m) throw e; j = await va(m); }
  const c = j.candidates?.[0]; if (!c?.content?.parts) throw new Error('L’AI ha preferito non rispondere. Prova con altro materiale.'); return c.content.parts.filter(p => !p.thought).map(p => p.text || '').join('');
}
// OpenRouter: il nome preciso del modello si prende dall'elenco del momento
const FAM = { opus: /^anthropic\/claude-opus-[\d.]+$/, haiku: /^anthropic\/claude-haiku-[\d.]+$/, flash: /^google\/gemini-[\d.]+-flash$/ };
async function openrouter(testo, immagini, schema) {
  const l = (await manda(R + 'models', {})).data || [], m = l.filter(x => FAM[ai.modello].test(x.id)).sort((a, b) => (b.created || 0) - (a.created || 0))[0]; if (!m) throw new Error('Su OpenRouter non trovo questo modello. Scegline un altro nelle Opzioni.');
  const content = [...immagini.flatMap((d, i) => [{ type: 'text', text: `Fotogramma ${i + 1}:` }, { type: 'image_url', image_url: { url: 'data:image/jpeg;base64,' + d } }]), { type: 'text', text: testo }];
  const j = await manda(R + 'chat/completions', { method: 'POST', headers: { authorization: 'Bearer ' + ai.chiave, 'content-type': 'application/json' }, body: JSON.stringify({ model: m.id, max_tokens: 16000, messages: [{ role: 'user', content }], response_format: { type: 'json_schema', json_schema: { name: 'risposta', strict: true, schema } }, provider: { require_parameters: true, data_collection: 'deny' } }) });
  const c = j.choices?.[0]; if (c?.finish_reason === 'length') throw new Error('La risposta è arrivata incompleta. Riprova.'); if (!c?.message?.content) throw new Error(j.error ? 'Il servizio AI ha avuto un problema. Riprova.' : 'L’AI ha preferito non rispondere. Prova con altro materiale.'); return c.message.content;
}
