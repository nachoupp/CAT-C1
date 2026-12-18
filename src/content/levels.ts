/**
 * Mapa de nivells A1 → C1 i prova de nivell inicial.
 * Cada nivell agrupa lliçons que ja existeixen (Fonaments, Gramàtica a fons, Unitats) i anuncia el que falta.
 */
import type { PracticeItem } from "./units";

export type LevelCode = "A1" | "A2" | "B1" | "B2" | "C1";

export interface LevelDef {
  code: LevelCode;
  title: string;
  goal: string;
  /** Lliçons tipus Fonaments / Gramàtica a fons (ruta `fon-<id>`). */
  lessons: { id: string; label: string }[];
  /** Unitats de la ruta C1 (ruta `unit-<id>`). */
  units: { id: string; label: string }[];
  /** Encara per construir. */
  soon: string[];
}

const L = (id: string, label: string) => ({ id, label });
const U = (n: number, label: string) => ({ id: `u${n}`, label: `U${n} · ${label}` });

export const LEVELS: LevelDef[] = [
  {
    code: "A1", title: "Començar de zero", goal: "Presentar-te, comptar, dir l'hora i els dies, descriure i parlar de la família.",
    lessons: [
      L("f1", "F1 · Els nombres"), L("f2", "F2 · Ordinals, dies, mesos i hores"), L("f3", "F3 · Colors i descripció"), L("f4", "F4 · Persones, família i feines"), L("f5", "F5 · Verbs bàsics I"),
      L("f6", "F6 · Verbs bàsics II"), L("f7", "F7 · Articles, possessius i demostratius"), L("f8", "F8 · Accents I: la regla"), L("f9", "F9 · Accents II: per temes"), L("f10", "F10 · Lletres i sons"),
      L("l1", "L1 · L'escola i l'institut"), L("l2", "L2 · La casa"), L("l3", "L3 · La ciutat"), L("l4", "L4 · Menjar i botigues"), L("l5", "L5 · El cos humà i la salut"),
      L("l6", "L6 · Roba, temps i estacions"), L("l7", "L7 · Oficis i professions"), L("l8", "L8 · Animals i natura"), L("l9", "L9 · Transport i viatges"), L("l10", "L10 · Festes, tradicions i calendari"),
      L("l11", "L11 · Dies i mesos"), L("r1", "R1 · Lectura: Em presento"), L("r2", "R2 · Lectura: La meva casa"), L("r3", "R3 · Diàleg: Al mercat"),
    ],
    units: [],
    soon: [],
  },
  {
    code: "A2", title: "Defensar-se a diari", goal: "Converses quotidianes, notes i correus curts, i ordre bàsic de la frase.",
    lessons: [
      L("p1", "P1 · La frase i el punt"), L("p2", "P2 · La coma: llistes i vocatius"), L("a1", "A1 · Síl·labes i síl·laba tònica"), L("a2", "A2 · Les agudes"), L("a3", "A3 · Les planes"),
      L("g1", "G1 · Pronoms febles: el mapa"), L("g2", "G2 · Complement directe"),
      L("l12", "L12 · La salut i el metge"), L("l13", "L13 · Viatges i allotjament"), L("l15", "L15 · Oci, esport i cultura"), L("l17", "L17 · Transports i carretera"), L("l18", "L18 · El parc, el camp i la muntanya"), L("l19", "L19 · El mar, la platja i el port"), L("l20", "L20 · Dormitori, bany i cuina"), L("l21", "L21 · Compres: roba, ferreteria i electrònica"), L("l22", "L22 · Cafeteria, restaurant i taula"), L("l23", "L23 · Fruites, verdures, carns, peix i pa"), L("l25", "L25 · Esports, colors i hores"), L("l26", "L26 · Àpats, festes i frases d'ús corrent"), L("v1", "V1 · Present: verbs regulars"), L("v2", "V2 · Present: verbs irregulars"),
      L("r4", "R4 · Lectura: Un dia a la platja"), L("r5", "R5 · Lectura: Un correu d'invitació"), L("r6", "R6 · Lectura: Una notícia curta"),
    ],
    units: [],
    soon: ["Lèxic de salut, viatges, feina i oci"],
  },
  {
    code: "B1", title: "Narrar i opinar", goal: "Explicar experiències, descriure i donar la teva opinió amb frases ben puntuades i accentuades.",
    lessons: [
      L("p3", "P3 · Incisos i relatives"), L("p4", "P4 · Connectors i subordinades"), L("p5", "P5 · Punt i coma i dos punts"), L("p6", "P6 · ?, ! i punts suspensius"),
      L("a4", "A4 · Esdrúixoles i canvis"), L("a5", "A5 · Accent obert i tancat"), L("g3", "G3 · Complement indirecte"), L("g4", "G4 · Hi i en"),
      L("b1", "B1 · Adverbis i connectors castellans"), L("l14", "L14 · La feina i l'oficina"), L("l16", "L16 · Medi ambient i tecnologia"), L("l24", "L24 · Serveis públics, urgències i neteja"), L("e1", "E1 · Connectors"), L("e3", "E3 · Per i per a"), L("v3", "V3 · Perfet i participis"), L("v4", "V4 · Imperfet i plusquamperfet"), L("v5", "V5 · Futur i condicional"), L("v6", "V6 · Imperatiu"), L("v9", "V9 · Gerundi i perífrasis"),
    ],
    units: [],
    soon: ["Lectures i escoltes B1"],
  },
  {
    code: "B2", title: "Argumentar", goal: "Textos argumentatius, debats, registre formal i pronoms combinats.",
    lessons: [
      L("p7", "P7 · Cometes, parèntesis i ratlles"), L("p8", "P8 · Majúscules i xifres"), L("p9", "P9 · Mètode PUNTS"),
      L("a6", "A6 · Dièresi"), L("a7", "A7 · Diacrítics"), L("a8", "A8 · Mètode TONA"), L("g5", "G5 · Combinacions de pronoms"), L("g6", "G6 · Enclisi i guionets"),
      L("e2", "E2 · El text argumentatiu"), L("e4", "E4 · Els relatius"), L("e5", "E5 · Registre formal i calcs"), L("b2", "B2 · Verbs: calcs"), L("b3", "B3 · Locucions i preposicions"), L("b4", "B4 · Falsos amics"), L("b5", "B5 · Frases fetes"), L("v7", "V7 · Subjuntiu present"), L("v8", "V8 · Subjuntiu imperfet i hipòtesis"), L("v10", "V10 · Formes de les Illes"),
    ],
    units: [U(1, "Qui soc"), U(2, "L'habitatge"), U(3, "Feina i formació"), U(4, "Medi ambient"), U(5, "Salut i serveis"), U(6, "Fase 1")],
    soon: ["Escoltes i lectures B2"],
  },
  {
    code: "C1", title: "Examen GOIB C1", goal: "Les quatre àrees de l'examen: comprensió, correcció, escriptura i oral.",
    lessons: [],
    units: [U(7, "Unitat 7"), U(8, "Unitat 8"), U(9, "Unitat 9"), U(10, "Unitat 10"), U(11, "Unitat 11"), U(12, "Unitat 12"), U(13, "Unitat 13"), U(14, "Unitat 14"), U(15, "Unitat 15"), U(16, "Unitat 16"), U(17, "Unitat 17"), U(18, "Unitat 18")],
    soon: ["Més simulacres"],
  },
];

