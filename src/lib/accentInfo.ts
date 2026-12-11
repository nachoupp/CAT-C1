/**
 * Anàlisi de l'accentuació d'una paraula catalana amb accent gràfic.
 * Determinista: parteix de l'accent escrit (que indica la vocal tònica) i en dedueix el tipus de paraula
 * (aguda, plana, esdrúixola), per què porta accent, si és obert o tancat i si és diacrític.
 * Convenció IEC: els finals -ia, -ie, -io, -ua, -ue, -uo (amb -s) compten com dues síl·labes a efectes d'accent.
 */

const DIACRITICS: Record<string, string> = {
  bé: "adverbi/adjectiu «ben fet» (≠ be, animal i lletra)", déu: "la divinitat (≠ deu, el número o el verb deure)", és: "verb ser (≠ es, pronom)", mà: "part del cos (≠ ma, possessiu)",
  més: "quantitat (≠ mes, període de temps)", món: "l'univers (≠ mon, possessiu)", pèl: "el cabell (≠ pel, per + el)", què: "pronom interrogatiu o relatiu amb preposició (≠ que, conjunció)",
  sé: "verb saber (≠ se, pronom)", sí: "afirmació (≠ si, condició)", sòl: "terra (≠ sol, astre)", són: "verb ser, plural (≠ son, la gana de dormir)",
  té: "verb tenir (≠ te, pronom o la infusió)", ús: "l'acció d'usar (≠ us, pronom)", vós: "tractament de respecte (≠ vos, pronom)"
};

const VOWELS = "aeiouàèéíòóúïü";
const isV = (c: string | undefined) => !!c && VOWELS.includes(c);
const GRAVE = "àèò", ACUTE = "éíóú";

const PAIRS: Record<string, string> = {
  é: "e tancada, com a després, només, també, accés (≠ è: cafè, perquè, interès)",
  è: "e oberta, com a cafè, perquè, interès, què (≠ é: també, després)",
  ó: "o tancada, com a cançó, balcó, estació (≠ ò: això, mòbil)",
  ò: "o oberta, com a això, mòbil, pròxim (≠ ó: cançó, balcó)"
};

export interface AccentInfo { word: string; accented: string; kind: string; why: string; quality: string; extra?: string }

/** Nuclis sil·làbics: [índex del caràcter] de cada vocal que forma síl·laba. */
function nuclei(w: string): number[] {
  const out: number[] = [];
  const n = w.length;
  for (let i = 0; i < n; i++) {
    const ch = w[i];
    if (!isV(ch)) continue;
    const prev = w[i - 1], next = w[i + 1];
    // u muda de qu/gu davant e/i
    if ((ch === "u") && (prev === "q" || prev === "g") && (next === "e" || next === "i" || next === "è" || next === "é" || next === "í")) continue;
    // ü és sempre semivocal (güe, qüe) o signe de hiat en -ïa (ï és nucli)
    if (ch === "ü") continue;
    // i/u àtones al costat d'una altra vocal: semivocals (diftong), tret de final -ia/-ie… tractat a part
    if ((ch === "i" || ch === "u") && (isV(prev) || isV(next))) {
      const atEnd = /^[iu][aeo]s?$/.test(w.slice(i));
      const prevIsV = isV(prev) && prev !== "ï";
      if (atEnd && !prevIsV) { out.push(i); continue; }
      // semivocal: només compta si no té cap altra vocal veïna que ja sigui nucli
      continue;
    }
    // vocal que segueix una semivocal formant diftong: és el nucli del grup, no un de nou
    out.push(i);
  }
  return out;
}

const plainOf = (w: string) => w.replace(/[àá]/g, "a").replace(/[èé]/g, "e").replace(/í/g, "i").replace(/[òó]/g, "o").replace(/ú/g, "u");

function endingRule(w0: string): string | null {
  const w = plainOf(w0);
  for (const e of ["as", "es", "is", "os", "us", "en", "in"]) if (w.endsWith(e)) return e;
  const l = w[w.length - 1];
  return isV(l) ? l : null;
}

export function explainAccent(raw: string): AccentInfo | null {
  const word = raw.toLowerCase().replace(/[^a-zàèéíòóúïüçñ·l-]/g, "");
  const m = word.match(/[àèéíòóú]/);
  if (!m) return null;
  const ai = word.indexOf(m[0]);
  const ac = m[0];
  const quality = ac === "à" ? "accent greu: la a sempre és oberta" : GRAVE.includes(ac) ? `accent greu (obert): ${ac} és ${ac === "è" ? "e oberta" : "o oberta"}` : ac === "é" || ac === "ó" ? `accent agut (tancat): ${ac} és ${ac === "é" ? "e tancada" : "o tancada"}` : `accent agut: ${ac} (i, u només porten accent agut)`;
  const pair = PAIRS[ac];
  const nu = nuclei(word);
  const after = nu.filter((i) => i > ai).length;
  const total = nu.length;
  const base = word;
  if (total <= 1) {
    const d = DIACRITICS[base];
    if (d) return { word: raw, accented: word, kind: "monosíl·lab amb accent diacrític", why: `Els monosíl·labs no s'accentuen, però «${word}» és un dels 15 diacrítics: ${d}.`, quality };
    return { word: raw, accented: word, kind: "monosíl·lab", why: "Els monosíl·labs normalment no s'accentuen; comprova si és un dels 15 diacrítics.", quality };
  }
  const end = endingRule(word);
  const dies = /[ïü]/.test(word) ? "Té dièresi, que indica hiat o u sonora." : undefined;
  if (after === 0) {
    return { word: raw, accented: word, kind: "aguda (la tònica és l'última síl·laba)", why: end ? `Les agudes porten accent quan acaben en vocal, -as, -es, -is, -os, -us, -en o -in; «${word}» acaba en -${end}.` : `Aguda acabada en consonant: normalment no s'accentua (hi ha excepcions).`, quality, extra: [pair, dies].filter(Boolean).join(" · ") || undefined };
  }
  if (after === 1) {
    return { word: raw, accented: word, kind: "plana (la tònica és la penúltima síl·laba)", why: `Les planes porten accent quan NO acaben en vocal, -as, -es, -is, -os, -us, -en ni -in; «${word}» acaba en -${plainOf(word).replace(/^.*?([^aeiou]+)$/, "$1") || word.slice(-1)}.`, quality, extra: [pair, dies].filter(Boolean).join(" · ") || undefined };
  }
  return { word: raw, accented: word, kind: "esdrúixola (la tònica és l'antepenúltima síl·laba)", why: "Les esdrúixoles sempre porten accent gràfic.", quality, extra: [pair, dies].filter(Boolean).join(" · ") || undefined };
}

/** Totes les paraules amb accent d'un text, sense repetir. */
export function accentNotes(text: string, max = 8): AccentInfo[] {
  const seen = new Set<string>();
  const out: AccentInfo[] = [];
  for (const w of text.split(/[^a-zA-ZàèéíòóúïüçÀÈÉÍÒÓÚÏÜÇ·]+/)) {
    const k = w.toLowerCase();
    if (!k || seen.has(k) || !/[àèéíòóú]/.test(k)) continue;
    seen.add(k);
    const i = explainAccent(k);
    if (i) out.push(i);
    if (out.length >= max) break;
  }
  return out;
}
