/**
 * Lectures i escoltes graduades A1–A2. Cada lliçó té un text amb àudio, preguntes de comprensió, llenguatge del text i dictat.
 * Mateix format que Fonaments, amb el camp `audio` perquè el text es pugui escoltar sencer.
 */
import type { Basic } from "./basics";
import type { PracticeItem } from "./units";

const c = (q: string, options: string[], answer: string, e: string): PracticeItem => ({ type: "choice", q, options, answer, e });
const g = (q: string, answers: string[], e: string): PracticeItem => ({ type: "gap", q, answers, e });
const f = (q: string, answers: string[], e: string): PracticeItem => ({ type: "fix", q, answers, e });
const t = (q: string, answers: string[], e: string): PracticeItem => ({ type: "transform", q, answers, e });
const tf = (q: string, truth: boolean, e: string): PracticeItem => c(`Cert o fals? ${q}`, ["Cert", "Fals"], truth ? "Cert" : "Fals", e);

const T1 = "Em dic Marta i tinc trenta-dos anys. Sóc de Vila, a Eivissa, però ara visc a Santa Eulària amb el meu marit i la meva filla. Sóc mestra en una escola del poble. Cada dia em llevo a les set i esmorzo cafè amb llet i pa amb oli. Treballo de dilluns a divendres. Els caps de setmana vaig a la platja amb la família. M'agrada molt el català perquè és la llengua de la meva àvia.";
const R1: Basic = {
  id: "r1", n: 1, title: "Lectura: Em presento", goal: "Llegir i escoltar un text curt sobre una persona: nom, edat, família, feina i rutina.", audio: T1,
  cards: [
    { title: "Escolta i llegeix", html: `<p>${T1}</p><div class="tip">Primer escolta sense mirar el text. Després llegeix-lo en veu alta, frase a frase. Si hi ha una paraula que no coneixes, toca-la al vocabulari.</div>` },
    { title: "Què cal fixar-s'hi", html: `<ul><li><b>Presentar-se</b>: <i>Em dic…, tinc… anys, sóc de…</i></li><li><b>Verbs reflexius</b>: <i>em llevo, em dic</i> (jo + em).</li><li><b>Dies</b>: <i>de dilluns a divendres</i>, <i>els caps de setmana</i>.</li><li><b>Sense article davant la feina</b>: <i>Sóc mestra</i> (no <s>sóc una mestra</s>).</li></ul>` }
  ],
  vocab: [
    { ca: "em dic", es: "me llamo" }, { ca: "tinc trenta-dos anys", es: "tengo treinta y dos años" }, { ca: "el marit", es: "el marido" }, { ca: "la filla", es: "la hija" }, { ca: "la mestra", es: "la maestra" }, { ca: "em llevo", es: "me levanto" },
    { ca: "esmorzar", es: "desayunar" }, { ca: "el pa amb oli", es: "pan con aceite" }, { ca: "el cap de setmana", es: "el fin de semana" }, { ca: "l'àvia", es: "la abuela" }, { ca: "la llengua", es: "la lengua" }, { ca: "treballar", es: "trabajar" }
  ],
  items: [
    c("Com es diu la dona del text?", ["Marta", "Maria", "Laia"], "Marta", "«Em dic Marta»."),
    c("Quants anys té?", ["32", "23", "42"], "32", "trenta-dos."),
    c("On viu ara?", ["A Santa Eulària", "A Vila", "A Sant Antoni"], "A Santa Eulària", "«ara visc a Santa Eulària»."),
    c("Amb qui viu?", ["Amb el marit i la filla", "Amb la mare", "Sola"], "Amb el marit i la filla", "Marit i filla."),
    c("Quina feina té?", ["Mestra", "Metgessa", "Cambrera"], "Mestra", "«Sóc mestra»."),
    c("A quina hora es lleva?", ["A les set", "A les vuit", "A les sis"], "A les set", "«a les set»."),
    c("Què esmorza?", ["Cafè amb llet i pa amb oli", "Te i galetes", "Llet amb cereals"], "Cafè amb llet i pa amb oli", "Esmorza això."),
    c("Quins dies treballa?", ["De dilluns a divendres", "Tots els dies", "Només els caps de setmana"], "De dilluns a divendres", "Dilluns–divendres."),
    c("Què fa els caps de setmana?", ["Va a la platja amb la família", "Treballa", "Estudia"], "Va a la platja amb la família", "Platja."),
    c("Per què li agrada el català?", ["És la llengua de la seva àvia", "És fàcil", "És la llengua de la feina"], "És la llengua de la seva àvia", "L'àvia."),
    tf("La Marta és de Santa Eulària.", false, "És de Vila; ara viu a Santa Eulària."),
    tf("Té una filla.", true, "«la meva filla»."),
    tf("Treballa els caps de setmana.", false, "Treballa de dilluns a divendres."),
    g("Em ___ Marta. (dir)", ["dic"], "em dic."),
    g("Tinc trenta-dos ___ . (anys)", ["anys"], "anys."),
    g("Em ___ a les set. (llevar-se)", ["llevo"], "em llevo."),
    g("___ mestra en una escola. (ser)", ["Sóc", "Som"], "sóc (balear: som)."),
    g("Els caps de ___ vaig a la platja.", ["setmana"], "caps de setmana."),
    f("Corregeix: «Sóc una mestra.»", ["Sóc mestra"], "Sense article."),
    f("Corregeix: «Tinc trenta-dos años.»", ["Tinc trenta-dos anys"], "anys."),
    f("Corregeix: «Me llevo a les set.»", ["Em llevo a les set"], "em llevo."),
    t("Posa-ho en femení plural: «El meu germà és mestre.»", ["Les meves germanes són mestres"], "Plural femení."),
    t("Passa a tu: «Em llevo a les set.»", ["Et lleves a les set"], "et lleves."),
    t("Passa a nosaltres: «Esmorzo cafè.»", ["Esmorzem cafè"], "esmorzem."),
    t("Presenta't tu: «Em dic Marta» → «Em dic Joan i ___»", ["Em dic Joan i tinc trenta anys", "Em dic Joan i sóc de Vila"], "Resposta lliure raonable.")
  ],
  dictation: ["Em dic Marta i tinc trenta-dos anys.", "Sóc de Vila, però visc a Santa Eulària.", "Sóc mestra en una escola del poble.", "Cada dia em llevo a les set.", "Treballo de dilluns a divendres.", "M'agrada el català perquè és la llengua de la meva àvia."]
};

