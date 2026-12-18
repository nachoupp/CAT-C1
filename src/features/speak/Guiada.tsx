import { useEffect, useRef, useState } from "react";
import { Page, Section, Card, Btn, Pill } from "../../components/ui";
import { DIALOGS, type Dialog } from "../../content/dialogs";
import { playText, stopAll } from "../../lib/audio";
import { award } from "../../lib/store";
import { go } from "../../lib/router";

const KEY = "parla-c1:guiada";
interface Opts { trans: boolean; auto: boolean; cont: boolean }
const load = (): Opts => {
  try { const v = JSON.parse(localStorage.getItem(KEY) ?? "{}") as Partial<Opts>; return { trans: v.trans ?? true, auto: v.auto ?? true, cont: v.cont ?? true }; } catch { return { trans: true, auto: true, cont: true }; }
};
const save = (o: Opts) => { try { localStorage.setItem(KEY, JSON.stringify(o)); } catch { /* sense emmagatzematge */ } };

function Toggle({ on, onChange, label }: { on: boolean; onChange: (v: boolean) => void; label: string }) {
  return (
    <button onClick={() => onChange(!on)} aria-pressed={on} className="flex items-center gap-2 text-[13px] text-muted">
      <span className={`relative h-5 w-9 rounded-full transition ${on ? "bg-good" : "bg-line"}`}><i className={`absolute top-0.5 size-4 rounded-full bg-white transition-all ${on ? "left-[18px]" : "left-0.5"}`} /></span>{label}
    </button>
  );
}

/** Converses guiades: l'interlocutor parla i triïs què dius entre 2-3 respostes suggerides. Sense IA ni connexió. */
export default function Guiada() {
  const [d, setD] = useState<Dialog | null>(null);
  if (!d) {
    return (
      <Page wide title="Conversa guiada" subtitle="L'interlocutor parla i tu tries què dius. Respostes suggerides, traducció i àudio." back={{ to: "practica", label: "Practica" }}>
        {(["A1", "A2", "B1"] as const).map((lv) => (
          <Section key={lv} title={`Nivell ${lv}`}>
            <div className="grid gap-3 sm:grid-cols-2">
              {DIALOGS.filter((x) => x.level === lv).map((x) => (
                <button key={x.id} onClick={() => setD(x)} className="rounded-2xl bg-card p-4 text-left transition active:scale-[0.99]">
                  <div className="flex items-center justify-between gap-2"><span className="font-semibold">{x.title}</span><Pill>{x.steps.length} torns</Pill></div>
                  <div className="mt-1 text-[13.5px] text-muted">{x.goal}</div>
                </button>
              ))}
            </div>
          </Section>
        ))}
        <button onClick={() => go("conversa")} className="mt-5 w-full rounded-2xl border border-dashed border-line p-4 text-left text-[14px] text-muted">Quan et sentis preparada: <b className="text-accent">Conversa en veu</b> amb la IA ›</button>
      </Page>
    );
  }
  return <Chat d={d} onExit={() => { stopAll(); setD(null); }} />;
}

