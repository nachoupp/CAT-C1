// Parla C1 · veu neuronal en català (/api/tts?t=text&v=veu&r=velocitat)
// Proveïdors, per ordre: Space d'Aina a Hugging Face (actiu per defecte, sense clau; vegeu _aina_space.js),
// servidor propi d'Aina, Azure i ElevenLabs. Si un falla o tarda, es prova el següent.
// Variables d'entorn:
//   AINA_TTS_URL (+ opcional AINA_TTS_TOKEN)                      → servidor propi projecteaina/tts-api (Matxa, gratuït, accent balear)
//   AZURE_SPEECH_KEY + AZURE_SPEECH_REGION (p. ex. westeurope)  → veus ca-ES-JoanaNeural, ca-ES-EnricNeural, ca-ES-AlbaNeural
//   ELEVENLABS_API_KEY (+ opcional ELEVENLABS_VOICE_ID)           → model eleven_v3 (admet català)
import { requireUser } from "./_auth.js";
import { spellNumbers } from "./_num.js";
import { ainaSpace, spaceEnabled, providerOrder } from "./_aina_space.js";

const VOICES = { joana: "ca-ES-JoanaNeural", enric: "ca-ES-EnricNeural", alba: "ca-ES-AlbaNeural" };
// Aina / Matxa: veu → codi d'accent
const AINA = { quim: "ca-ba", olga: "ca-ba", grau: "ca-es", elia: "ca-es", pere: "ca-nw", emma: "ca-nw", lluc: "ca-va", gina: "ca-va" };
const LISTS = {
  aina: [["olga", "Olga · balear"], ["quim", "Quim · balear"], ["elia", "Èlia · central"], ["grau", "Grau · central"]],
  space: [["olga", "Olga · balear"], ["quim", "Quim · balear"], ["elia", "Èlia · central"], ["grau", "Grau · central"],
    ["emma", "Emma · nord-occidental"], ["pere", "Pere · nord-occidental"], ["gina", "Gina · valencià"], ["lluc", "Lluc · valencià"]],
  azure: [["joana", "Joana"], ["enric", "Enric"], ["alba", "Alba"]],
  elevenlabs: [["eleven", "ElevenLabs"]]
};

function providers(env) {
  const p = [];
  if (spaceEnabled(env)) p.push("space");
  if (env.AINA_TTS_URL) p.push("aina");
  if (env.AZURE_SPEECH_KEY && env.AZURE_SPEECH_REGION) p.push("azure");
  if (env.ELEVENLABS_API_KEY) p.push("elevenlabs");
  return p;
}

async function aina(env, text, v) {
  const voice = AINA[v] ? v : "olga";
  const ctrl = new AbortController();
  const timer = setTimeout(() => ctrl.abort(), 45000); // un Space adormit pot trigar a despertar
  try {
    const r = await fetch(env.AINA_TTS_URL.replace(/\/$/, "") + "/api/tts", {
      method: "POST",
      signal: ctrl.signal,
      headers: { "Content-Type": "application/json", ...(env.AINA_TTS_TOKEN ? { Authorization: `Bearer ${env.AINA_TTS_TOKEN}` } : {}) },
      body: JSON.stringify({ voice, type: "text", text, language: AINA[voice] })
    });
    if (!r.ok) throw new Error("aina " + r.status);
    return { audio: Buffer.from(await r.arrayBuffer()), type: "audio/wav" };
  } finally { clearTimeout(timer); }
}
const esc = (s) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

export default async function handler(req, res) {
  if (req.method !== "GET") return res.status(405).end();
  if (!(await requireUser(req, process.env)).ok) return res.status(401).json({ error: "login" });
  const env = process.env;
  const list = providers(env);
  if (req.query.list) {
    const first = list[0] || null;
    const voices = first ? LISTS[first].map(([id, label]) => ({ id, label })) : [];
    // Amb Aina i ElevenLabs alhora, ElevenLabs també es pot triar com a veu principal.
    if (first !== "elevenlabs" && list.includes("elevenlabs")) voices.push({ id: "eleven", label: "ElevenLabs" });
    return res.status(200).json({ provider: first === "space" ? "aina" : first, voices });
  }
  // Desperta el Space (l'app ho demana en obrir-se): la primera frase després ja no s'haurà d'esperar.
  if (req.query.wake) {
    if (!list.includes("space")) return res.status(200).json({ ok: false, reason: "sense Space" });
    const t0 = Date.now();
    try { await ainaSpace(env, "Bon dia.", String(req.query.v || "olga"), 50000); return res.status(200).json({ ok: true, ms: Date.now() - t0 }); }
    catch (e) { return res.status(200).json({ ok: false, ms: Date.now() - t0, error: String(e.message || e) }); }
  }
  const text = spellNumbers(String(req.query.t || "").slice(0, 2500)).trim();
  if (!text) return res.status(400).json({ error: "text buit" });
  const rate = Math.max(0.6, Math.min(1.4, Number(req.query.r) || 1));
  if (!list.length) return res.status(404).json({ error: "Falta AINA_TTS_URL, AZURE_SPEECH_KEY o ELEVENLABS_API_KEY" });
  const v = String(req.query.v || "");
  const order = providerOrder(list, v);
  const errors = [];
  for (const p of order) {
    try {
      let out;
      // Si hi ha reserva, el Space té ~22 s; si és l'única veu, pot esperar que es desperti.
      if (p === "space") out = await ainaSpace(env, text, v, order.length > 1 ? 22000 : 50000);
      else if (p === "aina") out = await aina(env, text, v);
      else if (p === "azure") out = await azure(env, text, VOICES[v] || VOICES.joana, rate);
      else out = await eleven(env, text);
      res.setHeader("Content-Type", out.type);
      res.setHeader("X-Voice-Provider", p);
      if (errors.length) res.setHeader("X-Voice-Fallback", encodeURIComponent(errors.join("; ").slice(0, 200)));
      // Una veu de reserva no es desa a la memòria cau: la propera vegada es tornarà a provar la veu triada.
      res.setHeader("Cache-Control", errors.length ? "no-store" : "private, max-age=31536000, immutable");
      return res.status(200).send(out.audio);
    } catch (e) { errors.push(String(e.message || e)); }
  }
  return res.status(502).json({ error: errors.join("; ") });
}

