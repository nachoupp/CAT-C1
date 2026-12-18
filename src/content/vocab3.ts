/** Lèxic quotidià A1–B1 (L17–L26): entorn, casa, botigues, menjar, serveis i frases d'ús corrent. Català estàndard. */
import type { Basic } from "./basics";
import { mk } from "./vocab2";

const L17 = mk({
  id: "l17", n: 17, title: "Transports i carretera", goal: "Moure't amb transport públic o amb cotxe i entendre els senyals bàsics.",
  groups: [
    { title: "Transport públic", words: [
      { ca: "l'autobús", es: "el autobús", ex: "Agafo l'autobús cada matí." }, { ca: "el tren", es: "el tren", ex: "El tren surt a les vuit." }, { ca: "el metro", es: "el metro", ex: "Vaig a la feina en metro." },
      { ca: "el taxi", es: "el taxi", ex: "Hem demanat un taxi." }, { ca: "l'estació", es: "la estación", ex: "L'estació és al final del carrer." }, { ca: "l'aeroport", es: "el aeropuerto", ex: "L'aeroport és a deu minuts." },
      { ca: "l'andana", es: "el andén", ex: "El tren arriba a l'andana tres." }, { ca: "el bitllet", es: "el billete", ex: "On puc comprar un bitllet?" }, { ca: "la targeta de transport", es: "la tarjeta de transporte", ex: "He recarregat la targeta de transport." },
      { ca: "la parada", es: "la parada", ex: "Baixo a la propera parada." }, { ca: "l'horari", es: "el horario", ex: "Consulto l'horari de l'autobús." }, { ca: "el transbord", es: "el transbordo", ex: "Faig transbord a l'estació." }
    ] },
    { title: "El cotxe i la carretera", words: [
      { ca: "el cotxe", es: "el coche", ex: "El cotxe no arrenca." }, { ca: "la moto", es: "la moto", ex: "Vaig amb moto a la feina." }, { ca: "la bicicleta", es: "la bicicleta", ex: "Aniré amb bicicleta." },
      { ca: "la carretera", es: "la carretera", ex: "La carretera està tallada." }, { ca: "l'autopista", es: "la autopista", ex: "Agafem l'autopista fins a Girona." }, { ca: "el volant", es: "el volante", ex: "Tinc les mans al volant." },
      { ca: "el pneumàtic", es: "el neumático", ex: "Tinc un pneumàtic punxat." }, { ca: "la benzina", es: "la gasolina", ex: "Hem de posar benzina." }, { ca: "el pàrquing", es: "el parking", ex: "Deixem el cotxe al pàrquing." },
      { ca: "el senyal", es: "la señal", ex: "Aquest senyal prohibeix aparcar." }, { ca: "la multa", es: "la multa", ex: "M'han posat una multa." }, { ca: "l'accident", es: "el accidente", ex: "Hi ha hagut un accident." }
    ] }
  ],
  tip: `<ul><li><b>El bitllet</b> serveix per al tren, l'autobús i l'avió; en castellà és <i>billete</i>.</li><li><b>Pujar a</b> i <b>baixar de</b>: <i>Pujo a l'autobús. Baixo del tren.</i></li><li><b>Aparcar</b> (no <s>estacionar</s>) i <b>conduir</b> (no <s>manejar</s>).</li></ul>`,
  dictation: ["Agafo l'autobús cada matí.", "El tren surt a les vuit.", "On puc comprar un bitllet?", "Baixo a la propera parada.", "M'han posat una multa.", "Hi ha hagut un accident a l'autopista."]
});

