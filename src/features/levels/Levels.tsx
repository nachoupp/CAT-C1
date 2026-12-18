import { useState } from "react";
import { Page, Card, Btn, Pill, Bar, Note } from "../../components/ui";
import { ItemQuiz, type ItemResult } from "../../components/ItemQuiz";
import { useStore, setState } from "../../lib/store";
import { isoDate } from "../../lib/dates";
import { go } from "../../lib/router";
import { UNITS } from "../../content/units";
import { LEVELS, PLACEMENT, placeLevel, type LevelCode } from "../../content/levels";
import { basicDone } from "../basics/Basics";
import { unitPassed } from "../route/progress";
import type { AppState } from "../../lib/types";

const startOf = (s: AppState): LevelCode | null => {
  const v = s.lessons["nivell-inici"];
  return v && LEVELS.some((l) => l.code === v) ? (v as LevelCode) : null;
};

/** Mapa de nivells A1 → C1 amb el progrés de cada nivell i accés a la prova de nivell. */
export default function Levels() {
  const s = useStore((x) => x);
  const start = startOf(s);
  return (
    <Page wide title="Del A1 al C1" subtitle="Un camí per nivells. Pots entrar pel nivell que vulguis: no hi ha bloquejos." back={{ to: "ruta", label: "Aprèn" }}>
      <Card className="p-4">
        {start ? (
          <div className="flex items-center justify-between gap-3">
            <div><div className="text-[13px] text-muted">El teu nivell d'inici</div><div className="text-[22px] font-bold">{start}</div></div>
            <Btn variant="soft" onClick={() => go("prova-nivell")}>Repeteix la prova</Btn>
          </div>
        ) : (
          <>
            <div className="font-semibold">Prova de nivell · 5 minuts</div>
            <p className="mt-1 text-[14px] text-muted">30 preguntes, de A1 a C1. Et diu per on començar. Si ja saps el teu nivell, pots saltar-la.</p>
            <Btn block className="mt-3" onClick={() => go("prova-nivell")}>Fes la prova</Btn>
          </>
        )}
      </Card>

      <button onClick={() => go("recursos-base")} className="mt-3 w-full rounded-2xl bg-card px-4 py-3 text-left">
        <div className="font-semibold">Recursos de base</div>
        <div className="text-[13px] text-muted">Àudios i lectures A1, diccionaris i conjugador</div>
      </button>

      <div className="mt-4 space-y-4">
        {LEVELS.map((lv) => {
          const done = lv.lessons.filter((l) => basicDone(s, l.id)).length + lv.units.filter((u) => unitPassed(s, u.id)).length;
          const total = lv.lessons.length + lv.units.length;
          const here = start === lv.code;
          return (
            <Card key={lv.code} className={`p-4 ${here ? "ring-2 ring-accent" : ""}`}>
              <div className="flex items-center gap-3">
                <span className="grid size-11 flex-none place-items-center rounded-xl bg-accent/12 text-[17px] font-bold text-accent">{lv.code}</span>
                <div className="min-w-0 flex-1">
                  <div className="font-semibold">{lv.title}{here && <> <Pill>Comença aquí</Pill></>}</div>
                  <div className="text-[13.5px] text-muted">{lv.goal}</div>
                </div>
              </div>
              <div className="mt-3 flex items-center gap-2 text-[13px] text-muted"><div className="flex-1"><Bar value={total ? (done / total) * 100 : 0} tone="good" /></div><span className="tabular">{done}/{total}</span></div>
              <div className="mt-3 space-y-1.5">
                {lv.lessons.map((l) => (
                  <button key={l.id} onClick={() => go(`fon-${l.id}`)} className="flex w-full items-center justify-between rounded-xl bg-bg px-3 py-2.5 text-left text-[14.5px]">
                    <span>{l.label}</span>{basicDone(s, l.id) && <Pill tone="good">Feta</Pill>}
                  </button>
                ))}
                {lv.units.map((u) => (
                  <button key={u.id} onClick={() => go(`unit-${u.id}`)} className="flex w-full items-center justify-between rounded-xl bg-bg px-3 py-2.5 text-left text-[14.5px]">
                    <span>{(() => { const un = UNITS.find((x) => x.id === u.id); return un ? `U${un.n} · ${un.title}` : u.label; })()}</span>{unitPassed(s, u.id) && <Pill tone="good">Feta</Pill>}
                  </button>
                ))}
              </div>
              {lv.soon.length > 0 && (
                <div className="mt-3 rounded-xl border border-dashed border-line px-3 py-2 text-[13px] text-muted">
                  <b>Properament:</b> {lv.soon.join(" · ")}
                </div>
              )}
            </Card>
          );
        })}
      </div>
      <Note>L'ordre dins de cada nivell és orientatiu. La gramàtica a fons (puntuació, accents, pronoms) serveix per a tots els nivells.</Note>
    </Page>
  );
}

