import { useEffect, useMemo, useState } from "react";
import { Page, Card, Btn, Bar, Pill, Note } from "../../components/ui";
import { BANK, AREA2_TOPICS } from "../../content";
import { getState, setState, award } from "../../lib/store";
import { grade, pickForSession } from "../../lib/srs";
import { isoDate } from "../../lib/dates";
import { askJSON, AiError } from "../../lib/ai";
import { go } from "../../lib/router";
import { useShuffled } from "../../lib/useShuffled";
import { fromBank, fromGenerated, type GeneratedQ, type QuizItem } from "./items";

export function QuestionCard({ item, chosen, onChoose }: { item: QuizItem; chosen: string | null; onChoose: (o: string) => void }) {
  const opts = useShuffled(item.options);
  return (
    <Card className="p-4">
      <div className="mb-4 text-[19px] font-semibold leading-snug text-balance">{item.prompt}</div>
      <div className="space-y-2">
        {opts.map((o) => {
          const state = chosen === null ? "" : o === item.answer ? "bg-good/15 text-good font-semibold" : o === chosen ? "bg-bad/10 text-bad" : "opacity-60";
          return (
            <button key={o} disabled={chosen !== null} onClick={() => onChoose(o)} className={`block w-full rounded-xl bg-bg px-4 py-3.5 text-left ${state}`}>{o}</button>
          );
        })}
      </div>
      {chosen !== null && item.explanation && <div className="mt-4 rounded-xl bg-accent/10 px-3.5 py-3 text-[15px]">{item.explanation}</div>}
    </Card>
  );
}

function weakTopics(): string[] {
  const s = getState();
  return Object.entries(s.cards).filter(([, c]) => c.wrong > 0).sort((a, b) => b[1].wrong - a[1].wrong).slice(0, 6)
    .map(([id]) => BANK.find((b) => b.id === id)?.explanation).filter((x): x is string => !!x);
}

function pickBank(topic: string): QuizItem[] {
  const s = getState();
  const pool = BANK.filter((b) => !topic || b.topic === topic);
  return pickForSession(pool.map((b) => b.id), s.cards, 10, isoDate()).map((id) => fromBank(BANK.find((b) => b.id === id)!));
}