const L18 = mk({
  id: "l18", n: 18, title: "El parc, el camp i la muntanya", goal: "Descriure un lloc a l'aire lliure, els animals i la natura.",
  groups: [
    { title: "El parc i la ciutat verda", words: [
      { ca: "el parc", es: "el parque", ex: "Passegem pel parc." }, { ca: "el banc", es: "el banco (asiento)", ex: "Ens asseiem en un banc." }, { ca: "la font", es: "la fuente", ex: "Bec aigua de la font." },
      { ca: "el gos", es: "el perro", ex: "El gos corre pel parc." }, { ca: "el gat", es: "el gato", ex: "El gat dorm al sol." }, { ca: "l'ocell", es: "el pájaro", ex: "Un ocell canta a l'arbre." },
      { ca: "la papallona", es: "la mariposa", ex: "Hi ha una papallona a la flor." }, { ca: "el colom", es: "la paloma", ex: "Els coloms mengen molla." }, { ca: "el gronxador", es: "el columpio", ex: "Els nens juguen al gronxador." },
      { ca: "el tobogan", es: "el tobogán", ex: "La nena puja al tobogan." }, { ca: "la gespa", es: "el césped", ex: "No trepitgeu la gespa." }, { ca: "el jardiner", es: "el jardinero", ex: "El jardiner rega les plantes." }
    ] },
    { title: "El camp i la muntanya", words: [
      { ca: "la muntanya", es: "la montaña", ex: "Pugem a la muntanya." }, { ca: "el bosc", es: "el bosque", ex: "Caminem pel bosc." }, { ca: "el camí", es: "el camino", ex: "Aquest camí porta al poble." },
      { ca: "el riu", es: "el río", ex: "El riu baixa ple." }, { ca: "el llac", es: "el lago", ex: "Ens banyem al llac." }, { ca: "el prat", es: "el prado", ex: "Hi ha vaques al prat." },
      { ca: "l'hort", es: "el huerto", ex: "Collim tomàquets de l'hort." }, { ca: "el pagès", es: "el agricultor", ex: "El pagès treballa la terra." }, { ca: "la vaca", es: "la vaca", ex: "La vaca dóna llet." },
      { ca: "la gallina", es: "la gallina", ex: "La gallina pon ous." }, { ca: "el cavall", es: "el caballo", ex: "Anem a cavall." }, { ca: "l'excursionista", es: "el excursionista", ex: "L'excursionista porta una motxilla." }
    ] }
  ],
  tip: `<ul><li><b>El pagès / la pagesa</b>: persona que treballa al camp.</li><li><b>Pujar a</b> la muntanya i <b>baixar de</b> la muntanya.</li><li>Verbs útils: <b>passejar</b>, <b>caminar</b>, <b>fer una excursió</b>, <b>collir</b> (fruita, flors).</li></ul>`,
  dictation: ["Passegem pel parc cada tarda.", "Els nens juguen al gronxador.", "Pugem a la muntanya diumenge.", "Collim tomàquets de l'hort.", "Aquest camí porta al poble.", "El gos corre pel prat."]
});

