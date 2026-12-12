import { useSyncExternalStore } from "react";
import { audioStatus, subscribeAudio, playText, stopAll } from "../lib/audio";

/** Fase de reproducció d'un text concret: "idle", "loading" o "playing". */
export function useAudioPhase(text: string): "idle" | "loading" | "playing" {
  const s = useSyncExternalStore(subscribeAudio, audioStatus, audioStatus);
  return s && s.text === text ? s.phase : "idle";
}

/** Botó d'escoltar amb estat visible: ▶ (llest), … (carregant) i ■ (sonant; torna a prémer per aturar). */
export function SpeakButton({ text, label, size = "size-8", className = "" }: { text: string; label?: string; size?: string; className?: string }) {
  const phase = useAudioPhase(text);
  return (
    <button type="button" aria-label={phase === "idle" ? (label ?? `Escolta: ${text}`) : "Atura"} aria-pressed={phase !== "idle"}
      onClick={(e) => { e.stopPropagation(); if (phase === "idle") void playText(text); else stopAll(); }}
      className={`grid ${size} flex-none place-items-center rounded-full text-[13px] transition-colors ${phase === "idle" ? "bg-accent/10 text-accent" : "bg-accent text-white"} ${phase === "loading" ? "animate-pulse" : ""} ${className}`}>
      {phase === "idle" ? "▶" : phase === "loading" ? "…" : "■"}
    </button>
  );
}
