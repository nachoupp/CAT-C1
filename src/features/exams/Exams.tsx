import { useEffect, useMemo, useState } from "react";
import { Page, Section, Card, Btn, List, Row, Pill, Icon, Note, Segmented, ExtLink, Check } from "../../components/ui";
import { ItemQuiz, ResultsList, type ItemResult } from "../../components/ItemQuiz";
import { LiveEditor } from "../../components/LiveEditor";
import { MOCKS, STRATEGY, type MockExam } from "../../content/mocks";
import { ALL_RULES } from "../../content/rules";
import { EXAMS, LINKS, WRITING_PROMPTS, OFFICIAL_KEYS, OFFICIAL_MOCKS } from "../../content";
import { examSet } from "../practice/items";
import type { ChoiceItem } from "../../content/units";
import { useStore, setState, award } from "../../lib/store";
import { isoDate } from "../../lib/dates";
import { countWords, fmtClock, shuffle } from "../../lib/text";
import { stopAll } from "../../lib/audio";
import { AudioPlayer } from "../../components/AudioPlayer";
import { askJSON, AiError } from "../../lib/ai";
import { addError } from "../../lib/notebook";
import { go } from "../../lib/router";
import { toast } from "../../lib/toast";
import type { AreaKey } from "../../lib/types";
import { rubricPrompt, normalize, type Correction } from "../write/rubric";
import { CorrectionCard } from "../route/Unit";

const EOI = {
  sample: "https://www.caib.es/sites/eoibalears/ca/nivell_c1-83793/archivopub.do?ctrl=MCRST6305ZI450704&id=450704",
  audios: [450789, 450790, 450791].map((n) => `https://www.caib.es/sites/eoibalears/ca/nivell_c1-83793/archivopub.do?ctrl=MCRST6305ZI${n}&id=${n}`),
  page: "https://www.caib.es/sites/eoibalears/ca/nivell_c1-83793/",
  format: "https://www.caib.es/sites/eoibalears/ca/format_prova_escrita_0_0_0/"
};

