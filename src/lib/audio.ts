/**
 * Àudio en català: primer la veu neuronal del servidor (/api/tts: Aina/Matxa al Space de Hugging Face, Azure o ElevenLabs);
 * si no està configurada, la veu del dispositiu.
 */
import { accessToken } from "./supabase";
import { getState } from "./store";
import { speak as deviceSpeak, stopSpeaking } from "./speech";
import { toast } from "./toast";

const cache = new Map<string, string>();
let neuralOff = false;
let current: HTMLAudioElement | null = null;

/** Estat de la reproducció (per mostrar «carregant» i «sonant» als botons ▶). */
export type AudioStatus = { text: string; phase: "loading" | "playing" } | null;
let status: AudioStatus = null;
const subs = new Set<() => void>();
const setStatus = (s: AudioStatus) => { status = s; subs.forEach((f) => f()); };
export const audioStatus = (): AudioStatus => status;
export const subscribeAudio = (f: () => void) => { subs.add(f); return () => { subs.delete(f); }; };

export const VOICES = [
  { id: "joana", label: "Joana" },
  { id: "enric", label: "Enric" },
  { id: "alba", label: "Alba" }
] as const;

export type Voice = { id: string; label: string };
export type VoiceInfo = { provider: string | null; voices: Voice[] };
let voicesP: Promise<VoiceInfo> | null = null;

/** Veus que ofereix el servidor (depèn del proveïdor configurat a Vercel). */
export function serverVoices(): Promise<VoiceInfo> {
  voicesP ??= (async () => {
    try {
      const token = await accessToken();
      const r = await fetch("/api/tts?list=1", { headers: token ? { Authorization: `Bearer ${token}` } : {} });
      if (!r.ok) return { provider: null, voices: [] };
      return (await r.json()) as VoiceInfo;
    } catch { return { provider: null, voices: [] }; }
  })();
  return voicesP;
}

/** Desperta el Space d'Aina en obrir l'app (un Space gratuït s'adorm si no s'usa). Una vegada per sessió, en segon pla. */
let woke = false;
export function warmVoice(): void {
  if (woke) return;
  woke = true;
  void (async () => {
    const info = await serverVoices();
    if (info.provider !== "aina" || ["eleven", "device"].includes(getState().settings.voice ?? "")) return;
    try {
      const token = await accessToken();
      await fetch("/api/tts?wake=1", { headers: token ? { Authorization: `Bearer ${token}` } : {} });
    } catch { /* només és un escalfament */ }
  })();
}

let warnedSlow = false, warnedFallback = false;
/** Després d'una reserva, 90 s amb ElevenLabs perquè cada frase no esperi el Space; llavors es torna a provar Aina. */
let ainaPauseUntil = 0;

/** L'alumna ha triat la veu del dispositiu (Jo → Ajustos → Veu). */
const useDevice = (): boolean => getState().settings.voice === "device";

/** El servidor no té veu neuronal configurada (només llavors es fa servir la del dispositiu). */
export const neuralMissing = (): boolean => neuralOff;

// Cua: com a màxim 2 peticions alhora, perquè ElevenLabs rebutja les ràfegues (llistes amb molts àudios).
let active = 0;
const waiting: (() => void)[] = [];
async function slot<T>(fn: () => Promise<T>): Promise<T> {
  if (active >= 2) await new Promise<void>((r) => waiting.push(r));
  active++;
  try { return await fn(); } finally { active--; waiting.shift()?.(); }
}
const sleep = (ms: number) => new Promise((r) => setTimeout(r, ms));

