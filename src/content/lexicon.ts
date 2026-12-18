/**
 * Lèxic temàtic de base (A1): paraules clau per temes, frases útils, errors de castellà i un mini-text.
 * Mateix format que Fonaments (cartes → vocabulari → pràctica → dictat).
 */
import { VOCAB2 } from "./vocab2";
import { VOCAB3 } from "./vocab3";
import type { Basic } from "./basics";
import type { PracticeItem } from "./units";

const c = (q: string, options: string[], answer: string, e: string): PracticeItem => ({ type: "choice", q, options, answer, e });
const g = (q: string, answers: string[], e: string): PracticeItem => ({ type: "gap", q, answers, e });
const f = (q: string, answers: string[], e: string): PracticeItem => ({ type: "fix", q, answers, e });
const t = (q: string, answers: string[], e: string): PracticeItem => ({ type: "transform", q, answers, e });

const L1: Basic = {
  id: "l1", n: 1, title: "L'escola i l'institut", goal: "Anomenar el material, els espais i les activitats de classe i demanar ajuda al professor.",
  cards: [
    { title: "Els espais", html: `<ul><li><b>l'escola</b> (primària) · <b>l'institut</b> (secundària)</li><li><b>l'aula</b> / <b>la classe</b> · <b>el pati</b> · <b>la biblioteca</b> · <b>el gimnàs</b> · <b>el menjador</b></li><li><b>el professor / la professora</b> · <b>l'alumne / l'alumna</b> · <b>el company / la companya</b></li></ul>` },
    { title: "El material", html: `<ul><li><b>el quadern</b> (no <s>la libreta</s>) · <b>el llibre</b> · <b>la motxilla</b> (no <s>mochila</s>)</li><li><b>el bolígraf</b> · <b>el llapis</b> · <b>la goma d'esborrar</b> · <b>el regle</b> · <b>les tisores</b></li><li><b>la pissarra</b> (no <s>pizarra</s>) · <b>el projector</b> · <b>l'ordinador</b></li></ul>` },
    { title: "El temps escolar", html: `<ul><li><b>l'horari</b> · <b>l'assignatura</b> · <b>el curs</b> · <b>el trimestre</b></li><li><b>els deures</b> (no <s>deberes</s>) · <b>l'examen</b> · <b>la nota</b></li><li><b>aprovar</b> ≠ <b>suspendre</b></li></ul>` },
    { title: "Frases útils a classe", html: `<ul><li><i>Puc anar al lavabo?</i></li><li><i>Com es diu això en català?</i></li><li><i>No ho entenc. Ho pot repetir, si us plau?</i></li><li><i>Obriu el llibre per la pàgina vint.</i></li><li><i>Per a demà, feu els deures.</i></li><li><i>Teniu cinc minuts per acabar.</i></li></ul>` },
    { title: "Falsos amics castellà–català", html: `<table><tr><th>Castellà</th><th>Català</th></tr><tr><td>pizarra</td><td>pissarra</td></tr><tr><td>mochila</td><td>motxilla</td></tr><tr><td>libreta</td><td>quadern</td></tr><tr><td>borrar</td><td>esborrar</td></tr><tr><td>deberes</td><td>deures</td></tr><tr><td>recreo</td><td>pati</td></tr><tr><td>asignatura</td><td>assignatura</td></tr></table>` }
  ],
  vocab: [
    { ca: "l'aula", es: "el aula" }, { ca: "la pissarra", es: "la pizarra" }, { ca: "el quadern", es: "el cuaderno" }, { ca: "el bolígraf", es: "el bolígrafo" }, { ca: "el llapis", es: "el lápiz" }, { ca: "la goma d'esborrar", es: "la goma de borrar" },
    { ca: "la motxilla", es: "la mochila" }, { ca: "el pati", es: "el patio, el recreo" }, { ca: "la biblioteca", es: "la biblioteca" }, { ca: "els deures", es: "los deberes" }, { ca: "l'horari", es: "el horario" }, { ca: "l'assignatura", es: "la asignatura" }
  ],
  items: [
    c("«Pizarra» en català és…", ["pissarra", "pisarra", "pissara"], "pissarra", "Doble s entre vocals: pissarra."),
    c("«Mochila» en català és…", ["motxilla", "mochila", "mochilla"], "motxilla", "tx per al so /tʃ/: motxilla."),
    c("«Libreta» en català és…", ["quadern", "llibreta", "bloc"], "quadern", "Es diu quadern."),
    c("«Deberes» en català és…", ["deures", "deberes", "tasques"], "deures", "Els deures."),
    c("«Recreo» en català és…", ["pati", "recreu", "descans"], "pati", "A l'hora del pati."),
    c("«Asignatura» en català és…", ["assignatura", "asignatura", "matèria"], "assignatura", "Assignatura, amb ss."),
    c("«Borrar» en català és…", ["esborrar", "borrar", "treure"], "esborrar", "Esborrar la pissarra."),
    c("Què fa servir el professor per escriure a classe?", ["la pissarra", "la nevera", "el pati"], "la pissarra", "A la pissarra."),
    c("On llegeixes llibres i estudies en silenci?", ["a la biblioteca", "al pati", "al gimnàs"], "a la biblioteca", "Biblioteca."),
    c("Què fas a l'hora del pati?", ["jugar i descansar", "fer l'examen", "escriure una carta"], "jugar i descansar", "El pati és el temps de descans."),
    c("El contrari d'«aprovar» és…", ["suspendre", "estudiar", "sortir"], "suspendre", "Aprovar ≠ suspendre."),
    c("Quina frase és correcta?", ["Puc anar al lavabo?", "Puedo anar al lavabo?", "Pot anar al lavabo?"], "Puc anar al lavabo?", "Jo puc."),
    c("Quina frase demana repetir?", ["Ho pot repetir, si us plau?", "Ho puc fer, si us plau?", "Ho puc veure, si us plau?"], "Ho pot repetir, si us plau?", "Repetir = volver a decir."),
    c("«Com es diu això en català?» serveix per…", ["preguntar una paraula", "saludar", "acomiadar-se"], "preguntar una paraula", "Pregunta de vocabulari."),
    g("Escric al ___ amb un bolígraf. (cuaderno)", ["quadern"], "El quadern."),
    g("Tinc molts ___ per a demà. (deberes)", ["deures"], "Els deures."),
    g("El professor escriu a la ___. (pizarra)", ["pissarra"], "La pissarra."),
    g("Porto els llibres a la ___. (mochila)", ["motxilla"], "La motxilla."),
    g("Aquesta ___ és molt difícil: tinc examen demà. (asignatura)", ["assignatura"], "Assignatura."),
    f("Corregeix: «He deixat la libreta a la mochila.»", ["quadern"], "Libreta → quadern; mochila → motxilla."),
    f("Corregeix: «El profesor escriu a la pizarra.»", ["pissarra"], "Pissarra amb ss."),
    f("Corregeix: «Aquest curs tinc molts deberes.»", ["deures"], "Deures."),
    f("Corregeix: «A l'hora del recreo juguem al futbol.»", ["pati"], "Pati."),
    t("Passa al plural: «l'alumne»", ["els alumnes"], "Els alumnes."),
    t("Passa al femení: «el professor»", ["la professora"], "La professora."),
    t("Digues-ho en català: «Tengo examen mañana.»", ["Tinc examen demà"], "Tinc examen demà."),
    t("Digues-ho en català: «No entiendo.»", ["No ho entenc"], "No ho entenc.")
  ],
  dictation: ["Obriu el llibre per la pàgina vint.", "Puc anar al lavabo, si us plau?", "A l'hora del pati juguem al futbol.", "Tinc molts deures per a demà.", "La professora escriu a la pissarra.", "Porto el quadern a la motxilla."]
};

