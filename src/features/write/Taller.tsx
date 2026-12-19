import { useEffect, useMemo, useState } from "react";
import { Page, Section, Card, Btn, List, Row, Pill, Note } from "../../components/ui";
import { WRITING_PROMPTS } from "../../content";
import { genreById } from "../../content/textTypes";
import { setState } from "../../lib/store";
import { countWords } from "../../lib/text";
import { playText } from "../../lib/audio";
import { go } from "../../lib/router";
import { toast } from "../../lib/toast";

interface Plan { thesis: string; ideas: { idea: string; example: string }[]; parts: Record<string, string> }
const EMPTY: Plan = { thesis: "", ideas: [{ idea: "", example: "" }, { idea: "", example: "" }, { idea: "", example: "" }], parts: {} };
const KEY = (pid: string) => `parla-c1:taller:${pid}`;
const load = (pid: string): Plan => { try { const r = localStorage.getItem(KEY(pid)); return r ? { ...EMPTY, ...(JSON.parse(r) as Plan) } : EMPTY; } catch { return EMPTY; } };

/** Taller guiat: planifica → escriu part per part amb fórmules i connectors → revisa amb llista de comprovació → corregeix. */
export default function Taller() {
  const [pid, setPid] = useState<string | null>(null);
  const prompts = WRITING_PROMPTS.filter((p) => p.genre && genreById(p.genre));
  if (!pid) {
    return (
      <Page title="Taller guiat" subtitle="Escrius pas a pas: pla, parts, connectors i revisió." back={{ to: "practica", label: "Practica" }}>
        <Note>Triar una consigna i seguir els passos: primer penses les idees (una per paràgraf), després escrius cada part amb fórmules per tocar i, al final, revises amb una llista de comprovació abans de corregir.</Note>
        <Section title="Tria una consigna">
          <List>{prompts.map((p) => <Row key={p.id} title={p.title} detail={`${genreById(p.genre!)!.name} · ${p.words} paraules`} onClick={() => setPid(p.id)} />)}</List>
        </Section>
      </Page>
    );
  }
  return <Wizard pid={pid} onExit={() => setPid(null)} />;
}