const L19 = mk({
  id: "l19", n: 19, title: "El mar, la platja i el port", goal: "Parlar de la platja, de la pesca i de les activitats al mar.",
  groups: [
    { title: "La platja", words: [
      { ca: "la platja", es: "la playa", ex: "Anem a la platja." }, { ca: "la sorra", es: "la arena", ex: "La sorra crema." }, { ca: "l'onada", es: "la ola", ex: "Les onades són grans avui." },
      { ca: "la tovallola", es: "la toalla", ex: "He portat una tovallola." }, { ca: "el para-sol", es: "la sombrilla", ex: "Obrim el para-sol." }, { ca: "la crema solar", es: "la crema solar", ex: "Em poso crema solar." },
      { ca: "el banyador", es: "el bañador", ex: "No trobo el banyador." }, { ca: "les ulleres de sol", es: "las gafas de sol", ex: "Duc les ulleres de sol." }, { ca: "la gavina", es: "la gaviota", ex: "Una gavina vola sobre el mar." },
      { ca: "el flotador", es: "el flotador", ex: "El nen duu un flotador." }, { ca: "la pilota", es: "la pelota", ex: "Juguem amb la pilota." }, { ca: "banyar-se", es: "bañarse", ex: "M'agrada banyar-me al matí." }
    ] },
    { title: "El port i la pesca", words: [
      { ca: "el port", es: "el puerto", ex: "El port és ple de veleros." }, { ca: "el vaixell", es: "el barco", ex: "El vaixell surt a les nou." }, { ca: "la barca", es: "la barca", ex: "Pesquem des d'una barca." },
      { ca: "el pescador", es: "el pescador", ex: "El pescador torna amb peix." }, { ca: "la xarxa", es: "la red", ex: "La xarxa és plena de peixos." }, { ca: "el far", es: "el faro", ex: "El far il·lumina la costa." },
      { ca: "el moll", es: "el muelle", ex: "Esperem al moll." }, { ca: "la medusa", es: "la medusa", ex: "Hi ha una medusa a l'aigua." }, { ca: "el cranc", es: "el cangrejo", ex: "Un cranc s'amaga entre les roques." },
      { ca: "l'alga", es: "el alga", ex: "L'aigua porta algues." }, { ca: "l'estrella de mar", es: "la estrella de mar", ex: "Trobo una estrella de mar." }, { ca: "pescar", es: "pescar", ex: "M'agrada pescar els diumenges." }
    ] }
  ],
  tip: `<ul><li><b>La sorra</b> (no <s>arena</s>) · <b>el banyador</b> (no <s>bañador</s>).</li><li><b>Anar a la platja</b>, però <b>anar al port</b>.</li><li><b>Fa calor</b> / <b>Tinc calor</b>; mai <s>estic calor</s>.</li></ul>`,
  dictation: ["Anem a la platja amb la família.", "Em poso crema solar abans de banyar-me.", "Les onades són grans avui.", "El vaixell surt del port a les nou.", "El pescador torna amb la xarxa plena.", "M'agrada pescar els diumenges."]
});

const L20 = mk({
  id: "l20", n: 20, title: "Dormitori, bany i cuina", goal: "Anomenar objectes de cada habitació i descriure la rutina de casa.",
  groups: [
    { title: "El dormitori i el bany", words: [
      { ca: "el llit", es: "la cama", ex: "El llit és molt còmode." }, { ca: "el coixí", es: "la almohada", ex: "Necessito un coixí nou." }, { ca: "els llençols", es: "las sábanas", ex: "Canvio els llençols cada setmana." },
      { ca: "la manta", es: "la manta", ex: "Fa fred, porta una manta." }, { ca: "l'armari", es: "el armario", ex: "La roba és a l'armari." }, { ca: "el calaix", es: "el cajón", ex: "Les mitges són al calaix." },
      { ca: "el despertador", es: "el despertador", ex: "El despertador sona a les set." }, { ca: "el mirall", es: "el espejo", ex: "Em miro al mirall." }, { ca: "el raspall de dents", es: "el cepillo de dientes", ex: "Em rento les dents amb el raspall de dents." },
      { ca: "el sabó", es: "el jabón", ex: "Em rento les mans amb sabó." }, { ca: "la dutxa", es: "la ducha", ex: "Prenc una dutxa cada dia." }, { ca: "el xampú", es: "el champú", ex: "Necessito xampú nou." }
    ] },
    { title: "La cuina i els estris", words: [
      { ca: "la nevera", es: "la nevera", ex: "La llet és a la nevera." }, { ca: "el forn", es: "el horno", ex: "Poso el pollastre al forn." }, { ca: "el microones", es: "el microondas", ex: "Escalfo el menjar al microones." },
      { ca: "el rentaplats", es: "el lavavajillas", ex: "Posem els plats al rentaplats." }, { ca: "l'olla", es: "la olla", ex: "Bullo l'arròs en una olla." }, { ca: "la paella", es: "la sartén", ex: "Fregeixo els ous a la paella." },
      { ca: "la cassola", es: "la cazuela", ex: "La cassola és al foc." }, { ca: "el ganivet", es: "el cuchillo", ex: "Talla el pa amb el ganivet." }, { ca: "la forquilla", es: "el tenedor", ex: "Necessito una forquilla." },
      { ca: "la cullera", es: "la cuchara", ex: "Remena la sopa amb la cullera." }, { ca: "l'obrellaunes", es: "el abrelatas", ex: "Fes servir l'obrellaunes." }, { ca: "el colador", es: "el colador", ex: "Escorro la pasta amb el colador." }
    ] }
  ],
  tip: `<ul><li><b>La cuina</b> és l'habitació i també l'aparell de foc; <b>el forn</b> és on es couen coses.</li><li><b>El llit</b> és el mueble para dormir; <b>la cama</b> en català és la pierna (part del cos).</li><li><b>Coure</b> és cuinar al forn; <b>fregir</b> és cuinar amb oli a la paella.</li></ul>`,
  dictation: ["Canvio els llençols cada setmana.", "El despertador sona a les set.", "Em rento les dents abans d'anar al llit.", "La llet és a la nevera.", "Poso el pollastre al forn.", "Escorro la pasta amb el colador."]
});

