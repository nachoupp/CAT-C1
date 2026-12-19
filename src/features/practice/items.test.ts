import { describe, it, expect } from "vitest";
import { BANK, AREA2_TEXTS, AREA2_TOPICS } from "../../content";
import { examSet, weightedSentences } from "./items";

describe("banc de l'Àrea 2", () => {
  it("cada pregunta té un tema conegut i opcions diferents", () => {
    const ids = new Set(AREA2_TOPICS.map((t) => t.id));
    for (const b of BANK) {
      expect(ids.has(b.topic ?? ""), b.id).toBe(true);
      expect(new Set([b.answer, ...b.distractors]).size, b.id).toBe(3);
    }
  });
  it("cada text té 10 buits numerats que existeixen al banc", () => {
    for (const t of AREA2_TEXTS) {
      const gaps = BANK.filter((b) => b.cloze === t.id).map((b) => b.gap).sort((a, b) => a! - b!);
      expect(gaps).toEqual([1, 2, 3, 4, 5, 6, 7, 8, 9, 10]);
      for (let n = 1; n <= 10; n++) expect(t.text).toContain(`[${n}]`);
    }
  });
  it("el simulacre de 30 té 20 frases amb el pes real i acaba amb un text de 10 buits en ordre", () => {
    const s = examSet(30);
    expect(s).toHaveLength(30);
    expect(s.slice(0, 20).every((b) => !b.cloze)).toBe(true);
    expect(s.slice(20).map((b) => b.gap)).toEqual([1, 2, 3, 4, 5, 6, 7, 8, 9, 10]);
    const w = weightedSentences(20);
    expect(w.filter((b) => b.topic === "ortografia")).toHaveLength(5);
    expect(new Set(w.map((b) => b.id)).size).toBe(20);
  });
});
