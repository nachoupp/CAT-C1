import { useEffect, useState } from "react";
import { Card, Btn, Bar, Pill } from "./ui";
import { isCorrectItem } from "../lib/errors";
import type { PracticeItem } from "../content/units";
import { ruleFor, whyNot, type TeachRule } from "../content/rules";
import { askJSON, AiError } from "../lib/ai";
import { useShuffled } from "../lib/useShuffled";
import { accentNotes, type AccentInfo } from "../lib/accentInfo";

const EMPTY: string[] = [];
export interface ItemResult { item: PracticeItem; given: string; ok: boolean }

const correctText = (it: PracticeItem) => (it.type === "choice" ? it.answer : it.answers[0]);
const LABEL: Record<PracticeItem["type"], string> = { choice: "Tria", gap: "Completa", fix: "Corregeix", transform: "Transforma" };

/** Executa una sèrie d'exercicis. `live`: correcció i explicació després de cada resposta. */
export function ItemQuiz({ items, live = true, title, onFinish, rules = [] }: { items: PracticeItem[]; live?: boolean; title?: string; onFinish: (r: ItemResult[]) => void; rules?: TeachRule[] }) {
  const [k, setK] = useState(0);
  const [ruleOpen, setRuleOpen] = useState<string | null>(null);
  const [results, setResults] = useState<ItemResult[]>([]);
  const [given, setGiven] = useState("");
  const [checked, setChecked] = useState(false);
  const it = items[k];
  const opts = useShuffled(it && it.type === "choice" ? it.options : EMPTY);
  if (!it) return null;

  const submit = (value: string) => {
    if (!value.trim()) return;
    const ok = it.type === "choice" ? value === it.answer : isCorrectItem(value, it);
    const r = [...results, { item: it, given: value, ok }];
    setResults(r); setGiven(value);
    if (live) { setChecked(true); const m = ruleFor(rules, correctText(it), it.e); if (m) setRuleOpen(m.id); } else advance(r);
  };
  const advance = (r: ItemResult[] = results) => {
    setChecked(false); setGiven(""); setRuleOpen(null);
    if (k + 1 >= items.length) onFinish(r); else setK(k + 1);
  };
  const last = results[results.length - 1];

  return (
    <div>
      <div className="mb-2 flex items-center justify-between text-[13.5px] text-muted tabular">
        <span>{title ?? "Exercici"} {k + 1} de {items.length}</span>
        {live && <span>{results.filter((r) => r.ok).length} encerts</span>}
      </div>
      <Bar value={(k / items.length) * 100} />
      {rules.length > 0 && <RulesBar rules={rules} open={ruleOpen} setOpen={setRuleOpen} highlight={checked ? ruleFor(rules, correctText(it), it.e)?.id : undefined} />}
      <Card className="mt-4 p-4">
        <div className="mb-1"><Pill tone="muted">{LABEL[it.type]}</Pill></div>
        <div className="mb-4 text-[19px] font-semibold leading-snug text-balance">{it.q}</div>
        {it.type === "choice" ? (
          <div className="space-y-2">
            {opts.map((o) => {
              const st = !checked ? "bg-bg" : o === it.answer ? "bg-good/15 text-good font-semibold" : o === given ? "bg-bad/10 text-bad" : "bg-bg opacity-60";
              return <button key={o} disabled={checked} onClick={() => submit(o)} className={`block w-full rounded-xl px-4 py-3.5 text-left ${st}`}>{o}</button>;
            })}
          </div>
        ) : (
          <form onSubmit={(e) => { e.preventDefault(); submit(given); }} className="space-y-2">
            <input id={`item-${k}`} aria-label="La teva resposta" autoComplete="off" autoCapitalize="none" spellCheck={false} disabled={checked}
              value={given} onChange={(e) => setGiven(e.target.value)} placeholder={it.exact ? "Escriu la frase amb la puntuació correcta…" : "Escriu la paraula o la frase sencera…"}
              className={`w-full rounded-xl px-4 py-3.5 text-[17px] ${checked ? (last?.ok ? "bg-good/15 text-good" : "bg-bad/10 text-bad") : "bg-bg"}`} />
            {!checked && <Btn type="submit" block disabled={!given.trim()}>Comprova</Btn>}
          </form>
        )}
        {checked && last && (
          <div className="mt-4 space-y-1 rounded-xl bg-accent/10 px-3.5 py-3 text-[15px]">
            <div><b>{last.ok ? "Correcte." : "No del tot."}</b>{!last.ok && <> Resposta: <b>{correctText(it)}</b>.</>}</div>
            <div>{it.e}</div>
          </div>
        )}
        {checked && <div className="mt-3"><Btn block onClick={() => advance()}>Continua</Btn></div>}
        {checked && <AccentWhy text={[it.q, correctText(it)].join(" ")} />}
        {checked && it.type === "choice" && <WhyNot key={k} item={it} rules={rules} />}
        {checked && it.type !== "choice" && last && !last.ok && last.given.trim() && <WhyYours key={k} q={it.q} given={last.given} right={correctText(it)} kind={LABEL[it.type]} />}
      </Card>
    </div>
  );
}