const T2 = "La meva casa és petita però molt lluminosa. Està al centre de Vila, al segon pis d'un edifici antic. Té tres habitacions, una cuina, un menjador i un bany. A la cuina hi ha una taula, quatre cadires i una nevera nova. El menjador té un sofà gran i una televisió. No tenim jardí, però hi ha un balcó amb moltes plantes. Des del balcó es veu el mar. Els veïns són molt amables i sempre ens saluden.";
const R2: Basic = {
  id: "r2", n: 2, title: "Lectura: La meva casa", goal: "Descriure un habitatge: pisos, habitacions, mobles i veïns.", audio: T2,
  cards: [
    { title: "Escolta i llegeix", html: `<p>${T2}</p>` },
    { title: "Què cal fixar-s'hi", html: `<ul><li><b>Hi ha</b> per dir què hi ha en un lloc: <i>A la cuina hi ha una taula.</i></li><li><b>Estar</b> per situar: <i>Està al centre.</i></li><li><b>Tenir</b> per dir què conté: <i>Té tres habitacions.</i></li><li><b>Es veu</b> (passiva reflexa): <i>Des del balcó es veu el mar.</i></li></ul>` }
  ],
  vocab: [
    { ca: "lluminós", es: "luminoso" }, { ca: "el pis", es: "el piso" }, { ca: "antic", es: "antiguo" }, { ca: "l'habitació", es: "la habitación" }, { ca: "el menjador", es: "el comedor" }, { ca: "la nevera", es: "la nevera" },
    { ca: "el sofà", es: "el sofá" }, { ca: "el jardí", es: "el jardín" }, { ca: "el balcó", es: "el balcón" }, { ca: "el veí", es: "el vecino" }, { ca: "amable", es: "amable" }, { ca: "saludar", es: "saludar" }
  ],
  items: [
    c("Com és la casa?", ["Petita i lluminosa", "Gran i fosca", "Nova i freda"], "Petita i lluminosa", "Primera frase."),
    c("On és la casa?", ["Al centre de Vila", "A la platja", "A Sant Antoni"], "Al centre de Vila", "Centre."),
    c("A quin pis és?", ["Al segon", "Al primer", "Al tercer"], "Al segon", "segon pis."),
    c("Quantes habitacions té?", ["Tres", "Dues", "Quatre"], "Tres", "tres habitacions."),
    c("Què hi ha a la cuina?", ["Una taula, quatre cadires i una nevera", "Un sofà", "Una televisió"], "Una taula, quatre cadires i una nevera", "Cuina."),
    c("Què té el menjador?", ["Un sofà i una televisió", "Una nevera", "Un llit"], "Un sofà i una televisió", "Menjador."),
    c("Tenen jardí?", ["No, però tenen un balcó", "Sí, molt gran", "Sí, petit"], "No, però tenen un balcó", "Balcó."),
    c("Què es veu des del balcó?", ["El mar", "La muntanya", "El carrer"], "El mar", "El mar."),
    c("Com són els veïns?", ["Amables", "Sorollosos", "Antipàtics"], "Amables", "amables."),
    tf("L'edifici és nou.", false, "És antic."),
    tf("La nevera és nova.", true, "nevera nova."),
    tf("Tenen un jardí gran.", false, "No tenim jardí."),
    g("A la cuina ___ una taula. (haver-hi)", ["hi ha"], "hi ha."),
    g("La casa ___ al centre. (estar)", ["està"], "està."),
    g("La casa ___ tres habitacions. (tenir)", ["té"], "té."),
    g("No ___ jardí. (tenir, nosaltres)", ["tenim"], "tenim."),
    g("Des del balcó ___ veu el mar.", ["es"], "es veu."),
    f("Corregeix: «La casa té un jardí gran, no hi ha.»", ["La casa no té jardí"], "No tenim jardí."),
    f("Corregeix: «A la cuina hi han quatre cadires.»", ["A la cuina hi ha quatre cadires"], "hi ha (invariable)."),
    f("Corregeix: «La nevera és nuevo.»", ["La nevera és nova"], "nova."),
    t("Passa al plural: «La casa és lluminosa.»", ["Les cases són lluminoses"], "plural."),
    t("Passa al plural: «El veí és amable.»", ["Els veïns són amables"], "plural."),
    t("Descriu la teva casa amb «hi ha»: taula/cuina", ["A la cuina hi ha una taula"], "Hi ha."),
    t("Nega: «Tenim jardí.»", ["No tenim jardí"], "no."),
    tf("Els veïns no saluden mai.", false, "sempre ens saluden.")
  ],
  dictation: ["La meva casa és petita però lluminosa.", "Està al segon pis d'un edifici antic.", "A la cuina hi ha una taula i quatre cadires.", "No tenim jardí, però tenim un balcó.", "Des del balcó es veu el mar.", "Els veïns sempre ens saluden."]
};

