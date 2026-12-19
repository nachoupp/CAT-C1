import { useSyncExternalStore } from "react";
import { audioStatus, subscribeAudio, stopAll } from "../lib/audio";

/** Indicador global de l'àudio: qualsevol botó ▶ dona resposta visible (carregant / sonant) i es pot aturar. */
export function AudioIndicator() {
  const s = useSyncExternalStore(subscribeAudio, audioStatus, audioStatus);
  if (!s) return null;
  return (
    <button type="button" onClick={stopAll} aria-live="polite" aria-label={s.phase === "loading" ? "Carregant l'àudio. Toca per cancel·lar" : "Sonant. Toca per aturar"}
      className="pop fixed left-1/2 top-[calc(10px+env(safe-area-inset-top))] z-50 flex -translate-x-1/2 items-center gap-2 rounded-full bg-accent px-4 py-2 text-[14px] font-semibold text-white shadow-lg">
      {s.phase === "loading"
        ? <><span aria-hidden className="size-3.5 animate-spin rounded-full border-2 border-white/40 border-t-white" />Carregant l'àudio…</>
        : <><span aria-hidden className="flex h-3.5 items-end gap-0.5">{[0, 1, 2].map((i) => <span key={i} className="eq w-1 rounded-sm bg-white" style={{ animationDelay: `${i * 0.15}s` }} />)}</span>Sonant · toca per aturar</>}
    </button>
  );
}
