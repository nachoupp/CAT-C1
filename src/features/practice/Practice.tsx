import type { ReactNode } from "react";
import { Page, Section, List, Row, Icon, Pill } from "../../components/ui";
import { useStore } from "../../lib/store";
import { BANK, EXAMS, CONNECTORS } from "../../content";
import { READINGS } from "../../content/readings";
import { dueCount, mastered } from "../../lib/srs";
import { isoDate } from "../../lib/dates";
import { go } from "../../lib/router";

const SKILLS = [
  { id: "escoltar", title: "Escoltar", icon: "♪", tone: "bg-comp", detail: "Àudios oficials, escoltes i dictats" },
  { id: "parlar", title: "Parlar", icon: "💬", tone: "bg-oral", detail: "Conversa guiada, conversa en veu i oral amb rellotge" },
  { id: "llegir", title: "Llegir", icon: "📖", tone: "bg-sist", detail: "Lectures amb àudio i comprensió lectora" },
  { id: "escriure", title: "Escriure", icon: "✎", tone: "bg-escr", detail: "Taller guiat, redaccions amb correcció, escaneig i fitxes" },
  { id: "gramatica", title: "Gramàtica i vocabulari", icon: "Aa", tone: "bg-accent", detail: "Repàs espaiat, jocs, connectors i gramàtica a fons" }
] as const;

/** Hub de Practica: una targeta gran per habilitat. */
export default function Practice() {
  const s = useStore((x) => x);
  const recent = s.quizzes.slice(-5).reverse();
  return (
    <Page wide title="Practica" subtitle="Tria què vols entrenar. Sense nota ni rellotge; per examinar-te de debò, ves a Exàmens.">
      <List>
        <Row left={<Icon tone="sist">🎓</Icon>} title="Profe IA" detail="Pregunta un dubte, demana exercicis dels teus errors o fes-li corregir una frase" to="profe" />
      </List>
      <div className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {SKILLS.map((k) => (
          <button key={k.id} onClick={() => go(`habilitat-${k.id}`)} className="soft-shadow flex items-center gap-4 rounded-3xl bg-card p-5 text-left transition active:scale-[0.99]">
            <span className={`grid size-14 flex-none place-items-center rounded-2xl text-[24px] font-bold text-white ${k.tone}`} aria-hidden>{k.icon}</span>
            <span className="min-w-0"><span className="block text-[18px] font-bold">{k.title}</span><span className="block text-[13.5px] text-muted">{k.detail}</span></span>
          </button>
        ))}
      </div>
      {recent.length > 0 && (
        <Section title="Últims resultats">
          <List>
            {recent.map((q) => (
              <Row key={q.at} title={<span className="tabular">{q.ok} de {q.n}</span>}
                detail={`${q.kind === "exam" ? "Simulacre" : q.kind === "ai" ? "Preguntes IA" : "Repàs"} · ${new Date(q.at).toLocaleDateString("ca-ES", { day: "numeric", month: "short" })}`}
                right={<Pill tone={q.ok / q.n >= 0.6 ? "good" : "warn"}>{Math.round((q.ok / q.n) * 100)} %</Pill>} />
            ))}
          </List>
        </Section>
      )}
    </Page>
  );
}

