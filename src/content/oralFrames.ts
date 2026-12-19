/** Estructura d'una intervenció oral (entrevista, conversa, interacció d'examen): fases amb fórmules i connectors. */
export interface OralStage {
  id: string; label: string; hint: string;
  /** [català, castellà] */
  openers: [string, string][];
  connectors: string[];
}

export const ORAL_STAGES: OralStage[] = [
  {
    id: "obrir", label: "1 · Obrir",
    hint: "Saluda, agraeix i respon la primera pregunta en 2-3 frases: qui ets, què fas i què aportes.",
    openers: [
      ["Bon dia, moltes gràcies per rebre'm.", "Buenos días, gracias por recibirme."],
      ["Per començar, em presentaré breument.", "Para empezar, me presentaré brevemente."],
      ["Em dic… i em dedico a…", "Me llamo… y me dedico a…"],
      ["Tinc experiència en… des de fa… anys.", "Tengo experiencia en… desde hace… años."]
    ],
    connectors: ["per començar", "en primer lloc", "actualment", "fins ara"]
  },
  {
    id: "desenvolupar", label: "2 · Desenvolupar",
    hint: "Una sola idea per resposta: digues l'opinió, dóna un motiu i posa un exemple concret.",
    openers: [
      ["Crec que… perquè…", "Creo que… porque…"],
      ["El motiu principal és que…", "El motivo principal es que…"],
      ["Per exemple, el curs passat…", "Por ejemplo, el curso pasado…"],
      ["A més a més, …", "Además, …"],
      ["Això em va permetre…", "Eso me permitió…"]
    ],
    connectors: ["perquè", "ja que", "per exemple", "a més a més", "en primer lloc", "en segon lloc"]
  },
  {
    id: "matisar", label: "3 · Matisar",
    hint: "Mostra que veus l'altra cara: contrasta, concedeix i torna a la teva idea.",
    openers: [
      ["Tanmateix, també cal tenir en compte que…", "Sin embargo, también hay que tener en cuenta que…"],
      ["D'una banda…, però d'altra banda…", "Por un lado…, pero por otro…"],
      ["Estic d'acord en part, però…", "Estoy de acuerdo en parte, pero…"],
      ["Encara que sigui cert que…, jo penso que…", "Aunque sea cierto que…, yo pienso que…"]
    ],
    connectors: ["tanmateix", "ara bé", "en canvi", "encara que", "malgrat que", "d'altra banda"]
  },
  {
    id: "guanyar-temps", label: "Si et quedes en blanc",
    hint: "Guanya temps o recupera't d'un error sense callar: reformula, demana una pausa o corregeix-te.",
    openers: [
      ["Deixi'm pensar un moment…", "Déjeme pensar un momento…"],
      ["Si ho he entès bé, em pregunta si…", "Si lo he entendido bien, me pregunta si…"],
      ["Dit d'una altra manera, …", "Dicho de otra manera, …"],
      ["Perdoni, volia dir…", "Perdone, quería decir…"],
      ["És una bona pregunta.", "Es una buena pregunta."]
    ],
    connectors: ["és a dir", "és a dir que", "o sigui", "en altres paraules"]
  },
  {
    id: "tancar", label: "4 · Tancar",
    hint: "Resumeix en una frase, deixa la idea clau i acomiada't amb cortesia.",
    openers: [
      ["En resum, …", "En resumen, …"],
      ["Per concloure, voldria insistir que…", "Para concluir, querría insistir en que…"],
      ["Moltes gràcies pel seu temps, ha estat un plaer.", "Muchas gracias por su tiempo, ha sido un placer."],
      ["Quedo a la seva disposició per a qualsevol dubte.", "Quedo a su disposición para cualquier duda."],
      ["Bon dia i fins aviat!", "¡Buen día y hasta pronto!"]
    ],
    connectors: ["en resum", "per concloure", "en definitiva", "així doncs"]
  }
];

/** Quina fase toca segons quantes intervencions ha fet l'alumna. */
export function stageFor(userTurns: number): string {
  if (userTurns <= 0) return "obrir";
  if (userTurns === 1) return "desenvolupar";
  if (userTurns === 2) return "desenvolupar";
  if (userTurns === 3) return "matisar";
  return userTurns >= 5 ? "tancar" : "desenvolupar";
}
