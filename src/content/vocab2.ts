/** Lèxic temàtic A2–B1 (L12–L16), generat a partir de taules paraula + exemple. */
import type { Basic } from "./basics";
import type { PracticeItem } from "./units";

export type W = { ca: string; es: string; ex: string };

const rot = <T,>(a: readonly T[], i: number, n: number): T[] => Array.from({ length: n }, (_, j) => a[(i + 1 + j * 5) % a.length]);

export function mk(o: { id: string; n: number; title: string; goal: string; groups: { title: string; words: W[] }[]; tip: string; dictation: string[] }): Basic {
  const all = o.groups.flatMap((g) => g.words);
  const items: PracticeItem[] = [];
  all.forEach((w, i) => {
    const others = all.filter((x) => x.ca !== w.ca);
    items.push({ type: "choice", q: `«${w.es}» en català:`, options: [w.ca, ...rot(others, i, 2).map((x) => x.ca)], answer: w.ca, e: `${w.es} → ${w.ca}. Exemple: ${w.ex}` });
  });
  all.forEach((w) => {
    if (w.ex.includes(w.ca)) items.push({ type: "gap", q: w.ex.replace(w.ca, "___"), answers: [w.ca], e: `${w.ca} (${w.es}).` });
  });
  return {
    id: o.id, n: o.n, title: o.title, goal: o.goal,
    cards: [
      ...o.groups.map((g) => ({ title: g.title, html: `<table><tr><th>Català</th><th>Castellà</th><th>Exemple</th></tr>${g.words.map((w) => `<tr><td><b>${w.ca}</b></td><td>${w.es}</td><td><i>${w.ex}</i></td></tr>`).join("")}</table>` })),
      { title: "Consells", html: o.tip }
    ],
    vocab: all.slice(0, 12).map((w) => ({ ca: w.ca, es: w.es })),
    items: items.slice(0, 40),
    dictation: o.dictation
  };
}

const L12 = mk({
  id: "l12", n: 12, title: "La salut i el metge", goal: "Explicar què et fa mal, descriure símptomes i entendre el que diu el metge.",
  groups: [
    { title: "Símptomes i malalties", words: [
      { ca: "el mal de cap", es: "el dolor de cabeza", ex: "Tinc mal de cap des d'ahir." }, { ca: "la febre", es: "la fiebre", ex: "Tinc febre i em sento fluix." }, { ca: "la tos", es: "la tos", ex: "Tinc molta tos de nit." },
      { ca: "el refredat", es: "el resfriado", ex: "He agafat un refredat." }, { ca: "la grip", es: "la gripe", ex: "Aquest any la grip és forta." }, { ca: "el mareig", es: "el mareo", ex: "Tinc mareig quan m'aixeco." },
      { ca: "la gola", es: "la garganta", ex: "Em fa mal la gola." }, { ca: "l'estómac", es: "el estómago", ex: "Tinc l'estómac malament." }, { ca: "l'al·lèrgia", es: "la alergia", ex: "Tinc al·lèrgia al pol·len." },
      { ca: "la ferida", es: "la herida", ex: "Tinc una ferida al dit." }, { ca: "el cansament", es: "el cansancio", ex: "Noto molt de cansament." }, { ca: "fluix", es: "flojo, débil", ex: "Em sento fluix." }
    ] },
    { title: "Al centre de salut", words: [
      { ca: "la cita", es: "la cita", ex: "Tinc cita amb la metgessa demà." }, { ca: "la recepta", es: "la receta", ex: "El metge m'ha fet una recepta." }, { ca: "la farmàcia", es: "la farmacia", ex: "Vaig a la farmàcia a buscar el medicament." },
      { ca: "el medicament", es: "el medicamento", ex: "Cal prendre el medicament cada vuit hores." }, { ca: "la pastilla", es: "la pastilla", ex: "Prenc una pastilla amb aigua." }, { ca: "l'infermera", es: "la enfermera", ex: "L'infermera em pren la tensió." },
      { ca: "l'urgència", es: "la urgencia", ex: "Vam anar a urgències." }, { ca: "l'anàlisi", es: "el análisis", ex: "M'han fet una anàlisi de sang." }, { ca: "el diagnòstic", es: "el diagnóstico", ex: "El diagnòstic és una infecció lleu." },
      { ca: "el repòs", es: "el reposo", ex: "Cal fer repòs uns dies." }, { ca: "la baixa", es: "la baja laboral", ex: "M'han donat la baixa per una setmana." }, { ca: "guarir-se", es: "curarse", ex: "Espero guarir-me aviat." }
    ] }
  ],
  tip: `<ul><li>«Em fa mal el cap / la gola»: el mal es diu <b>fer mal</b> a una part del cos.</li><li>«Tinc febre / tos / mal de cap»: amb <b>tenir</b>, sense article.</li><li>«Estic constipada / refredada»: s'accepten les dues formes; «constipar-se» és habitual.</li></ul>`,
  dictation: ["Tinc mal de cap i una mica de febre.", "Em fa mal la gola des de ahir.", "Tinc cita amb la metgessa demà.", "El metge m'ha fet una recepta.", "Cal fer repòs uns dies.", "M'han donat la baixa per una setmana."]
});