const T3 = "— Bon dia! Què voleu? — Bon dia. Voldria un quilo de tomàquets i mig quilo de pebrots, si us plau. — Els tomàquets són de l'hort, a dos euros el quilo. — Perfecte. També vull un enciam i sis ous. — Alguna cosa més? — No, gràcies. Quant és tot? — Són set euros amb cinquanta. — Aquí ho té. — Gràcies i bon dia!";
const R3: Basic = {
  id: "r3", n: 3, title: "Diàleg: Al mercat", goal: "Entendre i fer una compra: demanar, preguntar el preu i pagar.", audio: T3,
  cards: [
    { title: "Escolta el diàleg", html: `<p>${T3}</p><div class="tip">Torna a escoltar-lo i fes tu els dos papers: el venedor i el client.</div>` },
    { title: "Frases per comprar", html: `<ul><li><i>Voldria un quilo de…, si us plau.</i> (cortesia)</li><li><i>Quant és tot? / Quant val?</i></li><li><i>Alguna cosa més?</i> — <i>No, gràcies. Això és tot.</i></li><li><i>Aquí ho té.</i> (en pagar)</li></ul>` }
  ],
  vocab: [
    { ca: "voldria", es: "querría" }, { ca: "un quilo", es: "un kilo" }, { ca: "mig quilo", es: "medio kilo" }, { ca: "el tomàquet", es: "el tomate" }, { ca: "el pebrot", es: "el pimiento" }, { ca: "l'enciam", es: "la lechuga" },
    { ca: "l'ou", es: "el huevo" }, { ca: "l'hort", es: "la huerta" }, { ca: "si us plau", es: "por favor" }, { ca: "quant és tot?", es: "¿cuánto es todo?" }, { ca: "alguna cosa més?", es: "¿algo más?" }, { ca: "aquí ho té", es: "aquí lo tiene" }
  ],
  items: [
    c("Què demana el client primer?", ["Un quilo de tomàquets", "Sis ous", "Un enciam"], "Un quilo de tomàquets", "Primer demana tomàquets."),
    c("Quants pebrots demana?", ["Mig quilo", "Un quilo", "Dos quilos"], "Mig quilo", "mig quilo."),
    c("D'on són els tomàquets?", ["De l'hort", "De Mallorca", "Del supermercat"], "De l'hort", "de l'hort."),
    c("Quant val el quilo de tomàquets?", ["Dos euros", "Tres euros", "Set euros"], "Dos euros", "dos euros."),
    c("Què més compra?", ["Un enciam i sis ous", "Pa i llet", "Peix"], "Un enciam i sis ous", "També."),
    c("Quant paga en total?", ["7,50 €", "5,70 €", "7,05 €"], "7,50 €", "set euros amb cinquanta."),
    tf("El client demana amb cortesia.", true, "«voldria… si us plau»."),
    tf("Compra quatre ous.", false, "Sis ous."),
    tf("El venedor pregunta si vol alguna cosa més.", true, "«Alguna cosa més?»"),
    g("___ un quilo de tomàquets, si us plau. (voler, condicional)", ["Voldria"], "voldria."),
    g("Quant ___ tot? (ser)", ["és"], "és."),
    g("Són set euros ___ cinquanta.", ["amb"], "amb cinquanta."),
    g("Alguna cosa ___ ? (més)", ["més"], "més."),
    g("___ ho té. (aquí)", ["Aquí"], "Aquí."),
    f("Corregeix: «Quiero un quilo de tomàquets.»", ["Voldria un quilo de tomàquets"], "En català i amb cortesia."),
    f("Corregeix: «Són set euros y cinquanta.»", ["Són set euros amb cinquanta"], "amb."),
    f("Corregeix: «Una lechuga, si us plau.»", ["Un enciam, si us plau"], "enciam."),
    t("Fes-ho més cortès: «Vull sis ous.»", ["Voldria sis ous"], "Condicional."),
    t("Fes la pregunta: «El preu de tot.»", ["Quant és tot?"], "Quant és tot?"),
    t("Passa al plural: «L'ou és fresc.»", ["Els ous són frescos"], "plural."),
    t("Passa al plural: «El tomàquet és de l'hort.»", ["Els tomàquets són de l'hort"], "plural."),
    t("Demana mig quilo de pebrots.", ["Voldria mig quilo de pebrots"], "Cortesia."),
    t("Digues que no vols res més.", ["No, gràcies. Això és tot", "No, gràcies"], "Resposta lliure."),
    tf("L'enciam és femení: «una enciam».", false, "L'enciam és masculí: un enciam."),
    tf("El preu total és de set euros amb cinquanta.", true, "Són set euros amb cinquanta.")
  ],
  dictation: ["Bon dia! Què voleu?", "Voldria un quilo de tomàquets, si us plau.", "Els tomàquets són de l'hort.", "També vull un enciam i sis ous.", "Quant és tot?", "Són set euros amb cinquanta."]
};