const L2: Basic = {
  id: "l2", n: 2, title: "La casa", goal: "Dir com és casa teva: les habitacions, els mobles i els electrodomèstics.",
  cards: [
    { title: "Les habitacions", html: `<ul><li><b>la cuina</b> (no <s>cocina</s>) · <b>el menjador</b> · <b>la sala d'estar</b></li><li><b>l'habitació</b> / <b>el dormitori</b> · <b>el bany</b> / <b>el lavabo</b> (no <s>baño</s>)</li><li><b>el passadís</b> · <b>el rebedor</b> · <b>el balcó</b> · <b>la terrassa</b> · <b>l'escala</b> · <b>l'ascensor</b></li></ul>` },
    { title: "Els mobles", html: `<ul><li><b>el llit</b> · <b>l'armari</b> · <b>la taula</b> · <b>la cadira</b> · <b>el sofà</b> · <b>el prestatge</b> (estantería)</li><li><b>el llum</b> · <b>l'espill</b> · <b>l'alfombra</b> · <b>la cortina</b></li></ul>` },
    { title: "Els electrodomèstics", html: `<ul><li><b>la nevera</b> · <b>el forn</b> · <b>la rentadora</b> (no <s>lavadora</s>) · <b>el rentaplats</b> (no <s>lavaplatos</s>)</li><li><b>el televisor</b> · <b>l'aspiradora</b> · <b>el microones</b></li></ul>` },
    { title: "Frases per descriure casa teva", html: `<ul><li><i>Visc en un pis de tres habitacions.</i></li><li><i>La meva casa té un balcó molt gran.</i></li><li><i>A la cuina hi ha una nevera i un forn.</i></li><li><i>El meu dormitori és petit, però lluminós.</i></li><li><i>Compartim el bany amb la meva germana.</i></li></ul>` },
    { title: "Falsos amics castellà–català", html: `<table><tr><th>Castellà</th><th>Català</th></tr><tr><td>cocina</td><td>cuina</td></tr><tr><td>habitación</td><td>habitació</td></tr><tr><td>baño</td><td>bany</td></tr><tr><td>lavadora</td><td>rentadora</td></tr><tr><td>ventana</td><td>finestra</td></tr><tr><td>puerta</td><td>porta</td></tr><tr><td>ascensor</td><td>ascensor</td></tr></table>` }
  ],
  vocab: [
    { ca: "la cuina", es: "la cocina" }, { ca: "el menjador", es: "el comedor" }, { ca: "la sala d'estar", es: "el salón" }, { ca: "l'habitació", es: "la habitación" }, { ca: "el bany", es: "el baño" }, { ca: "el passadís", es: "el pasillo" },
    { ca: "el balcó", es: "el balcón" }, { ca: "el llit", es: "la cama" }, { ca: "l'armari", es: "el armario" }, { ca: "la nevera", es: "la nevera" }, { ca: "la rentadora", es: "la lavadora" }, { ca: "el sofà", es: "el sofá" }
  ],
  items: [
    c("«Cocina» en català és…", ["cuina", "cocina", "cuïna"], "cuina", "Cuina, sense dièresi (diftong)."),
    c("«Habitación» en català és…", ["habitació", "habitación", "cambra"], "habitació", "Habitació."),
    c("«Baño» en català és…", ["bany", "baño", "banyo"], "bany", "Bany."),
    c("«Lavadora» en català és…", ["rentadora", "lavadora", "rentaplats"], "rentadora", "Rentadora."),
    c("«Ventana» en català és…", ["finestra", "ventana", "porta"], "finestra", "Finestra."),
    c("«Cama» en català és…", ["llit", "cama", "lit"], "llit", "El llit (la cama del cos és la cama = pierna)."),
    c("«Pasillo» en català és…", ["passadís", "pasillo", "rebedor"], "passadís", "Passadís."),
    c("On guardes la roba?", ["a l'armari", "a la nevera", "al forn"], "a l'armari", "L'armari."),
    c("On dorms?", ["a l'habitació", "a la cuina", "al balcó"], "a l'habitació", "L'habitació."),
    c("On cuines?", ["a la cuina", "al dormitori", "al passadís"], "a la cuina", "La cuina."),
    c("On menges amb la família?", ["al menjador", "al lavabo", "a l'escala"], "al menjador", "El menjador."),
    c("Què fa servir per rentar la roba?", ["la rentadora", "el forn", "el sofà"], "la rentadora", "Rentadora."),
    c("Què fa servir per guardar el menjar fred?", ["la nevera", "el forn", "l'armari"], "la nevera", "Nevera."),
    c("Quina frase és correcta?", ["Visc en un pis de tres habitacions.", "Vivo en un pis de tres habitacions.", "Visc en un pis de tres habitacións."], "Visc en un pis de tres habitacions.", "Plural: habitacions."),
    g("Dormo al ___ de la meva germana. (dormitorio)", ["dormitori"], "Dormitori."),
    g("Fem el sopar a la ___. (cocina)", ["cuina"], "Cuina."),
    g("Rento la roba amb la ___. (lavadora)", ["rentadora"], "Rentadora."),
    g("Prenem el sol al ___. (balcón)", ["balcó"], "Balcó."),
    g("Miro la tele al ___. (sofá)", ["sofà"], "Sofà."),
    f("Corregeix: «Visc en una cocina petita.»", ["cuina"], "Cuina."),
    f("Corregeix: «La meva habitación és gran.»", ["habitació"], "Habitació."),
    f("Corregeix: «Hi ha una lavadora al baño.»", ["rentadora"], "Rentadora (i bany)."),
    f("Corregeix: «Obre la ventana, si us plau.»", ["finestra"], "Finestra."),
    t("Passa al plural: «el balcó»", ["els balcons"], "Els balcons: sense accent (acaba en -ns)."),
    t("Passa al plural: «l'habitació»", ["les habitacions"], "Les habitacions."),
    t("Digues-ho en català: «La cocina es grande.»", ["La cuina és gran"], "La cuina és gran.")
  ],
  dictation: ["Visc en un pis de tres habitacions.", "A la cuina hi ha una nevera i un forn.", "El meu dormitori és petit, però lluminós.", "Compartim el bany amb la meva germana.", "Prenem el cafè al balcó.", "La rentadora és al passadís."]
};

const L3: Basic = {
  id: "l3", n: 3, title: "La ciutat", goal: "Moure't pel carrer: llocs, transport bàsic i indicacions.",
  cards: [
    { title: "Els llocs", html: `<ul><li><b>el carrer</b> (no <s>calle</s>) · <b>la plaça</b> · <b>l'avinguda</b> · <b>el barri</b> (no <s>barrio</s>)</li><li><b>l'ajuntament</b> (no <s>ayuntamiento</s>) · <b>el mercat</b> · <b>el port</b> · <b>l'estació</b> · <b>l'hospital</b> · <b>el parc</b></li><li><b>l'edifici</b> · <b>el veí / la veïna</b> (no <s>vecino</s>)</li></ul>` },
    { title: "El trànsit", html: `<ul><li><b>el semàfor</b> (no <s>semáforo</s>) · <b>el pas de vianants</b> (no <s>paso de cebra</s>) · <b>la cantonada</b> (no <s>esquina</s>)</li><li><b>la parada d'autobús</b> · <b>el pont</b> · <b>el carril bici</b></li></ul>` },
    { title: "Com demanar i donar indicacions", html: `<ul><li><i>Perdoni, com puc anar a l'estació?</i></li><li><i>Segueixi recte fins al semàfor.</i></li><li><i>Giri a la dreta / a l'esquerra.</i></li><li><i>És al final del carrer, a mà dreta.</i></li><li><i>Està molt lluny? — No, és a cinc minuts a peu.</i></li></ul>` },
    { title: "On és? Preposicions de lloc", html: `<table><tr><th>davant de</th><th>darrere de</th><th>al costat de</th><th>entre</th></tr><tr><td>El parc és davant de l'ajuntament.</td><td>L'escola és darrere de l'església.</td><td>La farmàcia és al costat del banc.</td><td>El bar és entre la fleca i el banc.</td></tr></table>` },
    { title: "Falsos amics castellà–català", html: `<table><tr><th>Castellà</th><th>Català</th></tr><tr><td>calle</td><td>carrer</td></tr><tr><td>esquina</td><td>cantonada</td></tr><tr><td>semáforo</td><td>semàfor</td></tr><tr><td>paso de peatones</td><td>pas de vianants</td></tr><tr><td>ayuntamiento</td><td>ajuntament</td></tr><tr><td>vecino</td><td>veí</td></tr></table>` }
  ],
  vocab: [
    { ca: "el carrer", es: "la calle" }, { ca: "la plaça", es: "la plaza" }, { ca: "el barri", es: "el barrio" }, { ca: "l'ajuntament", es: "el ayuntamiento" }, { ca: "el mercat", es: "el mercado" }, { ca: "la parada", es: "la parada" },
    { ca: "el semàfor", es: "el semáforo" }, { ca: "el pas de vianants", es: "el paso de peatones" }, { ca: "la cantonada", es: "la esquina" }, { ca: "el port", es: "el puerto" }, { ca: "l'edifici", es: "el edificio" }, { ca: "el veí", es: "el vecino" }
  ],
  items: [
    c("«Calle» en català és…", ["carrer", "calle", "cantó"], "carrer", "Carrer."),
    c("«Esquina» en català és…", ["cantonada", "esquina", "racó"], "cantonada", "Cantonada."),
    c("«Semáforo» en català és…", ["semàfor", "semáforo", "semafor"], "semàfor", "Semàfor: plana en -r, accent a la tònica."),
    c("«Paso de peatones» en català és…", ["pas de vianants", "pas de peatons", "pas de zebra"], "pas de vianants", "Pas de vianants."),
    c("«Ayuntamiento» en català és…", ["ajuntament", "ayuntament", "alcaldia"], "ajuntament", "Ajuntament."),
    c("«Barrio» en català és…", ["barri", "barrio", "barre"], "barri", "Barri."),
    c("«Vecino» en català és…", ["veí", "vecí", "vei"], "veí", "Veí: la i porta accent."),
    c("On compres fruita i verdura frescos?", ["al mercat", "a l'hospital", "al port"], "al mercat", "Mercat."),
    c("Què has de respectar abans de creuar el carrer?", ["el semàfor", "el pont", "el port"], "el semàfor", "Semàfor."),
    c("Quina frase dona una indicació?", ["Segueixi recte fins al semàfor.", "Jo vull menjar.", "Tinc son."], "Segueixi recte fins al semàfor.", "Indicació amb imperatiu formal."),
    c("«Gira a la dreta» vol dir…", ["girar cap a la mà dreta", "continuar recte", "tornar enrere"], "girar cap a la mà dreta", "Dreta ≠ esquerra."),
    c("«És a cinc minuts a peu» vol dir…", ["cal caminar cinc minuts", "hi anem en autobús", "és molt lluny"], "cal caminar cinc minuts", "A peu = caminant."),
    c("Quina frase és correcta?", ["La farmàcia és al costat del banc.", "La farmàcia és al costat el banc.", "La farmàcia és costat del banc."], "La farmàcia és al costat del banc.", "al costat de + el = del."),
    c("Quina frase és correcta?", ["El parc és davant de l'ajuntament.", "El parc és davant l'ajuntament de.", "El parc és davant a l'ajuntament."], "El parc és davant de l'ajuntament.", "davant de."),
    g("Vivim al ___ de Dalt Vila. (barrio)", ["barri"], "Barri."),
    g("Girem a la ___ . (esquina)", ["cantonada"], "Cantonada."),
    g("Esperem l'autobús a la ___. (parada)", ["parada"], "Parada."),
    g("L'___ és a la plaça. (ayuntamiento)", ["ajuntament"], "L'ajuntament."),
    g("El ___ del segon pis és molt amable. (vecino)", ["veí"], "Veí."),
    f("Corregeix: «Visc en aquest calle.»", ["carrer"], "Carrer, masculí: aquest carrer."),
    f("Corregeix: «Gira a l'esquina.»", ["cantonada"], "Cantonada."),
    f("Corregeix: «Creuem pel paso de peatones.»", ["pas de vianants"], "Pas de vianants."),
    f("Corregeix: «L'ayuntament és a la plaça.»", ["ajuntament"], "Ajuntament."),
    t("Digues-ho en català: «Gire a la derecha.»", ["Giri a la dreta"], "Giri a la dreta."),
    t("Digues-ho en català: «Sigue recto hasta el semáforo.»", ["Segueixi recte fins al semàfor"], "Segueixi recte fins al semàfor."),
    t("Passa al plural: «el carrer»", ["els carrers"], "Els carrers.")
  ],
  dictation: ["Perdoni, com puc anar a l'estació?", "Segueixi recte fins al semàfor.", "Giri a la dreta i és al final del carrer.", "El parc és davant de l'ajuntament.", "És a cinc minuts a peu.", "Visc al barri del port."]
};

