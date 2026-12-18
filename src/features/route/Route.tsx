import { Page, Card, Pill } from "../../components/ui";
import { useStore } from "../../lib/store";
import { UNITS, CHECKPOINTS, PHASES, STEPS } from "../../content/units";
import { go } from "../../lib/router";
import { stepDone, unitPassed, unitUnlocked, checkpointUnlocked } from "./progress";
import { BasicsPhase } from "../basics/Basics";
import { LEVELS } from "../../content/levels";
import { basicDone } from "../basics/Basics";

export default function Route() {
  const s = useStore((x) => x);

  return (
    <Page wide title="Aprèn" subtitle="El camí de l'A1 al C1: nivells, lliçons i unitats d'examen. Per entrenar habilitats, ves a Practica.">
      <Card className="mt-4 p-4">
        <div className="font-semibold">El camí fins al C1</div>
        <p className="mb-3 text-[13.5px] text-muted">1) Base per nivells · 2) Unitats d'examen · 3) Simulacres a Exàmens · 4) Examen real.</p>
        <div className="space-y-2">
          {LEVELS.map((l) => {
            const d = l.lessons.filter((x) => basicDone(s, x.id)).length + l.units.filter((u) => unitPassed(s, u.id)).length;
            const t = l.lessons.length + l.units.length;
            return (
              <button key={l.code} onClick={() => go("nivells")} className="flex w-full items-center gap-3 text-left">
                <span className="w-8 font-bold">{l.code}</span>
                <span className="h-2 flex-1 overflow-hidden rounded-full bg-line"><span className="block h-full rounded-full bg-good" style={{ width: `${t ? (d / t) * 100 : 0}%` }} /></span>
                <span className="w-12 text-right text-[12.5px] text-muted tabular">{d}/{t}</span>
              </button>
            );
          })}
        </div>
        <div className="mt-3 text-[13px] text-muted">Unitats d'examen superades: {UNITS.filter((u) => unitPassed(s, u.id)).length}/{UNITS.length}</div>
      </Card>

      <button onClick={() => go("nivells")} className="mt-4 flex w-full items-center justify-between rounded-2xl bg-card px-4 py-3.5 text-left">
        <span><span className="block font-semibold">Del A1 al C1</span><span className="block text-[13.5px] text-muted">Mapa de nivells i prova de nivell</span></span>
        <span className="text-muted">›</span>
      </button>

      <BasicsPhase />

      <div className="lg:grid lg:grid-cols-2 lg:gap-x-10">
      {PHASES.map((ph) => (
        <section key={ph.n} className="mt-7">
          <h2 className="mx-1 mb-3 flex items-baseline justify-between text-[13px] font-semibold uppercase tracking-wider text-muted">
            <span>Fase {ph.n} · {ph.title}</span><span className="normal-case tracking-normal">{ph.when}</span>
          </h2>
          <ol className="relative ml-5 border-l-2 border-line pl-7">
            {UNITS.filter((u) => u.phase === ph.n).map((u) => {
              const passed = unitPassed(s, u.id);
              const open = unitUnlocked(s, u);
              const ready = !!u.content;
              const cp = CHECKPOINTS.find((c) => c.afterUnit === u.n);
              return (
                <li key={u.id} className="relative mb-4">
                  <span className={`absolute -left-[45px] top-3 grid size-9 place-items-center rounded-full border-4 border-bg text-[13px] font-bold ${passed ? "bg-good text-white" : open && ready ? "bg-accent text-white" : "bg-line text-muted"}`}>
                    {passed ? "✓" : u.n}
                  </span>
                  <button disabled={!open || !ready} onClick={() => go(`unit-${u.id}`)} className="w-full rounded-2xl bg-card px-4 py-3 text-left disabled:opacity-60">
                    <div className="flex items-start justify-between gap-2">
                      <div className="min-w-0">
                        <div className="font-semibold">{u.title}</div>
                        <div className="text-[13px] text-muted">{u.grammar} · {u.genre}</div>
                      </div>
                      {!ready ? <Pill tone="muted">Aviat</Pill> : !open ? <Pill tone="muted">Bloquejada</Pill> : passed ? <Pill tone="good">Superada</Pill> : null}
                    </div>
                    {ready && open && (
                      <div className="mt-2 flex gap-1.5" aria-hidden>
                        {STEPS.map((x) => <span key={x.key} className={`h-1.5 flex-1 rounded-full ${stepDone(s, u.id, x.key) ? "bg-good" : "bg-line"}`} />)}
                      </div>
                    )}
                  </button>
                  {cp && (
                    <div className="relative mt-4">
                      <span className={`absolute -left-[45px] top-2 grid size-9 place-items-center rounded-full border-4 border-bg text-[15px] ${s.checkpoints[cp.id]?.passed ? "bg-good text-white" : "bg-gold text-white"}`}>★</span>
                      <button disabled={!checkpointUnlocked(s, cp.afterUnit)} onClick={() => go(`checkpoint-${cp.id}`)}
                        className="w-full rounded-2xl border-2 border-dashed border-gold/60 px-4 py-2.5 text-left disabled:opacity-50">
                        <div className="font-semibold">{cp.title}</div>
                        <div className="text-[13px] text-muted">{s.checkpoints[cp.id] ? `Millor nota: ${s.checkpoints[cp.id].score} %` : "Desbloqueja la fase següent"}</div>
                      </button>
                    </div>
                  )}
                </li>
              );
            })}
          </ol>
          {ph.n === 2 && <Milestone text="Examen GOIB · 6 de març (assaig real)" />}
          {ph.n === 3 && <Milestone text="EOI Eivissa · maig-juny (opcional)" />}
          {ph.n === 4 && <Milestone text="Examen GOIB · 2 d'octubre (objectiu)" />}
        </section>
      ))}
      </div>

    </Page>
  );
}

function Milestone({ text }: { text: string }) {
  return (
    <button onClick={() => go("calendari")} className="ml-5 mt-1 flex items-center gap-2 rounded-full bg-accent/10 px-3 py-1.5 text-[13px] font-semibold text-accent">
      <span aria-hidden>⚑</span>{text}
    </button>
  );
}
