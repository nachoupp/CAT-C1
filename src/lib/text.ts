export const countWords = (t: string): number => (t.trim().match(/\S+/g) ?? []).length;

export function shuffle<T>(arr: readonly T[], rand: () => number = Math.random): T[] {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(rand() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; }
  return a;
}

export const fmtClock = (s: number): string => `${Math.floor(Math.max(0, s) / 60)}:${String(Math.max(0, s) % 60).padStart(2, "0")}`;

/** Mínim oficial del GOIB: per sota, l'exercici puntua 0 (170 → 155, 250 → 235). */
export function zeroBelow(target?: number): number | undefined {
  return target === 170 ? 155 : target === 250 ? 235 : undefined;
}