const c = (q: string, options: string[], answer: string, e: string): PracticeItem => ({ type: "choice", q, options, answer, e });

/** Prova de nivell: 6 preguntes per nivell, de més fàcil a més difícil. */
export const PLACEMENT: { level: LevelCode; item: PracticeItem }[] = [
  ...[
    c("Hola, ___ Anna. Tinc vint anys.", ["em dic", "em dius", "es diu"], "em dic", "Per presentar-te: «em dic…»."),
    c("Què vol dir «dimarts» en castellà?", ["martes", "miércoles", "lunes"], "martes", "dilluns = lunes, dimarts = martes."),
    c("Quin número és «quinze»?", ["15", "5", "50"], "15", "quinze = 15."),
    c("La Marta ___ professora.", ["és", "està", "hi ha"], "és", "Professió: ser."),
    c("___ germans tens?", ["Quants", "Què", "On"], "Quants", "Pregunta de quantitat."),
    c("Aquesta casa és ___.", ["gran", "grans", "grande"], "gran", "Singular: gran."),
  ].map((item) => ({ level: "A1" as LevelCode, item })),
  ...[
    c("Ahir ___ al cinema.", ["vaig anar", "vaig anat", "vaig anant"], "vaig anar", "Passat perifràstic: vaig + infinitiu."),
    c("Demà ___ a Palma.", ["aniré", "vaig", "anava"], "aniré", "Futur: aniré."),
    c("El meu cotxe és ___ que el teu.", ["més ràpid", "més ràpid de", "tan ràpid"], "més ràpid", "Comparatiu: més + adjectiu + que."),
    c("—Tens el llibre? —Sí, ___ tinc.", ["el", "li", "en"], "el", "Complement directe masculí: el."),
    c("Tinc ___ germans.", ["dos", "dues", "dosos"], "dos", "Masculí: dos."),
    c("Sortim ___ les vuit del matí.", ["a", "en", "de"], "a", "Hora: a les vuit."),
  ].map((item) => ({ level: "A2" as LevelCode, item })),
  ...[
    c("Quan era petit, ___ molt al carrer.", ["jugava", "vaig jugar", "he jugat"], "jugava", "Costum al passat: imperfet."),
    c("Quan va arribar, nosaltres ja ___ sopat.", ["havíem", "hem", "vam"], "havíem", "Plusquamperfet: havíem sopat."),
    c("Si tingués diners, ___ un cotxe.", ["compraria", "compraré", "compro"], "compraria", "Condicional."),
    c("Digues-___ la veritat.", ["me", "m'", "em"], "me", "Imperatiu + pronom: digues-me."),
    c("No sé ___ vindrà.", ["si", "què", "que"], "si", "Pregunta indirecta: si."),
    c("Vull que ___ a la festa.", ["vinguis", "véns", "vindràs"], "vinguis", "Després de «voler que»: subjuntiu."),
  ].map((item) => ({ level: "B1" as LevelCode, item })),
  ...[
    c("Encara que ___ cansat, va continuar.", ["estigués", "estava", "estigui"], "estigués", "Encara que + imperfet de subjuntiu (passat)."),
    c("Si hagués estudiat, ___ aprovat.", ["hauria", "havia", "hagués"], "hauria", "Condicional compost."),
    c("—Li has donat el llibre? —Sí, ___ he donat.", ["l'hi", "li ho", "els hi"], "l'hi", "li + el = l'hi."),
    c("Em preocupa ___ la gent no vagi a votar.", ["que", "de que", "si"], "que", "Sense preposició: em preocupa que."),
    c("___ la pluja, vam sortir.", ["Malgrat", "Encara que", "Perquè"], "Malgrat", "Malgrat + nom."),
    c("Quina frase és correcta?", ["M'he adonat que tenia raó.", "M'he donat compte que tenia raó.", "He caigut que tenia raó."], "M'he adonat que tenia raó.", "adonar-se, no «donar-se compte»."),
  ].map((item) => ({ level: "B2" as LevelCode, item })),
  ...[
    c("Quina frase és correcta?", ["Em fa por conduir.", "Em dona por conduir.", "Tinc por de que plogui."], "Em fa por conduir.", "Fer por (no «donar por»)."),
    c("Quina frase és correcta?", ["Aquesta mesura no solucionarà el problema.", "Aquesta mesura no va a solucionar el problema.", "Aquesta mesura no solucionarà al problema."], "Aquesta mesura no solucionarà el problema.", "El futur és la forma pròpia; «va a + inf.» és un calc."),
    c("Quin connector és més adequat per a un text formal que introdueix una conseqüència?", ["Per consegüent", "Total, que", "Així i tot"], "Per consegüent", "Registre formal."),
    c("Quina forma és correcta des del 2017?", ["La Marta et dona el llibre.", "La Marta et dóna el llibre.", "La Marta et dòna el llibre."], "La Marta et dona el llibre.", "Dona ja no porta accent diacrític."),
    c("Quina frase té la puntuació correcta?", ["Tanmateix, el projecte va fracassar.", "Tanmateix el projecte, va fracassar.", "Tanmateix, el projecte, va fracassar."], "Tanmateix, el projecte va fracassar.", "Coma després del connector; cap coma entre subjecte i verb."),
    c("Quina frase és correcta?", ["Tant de bo ho aconsegueixis.", "Tan de bo que ho aconsegueixis.", "Tant de bo que aconsegueixes."], "Tant de bo ho aconsegueixis.", "Tant de bo + subjuntiu."),
  ].map((item) => ({ level: "C1" as LevelCode, item })),
];

/** Nivell d'inici: el primer nivell on no s'arriba a 4 de 6 (o C1 si s'arriba a tot arreu). */
export function placeLevel(correct: Record<LevelCode, number>): LevelCode {
  for (const l of LEVELS) if ((correct[l.code] ?? 0) < 4) return l.code;
  return "C1";
}
