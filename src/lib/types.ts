export type AreaKey = "comprensio" | "sistema" | "escrita" | "oral";

export interface QuizResult { at: number; ok: number; n: number; kind: "practice" | "ai" | "exam" }
export interface WritingResult { at: number; promptId: string; score: number; words: number }
export interface SpeakingResult { at: number; scenario: string; score: number | null }

export type StepKey = "descobreix" | "practica" | "escriu" | "parla" | "examen";
export interface UnitProgress { steps: Partial<Record<StepKey, { at: number; score?: number }>>; passed: boolean; examScore?: number; rewritten?: boolean }
export interface NotebookEntry {
  id: string; wrong: string; right: string; note: string; link?: string;
  source: "escriptura" | "oral" | "test" | "examen" | "ia" | "dictat"; count: number; added: string; card: import("./srs").Card;
}
export interface VocabEntry { id: string; word: string; es: string; note?: string; ex?: string; added: string; card: import("./srs").Card }
export interface MockResult { at: number; examId: string; areas: Partial<Record<AreaKey, number>> }
export interface XpEvent { at: number; kind: string; xp: number }

export interface AppState {
  version: 5;
  xp: XpEvent[];
  units: Record<string, UnitProgress>;
  checkpoints: Record<string, { passed: boolean; score: number; at: number }>;
  notebook: NotebookEntry[];
  vocab: VocabEntry[];
  mocks: MockResult[];
  officialKeys: Record<string, Record<string, string>>;
  log: Record<string, Record<string, true>>;
  cards: Record<string, import("./srs").Card>;
  quizzes: QuizResult[];
  writings: WritingResult[];
  speaking: SpeakingResult[];
  audios: Record<string, string>;
  lessons: Record<string, string>;
  drafts: Record<string, string>;
  games: { match?: number; barb?: number };
  settings: { tts: boolean; nextExam: string; goalExam: string; voice?: string; rate?: number; gloss?: boolean; autoplay?: boolean };
  updatedAt?: number;
}

export interface Milestone { date: string; title: string; detail: string; kind: "registration" | "exam" | "admin" }
export interface BankItem {
  id: string; prompt: string; answer: string; distractors: string[]; explanation: string;
  /** Fenomen avaluat (com a l'Àrea 2 del GOIB). */
  topic?: string;
  /** Si és un buit d'un text (ítems 21-30 de l'examen): id del text i número del buit. */
  cloze?: string; gap?: number;
}
export interface ClozeText { id: string; title: string; text: string }
export interface Idiom { expr: string; meaning: string }
export interface Barbarism { form: string; correct: boolean; fix: string }
export interface Connector { term: string; use: string; example: string; cat?: string; reg?: "F" | "N" | "O"; blank?: string; note?: string }
export interface Lesson { id: string; area: string; title: string; html: string; example: string }
export interface Exam { id: string; label: string; note: string; pdf: string; audio1: string; audio2: string; reserved: boolean }
export interface WritingPrompt {
  id: string; title: string; words: number; minutes: number; exercise: string; brief: string;
  /** Tipus de text de la guia d'estil (textTypes.ts). */
  genre?: string;
  /** Convocatòria oficial d'on surt la consigna (redactada de nou). */
  source?: string; official?: boolean;
  /** Convocatòries 2025-2026: millor guardar-les per als simulacres finals. */
  reserved?: boolean;
}
export interface Roleplay { id: string; title: string; subtitle: string; brief: string }
export interface DiagnosticItem { prompt: string; options: string[] }