/** Pantalla d'una habilitat: tot el que pots fer per entrenar-la. */
export function Skill({ id }: { id: string }) {
  const s = useStore((x) => x);
  const k = SKILLS.find((x) => x.id === id);
  const ids = BANK.map((b) => b.id);
  const due = dueCount(ids, s.cards, isoDate());
  let body: ReactNode = null;
  if (id === "escoltar") {
    body = (
      <List>
        <Row left={<Icon tone="comp">♪</Icon>} title="Àudios i dictats" detail={`Escoltes amb preguntes, dictats i els àudios oficials del GOIB (${Object.keys(s.audios).length} de ${EXAMS.length} convocatòries fetes)`} to="audios" />
        <Row left={<Icon tone="comp">✎</Icon>} title="Dictat" detail="Escoltes una frase i l'escrius" to="dictat" />
      </List>
    );
  } else if (id === "parlar") {
    body = (
      <List>
        <Row left={<Icon tone="oral">☰</Icon>} title="Fórmules per parlar" detail="Maneres de començar, connectors, matisar, acord i desacord, tancar. Amb àudio" to="formules" />
        <Row left={<Icon tone="oral">☺</Icon>} title="Conversa guiada" detail="Tries què dius entre respostes suggerides, amb àudio i traducció. 12 situacions, de A1 a B1" to="guiada" />
        <Row left={<Icon tone="oral">💬</Icon>} title="Conversa en veu" detail="Parles amb el micro, t'respon amb veu i al final et corregeix" to="conversa" />
        <Row left={<Icon tone="oral">🎙</Icon>} title="Grava't i et corregeixo" detail="L'app t'escolta i et corregeix l'oral com a l'examen" to="escolta" />
        <Row left={<Icon tone="oral">◉</Icon>} title="Parla amb l'interlocutor" detail="4 situacions d'examen amb avaluació" to="parla" />
        <Row left={<Icon tone="comp">▶</Icon>} title="Lectura i exposició amb rellotge" detail="Sense IA" to="oral" />
      </List>
    );
  } else if (id === "llegir") {
    body = (
      <>
        <List>
          {READINGS.map((r) => <Row key={r.id} left={<Icon tone="sist">R{r.n}</Icon>} title={r.title.replace(/^Lectura: /, "")} detail={r.goal} to={`fon-${r.id}`} />)}
        </List>
        <Section title="Comprensió lectora d'examen">
          <List>
            <Row left={<Icon tone="escr">A2</Icon>} title="Simulacre Àrea 2" detail="Sense correccions fins al final, amb el temps de l'examen" to="simulacre" />
          </List>
        </Section>
      </>
    );
  } else if (id === "escriure") {
    body = (
      <>
        <List>
          <Row left={<Icon tone="escr">☰</Icon>} title="Taller guiat" detail="Pas a pas: planifica, escriu cada part amb fórmules i connectors, revisa i corregeix" to="escriu-guiat" />
          <Row left={<Icon tone="escr">✎</Icon>} title="Escriu lliure" detail="Consignes tipus examen o la teva, amb guia d'estil i correcció en directe" to="escriu" />
          <Row left={<Icon tone="escr">⌗</Icon>} title="Escaneja i corregeix" detail="Foto d'un text a mà o imprès: el llegeixo i el corregeixo" to="escaneja" />
        </List>
        <Section title="Per imprimir">
          <List><Row left={<Icon tone="fg">▤</Icon>} title="Fitxes en paper" detail="Diagnòstic inicial i fitxes per fer a mà" to="fitxes" /></List>
        </Section>
      </>
    );
  } else if (id === "gramatica") {
    body = (
      <List>
        <Row left={<Icon>A2</Icon>} title="Repàs espaiat · 10 preguntes" detail={`${due} et toquen avui · ${mastered(ids, s.cards)} de ${ids.length} dominades`} to="test" />
        <Row left={<Icon tone="fg">IA</Icon>} title="Preguntes noves amb IA" detail="10 preguntes inèdites sobre els teus punts febles" to="test-ia" />
        <Row left={<Icon tone="good">FF</Icon>} title="Emparella frases fetes" detail={s.games.match !== undefined ? `Rècord: ${s.games.match} errors` : "Joc de parelles"} to="joc-frases" />
        <Row left={<Icon tone="bad">✕</Icon>} title="Correcte o barbarisme?" detail={s.games.barb !== undefined ? `Rècord: ${s.games.barb}/10` : "Decideix ràpid"} to="joc-barbarismes" />
        <Row left={<Icon tone="good">✎</Icon>} title="Gramàtica a fons" detail="Puntuació, accents i pronoms febles, pas a pas" to="gramatica" />
        <Row left={<Icon tone="warn">→</Icon>} title="Targetes de connectors" detail={`${CONNECTORS.length} connectors per a la redacció i l'oral`} to="connectors" />
      </List>
    );
  }
  return <Page title={k?.title ?? "Practica"} subtitle={k?.detail} back={{ to: "practica", label: "Practica" }}>{body}</Page>;
}
