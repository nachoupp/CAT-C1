// Projecte Aina · Matxa + alVoCat al Space de Hugging Face (Gradio), sense servidor propi.
// Comprovat el 19/12/2026 a https://projecte-aina-matxa-alvocat-tts-ca.hf.space/gradio_api/info:
//   POST "/predict" { text: string, accent: "balear"|"central"|"nord-occidental"|"valencia",
//                     spk_name: string (balear: "quim" | "olga"), temperature: 0.1–0.8 (0.2),
//                     length_scale: 0.8–1.1 (0.89; més alt = més lent) } → [FileData d'àudio]
//   "/rs_change" { accent } → parlants d'aquell accent.
// Si el Space canvia, revisa la pestanya «Use via API» del Space i ajusta SPACE_VOICES i predict().
// Variables d'entorn (opcionals):
//   AINA_SPACE  = "projecte-aina/matxa-alvocat-tts-ca" (per defecte) · el teu duplicat ("usuari/nom") · "off" per desactivar-lo
//   HF_TOKEN    = token de lectura de Hugging Face (cal si el duplicat és privat; també evita límits anònims)
import { Client } from "@gradio/client";

export const DEFAULT_SPACE = "projecte-aina/matxa-alvocat-tts-ca";
/** Veu de l'app → [accent, parlant del Space]. Les balears estan comprovades a l'API; la resta segueix els parlants
 *  de Matxa (si el Space en canvia el nom, aquella veu fallarà i sonarà la reserva: comprova-ho a «/rs_change»). */
export const SPACE_VOICES = {
  olga: ["balear", "olga"], quim: ["balear", "quim"],
  elia: ["central", "elia"], grau: ["central", "grau"],
  emma: ["nord-occidental", "emma"], pere: ["nord-occidental", "pere"],
  gina: ["valencia", "gina"], lluc: ["valencia", "lluc"]
};

export const spaceEnabled = (env) => (env.AINA_SPACE ?? "").toLowerCase() !== "off";

let clientP = null;
function client(env) {
  // Es reaprofita mentre la funció de Vercel estigui calenta; si falla, es torna a connectar la propera vegada.
  clientP ??= Client.connect(env.AINA_SPACE || DEFAULT_SPACE, env.HF_TOKEN ? { hf_token: env.HF_TOKEN } : {})
    .catch((e) => { clientP = null; throw e; });
  return clientP;
}

const withTimeout = (p, ms, what) => Promise.race([
  p,
  new Promise((_, rej) => setTimeout(() => rej(new Error(`${what}: més de ${Math.round(ms / 1000)} s (el Space potser dorm)`)), ms))
]);

/** Genera l'àudio amb el Space. budgetMs: temps màxim abans de passar a la reserva. */
export async function ainaSpace(env, text, v, budgetMs) {
  const [accent, spk_name] = SPACE_VOICES[v] ?? SPACE_VOICES.olga;
  const job = (async () => {
    const c = await client(env);
    const r = await c.predict("/predict", { text, accent, spk_name, temperature: 0.2, length_scale: 0.89 });
    const f = Array.isArray(r?.data) ? r.data[0] : null;
    const url = typeof f === "string" ? f : f?.url;
    if (!url) throw new Error("aina-space: resposta sense àudio");
    const a = await fetch(url, env.HF_TOKEN ? { headers: { Authorization: `Bearer ${env.HF_TOKEN}` } } : {});
    if (!a.ok) throw new Error("aina-space fitxer " + a.status);
    const type = a.headers.get("content-type") || "";
    return { audio: Buffer.from(await a.arrayBuffer()), type: type.startsWith("audio") ? type : "audio/wav" };
  })();
  return withTimeout(job, budgetMs, "aina-space");
}

/** Ordre de proveïdors: la veu «eleven» posa ElevenLabs primer; qualsevol altra, Aina primer. La resta fan de reserva. */
export function providerOrder(list, v) {
  if (v !== "eleven" || !list.includes("elevenlabs")) return list;
  return ["elevenlabs", ...list.filter((p) => p !== "elevenlabs")];
}