const L21 = mk({
  id: "l21", n: 21, title: "Compres: roba, ferreteria i electrònica", goal: "Comprar a una botiga de roba, a la ferreteria i d'aparells, i demanar canvis.",
  groups: [
    { title: "Roba i complements", words: [
      { ca: "la camisa", es: "la camisa", ex: "Em provo aquesta camisa." }, { ca: "el pantaló", es: "el pantalón", ex: "Aquest pantaló és massa llarg." }, { ca: "la jaqueta", es: "la chaqueta", ex: "Em poso la jaqueta." },
      { ca: "les sabates", es: "los zapatos", ex: "Aquestes sabates em van petites." }, { ca: "el cinturó", es: "el cinturón", ex: "Necessito un cinturó nou." }, { ca: "el mocador", es: "el pañuelo", ex: "Duc un mocador al coll." },
      { ca: "la talla", es: "la talla", ex: "Quina talla porta?" }, { ca: "el provador", es: "el probador", ex: "El provador és al fons." }, { ca: "les rebaixes", es: "las rebajas", ex: "Les rebaixes comencen demà." },
      { ca: "el descompte", es: "el descuento", ex: "Hi ha un descompte del vint per cent." }, { ca: "canviar", es: "cambiar", ex: "Puc canviar aquesta peça?" }, { ca: "el tiquet", es: "el tique", ex: "Guardi el tiquet, si us plau." }
    ] },
    { title: "Ferreteria i aparells", words: [
      { ca: "el martell", es: "el martillo", ex: "Em cal un martell." }, { ca: "el cargol", es: "el tornillo", ex: "Aquest cargol és massa llarg." }, { ca: "el tornavís", es: "el destornillador", ex: "Fes servir el tornavís." },
      { ca: "el clau", es: "el clavo", ex: "Clava el clau a la paret." }, { ca: "la bombeta", es: "la bombilla", ex: "He de canviar la bombeta." }, { ca: "el cable", es: "el cable", ex: "El cable és massa curt." },
      { ca: "el carregador", es: "el cargador", ex: "He perdut el carregador del mòbil." }, { ca: "la pantalla", es: "la pantalla", ex: "La pantalla s'ha trencat." }, { ca: "el teclat", es: "el teclado", ex: "El teclat no funciona." },
      { ca: "l'ordinador portàtil", es: "el portátil", ex: "He comprat un ordinador portàtil." }, { ca: "els auriculars", es: "los auriculares", ex: "Porto els auriculars al tren." }, { ca: "l'impressora", es: "la impresora", ex: "L'impressora no té tinta." }
    ] }
  ],
  tip: `<ul><li><b>Em va gran / petit</b> (talla): <i>Aquest abric em va gran.</i></li><li><b>Provar-se</b> una peça: <i>Em puc provar aquests pantalons?</i></li><li><b>Mòbil</b> és el telèfon portàtil; <b>ordinador portàtil</b> és el portátil.</li></ul>`,
  dictation: ["Em puc provar aquests pantalons?", "Quina talla porta?", "Les rebaixes comencen demà.", "Guardi el tiquet, si us plau.", "He perdut el carregador del mòbil.", "La pantalla de l'ordinador s'ha trencat."]
});

