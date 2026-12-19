import type { BankItem, Barbarism, Connector, DiagnosticItem, Exam, Idiom, Lesson, Milestone, Roleplay, WritingPrompt, ClozeText } from "../lib/types";
import milestonesJson from "./milestones.json";
import bankJson from "./area2-bank.json";
import idiomsJson from "./idioms.json";
import barbJson from "./barbarisms.json";
import connJson from "./connectors.json";
import connCats from "./connector-cats.json";
import oralJson from "./oral.json";
import examsJson from "./exams.json";
import lessonsJson from "./lessons.json";
import promptsJson from "./writing-prompts.json";
import textsJson from "./area2-texts.json";
import keysJson from "./official-keys.json";
import roleplaysJson from "./roleplays.json";
import diagJson from "./diagnostic.json";

export const MILESTONES = (milestonesJson as Milestone[]).slice().sort((a, b) => a.date.localeCompare(b.date));
export const BANK = bankJson as BankItem[];
export const AREA2_TEXTS = textsJson as ClozeText[];
/** Claus oficials de les Àrees 1 i 2 (solucionaris del GOIB); «b/c» = s'accepten totes dues. Gener 2022 no en té. */
export const OFFICIAL_KEYS = keysJson as Record<string, Record<string, string>>;
/** Simulacres sencers amb exàmens oficials abans de la convocatòria de març de 2027. */
export const OFFICIAL_MOCKS: { n: number; examId: string; sid: string; date: string; title: string }[] = [
  { n: 1, examId: "e8", sid: "maig24", date: "2027-01-31", title: "Simulacre 1 · diagnòstic" },
  { n: 2, examId: "e7", sid: "gen24", date: "2027-02-21", title: "Simulacre 2 · assaig general" }
];
/** Fenòmens de l'Àrea 2, en l'ordre de pes a l'examen real (2020-2026). */
export const AREA2_TOPICS: { id: string; label: string }[] = [
  { id: "ortografia", label: "Ortografia" }, { id: "lexic", label: "Lèxic i barbarismes" }, { id: "verbs", label: "Verbs" },
  { id: "preposicions", label: "Preposicions" }, { id: "pronoms", label: "Pronoms febles" }, { id: "relatius", label: "Relatius" },
  { id: "frases-fetes", label: "Frases fetes" }, { id: "puntuacio", label: "Puntuació" }, { id: "text", label: "Text amb buits" }
];
export const IDIOMS = idiomsJson as Idiom[];
export const BARBARISMS = barbJson as Barbarism[];
export const CONNECTORS = connJson as Connector[];
export const CONNECTOR_CATS = connCats as Record<string, string>;
export const ORAL = oralJson as { topics: string[]; readings: string[] };
export const EXAMS = examsJson as Exam[];
export const LESSONS = lessonsJson as Lesson[];
export const WRITING_PROMPTS = promptsJson as WritingPrompt[];
export const ROLEPLAYS = roleplaysJson as Roleplay[];
export const DIAGNOSTIC = diagJson as DiagnosticItem[];

export const LINKS = {
  goibExams: "https://www.iebalearics.org/es/nivel-c1-pruebas-de-convocatorias-anteriores-desde-2020/",
  goibCalendar: "https://www.caib.es/webgoib/ca/-/proves-de-llengua-catalana-de-2027-previsi%C3%B3",
  diec: "https://dlc.iec.cat/",
  dcvb: "https://dcvb.iec.cat/",
  languagetool: "https://languagetool.org"
} as const;

/** Element del dia: el mateix durant tot el dia, diferent l'endemà. */
export function ofTheDay<T>(arr: readonly T[], today: string, salt = 0): T {
  const n = Math.floor(Date.UTC(+today.slice(0, 4), +today.slice(5, 7) - 1, +today.slice(8, 10)) / 86_400_000) + salt;
  return arr[((n % arr.length) + arr.length) % arr.length];
}