const L13 = mk({
  id: "l13", n: 13, title: "Viatges i allotjament", goal: "Reservar, viatjar i resoldre problemes a l'hotel o a l'aeroport.",
  groups: [
    { title: "Preparar el viatge", words: [
      { ca: "la reserva", es: "la reserva", ex: "He fet una reserva per a dues nits." }, { ca: "el bitllet", es: "el billete", ex: "He comprat el bitllet d'avió." }, { ca: "l'equipatge", es: "el equipaje", ex: "L'equipatge ha arribat tard." },
      { ca: "la maleta", es: "la maleta", ex: "La maleta pesa massa." }, { ca: "el passaport", es: "el pasaporte", ex: "No oblidis el passaport." }, { ca: "el trajecte", es: "el trayecto", ex: "El trajecte dura dues hores." },
      { ca: "l'itinerari", es: "el itinerario", ex: "Hem preparat l'itinerari." }, { ca: "la tarifa", es: "la tarifa", ex: "La tarifa inclou l'esmorzar." }, { ca: "l'oferta", es: "la oferta", ex: "Hi ha una oferta de cap de setmana." },
      { ca: "el viatge", es: "el viaje", ex: "Fem un viatge a Menorca." }, { ca: "l'escala", es: "la escala", ex: "El vol fa escala a Barcelona." }, { ca: "el retard", es: "el retraso", ex: "El vol té una hora de retard." }
    ] },
    { title: "A l'hotel", words: [
      { ca: "l'habitació", es: "la habitación", ex: "Voldria una habitació doble." }, { ca: "la recepció", es: "la recepción", ex: "Demana-ho a la recepció." }, { ca: "l'esmorzar", es: "el desayuno", ex: "L'esmorzar és de set a deu." },
      { ca: "la clau", es: "la llave", ex: "He perdut la clau de l'habitació." }, { ca: "la targeta", es: "la tarjeta", ex: "Pago amb targeta." }, { ca: "la factura", es: "la factura", ex: "Voldria la factura, si us plau." },
      { ca: "la queixa", es: "la queja", ex: "Vull fer una queixa." }, { ca: "l'ascensor", es: "el ascensor", ex: "L'ascensor no funciona." }, { ca: "el servei d'habitacions", es: "el servicio de habitaciones", ex: "Hi ha servei d'habitacions fins a les onze." },
      { ca: "la piscina", es: "la piscina", ex: "La piscina és oberta tot el dia." }, { ca: "el wifi", es: "el wifi", ex: "El wifi no funciona a l'habitació." }, { ca: "el check-in", es: "el registro de entrada", ex: "El check-in és a partir de les tres." }
    ] }
  ],
  tip: `<ul><li>«<b>Voldria</b> una habitació…» és la fórmula cortès per demanar.</li><li>«Fer <b>escala</b>», no «fer una parada» en un vol.</li><li>«<b>El retard</b>» és masculí; «la factura» és femení.</li></ul>`,
  dictation: ["He fet una reserva per a dues nits.", "Voldria una habitació doble, si us plau.", "L'esmorzar és de set a deu.", "He perdut la clau de l'habitació.", "El vol té una hora de retard.", "Voldria la factura, si us plau."]
});

