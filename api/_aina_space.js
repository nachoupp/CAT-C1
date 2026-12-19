// Projecte Aina · Matxa + alVoCat al Space de Hugging Face (Gradio), sense servidor propi.
// Es fa servir l'API HTTP de Gradio directament (sense @gradio/client, que dins de Vercel pot fallar amb el streaming):
//   1) POST {space}/gradio_api/call/predict  { data: [text, accent, spk_name, temperature, length_scale] } → { event_id }
//   2) GET  {space}/gradio_api/call/predict/{event_id}  → flux SSE; l'esdeveniment «complete» porta [FileData {url, path}]
// Paràmetres comprovats el 19/12/2026 a /gradio_api/info:
//   text · accent: "balear"|"central"|"nord-occidental"|"valencia" · spk_name (balear: "quim"|"olga")
//   temperature 0.1–0.8 (0.2) · length_scale 0.8–1.1 (0.89; més alt = més lent)
// Si el Space canvia, revisa «Use via API» al Space i ajusta SPACE_VOICES i l'ordre de «data».
// Variables d'entorn (opcionals):
//   AINA_SPACE = "projecte-aina/matxa-alvocat-tts-ca" (per defecte) · el teu duplicat ("usuari/nom" o URL *.hf.space) · "off"
//   HF_TOKEN   = token de lectura de Hugging Face (cal si el duplicat és privat)

export const DEFAULT_SPACE = "projecte-aina/matxa-alvocat-tts-ca";
/** Veu de l'app → [accent, parlant del Space]. Les balears estan comprovades; la resta segueix els parlants de Matxa. */
export const SPACE_VOICES = {
  olga: ["balear", "olga"], quim: ["balear", "quim"],
  elia: ["central", "elia"], grau: ["central", "grau"],
  emma: ["nord-occidental", "emma"], pere: ["nord-occidental", "pere"],
  gina: ["valencia", "gina"], lluc: ["valencia", "lluc"]
};

export const spaceEnabled = (env) => (env.AINA_SPACE ?? "").toLowerCase() !== "off";

/** «usuari/nom» → https://usuari-nom.hf.space (també accepta una URL sencera). */
export function spaceUrl(env) {
  const s = (env.AINA_SPACE || DEFAULT_SPACE).trim();
  if (/^https?:\/\//.test(s)) return s.replace(/\/$/, "");
  return `https://${s.toLowerCase().replace(/[/_.]/g, "-")}.hf.space`;
}

/** Extreu el resultat de l'esdeveniment «complete» d'un flux SSE de Gradio (o l'error). */
export function parseSse(body) {
  let event = "", result = null, error = null;
  for (const line of body.split(/\r?\n/)) {
    if (line.startsWith("event:")) event = line.slice(6).trim();
    else if (line.startsWith("data:")) {
      const raw = line.slice(5).trim();
      if (event === "complete") { try { result = JSON.parse(raw); } catch { /* ignora */ } }
      else if (event === "error") error = raw && raw !== "null" ? raw : "error del Space";
    }
  }
  if (result) return result;
  throw new Error("aina-space: " + (error || "sense resultat"));
}

/** Genera l'àudio amb el Space. budgetMs: temps màxim abans de passar a la reserva. */
export async function ainaSpace(env, text, v, budgetMs) {
  const [accent, spk] = SPACE_VOICES[v] ?? SPACE_VOICES.olga;
  const base = spaceUrl(env);
  const auth = env.HF_TOKEN ? { Authorization: `Bearer ${env.HF_TOKEN}` } : {};
  const ctrl = new AbortController();
  const timer = setTimeout(() => ctrl.abort(), budgetMs);
  try {
    const start = await fetch(`${base}/gradio_api/call/predict`, {
      method: "POST", signal: ctrl.signal,
      headers: { "Content-Type": "application/json", ...auth },
      body: JSON.stringify({ data: [text, accent, spk, 0.2, 0.89] })
    });
    if (!start.ok) throw new Error(`aina-space ${start.status} ${(await start.text()).slice(0, 120)}`);
    const { event_id } = await start.json();
    if (!event_id) throw new Error("aina-space: sense event_id");
    const sse = await fetch(`${base}/gradio_api/call/predict/${event_id}`, { signal: ctrl.signal, headers: auth });
    if (!sse.ok) throw new Error("aina-space resultat " + sse.status);
    const data = parseSse(await sse.text());
    const f = Array.isArray(data) ? data[0] : data;
    const url = typeof f === "string" ? f : f?.url || (f?.path ? `${base}/gradio_api/file=${f.path}` : null);
    if (!url) throw new Error("aina-space: resposta sense àudio");
    const a = await fetch(url, { signal: ctrl.signal, headers: auth });
    if (!a.ok) throw new Error("aina-space fitxer " + a.status);
    const type = a.headers.get("content-type") || "";
    return { audio: Buffer.from(await a.arrayBuffer()), type: type.startsWith("audio") ? type : "audio/wav" };
  } catch (e) {
    if (e?.name === "AbortError") throw new Error(`aina-space: més de ${Math.round(budgetMs / 1000)} s (el Space potser dorm)`);
    throw e;
  } finally { clearTimeout(timer); }
}

/** Ordre de proveïdors: la veu «eleven» posa ElevenLabs primer; qualsevol altra, Aina primer. La resta fan de reserva. */
export function providerOrder(list, v) {
  if (v !== "eleven" || !list.includes("elevenlabs")) return list;
  return ["elevenlabs", ...list.filter((p) => p !== "elevenlabs")];
}