const L4: Basic = {
  id: "l4", n: 4, title: "Menjar i botigues", goal: "Anomenar aliments, anar a comprar i demanar a una botiga o un restaurant.",
  cards: [
    { title: "Els aliments", html: `<ul><li><b>el pa</b> · <b>la llet</b> · <b>els ous</b> (no <s>huevos</s>) · <b>el formatge</b> (no <s>queso</s>) · <b>la mantega</b></li><li><b>la carn</b> · <b>el peix</b> (no <s>pescado</s>) · <b>el pollastre</b> · <b>l'arròs</b> · <b>la pasta</b></li><li><b>la fruita</b> · <b>la verdura</b> · <b>l'oli</b> · <b>la sal</b> · <b>el sucre</b></li></ul>` },
    { title: "Les botigues", html: `<ul><li><b>el forn</b> (pa) · <b>la carnisseria</b> · <b>la peixateria</b> (no <s>pescadería</s>) · <b>la fruiteria</b></li><li><b>el supermercat</b> · <b>la farmàcia</b> · <b>la papereria</b> · <b>la llibreria</b></li></ul>` },
    { title: "Anar a comprar", html: `<ul><li><i>Bon dia! Què vol?</i></li><li><i>Em posa mig quilo de pomes, si us plau?</i></li><li><i>Algun altre producte? — No, res més. Quant és?</i></li><li><i>Són tres euros amb cinquanta.</i></li><li><i>Ho vol per emportar o per menjar aquí?</i></li></ul>` },
    { title: "Al restaurant", html: `<ul><li><i>Una taula per a quatre, si us plau.</i></li><li><i>Què tenen de menú?</i></li><li><i>De primer vull una sopa; de segon, peix.</i></li><li><i>De beure, aigua amb gas.</i></li><li><i>El compte, si us plau.</i></li></ul>` },
    { title: "Falsos amics castellà–català", html: `<table><tr><th>Castellà</th><th>Català</th></tr><tr><td>huevos</td><td>ous</td></tr><tr><td>queso</td><td>formatge</td></tr><tr><td>pescado</td><td>peix</td></tr><tr><td>panadería</td><td>forn de pa</td></tr><tr><td>pescadería</td><td>peixateria</td></tr><tr><td>la cuenta</td><td>el compte</td></tr></table>` }
  ],
  vocab: [
    { ca: "el pa", es: "el pan" }, { ca: "la llet", es: "la leche" }, { ca: "els ous", es: "los huevos" }, { ca: "el formatge", es: "el queso" }, { ca: "la carn", es: "la carne" }, { ca: "el peix", es: "el pescado" },
    { ca: "la fruita", es: "la fruta" }, { ca: "la verdura", es: "la verdura" }, { ca: "el forn", es: "la panadería, el horno" }, { ca: "la carnisseria", es: "la carnicería" }, { ca: "la peixateria", es: "la pescadería" }, { ca: "la fruiteria", es: "la frutería" }
  ],
  items: [
    c("«Huevos» en català és…", ["ous", "ovos", "ouos"], "ous", "Els ous."),
    c("«Queso» en català és…", ["formatge", "queso", "quès"], "formatge", "Formatge."),
    c("«Pescado» en català és…", ["peix", "pescat", "peixat"], "peix", "El peix."),
    c("«Leche» en català és…", ["llet", "let", "lleche"], "llet", "La llet."),
    c("«Pan» en català és…", ["pa", "pan", "pà"], "pa", "El pa; monosíl·lab sense accent."),
    c("«Pescadería» en català és…", ["peixateria", "pescateria", "peixeria"], "peixateria", "Peixateria."),
    c("On compres pa?", ["al forn", "a la carnisseria", "a la peixateria"], "al forn", "Forn."),
    c("On compres peix?", ["a la peixateria", "al forn", "a la fruiteria"], "a la peixateria", "Peixateria."),
    c("On compres carn?", ["a la carnisseria", "a la farmàcia", "a la fruiteria"], "a la carnisseria", "Carnisseria."),
    c("On compres pomes i taronges?", ["a la fruiteria", "a la llibreria", "a la papereria"], "a la fruiteria", "Fruiteria."),
    c("Què diries en una fruiteria per demanar peres?", ["Em posa mig quilo de peres, si us plau?", "Quant val el cotxe?", "On és el lavabo?"], "Em posa mig quilo de peres, si us plau?", "Demanar a la botiga."),
    c("Què diries al final d'un dinar al restaurant?", ["El compte, si us plau.", "Bon dia.", "Fins demà."], "El compte, si us plau.", "El compte."),
    c("«De primer» i «de segon» són…", ["parts del menú", "dies de la setmana", "colors"], "parts del menú", "Primer plat i segon plat."),
    c("Quina frase és correcta?", ["Vull un cafè amb llet.", "Vull un cafè con llet.", "Vull un cafè de llet."], "Vull un cafè amb llet.", "Amb llet."),
    g("Per esmorzar prenc pa amb ___. (queso)", ["formatge"], "Formatge."),
    g("Aquesta amanida porta ___ durs. (huevos)", ["ous"], "Ous."),
    g("Els divendres mengem ___ . (pescado)", ["peix"], "Peix."),
    g("Compro el pa al ___. (horno/panadería)", ["forn"], "Forn."),
    g("Prenc un got de ___ cada matí. (leche)", ["llet"], "Llet."),
    f("Corregeix: «Vull huevos fregits.»", ["ous"], "Ous."),
    f("Corregeix: «M'agrada el queso.»", ["formatge"], "Formatge."),
    f("Corregeix: «Compro el peix a la pescadería.»", ["peixateria"], "Peixateria."),
    f("Corregeix: «Vull mitja quilo de pomes.»", ["mig quilo"], "Quilo és masculí: mig quilo."),
    t("Digues-ho en català: «Quiero un kilo de manzanas.»", ["Vull un quilo de pomes"], "Manzanas = pomes."),
    t("Digues-ho en català: «La cuenta, por favor.»", ["El compte, si us plau"], "El compte, si us plau."),
    t("Passa al plural: «l'ou»", ["els ous"], "Els ous.")
  ],
  dictation: ["Em posa mig quilo de pomes, si us plau?", "El compte, si us plau.", "De primer vull una sopa; de segon, peix.", "Compro el pa al forn del barri.", "Els divendres mengem peix.", "Per esmorzar prenc pa amb formatge."]
};