const L14 = mk({
  id: "l14", n: 14, title: "La feina i l'oficina", goal: "Parlar de la feina, de reunions i de correus professionals.",
  groups: [
    { title: "L'empresa i els càrrecs", words: [
      { ca: "l'empresa", es: "la empresa", ex: "Treballo en una empresa petita." }, { ca: "el cap", es: "el jefe", ex: "El meu cap és molt exigent." }, { ca: "el company", es: "el compañero", ex: "Els meus companys són simpàtics." },
      { ca: "el departament", es: "el departamento", ex: "Treballo al departament de vendes." }, { ca: "el sou", es: "el sueldo", ex: "El sou és bo." }, { ca: "el contracte", es: "el contrato", ex: "He signat el contracte." },
      { ca: "l'horari", es: "el horario", ex: "L'horari és flexible." }, { ca: "la jornada", es: "la jornada", ex: "Faig jornada completa." }, { ca: "el torn", es: "el turno", ex: "Faig torn de tarda." },
      { ca: "les vacances", es: "las vacaciones", ex: "Tinc quinze dies de vacances." }, { ca: "l'ascens", es: "el ascenso", ex: "Espero un ascens aquest any." }, { ca: "el currículum", es: "el currículum", ex: "He enviat el currículum." }
    ] },
    { title: "Reunions, correus i tasques", words: [
      { ca: "la reunió", es: "la reunión", ex: "Tenim una reunió a les deu." }, { ca: "l'ordre del dia", es: "el orden del día", ex: "Revisem l'ordre del dia." }, { ca: "l'acta", es: "el acta", ex: "He redactat l'acta." },
      { ca: "el termini", es: "el plazo", ex: "El termini acaba divendres." }, { ca: "l'informe", es: "el informe", ex: "Cal lliurar l'informe demà." }, { ca: "la tasca", es: "la tarea", ex: "Aquesta tasca és urgent." },
      { ca: "el client", es: "el cliente", ex: "Atenem un client." }, { ca: "el pressupost", es: "el presupuesto", ex: "Hem aprovat el pressupost." }, { ca: "la proposta", es: "la propuesta", ex: "Presento una proposta nova." },
      { ca: "adjuntar", es: "adjuntar", ex: "Et vaig adjuntar el document." }, { ca: "enviar", es: "enviar", ex: "Vaig enviar el correu ahir." }, { ca: "lliurar", es: "entregar", ex: "Cal lliurar-ho abans de dilluns." }
    ] }
  ],
  tip: `<ul><li>«<b>Entregar</b>» es diu <b>lliurar</b> o <b>donar</b>, no «entregar».</li><li>«<b>El termini</b>» és el plazo; «el plaç» no existeix.</li><li>Correu: <i>Benvolgut/Benvolguda…</i> i <i>Cordialment,</i>.</li></ul>`,
  dictation: ["Treballo en una empresa petita.", "Tenim una reunió a les deu.", "He signat el contracte.", "El termini acaba divendres.", "Et vaig adjuntar el document.", "Cal lliurar l'informe demà."]
});

const L15 = mk({
  id: "l15", n: 15, title: "L'oci, l'esport i la cultura", goal: "Parlar d'aficions, esports, cinema i música.",
  groups: [
    { title: "Esport i aficions", words: [
      { ca: "l'esport", es: "el deporte", ex: "Faig esport cada dia." }, { ca: "l'entrenament", es: "el entrenamiento", ex: "L'entrenament és a les set." }, { ca: "el partit", es: "el partido", ex: "Mirem el partit a casa." },
      { ca: "l'equip", es: "el equipo", ex: "El meu equip ha guanyat." }, { ca: "guanyar", es: "ganar", ex: "Vull guanyar la lliga." }, { ca: "perdre", es: "perder", ex: "Hem de perdre menys partits." },
      { ca: "nedar", es: "nadar", ex: "M'agrada nedar al mar." }, { ca: "córrer", es: "correr", ex: "Surto a córrer al matí." }, { ca: "la bicicleta", es: "la bicicleta", ex: "Vaig en bicicleta a la feina." },
      { ca: "el senderisme", es: "el senderismo", ex: "Fem senderisme els diumenges." }, { ca: "la pesca", es: "la pesca", ex: "Li agrada la pesca." }, { ca: "el gimnàs", es: "el gimnasio", ex: "Vaig al gimnàs dos cops per setmana." }
    ] },
    { title: "Cultura i lleure", words: [
      { ca: "la pel·lícula", es: "la película", ex: "Vam veure una pel·lícula." }, { ca: "el concert", es: "el concierto", ex: "El concert és dissabte." }, { ca: "l'exposició", es: "la exposición", ex: "Visito una exposició de fotografia." },
      { ca: "el teatre", es: "el teatro", ex: "Anem al teatre." }, { ca: "la novel·la", es: "la novela", ex: "Llegeixo una novel·la." }, { ca: "el llibre", es: "el libro", ex: "Aquest llibre és molt bo." },
      { ca: "la cançó", es: "la canción", ex: "Aquesta cançó m'agrada." }, { ca: "l'entrada", es: "la entrada", ex: "He comprat les entrades." }, { ca: "la sala", es: "la sala", ex: "La sala és plena." },
      { ca: "el cap de setmana", es: "el fin de semana", ex: "El cap de setmana descanso." }, { ca: "el temps lliure", es: "el tiempo libre", ex: "En el meu temps lliure llegeixo." }, { ca: "la festa", es: "la fiesta", ex: "Fem una festa dissabte." }
    ] }
  ],
  tip: `<ul><li>«<b>Fer esport</b>» i «<b>jugar a</b> futbol» (amb <i>a</i>, sense article).</li><li>«<b>Nedar</b>» (no «nadar»).</li><li>«<b>Anar al cinema</b>», «<b>veure una pel·lícula</b>».</li></ul>`,
  dictation: ["Faig esport cada dia.", "El meu equip ha guanyat el partit.", "M'agrada nedar al mar.", "Vam veure una pel·lícula.", "El concert és dissabte.", "En el meu temps lliure llegeixo."]
});

