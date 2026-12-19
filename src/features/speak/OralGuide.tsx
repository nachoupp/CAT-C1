import { useEffect, useState } from "react";
import { Card, Btn } from "../../components/ui";
import { ORAL_STAGES, ORAL_BANKS, stageFor } from "../../content/oralFrames";
import { playText } from "../../lib/audio";
import { askAI, AiError } from "../../lib/ai";
import { toast } from "../../lib/toast";

/** Guia d'estructura per a les converses en veu: fase actual, fórmules per tocar i un esquelet de resposta a demanda. */
export function OralGuide({ userTurns, lastQuestion, formal }: { userTurns: number; lastQuestion: string; formal: boolean }) {
  const [open, setOpen] = useState(true);
  const [stage, setStage] = useState(stageFor(userTurns));
  const [mode, setMode] = useState<"fases" | "bancs">("fases");
  const [bank, setBank] = useState(ORAL_BANKS[0].id);
  const [frame, setFrame] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);
  useEffect(() => { setStage(stageFor(userTurns)); setFrame(null); }, [userTurns]);
  const st = ORAL_STAGES.find((s) => s.id === stage) ?? ORAL_STAGES[0];
  const bk = ORAL_BANKS.find((b) => b.id === bank) ?? ORAL_BANKS[0];

  async function help() {
    if (!lastQuestion) return;
    setBusy(true);
    try {
      const t = await askAI([{ role: "user", content: `Ets professor de català (C1, examen oral GOIB). L'interlocutor acaba de dir:\n«${lastQuestion}»\nFase de l'alumna: ${st.label}.\nDóna-li un ESQUELET de resposta, no la resposta feta: 3 línies numerades, cadascuna amb una frase començada en català (registre ${formal ? "formal, amb «vostè»" : "estàndard"}) que ella ha d'acabar amb punts suspensius (…), i entre parèntesis una pista en castellà de què hi ha de posar. Una sola idea. Sense introducció ni cloenda.` }], { timeoutMs: 30000 });
      setFrame(t.replace(/[*_#`]/g, "").trim());
    } catch (e) { toast(e instanceof AiError ? e.message : "No he pogut preparar l'esquelet."); }
    finally { setBusy(false); }
  }

  return (
    <Card className="mb-3 overflow-hidden">
      <button onClick={() => setOpen(!open)} className="flex w-full items-center justify-between px-4 py-3 text-left" aria-expanded={open}>
        <span className="text-[15px] font-semibold">Guia d'estructura <span className="font-normal text-muted">· {st.label}</span></span>
        <span className="text-muted">{open ? "▴" : "▾"}</span>
      </button>
      {open && (
        <div className="max-h-[46vh] space-y-3 overflow-y-auto px-4 pb-4">
          <div className="flex gap-1.5">
            {(["fases", "bancs"] as const).map((m) => (
              <button key={m} onClick={() => setMode(m)} className={`flex-1 rounded-lg py-1.5 text-[13.5px] font-medium ${mode === m ? "bg-accent text-white" : "bg-line text-muted"}`}>{m === "fases" ? "Per fases" : "Banc de fórmules"}</button>
            ))}
          </div>
          {mode === "fases" ? (
            <>
              <div className="flex flex-wrap gap-1.5">
                {ORAL_STAGES.map((s) => (
                  <button key={s.id} onClick={() => setStage(s.id)} className={`rounded-full px-3 py-1 text-[13px] font-medium ${s.id === stage ? "bg-accent text-white" : "bg-line text-muted"}`}>{s.label}</button>
                ))}
              </div>
              <p className="text-[14.5px]">{st.hint}</p>
              {formal && stage !== "guanyar-temps" && <p className="text-[13px] text-muted">Registre formal: tracta l'interlocutor de «vostè».</p>}
              <Formulas items={st.openers} />
              <div className="flex flex-wrap gap-1.5">
                {st.connectors.map((c) => <button key={c} onClick={() => void playText(c)} className="rounded-full bg-accent/10 px-2.5 py-0.5 text-[13px] font-semibold text-accent">{c}</button>)}
              </div>
            </>
          ) : (
            <>
              <div className="flex flex-wrap gap-1.5">
                {ORAL_BANKS.map((b) => (
                  <button key={b.id} onClick={() => setBank(b.id)} className={`rounded-full px-3 py-1 text-[13px] font-medium ${b.id === bank ? "bg-accent text-white" : "bg-line text-muted"}`}>{b.label}</button>
                ))}
              </div>
              {bk.note && <p className="text-[13px] text-muted">{bk.note}</p>}
              <Formulas items={bk.items} />
            </>
          )}
          <Btn variant="soft" block onClick={() => void help()} disabled={busy || !lastQuestion}>{busy ? "Preparant…" : "Ajuda'm a començar aquesta resposta"}</Btn>
          {frame && <div className="whitespace-pre-line rounded-xl bg-accent/10 p-3 text-[14.5px]">{frame}</div>}
        </div>
      )}
    </Card>
  );
}

function Formulas({ items }: { items: [string, string][] }) {
  return (
    <div className="space-y-1.5">
      {items.map(([ca, es]) => (
        <button key={ca} onClick={() => void playText(ca.replace(/…/g, ""))} className="block w-full rounded-xl bg-bg px-3 py-2 text-left">
          <span className="text-[15px] font-medium">▶ {ca}</span>
          <span className="block text-[12.5px] text-muted">{es}</span>
        </button>
      ))}
    </div>
  );
}