const L5: Basic = {
  id: "l5", n: 5, title: "El cos humà i la salut", goal: "Anomenar les parts del cos i explicar què et fa mal.",
  cards: [
    { title: "El cap i la cara", html: `<ul><li><b>el cap</b> (no <s>cabeza</s>) · <b>els cabells</b> · <b>la cara</b> · <b>els ulls</b> · <b>el nas</b> · <b>la boca</b> · <b>l'orella</b> (no <s>oreja</s>) · <b>les dents</b></li></ul>` },
    { title: "El tronc i les extremitats", html: `<ul><li><b>el coll</b> · <b>l'esquena</b> (no <s>espalda</s>) · <b>el pit</b> · <b>la panxa</b> · <b>el braç</b> · <b>la mà</b> · <b>el dit</b></li><li><b>la cama</b> · <b>el genoll</b> (no <s>rodilla</s>) · <b>el turmell</b> · <b>el peu</b></li></ul>` },
    { title: "Em fa mal…", html: `<p>Per dir què et fa mal, hi ha dues estructures:</p><ul><li><i>Em fa mal <b>el cap</b>.</i> (singular) · <i>Em fan mal <b>els peus</b>.</i> (plural)</li><li><i>Tinc mal de <b>cap</b> / de <b>panxa</b> / de <b>coll</b>.</i></li></ul><div class="tip">Per dir què et fa mal, el més habitual és <b>fer mal</b> o <b>tenir mal de</b>. També existeix <b>doldre</b> (<i>em dol el cap</i>), però mai <s>me duele</s>.</div>` },
    { title: "Al metge", html: `<ul><li><i>Tinc febre i em fa mal la gola.</i></li><li><i>Estic refredat / refredada.</i></li><li><i>Em sento malament. Em marejo.</i></li><li><i>Vaig a la farmàcia a comprar un medicament.</i></li><li><i>Necessito demanar hora al metge.</i></li></ul>` },
    { title: "Falsos amics castellà–català", html: `<table><tr><th>Castellà</th><th>Català</th></tr><tr><td>cabeza</td><td>cap</td></tr><tr><td>espalda</td><td>esquena</td></tr><tr><td>rodilla</td><td>genoll</td></tr><tr><td>oreja</td><td>orella</td></tr><tr><td>muela</td><td>queixal</td></tr><tr><td>pelo</td><td>cabell / pèl</td></tr></table>` }
  ],
  vocab: [
    { ca: "el cap", es: "la cabeza" }, { ca: "els cabells", es: "el pelo (de la cabeza)" }, { ca: "els ulls", es: "los ojos" }, { ca: "el nas", es: "la nariz" }, { ca: "la boca", es: "la boca" }, { ca: "l'orella", es: "la oreja" },
    { ca: "el coll", es: "el cuello" }, { ca: "l'esquena", es: "la espalda" }, { ca: "el braç", es: "el brazo" }, { ca: "la mà", es: "la mano" }, { ca: "el genoll", es: "la rodilla" }, { ca: "el peu", es: "el pie" }
  ],
  items: [
    c("«Cabeza» en català és…", ["cap", "cabessa", "testa"], "cap", "El cap."),
    c("«Espalda» en català és…", ["esquena", "espatlla", "esquen"], "esquena", "L'esquena."),
    c("«Rodilla» en català és…", ["genoll", "rodella", "turmell"], "genoll", "El genoll."),
    c("«Oreja» en català és…", ["orella", "oreja", "orelle"], "orella", "L'orella."),
    c("«Mano» en català és…", ["mà", "ma", "man"], "mà", "La mà (diacrític: ma = mi)."),
    c("«Ojo» en català és…", ["ull", "ojo", "ulls"], "ull", "L'ull (plural: els ulls)."),
    c("«Brazo» en català és…", ["braç", "brasso", "brac"], "braç", "Braç, amb ç."),
    c("Amb què sents?", ["amb les orelles", "amb els peus", "amb els genolls"], "amb les orelles", "Orelles."),
    c("Amb què camines?", ["amb els peus", "amb les mans", "amb els ulls"], "amb els peus", "Peus."),
    c("Amb què mires?", ["amb els ulls", "amb el nas", "amb la boca"], "amb els ulls", "Ulls."),
    c("Quina frase és correcta?", ["Em fa mal el cap.", "Me duele el cap.", "Em duele el cap."], "Em fa mal el cap.", "Fer mal."),
    c("Quina frase és correcta?", ["Em fan mal els peus.", "Em fa mal els peus.", "Em fan mal el peus."], "Em fan mal els peus.", "Plural: fan mal."),
    c("Quina frase és correcta?", ["Tinc mal de panxa.", "Tengo mal de panxa.", "Tinc mal la panxa."], "Tinc mal de panxa.", "Tinc mal de + part."),
    c("«Estic refredat» vol dir…", ["tinc un refredat", "tinc fam", "tinc son"], "tinc un refredat", "Refredat = resfriado."),
    g("Em fa mal el ___ . (cabeza)", ["cap"], "Cap."),
    g("Tinc mal d'___. (espalda)", ["esquena"], "Esquena."),
    g("Em fan mal els ___. (rodillas)", ["genolls"], "Genolls."),
    g("Aixeco la ___ per demanar la paraula. (mano)", ["mà"], "Mà."),
    g("Els ___ em fan mal perquè he llegit molt. (ojos)", ["ulls"], "Ulls."),
    f("Corregeix: «Em fa mal la cabeza.»", ["cap"], "El cap."),
    f("Corregeix: «Tinc mal d'espalda.»", ["esquena"], "L'esquena."),
    f("Corregeix: «Em fa mal l'oreja.»", ["orella"], "Orella."),
    t("Digues-ho en català: «Me duele la espalda.»", ["Em fa mal l'esquena"], "Em fa mal l'esquena."),
    t("Digues-ho en català: «Tengo dolor de cabeza.»", ["Tinc mal de cap"], "Tinc mal de cap."),
    t("Passa al plural: «el peu»", ["els peus"], "Els peus.")
  ],
  dictation: ["Em fa mal el cap.", "Em fan mal els peus.", "Tinc mal d'esquena.", "Tinc febre i em fa mal la gola.", "Necessito demanar hora al metge.", "Aixeco la mà per demanar la paraula."]
};

/** Lèxic temàtic de base (A1). */


const L6: Basic = {
  id: "l6", n: 6, title: "La roba, el temps i les estacions", goal: "Descriure què et poses, el temps que fa i les estacions de l'any.",
  cards: [
    { title: "La roba", html: `<ul><li><b>la camisa</b> · <b>la samarreta</b> · <b>el jersei</b> · <b>el pantaló</b> (o els pantalons) · <b>la faldilla</b> · <b>el vestit</b></li><li><b>l'abric</b> · <b>el jaqueta</b> no: <b>la jaqueta</b> · <b>la bufanda</b> · <b>els guants</b> · <b>el barret</b></li><li><b>les sabates</b> · <b>les sabatilles</b> · <b>les botes</b> · <b>els mitjons</b> (no <s>calcetines</s>)</li></ul>` },
    { title: "Verbs de la roba", html: `<ul><li><b>posar-se</b> una peça: <i>Em poso el jersei.</i></li><li><b>treure's</b>: <i>Em trec l'abric.</i></li><li><b>portar</b>: <i>Porta una camisa blava.</i></li><li><b>anar vestit de</b>: <i>Va vestida de negre.</i></li></ul>` },
    { title: "Les estacions", html: `<table><tr><th>Estació</th><th>Temps habitual</th></tr><tr><td>la primavera</td><td>fa bon temps, plou</td></tr><tr><td>l'estiu</td><td>fa calor, fa sol</td></tr><tr><td>la tardor</td><td>fa vent, plou</td></tr><tr><td>l'hivern</td><td>fa fred, neva</td></tr></table>` },
    { title: "Fer temps", html: `<ul><li><i>Fa calor / fa fred / fa sol / fa vent / fa bon temps / fa mal temps.</i></li><li><i>Plou. Neva. Està ennuvolat. Hi ha boira.</i></li><li><i>Quin temps fa avui? Fa 25 graus.</i></li></ul>` },
    { title: "Errors típics", html: `<ul><li>❌ <s>calcetines</s> · ✅ <b>mitjons</b></li><li>❌ <s>bufanda</s> en castellà és <i>bufanda</i>: ✅ <b>bufanda</b></li><li>❌ <s>hace calor</s> calcat · ✅ <b>fa calor</b></li><li>❌ <s>Estic calor</s> · ✅ <b>Tinc calor</b> / <b>Fa calor</b></li></ul>` }
  ],
  vocab: [
    { ca: "la camisa", es: "la camisa" }, { ca: "la samarreta", es: "la camiseta" }, { ca: "el jersei", es: "el jersey" }, { ca: "la faldilla", es: "la falda" }, { ca: "l'abric", es: "el abrigo" }, { ca: "els mitjons", es: "los calcetines" },
    { ca: "les sabates", es: "los zapatos" }, { ca: "la bufanda", es: "la bufanda" }, { ca: "posar-se", es: "ponerse" }, { ca: "treure's", es: "quitarse" }, { ca: "fa calor", es: "hace calor" }, { ca: "plou", es: "llueve" }
  ],
  items: [
    c("«Calcetines» en català:", ["mitjons", "calcetins", "mitges"], "mitjons", "mitjons."),
    c("«Falda» en català:", ["faldilla", "falda", "faldeta"], "faldilla", "faldilla."),
    c("«Camiseta» en català:", ["samarreta", "camiseta", "camisola"], "samarreta", "samarreta."),
    c("«Zapatos» en català:", ["sabates", "zapats", "sabatos"], "sabates", "sabates."),
    c("«Abrigo» en català:", ["abric", "abrigo", "abrics"], "abric", "abric."),
    c("«Ponerse» en català:", ["posar-se", "ponerse", "possar-se"], "posar-se", "posar-se."),
    c("«Quitarse» en català:", ["treure's", "traure's", "quitar-se"], "treure's", "treure's."),
    c("A l'estiu ___ calor.", ["fa", "està", "hi ha"], "fa", "fa calor."),
    c("A l'hivern ___ fred.", ["fa", "és", "està"], "fa", "fa fred."),
    c("Avui ___ . (llueve)", ["plou", "fa pluja", "està plovent bé"], "plou", "plou."),
    c("Tinc ___ . (calor)", ["calor", "calent", "calenta"], "calor", "tinc calor."),
    c("Quina frase és correcta?", ["Em poso el jersei.", "Me poso el jersei.", "Em ponso el jersei."], "Em poso el jersei.", "em poso."),
    c("Quina frase és correcta?", ["Fa fred avui.", "Està fred avui.", "Fa de fred avui."], "Fa fred avui.", "fa fred."),
    c("Quina frase és correcta?", ["Va vestida de negre.", "Va vestida en negre.", "Va vestida amb negre."], "Va vestida de negre.", "vestit de."),
    c("Estació en què neva:", ["l'hivern", "l'estiu", "la primavera"], "l'hivern", "Hivern."),
    c("Estació de les flors:", ["la primavera", "la tardor", "l'estiu"], "la primavera", "Primavera."),
    c("Quina frase és correcta?", ["El pantaló és nou.", "Els pantaló són nous.", "El pantalons és nou."], "El pantaló és nou.", "concordança."),
    c("Per al fred et poses:", ["una bufanda", "un banyador", "unes sandàlies"], "una bufanda", "Roba d'hivern."),
    g("Em ___ l'abric quan fa fred. (posar)", ["poso"], "em poso."),
    g("Em ___ el jersei quan entro. (treure)", ["trec"], "em trec."),
    g("A l'estiu ___ calor. (fer)", ["fa"], "fa calor."),
    g("Avui ___ molt. (ploure)", ["plou"], "plou."),
    g("A l'hivern ___ (nevar) molt a la muntanya.", ["neva"], "neva."),
    g("Porto ___ mitjons blancs.", ["uns"], "uns mitjons."),
    f("Corregeix: «Em vaig posar els calcetines.»", ["Em vaig posar els mitjons"], "mitjons."),
    f("Corregeix: «Està calor a l'estiu.»", ["Fa calor a l'estiu"], "fa calor."),
    f("Corregeix: «Estic molt calor.»", ["Tinc molta calor"], "tinc calor."),
    t("Passa al plural: «El jersei és blau.»", ["Els jerseis són blaus"], "Plural."),
    t("Passa a la negació: «Fa fred.»", ["No fa fred"], "no fa fred.")
  ],
  dictation: ["Avui fa fred i em poso l'abric.", "A l'estiu fa molta calor.", "Porto uns mitjons blancs.", "La faldilla és nova.", "A l'hivern neva a la muntanya.", "La primavera és la meva estació preferida."]
};