const L22 = mk({
  id: "l22", n: 22, title: "Cafeteria, restaurant i taula", goal: "Demanar al bar i al restaurant i posar la taula.",
  groups: [
    { title: "A la cafeteria", words: [
      { ca: "el cafè amb llet", es: "el café con leche", ex: "Un cafè amb llet, si us plau." }, { ca: "el tallat", es: "el cortado", ex: "Prenc un tallat al matí." }, { ca: "la infusió", es: "la infusión", ex: "Vull una infusió de menta." },
      { ca: "el suc", es: "el zumo", ex: "Prenc un suc de taronja." }, { ca: "la cervesa", es: "la cerveza", ex: "Una cervesa ben freda." }, { ca: "el refresc", es: "el refresco", ex: "Porti'm un refresc, si us plau." },
      { ca: "els glaçons", es: "los cubitos de hielo", ex: "Amb glaçons, si us plau." }, { ca: "el sucre", es: "el azúcar", ex: "Em passa el sucre?" }, { ca: "l'entrepà", es: "el bocadillo", ex: "Vull un entrepà de formatge." },
      { ca: "el croissant", es: "el cruasán", ex: "Esmorzo un croissant." }, { ca: "la barra", es: "la barra", ex: "Em prenc el cafè a la barra." }, { ca: "el compte", es: "la cuenta", ex: "El compte, si us plau." }
    ] },
    { title: "Al restaurant i la taula", words: [
      { ca: "el cambrer", es: "el camarero", ex: "El cambrer porta la carta." }, { ca: "la carta", es: "la carta", ex: "Em porta la carta, si us plau?" }, { ca: "el menú", es: "el menú", ex: "El menú del dia val deu euros." },
      { ca: "el primer plat", es: "el primer plato", ex: "De primer plat, una sopa." }, { ca: "el postre", es: "el postre", ex: "De postres, un flam." }, { ca: "la cullera", es: "la cuchara", ex: "Demano una cullera." },
      { ca: "el got", es: "el vaso", ex: "Un got d'aigua, si us plau." }, { ca: "el plat", es: "el plato", ex: "El plat és calent." }, { ca: "el tovalló", es: "la servilleta", ex: "Em falta un tovalló." },
      { ca: "la tovallola", es: "la toalla", ex: "La tovallola és al bany." }, { ca: "la propina", es: "la propina", ex: "Deixem una propina." }, { ca: "reservar", es: "reservar", ex: "Voldria reservar una taula." }
    ] }
  ],
  tip: `<ul><li><b>El tovalló</b> és per a la taula i <b>la tovallola</b> és per a eixugar-se; no els confonguis.</li><li><b>Voldria</b> + infinitiu és més cortès que <i>vull</i>: <i>Voldria reservar una taula per a quatre.</i></li><li><b>Porti'm / Em porta…?</b> per demanar al cambrer.</li></ul>`,
  dictation: ["Un cafè amb llet, si us plau.", "Voldria reservar una taula per a quatre.", "Em porta la carta, si us plau?", "De primer plat, una sopa.", "El compte, si us plau.", "Deixem una propina al cambrer."]
});