export default function Exams() {
  const mocks = useStore((s) => s.mocks);
  const keys = useStore((s) => s.officialKeys);
  const today = isoDate();
  return (
    <Page title="Exàmens" subtitle="Aquí t'examines com el dia real: format oficial, rellotge, nota i informe de millora. Per entrenar sense pressió, ves a la Ruta (entrenament lliure).">
      <Section title="Exàmens Parla · format GOIB">
        <List>
          {MOCKS.map((m) => {
            const last = mocks.filter((x) => x.examId === m.id).at(-1);
            return <Row key={m.id} left={<Icon tone="sist">P</Icon>} title={m.title} detail={last ? `Últim intent: ${new Date(last.at).toLocaleDateString("ca-ES")}` : "4 àrees · comprensió, gramàtica, escrit i oral"} to={`exam-${m.id}`} />;
          })}
        </List>
      </Section>
      <Section title="Simulacres de març (examen oficial sencer)">
        <List>
          {OFFICIAL_MOCKS.map((o) => {
            const e = EXAMS.find((x) => x.id === o.examId)!;
            const last = mocks.filter((x) => x.examId === `oficial-${o.examId}`).at(-1);
            return <Row key={o.examId} left={<Icon tone="bad">{o.n}</Icon>} title={`${o.title} · ${e.label}`}
              detail={last ? `Fet el ${new Date(last.at).toLocaleDateString("ca-ES")}` : `${new Date(o.date + "T12:00").toLocaleDateString("ca-ES", { weekday: "long", day: "numeric", month: "long" })} · 4 àrees amb el temps real`} to={`osim-${o.examId}`} />;
          })}
        </List>
        <Note>Àrees 1, 2 i 3 seguides (com el dia de l'escrit: 80 + 40 + 100 min) i l'Àrea 4 un altre dia. Correcció automàtica amb la clau oficial.</Note>
      </Section>
      <Section title="Simulacre ràpid">
        <List>
          <Row left={<Icon tone="bad">⏱</Icon>} title="Simulacre de l'Àrea 2" detail="15 o 30 preguntes de gramàtica amb rellotge, com a l'examen" to="simulacre" />
        </List>
      </Section>
      <Section title="Exàmens oficials GOIB">
        <List>
          {EXAMS.map((e) => {
            const locked = e.reserved && today < "2027-09-01";
            return <Row key={e.id} left={<Icon tone={locked ? "fg" : "comp"}>{e.label.slice(-2)}</Icon>} title={e.label}
              detail={locked ? "Reservat per als simulacres de setembre" : keys[e.id] || OFFICIAL_KEYS[e.id] ? "Àudio, rellotge i correcció amb la clau oficial" : "Àudio, rellotge i full de respostes (sense solucionari)"}
              right={locked ? <Pill tone="muted">Setembre</Pill> : undefined} onClick={locked ? undefined : () => go(`official-${e.id}`)} chevron={!locked} />;
          })}
        </List>
        <Note>L'enunciat oficial s'obre en PDF al web del Govern; dins l'app hi tens l'àudio, el rellotge, el full de respostes i la correcció.</Note>
      </Section>
      <Section title="Material oficial de l'EOI (alumnat lliure)">
        <Card className="space-y-3 p-4">
          <p className="text-[14px] text-muted">Prova de mostra del català C1 de les escoles oficials d'idiomes de les Balears, amb els tres àudios de la part oral.</p>
          <ExtLink href={EOI.sample}>Obre la prova de mostra (PDF)</ExtLink>
          {EOI.audios.map((a, i) => <AudioPlayer key={a} src={a} label={`Tasca ${i + 1} (àudio oficial)`} />)}
          <div className="flex flex-wrap gap-x-4 gap-y-1 text-[14px]">
            <ExtLink href={EOI.page}>Pàgina del nivell C1</ExtLink>
            <ExtLink href={EOI.format}>Format de les proves</ExtLink>
            <ExtLink href="https://eoi-eivissa.com/index.php?Itemid=346&catid=51&id=427&lang=ca&option=com_content&view=article">Matrícula lliure a l'EOI Eivissa</ExtLink>
          </div>
          <Btn variant="soft" onClick={() => go("calendari")}>Veure el calendari amb inscripcions i dates</Btn>
        </Card>
      </Section>
    </Page>
  );
}

/* ---------- Examen Parla ---------- */
type Mode = "live" | "exam";
const AREAS: { key: AreaKey; label: string; tone: "comp" | "sist" | "escr" | "oral"; minutes: number }[] = [
  { key: "comprensio", label: "Àrea 1 · Comprensió oral i lectora", tone: "comp", minutes: 80 },
  { key: "sistema", label: "Àrea 2 · Domini del sistema lingüístic", tone: "sist", minutes: 40 },
  { key: "escrita", label: "Àrea 3 · Expressió escrita", tone: "escr", minutes: 100 },
  { key: "oral", label: "Àrea 4 · Expressió oral", tone: "oral", minutes: 20 }
];

interface AreaOutcome { score: number; wrong: ItemResult[]; notes?: string[] }

export function MockRunner({ id }: { id: string }) {
  const m = MOCKS.find((x) => x.id === id);
  const [mode, setMode] = useState<Mode>("live");
  const [area, setArea] = useState<AreaKey | null>(null);
  const [out, setOut] = useState<Partial<Record<AreaKey, AreaOutcome>>>({});
  const [report, setReport] = useState(false);
  if (!m) return <Page title="No trobat" back={{ to: "examens", label: "Exàmens" }}><Note>Aquest examen no existeix.</Note></Page>;
  const back = { to: "examens", label: "Exàmens" };
  const finishArea = (k: AreaKey, o: AreaOutcome) => { setOut((x) => ({ ...x, [k]: o })); setArea(null); window.scrollTo({ top: 0 }); };

  if (area) {
    const a = AREAS.find((x) => x.key === area)!;
    return (
      <Page title={a.label} subtitle={`${m.title} · ${mode === "live" ? "correcció en directe" : "mode examen"}`} back={{ to: `exam-${m.id}`, label: m.title, onClick: () => setArea(null) }}>
        <AreaTimer minutes={a.minutes} />
        {area === "comprensio" && <Comprehension m={m} live={mode === "live"} onDone={(o) => finishArea("comprensio", o)} />}
        {area === "sistema" && <SystemArea live={mode === "live"} onDone={(o) => finishArea("sistema", o)} />}
        {area === "escrita" && <WritingArea writing={m.writing} onDone={(o) => finishArea("escrita", o)} />}
        {area === "oral" && <OralArea oral={m.oral} onDone={(o) => finishArea("oral", o)} />}
      </Page>
    );
  }

  if (report) {
    const scores = AREAS.map((a) => ({ ...a, o: out[a.key] }));
    return (
      <Page title="Informe" subtitle={m.title} back={{ to: "examens", label: "Exàmens" }}>
        <Card className="space-y-3 p-4">
          {scores.map((a) => (
            <div key={a.key} className="flex items-center justify-between gap-2">
              <span className="font-medium">{a.label.split(" · ")[1]}</span>
              {a.o ? <Pill tone={a.o.score >= 60 ? "good" : "warn"}>{a.o.score} / 100</Pill> : <Pill tone="muted">No feta</Pill>}
            </div>
          ))}
          <p className="text-[13.5px] text-muted">Cal un 60 a cada àrea. Les àrees no es compensen.</p>
        </Card>
        {scores.filter((a) => a.o && a.o.score < 60).length > 0 && (
          <Section title="Com millorar">
            <Card className="space-y-3 p-4 text-[15px]">
              {scores.filter((a) => a.o && a.o.score < 60).map((a) => (
                <div key={a.key}><b>{a.label.split(" · ")[1]}:</b> {STRATEGY[a.key === "comprensio" ? "listening" : a.key === "sistema" ? "system" : a.key === "escrita" ? "writing" : "oral"]}</div>
              ))}
            </Card>
          </Section>
        )}
        {scores.map((a) => a.o && a.o.wrong.length > 0 && (
          <Section key={a.key} title={`Fallades · ${a.label.split(" · ")[1]}`}><ResultsList results={a.o.wrong} /></Section>
        ))}
        <div className="mt-5"><Btn block variant="soft" onClick={() => { setOut({}); setReport(false); }}>Torna a començar</Btn></div>
      </Page>
    );
  }

  const done = AREAS.filter((a) => out[a.key]).length;
  return (
    <Page title={m.title} subtitle="Fes les àrees en l'ordre que vulguis. En acabar, reps l'informe." back={back}>
      <Card className="space-y-3 p-4">
        <div className="text-[14px] font-medium">Com vols corregir?</div>
        <Segmented value={mode} onChange={setMode} options={[{ value: "live", label: "En directe" }, { value: "exam", label: "En acabar" }]} />
        <p className="text-[13.5px] text-muted">{mode === "live" ? "Veus si encertes i per què després de cada resposta." : "Com a l'examen real: sense correccions fins al final."}</p>
      </Card>
      <Section title="Àrees">
        <List>
          {AREAS.map((a) => (
            <Row key={a.key} left={<Icon tone={out[a.key] ? "good" : a.tone}>{out[a.key] ? "✓" : a.label[5]}</Icon>} title={a.label} detail={`${a.minutes} min`}
              right={out[a.key] ? <Pill tone={out[a.key]!.score >= 60 ? "good" : "warn"}>{out[a.key]!.score}</Pill> : undefined} onClick={() => setArea(a.key)} />
          ))}
        </List>
      </Section>
      <div className="mt-5"><Btn block disabled={done === 0} onClick={() => {
        setState((s) => ({ ...s, mocks: [...s.mocks, { at: Date.now(), examId: m.id, areas: Object.fromEntries(Object.entries(out).map(([k, v]) => [k, v!.score])) }] }));
        if (done === 4) award("mock", "simulacre");
        setReport(true);
      }}>Veure l'informe ({done}/4 àrees)</Btn></div>
    </Page>
  );
}

function AreaTimer({ minutes }: { minutes: number }) {
  const [left, setLeft] = useState<number | null>(null);
  useEffect(() => {
    if (left === null) return;
    if (left <= 0) { toast("S'ha acabat el temps de l'àrea"); return; }
    const t = setTimeout(() => setLeft(left - 1), 1000);
    return () => clearTimeout(t);
  }, [left]);
  return (
    <div className="mb-3 flex items-center justify-between rounded-2xl bg-card px-4 py-2.5">
      <span className="text-[14px] text-muted">Temps de l'àrea</span>
      <button className={`font-semibold tabular ${left !== null && left < 300 ? "text-bad" : "text-accent"}`} onClick={() => setLeft(left === null ? minutes * 60 : null)}>{left === null ? `Inicia ${minutes}:00` : fmtClock(left)}</button>
    </div>
  );
}

function Comprehension({ m, live, onDone }: { m: MockExam; live: boolean; onDone: (o: AreaOutcome) => void }) {
  type Part = { kind: "l"; title: string; script: string; items: ChoiceItem[] } | { kind: "r"; title: string; text: string; items: ChoiceItem[] };
  const parts: Part[] = [...m.listening.map((l) => ({ kind: "l" as const, ...l })), ...m.reading.map((r) => ({ kind: "r" as const, ...r }))];
  const [i, setI] = useState(0);
  const [acc, setAcc] = useState<ItemResult[]>([]);
  const p = parts[i];
  const next = (r: ItemResult[]) => {
    const all = [...acc, ...r];
    stopAll();
    if (i + 1 >= parts.length) onDone({ score: Math.round((all.filter((x) => x.ok).length / all.length) * 100), wrong: all.filter((x) => !x.ok) });
    else { setAcc(all); setI(i + 1); window.scrollTo({ top: 0 }); }
  };
  return (
    <>
      <div className="mb-2 text-[17px] font-semibold">{p.title}</div>
      {p.kind === "l" ? (
        <Card className="mb-4 space-y-2 p-4">
          <p className="text-[14.5px] text-muted">Llegeix les preguntes i escolta l'àudio. Tens dues audicions.</p>
          <AudioPlayer key={i} text={p.script} maxPlays={2} />
          <details><summary className="cursor-pointer text-[13.5px] text-accent">Transcripció (només per revisar al final)</summary><p className="mt-2 text-[15px]">{p.script}</p></details>
        </Card>
      ) : (
        <Card className="mb-4 whitespace-pre-wrap p-4 text-[16px] leading-relaxed">{p.text}</Card>
      )}
      <ItemQuiz key={i} items={p.items} live={live} title="Pregunta" onFinish={next} />
    </>
  );
}

function SystemArea({ live, onDone }: { live: boolean; onDone: (o: AreaOutcome) => void }) {
  const items = useMemo<ChoiceItem[]>(() => examSet(30).map((b) => ({ type: "choice", q: b.prompt, options: shuffle([b.answer, ...b.distractors]), answer: b.answer, e: b.explanation })), []);
  return (
    <>
      <Card className="mb-4 p-4 text-[14.5px] text-muted">30 preguntes. Cal encertar-ne 18 (60 %).</Card>
      <ItemQuiz items={items} live={live} rules={live ? ALL_RULES.filter((r) => r.forms?.length) : []} title="Pregunta" onFinish={(r) => {
        const today = isoDate();
        setState((s) => r.filter((x) => !x.ok).reduce((acc, x) => addError(acc, { wrong: x.given, right: (x.item as ChoiceItem).answer, note: x.item.e, source: "examen" }, today), s));
        onDone({ score: Math.round((r.filter((x) => x.ok).length / r.length) * 100), wrong: r.filter((x) => !x.ok) });
      }} />
    </>
  );
}

function WritingArea({ writing, onDone }: { writing: MockExam["writing"]; onDone: (o: AreaOutcome) => void }) {
  const drafts = useStore((s) => s.drafts);
  const [res, setRes] = useState<Record<string, Correction>>({});
  const [busy, setBusy] = useState<string | null>(null);
  const correct = async (w: MockExam["writing"][number]) => {
    const text = drafts[w.id] ?? "";
    if (countWords(text) < 60) { toast("Escriu una mica més abans de corregir"); return; }
    setBusy(w.id);
    try {
      const r = normalize(await askJSON(rubricPrompt({ id: w.id, title: "Examen", words: w.words, minutes: 50, exercise: `Àrea 3 · ${w.words} paraules`, brief: w.brief }) + `\n\nText de l'alumne:\n"""${text.slice(0, 6000)}"""`));
      if (!r) throw new AiError("invalid_json", "La correcció no ha sortit bé. Torna-ho a provar.");
      setRes((x) => ({ ...x, [w.id]: r }));
      const today = isoDate();
      setState((s) => r.errors.reduce((acc, e) => addError(acc, { wrong: e.original, right: e.correccio, note: e.explicacio, source: "examen" }, today), { ...s, writings: [...s.writings, { at: Date.now(), promptId: w.id, score: Math.round(r.nota), words: countWords(text) }].slice(-100) }));
    } catch (e) { toast(e instanceof AiError ? e.message : "No s'ha pogut corregir."); }
    finally { setBusy(null); }
  };
  const all = writing.every((w) => res[w.id]);
  const score = Math.round(writing.reduce((a, w) => a + (res[w.id]?.nota ?? 0) * w.weight, 0) / 100);
  return (
    <>
      {writing.map((w, i) => (
        <Section key={w.id} title={`Exercici ${i + 1} · ${w.words} paraules · ${w.weight} punts`}>
          <Card className="space-y-3 p-4">
            <p>{w.brief}</p>
            <LiveEditor id={w.id} value={drafts[w.id] ?? ""} onChange={(v) => setState((s) => ({ ...s, drafts: { ...s.drafts, [w.id]: v } }))} target={w.words} />
            <Btn block disabled={busy !== null} onClick={() => correct(w)}>{busy === w.id ? "Corregint…" : res[w.id] ? "Torna a corregir" : "Corregeix"}</Btn>
          </Card>
          {res[w.id] && <CorrectionCard c={res[w.id]} text={drafts[w.id] ?? ""} />}
        </Section>
      ))}
      <div className="mt-5"><Btn block disabled={!all} onClick={() => onDone({ score, wrong: [] })}>{all ? `Tanca l'àrea (${score}/100)` : "Corregeix els dos textos per tancar l'àrea"}</Btn></div>
    </>
  );
}

const ORAL_CRITERIA = ["He llegit amb bona pronúncia i sense entrebancs", "He interactuat: he proposat, he respost i he arribat a un acord", "La meva exposició tenia introducció, arguments i conclusió", "He fet servir connectors i lèxic variat", "He parlat amb fluïdesa, sense pauses llargues"];
function OralArea({ oral, official = false, onDone }: { oral: MockExam["oral"]; official?: boolean; onDone: (o: AreaOutcome) => void }) {
  const [checks, setChecks] = useState(ORAL_CRITERIA.map(() => false));
  return (
    <>
      <Section title="Exercici 1 · Lectura en veu alta (20 punts)">
        <Card className="space-y-3 p-4"><p className={official ? "" : "text-[17px] leading-relaxed"}>{oral.reading}</p>{!official && <AudioPlayer text={oral.reading} label="Model (escolta'l després de llegir)" />}</Card>
      </Section>
      <Section title="Exercici 2 · Interacció (30 punts)">
        <Card className="space-y-3 p-4"><p>{oral.interaction}</p><Btn variant="soft" onClick={() => go("parla")}>Fes-la amb l'interlocutor virtual</Btn></Card>
      </Section>
      <Section title="Exercici 3 · Intervenció individual (50 punts)">
        <Card className="space-y-3 p-4"><p className={official ? "" : "text-[18px] font-semibold"}>{oral.talk}</p><p className="text-[14px] text-muted">Prepara un esquema 5 minuts i parla entre 3 i 5 minuts. Grava't amb el mòbil.</p><Btn variant="soft" onClick={() => go("oral")}>Obre el rellotge d'exposició</Btn></Card>
      </Section>
      <Section title="Autoavaluació">
        <Card className="space-y-2.5 p-4">
          {ORAL_CRITERIA.map((t, i) => <label key={t} className="flex items-center gap-3"><Check on={checks[i]} onClick={() => setChecks(checks.map((x, j) => (j === i ? !x : x)))} label={t} /><span className="text-[15px]">{t}</span></label>)}
          <Btn block onClick={() => onDone({ score: checks.filter(Boolean).length * 20, wrong: [] })}>Tanca l'àrea</Btn>
        </Card>
      </Section>
    </>
  );
}

/* ---------- Examen oficial GOIB ---------- */
const A1_GROUPS = ["Exercici 1", "Exercici 2", "Exercici 3", "Exercici 4"];
export function OfficialExam({ id }: { id: string }) {
  const e = EXAMS.find((x) => x.id === id);
  const savedKey = useStore((s) => s.officialKeys[id]);
  const [mode, setMode] = useState<"answer" | "key">("answer");
  const [per, setPer] = useState(5);
  const [ans, setAns] = useState<Record<string, string>>({});
  const [key, setKey] = useState<Record<string, string>>(savedKey ?? OFFICIAL_KEYS[id] ?? {});
  const [checked, setChecked] = useState(false);
  if (!e) return <Page title="No trobat" back={{ to: "examens", label: "Exàmens" }}><Note>Aquest examen no existeix.</Note></Page>;
  const ids = [...A1_GROUPS.flatMap((_, g) => Array.from({ length: per }, (_, i) => `a1-${g + 1}-${i + 1}`)), ...Array.from({ length: 30 }, (_, i) => `a2-${i + 1}`)];
  const grid = mode === "answer" ? ans : key;
  const set = (k: string, v: string) => (mode === "answer" ? setAns : setKey)((x) => ({ ...x, [k]: v.trim().toLowerCase().slice(0, 12) }));
  const score = (prefix: string) => {
    const xs = ids.filter((k) => k.startsWith(prefix) && key[k]);
    return xs.length ? Math.round((xs.filter((k) => isRight(ans[k], key[k])).length / xs.length) * 100) : null;
  };
  const input = (k: string, label: string) => {
    const wrong = checked && key[k] && !isRight(ans[k], key[k]);
    const right = checked && key[k] && isRight(ans[k], key[k]);
    return (
      <label key={k} className="flex flex-col items-center gap-0.5">
        <span className="text-[11px] text-muted tabular">{label}</span>
        <input aria-label={`Resposta ${label}`} value={grid[k] ?? ""} onChange={(ev) => set(k, ev.target.value)} autoCapitalize="none" autoComplete="off"
          className={`w-12 rounded-lg px-1 py-2 text-center text-[15px] font-semibold ${wrong ? "bg-bad/15 text-bad" : right ? "bg-good/15 text-good" : "bg-bg"}`} />
        {wrong && <span className="text-[11px] text-good">{key[k]}</span>}
      </label>
    );
  };
  const s1 = score("a1-"), s2 = score("a2-");
  return (
    <Page title={e.label} subtitle="Examen oficial del GOIB" back={{ to: "examens", label: "Exàmens" }}>
      <Card className="space-y-3 p-4">
        <div className="flex flex-wrap gap-x-4 gap-y-1"><ExtLink href={e.pdf}>Obre l'enunciat (PDF)</ExtLink><ExtLink href={LINKS.goibExams}>Web oficial</ExtLink></div>
        <div className="space-y-2">
          <div className="text-[14px] font-medium">Àrea 1 · Àudios</div>
          <AudioPlayer src={e.audio1} label="Exercici 1" />
          <AudioPlayer src={e.audio2} label="Exercici 2" />
        </div>
      </Card>
      {OFFICIAL_MOCKS.some((x) => x.examId === id) && <Card className="mb-3 p-4"><Btn block onClick={() => go(`osim-${id}`)}>Fes-lo com a simulacre sencer (4 àrees)</Btn></Card>}
      <AreaTimer minutes={80} />
      <Card className="space-y-3 p-4">
        <Segmented value={mode} onChange={(v) => { setMode(v); setChecked(false); }} options={[{ value: "answer", label: "Les meves respostes" }, { value: "key", label: "Clau del solucionari" }]} />
        <p className="text-[13.5px] text-muted">{mode === "answer" ? "Escriu la lletra o la paraula de cada resposta." : "Copia una sola vegada les respostes del solucionari oficial; es desaran per a la propera vegada."}</p>
        <label className="flex items-center justify-between text-[14px]"><span>Preguntes per exercici a l'Àrea 1</span>
          <select value={per} onChange={(ev) => setPer(+ev.target.value)} className="rounded-lg bg-bg px-2 py-1">{[4, 5, 6, 7, 8, 10].map((n) => <option key={n}>{n}</option>)}</select>
        </label>
      </Card>
      {A1_GROUPS.map((g, gi) => (
        <Section key={g} title={`Àrea 1 · ${g}`}><Card className="flex flex-wrap gap-2 p-4">{Array.from({ length: per }, (_, i) => input(`a1-${gi + 1}-${i + 1}`, `${i + 1}`))}</Card></Section>
      ))}
      <Section title="Àrea 2 · 30 preguntes"><Card className="flex flex-wrap gap-2 p-4">{Array.from({ length: 30 }, (_, i) => input(`a2-${i + 1}`, `${i + 1}`))}</Card></Section>
      <div className="mt-5 grid gap-2">
        {mode === "key" ? (
          <Btn onClick={() => { setState((s) => ({ ...s, officialKeys: { ...s.officialKeys, [id]: key } })); toast("Clau desada"); setMode("answer"); }}>Desa la clau</Btn>
        ) : (
          <Btn disabled={!Object.keys(key).length} onClick={() => { setChecked(true); award("mock", "simulacre"); window.scrollTo({ top: 0 }); }}>{Object.keys(key).length ? "Corregeix" : "Introdueix primer la clau del solucionari"}</Btn>
        )}
      </div>
      {checked && (
        <Section title="Resultat">
          <Card className="space-y-2 p-4">
            <div className="flex justify-between"><span>Àrea 1 · Comprensió</span>{s1 === null ? <Pill tone="muted">Sense clau</Pill> : <Pill tone={s1 >= 60 ? "good" : "warn"}>{s1} / 100</Pill>}</div>
            <div className="flex justify-between"><span>Àrea 2 · Sistema lingüístic</span>{s2 === null ? <Pill tone="muted">Sense clau</Pill> : <Pill tone={s2 >= 60 ? "good" : "warn"}>{s2} / 100</Pill>}</div>
            {s1 !== null && s1 < 60 && <p className="text-[14.5px]"><b>Comprensió:</b> {STRATEGY.listening}</p>}
            {s2 !== null && s2 < 60 && <p className="text-[14.5px]"><b>Sistema:</b> {STRATEGY.system}</p>}
          </Card>
          <Note>Per a l'Àrea 3, copia la consigna oficial a Escriu → «Consigna pròpia» i la IA et corregeix amb la rúbrica.</Note>
          <div className="mt-2"><Btn variant="soft" onClick={() => go("escriu")}>Corregeix les redaccions</Btn></div>
        </Section>
      )}
    </Page>
  );
}

/* ---------- Simulacre oficial sencer (examen GOIB amb clau) ---------- */
const OFFICIAL_AREAS: { key: AreaKey; label: string; minutes: number }[] = [
  { key: "comprensio", label: "Àrea 1 · Comprensió oral i lectora", minutes: 80 },
  { key: "sistema", label: "Àrea 2 · Domini del sistema lingüístic", minutes: 40 },
  { key: "escrita", label: "Àrea 3 · Expressió escrita", minutes: 100 },
  { key: "oral", label: "Àrea 4 · Expressió oral (un altre dia)", minutes: 20 }
];
/** Accepta les claus amb dues respostes vàlides («b/c»). */
const isRight = (given: string | undefined, key: string | undefined) => !!given && !!key && key.split("/").includes(given);

function AnswerSheet({ ids, labels, options, value, onChange, keyMap, checked }: {
  ids: string[]; labels: string[]; options: string[]; value: Record<string, string>; onChange: (id: string, v: string) => void;
  keyMap: Record<string, string>; checked: boolean;
}) {
  const vf = options.length === 2;
  return (
    <div className="grid grid-cols-1 gap-1.5 sm:grid-cols-2">
      {ids.map((id, i) => {
        const k = keyMap[id] ?? "";
        return (
          <div key={id} className="flex items-center gap-2 rounded-xl bg-bg px-2.5 py-1.5">
            <span className="w-7 text-right text-[13px] text-muted tabular">{labels[i]}</span>
            {options.map((o) => {
              const on = value[id] === o;
              const tone = checked ? (k.split("/").includes(o) ? "bg-good/20 text-good" : on ? "bg-bad/15 text-bad" : "bg-card") : on ? "bg-accent text-white" : "bg-card";
              return <button key={o} disabled={checked} onClick={() => onChange(id, o)} aria-pressed={on} aria-label={`${labels[i]}: ${vf ? (o === "a" ? "vertader" : "fals") : o}`}
                className={`min-w-10 rounded-lg px-2.5 py-1.5 text-[14px] font-semibold ${tone}`}>{vf ? (o === "a" ? "V" : "F") : o}</button>;
            })}
          </div>
        );
      })}
    </div>
  );
}

const A1_IDS = [1, 2, 3, 4].flatMap((g) => [1, 2, 3, 4, 5].map((i) => `a1-${g}-${i}`));
const A2_IDS = Array.from({ length: 30 }, (_, i) => `a2-${i + 1}`);
const itemLabel = (i: string) => (i.startsWith("a1-") ? `Àrea 1 · ítem ${(+i.split("-")[1] - 1) * 5 + +i.split("-")[2]}` : `Àrea 2 · ítem ${i.split("-")[1]}`);

export function OfficialMock({ id }: { id: string }) {
  const e = EXAMS.find((x) => x.id === id);
  const o = OFFICIAL_MOCKS.find((x) => x.examId === id);
  const saved = useStore((s) => s.officialKeys[id]);
  const keyMap = saved ?? OFFICIAL_KEYS[id];
  const [area, setArea] = useState<AreaKey | null>(null);
  const [out, setOut] = useState<Partial<Record<AreaKey, AreaOutcome>>>({});
  const [ans, setAns] = useState<Record<string, string>>({});
  const [checked, setChecked] = useState<Partial<Record<AreaKey, boolean>>>({});
  const [report, setReport] = useState(false);
  const back = { to: "examens", label: "Exàmens" };
  if (!e || !keyMap) return <Page title="No disponible" back={back}><Note>Aquest examen no té clau oficial per corregir-lo automàticament.</Note></Page>;
  const writing: MockExam["writing"] = [1, 2]
    .map((n) => WRITING_PROMPTS.find((w) => w.id === `g-${o?.sid ?? ""}-${n}`))
    .filter((w): w is NonNullable<typeof w> => !!w)
    .map((w) => ({ id: `osim-${w.id}`, brief: w.brief, words: w.words === 170 ? 170 : 250, weight: w.words === 170 ? 40 : 60 }));
  const outcome = (ids: string[], per: number): AreaOutcome => {
    const wrong = ids.filter((i) => !isRight(ans[i], keyMap[i]));
    return { score: Math.round(Math.min(100, (ids.length - wrong.length) * per)), wrong: [], notes: wrong.map((i) => `${itemLabel(i)}: ${ans[i] ? `has marcat ${ans[i]}` : "en blanc"} · correcta ${keyMap[i]}`) };
  };
  const setAnswer = (k: string, v: string) => setAns((p) => ({ ...p, [k]: v }));

  if (area) {
    const a = OFFICIAL_AREAS.find((x) => x.key === area)!;
    const close = (k: AreaKey, ids: string[], per: number) => {
      if (!checked[k]) { setChecked((c) => ({ ...c, [k]: true })); window.scrollTo({ top: 0 }); return; }
      setOut((p) => ({ ...p, [k]: outcome(ids, per) })); setArea(null); window.scrollTo({ top: 0 });
    };
    const finish = (k: AreaKey, x: AreaOutcome) => { setOut((p) => ({ ...p, [k]: x })); setArea(null); window.scrollTo({ top: 0 }); };
    return (
      <Page title={a.label} subtitle={`${o?.title ?? "Simulacre"} · ${e.label}`} back={{ to: `osim-${id}`, label: e.label, onClick: () => { stopAll(); setArea(null); } }}>
        <AreaTimer minutes={a.minutes} />
        <Card className="mb-3 p-4"><ExtLink href={e.pdf}>Obre l'enunciat oficial (PDF)</ExtLink></Card>
        {area === "comprensio" && (
          <>
            <Card className="mb-3 space-y-2 p-4">
              <p className="text-[14px] text-muted">Com a l'examen: cada àudio s'escolta dues vegades. Llegeix abans les preguntes al PDF.</p>
              <AudioPlayer src={e.audio1} label="Exercici 1 (ítems 1-5)" maxPlays={2} />
              <AudioPlayer src={e.audio2} label="Exercici 2 (ítems 6-10)" maxPlays={2} />
            </Card>
            {checked.comprensio && <Card className="mb-3 p-4 font-semibold">{outcome(A1_IDS, 5).score} / 100 · en verd, la resposta correcta</Card>}
            {[1, 2, 3, 4].map((g) => (
              <Section key={g} title={`Exercici ${g} · ${g % 2 ? "vertader o fals" : "tria a, b o c"}`}>
                <AnswerSheet ids={A1_IDS.filter((x) => x.startsWith(`a1-${g}-`))} labels={[1, 2, 3, 4, 5].map((i) => String((g - 1) * 5 + i))}
                  options={g % 2 ? ["a", "b"] : ["a", "b", "c"]} value={ans} onChange={setAnswer} keyMap={keyMap} checked={!!checked.comprensio} />
              </Section>
            ))}
            <div className="mt-5"><Btn block onClick={() => close("comprensio", A1_IDS, 5)}>{checked.comprensio ? "Tanca l'àrea i continua" : "Lliura i corregeix"}</Btn></div>
          </>
        )}
        {area === "sistema" && (
          <>
            {checked.sistema && <Card className="mb-3 p-4 font-semibold">{outcome(A2_IDS, 100 / 30).score} / 100 · cal un 60 (18 encerts)</Card>}
            <Section title="30 ítems"><AnswerSheet ids={A2_IDS} labels={A2_IDS.map((x) => x.split("-")[1])} options={["a", "b", "c"]} value={ans} onChange={setAnswer} keyMap={keyMap} checked={!!checked.sistema} /></Section>
            <div className="mt-5"><Btn block onClick={() => close("sistema", A2_IDS, 100 / 30)}>{checked.sistema ? "Tanca l'àrea i continua" : "Lliura i corregeix"}</Btn></div>
          </>
        )}
        {area === "escrita" && (writing.length === 2
          ? <><Note>Consignes resumides: les imatges i els titulars originals són al PDF. Per sota de 155 / 235 paraules, l'exercici val 0.</Note><WritingArea writing={writing} onDone={(x) => finish("escrita", x)} /></>
          : <Note>No hi ha consignes d'aquesta convocatòria a l'app.</Note>)}
        {area === "oral" && <OralArea official onDone={(x) => finish("oral", x)} oral={{
          reading: "Tria un dels supòsits del PDF i llegeix-ne el text en veu alta (exercici 1). Grava't per escoltar-te després.",
          interaction: "Exercici 2 del mateix supòsit: defensa la postura A o B amb l'interlocutor virtual. Explica-li el tema del debat i quina postura defensa ell.",
          talk: "Exercici 3: prepara la intervenció individual en 5 minuts amb un esquema i parla entre 3 i 5 minuts."
        }} />}
      </Page>
    );
  }

  if (report) {
    const low = OFFICIAL_AREAS.filter((a) => out[a.key] && out[a.key]!.score < 60);
    return (
      <Page title="Informe del simulacre" subtitle={`${o?.title ?? ""} · ${e.label}`} back={back}>
        <Card className="space-y-3 p-4">
          {OFFICIAL_AREAS.map((a) => (
            <div key={a.key} className="flex items-center justify-between gap-2">
              <span className="font-medium">{a.label.split(" · ")[1].replace(" (un altre dia)", "")}</span>
              {out[a.key] ? <Pill tone={out[a.key]!.score >= 60 ? "good" : "warn"}>{out[a.key]!.score} / 100</Pill> : <Pill tone="muted">No feta</Pill>}
            </div>
          ))}
          <p className="text-[13.5px] text-muted">Cal un 60 a cada àrea; no es compensen entre elles.</p>
        </Card>
        {low.length > 0 && (
          <Section title="On posar-hi feina">
            <Card className="space-y-3 p-4 text-[15px]">
              {low.map((a) => <div key={a.key}><b>{a.label.split(" · ")[1]}:</b> {STRATEGY[a.key === "comprensio" ? "listening" : a.key === "sistema" ? "system" : a.key === "escrita" ? "writing" : "oral"]}</div>)}
            </Card>
          </Section>
        )}
        {OFFICIAL_AREAS.map((a) => (out[a.key]?.notes?.length ? (
          <Section key={a.key} title={`Fallades · ${a.label.split(" · ")[1]}`}><Card className="space-y-1 p-4 text-[14px] tabular">{out[a.key]!.notes!.map((n) => <div key={n}>{n}</div>)}</Card></Section>
        ) : null))}
      </Page>
    );
  }

  const n = OFFICIAL_AREAS.filter((a) => out[a.key]).length;
  return (
    <Page title={`${o?.title ?? "Simulacre"} · ${e.label}`} subtitle="Examen oficial sencer, amb el temps i la correcció reals." back={back}>
      <Card className="space-y-2 p-4 text-[14.5px]">
        <p><b>Com el dia de l'examen:</b> fes les àrees 1, 2 i 3 seguides (80 + 40 + 100 minuts, amb pauses curtes) i l'àrea 4 un altre dia. Inicia el rellotge de cada àrea.</p>
        <p className="text-muted">Tingues el PDF oficial obert (millor imprès) i auriculars. Les respostes es marquen aquí, com al full òptic.</p>
      </Card>
      <Section title="Àrees">
        <List>
          {OFFICIAL_AREAS.map((a) => (
            <Row key={a.key} left={<Icon tone={out[a.key] ? "good" : "comp"}>{out[a.key] ? "✓" : a.label[5]}</Icon>} title={a.label} detail={`${a.minutes} min`}
              right={out[a.key] ? <Pill tone={out[a.key]!.score >= 60 ? "good" : "warn"}>{out[a.key]!.score}</Pill> : undefined} onClick={() => setArea(a.key)} />
          ))}
        </List>
      </Section>
      <div className="mt-5"><Btn block disabled={n === 0} onClick={() => {
        setState((s) => ({ ...s, mocks: [...s.mocks, { at: Date.now(), examId: `oficial-${id}`, areas: Object.fromEntries(Object.entries(out).map(([k, v]) => [k, v!.score])) }] }));
        if (n === 4) award("mock", "simulacre");
        setReport(true);
      }}>Veure l'informe ({n}/4 àrees)</Btn></div>
    </Page>
  );
}