/** Prova de nivell inicial: 30 preguntes sense correcció immediata i recomanació final. */
export function PlacementTest() {
  const [res, setRes] = useState<ItemResult[] | null>(null);
  const items = PLACEMENT.map((p) => p.item);

  function finish(r: ItemResult[]) {
    setRes(r);
    const correct = { A1: 0, A2: 0, B1: 0, B2: 0, C1: 0 } as Record<LevelCode, number>;
    r.forEach((x, i) => { if (x.ok) correct[PLACEMENT[i].level]++; });
    const lvl = placeLevel(correct);
    setState((st) => ({ ...st, lessons: { ...st.lessons, "nivell-inici": lvl, "nivell-data": isoDate() } }));
  }

  if (!res) {
    return (
      <Page title="Prova de nivell" subtitle="30 preguntes, de més fàcil a més difícil. No hi ha correcció fins al final." back={{ to: "nivells", label: "Nivells" }}>
        <ItemQuiz items={items} live={false} onFinish={finish} />
      </Page>
    );
  }
  const correct = { A1: 0, A2: 0, B1: 0, B2: 0, C1: 0 } as Record<LevelCode, number>;
  res.forEach((x, i) => { if (x.ok) correct[PLACEMENT[i].level]++; });
  const lvl = placeLevel(correct);
  return (
    <Page title="Resultat" subtitle={`Et recomanem començar pel nivell ${lvl}`} back={{ to: "nivells", label: "Nivells" }}>
      <Card className="p-4">
        <div className="space-y-2">
          {LEVELS.map((l) => (
            <div key={l.code} className="flex items-center gap-3">
              <span className="w-8 font-bold">{l.code}</span>
              <div className="flex-1"><Bar value={(correct[l.code] / 6) * 100} tone={correct[l.code] >= 4 ? "good" : "warn"} /></div>
              <span className="tabular text-[13px] text-muted">{correct[l.code]}/6</span>
            </div>
          ))}
        </div>
        <p className="mt-3 text-[14px] text-muted">Com a regla: el teu nivell d'inici és el primer on fas menys de 4 de 6. Pots entrar també per un nivell anterior per reforçar-te.</p>
      </Card>
      <div className="mt-4 space-y-2">
        <Btn block onClick={() => go("nivells")}>Veure el mapa de nivells</Btn>
      </div>
      {res.some((x) => !x.ok) && (
        <div className="mt-5">
          <div className="mb-2 text-[13px] font-semibold uppercase tracking-wider text-muted">El que has fallat</div>
          <div className="space-y-2">
            {res.filter((x) => !x.ok).map((x, i) => (
              <Card key={i} className="p-3.5">
                <div className="font-medium">{x.item.q}</div>
                <div className="mt-1 text-[14px]"><span className="text-bad">{x.given}</span> → <b>{x.item.type === "choice" ? x.item.answer : x.item.answers[0]}</b></div>
                <div className="mt-1 text-[13.5px] text-muted">{x.item.e}</div>
              </Card>
            ))}
          </div>
        </div>
      )}
    </Page>
  );
}
