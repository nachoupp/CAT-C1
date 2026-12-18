import { useEffect, useRef, useState } from "react";
import { Page, Section, Card, Btn, Pill, Segmented, Note } from "../../components/ui";
import { AudioPlayer } from "../../components/AudioPlayer";
import { markEndings } from "../../lib/endings";
import { ItemQuiz, AccentLine, AccentGlossary } from "../../components/ItemQuiz";
import { useAudioPhase } from "../../components/SpeakButton";
import { DictationRunner } from "../practice/Listen";
import { BASICS, type Basic } from "../../content/basics";
import { GRAMMAR } from "../../content/grammar";
import { PUNCT } from "../../content/punctuation";
import { ACCENTS } from "../../content/accents";
import { LEX } from "../../content/lexicon";
import { VERBS } from "../../content/verbs";
import { accentNotes } from "../../lib/accentInfo";
import { EXPRESSION } from "../../content/expression";
import { READINGS } from "../../content/readings";
import { BARBARISMES } from "../../content/barbarismes";
import { useStore, setState, award, getState } from "../../lib/store";
import type { AppState } from "../../lib/types";
import { isoDate } from "../../lib/dates";
import { playText, speakAndWait, stopAll } from "../../lib/audio";
import { go } from "../../lib/router";

export const basicDone = (s: AppState, id: string) => !!s.lessons[`fon-${id}`];
export const basicsSkipped = (s: AppState) => !!s.lessons["fon-skip"];
/** Primera lliçó de Fonaments pendent (o null si s'han fet o saltat). */
export function nextBasic(s: AppState): Basic | null {
  if (basicsSkipped(s)) return null;
  return BASICS.find((b) => !basicDone(s, b.id)) ?? null;
}

/** Fase 0 a la pantalla de ruta. */
export function BasicsPhase() {
  const s = useStore((x) => x);
  const done = BASICS.filter((b) => basicDone(s, b.id)).length;
  const skipped = basicsSkipped(s);
  const nb = nextBasic(s);
  return (
    <section className="mt-7">
      <h2 className="mx-1 mb-3 flex items-baseline justify-between text-[13px] font-semibold uppercase tracking-wider text-muted">
        <span>Fase 0 · Fonaments</span><span className="normal-case tracking-normal">{done}/{BASICS.length} fetes</span>
      </h2>
      <ol className="relative ml-5 border-l-2 border-line pl-7">
        {BASICS.map((b) => {
          const ok = basicDone(s, b.id);
          const cur = nb?.id === b.id;
          return (
            <li key={b.id} className="relative mb-3">
              <span className={`absolute -left-[45px] top-2.5 grid size-9 place-items-center rounded-full border-4 border-bg text-[13px] font-bold ${ok ? "bg-good text-white" : cur ? "bg-accent text-white" : "bg-line text-muted"}`}>{ok ? "✓" : `F${b.n}`}</span>
              <button onClick={() => go(`fon-${b.id}`)} className={`w-full rounded-2xl bg-card px-4 py-3 text-left ${cur ? "ring-2 ring-accent" : ""}`}>
                <div className="flex items-start justify-between gap-2">
                  <div className="min-w-0"><div className="font-semibold">{b.title}</div><div className="text-[13px] text-muted">{b.goal}</div></div>
                  {ok ? <Pill tone="good">Feta</Pill> : cur ? <Pill tone="accent">Ara</Pill> : null}
                </div>
              </button>
            </li>
          );
        })}
      </ol>
      {!skipped && done < BASICS.length && (
        <button onClick={() => setState((x) => ({ ...x, lessons: { ...x.lessons, "fon-skip": isoDate() } }))} className="ml-5 mt-1 text-[13px] font-medium text-muted underline">
          Ja domino els fonaments: comença directament per la unitat 1
        </button>
      )}
      {skipped && done < BASICS.length && (
        <button onClick={() => setState((x) => { const l = { ...x.lessons }; delete l["fon-skip"]; return { ...x, lessons: l }; })} className="ml-5 mt-1 text-[13px] font-medium text-accent underline">
          Torna a posar els fonaments a la sessió d'avui
        </button>
      )}
    </section>
  );
}

type Tab = "apren" | "practica" | "dictat";

