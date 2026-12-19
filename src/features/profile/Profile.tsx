import { useEffect, useState } from "react";
import { Page, Section, Card, Btn, List, Row, Icon, Pill } from "../../components/ui";
import { useStore, getState, setState, exportCode, importCode } from "../../lib/store";
import { level, totalXp, medals, weekStreak, weekStart, activeDays, WEEK_GOAL, LEVELS } from "../../lib/game";
import { readiness } from "../../lib/readiness";
import { addDays, isoDate } from "../../lib/dates";
import { toast } from "../../lib/toast";
import { AccountCard } from "../account/Account";
import { ServicesCard } from "./Services";
import { VOICES, playText, serverVoices, type VoiceInfo } from "../../lib/audio";

export default function Profile() {
  const s = useStore((x) => x);
  const today = isoDate();
  const lv = level(s);
  const st = weekStreak(s, today);
  const ms = medals(s);
  const weeks = Array.from({ length: 8 }, (_, i) => { const m = addDays(weekStart(today), -7 * (7 - i)); return { m, n: activeDays(s, m).length }; });
  const r = readiness(s);
  return (
    <Page title="Estadístiques i progrés" subtitle={`Nivell ${lv.name} · ${totalXp(s)} XP · ratxa de ${st.weeks} ${st.weeks === 1 ? "setmana" : "setmanes"}`} back={{ to: "jo", label: "Jo" }}>
      <Card className="mt-3 p-4">
        <div className="flex items-end justify-between gap-1.5">
          {LEVELS.map((l, i) => (
            <div key={l.name} className="flex flex-1 flex-col items-center gap-1">
              <div className={`w-full rounded-md ${i <= lv.index ? "bg-gold" : "bg-line"}`} style={{ height: 14 + i * 10 }} />
              <span className={`text-[12px] font-semibold ${i === lv.index ? "text-fg" : "text-muted"}`}>{l.name}</span>
            </div>
          ))}
        </div>
        <p className="mt-3 text-[13.5px] text-muted">Els nivells es pugen amb punts i superant els controls de cada fase.</p>
      </Card>

      <Section title="Sessions per setmana">
        <Card className="p-4">
          <div className="flex h-28 items-end gap-2" role="img" aria-label="Sessions de les últimes 8 setmanes">
            {weeks.map((w) => (
              <div key={w.m} className="flex flex-1 flex-col items-center gap-1">
                <span className="text-[11px] text-muted tabular">{w.n}</span>
                <div className={`w-full rounded-md ${w.n >= WEEK_GOAL ? "bg-good" : w.n > 0 ? "bg-accent/50" : "bg-line"}`} style={{ height: `${Math.max(6, (w.n / 7) * 80)}px` }} />
                <span className="text-[10px] text-muted">{new Date(w.m + "T00:00:00").toLocaleDateString("ca-ES", { day: "numeric", month: "numeric" })}</span>
              </div>
            ))}
          </div>
          <p className="mt-2 text-[13px] text-muted">En verd, les setmanes amb {WEEK_GOAL} sessions o més. Tens un comodí al mes per a una setmana fluixa.</p>
        </Card>
      </Section>

      <Section title="Estimació per àrees">
        <List>{r.map((a) => <Row key={a.area} title={a.label} detail={a.evidence} right={a.score === null ? <Pill tone="muted">Sense dades</Pill> : <Pill tone={a.score >= 60 ? "good" : "warn"}>{a.score}</Pill>} />)}</List>
      </Section>

      <Section title={`Medalles · ${ms.filter((m) => m.earned).length} de ${ms.length}`}>
        <div className="grid grid-cols-3 gap-2">
          {ms.map((m) => (
            <Card key={m.id} className={`p-3 text-center ${m.earned ? "" : "opacity-45"}`}>
              <div className={`mx-auto grid size-11 place-items-center rounded-full text-[20px] ${m.earned ? "bg-gold/20" : "bg-line"}`} aria-hidden>{m.earned ? "★" : "☆"}</div>
              <div className="mt-1.5 text-[13px] font-semibold leading-tight">{m.title}</div>
              <div className="text-[11.5px] leading-tight text-muted">{m.detail}</div>
            </Card>
          ))}
        </div>
      </Section>

      <Section title="Organització">
        <List>
          <Row left={<Icon tone="accent">⚑</Icon>} title="Calendari d'exàmens" detail="Inscripcions, exàmens i avisos al teu calendari" to="calendari" />
          <Row left={<Icon tone="comp">♪</Icon>} title="Àudios oficials" detail="Comprensió oral del GOIB" to="audios" />
          <Row left={<Icon tone="fg">⚙</Icon>} title="Ajustos" detail="Veu, paraules tocables, serveis i còpia de dades" to="ajustos" />
        </List>
      </Section>
    </Page>
  );
}

/** Ajustos: veu, paraules tocables, compte, estat dels serveis i còpia de dades. */
export function Settings() {
  return (
    <Page title="Ajustos" subtitle="Veu, paraules tocables, serveis i les teves dades." back={{ to: "jo", label: "Jo" }}>
      <VoiceSection />
      <GlossSection />
      <Section title="Serveis">
        <ServicesCard />
      </Section>
      <AccountCard />
      <Backup />
      <p className="mt-8 text-center text-[12px] text-muted">Parla C1 · versió {typeof __VERSION__ !== "undefined" ? __VERSION__ : "dev"} · {typeof __BUILD__ !== "undefined" ? __BUILD__ : ""}</p>
    </Page>
  );
}

