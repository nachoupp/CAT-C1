import { Page, Card, Btn } from "../../components/ui";
import { useStore } from "../../lib/store";
import { level, totalXp, weekStreak, weekStart, activeDays, WEEK_GOAL } from "../../lib/game";
import { addDays, isoDate } from "../../lib/dates";
import { dueErrors } from "../../lib/notebook";
import { go } from "../../lib/router";
import { nextStep } from "../route/progress";
import { nextBasic } from "../basics/Basics";
import { BASICS } from "../../content/basics";

const DAYS = ["Dl", "Dt", "Dc", "Dj", "Dv", "Ds", "Dg"];
const SKILLS: { id: string; label: string; icon: string }[] = [
  { id: "escoltar", label: "Escoltar", icon: "♪" }, { id: "parlar", label: "Parlar", icon: "💬" },
  { id: "llegir", label: "Llegir", icon: "📖" }, { id: "escriure", label: "Escriure", icon: "✎" }
];

/** Pantalla d'inici: què fer avui, el repàs d'errors i accés ràpid a les habilitats. */
export default function Avui() {
  const s = useStore((x) => x);
  const today = isoDate();
  const lv = level(s);
  const xp = totalXp(s);
  const st = weekStreak(s, today);
  const monday = weekStart(today);
  const active = new Set(activeDays(s, monday));
  const nb = nextBasic(s);
  const nx = nb ? null : nextStep(s);
  const due = dueErrors(s, today).length;

  return (
    <Page wide title="Avui" subtitle="Els teus 20–30 minuts d'estudi, en un sol lloc.">
      <div className="lg:grid lg:grid-cols-2 lg:gap-6">
        <div>
          {nb && (
            <div className="mt-4 overflow-hidden rounded-3xl bg-gradient-to-br from-accent to-sist p-6 text-white shadow-lg">
              <div className="text-[13px] font-semibold uppercase tracking-wider opacity-85">Sessió d'avui · Fonaments {nb.n} de {BASICS.length}</div>
              <div className="mt-1 text-[24px] font-bold leading-tight">{nb.title}</div>
              <div className="mt-0.5 opacity-90">{nb.goal}</div>
              <button onClick={() => go(`fon-${nb.id}`)} className="mt-4 rounded-xl bg-white px-5 py-3 font-semibold text-accent">Comença · 20 min</button>
            </div>
          )}
          {nx && (
            <div className="mt-4 overflow-hidden rounded-3xl bg-gradient-to-br from-accent to-sist p-6 text-white shadow-lg">
              {"unit" in nx ? (
                <>
                  <div className="text-[13px] font-semibold uppercase tracking-wider opacity-85">Sessió d'avui · Unitat {nx.unit.n}</div>
                  <div className="mt-1 text-[24px] font-bold leading-tight">{nx.step.label}</div>
                  <div className="mt-0.5 opacity-90">{nx.unit.title} · {nx.step.detail}</div>
                  <button onClick={() => go(`unit-${nx.unit.id}-${nx.step.key}`)} className="mt-4 rounded-xl bg-white px-5 py-3 font-semibold text-accent">Comença · 25 min</button>
                </>
              ) : (
                <>
                  <div className="text-[13px] font-semibold uppercase tracking-wider opacity-85">Cap de fase</div>
                  <div className="mt-1 text-[24px] font-bold leading-tight">{nx.checkpoint.title}</div>
                  <div className="mt-0.5 opacity-90">15 preguntes de les unitats {nx.checkpoint.units.join(", ")}. Cal un 60 % per continuar.</div>
                  <button onClick={() => go(`checkpoint-${nx.checkpoint.id}`)} className="mt-4 rounded-xl bg-white px-5 py-3 font-semibold text-accent">Fes el control</button>
                </>
              )}
            </div>
          )}
          {!nx && !nb && (
            <Card className="mt-4 p-4">
              <div className="font-semibold">Has completat totes les unitats disponibles</div>
              <p className="text-[14.5px] text-muted">La unitat següent s'està preparant. Mentrestant, repassa el quadern d'errors o fes un simulacre.</p>
              <div className="mt-3 flex flex-wrap gap-2"><Btn variant="soft" onClick={() => go("quadern")}>Quadern</Btn><Btn variant="soft" onClick={() => go("examens")}>Exàmens</Btn></div>
            </Card>
          )}

          {due > 0 && (
            <button onClick={() => go("repas")} className="mt-3 flex w-full items-center gap-3 rounded-2xl bg-card px-4 py-3 text-left">
              <span className="grid size-8 place-items-center rounded-lg bg-escr text-sm font-bold text-white">!</span>
              <span className="flex-1"><span className="font-medium">Repàs d'errors</span><span className="block text-[13.5px] text-muted">{due} errors teus per repassar · 5 min</span></span>
              <span className="text-xl text-muted">›</span>
            </button>
          )}


        </div>
        <div className="mt-4 lg:mt-0">
          <Card className="p-4">
            <div className="flex items-center gap-4">
              <div className="relative grid size-16 flex-none place-items-center">
                <svg viewBox="0 0 36 36" className="absolute inset-0 -rotate-90" aria-hidden>
                  <circle cx="18" cy="18" r="15.5" fill="none" stroke="var(--line)" strokeWidth="3.5" />
                  <circle cx="18" cy="18" r="15.5" fill="none" stroke="var(--gold)" strokeWidth="3.5" strokeLinecap="round" strokeDasharray={`${lv.progress * 97.4} 97.4`} />
                </svg>
                <span className="text-[17px] font-bold">{lv.name}</span>
              </div>
              <div className="min-w-0 flex-1">
                <div className="font-semibold tabular">{xp} XP</div>
                <div className="text-[13.5px] text-muted">
                  {lv.next ? (lv.blockedByCheckpoint ? `Supera el proper control per pujar a ${lv.next.name}` : `${lv.next.xp - xp} XP per arribar a ${lv.next.name}`) : "Nivell màxim"}
                </div>
                <div className="mt-2 flex gap-1.5" aria-label={`Aquesta setmana: ${st.thisWeek} de ${WEEK_GOAL} sessions`}>
                  {DAYS.map((d, i) => {
                    const day = addDays(monday, i);
                    const on = active.has(day);
                    return (
                      <div key={d} className="flex flex-col items-center gap-0.5">
                        <span className={`grid size-6 place-items-center rounded-full text-[10px] font-bold ${on ? "bg-good text-white" : day === today ? "ring-2 ring-accent" : "bg-line text-muted"}`}>{on ? "✓" : ""}</span>
                        <span className="text-[10px] text-muted">{d}</span>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
            <div className="mt-3 text-[13.5px] text-muted">Objectiu: {WEEK_GOAL} sessions per setmana · {st.thisWeek}/{WEEK_GOAL} fetes · ratxa de {st.weeks} {st.weeks === 1 ? "setmana" : "setmanes"}</div>
          </Card>


          <h2 className="mx-1 mb-2 mt-6 text-[13px] font-semibold uppercase tracking-wider text-muted">Practica una habilitat</h2>
          <div className="grid grid-cols-4 gap-2.5">
            {SKILLS.map((k) => (
              <button key={k.id} onClick={() => go(`habilitat-${k.id}`)} className="soft-shadow flex flex-col items-center gap-1 rounded-3xl bg-card py-4 text-[13px] font-semibold transition active:scale-[0.97]">
                <span className="text-[24px]" aria-hidden>{k.icon}</span>{k.label}
              </button>
            ))}
          </div>
        </div>
      </div>
    </Page>
  );
}