const L7: Basic = {
  id: "l7", n: 7, title: "Oficis i professions", goal: "Dir a què et dediques i entendre els noms d'oficis en masculí i femení.",
  cards: [
    { title: "Oficis comuns", html: `<ul><li><b>el mestre / la mestra</b> · <b>el professor / la professora</b></li><li><b>el metge / la metgessa</b> · <b>l'infermer / la infermera</b></li><li><b>el cambrer / la cambrera</b> · <b>el cuiner / la cuinera</b></li><li><b>l'advocat / l'advocada</b> · <b>el jutge / la jutgessa</b></li><li><b>el pagès / la pagesa</b> · <b>el pescador / la pescadora</b></li></ul>` },
    { title: "Com es forma el femení", html: `<ul><li>Gènere regular: <b>-o → -a</b> (mestre → mestra, advocat → advocada).</li><li><b>-e → -essa</b>: <i>metge → metgessa, alcalde → alcaldessa</i>.</li><li><b>-or → -ora</b>: <i>pescador → pescadora</i>.</li><li>Invariables: <i>l'artista, el periodista / la periodista, el guia / la guia</i>.</li></ul>` },
    { title: "Dir a què et dediques", html: `<ul><li><i>Sóc mestra.</i> (sense article: <s>Sóc una mestra</s>)</li><li><i>Treballo d'infermer / de cambrera.</i></li><li><i>Treballo a un hospital / en una escola.</i></li><li><i>Em dedico a l'ensenyament.</i></li></ul>` },
    { title: "El món laboral", html: `<ul><li><b>la feina</b> / <b>el treball</b> · <b>l'empresa</b> · <b>el sou</b> (o el salari)</li><li><b>el contracte</b> · <b>l'horari</b> · <b>les vacances</b></li><li><b>buscar feina</b> · <b>una entrevista de feina</b> · <b>el currículum</b></li></ul>` },
    { title: "Errors típics", html: `<ul><li>❌ <s>Sóc una mestra</s> · ✅ <b>Sóc mestra</b></li><li>❌ <s>la metge</s> (si és dona) · ✅ <b>la metgessa</b> (també s'accepta <i>la metge</i> en l'ús, però millor <i>metgessa</i>)</li><li>❌ <s>treball de camarero</s> · ✅ <b>treballo de cambrer</b></li><li>❌ <s>sueldo</s> · ✅ <b>sou</b></li></ul>` }
  ],
  vocab: [
    { ca: "el mestre", es: "el maestro" }, { ca: "el metge", es: "el médico" }, { ca: "l'infermer", es: "el enfermero" }, { ca: "el cambrer", es: "el camarero" }, { ca: "el cuiner", es: "el cocinero" }, { ca: "l'advocat", es: "el abogado" },
    { ca: "el pagès", es: "el campesino" }, { ca: "el pescador", es: "el pescador" }, { ca: "la feina", es: "el trabajo" }, { ca: "el sou", es: "el sueldo" }, { ca: "l'empresa", es: "la empresa" }, { ca: "el currículum", es: "el currículum" }
  ],
  items: [
    c("«Camarero» en català:", ["cambrer", "camarer", "cambrer\u00e0"], "cambrer", "cambrer."),
    c("«Médica» en català:", ["metgessa", "metga", "doctora"], "metgessa", "metgessa."),
    c("«Enfermera» en català:", ["infermera", "enfermera", "infermira"], "infermera", "infermera."),
    c("«Sueldo» en català:", ["sou", "sueldo", "salari de baix"], "sou", "sou."),
    c("«Trabajo» en català:", ["feina", "treball", "tots dos"], "tots dos", "feina i treball."),
    c("Femení de «pescador»:", ["pescadora", "pescadessa", "pescadera"], "pescadora", "-or → -ora."),
    c("Femení de «alcalde»:", ["alcaldessa", "alcalda", "alcaldera"], "alcaldessa", "-e → -essa."),
    c("Femení de «advocat»:", ["advocada", "advocata", "advocatessa"], "advocada", "advocada."),
    c("Femení de «periodista»:", ["la periodista", "la periodisa", "la periodista-a"], "la periodista", "invariable."),
    c("Quina frase és correcta?", ["Sóc mestra.", "Sóc una mestra.", "Sóc la mestra de professió."], "Sóc mestra.", "sense article."),
    c("Quina frase és correcta?", ["Treballo de cambrer.", "Treballo com a cambrer, a.", "Treballo en cambrer."], "Treballo de cambrer.", "treballar de."),
    c("Quina frase és correcta?", ["Treballo en una escola.", "Treballo a una escola.", "Les dues són vàlides."], "Les dues són vàlides.", "a/en."),
    c("Vull enviar la meva feina a l'empresa:", ["el currículum", "l'horari", "el contracte"], "el currículum", "currículum."),
    c("Una persona que arregla coses:", ["manyà", "mestre", "jutge"], "manyà", "manyà."),
    c("La persona que cuina:", ["el cuiner", "el cambrer", "el pagès"], "el cuiner", "Cuiner."),
    c("Un lloc on treballa un metge:", ["l'hospital", "l'escola", "el mercat"], "l'hospital", "Hospital."),
    g("La meva mare és ___ . (infermer)", ["infermera"], "femení."),
    g("Ella és ___ . (metge)", ["metgessa"], "metgessa."),
    g("Sóc ___ . (mestre, femení)", ["mestra"], "mestra."),
    g("Treballo ___ cambrer. (de)", ["de"], "de."),
    g("Busco ___ . (feina)", ["feina"], "feina."),
    g("El meu ___ és de 1.500 euros. (sou)", ["sou"], "sou."),
    f("Corregeix: «Sóc una infermera.»", ["Sóc infermera"], "sense article."),
    f("Corregeix: «El meu sueldo és baix.»", ["El meu sou és baix"], "sou."),
    f("Corregeix: «Treballo de camarero.»", ["Treballo de cambrer"], "cambrer."),
    t("Passa al femení: «El cuiner és bo.»", ["La cuinera és bona"], "femení."),
    t("Passa al plural: «El metge és simpàtic.»", ["Els metges són simpàtics"], "plural.")
  ],
  dictation: ["Sóc mestra en una escola d'Eivissa.", "La meva germana és infermera.", "Treballa de cambrer a l'estiu.", "El sou és bo i l'horari també.", "Busco feina a la ciutat.", "El currículum és a la taula."]
};

