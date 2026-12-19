import type { BankItem } from "../../lib/types";
import { BANK, AREA2_TEXTS } from "../../content";
import { shuffle } from "../../lib/text";

export interface QuizItem { id: string | null; prompt: string; options: string[]; answer: string; explanation: string }

export const fromBank = (b: BankItem): QuizItem => ({ id: b.id, prompt: b.prompt, answer: b.answer, explanation: b.explanation, options: shuffle([b.answer, ...b.distractors]) });

export interface GeneratedQ { q: string; ok: string; no: string[]; e: string }

export function fromGenerated(x: GeneratedQ): QuizItem | null {
  if (!x || typeof x.q !== "string" || typeof x.ok !== "string" || !Array.isArray(x.no) || x.no.length < 2) return null;
  const no = x.no.slice(0, 2).map(String);
  if (no.includes(x.ok)) return null;
  return { id: null, prompt: x.q, answer: x.ok, explanation: String(x.e ?? ""), options: shuffle([x.ok, ...no]) };
}

/** Quotes per fenomen dels ítems 1-20 (o d'un mini-simulacre de 15), segons els exàmens oficials 2020-2026. */
const QUOTA: Record<number, Record<string, number>> = {
  20: { ortografia: 5, lexic: 5, verbs: 3, preposicions: 2, pronoms: 2, relatius: 1, "frases-fetes": 1, puntuacio: 1 },
  15: { ortografia: 4, lexic: 4, verbs: 2, preposicions: 2, pronoms: 1, relatius: 1, "frases-fetes": 1 }
};

/** Preguntes de frase amb el pes de cada fenomen a l'examen; si un tema no en té prou, s'omple amb la resta. */
export function weightedSentences(n: number, bank: BankItem[] = BANK, rand: () => number = Math.random): BankItem[] {
  const pool = shuffle(bank.filter((b) => !b.cloze), rand);
  const quota = QUOTA[n] ?? {};
  const out: BankItem[] = [];
  for (const [t, q] of Object.entries(quota)) out.push(...pool.filter((b) => b.topic === t).slice(0, q));
  for (const b of pool) { if (out.length >= n) break; if (!out.includes(b)) out.push(b); }
  return shuffle(out.slice(0, n), rand);
}

/** Simulacre de l'Àrea 2 com a l'examen: 20 frases + un text amb 10 buits (30), o 15 frases. */
export function examSet(n: number, rand: () => number = Math.random): BankItem[] {
  if (n < 30) return weightedSentences(n, BANK, rand);
  const text = AREA2_TEXTS[Math.floor(rand() * AREA2_TEXTS.length)];
  const gaps = BANK.filter((b) => b.cloze === text?.id).sort((a, b) => (a.gap ?? 0) - (b.gap ?? 0));
  return [...weightedSentences(n - gaps.length, BANK, rand), ...gaps];
}
