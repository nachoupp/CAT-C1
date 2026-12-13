/** Unitats 16-18 (fase 4): opinió a partir d'una notícia, l'oral d'examen i l'Àrea 2 intensiva. */
import type { FullUnit } from "./units-b";

export const U16: FullUnit = {
  lessons: ["p10"],
  pretest: [
    { type: "choice", q: "___ que sigui car, val la pena. (concessió)", options: ["Per bé", "Perquè", "Doncs"], answer: "Per bé", e: "Per bé que + subjuntiu: concessió formal." },
    { type: "choice", q: "No és que no vulgui, ___ que no puc.", options: ["sinó", "però", "doncs"], answer: "sinó", e: "No és que… sinó que…: estructura de rectificació." },
    { type: "choice", q: "Un article d'opinió comença normalment amb:", options: ["la tesi o un fet que la justifica", "una llista de dades", "un diàleg"], answer: "la tesi o un fet que la justifica", e: "Tesi clara des de l'inici." },
    { type: "choice", q: "Quin connector introdueix una objecció?", options: ["Ara bé", "Per tant", "A més"], answer: "Ara bé", e: "Ara bé = però, introdueix una matisació." },
    { type: "choice", q: "«Cal tenir en compte que…» serveix per:", options: ["afegir un factor", "tancar el text", "saludar"], answer: "afegir un factor", e: "Introdueix un element que cal considerar." }
  ],
  model: {
    title: "Article d'opinió: Mòbils a l'aula",
    genre: "Article d'opinió (Àrea 3, exercici 2 · 250 paraules)",
    text: `MÒBILS A L'AULA: NI PROHIBICIÓ NI LLIURE ÚS

La notícia que diverses escoles volen vetar els mòbils a les aules ha reobert un debat que, sovint, es planteja en termes de blanc o negre. Convé, però, matisar-lo.

En primer lloc, és evident que el mòbil distreu. Un alumne que consulta les notificacions deixa d'escoltar el que s'explica, i els estudis disponibles apunten que la concentració en grup baixa de manera notable. Per bé que no tothom coincideix en les xifres, l'efecte és prou clar perquè calgui prendre mesures.

Ara bé, prohibir-ho tot no és la solució. Cal tenir en compte que el mòbil també és una eina útil: serveix per consultar un diccionari, fer un esquema o gravar una explicació. No és que els alumnes no hagin de saber viure sense pantalla, sinó que han d'aprendre quan cal usar-la.

Per això proposem un terme mitjà: mòbils guardats durant les classes i usos pautats quan el docent ho consideri útil. Qui defensi la prohibició absoluta dirà que és impossible controlar-ho. Tanmateix, tampoc no ho és pas controlar un llibre obert sota la taula, i ningú no ho tracta com una raó per retirar els llibres.

En definitiva, el repte no és que els joves deixin el mòbil, sinó que el governin ells i no pas a l'inrevés.`,
    notes: [
      { quote: "ha reobert un debat", note: "Obertura que lliga amb la notícia." },
      { quote: "Convé, però, matisar-lo", note: "Tesi implícita: ni blanc ni negre." },
      { quote: "En primer lloc", note: "Ordenació d'arguments." },
      { quote: "Per bé que no tothom coincideix", note: "Concessió formal. Amb indicatiu en un fet real és possible." },
      { quote: "Ara bé", note: "Connector d'objecció." },
      { quote: "Cal tenir en compte que", note: "Introdueix un factor a considerar." },
      { quote: "No és que els alumnes no hagin de saber", note: "No és que + subjuntiu… sinó que…" },
      { quote: "Qui defensi la prohibició absoluta dirà", note: "Anticipar l'objecció amb qui + subjuntiu." },
      { quote: "tampoc no ho és pas", note: "Tampoc no… pas: reforç de la negació." },
      { quote: "En definitiva", note: "Connector de tancament." }
    ]
  },
  examples: [
    { ca: "Per bé que plogui, sortirem.", note: "Per bé que + subjuntiu: concessió formal." },
    { ca: "Si bé és cert que costa, val la pena.", note: "Si bé + indicatiu: concessió." },
    { ca: "Ara bé, no tot és tan senzill.", note: "Matisació." },
    { ca: "No és que no vulgui, sinó que no puc.", note: "Rectificació." },
    { ca: "Cal tenir en compte que el temps és limitat.", note: "Factor a considerar." },
    { ca: "Qui ho vulgui, que s'hi apunti.", note: "Qui + subjuntiu: relatiu indefinit." },
    { ca: "Sigui com sigui, cal decidir-ho avui.", note: "Concessió ‘en tot cas’." },
    { ca: "Tot i que sembli estrany, és cert.", note: "Tot i que + subjuntiu." },
    { ca: "No només és car, sinó també incòmode.", note: "No només… sinó també…" },
    { ca: "D'una banda, ajuda; de l'altra, distreu.", note: "Contrast ordenat." },
    { ca: "Això no vol dir que tingui raó.", note: "No vol dir que + subjuntiu." },
    { ca: "Fins i tot els qui s'hi oposen ho admeten.", note: "Fins i tot = incluso." }
  ],
  practice: [
    { type: "choice", q: "___ que costi, val la pena. (concessió formal)", options: ["Per bé", "Perquè", "Així"], answer: "Per bé", e: "Per bé que." },
    { type: "choice", q: "No és que estigui trist, ___ que estic cansat.", options: ["sinó", "sino", "però"], answer: "sinó", e: "No és que… sinó que…" },
    { type: "choice", q: "Tot i que ___ estrany, és cert. (semblar)", options: ["sembli", "sembla", "semblarà"], answer: "sembli", e: "Tot i que + subjuntiu." },
    { type: "choice", q: "Si bé és cert que ___ , ho farem. (costar)", options: ["costa", "costi", "costés"], answer: "costa", e: "Si bé + indicatiu." },
    { type: "choice", q: "Això no vol dir que ___ raó. (tenir, ell)", options: ["tingui", "té", "tindrà"], answer: "tingui", e: "No vol dir que + subjuntiu." },
    { type: "choice", q: "Qui ho ___ , que s'hi apunti. (voler)", options: ["vulgui", "vol", "voldrà"], answer: "vulgui", e: "Qui + subjuntiu." },
    { type: "choice", q: "Quin connector és de tancament?", options: ["En definitiva", "Ara bé", "D'una banda"], answer: "En definitiva", e: "Tancament." },
    { type: "choice", q: "Quin connector serveix per matisar o objectar?", options: ["Ara bé", "En definitiva", "Per tant"], answer: "Ara bé", e: "Objecció." },
    { type: "choice", q: "Quin connector ordena arguments?", options: ["En primer lloc", "En definitiva", "Tanmateix"], answer: "En primer lloc", e: "Ordenació." },
    { type: "choice", q: "L'obertura d'un article d'opinió sovint:", options: ["lliga amb una notícia", "enumera dades sense lligam", "demana disculpes"], answer: "lliga amb una notícia", e: "Contextualitza." },
    { type: "choice", q: "«Fins i tot» vol dir:", options: ["incluso", "solo", "nunca"], answer: "incluso", e: "Fins i tot = incluso." },
    { type: "choice", q: "«Sigui com sigui» vol dir:", options: ["en cualquier caso", "si es así", "cuando sea"], answer: "en cualquier caso", e: "Sigui com sigui." },
    { type: "choice", q: "Què ha de tenir una bona tesi?", options: ["una opinió defensable", "una dada", "una pregunta"], answer: "una opinió defensable", e: "Tesi = opinió." },
    { type: "choice", q: "Per rebatre una objecció s'usa:", options: ["Qui defensi X dirà que…, però…", "Mai no ho diré.", "Això és tot."], answer: "Qui defensi X dirà que…, però…", e: "Anticipar i rebatre." },
    { type: "choice", q: "Quina frase és correcta?", options: ["No només és car, sinó també incòmode.", "No només és car, però també incòmode.", "No només és car, sino també incòmode."], answer: "No només és car, sinó també incòmode.", e: "No només… sinó també." },
    { type: "choice", q: "Quina frase és correcta?", options: ["D'una banda ajuda; de l'altra, distreu.", "En una banda ajuda; en l'altra, distreu.", "Per una part ajuda, per l'altra part distreu."], answer: "D'una banda ajuda; de l'altra, distreu.", e: "D'una banda… de l'altra." },
    { type: "gap", q: "___ que plogui, sortirem. (per bé)", answers: ["Per bé"], e: "Per bé que." },
    { type: "gap", q: "Ara ___ , no tot és tan senzill. (bé)", answers: ["bé"], e: "Ara bé." },
    { type: "gap", q: "No és que no vulgui, ___ que no puc ara.", answers: ["sinó"], e: "sinó que." },
    { type: "gap", q: "Cal tenir en ___ que el temps és limitat.", answers: ["compte"], e: "tenir en compte." },
    { type: "gap", q: "Qui ho ___ , que ho faci. (voler, subjuntiu)", answers: ["vulgui"], e: "vulgui." },
    { type: "gap", q: "Això no vol ___ que tingui raó.", answers: ["dir"], e: "no vol dir que." },
    { type: "fix", q: "Corregeix: «Degut a que és car, no ho compro.»", answers: ["Com que és car, no ho compro", "Perquè és car, no ho compro"], e: "«Degut a que» és un calc." },
    { type: "fix", q: "Corregeix: «Per bé que és car, ho compraré.» (concessió formal amb dubte)", answers: ["Per bé que sigui car, ho compraré"], e: "Per bé que + subjuntiu." },
    { type: "fix", q: "Corregeix: «No és car, sino barat.»", answers: ["No és car, sinó barat"], e: "sinó." },
    { type: "fix", q: "Corregeix: «En conclusió i en definitiva, cal actuar.»", answers: ["En definitiva, cal actuar"], e: "Un sol connector." },
    { type: "transform", q: "Fes-ho amb «No és que… sinó que…»: «No vull; no puc.»", answers: ["No és que no vulgui, sinó que no puc"], e: "Rectificació." },
    { type: "transform", q: "Fes-ho amb concessió: «És car. Val la pena.» (per bé que)", answers: ["Per bé que sigui car, val la pena"], e: "Per bé que + subjuntiu." },
    { type: "transform", q: "Fes-ho amb «Qui…»: «Si algú vol venir, que vingui.»", answers: ["Qui vulgui venir, que vingui"], e: "Qui + subjuntiu." },
    { type: "transform", q: "Obre un article amb una notícia: «Les escoles prohibeixen el mòbil.»", answers: ["La notícia que les escoles prohibeixen el mòbil ha reobert el debat", "La notícia que diverses escoles prohibeixen el mòbil ha reobert el debat"], e: "Lliga amb la notícia." }
  ],
  skeleton: {
    brief: "Escriu un article d'opinió a partir d'una notícia: tesi, dos arguments, una concessió, una objecció rebatuda i un tancament (250 paraules).",
    template: `TÍTOL

La notícia que ___ ha obert el debat sobre ___ . Convé, però, ___ .

En primer lloc, ___ . Per bé que ___ , ___ .

Ara bé, cal tenir en compte que ___ . No és que ___ , sinó que ___ .

Qui defensi ___ dirà que ___ . Tanmateix, ___ .

En definitiva, ___ .`,
    tips: ["Lliga l'obertura amb la notícia.", "Usa almenys una concessió i una rectificació.", "Cuida els connectors i la puntuació després d'ells."]
  },
  oral: {
    reading: "La notícia que l'Ajuntament vol limitar l'ús dels cotxes al centre ha dividit els veïns. Alguns hi veuen una millora de l'aire i de la convivència; altres, un obstacle per als comerços. Convé matisar el debat: no és que el cotxe sigui el problema, sinó que n'hi ha massa i ocupen l'espai de tothom.",
    topic: "Opina sobre una notícia d'actualitat durant tres minuts: tesi, dos arguments i una objecció rebatuda.",
    phrases: ["Per bé que…", "Ara bé…", "No és que…, sinó que…", "Cal tenir en compte que…", "En definitiva…"],
    bot: "Fes d'entrevistador/a. L'alumne opina sobre una notícia. Demana-li arguments, pregunta-li per l'altra postura i obliga'l a fer servir una concessió i una rectificació."
  },
  exam: {
    brief: "A partir d'una notícia sobre una mesura de l'Ajuntament que afecta la ciutadania, escriu un article d'opinió amb tesi, dos arguments, una concessió, una objecció rebatuda i un tancament.",
    words: 250, minutes: 55,
    focus: ["concessió i rectificació", "connectors de C1", "to argumentatiu"],
    checklist: ["Lliga l'obertura amb la notícia", "Tinc una tesi clara", "He fet una concessió (per bé que / si bé)", "He rebatut una objecció", "He usat «No és que… sinó que…»", "Té entre 230 i 270 paraules"]
  }
};

