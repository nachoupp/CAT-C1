import { useMemo } from "react";
import { shuffle } from "./text";

/** Opcions en ordre aleatori (estable mentre la pregunta no canvia). Cert/Fals es deixa en ordre natural. */
export function useShuffled(options: readonly string[]): string[] {
  return useMemo(() => (options.length === 2 && options[0] === "Cert" ? [...options] : shuffle(options)), [options]);
}