const T4 = "Dissabte vam anar a la platja de ses Salines. Vam sortir de casa a les nou del matí amb el cotxe. Hi havia poc trànsit, i en vint minuts vam arribar. Vam posar les tovalloles a la sorra i ens vam banyar. L'aigua era freda però transparent. A l'hora de dinar vam menjar entrepans de formatge i fruita. A la tarda va fer molt de vent i vam tornar a casa. Va ser un dia molt agradable.";
const R4: Basic = {
  id: "r4", n: 4, title: "Lectura: Un dia a la platja", goal: "Entendre una narració al passat: vam anar, vam menjar, va fer vent.", audio: T4,
  cards: [
    { title: "Escolta i llegeix", html: `<p>${T4}</p>` },
    { title: "Què cal fixar-s'hi", html: `<ul><li><b>Passat perifràstic</b> (acció tancada): <i>vam anar, vam sortir, vam arribar, vam menjar, va fer, va ser</i> = <b>vaig / vas / va / vam / vau / van</b> + infinitiu.</li><li><b>Imperfet</b> (descripció): <i>hi havia poc trànsit, l'aigua era freda</i>.</li><li><b>Temps</b>: <i>va fer vent</i>, <i>va fer calor</i>.</li></ul>` }
  ],
  vocab: [
    { ca: "la platja", es: "la playa" }, { ca: "sortir", es: "salir" }, { ca: "el trànsit", es: "el tráfico" }, { ca: "la tovallola", es: "la toalla" }, { ca: "la sorra", es: "la arena" }, { ca: "banyar-se", es: "bañarse" },
    { ca: "transparent", es: "transparente" }, { ca: "l'entrepà", es: "el bocadillo" }, { ca: "el formatge", es: "el queso" }, { ca: "el vent", es: "el viento" }, { ca: "tornar", es: "volver" }, { ca: "agradable", es: "agradable" }
  ],
  items: [
    c("Quin dia van anar a la platja?", ["Dissabte", "Diumenge", "Divendres"], "Dissabte", "Dissabte."),
    c("Com hi van anar?", ["Amb el cotxe", "En autobús", "A peu"], "Amb el cotxe", "cotxe."),
    c("A quina hora van sortir?", ["A les nou", "A les deu", "A les set"], "A les nou", "nou del matí."),
    c("Quant van tardar a arribar?", ["Vint minuts", "Una hora", "Mitja hora"], "Vint minuts", "vint minuts."),
    c("Com era l'aigua?", ["Freda però transparent", "Calenta i bruta", "Freda i bruta"], "Freda però transparent", "Descripció."),
    c("Què van dinar?", ["Entrepans de formatge i fruita", "Paella", "Peix"], "Entrepans de formatge i fruita", "Dinar."),
    c("Per què van tornar a casa?", ["Va fer molt de vent", "Va ploure", "Tenien gana"], "Va fer molt de vent", "Vent."),
    tf("Hi havia molt de trànsit.", false, "Hi havia poc trànsit."),
    tf("Es van banyar.", true, "ens vam banyar."),
    tf("El dia va ser desagradable.", false, "Va ser agradable."),
    g("Dissabte ___ anar a la platja. (nosaltres)", ["vam"], "vam anar."),
    g("Ells ___ sortir a les nou. (passat)", ["van"], "van sortir."),
    g("Ella ___ arribar tard. (passat)", ["va"], "va arribar."),
    g("L'aigua ___ freda. (imperfet de ser)", ["era"], "era."),
    g("Hi ___ poc trànsit. (imperfet de haver-hi)", ["havia"], "hi havia."),
    g("Va fer molt de ___ . (vent)", ["vent"], "vent."),
    f("Corregeix: «Dissabte hem anat a la platja.» (passat tancat)", ["Dissabte vam anar a la platja"], "Passat perifràstic."),
    f("Corregeix: «Vam menjar bocadillos.»", ["Vam menjar entrepans"], "entrepans."),
    f("Corregeix: «El día va ser agradable.»", ["El dia va ser agradable"], "dia."),
    t("Passa a jo: «Vam anar a la platja.»", ["Vaig anar a la platja"], "vaig."),
    t("Passa a ells: «Vam menjar fruita.»", ["Van menjar fruita"], "van."),
    t("Passa a tu: «Vaig sortir a les nou.»", ["Vas sortir a les nou"], "vas."),
    t("Passa al present: «Vam arribar en vint minuts.»", ["Arribem en vint minuts"], "present."),
    t("Passa a l'imperfet: «L'aigua és freda.»", ["L'aigua era freda"], "era."),
    tf("Van tornar a casa pel matí.", false, "Van tornar a la tarda.")
  ],
  dictation: ["Dissabte vam anar a la platja.", "Vam sortir de casa a les nou del matí.", "Hi havia poc trànsit.", "L'aigua era freda però transparent.", "Vam menjar entrepans de formatge i fruita.", "Va ser un dia molt agradable."]
};