function Chat({ d, onExit }: { d: Dialog; onExit: () => void }) {
  const [o, setO] = useState<Opts>(load);
  const [k, setK] = useState(0);
  const [log, setLog] = useState<{ who: "bot" | "me"; ca: string; es: string }[]>([]);
  const [wait, setWait] = useState(false);
  const endRef = useRef<HTMLDivElement>(null);
  const oRef = useRef(o); oRef.current = o;
  const done = k >= d.steps.length;
  const step = d.steps[k];
  const set = (p: Partial<Opts>) => setO((x) => { const n = { ...x, ...p }; save(n); return n; });

  useEffect(() => { // el torn de l'interlocutor
    if (done) return;
    const b = d.steps[k].bot;
    setLog((l) => [...l, { who: "bot", ca: b[0], es: b[1] }]);
    if (oRef.current.auto) void playText(b[0]);
  }, [k]); // eslint-disable-line react-hooks/exhaustive-deps
  useEffect(() => { endRef.current?.scrollIntoView({ behavior: "smooth", block: "end" }); }, [log, wait, done]);
  useEffect(() => { if (done) award("practice", `guiada-${d.id}`); }, [done]); // eslint-disable-line react-hooks/exhaustive-deps
  useEffect(() => () => stopAll(), []);

  function pick(p: readonly [string, string]) {
    if (wait) return;
    setLog((l) => [...l, { who: "me", ca: p[0], es: p[1] }]);
    if (o.auto) void playText(p[0]);
    setWait(true);
    if (o.cont) setTimeout(() => { setWait(false); setK((x) => x + 1); }, 1600);
  }

  const mine = log.filter((x) => x.who === "me");
  return (
    <Page title={d.title} subtitle={`${d.level} · ${d.goal}`} back={{ to: "guiada", label: "Converses", onClick: onExit }}>
      <div className="flex flex-wrap gap-x-5 gap-y-1.5 pb-2">
        <Toggle on={o.trans} onChange={(v) => set({ trans: v })} label="Traduccions" />
        <Toggle on={o.auto} onChange={(v) => set({ auto: v })} label="Àudio automàtic" />
        <Toggle on={o.cont} onChange={(v) => set({ cont: v })} label="Continua sol" />
      </div>
      <div className="space-y-2.5 pb-4">
        {log.map((m, i) => (
          <div key={i} className={`flex ${m.who === "me" ? "justify-end" : "justify-start"}`}>
            <div className={`max-w-[88%] rounded-2xl px-4 py-2.5 ${m.who === "me" ? "bg-accent text-white" : "bg-card"}`}>
              <div className="text-[17px] font-medium leading-snug">{m.ca} <button onClick={() => void playText(m.ca)} aria-label="Escolta" className="ml-1 text-[13px] opacity-70">▶</button></div>
              {o.trans && <div className={`text-[13.5px] ${m.who === "me" ? "text-white/80" : "text-muted"}`}>{m.es}</div>}
            </div>
          </div>
        ))}
        <div ref={endRef} />
      </div>

      {!done && (
        <Card className="space-y-2 p-3.5">
          <div className="text-[13px] font-semibold uppercase tracking-wider text-muted">{wait ? "Molt bé!" : "Coses que pots dir"}</div>
          {wait && !o.cont ? <Btn block onClick={() => { setWait(false); setK(k + 1); }}>Continua</Btn> : !wait && step.say.map((p) => (
            <div key={p[0]} className="flex items-center gap-2">
              <button onClick={() => pick(p)} className="flex-1 rounded-xl bg-bg px-4 py-3 text-left transition active:scale-[0.99]">
                <div className="text-[16.5px] font-medium">{p[0]}</div>
                {o.trans && <div className="text-[13.5px] text-muted">{p[1]}</div>}
              </button>
              <button onClick={() => void playText(p[0])} aria-label="Escolta la frase" className="grid size-11 flex-none place-items-center rounded-full bg-accent/10 text-accent">▶</button>
            </div>
          ))}
        </Card>
      )}

      {done && (
        <div className="space-y-3">
          <Card className="space-y-1.5 p-4">
            <div className="font-semibold">Conversa acabada. Aquestes són les teves frases:</div>
            {mine.map((m, i) => <div key={i} className="flex items-start justify-between gap-2 text-[15px]"><span>{m.ca}<span className="block text-[13px] text-muted">{m.es}</span></span><button onClick={() => void playText(m.ca)} aria-label="Escolta" className="text-accent">▶</button></div>)}
          </Card>
          <div className="grid gap-2 sm:grid-cols-2">
            <Btn onClick={() => { setLog([]); setK(0); setWait(false); }}>Repeteix la conversa</Btn>
            <Btn variant="soft" onClick={() => go("conversa")}>Ara en veu, amb la IA</Btn>
          </div>
          <Btn variant="soft" block onClick={onExit}>Tria una altra conversa</Btn>
        </div>
      )}
    </Page>
  );
}