/** Una lliçó de Fonaments: explicació i vocabulari amb àudio → pràctica → dictat. */
export function BasicLesson({ id }: { id: string }) {
  const isP = PUNCT.some((x) => x.id === id);
  const isA = ACCENTS.some((x) => x.id === id);
  const isL = LEX.some((x) => x.id === id);
  const isV = VERBS.some((x) => x.id === id);
  const isE = EXPRESSION.some((x) => x.id === id);
  const isB = BARBARISMES.some((x) => x.id === id);
  const isR = READINGS.some((x) => x.id === id);
  const isG = isB || isE || isV || isP || isA || GRAMMAR.some((x) => x.id === id);
  const LIST = isB ? BARBARISMES : isR ? READINGS : isE ? EXPRESSION : isV ? VERBS : isP ? PUNCT : isA ? ACCENTS : isL ? LEX : isG ? GRAMMAR : BASICS;
  const pre = isB ? "B" : isR ? "R" : isE ? "E" : isV ? "V" : isP ? "P" : isA ? "A" : isL ? "L" : isG ? "G" : "F";
  const i = LIST.findIndex((b) => b.id === id);
  const b = LIST[i];
  const [tab, setTab] = useState<Tab>("apren");
  const [score, setScore] = useState<number | null>(null);
  const [run, setRun] = useState(0);
  const [auto, setAuto] = useState(false);
  const autoRef = useRef(false);
  useEffect(() => () => { autoRef.current = false; stopAll(); }, []);
  const runAuto = async () => {
    if (autoRef.current) { autoRef.current = false; setAuto(false); stopAll(); return; }
    if (!b) return;
    autoRef.current = true; setAuto(true);
    for (const v of b.vocab) {
      if (!autoRef.current) break;
      await speakAndWait(v.ca);
      if (!autoRef.current) break;
      await new Promise((r) => setTimeout(r, 900));
    }
    autoRef.current = false; setAuto(false);
  };
  const done = useStore((s) => (b ? basicDone(s, b.id) : false));
  if (!b) return <Page title="No trobada" back={{ to: "ruta", label: "Aprèn" }}><Note>Aquesta lliçó no existeix.</Note></Page>;
  const next = LIST[i + 1];

  function finish(ok: number, total: number) {
    const pct = Math.round((ok / total) * 100);
    setScore(pct);
    award("quiz", "fonaments");
    if (pct >= 80 && !basicDone(getState(), b.id)) setState((s) => ({ ...s, lessons: { ...s.lessons, [`fon-${b.id}`]: isoDate() } }));
  }

  return (
    <Page title={`${pre}${b.n} · ${b.title}`} subtitle={b.goal} back={isL || isR ? { to: "nivells", label: "Nivells" } : isG ? { to: "gramatica", label: "Gramàtica" } : { to: "ruta", label: "Aprèn" }}>
      <Segmented value={tab} onChange={(v) => setTab(v as Tab)} options={[{ value: "apren", label: "1 · Aprèn" }, { value: "practica", label: "2 · Practica" }, { value: "dictat", label: "3 · Dictat" }]} />
      {done && <div className="mt-3"><Pill tone="good">Lliçó feta</Pill></div>}

      {tab === "apren" && (
        <>
          {b.audio && <Card className="mb-3 p-3"><AudioPlayer text={b.audio} label="Escolta el text complet" /></Card>}
          {b.cards.map((c) => (
            <Section key={c.title} title={c.title}>
              {/* Contingut propi de l'app */}
              <Card className="prose-lesson p-4 text-[16.5px] leading-relaxed"><div dangerouslySetInnerHTML={{ __html: b.id.startsWith("v") ? markEndings(c.html) : c.html }} /></Card>
              <AccentGlossary text={c.html} />
            </Section>
          ))}
          <Section title={`Vocabulari · ${b.vocab.length} paraules`}>
            <Card className="mb-2 space-y-2 p-3">
              <Btn block variant={auto ? "soft" : "primary"} onClick={() => void runAuto()}>{auto ? "■ Atura la reproducció automàtica" : "▶ Reproducció automàtica: paraula per paraula"}</Btn>
              <AudioPlayer text={b.vocab.map((v) => v.ca).join(". ")} label="O escolta tota la llista seguida" />
            </Card>
            <Card className="divide-y divide-line">
              {b.vocab.map((v) => (
                <div key={v.ca}>
                  <button onClick={() => void playText(v.ca)} className="flex w-full items-center gap-3 px-4 py-2.5 text-left active:bg-bg">
                    <VocabIcon text={v.ca} />
                    <span className="min-w-0 flex-1"><span className="block text-[16px] font-semibold">{v.ca}</span><span className="text-[13px] text-muted">{v.es}{v.note ? ` · ${v.note}` : ""}</span></span>
                  </button>
                  {accentNotes(v.ca).length > 0 && (
                    <details className="px-4 pb-2.5 pl-[3.75rem] text-[13.5px]">
                      <summary className="cursor-pointer font-medium text-accent">Per què porta accent?</summary>
                      <div className="mt-1 space-y-2">{accentNotes(v.ca).map((n) => <AccentLine key={n.accented} n={n} />)}</div>
                    </details>
                  )}
                </div>
              ))}
            </Card>
          </Section>
          <div className="sticky bottom-24 z-10 mt-5"><Btn block className="shadow-lg" onClick={() => setTab("practica")}>Ara practica ›</Btn></div>
        </>
      )}

      {tab === "practica" && (
        <div className="mt-4">
          {score === null ? (
            <ItemQuiz key={run} items={b.items} live title={b.title} onFinish={(r) => finish(r.filter((x) => x.ok).length, r.length)} />
          ) : (
            <Card className="space-y-3 p-4 text-center">
              <div className="text-[40px] font-bold tabular">{score}%</div>
              <div className="text-[15px]">{score >= 80 ? "Molt bé! Lliçó superada." : "Necessites un 80 % per superar-la. Repassa l'explicació i torna-hi."}</div>
              <div className="grid grid-cols-2 gap-2">
                <Btn variant="soft" onClick={() => { setScore(null); setRun((x) => x + 1); }}>Torna-hi</Btn>
                <Btn onClick={() => setTab("dictat")}>Fes el dictat ›</Btn>
              </div>
            </Card>
          )}
        </div>
      )}

      {tab === "dictat" && (
        <div className="mt-4 space-y-4">
          <DictationRunner key={b.id} sentences={b.dictation} shuffle={false} />
          <AccentGlossary text={b.dictation.join(". ")} label="Accents de les frases del dictat" />
          {next ? <Btn block variant="soft" onClick={() => { setTab("apren"); setScore(null); go(`fon-${next.id}`); }}>Següent lliçó: {pre}{next.n} · {next.title} ›</Btn>
            : <Btn block variant="soft" onClick={() => go(isL || isR ? "nivells" : isG ? "gramatica" : "ruta")}>{isL || isR ? "Has acabat aquest bloc: torna als Nivells ›" : isG ? "Has acabat aquest bloc: torna a Gramàtica ›" : "Has acabat els Fonaments: torna a la ruta ›"}</Btn>}
        </div>
      )}
    </Page>
  );
}