export const U17: FullUnit = {
  lessons: ["p10"],
  pretest: [
    { type: "choice", q: "L'exposició oral tipus examen s'estructura en:", options: ["introducció, desenvolupament i conclusió", "preguntes i respostes", "una llista de dades"], answer: "introducció, desenvolupament i conclusió", e: "Estructura clàssica." },
    { type: "choice", q: "Per guanyar temps mentre penses:", options: ["Deixa'm que ho pensi un moment…", "Silenci", "No ho sé"], answer: "Deixa'm que ho pensi un moment…", e: "Un farciment útil i natural." },
    { type: "choice", q: "Si no saps una paraula:", options: ["Reformula amb altres paraules", "Digues-la en castellà", "Calla"], answer: "Reformula amb altres paraules", e: "Circumloqui." },
    { type: "choice", q: "A la interacció cal:", options: ["escoltar i respondre a l'altre", "parlar sense parar", "llegir un text"], answer: "escoltar i respondre a l'altre", e: "Interactuar." },
    { type: "choice", q: "L'oral valora sobretot:", options: ["fluïdesa, correcció i adequació", "només la correcció", "només la velocitat"], answer: "fluïdesa, correcció i adequació", e: "Criteris." }
  ],
  model: {
    title: "Model d'exposició de 3 minuts",
    genre: "Exposició oral (Àrea 4 · tema d'opinió)",
    text: `Bon dia. Em dic Marta i vull parlar d'un tema que ens afecta a tots: el soroll a la ciutat.

Primer de tot, convé dir que el soroll no és només una molèstia; és un problema de salut. Segons diversos estudis, afecta el son i augmenta l'estrès.

En segon lloc, cal tenir en compte que molts sorolls tenen solució: horaris per a les obres, motos més silencioses i més espais de silenci.

Algú podria dir que viure en una ciutat és viure amb soroll. Ara bé, una cosa és el soroll inevitable i una altra el que es pot evitar.

En definitiva, crec que cal actuar, i no només per comoditat, sinó per salut. Moltes gràcies.`,
    notes: [
      { quote: "Bon dia. Em dic Marta", note: "Salutació i presentació breu." },
      { quote: "Primer de tot", note: "Ordenació del discurs." },
      { quote: "convé dir que", note: "Fórmula per introduir una idea." },
      { quote: "Segons diversos estudis", note: "Font per donar autoritat." },
      { quote: "En segon lloc", note: "Segon argument." },
      { quote: "cal tenir en compte que", note: "Factor a considerar." },
      { quote: "Algú podria dir que", note: "Anticipar una objecció." },
      { quote: "Ara bé", note: "Rebatre." },
      { quote: "En definitiva", note: "Tancament." },
      { quote: "Moltes gràcies.", note: "Final cortès." }
    ]
  },
  examples: [
    { ca: "Deixa'm que ho pensi un moment.", note: "Guanyar temps." },
    { ca: "Això em fa pensar en…", note: "Connectar amb una experiència." },
    { ca: "Com deia abans…", note: "Retornar a una idea." },
    { ca: "Si no m'equivoco…", note: "Matisar una dada." },
    { ca: "És a dir…", note: "Reformular." },
    { ca: "Dit d'una altra manera…", note: "Reformular." },
    { ca: "Per exemple…", note: "Exemplificar." },
    { ca: "Vull afegir que…", note: "Afegir un argument." },
    { ca: "Estic d'acord en part, però…", note: "Concessió en una conversa." },
    { ca: "No ho havia pensat, però té sentit.", note: "Reconèixer un argument." },
    { ca: "Em podries repetir la pregunta?", note: "Demanar una repetició amb educació." },
    { ca: "Per acabar…", note: "Anunciar el final." }
  ],
  practice: [
    { type: "choice", q: "Per guanyar temps:", options: ["Deixa'm que ho pensi un moment.", "No tinc ni idea.", "Passo."], answer: "Deixa'm que ho pensi un moment.", e: "Farciment." },
    { type: "choice", q: "Per reformular:", options: ["És a dir…", "Així que…", "Tant se val…"], answer: "És a dir…", e: "Reformular." },
    { type: "choice", q: "Per concloure:", options: ["Per acabar…", "Primer de tot…", "Ara bé…"], answer: "Per acabar…", e: "Final." },
    { type: "choice", q: "Per ordenar el primer argument:", options: ["Primer de tot…", "En definitiva…", "Per acabar…"], answer: "Primer de tot…", e: "Obertura." },
    { type: "choice", q: "Per reconèixer un argument de l'altre:", options: ["No ho havia pensat, però té sentit.", "Això és mentida.", "No t'escolto."], answer: "No ho havia pensat, però té sentit.", e: "Interacció cooperativa." },
    { type: "choice", q: "Per demanar que et repeteixin:", options: ["Em podries repetir la pregunta?", "Què?", "Repeteix."], answer: "Em podries repetir la pregunta?", e: "Cortesia." },
    { type: "choice", q: "Per afegir un argument:", options: ["Vull afegir que…", "Tant se val…", "Això és tot."], answer: "Vull afegir que…", e: "Addició." },
    { type: "choice", q: "Si no saps una paraula, el millor és:", options: ["reformular", "callar", "dir-la en castellà"], answer: "reformular", e: "Circumloqui." },
    { type: "choice", q: "Quant temps cal repartir en una exposició de 3 minuts?", options: ["Introducció breu, 2 arguments i una conclusió", "Només arguments", "Només conclusió"], answer: "Introducció breu, 2 arguments i una conclusió", e: "Repartiment." },
    { type: "choice", q: "A la interacció, convé:", options: ["mirar l'interlocutor i respondre'l", "llegir apunts", "no respondre"], answer: "mirar l'interlocutor i respondre'l", e: "Interacció." },
    { type: "choice", q: "«Estic d'acord en part, però…» és:", options: ["una concessió", "un tancament", "una pregunta"], answer: "una concessió", e: "Concessió." },
    { type: "choice", q: "Quina frase és més adequada en un registre formal?", options: ["Voldria afegir una cosa.", "Vull dir una xorrada.", "Escolta això."], answer: "Voldria afegir una cosa.", e: "Registre." },
    { type: "choice", q: "«Segons diversos estudis» serveix per:", options: ["donar autoritat", "saludar", "tancar"], answer: "donar autoritat", e: "Fonts." },
    { type: "choice", q: "Si et quedes en blanc:", options: ["Deixa'm que ho pensi un moment i continua", "Atura't", "Canvia de tema sense avisar"], answer: "Deixa'm que ho pensi un moment i continua", e: "Estratègia." },
    { type: "choice", q: "La pronunciació es treballa millor:", options: ["llegint en veu alta i repetint", "només escrivint", "només escoltant"], answer: "llegint en veu alta i repetint", e: "Pràctica oral." },
    { type: "choice", q: "A l'exposició cal cuidar:", options: ["ritme, volum i pauses", "només el volum", "només el vocabulari"], answer: "ritme, volum i pauses", e: "Prosòdia." },
    { type: "gap", q: "___ de tot, convé dir que el soroll és un problema. (primer)", answers: ["Primer"], e: "Primer de tot." },
    { type: "gap", q: "___ definitiva, cal actuar. (en)", answers: ["En"], e: "En definitiva." },
    { type: "gap", q: "Deixa'm que ho ___ un moment. (pensar, subjuntiu, jo)", answers: ["pensi"], e: "pensi." },
    { type: "gap", q: "Vull ___ que és un tema important. (afegir)", answers: ["afegir"], e: "Vull afegir que." },
    { type: "gap", q: "Em podries ___ la pregunta? (repetir)", answers: ["repetir"], e: "repetir." },
    { type: "gap", q: "Estic d'acord en ___ . (part)", answers: ["part"], e: "en part." },
    { type: "fix", q: "Corregeix: «Deixa'm que ho penso un moment.»", answers: ["Deixa'm que ho pensi un moment"], e: "Deixar que + subjuntiu." },
    { type: "fix", q: "Corregeix: «Vull afegeixes que és important.»", answers: ["Vull afegir que és important"], e: "afegir." },
    { type: "fix", q: "Corregeix: «En primer lloc, pues, el soroll molesta.»", answers: ["En primer lloc, doncs, el soroll molesta"], e: "doncs." },
    { type: "transform", q: "Reformula: «El soroll és molest.» (és a dir)", answers: ["El soroll és molest, és a dir, ens incomoda"], e: "És a dir." },
    { type: "transform", q: "Fes-ho cortès: «Repeteix.»", answers: ["Em podries repetir la pregunta?", "Podries repetir-ho, si us plau?"], e: "Cortesia." },
    { type: "transform", q: "Obre amb salutació: «Vull parlar del soroll.»", answers: ["Bon dia. Vull parlar del soroll", "Bon dia, vull parlar del soroll"], e: "Salutació." }
  ],
  skeleton: {
    brief: "Prepara per escrit el guió d'una exposició oral de 3 minuts sobre un tema d'opinió, amb salutació, tesi, dos arguments, una objecció rebatuda i tancament (170 paraules).",
    template: `Bon dia. Em dic ___ i vull parlar de ___ .

Primer de tot, convé dir que ___ . Segons ___ , ___ .

En segon lloc, cal tenir en compte que ___ .

Algú podria dir que ___ . Ara bé, ___ .

En definitiva, crec que ___ . Moltes gràcies.`,
    tips: ["Memoritza la salutació i el tancament.", "Practica en veu alta amb cronòmetre.", "Prepara tres farcits per guanyar temps."]
  },
  oral: {
    reading: "Una exposició oral reeixida no és una lectura de memòria: és un discurs ordenat, amb pauses i èmfasi. Convé començar amb una salutació breu, anunciar el tema, desenvolupar dues idees amb exemples i tancar amb una conclusió clara. Quan et quedis en blanc, no t'aturis: reformula o guanya temps amb una fórmula.",
    topic: "Fes una exposició de 3 minuts sobre el tema que prefereixis i respon a dues preguntes de l'examinador.",
    phrases: ["Primer de tot…", "En segon lloc…", "Algú podria dir que…", "Ara bé…", "En definitiva…"],
    bot: "Fes d'examinador/a de l'oral. Demana una exposició de 3 minuts i després fes dues preguntes de seguiment. Fes notar els farcits i els connectors."
  },
  exam: {
    brief: "Escriu el guió complet d'una exposició oral de 3 minuts sobre un tema d'opinió, amb salutació, tesi, dos arguments, una objecció rebatuda i tancament.",
    words: 170, minutes: 40,
    focus: ["estructura del discurs", "connectors orals", "registre adequat"],
    checklist: ["Tinc salutació i presentació", "He presentat dos arguments", "He anticipat una objecció", "He usat connectors orals", "Tinc una conclusió clara", "Té entre 150 i 190 paraules"]
  }
};

