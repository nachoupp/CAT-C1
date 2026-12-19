import { describe, it, expect } from "vitest";
import { EXAMS, OFFICIAL_KEYS, OFFICIAL_MOCKS, WRITING_PROMPTS } from "./index";

describe("claus oficials i simulacres", () => {
  it("12 convocatòries amb 20 ítems de l'Àrea 1 i 30 de l'Àrea 2 (gener 2022 no té solucionari)", () => {
    expect(Object.keys(OFFICIAL_KEYS)).toHaveLength(12);
    expect(OFFICIAL_KEYS.e3).toBeUndefined();
    for (const [id, k] of Object.entries(OFFICIAL_KEYS)) {
      expect(EXAMS.some((e) => e.id === id)).toBe(true);
      expect(Object.keys(k)).toHaveLength(50);
      for (const [item, v] of Object.entries(k)) {
        const vf = /^a1-[13]-/.test(item);
        expect(v, `${id} ${item}`).toMatch(vf ? /^[ab](\/[ab])?$/ : /^[abc](\/[abc])?$/);
      }
    }
  });
  it("cada simulacre té clau i les dues consignes de la seva convocatòria", () => {
    for (const o of OFFICIAL_MOCKS) {
      expect(OFFICIAL_KEYS[o.examId]).toBeDefined();
      expect(WRITING_PROMPTS.filter((w) => w.id.startsWith(`g-${o.sid}-`))).toHaveLength(2);
      expect(EXAMS.find((e) => e.id === o.examId)?.reserved).toBe(false);
    }
  });
});