const L8: Basic = {
  id: "l8", n: 8, title: "Animals i natura", goal: "Anomenar animals domèstics, de la fauna de les Illes i elements de la natura.",
  cards: [
    { title: "Animals domèstics", html: `<ul><li><b>el gos</b> · <b>el gat</b> · <b>el cavall</b> · <b>l'ovella</b> · <b>la vaca</b> · <b>el porc</b> · <b>la gallina</b> · <b>el conill</b></li></ul>` },
    { title: "Fauna de les Illes", html: `<ul><li><b>el gavià</b> · <b>la sargantana</b> (a Eivissa i Formentera: <i>sargantana pitiüsa</i>) · <b>el ca eivissenc</b> · <b>el moix</b> (a Mallorca, el gat)</li><li><b>el peix</b> · <b>la tortuga</b> · <b>el calamar</b> · <b>el pop</b></li></ul>` },
    { title: "La natura", html: `<ul><li><b>l'arbre</b> · <b>la flor</b> · <b>l'herba</b> · <b>la muntanya</b> · <b>el riu</b> · <b>la platja</b> · <b>el mar</b> · <b>el bosc</b></li><li><b>el pi</b> · <b>l'ametller</b> · <b>l'olivera</b> · <b>la figuera</b></li></ul>` },
    { title: "Plurals i articles", html: `<ul><li><b>un gos → gossos</b> (-s → -ssos) · <b>un peix → peixos</b> (-x → -xos)</li><li><b>una vaca → vaques</b> (c → qu davant e)</li><li><b>un arbre → arbres</b> · <b>l'ovella → les ovelles</b></li></ul>` },
    { title: "Errors típics", html: `<ul><li>❌ <s>gossos</s> és correcte; ❌ <s>gosos</s> · ✅ <b>gossos</b></li><li>❌ <s>vacas</s> · ✅ <b>vaques</b></li><li>❌ <s>un aranya</s> · ✅ <b>una aranya</b></li><li>❌ <s>l'ocell</s> és correcte; ❌ <s>el pájaro</s> · ✅ <b>l'ocell</b></li></ul>` }
  ],
  vocab: [
    { ca: "el gos", es: "el perro" }, { ca: "el gat", es: "el gato" }, { ca: "l'ocell", es: "el pájaro" }, { ca: "el peix", es: "el pez" }, { ca: "la vaca", es: "la vaca" }, { ca: "l'ovella", es: "la oveja" },
    { ca: "la gallina", es: "la gallina" }, { ca: "l'arbre", es: "el árbol" }, { ca: "la flor", es: "la flor" }, { ca: "el bosc", es: "el bosque" }, { ca: "el riu", es: "el río" }, { ca: "l'olivera", es: "el olivo" }
  ],
  items: [
    c("«Pájaro» en català:", ["ocell", "pàjar", "ocells"], "ocell", "ocell."),
    c("«Perro» en català:", ["gos", "gat", "pèl"], "gos", "gos."),
    c("«Oveja» en català:", ["ovella", "ovelle", "oveya"], "ovella", "ovella."),
    c("«Bosque» en català:", ["bosc", "bosque", "boscs"], "bosc", "bosc."),
    c("Plural de «gos»:", ["gossos", "gosos", "goses"], "gossos", "gossos."),
    c("Plural de «peix»:", ["peixos", "peixes", "peixs"], "peixos", "peixos."),
    c("Plural de «vaca»:", ["vaques", "vacas", "vaces"], "vaques", "vaques."),
    c("Plural de «arbre»:", ["arbres", "arbors", "arbresos"], "arbres", "arbres."),
    c("Plural de «flor»:", ["flors", "flores", "florts"], "flors", "flors."),
    c("Quina frase és correcta?", ["Una aranya.", "Un aranya.", "Una aranya gran, a."], "Una aranya.", "femení."),
    c("Quina frase és correcta?", ["Tinc un gat i dos gossos.", "Tinc un gat i dos gosos.", "Tinc un gat i dos goses."], "Tinc un gat i dos gossos.", "gossos."),
    c("Quina frase és correcta?", ["El pi és un arbre.", "El pi és una arbre.", "La pi és un arbre."], "El pi és un arbre.", "arbre és masculí."),
    c("Animal que vola:", ["l'ocell", "la vaca", "el peix"], "l'ocell", "ocell."),
    c("Animal que viu a l'aigua:", ["el peix", "el gat", "la gallina"], "el peix", "peix."),
    c("Arbre de l'oli:", ["l'olivera", "l'ametller", "el pi"], "l'olivera", "olivera."),
    c("El ca eivissenc és:", ["un gos", "un gat", "un ocell"], "un gos", "Gos de caça."),
    g("Tinc dos ___ . (gos)", ["gossos"], "gossos."),
    g("Hi ha moltes ___ al camp. (vaca)", ["vaques"], "vaques."),
    g("Els ___ nien als arbres. (ocell)", ["ocells"], "ocells."),
    g("El ___ és a l'aigua. (peix)", ["peix"], "peix."),
    g("La ___ fa ous. (gallina)", ["gallina"], "gallina."),
    g("Les ___ són blanques. (ovella)", ["ovelles"], "ovelles."),
    f("Corregeix: «Tinc dos gosos.»", ["Tinc dos gossos"], "gossos."),
    f("Corregeix: «Hi ha moltes vacas.»", ["Hi ha moltes vaques"], "vaques."),
    f("Corregeix: «Un aranya gran.»", ["Una aranya gran"], "una aranya."),
    t("Passa al plural: «El peix neda.»", ["Els peixos neden"], "plural."),
    t("Passa al plural: «L'ocell canta.»", ["Els ocells canten"], "plural.")
  ],
  dictation: ["Tinc un gat i dos gossos.", "Les ovelles són al camp.", "El peix viu a l'aigua.", "L'ocell canta al matí.", "A Eivissa hi ha moltes oliveres.", "La flor és vermella."]
};

const L9: Basic = {
  id: "l9", n: 9, title: "El transport i els viatges", goal: "Moure't per la ciutat i viatjar: comprar bitllets, preguntar horaris i descriure un trajecte.",
  cards: [
    { title: "Mitjans de transport", html: `<ul><li><b>el cotxe</b> · <b>l'autobús</b> · <b>el tren</b> · <b>l'avió</b> · <b>el vaixell</b> · <b>la bicicleta</b> · <b>la moto</b> · <b>el taxi</b></li><li><i>Vaig <b>en</b> cotxe / <b>en</b> autobús / <b>en</b> avió / <b>amb</b> bicicleta / <b>a</b> peu.</i></li></ul>` },
    { title: "Al port, a l'aeroport i a l'estació", html: `<ul><li><b>el bitllet</b> (no <s>el billet</s>) · <b>el bitllet d'anada i tornada</b> · <b>l'andana</b> · <b>l'horari</b></li><li><b>la maleta</b> · <b>l'equipatge</b> · <b>la targeta d'embarcament</b> · <b>el control de seguretat</b></li><li><b>el retard</b> · <b>la sortida</b> · <b>l'arribada</b></li></ul>` },
    { title: "Preguntar i demanar", html: `<ul><li><i>A quina hora surt el pròxim tren?</i></li><li><i>Quant costa un bitllet d'anada i tornada?</i></li><li><i>Em pot dir com puc arribar a l'aeroport?</i></li><li><i>Aquest autobús va al centre?</i></li></ul>` },
    { title: "Direccions", html: `<ul><li><b>seguiu recte</b> · <b>gireu a la dreta / a l'esquerra</b> · <b>a la primera cruïlla</b> · <b>al final del carrer</b></li><li><b>aquí</b> · <b>allà</b> · <b>a prop</b> · <b>lluny</b></li></ul>` },
    { title: "Errors típics", html: `<ul><li>❌ <s>el billet</s> · ✅ <b>el bitllet</b></li><li>❌ <s>agafar l'autobús</s> és correcte; ❌ <s>coger</s> · ✅ <b>agafar</b></li><li>❌ <s>Vaig a avió</s> · ✅ <b>Vaig en avió</b></li><li>❌ <s>Gireu a la derecha</s> · ✅ <b>Gireu a la dreta</b></li></ul>` }
  ],
  vocab: [
    { ca: "el bitllet", es: "el billete" }, { ca: "l'andana", es: "el andén" }, { ca: "la maleta", es: "la maleta" }, { ca: "l'equipatge", es: "el equipaje" }, { ca: "el retard", es: "el retraso" }, { ca: "la sortida", es: "la salida" },
    { ca: "l'arribada", es: "la llegada" }, { ca: "agafar", es: "coger" }, { ca: "a peu", es: "a pie" }, { ca: "la dreta", es: "la derecha" }, { ca: "l'esquerra", es: "la izquierda" }, { ca: "recte", es: "recto" }
  ],
  items: [
    c("«Billete» en català:", ["bitllet", "billet", "bitlet"], "bitllet", "bitllet."),
    c("«Andén» en català:", ["andana", "anden", "andèn"], "andana", "andana."),
    c("«Equipaje» en català:", ["equipatge", "equipaje", "equipatje"], "equipatge", "equipatge."),
    c("«Retraso» en català:", ["retard", "retras", "retràs"], "retard", "retard."),
    c("«Coger el autobús»:", ["agafar l'autobús", "coger l'autobús", "prendre l'autobús, de"], "agafar l'autobús", "agafar."),
    c("«A pie» en català:", ["a peu", "a pie", "en peu"], "a peu", "a peu."),
    c("«A la derecha» en català:", ["a la dreta", "a la derecha", "a la dreça"], "a la dreta", "dreta."),
    c("«Seguid recto»:", ["Seguiu recte", "Seguiu dret, a", "Seguiu rectes"], "Seguiu recte", "recte."),
    c("Vaig a Madrid ___ avió.", ["en", "a", "amb"], "en", "en avió."),
    c("Vaig a la feina ___ bicicleta.", ["amb", "en", "a"], "amb", "amb bicicleta."),
    c("Vaig a l'escola ___ peu.", ["a", "en", "amb"], "a", "a peu."),
    c("Quina frase és correcta?", ["A quina hora surt el tren?", "A què hora surt el tren?", "A quina hora surta el tren?"], "A quina hora surt el tren?", "quina hora."),
    c("Quina frase és correcta?", ["Quant costa el bitllet?", "Quant costa el billet?", "Quant val el bitlet?"], "Quant costa el bitllet?", "bitllet."),
    c("Per anar al port:", ["Gireu a l'esquerra.", "Gireu a la izquierda.", "Gireu a l'esquirra."], "Gireu a l'esquerra.", "esquerra."),
    c("Una persona que viatja amb avió té:", ["una targeta d'embarcament", "una carta", "un llapis"], "una targeta d'embarcament", "Embarcament."),
    c("Si l'avió no surt a l'hora, té:", ["retard", "andana", "equipatge"], "retard", "Retard."),
    g("Necessito un ___ d'anada i tornada. (bitllet)", ["bitllet"], "bitllet."),
    g("Vaig a Palma ___ vaixell. (en)", ["en"], "en vaixell."),
    g("Gireu a la ___ . (derecha)", ["dreta"], "dreta."),
    g("Seguiu ___ fins al final del carrer.", ["recte"], "recte."),
    g("L'avió té ___ de mitja hora. (retard)", ["un retard"], "retard."),
    g("Prenc l'autobús que ___ al centre. (anar)", ["va"], "va."),
    f("Corregeix: «Necessito un billet per a Madrid.»", ["Necessito un bitllet per a Madrid"], "bitllet."),
    f("Corregeix: «Vaig a Madrid a avió.»", ["Vaig a Madrid en avió"], "en avió."),
    f("Corregeix: «Gireu a la derecha.»", ["Gireu a la dreta"], "dreta."),
    t("Passa a plural: «El bitllet és car.»", ["Els bitllets són cars"], "plural."),
    t("Fes-ho educat: «On és l'estació?»", ["Em pot dir on és l'estació?", "Em podria dir on és l'estació?"], "Cortesia.")
  ],
  dictation: ["A quina hora surt el pròxim tren?", "Necessito un bitllet d'anada i tornada.", "Vaig a Palma en vaixell.", "Seguiu recte i gireu a la dreta.", "L'avió té un retard de mitja hora.", "La maleta és a l'andana."]
};