const L16 = mk({
  id: "l16", n: 16, title: "Medi ambient i tecnologia", goal: "Parlar del clima, el reciclatge i les noves tecnologies amb lèxic precís.",
  groups: [
    { title: "Medi ambient", words: [
      { ca: "el canvi climàtic", es: "el cambio climático", ex: "El canvi climàtic és un repte global." }, { ca: "la sequera", es: "la sequía", ex: "Hi ha una forta sequera." }, { ca: "els residus", es: "los residuos", ex: "Els residus s'han de reciclar." },
      { ca: "reciclar", es: "reciclar", ex: "Cal reciclar el vidre." }, { ca: "l'energia solar", es: "la energía solar", ex: "Instal·lem energia solar." }, { ca: "la contaminació", es: "la contaminación", ex: "La contaminació afecta la salut." },
      { ca: "el plàstic", es: "el plástico", ex: "Hem de reduir el plàstic." }, { ca: "l'aigua", es: "el agua", ex: "L'aigua és un bé escàs." }, { ca: "el bosc", es: "el bosque", ex: "El bosc crema cada estiu." },
      { ca: "protegir", es: "proteger", ex: "Hem de protegir la natura." }, { ca: "sostenible", es: "sostenible", ex: "Volem un turisme sostenible." }, { ca: "l'incendi", es: "el incendio", ex: "Un incendi ha cremat el bosc." }
    ] },
    { title: "Tecnologia", words: [
      { ca: "l'ordinador", es: "el ordenador", ex: "L'ordinador no s'encén." }, { ca: "el mòbil", es: "el móvil", ex: "He perdut el mòbil." }, { ca: "la contrasenya", es: "la contraseña", ex: "He oblidat la contrasenya." },
      { ca: "descarregar", es: "descargar", ex: "Vaig descarregar l'aplicació." }, { ca: "l'aplicació", es: "la aplicación", ex: "Aquesta aplicació és gratuïta." }, { ca: "la pantalla", es: "la pantalla", ex: "La pantalla és trencada." },
      { ca: "el correu electrònic", es: "el correo electrónico", ex: "T'enviaré un correu electrònic." }, { ca: "el fitxer", es: "el archivo", ex: "Guarda el fitxer a l'escriptori." }, { ca: "la xarxa social", es: "la red social", ex: "No faig servir les xarxes socials." },
      { ca: "el wifi", es: "el wifi", ex: "No hi ha wifi aquí." }, { ca: "connectar-se", es: "conectarse", ex: "Em connecto a internet." }, { ca: "l'intel·ligència artificial", es: "la inteligencia artificial", ex: "L'intel·ligència artificial avança ràpid." }
    ] }
  ],
  tip: `<ul><li>«<b>Descarregar</b>» (no «baixar» un fitxer), «<b>penjar</b>» una foto.</li><li>«<b>L'ordinador</b>» és el terme normatiu; «computadora» no s'usa.</li><li>«<b>Reciclar</b>» i «<b>reutilitzar</b>» no són el mateix.</li></ul>`,
  dictation: ["El canvi climàtic és un repte global.", "Cal reciclar el vidre i el plàstic.", "He oblidat la contrasenya.", "Vaig descarregar l'aplicació.", "Volem un turisme sostenible.", "L'intel·ligència artificial avança ràpid."]
});

export const VOCAB2: Basic[] = [L12, L13, L14, L15, L16];