export default function Quiz({ ai = false }: { ai?: boolean }) {
  const [topic, setTopic] = useState("");
  const initial = useMemo<QuizItem[] | null>(() => (ai ? null : pickBank("")), [ai]);
  const [items, setItems] = useState<QuizItem[] | null>(initial);
  const [err, setErr] = useState<string | null>(null);
  const [k, setK] = useState(0);
  const [ok, setOk] = useState(0);
  const [chosen, setChosen] = useState<string | null>(null);

  const [attempt, setAttempt] = useState(0);
  const [secs, setSecs] = useState(0);

  useEffect(() => {
    if (!ai) return;
    let alive = true;
    const ctrl = new AbortController();
    setErr(null); setSecs(0);
    const tick = setInterval(() => setSecs((x) => x + 1), 1000);
    const topics = weakTopics();
    askJSON<GeneratedQ[]>(`Crea 10 preguntes noves de tria múltiple per a l'Àrea 2 (domini pràctic del sistema lingüístic) del certificat C1 de català del Govern de les Illes Balears.
Temes a reforçar: ${topics.length ? topics.join(" | ") : "pronoms febles, preposicions, barbarismes, ortografia, lèxic i frases fetes, registre"}.
Cada pregunta: una frase amb un buit (___) o una pregunta breu, 3 opcions i només una de correcta segons la normativa de l'IEC (formes balears acceptades), més una explicació breu en castellà.
Respon NOMÉS amb un array JSON: [{"q":"...","ok":"opció correcta","no":["distractor","distractor"],"e":"explicació"}]`, { signal: ctrl.signal, timeoutMs: 60000 })
      .then((raw) => {
        // Alguns models embolcallen l'array dins d'un objecte ({"preguntes": [...]}).
        const arr = Array.isArray(raw) ? raw : (Object.values((raw ?? {}) as Record<string, unknown>).find(Array.isArray) as GeneratedQ[] | undefined) ?? [];
        const qs = arr.map(fromGenerated).filter((x): x is QuizItem => !!x).slice(0, 10);
        if (!alive) return;
        if (qs.length < 3) setErr("La IA no ha generat prou preguntes vàlides. Torna-ho a provar.");
        else setItems(qs);
      })
      .catch((e) => { if (alive) setErr(e instanceof AiError ? e.message : "No s'ha pogut generar el test."); })
      .finally(() => clearInterval(tick));
    return () => { alive = false; ctrl.abort(); clearInterval(tick); };
  }, [ai, attempt]);

  const back = { to: "practica", label: "Practica" };
  if (err) return (
    <Page title="Preguntes amb IA" back={back}>
      <Card className="space-y-3 p-4">
        <p className="text-[15px]">{err}</p>
        <div className="grid grid-cols-2 gap-2">
          <Btn variant="soft" onClick={() => go("test")}>Test sense IA</Btn>
          <Btn onClick={() => setAttempt((x) => x + 1)}>Torna-ho a provar</Btn>
        </div>
      </Card>
    </Page>
  );
  if (!items) return (
    <Page title="Preguntes amb IA" back={back}>
      <Card className="space-y-3 p-4">
        <p className="text-muted">Creant 10 preguntes sobre els teus punts febles… {secs > 0 && <span className="tabular">({secs} s)</span>}</p>
        <div className="h-1.5 overflow-hidden rounded-full bg-line"><div className="h-full rounded-full bg-accent transition-all" style={{ width: `${Math.min(95, secs * 4)}%` }} /></div>
        {secs >= 15 && <p className="text-[13px] text-muted">Està trigant més del normal. Si arriba al minut, s'aturarà sol i podràs tornar-ho a provar.</p>}
        <Btn variant="soft" onClick={() => go("practica")}>Cancel·la</Btn>
      </Card>
    </Page>
  );

  if (k >= items.length) {
    const pct = ok / items.length;
    return (
      <Page title="Resultat" back={back}>
        <Card className="space-y-3 p-6 text-center">
          <div className="text-[48px] font-bold tabular">{ok}/{items.length}</div>
          <Pill tone={pct >= 0.6 ? "good" : "warn"}>{pct >= 0.6 ? "Per sobre del 60 %" : "Per sota del 60 %"}</Pill>
          <p className="text-muted">{ai ? "Les preguntes d'IA no entren al repàs espaiat." : "Les que has fallat tornaran demà; les encertades, més endavant."}</p>
          <div className="flex justify-center gap-2"><Btn onClick={() => location.reload()}>Un altre</Btn><Btn variant="soft" onClick={() => go("practica")}>Tornar</Btn></div>
        </Card>
      </Page>
    );
  }

  const item = items[k];
  const choose = (o: string) => {
    const right = o === item.answer;
    setChosen(o);
    if (right) setOk((x) => x + 1);
    if (item.id) { const id = item.id; setState((s) => ({ ...s, cards: { ...s.cards, [id]: grade(s.cards[id], right, isoDate()) } })); }
  };
  const next = () => {
    const last = k + 1 >= items.length;
    if (last) {
      const total = ok;
      setState((s) => ({ ...s, quizzes: [...s.quizzes, { at: Date.now(), ok: total, n: items.length, kind: ai ? ("ai" as const) : ("practice" as const) }].slice(-200) }));
      award("quiz", "repas");
    }
    setK(k + 1); setChosen(null);
  };
  return (
    <Page title={ai ? "Preguntes amb IA" : "Repàs espaiat"} back={back}>
      {!ai && k === 0 && chosen === null && (
        <div className="mb-3 flex flex-wrap gap-1.5" aria-label="Tema">
          {[{ id: "", label: "Tot" }, ...AREA2_TOPICS].map((t) => (
            <button key={t.id} aria-pressed={topic === t.id} onClick={() => { setTopic(t.id); setItems(pickBank(t.id)); setOk(0); }}
              className={`rounded-full px-2.5 py-1 text-[12.5px] font-medium ${topic === t.id ? "bg-accent text-white" : "bg-card ring-1 ring-line"}`}>{t.label}</button>
          ))}
        </div>
      )}
      <div className="mb-2 text-[13.5px] text-muted tabular">Pregunta {k + 1} de {items.length}</div>
      <Bar value={(k / items.length) * 100} />
      <div className="mt-4"><QuestionCard item={item} chosen={chosen} onChoose={choose} /></div>
      {chosen !== null && <div className="mt-4"><Btn block onClick={next}>Continua</Btn></div>}
      {ai && <Note>Preguntes generades per IA: si en veus una de dubtosa, consulta-la al DIEC.</Note>}
    </Page>
  );
}
