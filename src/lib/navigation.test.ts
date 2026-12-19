import { describe, it, expect } from "vitest";
import { readFileSync, readdirSync, statSync } from "node:fs";
import { join } from "node:path";

// Només les 5 pestanyes (i Learn, que ja no té ruta pròpia) poden no tenir botó d'enrere.
const ROOTS = ["home/Avui.tsx", "route/Route.tsx", "practice/Practice.tsx", "exams/Exams.tsx", "profile/Jo.tsx", "learn/Learn.tsx"];

function files(dir: string): string[] {
  return readdirSync(dir).flatMap((f) => { const p = join(dir, f); return statSync(p).isDirectory() ? files(p) : p.endsWith(".tsx") ? [p] : []; });
}

describe("navegació", () => {
  it("tota pàgina que no és una pestanya té botó d'enrere", () => {
    const missing: string[] = [];
    for (const f of [...files("src/features"), ...files("src/components")]) {
      const rel = f.replace(/^src\/features\//, "");
      const src = readFileSync(f, "utf8");
      for (const m of src.matchAll(/<Page\b[^>]*>/g)) {
        if (m[0].includes("back=")) continue;
        if (ROOTS.includes(rel) && /title="(Avui|Aprèn|Practica|Exàmens|Jo)"|title=\{`Píndoles|wide title=/.test(m[0] + src.slice(m.index!, m.index! + 40))) continue;
        missing.push(`${rel}: ${m[0].slice(0, 70)}`);
      }
    }
    expect(missing).toEqual([]);
  });
});
