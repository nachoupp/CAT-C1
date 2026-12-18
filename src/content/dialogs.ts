/** Converses guiades: l'interlocutor parla i tu tries què dir (català estàndard). [català, castellà] */
export type Pair = readonly [string, string];
export interface DialogStep { bot: Pair; say: Pair[] }
export interface Dialog { id: string; title: string; level: "A1" | "A2" | "B1"; lesson?: string; goal: string; steps: DialogStep[] }

const s = (bot: Pair, ...say: Pair[]): DialogStep => ({ bot, say });

export const DIALOGS: Dialog[] = [
  { id: "d1", title: "Presentar-se", level: "A1", lesson: "l1", goal: "Dir com et dius, d'on ets i a què et dediques.", steps: [
    s(["Hola, bon dia! Com et dius?", "Hola, buenos días. ¿Cómo te llamas?"], ["Em dic Anna.", "Me llamo Anna."], ["Em dic Marc, i tu?", "Me llamo Marc, ¿y tú?"]),
    s(["Encantada! D'on ets?", "¡Encantada! ¿De dónde eres?"], ["Sóc d'Eivissa.", "Soy de Ibiza."], ["Sóc de Madrid, però visc a Eivissa.", "Soy de Madrid, pero vivo en Ibiza."]),
    s(["I a què et dediques?", "¿Y a qué te dedicas?"], ["Sóc mestra.", "Soy maestra."], ["Treballo en una escola.", "Trabajo en una escuela."], ["Estudio català.", "Estudio catalán."]),
    s(["Quant de temps fa que vius aquí?", "¿Cuánto tiempo hace que vives aquí?"], ["Fa dos anys que visc aquí.", "Hace dos años que vivo aquí."], ["Vaig arribar fa sis mesos.", "Llegué hace seis meses."]),
    s(["Què t'agrada fer en el temps lliure?", "¿Qué te gusta hacer en tu tiempo libre?"], ["M'agrada passejar per la platja.", "Me gusta pasear por la playa."], ["M'agrada llegir i cuinar.", "Me gusta leer y cocinar."]),
    s(["Molt bé! Ens veiem aviat.", "¡Muy bien! Nos vemos pronto."], ["Fins aviat!", "¡Hasta pronto!"], ["Ha estat un plaer.", "Ha sido un placer."])
  ] },
  { id: "d2", title: "Al mercat", level: "A1", lesson: "l23", goal: "Comprar fruita i verdura i pagar.", steps: [
    s(["Bon dia! Què vol?", "¡Buenos días! ¿Qué desea?"], ["Bon dia! Voldria mig quilo de tomàquets.", "Buenos días, querría medio kilo de tomates."], ["Em posa un quilo de pomes, si us plau?", "¿Me pone un kilo de manzanas, por favor?"]),
    s(["Alguna cosa més?", "¿Alguna cosa más?"], ["Sí, també vull un enciam.", "Sí, también quiero una lechuga."], ["No, res més. Gràcies.", "No, nada más. Gracias."]),
    s(["Són tres euros amb vint.", "Son tres euros con veinte."], ["Aquí té.", "Aquí tiene."], ["Quant és en total?", "¿Cuánto es en total?"]),
    s(["Vol una bossa?", "¿Quiere una bolsa?"], ["Sí, si us plau.", "Sí, por favor."], ["No, gràcies, ja en porto una.", "No, gracias, ya llevo una."]),
    s(["Gràcies! Que tingui un bon dia.", "¡Gracias! Que tenga un buen día."], ["Igualment, adéu!", "¡Igualmente, adiós!"], ["Gràcies, fins demà!", "Gracias, ¡hasta mañana!"])
  ] },
  { id: "d3", title: "Al restaurant", level: "A2", lesson: "l22", goal: "Reservar, demanar el menú i demanar el compte.", steps: [
    s(["Bona nit! Tenen reserva?", "¡Buenas noches! ¿Tienen reserva?"], ["Sí, a nom d'Anna, per a quatre.", "Sí, a nombre de Anna, para cuatro."], ["No, tenen una taula lliure per a dues persones?", "No, ¿tienen una mesa libre para dos personas?"]),
    s(["Per aquí, si us plau. Què volen beure?", "Por aquí, por favor. ¿Qué quieren beber?"], ["Una ampolla d'aigua, si us plau.", "Una botella de agua, por favor."], ["Dues cerveses i un suc de taronja.", "Dos cervezas y un zumo de naranja."]),
    s(["Ja han triat?", "¿Ya han elegido?"], ["De primer, una amanida, i de segon, peix.", "De primero, una ensalada, y de segundo, pescado."], ["Em recomana alguna cosa?", "¿Me recomienda algo?"]),
    s(["El peix del dia és el llobarro al forn.", "El pescado del día es la lubina al horno."], ["Perfecte, prendré el llobarro.", "Perfecto, tomaré la lubina."], ["Prefereixo la carn, què tenen?", "Prefiero la carne, ¿qué tienen?"]),
    s(["Volen postres o cafè?", "¿Quieren postre o café?"], ["Un cafè amb llet i un flam, si us plau.", "Un café con leche y un flan, por favor."], ["Només un cafè sol.", "Solo un café solo."]),
    s(["Molt bé. Ara els porto el que han demanat.", "Muy bien. Ahora les traigo lo que han pedido."], ["El compte, si us plau.", "La cuenta, por favor."], ["Podem pagar amb targeta?", "¿Podemos pagar con tarjeta?"])
  ] },
  { id: "d4", title: "Demanar indicacions", level: "A2", lesson: "l3", goal: "Preguntar per un lloc i entendre el camí.", steps: [
    s(["Hola, necessita ajuda?", "Hola, ¿necesita ayuda?"], ["Perdoni, sap on és l'estació d'autobusos?", "Perdone, ¿sabe dónde está la estación de autobuses?"], ["Em pot dir com puc arribar a l'ajuntament?", "¿Me puede decir cómo llegar al ayuntamiento?"]),
    s(["Sí, segueixi recte fins al semàfor.", "Sí, siga recto hasta el semáforo."], ["I després?", "¿Y después?"], ["Està lluny d'aquí?", "¿Está lejos de aquí?"]),
    s(["Després giri a la dreta i la veurà al fons del carrer.", "Después gire a la derecha y la verá al final de la calle."], ["És a mà dreta o a mà esquerra?", "¿Está a mano derecha o a mano izquierda?"], ["Quant temps hi ha a peu?", "¿Cuánto se tarda a pie?"]),
    s(["A mà esquerra, a uns deu minuts a peu.", "A mano izquierda, a unos diez minutos a pie."], ["Moltes gràcies per l'ajuda.", "Muchas gracias por la ayuda."], ["Perfecte, ho he entès.", "Perfecto, lo he entendido."]),
    s(["De res, que tingui un bon dia!", "¡De nada, que tenga un buen día!"], ["Igualment!", "¡Igualmente!"], ["Adéu, gràcies!", "¡Adiós, gracias!"])
  ] },
  { id: "d5", title: "Al metge", level: "A2", lesson: "l12", goal: "Explicar símptomes i entendre el tractament.", steps: [
    s(["Bon dia, què li passa?", "Buenos días, ¿qué le pasa?"], ["Tinc mal de cap i una mica de febre.", "Tengo dolor de cabeza y algo de fiebre."], ["Em fa mal la gola des de fa tres dies.", "Me duele la garganta desde hace tres días."]),
    s(["Des de quan es troba malament?", "¿Desde cuándo se encuentra mal?"], ["Des de dilluns.", "Desde el lunes."], ["Fa uns tres dies.", "Hace unos tres días."]),
    s(["Té tos o mareig?", "¿Tiene tos o mareo?"], ["Tinc una mica de tos, però no tinc mareig.", "Tengo un poco de tos, pero no mareo."], ["Sí, em marejo quan m'aixeco.", "Sí, me mareo cuando me levanto."]),
    s(["Prendrà aquest medicament cada vuit hores i farà repòs.", "Tomará este medicamento cada ocho horas y hará reposo."], ["Quants dies l'he de prendre?", "¿Cuántos días tengo que tomarlo?"], ["Em dona la baixa per a la feina?", "¿Me da la baja para el trabajo?"]),
    s(["Uns cinc dies. Si no millora, torni.", "Unos cinco días. Si no mejora, vuelva."], ["Moltes gràcies, doctora.", "Muchas gracias, doctora."], ["Entesos, tornaré si no millora.", "Entendido, volveré si no mejora."])
  ] },
  { id: "d6", title: "A l'hotel", level: "A2", lesson: "l13", goal: "Fer el registre i demanar informació de l'estada.", steps: [
    s(["Bona tarda, benvinguda!", "Buenas tardes, ¡bienvenida!"], ["Bona tarda, tinc una reserva a nom de García.", "Buenas tardes, tengo una reserva a nombre de García."], ["Bona tarda, tenen una habitació lliure?", "Buenas tardes, ¿tienen una habitación libre?"]),
    s(["Perfecte. Una habitació doble per a tres nits. Em pot mostrar el passaport?", "Perfecto. Una habitación doble para tres noches. ¿Me puede mostrar el pasaporte?"], ["Sí, aquí el té.", "Sí, aquí lo tiene."], ["El tinc a la maleta, un moment.", "Lo tengo en la maleta, un momento."]),
    s(["L'esmorzar és de set a deu al menjador.", "El desayuno es de siete a diez en el comedor."], ["L'esmorzar està inclòs en el preu?", "¿El desayuno está incluido en el precio?"], ["A quina hora és el sopar?", "¿A qué hora es la cena?"]),
    s(["Sí, està inclòs. Tingui la clau, és l'habitació 214.", "Sí, está incluido. Tenga la llave, es la habitación 214."], ["Hi ha ascensor?", "¿Hay ascensor?"], ["Puc deixar l'equipatge aquí abans?", "¿Puedo dejar el equipaje aquí antes?"]),
    s(["Sí, a la dreta. Alguna altra cosa?", "Sí, a la derecha. ¿Algo más?"], ["No, moltes gràcies.", "No, muchas gracias."], ["Sí, la wifi funciona a l'habitació?", "Sí, ¿funciona el wifi en la habitación?"]),
    s(["Sí, la contrasenya és a la targeta. Bona estada!", "Sí, la contraseña está en la tarjeta. ¡Buena estancia!"], ["Gràcies, igualment!", "¡Gracias, igualmente!"], ["Moltes gràcies, adéu.", "Muchas gracias, adiós."])
  ] },
  { id: "d7", title: "Comprar un bitllet de tren", level: "A2", lesson: "l17", goal: "Demanar un bitllet, l'hora i pagar.", steps: [
    s(["Bon dia, digui?", "Buenos días, ¿dígame?"], ["Voldria un bitllet de Barcelona a Girona.", "Querría un billete de Barcelona a Girona."], ["Un bitllet d'anada i tornada a Girona, si us plau.", "Un billete de ida y vuelta a Girona, por favor."]),
    s(["Per a quin dia?", "¿Para qué día?"], ["Per a demà al matí.", "Para mañana por la mañana."], ["Per al divendres a la tarda.", "Para el viernes por la tarde."]),
    s(["Hi ha un tren a les nou i un altre a les deu i quart.", "Hay un tren a las nueve y otro a las diez y cuarto."], ["El de les nou, si us plau.", "El de las nueve, por favor."], ["A quina hora arriba el de les deu i quart?", "¿A qué hora llega el de las diez y cuarto?"]),
    s(["El de les nou arriba a les deu i mitja. Són onze euros.", "El de las nueve llega a las diez y media. Son once euros."], ["Puc pagar amb targeta?", "¿Puedo pagar con tarjeta?"], ["Aquí té.", "Aquí tiene."]),
    s(["Perfecte. Andana tres. Bon viatge!", "Perfecto. Andén tres. ¡Buen viaje!"], ["Gràcies. Que tingui un bon dia.", "Gracias. Que tenga un buen día."], ["Moltes gràcies, adéu.", "Muchas gracias, adiós."])
  ] },
  { id: "d8", title: "Demanar hora per telèfon", level: "A2", lesson: "l12", goal: "Trucar i concretar dia, hora i nom.", steps: [
    s(["Consulta del doctor Pons, bon dia.", "Consulta del doctor Pons, buenos días."], ["Bon dia, voldria demanar hora, si us plau.", "Buenos días, querría pedir cita, por favor."], ["Bon dia, necessito una cita amb el doctor.", "Buenos días, necesito una cita con el doctor."]),
    s(["Per a quin dia li aniria bé?", "¿Para qué día le iría bien?"], ["Aquesta setmana, si és possible.", "Esta semana, si es posible."], ["Qualsevol dia, però millor al matí.", "Cualquier día, pero mejor por la mañana."]),
    s(["Tinc dijous a les onze o divendres a les cinc de la tarda.", "Tengo el jueves a las once o el viernes a las cinco de la tarde."], ["Dijous a les onze em va bé.", "El jueves a las once me va bien."], ["Divendres a la tarda em va millor.", "El viernes por la tarde me va mejor."]),
    s(["Perfecte. A nom de qui?", "Perfecto. ¿A nombre de quién?"], ["A nom d'Anna Ferrer.", "A nombre de Anna Ferrer."], ["Anna Ferrer, F-E-R-R-E-R.", "Anna Ferrer, F-E-R-R-E-R."]),
    s(["Queda anotat. Si no pot venir, avisi'ns amb temps.", "Queda anotado. Si no puede venir, avísenos con tiempo."], ["Entesos. Moltes gràcies.", "Entendido. Muchas gracias."], ["Si hi ha cap canvi, us trucaré.", "Si hay algún cambio, os llamaré."])
  ] },
  { id: "d9", title: "Quedar amb un amic", level: "A2", lesson: "l25", goal: "Proposar un pla, acordar dia i hora.", steps: [
    s(["Hola! Què fas aquest cap de setmana?", "¡Hola! ¿Qué haces este fin de semana?"], ["Encara no ho sé, i tu?", "Todavía no lo sé, ¿y tú?"], ["Tinc planejat anar a la platja.", "Tengo planeado ir a la playa."]),
    s(["Jo voldria anar al cinema. Vols venir?", "Yo querría ir al cine. ¿Quieres venir?"], ["Sí, m'agrada la idea. Quina pel·lícula?", "Sí, me gusta la idea. ¿Qué película?"], ["Em ve de gust, però dissabte treballo.", "Me apetece, pero el sábado trabajo."]),
    s(["Podem quedar dissabte a la tarda. Et va bé?", "Podemos quedar el sábado por la tarde. ¿Te va bien?"], ["Sí, em va bé.", "Sí, me va bien."], ["Millor diumenge, si pot ser.", "Mejor el domingo, si puede ser."]),
    s(["D'acord. A quina hora quedem?", "De acuerdo. ¿A qué hora quedamos?"], ["A les set, davant del cinema.", "A las siete, delante del cine."], ["A les sis i mitja, a la plaça.", "A las seis y media, en la plaza."]),
    s(["Perfecte! Truca'm si hi ha cap canvi.", "¡Perfecto! Llámame si hay algún cambio."], ["D'acord, fins dissabte!", "De acuerdo, ¡hasta el sábado!"], ["Ho faré. Que passis un bon dia!", "Lo haré. ¡Que pases un buen día!"])
  ] },
  { id: "d10", title: "Empadronar-se a l'ajuntament", level: "B1", lesson: "l24", goal: "Fer una gestió administrativa i entendre els tràmits.", steps: [
    s(["Bon dia, en què el puc ajudar?", "Buenos días, ¿en qué puedo ayudarle?"], ["Bon dia, vull empadronar-me.", "Buenos días, quiero empadronarme."], ["Bon dia, necessito un certificat d'empadronament.", "Buenos días, necesito un certificado de empadronamiento."]),
    s(["Té el contracte de lloguer o l'escriptura de l'habitatge?", "¿Tiene el contrato de alquiler o la escritura de la vivienda?"], ["Sí, aquí tinc el contracte de lloguer.", "Sí, aquí tengo el contrato de alquiler."], ["Els he deixat a casa. Puc tornar demà?", "Los he dejado en casa. ¿Puedo volver mañana?"]),
    s(["I el document d'identitat?", "¿Y el documento de identidad?"], ["Sí, aquí té el DNI.", "Sí, aquí tiene el DNI."], ["També porto el passaport.", "También llevo el pasaporte."]),
    s(["Ompli aquest formulari i torni a la finestreta tres.", "Rellene este formulario y vuelva a la ventanilla tres."], ["Quant de temps triga el tràmit?", "¿Cuánto tiempo tarda el trámite?"], ["Hi ha algun lloc on pugui omplir-lo?", "¿Hay algún sitio donde pueda rellenarlo?"]),
    s(["El tràmit és ràpid: el rebrà en deu minuts i és gratuït.", "El trámite es rápido: lo recibirá en diez minutos y es gratuito."], ["Moltes gràcies per la seva ajuda.", "Muchas gracias por su ayuda."], ["Perfecte, ho faré ara mateix.", "Perfecto, lo haré ahora mismo."])
  ] },
  { id: "d11", title: "Entrevista de feina", level: "B1", lesson: "l14", goal: "Presentar-te i respondre en registre formal.", steps: [
    s(["Bon dia, segui, si us plau. Parli'm una mica de vostè.", "Buenos días, siéntese, por favor. Hábleme un poco de usted."], ["Sóc llicenciada en Filologia i fa cinc anys que treballo com a docent.", "Soy licenciada en Filología y hace cinco años que trabajo como docente."], ["Tinc experiència en l'ensenyament i m'agrada treballar en equip.", "Tengo experiencia en la enseñanza y me gusta trabajar en equipo."]),
    s(["Per què vol treballar amb nosaltres?", "¿Por qué quiere trabajar con nosotros?"], ["Perquè l'empresa té molt bona reputació i vull créixer professionalment.", "Porque la empresa tiene muy buena reputación y quiero crecer profesionalmente."], ["Perquè busco un nou repte i el lloc s'ajusta al meu perfil.", "Porque busco un nuevo reto y el puesto se ajusta a mi perfil."]),
    s(["Quins són els seus punts forts?", "¿Cuáles son sus puntos fuertes?"], ["Sóc organitzada i tinc facilitat per comunicar.", "Soy organizada y tengo facilidad para comunicar."], ["Em considero responsable i resolutiva.", "Me considero responsable y resolutiva."]),
    s(["I algun aspecte que vulgui millorar?", "¿Y algún aspecto que quiera mejorar?"], ["A vegades m'exigeixo massa, però ho estic treballant.", "A veces me exijo demasiado, pero lo estoy trabajando."], ["M'agradaria perfeccionar el meu nivell d'anglès.", "Me gustaría perfeccionar mi nivel de inglés."]),
    s(["Perfecte. Té alguna pregunta per a nosaltres?", "Perfecto. ¿Tiene alguna pregunta para nosotros?"], ["Sí, quin és l'horari i quan començaria?", "Sí, ¿cuál es el horario y cuándo empezaría?"], ["No, tot ha quedat clar. Moltes gràcies per l'oportunitat.", "No, todo ha quedado claro. Muchas gracias por la oportunidad."])
  ] },
  { id: "d12", title: "Llogar un pis", level: "B1", lesson: "l2", goal: "Preguntar condicions, despeses i concertar una visita.", steps: [
    s(["Bon dia! Em truca pel pis del carrer Major?", "¡Buenos días! ¿Me llama por el piso de la calle Mayor?"], ["Sí, encara és disponible?", "Sí, ¿sigue disponible?"], ["Sí, voldria més informació.", "Sí, querría más información."]),
    s(["Sí. Té tres habitacions i dos banys, i costa set-cents euros al mes.", "Sí. Tiene tres habitaciones y dos baños, y cuesta setecientos euros al mes."], ["Les despeses estan incloses?", "¿Los gastos están incluidos?"], ["Es pot visitar aquesta setmana?", "¿Se puede visitar esta semana?"]),
    s(["Les despeses de comunitat sí; la llum i l'aigua no.", "Los gastos de comunidad sí; la luz y el agua no."], ["I cal deixar fiança?", "¿Y hay que dejar fianza?"], ["Admeten mascotes?", "¿Admiten mascotas?"]),
    s(["Una mensualitat de fiança. Quan voldria veure'l?", "Una mensualidad de fianza. ¿Cuándo querría verlo?"], ["Dijous a la tarda, si li va bé.", "El jueves por la tarde, si le va bien."], ["Aquest dissabte al matí.", "Este sábado por la mañana."]),
    s(["Dijous a les sis, doncs. L'esperaré allà.", "El jueves a las seis, pues. Le esperaré allí."], ["Perfecte, hi seré. Moltes gràcies.", "Perfecto, estaré allí. Muchas gracias."], ["D'acord, ens veiem dijous.", "De acuerdo, nos vemos el jueves."])
  ] }
];
