import type { ReactNode } from "react";
import { useRoute, go } from "./lib/router";
import { useToast } from "./lib/toast";
import { GlobalGloss } from "./components/GlobalGloss";
import { AudioIndicator } from "./components/AudioIndicator";
import { FloatingDictionary } from "./components/FloatingDictionary";
import Route from "./features/route/Route";
import { UnitHome, UnitStep } from "./features/route/Unit";
import Checkpoint from "./features/route/Checkpoint";
import Exams, { MockRunner, OfficialExam, OfficialMock } from "./features/exams/Exams";
import Notebook, { Review } from "./features/notebook/Notebook";
import Profile, { Settings } from "./features/profile/Profile";
import CalendarView from "./features/calendar/Calendar";
import { LessonView } from "./features/learn/Learn";
import Quiz from "./features/practice/Quiz";
import ExamSim from "./features/practice/ExamSim";
import { MatchGame, BarbGame } from "./features/practice/Games";
import { Connectors } from "./features/practice/Connectors";
import Audios from "./features/practice/Audios";
import Write from "./features/write/Write";
import Taller from "./features/write/Taller";
import { PaperList, Diagnostic } from "./features/write/Paper";
import Speak, { UnitSpeak } from "./features/speak/Speak";
import OralTimer from "./features/speak/OralTimer";
import OralCoachPage from "./features/speak/OralCoach";
import Conversa from "./features/speak/Conversa";
import Practice, { Skill } from "./features/practice/Practice";
import Guiada from "./features/speak/Guiada";
import Formules from "./features/speak/Formules";
import Tutor from "./features/tutor/Tutor";
import Scan from "./features/write/Scan";
import { ListeningRun, Dictation } from "./features/practice/Listen";
import Levels, { PlacementTest } from "./features/levels/Levels";
import Resources from "./features/levels/Resources";
import { BasicLesson, GrammarCourse } from "./features/basics/Basics";
import type { StepKey } from "./lib/types";
import Account, { NewPassword } from "./features/account/Account";
import Avui from "./features/home/Avui";
import Jo from "./features/profile/Jo";

const TABS = [
  { id: "avui", label: "Avui", icon: <path d="M4 11.5L12 5l8 6.5M6.5 10v9h11v-9M10 19v-5h4v5" /> },
  { id: "ruta", label: "Aprèn", icon: <path d="M6 20c0-4 4-4 4-8s-4-4-4-8M18 4c0 4-4 4-4 8s4 4 4 8M6 4h.01M18 20h.01" /> },
  { id: "practica", label: "Practica", icon: <path d="M5 4.5h10l4 4v11H5zM9 12l2 2 4-4" /> },
  { id: "examens", label: "Exàmens", icon: <path d="M4 6.5A1.5 1.5 0 015.5 5H10l2 2h6.5A1.5 1.5 0 0120 8.5v9a1.5 1.5 0 01-1.5 1.5h-13A1.5 1.5 0 014 17.5z" /> },
  { id: "jo", label: "Jo", icon: <path d="M12 12a4 4 0 100-8 4 4 0 000 8zM4.5 20.5c1-3.5 4-5 7.5-5s6.5 1.5 7.5 5" /> }
];

const STEP_KEYS: StepKey[] = ["descobreix", "practica", "escriu", "parla", "examen"];

function tabOf(route: string): string {
  if (/^(unit|checkpoint)-/.test(route) || route.startsWith("parla-unit-") || route.startsWith("fon-")) return "ruta";
  if (route === "nivells" || route === "prova-nivell" || route === "recursos-base") return "ruta";
  if (/^(exam|official|osim)-/.test(route)) return "examens";
  if (route === "repas") return "avui";
  if (route.startsWith("lesson-") || ["quadern", "perfil", "ajustos", "calendari", "compte", "nova-contrasenya"].includes(route)) return "jo";
  if (route.startsWith("habilitat-") || route.startsWith("audio-")) return "practica";
  if (["dictat", "audios", "test", "test-ia", "simulacre", "joc-frases", "joc-barbarismes", "connectors", "gramatica", "escriu", "escriu-guiat", "fitxes", "fitxa0", "parla", "oral", "escolta", "conversa", "guiada", "formules", "profe", "escaneja"].includes(route)) return "practica";
  return TABS.some((t) => t.id === route) ? route : "avui";
}