export function ResultsList({ results }: { results: ItemResult[] }) {
  return (
    <Card className="divide-y divide-line">
      {results.map((r, i) => (
        <div key={i} className="px-4 py-3">
          <div className="font-medium">{r.item.q}</div>
          <div className={`text-[14px] ${r.ok ? "text-good" : "text-bad"}`}>{r.ok ? `✓ ${r.given}` : `✗ ${r.given || "En blanc"} · Correcta: ${correctText(r.item)}`}</div>
          {!r.ok && <div className="text-[13.5px] text-muted">{r.item.e}</div>}
        </div>
      ))}
    </Card>
  );
}

/** Regles de la unitat sempre a la vista; després de respondre, s'obre la que s'aplica. */
export function RulesBar({ rules, open, setOpen, highlight }: { rules: TeachRule[]; open: string | null; setOpen: (id: string | null) => void; highlight?: string }) {
  const r = rules.find((x) => x.id === open);
  return (
    <div className="mt-3 rounded-2xl bg-card p-3">
      <div className="mb-2 flex items-center justify-between"><span className="text-[12.5px] font-semibold uppercase tracking-wider text-muted">Regles a la vista</span>{r && <button className="text-[13px] text-accent" onClick={() => setOpen(null)}>Amaga</button>}</div>
      <div className="flex flex-wrap gap-1.5">
        {rules.map((x) => (
          <button key={x.id} onClick={() => setOpen(open === x.id ? null : x.id)} aria-pressed={open === x.id}
            className={`rounded-full px-2.5 py-1 text-[12.5px] font-medium ${open === x.id ? "bg-sist text-white" : highlight === x.id ? "bg-sist/20 text-sist ring-2 ring-sist" : "bg-bg text-fg"}`}>{x.title}</button>
        ))}
      </div>
      {r && <div className="prose-lesson pop mt-3 rounded-xl bg-sist/10 p-3 text-[15px] leading-relaxed">{highlight === r.id && <div className="mb-1 text-[12.5px] font-semibold text-sist">La regla d'aquesta pregunta</div>}<div dangerouslySetInnerHTML={{ __html: r.body }} /></div>}
    </div>
  );
}

/** Per què porta accent cada paraula accentuada de la resposta correcta (anàlisi determinista). */
export function AccentWhy({ text, title = "Per què porten accent les paraules d'aquest exercici?" }: { text: string; title?: string }) {
  const notes = accentNotes(text, 16);
  if (!notes.length) return null;
  return (
    <div className="mt-3 rounded-xl border border-line px-3.5 py-3 text-[14.5px]">
      <div className="mb-1.5 text-[12.5px] font-semibold uppercase tracking-wider text-muted">{title}</div>
      <ul className="space-y-2">{notes.map((n) => <li key={n.accented}><AccentLine n={n} /></li>)}</ul>
    </div>
  );
}

/** Glossari d'accents de tot un text (fitxes de lliçó, dictats): cada paraula amb accent amb la seva anàlisi. */
const glossCache = new Map<string, string>();
export function AccentGlossary({ text, label = "Accents d'aquesta fitxa" }: { text: string; label?: string }) {
  const notes = accentNotes(text.replace(/<[^>]+>/g, " ").replace(/&[a-z#0-9]+;/g, " "), 40);
  const key = notes.map((n) => n.accented).join(",");
  const [ai, setAi] = useState<string | null>(glossCache.get(key) ?? null);
  const [busy, setBusy] = useState(false);
  const [err, setErr] = useState<string | null>(null);
  if (!notes.length) return null;
  const ask = async () => {
    setBusy(true); setErr(null);
    try {
      const facts = notes.slice(0, 20).map((n) => `«${n.accented}»: ${n.kind}; ${n.why} ${n.quality}`).join(" | ");
      const r = await askJSON<{ text: string }>(`Ets un professor de català (C1, GOIB) que ensenya accents a una alumna hispanoparlant d'Eivissa. Dades verificades (no les contradiguis): ${facts}.
Per a cada paraula escriu 1-2 frases en català clar: per què porta aquest accent (regla), per què la vocal és oberta o tancada i un truc per recordar-ho (una paraula de la mateixa família o un parell mínim). Respon NOMÉS amb JSON {"text":"una línia per paraula, separades per salts de línia, format «paraula — explicació»"}`, { timeoutMs: 45000 });
      glossCache.set(key, r.text); setAi(r.text);
    } catch (e) { setErr(e instanceof AiError ? e.message : "No s'ha pogut consultar el professor."); }
    finally { setBusy(false); }
  };
  return (
    <details className="mt-2 rounded-xl border border-line px-3.5 py-2.5 text-[14px]">
      <summary className="cursor-pointer font-medium text-accent">{label} · {notes.length} {notes.length === 1 ? "paraula" : "paraules"}</summary>
      <ul className="mt-2 space-y-2">{notes.map((n) => <li key={n.accented}><AccentLine n={n} /></li>)}</ul>
      <div className="mt-3 border-t border-line pt-2.5">
        {ai ? <div className="whitespace-pre-line"><div className="mb-1 text-[12.5px] font-semibold uppercase tracking-wider text-muted">El professor ho explica</div>{ai}</div>
          : <button onClick={ask} disabled={busy} className="font-semibold text-accent">{busy ? "El professor ho està preparant…" : "Explica-ho amb el professor IA"}</button>}
        {err && <div className="mt-1 text-[13px] text-muted">{err}</div>}
      </div>
    </details>
  );
}

export function AccentLine({ n }: { n: AccentInfo }) {
  return (
    <div>
      <span className="font-semibold">{n.accented}</span> <span className="text-muted">· {n.kind}</span>
      <div>{n.why}</div>
      <div className="text-[13.5px] text-muted">{n.quality}{n.extra ? ` · ${n.extra}` : ""}</div>
    </div>
  );
}

const TIPUS: Record<string, string> = {
  barbarisme: "Barbarisme (forma no normativa)",
  solecisme: "Solecisme (error de construcció)",
  hispanisme: "Hispanisme (calc del castellà)",
  interferencia: "Interferència fonètica o ortogràfica",
  no_existeix: "No existeix en català",
  altra_estructura: "Existeix, però va amb una altra estructura",
  altre_temps: "Temps o forma verbal diferent",
  altre_sentit: "Existeix, però vol dir una altra cosa",
  registre: "Registre o ús no adequat",
  castellanisme: "Calc del castellà",
  ortografia: "Error d'ortografia o accent"
};
type WhyEntry = { tipus?: string; fenomen?: string; regla?: string; forma?: string; castella?: string; explicacio?: string; exemple?: string };
/** Dades d'accentuació calculades (fiables) perquè el professor IA no s'inventi la regla. */
const accentFacts = (opts: string[]) => {
  const ns = accentNotes(opts.join(" "), 10);
  return ns.length ? `Dades d'accentuació verificades: ${ns.map((n) => `«${n.accented}»: ${n.kind}; ${n.why} ${n.quality}`).join(" | ")}.\n` : "";
};
const whyCache = new Map<string, Record<string, WhyEntry | string>>();
const asEntry = (v: WhyEntry | string | undefined): WhyEntry | undefined => (typeof v === "string" ? { explicacio: v } : v);

/** Fitxa tècnica d'una opció: fenomen, regla, forma normativa i equivalent castellà. */
function WhyDetail({ e }: { e: WhyEntry }) {
  return (
    <div className="mt-0.5 space-y-0.5">
      {e.fenomen && <div><span className="font-semibold">Fenomen:</span> {e.fenomen}</div>}
      {e.regla && <div><span className="font-semibold">Norma:</span> {e.regla}</div>}
      {e.forma && <div><span className="font-semibold">Forma normativa:</span> {e.forma}</div>}
      {e.castella && <div><span className="font-semibold">En castellà:</span> {e.castella}</div>}
      {e.explicacio && <div>{e.explicacio}</div>}
    </div>
  );
}

/** Per què no són correctes les altres opcions: explicació automàtica i, de seguida, la del professor IA (amb el tipus d'error i un exemple on sí que s'usa). */
function WhyNot({ item, rules }: { item: Extract<PracticeItem, { type: "choice" }>; rules: TeachRule[] }) {
  const others = item.options.filter((o) => o !== item.answer);
  const auto = Object.fromEntries(others.map((o) => [o, whyNot(o, item.answer, rules)]));
  const key = `${item.q}|${item.answer}`;
  const [ai, setAi] = useState<Record<string, WhyEntry | string> | null>(whyCache.get(key) ?? null);
  const [busy, setBusy] = useState(false);
  const [err, setErr] = useState<string | null>(null);
  const ask = async () => {
    setBusy(true); setErr(null);
    try {
      const r = await askJSON<Record<string, WhyEntry | string>>(`Ets un filòleg i professor de català (nivell C1, examen del GOIB) que explica amb precisió tècnica, però en llenguatge clar, a una alumna hispanoparlant d'Eivissa. Per a cada opció incorrecta CLASSIFICA l'error amb el terme lingüístic exacte: barbarisme (forma o paraula no normativa), hispanisme/castellanisme (lèxic, sintàctic o fonètic: digues de quina paraula o estructura castellana prové), solecisme (construcció gramatical errònia), error ortogràfic (digues la regla: síl·laba tònica, aguda/plana/esdrúixola, accent obert/tancat, diacrític, dièresi, apostrofació), o bé que la forma existeix però s'usa en UNA ALTRA ESTRUCTURA o en UN ALTRE TEMPS VERBAL. Escriu SEMPRE la forma normativa correcta i la paraula castellana equivalent quan és un calc. Accepta com a normatives les formes balears (jo cant, mos, etc.) i no les marquis com a errors. Mai no diguis només «no és correcta en català»: digues QUIN fenomen és.
Exercici: «${item.q}». Opcions: ${item.options.map((o) => `«${o}»`).join(", ")}. Correcta: «${item.answer}».
REGLES: no escriguis mai frases buides com «no és correcta en català». Si l'opció és una variant gràfica de la correcta (accent, apòstrof, lletra), el fenomen és ortogràfic: digues la regla (aguda/plana/esdrúixola, accent obert o tancat, diacrític) i per què aquella grafia no és vàlida. Si és un calc, digues el mot o l'estructura castellana d'origen (p. ex. «cuarto»). Si existeix però en una altra estructura, dona-hi un exemple correcte.
Per a CADA opció (també la correcta) respon amb: "tipus" (un de: barbarisme, hispanisme, solecisme, interferencia, no_existeix, altra_estructura, altre_temps, altre_sentit, registre, castellanisme, ortografia; a la correcta posa "correcta"), "fenomen" (el nom tècnic en una frase breu, p. ex. «Castellanisme lèxic (cuarto)» o «Barbarisme ortogràfic: accent obert on no pertoca»), "regla" (la norma IEC/GOIB concreta en una frase), "forma" (la forma normativa; a la correcta, buit), "castella" (l'equivalent castellà o el mot del qual és calc; si no hi ha, buit), "explicacio" (1-2 frases addicionals, sense repetir els camps anteriors), "exemple" (només per a incorrectes que existeixen: una frase curta on SÍ que s'usa bé; si no, buit).
${accentFacts(item.options)}Respon NOMÉS amb JSON on cada clau és l'opció exacta: {${item.options.map((o) => JSON.stringify(o) + ':{"tipus":"","fenomen":"","regla":"","forma":"","castella":"","explicacio":"","exemple":""}').join(",")}}`);
      whyCache.set(key, r); setAi(r);
    } catch (e) { setErr(e instanceof AiError ? e.message : "No s'ha pogut consultar el professor."); }
    finally { setBusy(false); }
  };
  useEffect(() => { if (!whyCache.has(key)) void ask(); /* eslint-disable-next-line react-hooks/exhaustive-deps */ }, [key]);
  return (
    <div className="mt-3 rounded-xl border border-line px-3.5 py-3 text-[14.5px]">
      <div className="mb-1.5 text-[12.5px] font-semibold uppercase tracking-wider text-muted">Per què no les altres?</div>
      <ul className="space-y-2.5">
        {others.map((o) => {
          const e = asEntry(ai?.[o]);
          return (
            <li key={o}>
              <span className="font-semibold text-bad">✗ {o}</span>
              {e?.tipus && TIPUS[e.tipus] && <span className="ml-2 rounded-full bg-bad/10 px-2 py-0.5 text-[11.5px] font-semibold text-bad">{TIPUS[e.tipus]}</span>}
              {e ? <WhyDetail e={e} /> : <div>{auto[o]?.replace(`«${o}»: `, "") ?? (busy ? "El professor ho està mirant…" : "No és la forma adequada en aquesta frase.")}</div>}
              {e?.exemple && <div className="mt-0.5 border-l-2 border-accent/40 pl-2.5 text-[13.5px] text-muted">Així sí: {e.exemple}</div>}
            </li>
          );
        })}
        {asEntry(ai?.[item.answer]) && <li><span className="font-semibold text-good">✓ {item.answer}</span><WhyDetail e={asEntry(ai?.[item.answer])!} /></li>}
      </ul>
      {err && <div className="mt-1.5 text-[13px] text-muted">{err} <button onClick={ask} disabled={busy} className="font-semibold text-accent">Reintenta</button></div>}
    </div>
  );
}

const yoursCache = new Map<string, WhyEntry>();

/** Per què la teva resposta no encaixa (en exercicis de completar, corregir i transformar). */
function WhyYours({ q, given, right, kind }: { q: string; given: string; right: string; kind: string }) {
  const key = `${q}|${given}|${right}`;
  const [e, setE] = useState<WhyEntry | null>(yoursCache.get(key) ?? null);
  const [busy, setBusy] = useState(!yoursCache.has(key));
  const [err, setErr] = useState<string | null>(null);
  const [n, setN] = useState(0);
  useEffect(() => {
    if (yoursCache.has(key)) return;
    let alive = true;
    setBusy(true); setErr(null);
    askJSON<WhyEntry>(`Ets un filòleg i professor de català (nivell C1, GOIB) que explica amb precisió tècnica a una alumna hispanoparlant d'Eivissa. Classifica l'error amb el terme exacte (barbarisme, hispanisme/castellanisme lèxic o sintàctic, solecisme, error ortogràfic amb la regla d'accentuació, forma d'un altre temps o estructura) i dona sempre la forma normativa. Accepta les formes balears normatives.
Exercici (${kind}): «${q}»
Resposta de l'alumna: «${given}»
Resposta correcta: «${right}»
Respon NOMÉS amb JSON: {"tipus":"un de: barbarisme, hispanisme, solecisme, interferencia, no_existeix, altra_estructura, altre_temps, altre_sentit, registre, castellanisme, ortografia","fenomen":"nom tècnic de l'error en català (p. ex. castellanisme lèxic, barbarisme ortogràfic…)","regla":"la norma IEC/GOIB concreta","forma":"la forma normativa","castella":"mot o estructura castellana d'origen, si n'hi ha","explicacio":"1-2 frases en castellà: per què la seva resposta no encaixa aquí i què és realment (si existeix, en quina estructura o temps s'usa)","exemple":"una frase curta en català on la seva resposta SÍ que és correcta (buit si no existeix)"}`, { timeoutMs: 40000 })
      .then((r) => { yoursCache.set(key, r); if (alive) setE(r); })
      .catch((x) => { if (alive) setErr(x instanceof AiError ? x.message : "No s'ha pogut consultar el professor."); })
      .finally(() => { if (alive) setBusy(false); });
    return () => { alive = false; };
  }, [key, n]); // eslint-disable-line react-hooks/exhaustive-deps
  return (
    <div className="mt-3 rounded-xl border border-line px-3.5 py-3 text-[14.5px]">
      <div className="mb-1.5 text-[12.5px] font-semibold uppercase tracking-wider text-muted">Per què la teva resposta no encaixa?</div>
      <div><span className="font-semibold text-bad">✗ {given}</span>
        {e?.tipus && TIPUS[e.tipus] && <span className="ml-2 rounded-full bg-bad/10 px-2 py-0.5 text-[11.5px] font-semibold text-bad">{TIPUS[e.tipus]}</span>}</div>
      {busy && <div className="text-muted">El professor ho està mirant…</div>}
      {e && <WhyDetail e={e} />}
      {e?.exemple && <div className="mt-0.5 border-l-2 border-accent/40 pl-2.5 text-[13.5px] text-muted">Així sí: {e.exemple}</div>}
      {err && <div className="mt-1 text-[13px] text-muted">{err} <button onClick={() => setN((x) => x + 1)} className="font-semibold text-accent">Reintenta</button></div>}
    </div>
  );
}
