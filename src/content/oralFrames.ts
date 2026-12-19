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
      ["Tinc experiència en… des de fa… anys.", "Tengo experiencia en… desde hace… años."],
      ["M'agradaria començar explicant-li…", "Me gustaría empezar explicándole…"],
      ["Sóc de… i actualment treballo com a…", "Soy de… y actualmente trabajo como…"],
      ["El que més m'ha motivat a presentar-me és…", "Lo que más me ha motivado a presentarme es…"],
      ["Moltes gràcies per l'oportunitat.", "Muchas gracias por la oportunidad."]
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
      ["Això em va permetre…", "Eso me permitió…"],
      ["El que vull dir és que…", "Lo que quiero decir es que…"],
      ["Un exemple clar seria…", "Un ejemplo claro sería…"],
      ["Gràcies a això, …", "Gracias a eso, …"],
      ["Per això crec que…", "Por eso creo que…"]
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

/** Bancs de fórmules per funció, per tocar mentre parles. [català, castellà] */
export interface OralBank { id: string; label: string; note?: string; items: [string, string][] }
export const ORAL_BANKS: OralBank[] = [
  { id: "comencar", label: "Començar", note: "Per iniciar una resposta o una exposició.", items: [
    ["Moltes gràcies per la pregunta.", "Muchas gracias por la pregunta."],
    ["Per començar, voldria dir que…", "Para empezar, querría decir que…"],
    ["Pel que fa a aquesta qüestió, …", "En cuanto a esta cuestión, …"],
    ["Aquest tema m'interessa molt perquè…", "Este tema me interesa mucho porque…"],
    ["Deixi'm que li ho expliqui.", "Déjeme que se lo explique."],
    ["El primer que cal dir és que…", "Lo primero que hay que decir es que…"],
    ["Parlant de…, crec que…", "Hablando de…, creo que…"],
    ["Partint de la meva experiència, …", "Partiendo de mi experiencia, …"],
    ["Hi ha diversos aspectes a tenir en compte.", "Hay varios aspectos a tener en cuenta."],
    ["Si em permet, començaré per…", "Si me lo permite, empezaré por…"]
  ] },
  { id: "opinar", label: "Opinar", items: [
    ["Al meu parer, …", "En mi opinión, …"],
    ["Em sembla que…", "Me parece que…"],
    ["Tinc la impressió que…", "Tengo la impresión de que…"],
    ["Personalment, penso que…", "Personalmente, pienso que…"],
    ["Des del meu punt de vista, …", "Desde mi punto de vista, …"],
    ["Estic convençuda que…", "Estoy convencida de que…"],
    ["No tinc cap dubte que…", "No tengo ninguna duda de que…"],
    ["Pel que a mi respecta, …", "Por lo que a mí respecta, …"]
  ] },
  { id: "argumentar", label: "Argumentar", items: [
    ["En primer lloc, …; en segon lloc, …", "En primer lugar, …; en segundo lugar, …"],
    ["Un argument a favor és que…", "Un argumento a favor es que…"],
    ["El que passa és que…", "Lo que pasa es que…"],
    ["Això ho demostra el fet que…", "Eso lo demuestra el hecho de que…"],
    ["A més a més, …", "Además, …"],
    ["Fins i tot…", "Incluso…"],
    ["Sobretot perquè…", "Sobre todo porque…"],
    ["Cal tenir en compte que…", "Hay que tener en cuenta que…"]
  ] },
  { id: "exemple", label: "Exemple", items: [
    ["Per exemple, …", "Por ejemplo, …"],
    ["Posem per cas…", "Pongamos por caso…"],
    ["Com ara…", "Como…"],
    ["Pensi, per exemple, en…", "Piense, por ejemplo, en…"],
    ["Un cas concret és…", "Un caso concreto es…"],
    ["Ho dic perquè una vegada…", "Lo digo porque una vez…"],
    ["Sense anar més lluny, …", "Sin ir más lejos, …"]
  ] },
  { id: "causa", label: "Causa i conseqüència", items: [
    ["Això passa perquè…", "Eso pasa porque…"],
    ["Ja que…, …", "Ya que…, …"],
    ["Pel fet que…", "Por el hecho de que…"],
    ["Per tant, …", "Por tanto, …"],
    ["Per això…", "Por eso…"],
    ["En conseqüència, …", "En consecuencia, …"],
    ["Com a resultat, …", "Como resultado, …"],
    ["De manera que…", "De manera que…"]
  ] },
  { id: "contrast", label: "Contrastar i concedir", items: [
    ["Tanmateix, …", "Sin embargo, …"],
    ["Ara bé, …", "Ahora bien, …"],
    ["En canvi, …", "En cambio, …"],
    ["D'una banda…, d'una altra…", "Por un lado…, por otro…"],
    ["Encara que…, …", "Aunque…, …"],
    ["Malgrat que…, …", "A pesar de que…, …"],
    ["Tot i això, …", "Aun así, …"],
    ["Això no treu que…", "Eso no quita que…"]
  ] },
  { id: "condicio", label: "Condició i hipòtesi", items: [
    ["Si…, llavors…", "Si…, entonces…"],
    ["En cas que…", "En caso de que…"],
    ["Posat que…", "Suponiendo que…"],
    ["A menys que…", "A menos que…"],
    ["Sempre que…", "Siempre que…"],
    ["Si jo fos en el seu lloc, …", "Si yo estuviera en su lugar, …"],
    ["Seria ideal que…", "Sería ideal que…"]
  ] },
  { id: "acord", label: "Acord i desacord", note: "Per a la interacció amb l'altra persona.", items: [
    ["Tens tota la raó.", "Tienes toda la razón."],
    ["Estic totalment d'acord amb tu.", "Estoy totalmente de acuerdo contigo."],
    ["Estic d'acord en part, però…", "Estoy de acuerdo en parte, pero…"],
    ["Em sap greu, però no hi estic d'acord.", "Lo siento, pero no estoy de acuerdo."],
    ["Tens raó, però fixa't que…", "Tienes razón, pero fíjate en que…"],
    ["Aquest punt és interessant, tanmateix…", "Este punto es interesante, sin embargo…"],
    ["I si ho miréssim des d'una altra òptica?", "¿Y si lo miráramos desde otra óptica?"],
    ["Podem arribar a un punt mitjà?", "¿Podemos llegar a un punto medio?"]
  ] },
  { id: "proposar", label: "Proposar i negociar", items: [
    ["Què et sembla si…?", "¿Qué te parece si…?"],
    ["Proposo que…", "Propongo que…"],
    ["Podríem…", "Podríamos…"],
    ["Jo cediria en…, a canvi de…", "Yo cedería en…, a cambio de…"],
    ["Hauríem de prioritzar…", "Deberíamos priorizar…"],
    ["Aleshores, quedem així: …", "Entonces, quedamos así: …"],
    ["Em sembla bé la teva proposta.", "Me parece bien tu propuesta."]
  ] },
  { id: "reformular", label: "Reformular i aclarir", items: [
    ["És a dir, …", "Es decir, …"],
    ["O sigui, …", "O sea, …"],
    ["Dit d'una altra manera, …", "Dicho de otra manera, …"],
    ["Vull dir que…", "Quiero decir que…"],
    ["Més ben dit, …", "Mejor dicho, …"],
    ["Si ho he entès bé, …", "Si lo he entendido bien, …"],
    ["Em pot repetir la pregunta, si us plau?", "¿Me puede repetir la pregunta, por favor?"]
  ] },
  { id: "pensar", label: "Guanyar temps", note: "Per no quedar-te callada.", items: [
    ["Deixi'm pensar un moment.", "Déjeme pensar un momento."],
    ["És una bona pregunta.", "Es una buena pregunta."],
    ["Veuran…", "Verán…"],
    ["Bé, com que és un tema ampli, …", "Bueno, como es un tema amplio, …"],
    ["Ara que hi penso, …", "Ahora que lo pienso, …"],
    ["Com li deia…", "Como le decía…"],
    ["No sé com dir-ho… vull dir que…", "No sé cómo decirlo… quiero decir que…"]
  ] },
  { id: "reaccionar", label: "Reaccionar", items: [
    ["Que interessant!", "¡Qué interesante!"],
    ["No m'ho esperava.", "No me lo esperaba."],
    ["Ho entenc perfectament.", "Lo entiendo perfectamente."],
    ["Fa un moment ho comentaves i…", "Hace un momento lo comentabas y…"],
    ["Això em fa pensar en…", "Eso me hace pensar en…"],
    ["Quina llàstima!", "¡Qué lástima!"],
    ["Sí, és ben cert.", "Sí, es muy cierto."]
  ] },
  { id: "descriure", label: "Descriure una imatge", items: [
    ["A la imatge es veu…", "En la imagen se ve…"],
    ["En primer pla hi ha…", "En primer plano hay…"],
    ["Al fons es distingeix…", "Al fondo se distingue…"],
    ["A la dreta / a l'esquerra hi ha…", "A la derecha / a la izquierda hay…"],
    ["Sembla que…", "Parece que…"],
    ["Probablement…", "Probablemente…"],
    ["Em fa pensar en…", "Me hace pensar en…"],
    ["L'ambient és…", "El ambiente es…"]
  ] },
  { id: "tancar", label: "Tancar i acomiadar-se", items: [
    ["En resum, …", "En resumen, …"],
    ["Per concloure, …", "Para concluir, …"],
    ["En definitiva, …", "En definitiva, …"],
    ["Així doncs, …", "Así pues, …"],
    ["Per acabar, voldria afegir que…", "Para terminar, querría añadir que…"],
    ["Moltes gràcies per l'atenció.", "Muchas gracias por la atención."],
    ["Moltes gràcies pel seu temps.", "Muchas gracias por su tiempo."],
    ["Quedo a la seva disposició.", "Quedo a su disposición."],
    ["Ha estat un plaer.", "Ha sido un placer."],
    ["Fins aviat!", "¡Hasta pronto!"]
  ] }
];