function screen(route: string): ReactNode {
  let m: RegExpMatchArray | null;
  if ((m = route.match(/^unit-(u\d+)-(\w+)$/)) && STEP_KEYS.includes(m[2] as StepKey)) return <UnitStep id={m[1]} step={m[2] as StepKey} />;
  if ((m = route.match(/^unit-(u\d+)$/))) return <UnitHome id={m[1]} />;
  if ((m = route.match(/^checkpoint-(\w+)$/))) return <Checkpoint id={m[1]} />;
  if ((m = route.match(/^exam-(\w+)$/))) return <MockRunner id={m[1]} />;
  if ((m = route.match(/^official-(\w+)$/))) return <OfficialExam id={m[1]} />;
  if ((m = route.match(/^osim-(\w+)$/))) return <OfficialMock id={m[1]} />;
  if ((m = route.match(/^parla-unit-(u\d+)$/))) return <UnitSpeak unitId={m[1]} />;
  if (route.startsWith("lesson-")) return <LessonView id={route.slice(7)} />;
  if (route.startsWith("audio-")) return <ListeningRun id={route.slice(6)} />;
  if (route.startsWith("fon-")) return <BasicLesson key={route} id={route.slice(4)} />;
  if ((m = route.match(/^habilitat-(\w+)$/))) return <Skill id={m[1]} />;
  switch (route) {
    case "avui": return <Avui />;
    case "ruta": return <Route />;
    case "jo": return <Jo />;
    case "practica": return <Practice />;
    case "examens": return <Exams />;
    case "quadern": return <Notebook />;
    case "repas": return <Review />;
    case "perfil": return <Profile />;
    case "ajustos": return <Settings />;
    case "compte": return <Account />;
    case "nova-contrasenya": return <NewPassword />;
    case "calendari": return <CalendarView />;
    case "test": return <Quiz />;
    case "test-ia": return <Quiz ai />;
    case "simulacre": return <ExamSim />;
    case "joc-frases": return <MatchGame />;
    case "joc-barbarismes": return <BarbGame />;
    case "connectors": return <Connectors />;
    case "gramatica": return <GrammarCourse />;
    case "nivells": return <Levels />;
    case "prova-nivell": return <PlacementTest />;
    case "recursos-base": return <Resources />;
    case "audios": return <Audios />;
    case "dictat": return <Dictation />;
    case "escriu": return <Write />;
    case "escriu-guiat": return <Taller />;
    case "fitxes": return <PaperList />;
    case "fitxa0": return <Diagnostic />;
    case "parla": return <Speak />;
    case "oral": return <OralTimer />;
    case "escolta": return <OralCoachPage />;
    case "conversa": return <Conversa />;
    case "guiada": return <Guiada />;
    case "formules": return <Formules />;
    case "profe": return <Tutor />;
    case "escaneja": return <Scan />;
    default: return <Avui />;
  }
}

export default function App() {
  const route = useRoute();
  const toast = useToast();
  const tab = tabOf(route);
  return (
    <div className="min-h-dvh pt-[env(safe-area-inset-top)]">
      <div key={route}>{screen(route)}</div>
      {toast && (
        <div role="status" className="fixed bottom-[calc(84px+env(safe-area-inset-bottom))] left-1/2 z-50 -translate-x-1/2 rounded-full bg-fg px-4 py-2.5 text-sm font-medium text-bg">{toast}</div>
      )}
      <GlobalGloss />
      <AudioIndicator />
      <FloatingDictionary />
      <nav aria-label="Seccions" className="pointer-events-none fixed inset-x-0 bottom-0 z-10 px-3 pb-[max(12px,env(safe-area-inset-bottom))] print:hidden">
        <div className="soft-shadow pointer-events-auto mx-auto grid max-w-[560px] grid-cols-5 gap-1 rounded-[28px] border border-line bg-[var(--bar)] p-1.5 backdrop-blur-xl backdrop-saturate-150">
          {TABS.map((t) => (
            <button key={t.id} onClick={() => go(t.id)} aria-current={tab === t.id ? "page" : undefined}
              className={`flex flex-col items-center gap-0.5 rounded-[22px] pt-2 pb-1.5 text-[11.5px] font-semibold transition ${tab === t.id ? "bg-accent/12 text-accent" : "text-muted"}`}>
              <svg viewBox="0 0 24 24" className="size-6 fill-none stroke-current" strokeWidth={1.7} strokeLinecap="round" strokeLinejoin="round" aria-hidden>{t.icon}</svg>
              {t.label}
            </button>
          ))}
        </div>
      </nav>
    </div>
  );
}