const L23 = mk({
  id: "l23", n: 23, title: "Fruites, verdures, carns, peix i pa", goal: "Anomenar els aliments del mercat i del supermercat i comprar-los.",
  groups: [
    { title: "Fruites i verdures", words: [
      { ca: "la poma", es: "la manzana", ex: "Mengem una poma." }, { ca: "la taronja", es: "la naranja", ex: "Prenc un suc de taronja." }, { ca: "el plàtan", es: "el plátano", ex: "El plàtan és madur." },
      { ca: "la maduixa", es: "la fresa", ex: "M'agraden les maduixes." }, { ca: "el raïm", es: "la uva", ex: "Comprem raïm blanc." }, { ca: "la síndria", es: "la sandía", ex: "A l'estiu mengem síndria." },
      { ca: "el tomàquet", es: "el tomate", ex: "Falten tomàquets per a l'amanida." }, { ca: "la patata", es: "la patata", ex: "Pelo les patates." }, { ca: "la ceba", es: "la cebolla", ex: "Ploro quan tallo ceba." },
      { ca: "l'all", es: "el ajo", ex: "Sofregeixo un all." }, { ca: "la pastanaga", es: "la zanahoria", ex: "Ratllo una pastanaga." }, { ca: "l'enciam", es: "la lechuga", ex: "L'enciam és fresc." }
    ] },
    { title: "Carn, peix i pa", words: [
      { ca: "el pollastre", es: "el pollo", ex: "El pollastre és al forn." }, { ca: "el vedell", es: "la ternera", ex: "Compro vedell per fer un guisat." }, { ca: "el porc", es: "el cerdo", ex: "No menjo porc." },
      { ca: "la botifarra", es: "la butifarra", ex: "Fem botifarra a la brasa." }, { ca: "el pernil", es: "el jamón", ex: "Un entrepà de pernil." }, { ca: "el llobarro", es: "la lubina", ex: "Cuino un llobarro al forn." },
      { ca: "el lluç", es: "la merluza", ex: "El lluç és blanc." }, { ca: "les gambes", es: "las gambas", ex: "Les gambes són cares." }, { ca: "el calamar", es: "el calamar", ex: "Fregeixo calamars." },
      { ca: "la barra de pa", es: "la barra de pan", ex: "Compro una barra de pa." }, { ca: "el pa integral", es: "el pan integral", ex: "Prefereixo el pa integral." }, { ca: "la pastisseria", es: "la pastelería", ex: "Comprem un pastís a la pastisseria." }
    ] }
  ],
  tip: `<ul><li><b>El peix</b> (animal viu i cuinat); <b>pescar</b> és capturar-lo.</li><li><b>Mig quilo</b>, <b>un quilo</b>, <b>cent grams</b>: <i>Em posa mig quilo de tomàquets?</i></li><li><b>La verdura</b> / <b>les verdures</b> i <b>la fruita</b> / <b>les fruites</b>.</li></ul>`,
  dictation: ["Em posa mig quilo de tomàquets?", "Mengem una poma després de dinar.", "A l'estiu mengem síndria.", "Compro una barra de pa a la fleca.", "El llobarro és al forn.", "Comprem un pastís a la pastisseria."]
});

const L24 = mk({
  id: "l24", n: 24, title: "Serveis públics, urgències i neteja", goal: "Fer gestions a l'ajuntament, a correus i a la comissaria, i saber què fer en una urgència.",
  groups: [
    { title: "Serveis públics", words: [
      { ca: "l'ajuntament", es: "el ayuntamiento", ex: "L'ajuntament obre a les nou." }, { ca: "correus", es: "correos", ex: "Vaig a correus a enviar un paquet." }, { ca: "la comissaria", es: "la comisaría", ex: "Vaig a la comissaria a denunciar el robatori." },
      { ca: "el jutjat", es: "el juzgado", ex: "El jutjat és al centre." }, { ca: "la biblioteca", es: "la biblioteca", ex: "A la biblioteca hi ha silenci." }, { ca: "la finestreta", es: "la ventanilla", ex: "Vagi a la finestreta quatre." },
      { ca: "el padró", es: "el padrón", ex: "Cal empadronar-se a l'ajuntament." }, { ca: "el certificat", es: "el certificado", ex: "Necessito un certificat de residència." }, { ca: "el tràmit", es: "el trámite", ex: "El tràmit es fa per internet." },
      { ca: "la cua", es: "la cola", ex: "Hi ha molta cua a correus." }, { ca: "la sol·licitud", es: "la solicitud", ex: "He presentat la sol·licitud." }, { ca: "demanar hora", es: "pedir cita", ex: "He de demanar hora al registre." }
    ] },
    { title: "Urgències i neteja", words: [
      { ca: "l'incendi", es: "el incendio", ex: "Hi ha un incendi al bosc." }, { ca: "la inundació", es: "la inundación", ex: "La inundació ha afectat el barri." }, { ca: "el robatori", es: "el robo", ex: "Han denunciat un robatori." },
      { ca: "l'ambulància", es: "la ambulancia", ex: "L'ambulància arriba aviat." }, { ca: "els bombers", es: "los bomberos", ex: "Els bombers apaguen el foc." }, { ca: "el telèfon d'emergències", es: "el teléfono de emergencias", ex: "Truquem al telèfon d'emergències." },
      { ca: "el lleixiu", es: "la lejía", ex: "Netejo el bany amb lleixiu." }, { ca: "l'escombra", es: "la escoba", ex: "Agafa l'escombra i escombra." }, { ca: "el recollidor", es: "el recogedor", ex: "Passa el recollidor." },
      { ca: "la baieta", es: "la bayeta", ex: "Passo la baieta per la taula." }, { ca: "la rentadora", es: "la lavadora", ex: "Poso la roba a la rentadora." }, { ca: "el detergent", es: "el detergente", ex: "Falta detergent per a la rentadora." }
    ] }
  ],
  tip: `<ul><li><b>Empadronar-se</b>: inscriure's al padró del municipi.</li><li><b>Denunciar</b> un robatori; <b>presentar</b> una sol·licitud; <b>fer cua</b>.</li><li>El telèfon d'emergències és el <b>112</b>.</li></ul>`,
  dictation: ["Vaig a correus a enviar un paquet.", "Cal empadronar-se a l'ajuntament.", "Necessito un certificat de residència.", "Truquem al telèfon d'emergències.", "Els bombers apaguen l'incendi.", "Poso la roba a la rentadora."]
});