/** URL d'àudio neuronal per a un text, o null si falla (neuralMissing() diu si és que no hi ha servidor de veu). */
export async function neuralUrl(text: string, rate = 1): Promise<string | null> {
  if (neuralOff || useDevice()) return null;
  const chosen = getState().settings.voice ?? "";
  const voice = chosen !== "eleven" && Date.now() < ainaPauseUntil ? "eleven" : chosen;
  const key = `${voice}|${rate}|${text}`;
  const hit = cache.get(key);
  if (hit) return hit;
  return slot(async () => {
    for (let i = 0; i < 3; i++) {
      try {
        const token = await accessToken();
        // Si tarda, és que el Space d'Aina s'està despertant: ho diem una vegada.
        const slow = setTimeout(() => { if (!warnedSlow && voice !== "eleven") { warnedSlow = true; toast("La veu d'Aina s'està despertant… (pot tardar uns segons)"); } }, 5000);
        const r = await fetch(`/api/tts?c=4&v=${voice}&r=${rate}&t=${encodeURIComponent(text)}`, { headers: token ? { Authorization: `Bearer ${token}` } : {} }).finally(() => clearTimeout(slow));
        if (r.headers.get("x-voice-fallback") && voice !== "eleven") ainaPauseUntil = Date.now() + 90000;
        if (r.headers.get("x-voice-fallback") && !warnedFallback) { warnedFallback = true; toast(`Aina no ha respost a temps: ara sona ${r.headers.get("x-voice-provider") === "elevenlabs" ? "ElevenLabs" : "la veu de reserva"}.`); }
        if (r.status === 404) { neuralOff = true; return null; }
        if (r.ok && (r.headers.get("content-type") ?? "").includes("audio")) {
          const url = URL.createObjectURL(await r.blob());
          if (!r.headers.get("x-voice-fallback")) cache.set(key, url);
          return url;
        }
        if (r.status === 401 || r.status === 400) return null;
      } catch { /* xarxa: es reintenta */ }
      await sleep(900 * (i + 1));
    }
    return null;
  });
}

export function stopAll(): void {
  current?.pause(); current = null; stopSpeaking(); setStatus(null);
}

/** Reprodueix un text. Retorna quina veu s'ha fet servir. */
export async function playText(text: string): Promise<"neural" | "device" | "none"> {
  stopAll();
  setStatus({ text, phase: "loading" });
  const url = await neuralUrl(text);
  if (status?.text !== text) return "none"; // l'usuari ha aturat o n'ha triat un altre mentre carregava
  if (url) {
    const a = new Audio(url);
    current = a;
    a.playbackRate = getState().settings.rate ?? 1;
    const end = () => { if (current === a) { current = null; setStatus(null); } };
    a.onended = end; a.onpause = end; a.onerror = end;
    await a.play().then(() => { if (current === a) setStatus({ text, phase: "playing" }); }).catch(end);
    return "neural";
  }
  if (!neuralOff && !useDevice()) { setStatus(null); toast("La veu no ha respost. Torna-ho a provar."); return "none"; }
  const ok = deviceSpeak(text);
  if (ok) { setStatus({ text, phase: "playing" }); setTimeout(() => { if (status?.text === text) setStatus(null); }, Math.max(2500, text.length * 75)); } else setStatus(null);
  return ok ? "device" : "none";
}

/** Diu un text i espera que acabi (per a converses). Si la veu neuronal falla, ho avisa en lloc de canviar de veu. */
export async function speakAndWait(text: string): Promise<void> {
  stopAll();
  setStatus({ text, phase: "loading" });
  const url = await neuralUrl(text);
  if (url && status?.text === text) {
    const a = new Audio(url);
    current = a;
    a.playbackRate = getState().settings.rate ?? 1;
    await new Promise<void>((done) => {
      a.onended = () => done();
      a.onpause = () => done();
      a.onerror = () => done();
      a.play().then(() => { if (current === a) setStatus({ text, phase: "playing" }); }).catch(() => done());
    });
    if (current === a) { current = null; setStatus(null); }
    return;
  }
  if (url) return; // aturat mentre carregava
  setStatus(null);
  if (!neuralOff && !useDevice()) { toast("La veu no ha respost. Pots llegir la resposta al text."); return; }
  if (deviceSpeak(text)) await sleep(Math.max(2000, text.length * 70));
}