async function azure(env, text, voice, rate) {
  const ssml = `<speak version="1.0" xml:lang="ca-ES"><voice name="${voice}"><prosody rate="${Math.round((rate - 1) * 100)}%">${esc(text)}</prosody></voice></speak>`;
  const r = await fetch(`https://${env.AZURE_SPEECH_REGION}.tts.speech.microsoft.com/cognitiveservices/v1`, {
    method: "POST",
    headers: { "Ocp-Apim-Subscription-Key": env.AZURE_SPEECH_KEY, "Content-Type": "application/ssml+xml", "X-Microsoft-OutputFormat": "audio-24khz-48kbitrate-mono-mp3", "User-Agent": "parla-c1" },
    body: ssml
  });
  if (!r.ok) throw new Error("azure " + r.status);
  return { audio: Buffer.from(await r.arrayBuffer()), type: "audio/mpeg" };
}

// Dies, mesos i estacions: la paraula sola es confon amb altres llengües; li donem la seqüència real com a context.
const SEQS = [
  ["Els dies de la setmana en català", ["dilluns", "dimarts", "dimecres", "dijous", "divendres", "dissabte", "diumenge"]],
  ["Els mesos de l'any en català", ["gener", "febrer", "març", "abril", "maig", "juny", "juliol", "agost", "setembre", "octubre", "novembre", "desembre"]],
  ["Les estacions de l'any en català", ["primavera", "estiu", "tardor", "hivern"]]
];
function seqCtx(t) {
  const w = t.toLowerCase().replace(/[.,!?]/g, "").replace(/^(el|la|l')\s*/, "").trim();
  for (const [head, list] of SEQS) {
    const i = list.indexOf(w);
    if (i < 0) continue;
    const before = list.slice(0, i);
    const after = list.slice(i + 1, i + 3);
    return { previous_text: `${head}: ${before.join(", ")}${before.length ? "," : ""}`.trim(), ...(after.length ? { next_text: after.join(", ") } : {}) };
  }
  return null;
}

// Models que admeten català: eleven_v4 i eleven_v3 (els multilingual/flash no).
async function eleven(env, text) {
  const id = env.ELEVENLABS_VOICE_ID || "JBFqnCBsd6RMkjVDRZzb";
  const models = env.ELEVENLABS_MODEL ? [env.ELEVENLABS_MODEL] : ["eleven_v4", "eleven_v3"];
  let last = 0;
  // Una paraula sola (set, nou, quatre…) pot ser detectada com a francès: hi afegim un context català que no es pronuncia.
  const spaced = text
    .replace(/[«»"“”]/g, "")
    .replace(/[–—]/g, ", ")
    .replace(/…/g, ".")
    .replace(/(\p{L})-(?=\p{L})/gu, "$1 ") // «trenta-quatre» → «trenta quatre»: el guionet confon la detecció d'idioma
    .replace(/\s+/g, " ")
    .trim();
  // Mateix text → mateixa llavor i veu estable: així una paraula no sona diferent cada vegada.
  let seed = 2166136261;
  for (const ch of spaced) seed = Math.imul(seed ^ ch.codePointAt(0), 16777619) >>> 0;
  const steady = { seed, voice_settings: { stability: 1.0, similarity_boost: 0.85, use_speaker_boost: true } };
  const short = spaced.split(/\s+/).length <= 3 && !/[.!?]$/.test(spaced);
  const say = short ? spaced + "." : spaced;
  for (const model_id of models) {
    const post = (extra) => fetch(`https://api.elevenlabs.io/v1/text-to-speech/${id}?output_format=mp3_44100_64`, {
      method: "POST",
      headers: { "xi-api-key": env.ELEVENLABS_API_KEY, "Content-Type": "application/json" },
      body: JSON.stringify({ text: say, model_id, language_code: "ca", ...extra })
    });
    const ctx = seqCtx(spaced) || (short ? { previous_text: "Els nombres en català: un, dos, tres, quatre, cinc, sis, set, vuit, nou, deu." } : {});
    let r = await post({ ...steady, ...ctx });
    if (!r.ok && r.status !== 401 && r.status !== 429) r = await post(ctx);
    if (!r.ok && short && r.status !== 401 && r.status !== 429) r = await post({});
    if (r.ok) return { audio: Buffer.from(await r.arrayBuffer()), type: "audio/mpeg" };
    last = r.status;
    if (r.status === 401 || r.status === 429) break; // clau o quota: no té sentit provar un altre model
  }
  throw new Error("elevenlabs " + last);
}