const L25 = mk({
  id: "l25", n: 25, title: "Esports, colors i hores", goal: "Parlar d'esport, descriure colors i dir l'hora i els nombres.",
  groups: [
    { title: "Esports i colors", words: [
      { ca: "el futbol", es: "el fútbol", ex: "Juguem a futbol dissabte." }, { ca: "el bàsquet", es: "el baloncesto", ex: "El bàsquet és el meu esport." }, { ca: "la natació", es: "la natación", ex: "Faig natació dos cops per setmana." },
      { ca: "el ciclisme", es: "el ciclismo", ex: "El ciclisme és dur." }, { ca: "l'atletisme", es: "el atletismo", ex: "Practico atletisme al matí." }, { ca: "el partit", es: "el partido", ex: "El partit comença a les set." },
      { ca: "vermell", es: "rojo", ex: "Em poso la jaqueta vermella." }, { ca: "blau", es: "azul", ex: "El cel és blau." }, { ca: "verd", es: "verde", ex: "L'herba és verda." },
      { ca: "groc", es: "amarillo", ex: "La samarreta groga és bonica." }, { ca: "negre", es: "negro", ex: "Vaig vestit de negre." }, { ca: "gris", es: "gris", ex: "Avui el cel és gris." }
    ] },
    { title: "Hores i nombres", words: [
      { ca: "les tres en punt", es: "las tres en punto", ex: "Quedem a les tres en punt." }, { ca: "un quart de quatre", es: "las tres y cuarto", ex: "Surto a un quart de quatre." }, { ca: "dos quarts de quatre", es: "las tres y media", ex: "Dinem a dos quarts de quatre." },
      { ca: "tres quarts de quatre", es: "las cuatro menos cuarto", ex: "Arribo a tres quarts de quatre." }, { ca: "el migdia", es: "el mediodía", ex: "Dino a migdia." }, { ca: "el vespre", es: "la tarde-noche", ex: "Sopem al vespre." },
      { ca: "la matinada", es: "la madrugada", ex: "Em llevo de matinada." }, { ca: "vint", es: "veinte", ex: "Hi ha vint alumnes." }, { ca: "trenta", es: "treinta", ex: "Tinc trenta anys." },
      { ca: "cent", es: "cien", ex: "Costa cent euros." }, { ca: "mil", es: "mil", ex: "Hi havia mil persones." }, { ca: "la meitat", es: "la mitad", ex: "La meitat és per a tu." }
    ] }
  ],
  tip: `<ul><li>Les hores es compten per <b>quarts</b>: <i>un quart de cinc</i> = 4:15; <i>dos quarts de cinc</i> = 4:30; <i>tres quarts de cinc</i> = 4:45.</li><li>Colors: concorden en gènere i nombre (<i>una jaqueta vermella, uns pantalons blaus</i>).</li><li><b>A migdia</b> (12 h), <b>a la tarda</b>, <b>al vespre</b>, <b>a la nit</b>.</li></ul>`,
  dictation: ["Quedem a les tres en punt.", "Surto a un quart de quatre.", "Dinem a dos quarts de quatre.", "Tinc trenta anys.", "El partit comença a les set.", "Faig natació dos cops per setmana."]
});