function Wizard({ pid, onExit }: { pid: string; onExit: () => void }) {
  const p = WRITING_PROMPTS.find((x) => x.id === pid)!;
  const g = genreById(p.genre!)!;
  const [plan, setPlan] = useState<Plan>(() => load(pid));
  const [step, setStep] = useState(0); // 0 = pla, 1..N = parts, N+1 = revisió
  const N = g.steps.length;
  useEffect(() => { try { localStorage.setItem(KEY(pid), JSON.stringify(plan)); } catch { /* ple o bloquejat */ } }, [plan, pid]);

  const text = useMemo(() => g.steps.map((s) => (plan.parts[s.id] ?? "").trim()).filter(Boolean).join("\n\n"), [plan, g]);
  const words = countWords(text);
  const perPart = Math.round(p.words / N);
  const setPart = (id: string, v: string) => setPlan((x) => ({ ...x, parts: { ...x.parts, [id]: v } }));
  const labels = ["Pla", ...g.steps.map((s) => s.label), "Revisa"];

  const send = () => {
    setState((s) => ({ ...s, drafts: { ...s.drafts, [pid]: text } }));
    try { sessionStorage.setItem("parla-c1:write-pid", pid); } catch { /* sense sessionStorage */ }
    go("escriu");
  };

  return (
    <Page title={p.title} subtitle={`${g.name} · ${p.words} paraules · ${g.register}`} back={{ to: "practica", label: "Practica" }}>
      <div className="mb-3 flex flex-wrap gap-1.5">
        {labels.map((l, i) => (
          <button key={l + i} onClick={() => setStep(i)} className={`rounded-full px-3 py-1 text-[13px] font-medium ${i === step ? "bg-accent text-white" : "bg-line text-muted"}`}>{i + 1}. {l}</button>
        ))}
      </div>
      <Card className="mb-3 space-y-1 p-4 text-[14.5px]"><div className="text-[12.5px] font-semibold uppercase tracking-wider text-muted">Consigna</div>{p.brief}</Card>

      {step === 0 && (
        <Card className="space-y-3 p-4">
          <div className="text-[15px] font-semibold">Abans d'escriure: planifica (3 minuts)</div>
          <p className="text-[14px] text-muted">{g.summary} Regla d'or: <b>un paràgraf, una sola idea</b>, i cada idea amb un exemple o una dada.</p>
          <label className="block text-[13.5px] font-medium">Què vols dir en una frase? (postura o objectiu)
            <textarea rows={2} value={plan.thesis} onChange={(e) => setPlan({ ...plan, thesis: e.target.value })} className="mt-1 w-full rounded-xl bg-bg px-3 py-2 text-[15px]" /></label>
          {plan.ideas.map((it, i) => (
            <div key={i} className="space-y-1.5 rounded-xl bg-bg p-3">
              <div className="text-[13px] font-semibold text-muted">Idea {i + 1}{i === 2 ? " (opcional)" : ""}</div>
              <input aria-label={`Idea ${i + 1}`} value={it.idea} placeholder="L'argument, en poques paraules" onChange={(e) => setPlan({ ...plan, ideas: plan.ideas.map((x, j) => (j === i ? { ...x, idea: e.target.value } : x)) })} className="w-full rounded-lg bg-card px-3 py-2 text-[15px]" />
              <input aria-label={`Exemple ${i + 1}`} value={it.example} placeholder="Exemple, dada o ancoratge concret" onChange={(e) => setPlan({ ...plan, ideas: plan.ideas.map((x, j) => (j === i ? { ...x, example: e.target.value } : x)) })} className="w-full rounded-lg bg-card px-3 py-2 text-[15px]" />
            </div>
          ))}
          <div className="text-[13.5px] text-muted">Estructura d'aquest tipus de text: {g.steps.map((s) => s.label).join(" → ")}.</div>
          <Btn block onClick={() => setStep(1)}>Comença a escriure</Btn>
        </Card>
      )}

      {step >= 1 && step <= N && (() => {
        const s = g.steps[step - 1];
        const val = plan.parts[s.id] ?? "";
        const isBody = /desenv|argument|detall|cos/i.test(s.id) || s.label.toLowerCase().includes("desenvolup");
        const filled = plan.ideas.filter((x) => x.idea.trim());
        return (
          <Card className="space-y-3 p-4">
            <div className="flex items-center justify-between"><div className="text-[16px] font-semibold">{s.label}</div><Pill tone="muted">≈ {perPart} paraules</Pill></div>
            <p className="text-[14.5px]">{s.hint}</p>
            {isBody && filled.length > 0 && (
              <div className="rounded-xl bg-accent/10 p-3 text-[14px]"><b>El teu pla:</b> {filled.map((x, i) => <div key={i}>{i + 1}. {x.idea}{x.example ? ` — ${x.example}` : ""}</div>)}<div className="mt-1 text-[12.5px] text-muted">Escriu un paràgraf per idea.</div></div>
            )}
            <div>
              <div className="mb-1 text-[12.5px] font-semibold uppercase tracking-wider text-muted">Fórmules per començar (toca per afegir)</div>
              <div className="flex flex-wrap gap-1.5">
                {s.openers.map((o) => <button key={o} onClick={() => setPart(s.id, (val ? val + " " : "") + o.replace(/…/g, "").trim() + " ")} className="rounded-full bg-bg px-3 py-1 text-left text-[13.5px]">{o}</button>)}
              </div>
            </div>
            <div>
              <div className="mb-1 text-[12.5px] font-semibold uppercase tracking-wider text-muted">Connectors</div>
              <div className="flex flex-wrap gap-1.5">
                {g.connectors.map((c) => <button key={c} onClick={() => setPart(s.id, val + (val && !/\s$/.test(val) ? " " : "") + c + ", ")} className="rounded-full bg-accent/10 px-2.5 py-0.5 text-[13px] font-semibold text-accent">{c}</button>)}
              </div>
            </div>
            <textarea aria-label={s.label} rows={isBody ? 8 : 4} value={val} onChange={(e) => setPart(s.id, e.target.value)} placeholder="Escriu aquesta part…" className="w-full rounded-xl bg-bg px-3 py-2.5 text-[15.5px] leading-snug" />
            <div className="flex items-center justify-between text-[13px] text-muted"><span>{countWords(val)} paraules en aquesta part</span>{val.trim() && <button className="text-accent" onClick={() => void playText(val)}>▶ Escolta-ho</button>}</div>
            <div className="flex gap-2">
              <Btn variant="soft" onClick={() => setStep(step - 1)}>Enrere</Btn>
              <Btn block onClick={() => setStep(step + 1)}>{step === N ? "Revisa" : "Següent"}</Btn>
            </div>
          </Card>
        );
      })()}

      {step === N + 1 && (
        <div className="space-y-3">
          <Card className="space-y-2 p-4">
            <div className="flex items-center justify-between"><div className="text-[16px] font-semibold">Llista de comprovació</div>
              <Pill tone={words >= p.words * 0.9 && words <= p.words * 1.15 ? "good" : "warn"}>{words} / {p.words} paraules</Pill></div>
            <ul className="space-y-1 text-[14.5px]">
              {g.steps.map((s) => { const ok = s.detect.test(text) || s.detect.test(plan.parts[s.id] ?? ""); return <li key={s.id}>{ok ? "✅" : "⬜"} {s.label}{ok ? "" : ` — ${s.hint}`}</li>; })}
              {(() => { const used = g.connectors.filter((c) => text.toLowerCase().includes(c.toLowerCase())); return <li>{used.length >= 3 ? "✅" : "⬜"} Connectors: {used.length}/3 com a mínim{used.length ? ` (${used.join(", ")})` : ""}</li>; })()}
              <li>{words >= p.words * 0.9 ? "✅" : "⬜"} Extensió: sota el 90 % de les paraules és massa curt{words > p.words * 1.15 ? " (t'has passat: retalla)" : ""}</li>
            </ul>
            <div className="text-[13.5px] text-muted"><b>Evita:</b> {g.avoid.join(" · ")}.</div>
            <div className="text-[13.5px] text-muted">Rellegeix cada paràgraf: ¿desenvolupa una sola idea?</div>
          </Card>
          <Card className="whitespace-pre-line p-4 text-[15.5px] leading-snug">{text || "Encara no has escrit res: torna als passos anteriors."}</Card>
          <div className="flex gap-2">
            <Btn variant="soft" onClick={() => setStep(N)}>Enrere</Btn>
            <Btn block disabled={words < 40} onClick={send}>Corregeix amb la rúbrica</Btn>
          </div>
          <Btn variant="soft" block onClick={() => { void navigator.clipboard?.writeText(text).then(() => toast("Text copiat")); }}>Copia el text</Btn>
        </div>
      )}
      <div className="mt-4 text-center"><button className="text-[13.5px] text-muted underline" onClick={onExit}>Canvia de consigna</button></div>
    </Page>
  );
}