export const U18: FullUnit = {
  lessons: ["p10"],
  pretest: [
    { type: "choice", q: "La majoria dels veïns ___ d'acord.", options: ["estan", "està", "estem"], answer: "estan", e: "Majoria de + plural → plural." },
    { type: "choice", q: "Les cartes, les he ___.", options: ["escrites", "escrit", "escrita"], answer: "escrites", e: "Participi concorda amb les." },
    { type: "choice", q: "Quina és correcta?", options: ["Pel que fa a la feina, tot va bé.", "A nivell de feina, tot va bé.", "A nivell la feina, tot va bé."], answer: "Pel que fa a la feina, tot va bé.", e: "Evita «a nivell de»." },
    { type: "choice", q: "Quina és correcta?", options: ["Hi ha molts turistes.", "Hi han molts turistes.", "Hi ha molt turistes."], answer: "Hi ha molts turistes.", e: "Hi ha invariable." },
    { type: "choice", q: "Accent diacrític:", options: ["Sé la resposta.", "Se la resposta.", "Sè la resposta."], answer: "Sé la resposta.", e: "sé (saber) porta accent." }
  ],
  model: {
    title: "Text amb errors per revisar",
    genre: "Àrea 2 · Correcció (exemple resolt)",
    text: `La majoria dels veïns han votat a favor de la proposta. Pel que fa al pressupost, segons l'informe, serà suficient. Hi ha molts motius per ser optimista, però cal tenir en compte que els terminis són ajustats.

Ens va dir que vindria dijous, i va venir dimecres. Les cartes, les he escrites aquest matí. No ho sé pas, i tampoc no vull saber-ho.

Ara bé, si hagués sabut el que passaria, hauria actuat abans.`,
    notes: [
      { quote: "La majoria dels veïns han votat", note: "Majoria de + plural: verb en plural." },
      { quote: "Pel que fa al pressupost", note: "Millor que «a nivell de»." },
      { quote: "segons l'informe", note: "Millor que «en base a»." },
      { quote: "Hi ha molts motius", note: "Hi ha invariable." },
      { quote: "cal tenir en compte que", note: "Fórmula per introduir un factor." },
      { quote: "vindria dijous", note: "Condicional per al futur des del passat." },
      { quote: "Les cartes, les he escrites", note: "Concordança del participi." },
      { quote: "No ho sé pas, i tampoc no vull saber-ho", note: "Pas reforça; tampoc no." },
      { quote: "si hagués sabut", note: "Hipòtesi irreal del passat." },
      { quote: "hauria actuat", note: "Condicional perfet." }
    ]
  },
  examples: [
    { ca: "La majoria d'ells no ho saben.", note: "Majoria + plural." },
    { ca: "Un grup de joves va protestar.", note: "Grup + singular." },
    { ca: "No ho sé pas.", note: "Pas reforça." },
    { ca: "Mai no he estat a Roma.", note: "Mai no." },
    { ca: "Em vaig adonar de l'error.", note: "Adonar-se." },
    { ca: "He de marxar.", note: "Haver de." },
    { ca: "Si tingués temps, vindria.", note: "Hipòtesi irreal." },
    { ca: "Segons l'informe, cal revisar-ho.", note: "Segons." },
    { ca: "Això és per a tu.", note: "Per a + destinatari." },
    { ca: "La casa on visc és gran.", note: "On = lloc." },
    { ca: "Les fotos, les he fetes jo.", note: "Participi femení." },
    { ca: "Cal que vinguis.", note: "Cal que + subjuntiu." }
  ],
  practice: [
    { type: "choice", q: "La majoria dels alumnes ___ aprovat.", options: ["han", "ha", "heu"], answer: "han", e: "Plural." },
    { type: "choice", q: "Les notícies, les he ___.", options: ["llegides", "llegit", "llegida"], answer: "llegides", e: "Concordança." },
    { type: "choice", q: "Quina és correcta?", options: ["Em vaig adonar de l'error.", "Em vaig donar compte de l'error.", "Em vaig donar conte de l'error."], answer: "Em vaig adonar de l'error.", e: "Adonar-se." },
    { type: "choice", q: "Quina és correcta?", options: ["Segons l'informe, hi ha canvis.", "En base a l'informe, hi ha canvis.", "En base de l'informe, hi ha canvis."], answer: "Segons l'informe, hi ha canvis.", e: "Segons." },
    { type: "choice", q: "Quina és correcta?", options: ["Si tingués temps, vindria.", "Si tindria temps, vindria.", "Si tinc temps, vindria."], answer: "Si tingués temps, vindria.", e: "Irreal." },
    { type: "choice", q: "Quina és correcta?", options: ["Cal que vinguis.", "Cal que véns.", "Cal que vindràs."], answer: "Cal que vinguis.", e: "Subjuntiu." },
    { type: "choice", q: "Quina és correcta?", options: ["Aquest regal és per a tu.", "Aquest regal és per tu.", "Aquest regal és pera tu."], answer: "Aquest regal és per a tu.", e: "Destinatari." },
    { type: "choice", q: "Quina és correcta?", options: ["La casa on visc és gran.", "La casa que visc és gran.", "La casa de què visc és gran."], answer: "La casa on visc és gran.", e: "On." },
    { type: "choice", q: "Accent diacrític:", options: ["Té una casa gran.", "Te una casa gran.", "Tè una casa gran."], answer: "Té una casa gran.", e: "té (tenir)." },
    { type: "choice", q: "Accent diacrític:", options: ["Vull que vinguis, però no sé si vindràs.", "Vull que vinguis, però no se si vindràs.", "Vull que vinguis, però no sè si vindràs."], answer: "Vull que vinguis, però no sé si vindràs.", e: "sé." },
    { type: "choice", q: "Puntuació correcta:", options: ["Ho sé, però no vull dir-ho.", "Ho sé però, no vull dir-ho.", "Ho sé; però no vull dir-ho."], answer: "Ho sé, però no vull dir-ho.", e: "Coma davant de però." },
    { type: "choice", q: "Puntuació correcta:", options: ["Com que plovia, no vam sortir.", "Com que plovia no, vam sortir.", "Com que, plovia no vam sortir."], answer: "Com que plovia, no vam sortir.", e: "Coma després de la subordinada inicial." },
    { type: "choice", q: "Pronom correcte: Has vist la Marta? Sí, ___ he vist.", options: ["l'", "li", "el"], answer: "l'", e: "CD femení davant vocal." },
    { type: "choice", q: "Pronom correcte: Has parlat amb el director? Sí, ___ he parlat.", options: ["li", "el", "l'"], answer: "li", e: "CI." },
    { type: "choice", q: "Quina forma és correcta?", options: ["dona", "dóna", "donà"], answer: "dona", e: "Sense accent des de 2017." },
    { type: "gap", q: "Les cartes, les he ___ . (escriure)", answers: ["escrites"], e: "escrites." },
    { type: "gap", q: "No ho sé ___ . (reforç)", answers: ["pas"], e: "pas." },
    { type: "gap", q: "Si ___ (jo, saber) la veritat, t'ho diria.", answers: ["sabés"], e: "imperfet de subjuntiu." },
    { type: "gap", q: "Cal que ___ (tu, venir).", answers: ["vinguis"], e: "subjuntiu." },
    { type: "gap", q: "___ de la pluja, no vam sortir. (a causa)", answers: ["A causa"], e: "a causa de." },
    { type: "gap", q: "___ arribar, em vaig dutxar. (en)", answers: ["En"], e: "en arribar." },
    { type: "gap", q: "Ell ___ ho sap. (tampoc)", answers: ["tampoc"], e: "tampoc." },
    { type: "fix", q: "Corregeix: «Degut a la pluja, no vam sortir.»", answers: ["A causa de la pluja, no vam sortir"], e: "a causa de." },
    { type: "fix", q: "Corregeix: «He anat ahir al cinema.»", answers: ["Vaig anar ahir al cinema", "Ahir vaig anar al cinema"], e: "Passat perifràstic." },
    { type: "fix", q: "Corregeix: «Si tindria temps, vindria.»", answers: ["Si tingués temps, vindria"], e: "Subjuntiu imperfet." },
    { type: "fix", q: "Corregeix: «Es tracta sobre un error.»", answers: ["Es tracta d'un error"], e: "tractar-se de." },
    { type: "fix", q: "Corregeix: «Hi han molts turistes.»", answers: ["Hi ha molts turistes"], e: "hi ha." },
    { type: "transform", q: "Passa a hipòtesi irreal del passat: «Si estudio, aprovo.»", answers: ["Si hagués estudiat, hauria aprovat"], e: "Plusquamperfet + condicional perfet." },
    { type: "transform", q: "Substitueix per un pronom: «He escrit les cartes.»", answers: ["Les he escrites"], e: "Concordança." },
    { type: "transform", q: "Fes-ho cortès: «Vull un cafè.»", answers: ["Voldria un cafè"], e: "Condicional." }
  ],
  skeleton: {
    brief: "Revisa un text de 170 paraules amb errors de puntuació, accents, pronoms, barbarismes i verbs, i escriu-lo net.",
    template: `TEXT REVISAT

Revisa: puntuació, accents, pronoms febles, barbarismes i temps verbals.

La majoria de ___ (concordança). Pel que fa a ___ , segons ___ , ___ .

Si ___ (hipòtesi), ___ .

Les ___ , les he ___ (participi).`,
    tips: ["Llegeix el text tres cops: una per tema.", "Marca els errors abans de corregir.", "Reescriu només el que calgui."]
  },
  oral: {
    reading: "Corregir un text és un exercici de lectura atenta. Convé revisar en passades diferents: primer la puntuació, després els accents, més tard els pronoms febles i, finalment, el lèxic. Fer-ho tot alhora és la manera més segura de deixar-se coses.",
    topic: "Explica, amb les teves paraules, quin és el teu mètode per revisar un text abans de lliurar-lo.",
    phrases: ["Primer reviso…", "Després em fixo en…", "El que més em costa és…", "Per evitar-ho…", "En definitiva…"],
    bot: "Fes de professor/a de correcció. Pregunta a l'alumne com revisa un text i proposa-li dos errors típics perquè els corregeixi en veu alta."
  },
  exam: {
    brief: "Revisa i reescriu un text curt amb errors de puntuació, accents, pronoms febles, barbarismes i temps verbals. Explica breument tres de les correccions.",
    words: 170, minutes: 40,
    focus: ["puntuació", "accents", "pronoms i verbs", "barbarismes"],
    checklist: ["He revisat la puntuació", "He revisat els accents", "He revisat els pronoms", "He eliminat els barbarismes", "He corregit els temps verbals", "Té entre 150 i 190 paraules"]
  }
};
