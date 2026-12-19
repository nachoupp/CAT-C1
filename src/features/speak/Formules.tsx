import { useState } from "react";
import { Page, Card } from "../../components/ui";
import { ORAL_BANKS, ORAL_STAGES } from "../../content/oralFrames";
import { playText } from "../../lib/audio";

/** Pantalla de consulta: totes les maneres de començar, connectar, matisar i tancar, amb àudio. */
export default function Formules() {
  const [id, setId] = useState<string>("fases");
  const bank = ORAL_BANKS.find((b) => b.id === id);
  const row = (ca: string, es: string) => (
    <button key={ca} onClick={() => void playText(ca.replace(/…/g, ""))} className="block w-full px-4 py-2.5 text-left">
      <span className="text-[15.5px] font-medium">▶ {ca}</span>
      <span className="block text-[13px] text-muted">{es}</span>
    </button>
  );
  return (
    <Page title="Fórmules per parlar" subtitle="Maneres de començar, argumentar, contrastar i tancar. Toca per escoltar." back={{ to: "practica", label: "Practica" }}>
      <div className="mb-3 flex flex-wrap gap-1.5">
        {[{ id: "fases", label: "Estructura" }, ...ORAL_BANKS.map((b) => ({ id: b.id, label: b.label }))].map((b) => (
          <button key={b.id} onClick={() => setId(b.id)} className={`rounded-full px-3 py-1 text-[13px] font-medium ${b.id === id ? "bg-accent text-white" : "bg-line text-muted"}`}>{b.label}</button>
        ))}
      </div>
      {id === "fases" ? (
        <div className="space-y-3">
          {ORAL_STAGES.map((s) => (
            <Card key={s.id} className="divide-y divide-line">
              <div className="px-4 py-3"><div className="text-[15px] font-semibold">{s.label}</div><div className="text-[13.5px] text-muted">{s.hint}</div></div>
              {s.openers.map(([ca, es]) => row(ca, es))}
              <div className="flex flex-wrap gap-1.5 px-4 py-3">{s.connectors.map((c) => <button key={c} onClick={() => void playText(c)} className="rounded-full bg-accent/10 px-2.5 py-0.5 text-[13px] font-semibold text-accent">{c}</button>)}</div>
            </Card>
          ))}
        </div>
      ) : bank && (
        <Card className="divide-y divide-line">
          {bank.note && <div className="px-4 py-2.5 text-[13.5px] text-muted">{bank.note}</div>}
          {bank.items.map(([ca, es]) => row(ca, es))}
        </Card>
      )}
    </Page>
  );
}