const T5 = "Hola Laia! Com estàs? T'escric per convidar-te a la meva festa d'aniversari. El proper dissabte faré trenta anys i vull celebrar-ho amb els amics. Serà a casa meva, a les set de la tarda. Prepararé una paella i en Pere portarà el postres. Si pots venir, avisa'm abans de dijous. Tinc moltes ganes de veure't! Una abraçada, Anna.";
const R5: Basic = {
  id: "r5", n: 5, title: "Lectura: Un correu d'invitació", goal: "Entendre un correu informal: convidar, parlar del futur i demanar resposta.", audio: T5,
  cards: [
    { title: "Escolta i llegeix", html: `<p>${T5}</p>` },
    { title: "Què cal fixar-s'hi", html: `<ul><li><b>Futur</b>: <i>faré, serà, prepararé, portarà</i> (infinitiu + -é, -à…).</li><li><b>Imperatiu</b>: <i>avisa'm</i> (avisa + -me).</li><li><b>Fórmules</b>: <i>Hola…! Com estàs? Una abraçada.</i></li><li><b>Tenir ganes de</b> + infinitiu.</li></ul>` }
  ],
  vocab: [
    { ca: "convidar", es: "invitar" }, { ca: "l'aniversari", es: "el cumpleaños" }, { ca: "celebrar", es: "celebrar" }, { ca: "proper", es: "próximo" }, { ca: "la paella", es: "la paella" }, { ca: "el postres", es: "el postre" },
    { ca: "portar", es: "traer" }, { ca: "avisar", es: "avisar" }, { ca: "tenir ganes de", es: "tener ganas de" }, { ca: "una abraçada", es: "un abrazo" }, { ca: "abans de", es: "antes de" }, { ca: "dijous", es: "jueves" }
  ],
  items: [
    c("Qui escriu el correu?", ["L'Anna", "La Laia", "En Pere"], "L'Anna", "Signa Anna."),
    c("Per què escriu?", ["Per convidar-la a una festa", "Per demanar feina", "Per cancel·lar una cita"], "Per convidar-la a una festa", "Convida."),
    c("Quants anys farà l'Anna?", ["Trenta", "Vint", "Quaranta"], "Trenta", "trenta anys."),
    c("Quan serà la festa?", ["El proper dissabte", "El proper divendres", "Aquest diumenge"], "El proper dissabte", "dissabte."),
    c("A quina hora?", ["A les set de la tarda", "A les nou", "A les cinc"], "A les set de la tarda", "set."),
    c("On serà?", ["A casa de l'Anna", "A un restaurant", "A la platja"], "A casa de l'Anna", "casa meva."),
    c("Què prepararà l'Anna?", ["Una paella", "Un pastís", "Una amanida"], "Una paella", "paella."),
    c("Qui portarà el postres?", ["En Pere", "La Laia", "L'Anna"], "En Pere", "En Pere."),
    c("Fins quan ha d'avisar la Laia?", ["Abans de dijous", "Abans de dissabte", "Abans de dilluns"], "Abans de dijous", "dijous."),
    tf("La festa serà dimarts.", false, "Dissabte."),
    tf("L'Anna té ganes de veure la Laia.", true, "«Tinc moltes ganes de veure't»."),
    g("El dissabte ___ trenta anys. (jo fer, futur)", ["faré"], "faré."),
    g("La festa ___ a casa meva. (ser, futur)", ["serà"], "serà."),
    g("En Pere ___ el postres. (portar, futur)", ["portarà"], "portarà."),
    g("Jo ___ una paella. (preparar, futur)", ["prepararé"], "prepararé."),
    g("Tinc moltes ___ de veure't.", ["ganes"], "ganes."),
    f("Corregeix: «Et escric per convidar-te.»", ["T'escric per convidar-te"], "T'escric (davant vocal)."),
    f("Corregeix: «El postres seran de la Laia.»", ["El postres serà de la Laia", "Els postres seran de la Laia"], "El postres és singular."),
    f("Corregeix: «Avisa-me abans de dijous.»", ["Avisa'm abans de dijous"], "avisa'm."),
    t("Passa a futur: «Faig una festa.»", ["Faré una festa"], "faré."),
    t("Passa a futur: «Venim a les set.»", ["Vindrem a les set"], "vindrem."),
    t("Passa a futur: «Portes el postres.»", ["Portaràs el postres"], "portaràs."),
    t("Escriu una despedida informal.", ["Una abraçada", "Una abraçada!", "Records"], "Resposta lliure."),
    t("Respon que sí: «Pots venir?»", ["Sí, hi aniré", "Sí, puc venir", "Sí"], "Resposta lliure."),
    tf("L'Anna farà la festa a un restaurant.", false, "A casa seva.")
  ],
  dictation: ["Hola Laia! Com estàs?", "Et convido a la meva festa d'aniversari.", "El proper dissabte faré trenta anys.", "Prepararé una paella.", "Avisa'm abans de dijous.", "Tinc moltes ganes de veure't."]
};

