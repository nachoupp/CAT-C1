/**
 * Lèxic temàtic de base (A1): paraules clau per temes, frases útils, errors de castellà i un mini-text.
 * Mateix format que Fonaments (cartes → vocabulari → pràctica → dictat).
 */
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
export const LEX: Basic[] = [L1, L2, L3, L4, L5];
