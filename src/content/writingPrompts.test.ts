import { describe, it, expect } from "vitest";
import { WRITING_PROMPTS } from "./index";
import { genreById } from "./textTypes";

describe("consignes d'escriptura", () => {
  it("cada consigna amb tipus de text apunta a una guia d'estil que existeix", () => {
    for (const p of WRITING_PROMPTS) if (p.genre) expect(genreById(p.genre), p.id).toBeDefined();
  });
  it("hi ha les 26 consignes oficials (13 convocatòries × 2) amb 170 i 250 paraules", () => {
    const off = WRITING_PROMPTS.filter((p) => p.official);
    expect(off.length).toBe(26);
    expect(new Set(WRITING_PROMPTS.map((p) => p.id)).size).toBe(WRITING_PROMPTS.length);
    for (const p of off) expect([170, 250]).toContain(p.words);
  });
});