/** Llista de «Gramàtica a fons»: puntuació (prioritat) i pronoms febles. */
export function GrammarCourse() {
  const s = useStore((x) => x);
  const blocks: { title: string; intro?: string; pre: string; list: Basic[] }[] = [
    { title: "Puntuació des de zero", intro: "Nou lliçons progressives: de la frase i el punt fins a revisar un text sencer.", pre: "P", list: PUNCT },
    { title: "Accents des de zero", intro: "Vuit lliçons: síl·labes, agudes, planes, esdrúixoles, accent obert i tancat, dièresi i diacrítics.", pre: "A", list: ACCENTS },
    { title: "Pronoms febles", pre: "G", list: GRAMMAR },
    { title: "Barbarismes i frases fetes", intro: "Adverbis, verbs, locucions, falsos amics i frases fetes: del calc a la forma normativa.", pre: "B", list: BARBARISMES },
    { title: "Expressió escrita B1–B2", intro: "Connectors, text argumentatiu, per i per a, relatius i registre formal.", pre: "E", list: EXPRESSION },
    { title: "Formes verbals", intro: "Deu lliçons: present, perfet, imperfet, futur, imperatiu, subjuntiu, gerundi i formes de les Illes.", pre: "V", list: VERBS },
  ];
  return (
    <Page title="Gramàtica a fons" subtitle="Explicació de professor, molts exemples i exercicis. Inclou les formes verbals." back={{ to: "practica", label: "Practica" }}>
      {blocks.map((bl) => {
        const done = bl.list.filter((b) => basicDone(s, b.id)).length;
        return (
          <Section key={bl.title} title={`${bl.title} · ${done}/${bl.list.length} fetes`}>
            {bl.intro && <p className="mb-2 text-[14px] text-muted">{bl.intro}</p>}
            <div className="space-y-2">
              {bl.list.map((b) => (
                <button key={b.id} onClick={() => go(`fon-${b.id}`)} className="w-full rounded-2xl bg-card px-4 py-3 text-left">
                  <div className="flex items-center justify-between"><span className="font-semibold">{bl.pre}{b.n} · {b.title}</span>{basicDone(s, b.id) && <Pill tone="good">Feta</Pill>}</div>
                  <div className="mt-0.5 text-[13px] text-muted">{b.goal}</div>
                </button>
              ))}
            </div>
          </Section>
        );
      })}
    </Page>
  );
}

function VocabIcon({ text }: { text: string }) {
  const phase = useAudioPhase(text);
  return <span className={`grid size-8 shrink-0 place-items-center rounded-full text-[12px] ${phase === "idle" ? "bg-accent/10 text-accent" : "bg-accent text-white"} ${phase === "loading" ? "animate-pulse" : ""}`}>{phase === "idle" ? "▶" : phase === "loading" ? "…" : "■"}</span>;
}