const L26 = mk({
  id: "l26", n: 26, title: "Àpats, festes i frases d'ús corrent", goal: "Parlar dels àpats i de les festes i fer servir frases útils per al dia a dia.",
  groups: [
    { title: "Àpats i festes", words: [
      { ca: "l'esmorzar", es: "el desayuno", ex: "L'esmorzar és a les vuit." }, { ca: "el dinar", es: "la comida (mediodía)", ex: "El dinar és a les dues." }, { ca: "el berenar", es: "la merienda", ex: "Els nens fan el berenar." },
      { ca: "el sopar", es: "la cena", ex: "El sopar és a les nou." }, { ca: "Nadal", es: "Navidad", ex: "Per Nadal ens reunim." }, { ca: "Pasqua", es: "Pascua", ex: "A Pasqua mengem mona." },
      { ca: "el Carnaval", es: "el Carnaval", ex: "Al Carnaval ens disfressem." }, { ca: "Sant Joan", es: "San Juan", ex: "A Sant Joan fem foc." }, { ca: "la festa major", es: "la fiesta mayor", ex: "La festa major dura una setmana." },
      { ca: "el regal", es: "el regalo", ex: "Rebo un regal." }, { ca: "la disfressa", es: "el disfraz", ex: "Duc una disfressa." }, { ca: "celebrar", es: "celebrar", ex: "Volem celebrar el teu aniversari." }
    ] },
    { title: "Frases d'ús corrent", words: [
      { ca: "Bon dia", es: "Buenos días", ex: "Bon dia, com està?" }, { ca: "Bona tarda", es: "Buenas tardes", ex: "Bona tarda a tothom." }, { ca: "Perdoni", es: "Perdone", ex: "Perdoni, on és l'estació?" },
      { ca: "si us plau", es: "por favor", ex: "Un cafè, si us plau." }, { ca: "gràcies", es: "gracias", ex: "Moltes gràcies per tot." }, { ca: "de res", es: "de nada", ex: "Gràcies. — De res." },
      { ca: "No ho entenc", es: "No lo entiendo", ex: "No ho entenc. Ho pot repetir?" }, { ca: "més a poc a poc", es: "más despacio", ex: "Parli més a poc a poc, si us plau." }, { ca: "Fins demà", es: "Hasta mañana", ex: "Fins demà, que vagi bé." },
      { ca: "Quant val?", es: "¿Cuánto vale?", ex: "Quant val aquest llibre?" }, { ca: "Em pot ajudar?", es: "¿Me puede ayudar?", ex: "Em pot ajudar, si us plau?" }, { ca: "Quedem?", es: "¿Quedamos?", ex: "Quedem divendres a les vuit?" }
    ] }
  ],
  tip: `<ul><li><b>Si us plau</b> és la forma estàndard; <i>sisplau</i> és col·loquial (millor en escrit formal: <i>si us plau</i>).</li><li><b>Quedar</b> amb algú = fixar una cita; <b>quedar-se</b> = romandre.</li><li>Els àpats: <b>esmorzar</b>, <b>dinar</b>, <b>berenar</b>, <b>sopar</b> (també són verbs).</li></ul>`,
  dictation: ["L'esmorzar és a les vuit.", "Per Nadal ens reunim amb la família.", "Perdoni, on és l'estació?", "Parli més a poc a poc, si us plau.", "Quedem divendres a les vuit?", "Moltes gràcies per tot."]
});

export const VOCAB3: Basic[] = [L17, L18, L19, L20, L21, L22, L23, L24, L25, L26];