function Backup() {
  const [open, setOpen] = useState(false);
  const [code, setCode] = useState("");
  const copy = async () => {
    const c = exportCode(getState());
    try { await navigator.clipboard.writeText(c); toast("Codi copiat"); } catch { setCode(c); setOpen(true); toast("Selecciona i copia el codi"); }
  };
  const doImport = () => {
    try { const next = importCode(code); setState(() => next); toast("Progrés importat"); setOpen(false); }
    catch { toast("El codi no és vàlid"); }
  };
  return (
    <Section title="Les teves dades">
      <Card className="space-y-3 p-4 text-[14px]">
        <p className="text-muted">Sense compte, el progrés es desa en aquest dispositiu. També pots passar-lo a un altre amb aquest codi.</p>
        <div className="flex flex-wrap gap-2"><Btn variant="soft" onClick={copy}>Copia el codi</Btn><Btn variant="soft" onClick={() => setOpen(true)}>Enganxa un codi</Btn></div>
        {open && (
          <div className="space-y-2">
            <textarea id="backup-code" aria-label="Codi de progrés" rows={3} value={code} onChange={(e) => setCode(e.target.value)} className="w-full rounded-xl bg-bg p-3 font-mono text-xs" />
            <Btn onClick={doImport}>Importa</Btn>
          </div>
        )}
      </Card>
    </Section>
  );
}

const VOICE_NOTE: Record<string, string> = {
  aina: "Veus del Projecte Aina (BSC). Olga i Quim tenen accent balear, com a l'examen del GOIB. Si el Space d'Aina tarda (s'adorm si no s'usa) o una veu falla, aquella frase sona amb ElevenLabs.",
  azure: "Veus neuronals de Microsoft Azure en català central.",
  elevenlabs: "Veu d'ElevenLabs (model v3) en català."
};

function GlossSection() {
  const on = useStore((x) => x.settings.gloss === true);
  return (
    <Section title="Paraules">
      <Card className="space-y-2 p-4">
        <Btn variant="soft" onClick={() => setState((x) => ({ ...x, settings: { ...x.settings, gloss: !on } }))}>{on ? "Consulta de paraules: activada" : "Consulta de paraules: desactivada"}</Btn>
        <p className="text-[13px] text-muted">Toca qualsevol paraula de l'app (o deixa-hi el ratolí a sobre uns segons a l'ordinador) i la IA te la tradueix, la defineix i t'hi proposa paraules relacionades.</p>
      </Card>
    </Section>
  );
}

const VOICE_TEST = "Dimarts que ve, a les set, la Xisca anirà a l'Ajuntament de Sant Antoni amb vint-i-quatre veïns.";

function VoiceSection() {
  const saved = useStore((x) => x.settings.voice);
  const [info, setInfo] = useState<VoiceInfo | null>(null);
  useEffect(() => { void serverVoices().then(setInfo); }, []);
  const server = info?.voices.length ? info.voices : info?.provider === "elevenlabs" ? [{ id: "eleven", label: "ElevenLabs" }] : info ? [] : [...VOICES];
  const options = [...server, { id: "device", label: "Veu del dispositiu" }];
  const value = options.some((o) => o.id === saved) ? (saved as string) : options[0].id;
  const pick = (v: string) => setState((x) => ({ ...x, settings: { ...x.settings, voice: v } }));
  // Prova una veu concreta sense perdre la triada si no t'agrada.
  const tryVoice = (v: string) => {
    const prev = getState().settings.voice;
    pick(v);
    void playText(VOICE_TEST).finally(() => { if (getState().settings.voice === v && v !== value) pick(prev ?? ""); });
  };
  const group = (id: string) => (id === "eleven" ? "Altres" : id === "device" ? "Altres" : `Aina · ${options.find((o) => o.id === id)?.label.split(" · ")[1] ?? ""}`);
  return (
    <Section title="Veu">
      <Card className="space-y-3 p-4">
        <p className="text-[13.5px] text-muted">Toca ▶ per escoltar cada veu amb una frase amb paraules difícils i tria la que pronunciï millor. Pots canviar-la quan vulguis.</p>
        <div className="space-y-1.5" role="radiogroup" aria-label="Veu">
          {options.map((o, i) => (
            <div key={o.id}>
              {(i === 0 || group(o.id) !== group(options[i - 1].id)) && <div className="mt-2 text-[12px] font-semibold uppercase tracking-wider text-muted">{group(o.id)}</div>}
              <div className={`flex items-center gap-2 rounded-xl px-3 py-2 ${value === o.id ? "bg-accent/10 ring-1 ring-accent/40" : "bg-bg"}`}>
                <button role="radio" aria-checked={value === o.id} onClick={() => pick(o.id)} className="flex flex-1 items-center gap-2 text-left text-[15px]">
                  <span aria-hidden className={`size-4 rounded-full border-2 ${value === o.id ? "border-accent bg-accent" : "border-line"}`} />
                  {o.label.split(" · ")[0]}{o.id === value && <span className="text-[12px] font-semibold text-accent">triada</span>}
                </button>
                <button onClick={() => tryVoice(o.id)} aria-label={`Escolta ${o.label}`} className="rounded-lg bg-card px-2.5 py-1 text-[13px] ring-1 ring-line">▶</button>
              </div>
            </div>
          ))}
        </div>
        <p className="text-[13px] text-muted">
          {info?.provider ? VOICE_NOTE[info.provider] : "Encara no hi ha veu natural configurada al servidor: ara sona la veu del dispositiu."}
        </p>
      </Card>
    </Section>
  );
}
