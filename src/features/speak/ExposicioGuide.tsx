import { useState } from "react";
import { Card } from "../../components/ui";
import { ORAL_STAGES } from "../../content/oralFrames";
import { playText } from "../../lib/audio";

/** Fases d'una exposició amb el seu pes en el temps total. */
export const EXPO_PARTS = [
  { id: "obrir", label: "Introducció", share: 0.15, ask: "Com presentes el tema? (una frase)" },
  { id: "desenvolupar", label: "Idea 1", share: 0.25, ask: "Idea, motiu i exemple" },
  { id: "desenvolupar", label: "Idea 2", share: 0.25, ask: "Idea, motiu i exemple" },
  { id: "matisar", label: "Contrast", share: 0.15, ask: "L'altra cara o una objecció" },
  { id: "tancar", label: "Conclusió", share: 0.2, ask: "Resum + idea final + agraïment" }
] as const;

/** Guió per fases abans de gravar i marcador de «ara toca…» mentre graves. */
export function ExposicioGuide({ minutes, seconds, recording }: { minutes: number; seconds: number; recording: boolean }) {
  const [notes, setNotes] = useState<string[]>(() => EXPO_PARTS.map(() => ""));
  const total = minutes * 60;
  let acc = 0;
  const bounds = EXPO_PARTS.map((p) => { const from = acc; acc += p.share * total; return { from, to: acc }; });
  const cur = recording ? Math.max(0, bounds.findIndex((b) => seconds < b.to)) : -1;
  const idx = recording && seconds >= total ? EXPO_PARTS.length - 1 : cur;
  return (
    <Card className="space-y-3 p-4">
      <div className="text-[15px] font-semibold">{recording ? "Ara toca" : "Guió de l'exposició"}{recording && idx >= 0 ? `: ${EXPO_PARTS[idx].label}` : ""}</div>
      {EXPO_PARTS.map((p, i) => {
        const st = ORAL_STAGES.find((s) => s.id === p.id)!;
        const active = i === idx;
        const secs = Math.round(p.share * total);
        return (
          <div key={i} className={`space-y-1.5 rounded-xl p-3 ${active ? "bg-accent/10 ring-1 ring-accent" : "bg-bg"}`}>
            <div className="flex items-center justify-between text-[14px]"><b>{i + 1}. {p.label}</b><span className="text-muted tabular">≈ {secs} s</span></div>
            {(!recording || active) && (
              <>
                {!recording && <input aria-label={`${p.label}: notes`} value={notes[i]} onChange={(e) => setNotes(notes.map((n, j) => (j === i ? e.target.value : n)))} placeholder={p.ask} className="w-full rounded-lg bg-card px-3 py-2 text-[14.5px]" />}
                {recording && notes[i] && <div className="text-[14.5px]">📝 {notes[i]}</div>}
                <div className="flex flex-wrap gap-1.5">
                  {st.openers.slice(0, active ? 3 : 4).map(([ca]) => <button key={ca} onClick={() => void playText(ca.replace(/…/g, ""))} className="rounded-full bg-card px-2.5 py-1 text-left text-[13px]">▶ {ca}</button>)}
                </div>
                <div className="flex flex-wrap gap-1">{st.connectors.map((c) => <span key={c} className="rounded-full bg-accent/10 px-2 py-0.5 text-[12.5px] font-semibold text-accent">{c}</span>)}</div>
              </>
            )}
          </div>
        );
      })}
    </Card>
  );
}