const L10: Basic = {
  id: "l10", n: 10, title: "Festes, tradicions i calendari", goal: "Parlar de festes i tradicions de les Illes i dir la data i els mesos correctament.",
  cards: [
    { title: "Mesos i dies", html: `<ul><li>Mesos: <b>gener, febrer, març, abril, maig, juny, juliol, agost, setembre, octubre, novembre, desembre</b></li><li>Dies: <b>dilluns, dimarts, dimecres, dijous, divendres, dissabte, diumenge</b></li><li>La data: <i>Avui és <b>dijous 12 de novembre de 2026</b>.</i></li></ul>` },
    { title: "Festes de les Illes", html: `<ul><li><b>Nadal</b> · <b>Cap d'Any</b> · <b>Reis</b> · <b>Sant Antoni</b> (17 de gener, amb foc i dimonis) · <b>Carnaval</b> · <b>Setmana Santa</b></li><li><b>Sant Joan</b> (23 de juny) · <b>la Mare de Déu d'agost</b> · <b>la Diada</b></li><li>Pitiüses: <b>el Dia de les Illes Balears</b> (1 de març) · <b>la Festa de l'Estudiant</b> no hi és; ✅ <b>festes patronals</b> del poble</li></ul>` },
    { title: "Tradicions", html: `<ul><li><b>els dimonis</b> · <b>el ball pagès</b> (Eivissa) · <b>les xeremies</b> · <b>el flabiol</b> · <b>els gegants</b></li><li><b>Sant Antoni</b> amb <i>sa foguera</i> i <i>els dimonis</i></li><li>Menjars: <b>el flaó</b> (Eivissa) · <b>l'ensaïmada</b> (Mallorca) · <b>la sobrassada</b></li></ul>` },
    { title: "Parlar de la data", html: `<ul><li><i>Quin dia és avui?</i> · <i>A quants som?</i> → <i>Som a 12 de novembre.</i></li><li><i>El dia 5 de maig</i> · <i>el cinc de maig</i></li><li><i>Aquest cap de setmana</i> · <i>la setmana que ve</i> · <i>fa dos dies</i> · <i>d'aquí a tres dies</i></li></ul>` },
    { title: "Errors típics", html: `<ul><li>❌ <s>Estem a 12</s> · ✅ <b>Som a 12 de novembre.</b></li><li>❌ <s>el día</s> · ✅ <b>el dia</b></li><li>❌ <s>Les festes de Navidad</s> · ✅ <b>Les festes de Nadal</b></li><li>❌ <s>Joan es dissabte</s> · ✅ <b>És dissabte</b> / <b>El dissabte</b></li></ul>` }
  ],
  vocab: [
    { ca: "el gener", es: "enero" }, { ca: "el març", es: "marzo" }, { ca: "el maig", es: "mayo" }, { ca: "el juny", es: "junio" }, { ca: "el dilluns", es: "el lunes" }, { ca: "el dijous", es: "el jueves" },
    { ca: "el diumenge", es: "el domingo" }, { ca: "Nadal", es: "Navidad" }, { ca: "Cap d'Any", es: "Año Nuevo" }, { ca: "el flaó", es: "pastel de queso ibicenco" }, { ca: "els dimonis", es: "los diablos" }, { ca: "la foguera", es: "la hoguera" }
  ],
  items: [
    c("«Marzo» en català:", ["març", "mars", "marc"], "març", "març."),
    c("«Mayo» en català:", ["maig", "mayo", "mai"], "maig", "maig."),
    c("«Jueves» en català:", ["dijous", "dejous", "jueves"], "dijous", "dijous."),
    c("«Navidad» en català:", ["Nadal", "Navidad", "Natal"], "Nadal", "Nadal."),
    c("«Año Nuevo» en català:", ["Cap d'Any", "Any Nou, de", "Cap de Any"], "Cap d'Any", "Cap d'Any."),
    c("Dia 5 de maig:", ["el cinc de maig", "el cinc de mayo", "el cinq de maig"], "el cinc de maig", "cinc."),
    c("A quants som?", ["Som a 12 de novembre.", "Estem a 12 de novembre.", "Som 12 de novembre."], "Som a 12 de novembre.", "Som a."),
    c("Quin dia ve després de dimarts?", ["dimecres", "dijous", "dilluns"], "dimecres", "dimecres."),
    c("Quina és la primera setmana de l'any?", ["la de Cap d'Any", "la de Sant Joan", "la d'agost"], "la de Cap d'Any", "Cap d'Any."),
    c("Sant Antoni és el dia:", ["17 de gener", "17 de juny", "17 de març"], "17 de gener", "17 de gener."),
    c("Menjar típic d'Eivissa:", ["el flaó", "l'ensaïmada", "la paella"], "el flaó", "flaó."),
    c("Menjar típic de Mallorca:", ["l'ensaïmada", "el flaó", "la crema catalana"], "l'ensaïmada", "ensaïmada."),
    c("Quina frase és correcta?", ["Aquest cap de setmana vindré.", "Este cap de setmana vindré.", "Aquest fin de setmana vindré."], "Aquest cap de setmana vindré.", "aquest cap de setmana."),
    c("Quina frase és correcta?", ["Fa dos dies que no el veig.", "Fa dos dies que no el vegi.", "Fa dos díes que no el veig."], "Fa dos dies que no el veig.", "fa + temps."),
    c("Quina frase és correcta?", ["D'aquí a tres dies, tornaré.", "En tres dies, tornaré.", "Al cap de tres dies tornaré."], "D'aquí a tres dies, tornaré.", "futur."),
    g("El 1 de març és el Dia de les Illes ___ .", ["Balears"], "Balears."),
    g("___ a 12 de novembre. (nosaltres)", ["Som"], "Som a."),
    g("El ___ és després del dimarts. (dia)", ["dimecres"], "dimecres."),
    g("A Sant Antoni hi ha ___ i foc. (dimonis)", ["dimonis"], "dimonis."),
    g("Vaig a casa dels pares per ___ . (Nadal)", ["Nadal"], "Nadal."),
    g("Mengem ___ d'Eivissa. (flaó)", ["flaó"], "flaó."),
    f("Corregeix: «Estem a 12 de novembre.»", ["Som a 12 de novembre"], "Som a."),
    f("Corregeix: «Les festes de Navidad.»", ["Les festes de Nadal"], "Nadal."),
    f("Corregeix: «El día 5 de mayo.»", ["El dia 5 de maig"], "dia / maig."),
    t("Escriu en lletra: «5 de maig»", ["El cinc de maig", "Cinc de maig"], "cinc."),
    t("Passa al plural: «La festa és al poble.»", ["Les festes són al poble"], "plural.")
  ],
  dictation: ["Avui és dijous 12 de novembre.", "A quants som? Som a 12.", "A Eivissa mengem flaó per Pasqua.", "Sant Antoni és el 17 de gener.", "El dilluns tornaré al treball.", "Aquest cap de setmana hi ha festes al poble."]
};