const T6 = "L'Ajuntament de Sant Antoni obrirà la setmana que ve un nou carril bici que unirà el centre del poble amb la platja. Les obres han durat quatre mesos i han costat uns dos-cents mil euros. El carril té tres quilòmetres i està separat de la carretera per una tanca. Segons l'alcalde, cada dia l'usaran més de mil persones. Els veïns estan contents, però alguns comerciants es queixen perquè hi ha menys places d'aparcament.";
const R6: Basic = {
  id: "r6", n: 6, title: "Lectura: Una notícia curta", goal: "Entendre una notícia breu: dades, opinions i problemes.", audio: T6,
  cards: [
    { title: "Escolta i llegeix", html: `<p>${T6}</p>` },
    { title: "Què cal fixar-s'hi", html: `<ul><li><b>Futur</b> per a anuncis: <i>obrirà, usaran</i>.</li><li><b>Perfet</b> per a fets recents: <i>han durat, han costat</i>.</li><li><b>Segons + persona</b> per citar: <i>segons l'alcalde</i>.</li><li><b>Contrast</b>: <i>però</i>.</li><li><b>Queixar-se</b>: <i>es queixen</i> (no <s>es queixan</s>).</li></ul>` }
  ],
  vocab: [
    { ca: "l'Ajuntament", es: "el Ayuntamiento" }, { ca: "el carril bici", es: "el carril bici" }, { ca: "unir", es: "unir" }, { ca: "les obres", es: "las obras" }, { ca: "costar", es: "costar" }, { ca: "la tanca", es: "la valla" },
    { ca: "l'alcalde", es: "el alcalde" }, { ca: "el veí", es: "el vecino" }, { ca: "el comerciant", es: "el comerciante" }, { ca: "queixar-se", es: "quejarse" }, { ca: "l'aparcament", es: "el aparcamiento" }, { ca: "segons", es: "según" }
  ],
  items: [
    c("Qui obrirà el carril bici?", ["L'Ajuntament de Sant Antoni", "El Govern", "Els veïns"], "L'Ajuntament de Sant Antoni", "L'Ajuntament."),
    c("Quan s'obrirà?", ["La setmana que ve", "Demà", "D'aquí a un mes"], "La setmana que ve", "setmana que ve."),
    c("Què uneix?", ["El centre del poble amb la platja", "Dues platges", "El port i l'aeroport"], "El centre del poble amb la platja", "Centre–platja."),
    c("Quant han durat les obres?", ["Quatre mesos", "Un any", "Dos mesos"], "Quatre mesos", "quatre mesos."),
    c("Quant han costat?", ["Uns 200.000 euros", "Uns 20.000 euros", "Un milió"], "Uns 200.000 euros", "dos-cents mil."),
    c("Quants quilòmetres fa?", ["Tres", "Cinc", "Un"], "Tres", "tres quilòmetres."),
    c("Què el separa de la carretera?", ["Una tanca", "Un mur", "Res"], "Una tanca", "tanca."),
    c("Segons l'alcalde, quantes persones l'usaran?", ["Més de mil cada dia", "Cent", "Deu mil"], "Més de mil cada dia", "més de mil."),
    c("De què es queixen els comerciants?", ["De les poques places d'aparcament", "Del preu", "Del soroll"], "De les poques places d'aparcament", "Menys aparcament."),
    tf("Els veïns estan descontents.", false, "Estan contents."),
    tf("Tots els comerciants estan contents.", false, "Alguns es queixen."),
    g("L'Ajuntament ___ el carril. (obrir, futur)", ["obrirà"], "obrirà."),
    g("Les obres ___ durat quatre mesos. (haver)", ["han"], "han durat."),
    g("___ l'alcalde, més de mil persones l'usaran. (segons)", ["Segons"], "segons."),
    g("Alguns comerciants es ___ . (queixar)", ["queixen"], "es queixen."),
    g("Hi ha ___ places d'aparcament. (menys)", ["menys"], "menys."),
    f("Corregeix: «Els comerciants es queixan.»", ["Els comerciants es queixen"], "queixen."),
    f("Corregeix: «Les obres han costat uns dos-cents mil euros, y han durat quatre mesos.»", ["Les obres han costat uns dos-cents mil euros i han durat quatre mesos"], "i."),
    f("Corregeix: «Segons l'alcalde, usaran més de mil persones.»", ["Segons l'alcalde, l'usaran més de mil persones"], "l'usaran."),
    t("Passa a futur: «L'Ajuntament obre el carril.»", ["L'Ajuntament obrirà el carril"], "obrirà."),
    t("Passa al plural: «El carril té una tanca.»", ["Els carrils tenen una tanca", "Els carrils tenen tanques"], "plural."),
    t("Opina amb contrast: «Els veïns estan contents. Alguns comerciants no.»", ["Els veïns estan contents, però alguns comerciants no", "Els veïns estan contents, però alguns comerciants es queixen"], "però."),
    t("Cita: «Més de mil persones l'usaran» (alcalde)", ["Segons l'alcalde, més de mil persones l'usaran"], "segons."),
    t("Escriu un titular curt.", ["Nou carril bici a Sant Antoni", "Sant Antoni estrena un carril bici"], "Resposta lliure."),
    tf("El carril bici ja està obert.", false, "L'obrirà la setmana que ve.")
  ],
  dictation: ["L'Ajuntament obrirà un nou carril bici.", "Les obres han durat quatre mesos.", "El carril té tres quilòmetres.", "Segons l'alcalde, l'usaran més de mil persones.", "Els veïns estan contents.", "Alguns comerciants es queixen."]
};

export const READINGS: Basic[] = [R1, R2, R3, R4, R5, R6];