const L11: Basic = {
  id: "l11", n: 11, title: "Els dies de la setmana i els mesos", goal: "Saber de memòria els set dies i els dotze mesos, escriure'ls bé i dir la data.",
  cards: [
    { title: "Els set dies de la setmana", html: `<table><tr><th>#</th><th>Català</th><th>Castellà</th></tr><tr><td>1</td><td><b>dilluns</b></td><td>lunes</td></tr><tr><td>2</td><td><b>dimarts</b></td><td>martes</td></tr><tr><td>3</td><td><b>dimecres</b></td><td>miércoles</td></tr><tr><td>4</td><td><b>dijous</b></td><td>jueves</td></tr><tr><td>5</td><td><b>divendres</b></td><td>viernes</td></tr><tr><td>6</td><td><b>dissabte</b></td><td>sábado</td></tr><tr><td>7</td><td><b>diumenge</b></td><td>domingo</td></tr></table><div class="tip">Es parteixen en tres: <b>di-</b> + mot. Els cinc primers venen dels astres (lluna, Mart, Mercuri, Júpiter, Venus). <b>Dissabte</b> porta dos s i <b>diumenge</b> no té accent. Es escriuen amb <b>minúscula</b>.</div>` },
    { title: "Els dotze mesos", html: `<table><tr><th>#</th><th>Català</th><th>Castellà</th></tr><tr><td>1</td><td><b>gener</b></td><td>enero</td></tr><tr><td>2</td><td><b>febrer</b></td><td>febrero</td></tr><tr><td>3</td><td><b>març</b></td><td>marzo</td></tr><tr><td>4</td><td><b>abril</b></td><td>abril</td></tr><tr><td>5</td><td><b>maig</b></td><td>mayo</td></tr><tr><td>6</td><td><b>juny</b></td><td>junio</td></tr><tr><td>7</td><td><b>juliol</b></td><td>julio</td></tr><tr><td>8</td><td><b>agost</b></td><td>agosto</td></tr><tr><td>9</td><td><b>setembre</b></td><td>septiembre</td></tr><tr><td>10</td><td><b>octubre</b></td><td>octubre</td></tr><tr><td>11</td><td><b>novembre</b></td><td>noviembre</td></tr><tr><td>12</td><td><b>desembre</b></td><td>diciembre</td></tr></table><div class="tip">També amb <b>minúscula</b>. Compte amb <b>març</b> (ç) i <b>maig</b> (ig).</div>` },
    { title: "Les estacions i les parts del dia", html: `<ul><li><b>La primavera</b> (març–juny) · <b>l'estiu</b> (juny–setembre) · <b>la tardor</b> (setembre–desembre) · <b>l'hivern</b> (desembre–març)</li><li><b>el matí</b> · <b>el migdia</b> · <b>la tarda</b> · <b>el vespre</b> · <b>la nit</b></li></ul>` },
    { title: "Dir la data", html: `<ul><li><i>Avui és <b>dilluns</b>, <b>14 de desembre</b> de 2026.</i></li><li><i>Som a <b>14 de desembre</b>.</i> (no <s>estem a</s>)</li><li><i>El meu aniversari és <b>el 3 de maig</b>.</i></li><li><i>El dilluns</i> = tots els dilluns · <i>dilluns</i> = aquest dilluns.</li><li><i>El dia 1 de gener</i> · <i>l'1 de gener</i>.</li><li>Sempre <b>de</b> davant del mes: <i>5 <b>de</b> maig</i>.</li></ul>` },
    { title: "Errors típics", html: `<ul><li>❌ <s>Dilluns, Dimarts</s> amb majúscula · ✅ <b>dilluns, dimarts</b></li><li>❌ <s>mars</s>, <s>marc</s> · ✅ <b>març</b></li><li>❌ <s>mayo</s> · ✅ <b>maig</b></li><li>❌ <s>sàbat</s> · ✅ <b>dissabte</b></li><li>❌ <s>Estem a 5 de maig</s> · ✅ <b>Som a 5 de maig</b></li><li>❌ <s>5 maig</s> · ✅ <b>5 de maig</b></li></ul>` }
  ],
  vocab: [
    { ca: "dilluns", es: "lunes" }, { ca: "dimarts", es: "martes" }, { ca: "dimecres", es: "miércoles" }, { ca: "dijous", es: "jueves" }, { ca: "divendres", es: "viernes" }, { ca: "dissabte", es: "sábado" }, { ca: "diumenge", es: "domingo" },
    { ca: "gener", es: "enero" }, { ca: "febrer", es: "febrero" }, { ca: "març", es: "marzo" }, { ca: "abril", es: "abril" }, { ca: "maig", es: "mayo" }, { ca: "juny", es: "junio" },
    { ca: "juliol", es: "julio" }, { ca: "agost", es: "agosto" }, { ca: "setembre", es: "septiembre" }, { ca: "octubre", es: "octubre" }, { ca: "novembre", es: "noviembre" }, { ca: "desembre", es: "diciembre" },
    { ca: "la primavera", es: "la primavera" }, { ca: "l'estiu", es: "el verano" }, { ca: "la tardor", es: "el otoño" }, { ca: "l'hivern", es: "el invierno" }
  ],
  items: [
    c("«Lunes» en català:", ["dilluns", "dilunes", "lluns"], "dilluns", "dilluns."),
    c("«Martes» en català:", ["dimarts", "dimartes", "martes"], "dimarts", "dimarts."),
    c("«Miércoles» en català:", ["dimecres", "dimercres", "miercoles"], "dimecres", "dimecres."),
    c("«Jueves» en català:", ["dijous", "dejous", "dijoves"], "dijous", "dijous."),
    c("«Viernes» en català:", ["divendres", "divendes", "vendres"], "divendres", "divendres."),
    c("«Sábado» en català:", ["dissabte", "disabte", "sàbat"], "dissabte", "dissabte (dos s)."),
    c("«Domingo» en català:", ["diumenge", "diúmenge", "domenge"], "diumenge", "diumenge, sense accent."),
    c("«Enero» en català:", ["gener", "giner", "janer"], "gener", "gener."),
    c("«Febrero» en català:", ["febrer", "febrero", "febré"], "febrer", "febrer."),
    c("«Marzo» en català:", ["març", "mars", "marc"], "març", "març, amb ç."),
    c("«Mayo» en català:", ["maig", "mai", "mayo"], "maig", "maig."),
    c("«Junio» en català:", ["juny", "juni", "junio"], "juny", "juny."),
    c("«Julio» en català:", ["juliol", "julio", "juliol·"], "juliol", "juliol."),
    c("«Agosto» en català:", ["agost", "agosto", "ogost"], "agost", "agost."),
    c("«Septiembre» en català:", ["setembre", "setiembre", "septembre"], "setembre", "setembre."),
    c("«Noviembre» en català:", ["novembre", "noviembre", "nobembre"], "novembre", "novembre."),
    c("«Diciembre» en català:", ["desembre", "diciembre", "dezembre"], "desembre", "desembre."),
    c("Quin és el quart dia de la setmana?", ["dijous", "dimecres", "divendres"], "dijous", "dilluns, dimarts, dimecres, dijous."),
    c("Quin mes ve després de març?", ["abril", "maig", "febrer"], "abril", "març → abril."),
    c("Quin mes ve abans d'agost?", ["juliol", "setembre", "juny"], "juliol", "juliol → agost."),
    c("Quina frase és correcta?", ["Som a 5 de maig.", "Estem a 5 de maig.", "Som el 5 maig."], "Som a 5 de maig.", "Som a + data."),
    c("Quina frase és correcta?", ["Dilluns tinc classe.", "Dilluns tinc clase.", "Dilluns tengo classe."], "Dilluns tinc classe.", "dies amb minúscula."),
    g("El dia després de dilluns és ___ .", ["dimarts"], "dimarts."),
    g("El dia abans de diumenge és ___ .", ["dissabte"], "dissabte."),
    g("El primer mes de l'any és ___ .", ["gener"], "gener."),
    g("El mes després de novembre és ___ .", ["desembre"], "desembre."),
    g("El 5 ___ maig és el meu aniversari.", ["de"], "5 de maig."),
    g("Avui ___ a 14 de desembre. (ser)", ["som"], "som a."),
    f("Corregeix: «Dilluns, Dimarts i Dimecres.»", ["dilluns, dimarts i dimecres"], "Minúscula."),
    f("Corregeix: «El meu aniversari és el 3 maig.»", ["El meu aniversari és el 3 de maig"], "de."),
    f("Corregeix: «Estem a 14 de desembre.»", ["Som a 14 de desembre"], "Som a."),
    f("Corregeix: «Visc a Eivissa des de mayo.»", ["Visc a Eivissa des de maig"], "maig."),
    t("Escriu en català: «el martes de marzo»", ["el dimarts de març"], "dimarts / març."),
    t("Ordena: dimarts, dilluns, dimecres", ["dilluns, dimarts, dimecres"], "Ordre."),
    t("Digues la data d'avui: 14 / desembre", ["Som a 14 de desembre", "Avui és 14 de desembre"], "Data.")
  ],
  dictation: ["Dilluns, dimarts, dimecres, dijous, divendres.", "El dissabte i el diumenge no treballo.", "Gener, febrer, març, abril, maig, juny.", "Juliol, agost, setembre, octubre, novembre, desembre.", "Som a 14 de desembre.", "El meu aniversari és el 3 de maig."]
};

export const LEX: Basic[] = [L1, L2, L3, L4, L5, L6, L7, L8, L9, L10, L11, ...VOCAB2, ...VOCAB3];
