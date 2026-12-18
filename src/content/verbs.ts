/**
 * Formes verbals: 10 lliçons graduades (present, perfet, imperfet, futur i condicional, imperatiu, subjuntiu, no personals, perífrasis,
 * formes pròpies de les Illes). Format com Fonaments. Gap: accepta la forma estàndard i la balear quan escau.
 */
import type { Basic } from "./basics";
import type { PracticeItem } from "./units";

const c = (q: string, options: string[], answer: string, e: string): PracticeItem => ({ type: "choice", q, options, answer, e });
const g = (q: string, answers: string[], e: string): PracticeItem => ({ type: "gap", q, answers, e });
const f = (q: string, answers: string[], e: string): PracticeItem => ({ type: "fix", q, answers, e });
const t = (q: string, answers: string[], e: string): PracticeItem => ({ type: "transform", q, answers, e });

const V1: Basic = {
  id: "v1", n: 1, title: "El present d'indicatiu: verbs regulars", goal: "Conjugar bé els verbs regulars en -ar, -re/-er i -ir, incloent els incoatius (serveixo) i els canvis ortogràfics (menjo → menges).",
  cards: [
    { title: "Quan s'usa", html: `<div class="when"><div class="lbl">S'usa quan</div><p>Accions d'ara i costums: <b>Parlo</b> amb la meva àvia. També veritats generals (<i>L'aigua bull a cent graus</i>) i plans propers (<i>Demà treballo</i>).</p><div class="lbl">En castellà</div><p class="tr">Hablo con mi abuela.</p></div>` },
    { title: "Les tres conjugacions", html: `<p>Mira l'infinitiu: l'acabament t'indica la conjugació.</p><table><tr><th></th><th>-ar</th><th>-re / -er</th><th>-ir</th></tr><tr><td>jo</td><td>parlo</td><td>perdo</td><td>dormo</td></tr><tr><td>tu</td><td>parles</td><td>perds</td><td>dorms</td></tr><tr><td>ell/ella</td><td>parla</td><td>perd</td><td>dorm</td></tr><tr><td>nosaltres</td><td>parlem</td><td>perdem</td><td>dormim</td></tr><tr><td>vosaltres</td><td>parleu</td><td>perdeu</td><td>dormiu</td></tr><tr><td>ells/elles</td><td>parlen</td><td>perden</td><td>dormen</td></tr></table><div class="tip"><b>Truc:</b> el <b>jo</b> és -o, el <b>nosaltres</b> és -em (-im als -ir) i el <b>vosaltres</b> és -eu (-iu als -ir). L'arrel no canvia en els regulars.</div>` },
    { title: "Els verbs incoatius en -ir", html: `<p>Molts verbs en <b>-ir</b> afegeixen <b>-eix-</b> a quatre persones (jo, tu, ell, ells): són <b>incoatius</b>.</p><table><tr><th></th><th>servir</th><th>preferir</th></tr><tr><td>jo</td><td>serv<b>eix</b>o</td><td>prefer<b>eix</b>o</td></tr><tr><td>tu</td><td>serv<b>eix</b>es</td><td>prefer<b>eix</b>es</td></tr><tr><td>ell</td><td>serv<b>eix</b></td><td>prefer<b>eix</b></td></tr><tr><td>nosaltres</td><td>servim</td><td>preferim</td></tr><tr><td>vosaltres</td><td>serviu</td><td>preferiu</td></tr><tr><td>ells</td><td>serv<b>eix</b>en</td><td>prefer<b>eix</b>en</td></tr></table><p>Incoatius freqüents: <i>servir, preferir, definir, repetir, construir, patir, obeir, finalitzar (no), llegir (llegeixo), partir (parteixo)</i>. No incoatius: <i>dormir, sentir, obrir, sortir, cosir</i>.</p>` },
    { title: "Canvis d'ortografia per mantenir el so", html: `<ul><li><b>menjar</b>: menjo, <b>menges</b>, menja, <b>mengem</b>, <b>mengeu</b>, mengen (j → g davant e).</li><li><b>pagar</b>: pago, <b>pagues</b>, paga, <b>paguem</b>, <b>pagueu</b>, paguen (g → gu davant e).</li><li><b>cercar</b>: cerco, <b>cerques</b>, cerca, <b>cerquem</b> (c → qu).</li><li><b>començar</b>: començo, <b>comences</b>, comença, <b>comencem</b> (ç → c davant e).</li></ul>` },
    { title: "Variants de les Illes", html: `<p>A les Illes Balears, la <b>1a persona del present</b> acostuma a anar <b>sense -o</b>: <i>jo cant, jo perd, jo dorm</i> (estàndard: <i>canto, perdo, dormo</i>). I els verbs en <b>-ar</b> fan <b>-am</b> a la 1a persona del plural a l'ús tradicional: <i>cantam</i>. Totes dues formes són vàlides a l'examen; l'important és ser <b>coherent</b> dins del text.</p>` },
    { title: "Errors típics", html: `<ul><li>❌ <s>tu parlas</s> → ✅ <b>tu parles</b> (-es, no -as)</li><li>❌ <s>nosaltres parlam</s> en un text formal estàndard → ✅ <b>parlem</b> (o parlam si ets coherent en balear)</li><li>❌ <s>jo servixo</s> → ✅ <b>serveixo</b> (l'incoatiu s'escriu -eix-)</li><li>❌ <s>jo mengo</s> → ✅ <b>menjo</b> (menjar: j davant a, o)</li></ul>` }
  ],
  vocab: [
    { ca: "parlar", es: "hablar" }, { ca: "menjar", es: "comer" }, { ca: "perdre", es: "perder" }, { ca: "dormir", es: "dormir" }, { ca: "servir", es: "servir" }, { ca: "preferir", es: "preferir" },
    { ca: "pagar", es: "pagar" }, { ca: "començar", es: "empezar" }, { ca: "cercar", es: "buscar" }, { ca: "llegir", es: "leer" }, { ca: "obrir", es: "abrir" }, { ca: "sentir", es: "sentir" }
  ],
  items: [
    c("Jo ___ català cada dia. (parlar)", ["parlo", "parla", "parlem"], "parlo", "1a persona: -o."),
    c("Tu ___ massa. (parlar)", ["parles", "parlas", "parla"], "parles", "2a persona: -es."),
    c("Ella ___ a casa. (menjar)", ["menja", "menge", "mengem"], "menja", "3a persona: -a."),
    c("Nosaltres ___ al migdia. (menjar)", ["mengem", "menjem", "mengam"], "mengem", "j → g davant e: mengem."),
    c("Vosaltres ___ el cotxe. (pagar)", ["pagueu", "pageu", "pagau"], "pagueu", "g → gu davant e: pagueu."),
    c("Jo ___ un llibre. (perdre)", ["perdo", "perdi", "perdu"], "perdo", "1a persona: -o."),
    c("Tu ___ les claus. (perdre)", ["perds", "perdes", "perdis"], "perds", "-re: tu perds."),
    c("Ell ___ molt. (dormir)", ["dorm", "dormeix", "dorma"], "dorm", "Dormir no és incoatiu."),
    c("Nosaltres ___ tard. (dormir)", ["dormim", "dormem", "dormam"], "dormim", "-ir: -im."),
    c("Jo ___ el cafè amb llet. (preferir)", ["prefereixo", "preferixo", "prefero"], "prefereixo", "Incoatiu: -eixo."),
    c("Ella ___ el menjar. (servir)", ["serveix", "servix", "serv"], "serveix", "Incoatiu: -eix."),
    c("Els cambrers ___ les taules. (servir)", ["serveixen", "servixen", "serven"], "serveixen", "Incoatiu: -eixen."),
    c("Nosaltres ___ el menjar. (servir)", ["servim", "serveixem", "serveim"], "servim", "Nosaltres no porta -eix-."),
    c("Vosaltres ___ el text. (llegir)", ["llegiu", "lligeu", "llegeixeu"], "llegiu", "Nosaltres/vosaltres: sense -eix-."),
    c("Jo ___ la porta. (obrir)", ["obro", "obreixo", "obri"], "obro", "Obrir no és incoatiu."),
    c("Quina frase és correcta?", ["Jo menjo a les dues.", "Jo mengo a les dues.", "Jo menjo a les dues tu."], "Jo menjo a les dues.", "menjo."),
    c("Quina frase és correcta?", ["Tu comences a les nou.", "Tu començes a les nou.", "Tu començas a les nou."], "Tu comences a les nou.", "ç → c davant e."),
    c("Quina frase és correcta?", ["Busquem un pis.", "Busqem un pis.", "Buscam un pis estàndard."], "Busquem un pis.", "c → qu davant e: busquem."),
    g("Jo ___ (parlar) català a casa.", ["parlo", "parl"], "Estàndard: parlo; balear: parl."),
    g("Tu ___ (menjar) fruita cada dia.", ["menges"], "menjar: menges."),
    g("Ell ___ (perdre) el temps.", ["perd"], "-re: 3a persona sense terminació."),
    g("Nosaltres ___ (dormir) vuit hores.", ["dormim"], "-ir: dormim."),
    g("Vosaltres ___ (pagar) amb targeta.", ["pagueu"], "g → gu davant e."),
    g("Ells ___ (preferir) l'estiu.", ["prefereixen"], "Incoatiu: -eixen."),
    g("Jo ___ (servir) el cafè.", ["serveixo"], "Incoatiu: serveixo."),
    f("Corregeix: «Tu parlas massa ràpid.»", ["parles"], "-es."),
    f("Corregeix: «Jo servixo el cafè.»", ["serveixo"], "-eix-."),
    f("Corregeix: «Jo mengo a les dues.»", ["menjo"], "menjar: menjo."),
    f("Corregeix: «Nosaltres llegeixem molt.»", ["llegim"], "Nosaltres: sense -eix-."),
    t("Passa al plural: «Ella parla català.»", ["Elles parlen català"], "Elles parlen."),
    t("Passa a nosaltres: «Jo perdo les claus.»", ["Nosaltres perdem les claus"], "Perdem."),
    t("Passa a tu: «Ell dorm poc.»", ["Tu dorms poc"], "Dorms.")
  ],
  dictation: ["Jo parlo català cada dia.", "Tu menges fruita al matí.", "Nosaltres dormim vuit hores.", "Ella prefereix el cafè amb llet.", "Els cambrers serveixen les taules.", "Vosaltres pagueu amb targeta."]
};

const V2: Basic = {
  id: "v2", n: 2, title: "El present d'indicatiu: verbs irregulars", goal: "Conjugar sense dubtar els 16 verbs irregulars més freqüents.",
  cards: [
    { title: "Quan s'usa", html: `<div class="when"><div class="lbl">S'usa quan</div><p>Els verbs més freqüents, per dir qui ets i què tens o fas: <b>Sóc</b> mestra. <b>Tinc</b> dos germans. <b>Vaig</b> a la feina en bus.</p><div class="lbl">En castellà</div><p class="tr">Soy maestra. Tengo dos hermanos. Voy al trabajo en autobús.</p></div>` },
    { title: "Els quatre grans: ser, estar, anar, fer", html: `<table><tr><th></th><th>ser</th><th>estar</th><th>anar</th><th>fer</th></tr><tr><td>jo</td><td>sóc</td><td>estic</td><td>vaig</td><td>faig</td></tr><tr><td>tu</td><td>ets</td><td>estàs</td><td>vas</td><td>fas</td></tr><tr><td>ell</td><td>és</td><td>està</td><td>va</td><td>fa</td></tr><tr><td>nosaltres</td><td>som</td><td>estem</td><td>anem</td><td>fem</td></tr><tr><td>vosaltres</td><td>sou</td><td>esteu</td><td>aneu</td><td>feu</td></tr><tr><td>ells</td><td>són</td><td>estan</td><td>van</td><td>fan</td></tr></table>` },
    { title: "Tenir, venir, dir, veure", html: `<table><tr><th></th><th>tenir</th><th>venir</th><th>dir</th><th>veure</th></tr><tr><td>jo</td><td>tinc</td><td>vinc</td><td>dic</td><td>veig</td></tr><tr><td>tu</td><td>tens</td><td>véns</td><td>dius</td><td>veus</td></tr><tr><td>ell</td><td>té</td><td>ve</td><td>diu</td><td>veu</td></tr><tr><td>nosaltres</td><td>tenim</td><td>venim</td><td>diem</td><td>veiem</td></tr><tr><td>vosaltres</td><td>teniu</td><td>veniu</td><td>dieu</td><td>veieu</td></tr><tr><td>ells</td><td>tenen</td><td>vénen</td><td>diuen</td><td>veuen</td></tr></table>` },
    { title: "Poder, voler, saber, haver", html: `<table><tr><th></th><th>poder</th><th>voler</th><th>saber</th><th>haver</th></tr><tr><td>jo</td><td>puc</td><td>vull</td><td>sé</td><td>he</td></tr><tr><td>tu</td><td>pots</td><td>vols</td><td>saps</td><td>has</td></tr><tr><td>ell</td><td>pot</td><td>vol</td><td>sap</td><td>ha</td></tr><tr><td>nosaltres</td><td>podem</td><td>volem</td><td>sabem</td><td>hem</td></tr><tr><td>vosaltres</td><td>podeu</td><td>voleu</td><td>sabeu</td><td>heu</td></tr><tr><td>ells</td><td>poden</td><td>volen</td><td>saben</td><td>han</td></tr></table>` },
    { title: "Beure, viure, escriure, conèixer", html: `<table><tr><th></th><th>beure</th><th>viure</th><th>escriure</th><th>conèixer</th></tr><tr><td>jo</td><td>bec</td><td>visc</td><td>escric</td><td>conec</td></tr><tr><td>tu</td><td>beus</td><td>vius</td><td>escrius</td><td>coneixes</td></tr><tr><td>ell</td><td>beu</td><td>viu</td><td>escriu</td><td>coneix</td></tr><tr><td>nosaltres</td><td>bevem</td><td>vivim</td><td>escrivim</td><td>coneixem</td></tr><tr><td>vosaltres</td><td>beveu</td><td>viviu</td><td>escriviu</td><td>coneixeu</td></tr><tr><td>ells</td><td>beuen</td><td>viuen</td><td>escriuen</td><td>coneixen</td></tr></table>` },
    { title: "Pistes per recordar la 1a persona", html: `<ul><li>Acaben en <b>-c</b>: <i>tinc, vinc, dic, puc, bec, visc, escric, conec</i></li><li>Acaben en <b>-g</b>: <i>vaig, faig, veig</i></li><li>Acaben en <b>-ull</b>: <i>vull</i></li><li>Les altres: <i>sóc, estic, sé, he</i></li></ul><p>A les Illes, per exemple, es pot dir <i>jo som</i> (sóc), <i>jo tenc</i> (tinc), <i>jo cant</i> (canto). Són formes pròpies, vàlides si ets coherent.</p>` }
  ],
  vocab: [
    { ca: "ser", es: "ser" }, { ca: "estar", es: "estar" }, { ca: "anar", es: "ir" }, { ca: "fer", es: "hacer" }, { ca: "tenir", es: "tener" }, { ca: "venir", es: "venir" },
    { ca: "dir", es: "decir" }, { ca: "veure", es: "ver" }, { ca: "poder", es: "poder" }, { ca: "voler", es: "querer" }, { ca: "saber", es: "saber" }, { ca: "viure", es: "vivir" }
  ],
  items: [
    c("Jo ___ professora. (ser)", ["sóc", "som", "sec"], "sóc", "Estàndard: sóc (balear: som)."),
    c("Tu ___ molt amable. (ser)", ["ets", "és", "eres"], "ets", "tu ets."),
    c("Nosaltres ___ amics. (ser)", ["som", "sóm", "sem"], "som", "som."),
    c("Vosaltres ___ del mateix poble. (ser)", ["sou", "són", "sau"], "sou", "sou."),
    c("Jo ___ cansat. (estar)", ["estic", "estoc", "estó"], "estic", "estic."),
    c("Ell ___ a casa. (estar)", ["està", "esta", "está"], "està", "està."),
    c("Jo ___ al mercat. (anar)", ["vaig", "vago", "vag"], "vaig", "vaig."),
    c("Ells ___ a classe. (anar)", ["van", "vam", "vàn"], "van", "van."),
    c("Jo ___ els deures. (fer)", ["faig", "fac", "fago"], "faig", "faig."),
    c("Tu ___ massa soroll. (fer)", ["fas", "fa", "fes"], "fas", "fas."),
    c("Jo ___ una germana. (tenir)", ["tinc", "tenc", "tengo"], "tinc", "tinc (balear: tenc)."),
    c("Tu ___ raó. (tenir)", ["tens", "tinc", "tés"], "tens", "tens."),
    c("Jo ___ de Palma. (venir)", ["vinc", "venc", "vengo"], "vinc", "vinc."),
    c("Tu ___ amb mi? (venir)", ["véns", "vens", "venes"], "véns", "véns, amb accent."),
    c("Jo ___ la veritat. (dir)", ["dic", "dig", "dico"], "dic", "dic."),
    c("Ells ___ que sí. (dir)", ["diuen", "diun", "dien"], "diuen", "diuen."),
    c("Jo ___ la tele. (veure)", ["veig", "veo", "veg"], "veig", "veig."),
    c("Nosaltres ___ un cotxe. (veure)", ["veiem", "veem", "veuem"], "veiem", "veiem."),
    c("Jo ___ ajudar-te. (poder)", ["puc", "pugui", "poc"], "puc", "puc."),
    c("Tu ___ venir? (poder)", ["pots", "pot", "puts"], "pots", "pots."),
    c("Jo ___ aprovar. (voler)", ["vull", "vuic", "vol"], "vull", "vull."),
    c("Jo ___ la resposta. (saber)", ["sé", "se", "sap"], "sé", "sé."),
    c("Jo ___ un cafè. (beure)", ["bec", "beuc", "beu"], "bec", "bec."),
    c("Jo ___ a Eivissa. (viure)", ["visc", "vivo", "viu"], "visc", "visc."),
    c("Jo ___ cartes. (escriure)", ["escric", "escrivo", "escriu"], "escric", "escric."),
    g("Jo ___ (ser) mestre.", ["sóc", "som"], "sóc / som (balear)."),
    g("Tu ___ (anar) a Maó?", ["vas"], "vas."),
    g("Ella ___ (fer) els exàmens.", ["fa"], "fa."),
    g("Nosaltres ___ (tenir) sort.", ["tenim"], "tenim."),
    g("Vosaltres ___ (venir) demà?", ["veniu"], "veniu."),
    g("Ells ___ (veure) la tele.", ["veuen"], "veuen."),
    g("Jo no ___ (poder) venir.", ["puc"], "puc."),
    f("Corregeix: «Jo estoc cansat.»", ["estic"], "estic."),
    f("Corregeix: «Tu vens amb mi?»", ["véns"], "véns amb accent."),
    f("Corregeix: «Jo fac els deures.»", ["faig"], "faig."),
    t("Passa a nosaltres: «Jo tinc un gat.»", ["Nosaltres tenim un gat"], "tenim.")
  ],
  dictation: ["Jo sóc professora i visc a Eivissa.", "Tu vas a classe cada dia.", "Nosaltres tenim un gat i un gos.", "Ells veuen la tele al vespre.", "No puc venir, però sé que vindràs.", "Jo faig els deures i ella escriu cartes."]
};

const V3: Basic = {
  id: "v3", n: 3, title: "El perfet i els participis", goal: "Formar el perfet (he parlat), conèixer els participis irregulars i distingir el perfet del passat perifràstic.",
  cards: [
    { title: "Quan s'usa", html: `<div class="when"><div class="lbl">S'usa quan</div><p>Accions acabades que tenen relació amb ara o experiències: <b>He esmorzat</b> tard. Per al passat concret, també és habitual el perfet perifràstic (<i>vaig parlar</i>).</p><div class="lbl">En castellà</div><p class="tr">Hoy he desayunado tarde.</p></div>` },
    { title: "Com es forma", html: `<p><b>Perfet = haver (present) + participi.</b></p><table><tr><th></th><th>haver</th><th>parlar</th><th>perdre</th><th>dormir</th></tr><tr><td>jo</td><td>he</td><td>parlat</td><td>perdut</td><td>dormit</td></tr><tr><td>tu</td><td>has</td><td>parlat</td><td>perdut</td><td>dormit</td></tr><tr><td>ell</td><td>ha</td><td>parlat</td><td>perdut</td><td>dormit</td></tr><tr><td>nosaltres</td><td>hem</td><td>parlat</td><td>perdut</td><td>dormit</td></tr><tr><td>vosaltres</td><td>heu</td><td>parlat</td><td>perdut</td><td>dormit</td></tr><tr><td>ells</td><td>han</td><td>parlat</td><td>perdut</td><td>dormit</td></tr></table><p>Participi regular: <b>-ar → -at</b>, <b>-re/-er → -ut</b>, <b>-ir → -it</b>.</p>` },
    { title: "Participis irregulars que cal saber", html: `<table><tr><th>Infinitiu</th><th>Participi</th><th>Infinitiu</th><th>Participi</th></tr><tr><td>fer</td><td>fet</td><td>dir</td><td>dit</td></tr><tr><td>veure</td><td>vist</td><td>escriure</td><td>escrit</td></tr><tr><td>obrir</td><td>obert</td><td>cobrir</td><td>cobert</td></tr><tr><td>morir</td><td>mort</td><td>prendre</td><td>pres</td></tr><tr><td>aprendre</td><td>après</td><td>comprendre</td><td>comprès</td></tr><tr><td>ser / estar</td><td>estat</td><td>haver</td><td>hagut</td></tr></table><p>Tots els altres derivats segueixen el model: <i>desfer → desfet, satisfer → satisfet, descriure → descrit</i>.</p>` },
    { title: "Perfet o passat perifràstic?", html: `<table><tr><th>Perfet (he cantat)</th><th>Passat perifràstic (vaig cantar)</th></tr><tr><td>Acció recent o connectada amb ara: <i>Aquest matí <b>he parlat</b> amb la directora.</i></td><td>Acció acabada en un moment tancat: <i>Ahir <b>vaig parlar</b> amb ella.</i></td></tr><tr><td>Experiència fins ara: <i>Mai no <b>he anat</b> a Roma.</i></td><td>Fet històric o narració: <i>El 1936 <b>va començar</b> la guerra.</i></td></tr></table><div class="tip">A les Illes, el perfet i el passat perifràstic són habituals en l'ús oral. En un text escrit, tria segons el temps que has marcat (avui, aquesta setmana → perfet; ahir, l'any passat → perifràstic).</div>` },
    { title: "La concordança del participi", html: `<p>El participi del perfet <b>no varia</b> en general: <i>Ella ha parlat. Elles han parlat.</i></p><p>Però amb un <b>pronom de complement directe de 3a persona</b>, concorda en gènere i nombre: <i>He vist la Marta → <b>l'he vista</b>. He escrit les cartes → <b>les he escrites</b>.</i></p>` },
    { title: "Errors típics", html: `<ul><li>❌ <s>He fet els deures ahir</s> → ✅ <b>Vaig fer els deures ahir.</b></li><li>❌ <s>He dit que sí</s> (si és ahir) → ✅ <b>Vaig dir que sí.</b></li><li>❌ <s>He volgut sortir</s> → ✅ <b>He volgut sortir</b> (correcte: volgut)</li><li>❌ <s>Ha vingut tard ahir</s> → ✅ <b>Va venir tard ahir.</b></li></ul>` }
  ],
  vocab: [
    { ca: "he parlat", es: "he hablado" }, { ca: "has perdut", es: "has perdido" }, { ca: "ha dormit", es: "ha dormido" }, { ca: "hem fet", es: "hemos hecho" }, { ca: "heu dit", es: "habéis dicho" }, { ca: "han vist", es: "han visto" },
    { ca: "he escrit", es: "he escrito" }, { ca: "ha obert", es: "ha abierto" }, { ca: "ha mort", es: "ha muerto" }, { ca: "he après", es: "he aprendido" }, { ca: "hem pres", es: "hemos tomado" }, { ca: "ha estat", es: "ha estado" }
  ],
  items: [
    c("Participi de «parlar»:", ["parlat", "parlut", "parlit"], "parlat", "-ar → -at."),
    c("Participi de «perdre»:", ["perdut", "perdat", "perdit"], "perdut", "-re → -ut."),
    c("Participi de «dormir»:", ["dormit", "dormut", "dormat"], "dormit", "-ir → -it."),
    c("Participi de «fer»:", ["fet", "fat", "fagut"], "fet", "fet."),
    c("Participi de «dir»:", ["dit", "dist", "dirt"], "dit", "dit."),
    c("Participi de «veure»:", ["vist", "vegut", "veut"], "vist", "vist."),
    c("Participi de «escriure»:", ["escrit", "escriut", "escrivit"], "escrit", "escrit."),
    c("Participi de «obrir»:", ["obert", "obrit", "obrert"], "obert", "obert."),
    c("Participi de «aprendre»:", ["après", "aprés", "aprenut"], "après", "après (accent greu)."),
    c("Participi de «prendre»:", ["pres", "prés", "prenut"], "pres", "pres."),
    c("Participi de «estar»:", ["estat", "estàt", "estit"], "estat", "estat."),
    c("Participi de «morir»:", ["mort", "morit", "murt"], "mort", "mort."),
    c("Quina frase és correcta?", ["Aquest matí he parlat amb la directora.", "Aquest matí vaig parlat amb la directora.", "Aquest matí he parlar amb la directora."], "Aquest matí he parlat amb la directora.", "Perfet: he + participi."),
    c("Quina frase és correcta?", ["Ahir vaig anar al cinema.", "Ahir he anat al cinema.", "Ahir vaig anat al cinema."], "Ahir vaig anar al cinema.", "Ahir = temps acabat: vaig + infinitiu."),
    c("Quina frase és correcta?", ["Mai no he anat a Roma.", "Mai no vaig anat a Roma.", "Mai no he anar a Roma."], "Mai no he anat a Roma.", "Experiència fins ara: perfet."),
    c("Les cartes? Les he ___.", ["escrites", "escrit", "escriutes"], "escrites", "El participi concorda amb «les»."),
    c("Has vist la Marta? Sí, ___ vista.", ["l'he", "la he", "li he"], "l'he", "Davant de h- s'apostrofa; el participi concorda: l'he vista."),
    c("Quin auxiliar fa servir el perfet en català?", ["haver", "ser", "estar"], "haver", "Sempre haver: he anat, no sóc anat."),
    g("Aquest matí ___ (haver) llegit el diari.", ["he"], "he."),
    g("Tu ___ (haver) menjat?", ["has"], "has."),
    g("Nosaltres ___ (haver) acabat.", ["hem"], "hem."),
    g("Vosaltres ___ (haver) vist la pel·lícula?", ["heu"], "heu."),
    g("Ells ___ (haver) arribat tard.", ["han"], "han."),
    g("Hem ___ (fer) els deures.", ["fet"], "fet."),
    g("He ___ (escriure) una carta.", ["escrit"], "escrit."),
    g("Has ___ (veure) el partit?", ["vist"], "vist."),
    f("Corregeix: «He vingut ahir a les vuit.»", ["vaig venir"], "Ahir → passat perifràstic."),
    f("Corregeix: «Ha fagut els deures.»", ["fet"], "fet."),
    f("Corregeix: «He escriut una carta.»", ["escrit"], "escrit."),
    f("Corregeix: «He aprenut molt aquest any.»", ["après"], "après."),
    t("Passa al perfet: «Parlo amb ella.»", ["He parlat amb ella"], "he + participi."),
    t("Passa al perfet: «Ells fan els deures.»", ["Ells han fet els deures"], "han + fet.")
  ],
  dictation: ["Aquest matí he parlat amb la directora.", "Ahir vaig anar al cinema.", "Mai no he anat a Roma.", "Les cartes? Les he escrites.", "Hem fet els deures i hem après molt.", "Han vist la pel·lícula."]
};

const V4: Basic = {
  id: "v4", n: 4, title: "L'imperfet i el plusquamperfet", goal: "Parlar del passat: costums, descripcions i accions anteriors a un altre moment del passat.",
  cards: [
    { title: "Quan s'usa", html: `<div class="when"><div class="lbl">S'usa quan</div><p>L'imperfet és per a costums i descripcions del passat; el plusquamperfet, per a una acció anterior a una altra: <b>Vivia</b> a Madrid. Quan vaig arribar, ja <b>havien marxat</b>.</p><div class="lbl">En castellà</div><p class="tr">Vivía en Madrid. Cuando llegué, ya se habían ido.</p></div>` },
    { title: "Les formes de l'imperfet", html: `<table><tr><th></th><th>-ar (parlar)</th><th>-re/-er (perdre)</th><th>-ir (dormir)</th></tr><tr><td>jo</td><td>parlava</td><td>perdia</td><td>dormia</td></tr><tr><td>tu</td><td>parlaves</td><td>perdies</td><td>dormies</td></tr><tr><td>ell</td><td>parlava</td><td>perdia</td><td>dormia</td></tr><tr><td>nosaltres</td><td>parl<b>à</b>vem</td><td>perd<b>í</b>em</td><td>dorm<b>í</b>em</td></tr><tr><td>vosaltres</td><td>parl<b>à</b>veu</td><td>perd<b>í</b>eu</td><td>dorm<b>í</b>eu</td></tr><tr><td>ells</td><td>parlaven</td><td>perdien</td><td>dormien</td></tr></table><div class="tip">Els accents de «nosaltres» i «vosaltres» venen de les regles: <b>parlàvem</b> és esdrúixola, <b>perdíem</b> porta í.</div>` },
    { title: "Imperfets irregulars", html: `<table><tr><th></th><th>ser</th><th>anar</th><th>fer</th><th>dir</th><th>veure</th><th>tenir</th></tr><tr><td>jo</td><td>era</td><td>anava</td><td>feia</td><td>deia</td><td>veia</td><td>tenia</td></tr><tr><td>tu</td><td>eres</td><td>anaves</td><td>feies</td><td>deies</td><td>veies</td><td>tenies</td></tr><tr><td>ell</td><td>era</td><td>anava</td><td>feia</td><td>deia</td><td>veia</td><td>tenia</td></tr><tr><td>nosaltres</td><td>érem</td><td>anàvem</td><td>fèiem</td><td>dèiem</td><td>vèiem</td><td>teníem</td></tr><tr><td>vosaltres</td><td>éreu</td><td>anàveu</td><td>fèieu</td><td>dèieu</td><td>vèieu</td><td>teníeu</td></tr><tr><td>ells</td><td>eren</td><td>anaven</td><td>feien</td><td>deien</td><td>veien</td><td>tenien</td></tr></table>` },
    { title: "Quan fem servir l'imperfet", html: `<ul><li><b>Costum</b> al passat: <i>Quan era petit, <b>anava</b> a la platja cada dia.</i></li><li><b>Descripció</b>: <i>La casa <b>era</b> gran i <b>tenia</b> un jardí.</i></li><li><b>Acció en curs</b> quan passa una altra: <i><b>Dormia</b> quan van trucar.</i></li><li><b>Cortesia</b>: <i><b>Volia</b> demanar-li un favor.</i></li></ul><p>Contrast: <i>Ahir <b>vaig anar</b> a la platja</i> (acció tancada) vs <i>Cada dia <b>anava</b> a la platja</i> (habitual).</p>` },
    { title: "El plusquamperfet", html: `<p><b>havia + participi</b>: acció <b>anterior</b> a una altra del passat.</p><table><tr><th>jo havia parlat</th><th>nosaltres havíem parlat</th></tr><tr><td>tu havies parlat</td><td>vosaltres havíeu parlat</td></tr><tr><td>ell havia parlat</td><td>ells havien parlat</td></tr></table><p><i>Quan vaig arribar, ja <b>havien marxat</b>.</i> · <i>No <b>havia estudiat</b>, i vaig suspendre.</i></p>` },
    { title: "Errors típics", html: `<ul><li>❌ <s>Quan era petit, vaig anar cada dia a la platja</s> → ✅ <b>anava</b> (costum).</li><li>❌ <s>Parlavem</s> → ✅ <b>parlàvem</b> (accent).</li><li>❌ <s>Tenía</s> → ✅ <b>tenia</b> (sense accent: plana en vocal).</li><li>❌ <s>Eram</s> → ✅ <b>érem</b>.</li></ul>` }
  ],
  vocab: [
    { ca: "parlava", es: "hablaba" }, { ca: "perdia", es: "perdía" }, { ca: "dormia", es: "dormía" }, { ca: "era", es: "era" }, { ca: "anava", es: "iba" }, { ca: "feia", es: "hacía" },
    { ca: "deia", es: "decía" }, { ca: "veia", es: "veía" }, { ca: "tenia", es: "tenía" }, { ca: "havia parlat", es: "había hablado" }, { ca: "ja havien marxat", es: "ya se habían ido" }, { ca: "quan era petit", es: "cuando era pequeño" }
  ],
  items: [
    c("Jo ___ molt de petit. (parlar)", ["parlava", "parlàvem", "parlaré"], "parlava", "Imperfet 1a persona."),
    c("Tu ___ cada dia. (córrer)", ["corries", "corres", "corregueres"], "corries", "-re/-er: -ies."),
    c("Nosaltres ___ a la platja. (anar)", ["anàvem", "anavem", "anaven"], "anàvem", "Accent: esdrúixola."),
    c("Vosaltres ___ tard. (dormir)", ["dormíeu", "dormiu", "dormiveu"], "dormíeu", "-íeu."),
    c("Ells ___ al cinema. (anar)", ["anaven", "anàven", "anavan"], "anaven", "-aven."),
    c("Quan ___ petit, vivia aquí. (ser)", ["era", "sóc", "fui"], "era", "era."),
    c("Nosaltres ___ amics. (ser)", ["érem", "erem", "éram"], "érem", "érem."),
    c("Ell ___ (fer) els deures cada dia.", ["feia", "fèia", "faïa"], "feia", "feia."),
    c("Nosaltres ___ (veure) la tele.", ["vèiem", "veiem", "veíem"], "vèiem", "vèiem."),
    c("Jo ___ (dir) sempre la veritat.", ["deia", "dia", "dixia"], "deia", "deia."),
    c("Quan era petit, ___ a la platja cada dia.", ["anava", "vaig anar", "he anat"], "anava", "Costum: imperfet."),
    c("La casa ___ gran i lluminosa.", ["era", "va ser", "ha estat"], "era", "Descripció: imperfet."),
    c("___ quan van trucar. (jo dormir)", ["Dormia", "Vaig dormir", "He dormit"], "Dormia", "Acció en curs."),
    c("Ahir ___ a la platja. (anar)", ["vaig anar", "anava", "havia anat"], "vaig anar", "Acció tancada."),
    c("Quan vaig arribar, ja ___ marxat.", ["havien", "han", "van"], "havien", "havien marxat."),
    c("Jo no ___ estudiat i vaig suspendre.", ["havia", "he", "vaig"], "havia", "havia estudiat."),
    c("Quina frase és correcta?", ["Parlàvem català a casa.", "Parlavem català a casa.", "Parlàvam català a casa."], "Parlàvem català a casa.", "Accent a parlàvem."),
    c("Quina frase és correcta?", ["Teníem un gat.", "Tenien un gat (nosaltres).", "Tenim un gat (abans)."], "Teníem un gat.", "teníem."),
    g("Quan era petit, ___ (anar) a l'escola a peu.", ["anava"], "anava."),
    g("Tu ___ (tenir) un gos, oi?", ["tenies"], "tenies."),
    g("Nosaltres ___ (viure) a Palma.", ["vivíem"], "vivíem."),
    g("Ells ___ (veure) la tele cada nit.", ["veien"], "veien."),
    g("Jo ___ (haver) menjat abans.", ["havia"], "havia."),
    g("Quan vam arribar, ells ja ___ (haver) sopat.", ["havien"], "havien."),
    f("Corregeix: «Parlavem molt de petits.»", ["parlàvem"], "Accent."),
    f("Corregeix: «Quan era petit vaig anar cada dia a la platja.»", ["anava"], "Costum: imperfet."),
    f("Corregeix: «Eram molt amics.»", ["érem"], "érem."),
    f("Corregeix: «Tenía un cotxe vell.»", ["tenia"], "Sense accent."),
    t("Passa a l'imperfet: «Visc a Eivissa.»", ["Vivia a Eivissa"], "vivia."),
    t("Passa a l'imperfet: «Nosaltres anem a la platja.»", ["Nosaltres anàvem a la platja"], "anàvem.")
  ],
  dictation: ["Quan era petit, anava a la platja cada dia.", "Parlàvem català a casa.", "La casa era gran i tenia un jardí.", "Dormia quan van trucar.", "Quan vaig arribar, ja havien marxat.", "No havia estudiat, i vaig suspendre."]
};

const V5: Basic = {
  id: "v5", n: 5, title: "El futur i el condicional", goal: "Formar el futur (parlaré) i el condicional (parlaria) i usar-los per a plans, hipòtesis i cortesia.",
  cards: [
    { title: "Quan s'usa", html: `<div class="when"><div class="lbl">S'usa quan</div><p>El futur serveix per a plans i prediccions; el condicional, per a hipòtesis i cortesia: Demà <b>plourà</b>. <b>Voldria</b> un cafè.</p><div class="lbl">En castellà</div><p class="tr">Mañana lloverá. Querría un café.</p></div>` },
    { title: "Es formen amb l'infinitiu", html: `<p>Futur = <b>infinitiu + -é, -às, -à, -em, -eu, -an</b>. Condicional = <b>infinitiu + -ia, -ies, -ia, -íem, -íeu, -ien</b>.</p><table><tr><th></th><th>futur (parlar)</th><th>condicional (parlar)</th></tr><tr><td>jo</td><td>parlaré</td><td>parlaria</td></tr><tr><td>tu</td><td>parlaràs</td><td>parlaries</td></tr><tr><td>ell</td><td>parlarà</td><td>parlaria</td></tr><tr><td>nosaltres</td><td>parlarem</td><td>parlaríem</td></tr><tr><td>vosaltres</td><td>parlareu</td><td>parlaríeu</td></tr><tr><td>ells</td><td>parlaran</td><td>parlarien</td></tr></table><p>Els verbs en -re perden la -e: <i>perdre → perdré, perdria</i>. Els -ir no porten dièresi: <i>dormiré, dormiria</i>.</p>` },
    { title: "Arrels irregulars (futur i condicional)", html: `<table><tr><th>Infinitiu</th><th>Arrel</th><th>Futur (jo)</th><th>Condicional (jo)</th></tr><tr><td>tenir</td><td>tindr-</td><td>tindré</td><td>tindria</td></tr><tr><td>venir</td><td>vindr-</td><td>vindré</td><td>vindria</td></tr><tr><td>poder</td><td>podr-</td><td>podré</td><td>podria</td></tr><tr><td>voler</td><td>voldr-</td><td>voldré</td><td>voldria</td></tr><tr><td>saber</td><td>sabr-</td><td>sabré</td><td>sabria</td></tr><tr><td>haver</td><td>haur-</td><td>hauré</td><td>hauria</td></tr><tr><td>fer</td><td>far-</td><td>faré</td><td>faria</td></tr><tr><td>dir</td><td>dir-</td><td>diré</td><td>diria</td></tr><tr><td>anar</td><td>ir-</td><td>iré</td><td>iria</td></tr><tr><td>valer</td><td>valdr-</td><td>valdré</td><td>valdria</td></tr></table><p>Els dos temps comparteixen arrel: si saps el futur, saps el condicional.</p>` },
    { title: "Usos del futur", html: `<ul><li><b>Plans</b>: <i>Demà <b>començaré</b> el curs.</i></li><li><b>Conjectura</b> sobre el present: <i>Ara <b>serà</b> a casa.</i></li><li><b>Promesa o ordre suau</b>: <i>Tu <b>vindràs</b> amb mi.</i></li></ul><div class="tip">Al català es diu més sovint <b>anar a + infinitiu</b> en l'oral. «Vaig a fer» no és correcte (és un calc del castellà): al passat és «vaig fer» i al futur «aniré a fer» o «faré».</div>` },
    { title: "Usos del condicional", html: `<ul><li><b>Cortesia</b>: <i><b>Voldria</b> un cafè. <b>Podria</b> repetir-ho?</i></li><li><b>Hipòtesi</b>: <i>Si tingués diners, <b>viatjaria</b>.</i></li><li><b>Consell</b>: <i><b>Hauries de</b> descansar.</i></li><li><b>Futur des del passat</b>: <i>Va dir que <b>vindria</b> demà.</i></li></ul><p>Compte: <i>Si <b>tindré</b> temps</i> és incorrecte. Després de «si» no va futur ni condicional: <i>Si <b>tinc</b> temps, vindré</i>; <i>Si <b>tingués</b> temps, vindria</i>.</p>` },
    { title: "Errors típics", html: `<ul><li>❌ <s>tindré que</s> → ✅ <b>hauré de</b> / <b>he de</b></li><li>❌ <s>Si vindràs, t'ho diré</s> → ✅ <b>Si véns</b>, t'ho diré.</li><li>❌ <s>Si tindria diners, viatjaria</s> → ✅ <b>Si tingués</b> diners, viatjaria.</li><li>❌ <s>Podras</s> → ✅ <b>podràs</b> (aguda acabada en -s: accent)</li></ul>` }
  ],
  vocab: [
    { ca: "parlaré", es: "hablaré" }, { ca: "tindré", es: "tendré" }, { ca: "vindré", es: "vendré" }, { ca: "podré", es: "podré" }, { ca: "faré", es: "haré" }, { ca: "diré", es: "diré" },
    { ca: "iré", es: "iré" }, { ca: "voldria", es: "querría" }, { ca: "podria", es: "podría" }, { ca: "hauria", es: "habría" }, { ca: "si tingués", es: "si tuviera" }, { ca: "demà", es: "mañana" }
  ],
  items: [
    c("Demà ___ a classe. (jo anar)", ["aniré", "iré", "vaig"], "iré", "arrel ir-: iré."),
    c("Futur de «parlar», 1a persona:", ["parlaré", "parlaria", "parlo"], "parlaré", "infinitiu + é."),
    c("Condicional de «parlar», 1a persona:", ["parlaria", "parlaré", "parlés"], "parlaria", "infinitiu + ia."),
    c("Futur de «tenir», 1a persona:", ["tindré", "tendré", "teniré"], "tindré", "arrel tindr-."),
    c("Futur de «venir», 1a persona:", ["vindré", "vendré", "veniré"], "vindré", "arrel vindr-."),
    c("Futur de «poder», 1a persona:", ["podré", "poderé", "puguré"], "podré", "arrel podr-."),
    c("Futur de «voler», 1a persona:", ["voldré", "volré", "volaré"], "voldré", "arrel voldr-."),
    c("Futur de «fer», 1a persona:", ["faré", "feré", "fagué"], "faré", "arrel far-."),
    c("Futur de «dir», 1a persona:", ["diré", "dixaré", "diguré"], "diré", "arrel dir-."),
    c("Futur de «haver», 1a persona:", ["hauré", "haveré", "habré"], "hauré", "arrel haur-."),
    c("Condicional de «voler», 1a persona (cortesia):", ["voldria", "volia", "volgués"], "voldria", "voldr- + ia."),
    c("Futur de «parlar», 3a persona (ell):", ["parlarà", "parlara", "parlará"], "parlarà", "-à amb accent."),
    c("Futur de «parlar», 2a persona:", ["parlaràs", "parlaras", "parlarás"], "parlaràs", "-às."),
    c("Futur de «perdre», 1a persona:", ["perdré", "perderé", "perdaré"], "perdré", "-re perd la -e."),
    c("Condicional de «dormir», 1a persona:", ["dormiria", "dormiría", "dormeria"], "dormiria", "-ir: infinitiu + ia."),
    c("Quina frase és correcta?", ["Si tinc temps, vindré.", "Si tindré temps, vindré.", "Si tindria temps, vindré."], "Si tinc temps, vindré.", "Després de «si», present."),
    c("Quina frase és correcta?", ["Si tingués diners, viatjaria.", "Si tindria diners, viatjaria.", "Si tindré diners, viatjaria."], "Si tingués diners, viatjaria.", "Si + subjuntiu imperfet → condicional."),
    c("Quina frase és correcta?", ["He de marxar.", "Tinc que marxar.", "Tinc de marxar."], "He de marxar.", "«haver de», no «tenir que»."),
    c("Per demanar amb cortesia a la botiga:", ["Voldria un quilo de pomes.", "Vull un quilo de pomes.", "Vaig voler un quilo de pomes."], "Voldria un quilo de pomes.", "Condicional de cortesia."),
    g("Demà ___ (nosaltres, anar) a Maó.", ["irem"], "ir- + em."),
    g("Tu ___ (poder) venir?", ["podràs"], "podr- + às."),
    g("Ells ___ (tenir) temps.", ["tindran"], "tindr- + an."),
    g("Jo ___ (voler) un cafè, si us plau.", ["voldria"], "voldr- + ia."),
    g("Tu ___ (haver) de descansar.", ["hauries"], "haur- + ies."),
    g("Vosaltres ___ (fer) els deures.", ["fareu"], "far- + eu."),
    g("Si ___ (tenir, jo) temps, vindria.", ["tingués"], "Subjuntiu imperfet."),
    f("Corregeix: «Tindré que estudiar més.»", ["Hauré d'estudiar més"], "haver de."),
    f("Corregeix: «Si vindràs, t'ho diré.»", ["Si véns, t'ho diré", "Si vens, t'ho diré"], "Després de si, present."),
    f("Corregeix: «Si tindria temps, vindria.»", ["Si tingués temps, vindria"], "Si + subjuntiu imperfet."),
    t("Passa al futur: «Faig els deures.»", ["Faré els deures"], "far-."),
    t("Fes-ho més cortès: «Vull un cafè.»", ["Voldria un cafè"], "Condicional.")
  ],
  dictation: ["Demà començaré el curs de català.", "Quan tingui temps, vindré a veure't.", "Voldria un quilo de pomes, si us plau.", "Si tingués diners, viatjaria pel món.", "No podrem anar a Maó aquest cap de setmana.", "Hauries de descansar una mica."]
};

const V6: Basic = {
  id: "v6", n: 6, title: "L'imperatiu", goal: "Donar ordres, consells i instruccions: afirmatives i negatives, amb pronoms.",
  cards: [
    { title: "Quan s'usa", html: `<div class="when"><div class="lbl">S'usa quan</div><p>Ordres, consells i instruccions: <b>Obre</b> la finestra, si us plau. <b>No cridis</b>.</p><div class="lbl">En castellà</div><p class="tr">Abre la ventana, por favor. No grites.</p></div>` },
    { title: "Formes afirmatives", html: `<table><tr><th></th><th>parlar</th><th>perdre</th><th>dormir</th><th>servir</th></tr><tr><td>tu</td><td>parla</td><td>perd</td><td>dorm</td><td>serveix</td></tr><tr><td>vostè</td><td>parli</td><td>perdi</td><td>dormi</td><td>serveixi</td></tr><tr><td>nosaltres</td><td>parlem</td><td>perdem</td><td>dormim</td><td>servim</td></tr><tr><td>vosaltres</td><td>parleu</td><td>perdeu</td><td>dormiu</td><td>serviu</td></tr><tr><td>vostès</td><td>parlin</td><td>perdin</td><td>dormin</td><td>serveixin</td></tr></table><p>Per a «tu», la forma és la <b>3a persona del present</b>: <i>parla, perd, dorm, serveix</i>.</p>` },
    { title: "Imperatius irregulars (tu / vosaltres)", html: `<table><tr><th>Infinitiu</th><th>tu</th><th>vosaltres</th></tr><tr><td>ser</td><td>sigues</td><td>sigueu</td></tr><tr><td>anar</td><td>ves</td><td>aneu</td></tr><tr><td>fer</td><td>fes</td><td>feu</td></tr><tr><td>dir</td><td>digues</td><td>digueu</td></tr><tr><td>tenir</td><td>tingues</td><td>tingueu</td></tr><tr><td>venir</td><td>vine</td><td>veniu</td></tr><tr><td>veure</td><td>veges</td><td>vegeu</td></tr><tr><td>haver</td><td>—</td><td>—</td></tr></table><p>Compte: <b>ves</b> (anar) s'escriu sense accent des de 2017 (abans «vés»).</p>` },
    { title: "Imperatiu negatiu", html: `<p>El negatiu agafa les formes del <b>subjuntiu</b>: <i>no parlis, no perdis, no dormis, no siguis, no vagis, no facis, no diguis</i>.</p><table><tr><th>afirmatiu</th><th>negatiu</th></tr><tr><td>Parla!</td><td>No parlis!</td></tr><tr><td>Fes-ho!</td><td>No ho facis!</td></tr><tr><td>Digues-ho!</td><td>No ho diguis!</td></tr><tr><td>Ves-hi!</td><td>No hi vagis!</td></tr></table>` },
    { title: "Pronoms amb l'imperatiu", html: `<p>Afirmatiu: el pronom va <b>darrere</b> amb guionet. Negatiu: <b>davant</b>.</p><ul><li><i>Dona-me'l!</i> → <i>No me'l donis!</i></li><li><i>Digues-li la veritat.</i> → <i>No li diguis la veritat.</i></li><li><i>Menja-te'l.</i> → <i>No te'l mengis.</i></li></ul>` },
    { title: "Errors típics", html: `<ul><li>❌ <s>No parla!</s> → ✅ <b>No parlis!</b></li><li>❌ <s>Sigas bo</s> → ✅ <b>Sigues bo.</b></li><li>❌ <s>Vés</s> → ✅ <b>Ves</b></li><li>❌ <s>Fer-ho!</s> amb tu: ✅ <b>Fes-ho!</b></li></ul>` }
  ],
  vocab: [
    { ca: "parla!", es: "¡habla!" }, { ca: "no parlis!", es: "¡no hables!" }, { ca: "fes-ho", es: "hazlo" }, { ca: "no ho facis", es: "no lo hagas" }, { ca: "digues-ho", es: "dilo" }, { ca: "no ho diguis", es: "no lo digas" },
    { ca: "sigues", es: "sé" }, { ca: "no siguis", es: "no seas" }, { ca: "ves", es: "ve" }, { ca: "no vagis", es: "no vayas" }, { ca: "vine", es: "ven" }, { ca: "tingues", es: "ten" }
  ],
  items: [
    c("Imperatiu de «parlar» (tu):", ["parla", "parles", "parli"], "parla", "3a persona del present."),
    c("Imperatiu de «perdre» (tu):", ["perd", "perds", "perdi"], "perd", "3a persona."),
    c("Imperatiu de «servir» (tu):", ["serveix", "serveixes", "servi"], "serveix", "Incoatiu."),
    c("Imperatiu de «fer» (tu):", ["fes", "fas", "fa"], "fes", "fes."),
    c("Imperatiu de «dir» (tu):", ["digues", "diu", "dius"], "digues", "digues."),
    c("Imperatiu de «ser» (tu):", ["sigues", "ets", "sigas"], "sigues", "sigues."),
    c("Imperatiu de «anar» (tu):", ["ves", "vas", "vagis"], "ves", "ves."),
    c("Imperatiu de «tenir» (tu):", ["tingues", "tens", "tinguis"], "tingues", "tingues."),
    c("Imperatiu de «fer» (vosaltres):", ["feu", "fèieu", "fareu"], "feu", "feu."),
    c("Imperatiu de «anar» (vosaltres):", ["aneu", "anau", "vagiu"], "aneu", "aneu."),
    c("Negatiu de «parlar» (tu):", ["no parlis", "no parla", "no parles"], "no parlis", "subjuntiu."),
    c("Negatiu de «fer» (tu):", ["no facis", "no fes", "no fagis"], "no facis", "subjuntiu: facis."),
    c("Negatiu de «dir» (tu):", ["no diguis", "no digues", "no dius"], "no diguis", "subjuntiu: diguis."),
    c("Negatiu de «anar» (tu):", ["no vagis", "no ves", "no vas"], "no vagis", "subjuntiu: vagis."),
    c("Negatiu de «ser» (tu):", ["no siguis", "no sigues", "no ets"], "no siguis", "subjuntiu: siguis."),
    c("Quina frase és correcta?", ["No parlis tan fort.", "No parla tan fort.", "No parles tan fort."], "No parlis tan fort.", "Imperatiu negatiu."),
    c("Quina frase és correcta?", ["Digues-li la veritat.", "Digues-lo la veritat.", "Digue-li la veritat."], "Digues-li la veritat.", "li = complement indirecte."),
    c("Quina frase és correcta?", ["No li diguis res.", "No digui-li res.", "No diguis-li res."], "No li diguis res.", "Negatiu: pronom davant."),
    c("Quina frase és correcta?", ["Fes-ho ara.", "Fer-ho ara!", "Fas-ho ara."], "Fes-ho ara.", "fes + ho."),
    g("___ (parlar, tu) més a poc a poc!", ["Parla"], "parla."),
    g("___ (obrir, tu) la finestra, si us plau.", ["Obre"], "obre."),
    g("___ (fer, vosaltres) els deures.", ["Feu"], "feu."),
    g("No ___ (dir, tu) res.", ["diguis"], "diguis."),
    g("No ___ (anar, tu) tan lluny.", ["vagis"], "vagis."),
    g("___ (ser, tu) amable.", ["Sigues"], "sigues."),
    f("Corregeix: «No parla tan fort.»", ["No parlis tan fort"], "Negatiu: subjuntiu."),
    f("Corregeix: «Fer-ho ara!» (a un amic)", ["Fes-ho ara"], "fes."),
    f("Corregeix: «No fes això!»", ["No facis això"], "no facis."),
    t("Passa al negatiu: «Digues-ho!»", ["No ho diguis"], "no ho diguis."),
    t("Passa a l'afirmatiu: «No ho facis!»", ["Fes-ho"], "fes-ho.")
  ],
  dictation: ["Parla més a poc a poc, si us plau.", "No parlis tan fort.", "Fes els deures i digues-ho a la mare.", "No ho diguis a ningú.", "Sigues amable amb tothom.", "Vine amb nosaltres, no vagis sol."]
};

const V7: Basic = {
  id: "v7", n: 7, title: "El subjuntiu present", goal: "Formar el subjuntiu present i saber quan s'usa: desitjos, dubtes, ordres, finalitat i condició.",
  cards: [
    { title: "Quan s'usa", html: `<div class="when"><div class="lbl">S'usa quan</div><p>Desitjos, dubtes, ordres i finalitat, sovint després de «que»: Vull que <b>vinguis</b>. Espero que <b>tinguis</b> sort.</p><div class="lbl">En castellà</div><p class="tr">Quiero que vengas. Espero que tengas suerte.</p></div>` },
    { title: "Formes", html: `<table><tr><th></th><th>parlar</th><th>perdre</th><th>dormir</th><th>servir</th></tr><tr><td>jo</td><td>parli</td><td>perdi</td><td>dormi</td><td>serveixi</td></tr><tr><td>tu</td><td>parlis</td><td>perdis</td><td>dormis</td><td>serveixis</td></tr><tr><td>ell</td><td>parli</td><td>perdi</td><td>dormi</td><td>serveixi</td></tr><tr><td>nosaltres</td><td>parlem</td><td>perdem</td><td>dormim</td><td>servim</td></tr><tr><td>vosaltres</td><td>parleu</td><td>perdeu</td><td>dormiu</td><td>serviu</td></tr><tr><td>ells</td><td>parlin</td><td>perdin</td><td>dormin</td><td>serveixin</td></tr></table><p>Truc: agafa la 1a persona del present i canvia l'-o per <b>-i</b>: <i>parlo → parli</i>; <i>tinc → tingui</i>; <i>dic → digui</i>.</p>` },
    { title: "Irregulars", html: `<table><tr><th>Infinitiu</th><th>jo</th><th>nosaltres</th></tr><tr><td>ser</td><td>sigui</td><td>siguem</td></tr><tr><td>estar</td><td>estigui</td><td>estiguem</td></tr><tr><td>anar</td><td>vagi</td><td>vagem</td></tr><tr><td>fer</td><td>faci</td><td>fem</td></tr><tr><td>tenir</td><td>tingui</td><td>tinguem</td></tr><tr><td>venir</td><td>vingui</td><td>vinguem</td></tr><tr><td>dir</td><td>digui</td><td>diguem</td></tr><tr><td>poder</td><td>pugui</td><td>puguem</td></tr><tr><td>voler</td><td>vulgui</td><td>vulguem</td></tr><tr><td>saber</td><td>sàpiga</td><td>sapiguem</td></tr><tr><td>haver</td><td>hagi</td><td>hàgim</td></tr></table>` },
    { title: "Quan s'usa (I): verbs de voluntat, desig i sentiment", html: `<ul><li><i>Vull que <b>vinguis</b>.</i> · <i>Espero que <b>puguis</b>.</i> · <i>Em demana que li <b>digui</b> la veritat.</i></li><li><i>M'agrada que <b>siguis</b> sincer.</i></li><li><i>Em sap greu que no <b>vinguis</b>.</i></li></ul><p>Si el subjecte és el mateix, no hi ha subjuntiu: <i>Vull <b>venir</b></i> (no <s>Vull que vingui</s>).</p>` },
    { title: "Quan s'usa (II): conjuncions", html: `<table><tr><th>Sempre subjuntiu</th><th>Exemple</th></tr><tr><td>perquè (finalitat)</td><td>Estudio <b>perquè</b> pugui aprovar.</td></tr><tr><td>abans que</td><td>Truca'm <b>abans que</b> surtis.</td></tr><tr><td>encara que / tot i que (dubte)</td><td><b>Encara que</b> plogui, hi aniré.</td></tr><tr><td>mentre no</td><td>No marxis <b>mentre no</b> acabis.</td></tr><tr><td>quan (futur)</td><td><b>Quan</b> arribis, truca'm.</td></tr><tr><td>sense que</td><td>Va marxar <b>sense que</b> ningú el veiés.</td></tr></table><p>Amb <b>perquè</b> causal (= ja que) va indicatiu: <i>No vinc <b>perquè</b> estic cansat.</i></p>` },
    { title: "Errors típics", html: `<ul><li>❌ <s>Vull que véns</s> → ✅ <b>Vull que vinguis.</b></li><li>❌ <s>Quan arribaràs, truca'm</s> → ✅ <b>Quan arribis</b>, truca'm.</li><li>❌ <s>Espero que ve</s> → ✅ <b>Espero que vingui.</b></li><li>❌ <s>Dubto que sap</s> → ✅ <b>Dubto que sàpiga.</b></li></ul>` }
  ],
  vocab: [
    { ca: "que parli", es: "que hable" }, { ca: "que vinguis", es: "que vengas" }, { ca: "que tingui", es: "que tenga" }, { ca: "que digui", es: "que diga" }, { ca: "que sigui", es: "que sea" }, { ca: "que vagi", es: "que vaya" },
    { ca: "que faci", es: "que haga" }, { ca: "que pugui", es: "que pueda" }, { ca: "que vulgui", es: "que quiera" }, { ca: "que sàpiga", es: "que sepa" }, { ca: "perquè", es: "para que" }, { ca: "encara que", es: "aunque" }
  ],
  items: [
    c("Subjuntiu de «parlar», jo:", ["parli", "parlo", "parlés"], "parli", "-i."),
    c("Subjuntiu de «tenir», jo:", ["tingui", "tingue", "tinc"], "tingui", "tingui."),
    c("Subjuntiu de «venir», tu:", ["vinguis", "véns", "vindràs"], "vinguis", "vinguis."),
    c("Subjuntiu de «dir», tu:", ["diguis", "digues", "dius"], "diguis", "diguis."),
    c("Subjuntiu de «fer», tu:", ["facis", "fagis", "fas"], "facis", "facis."),
    c("Subjuntiu de «anar», jo:", ["vagi", "vaigi", "vaja"], "vagi", "vagi."),
    c("Subjuntiu de «poder», jo:", ["pugui", "pogui", "puc"], "pugui", "pugui."),
    c("Subjuntiu de «saber», jo:", ["sàpiga", "sapigui", "sé"], "sàpiga", "sàpiga."),
    c("Subjuntiu de «ser», jo:", ["sigui", "sigi", "siga"], "sigui", "sigui."),
    c("Subjuntiu de «servir», jo:", ["serveixi", "servi", "serveixo"], "serveixi", "serveixi (incoatiu)."),
    c("Vull que ___ a casa. (tu venir)", ["vinguis", "véns", "vindràs"], "vinguis", "Voluntat + que → subjuntiu."),
    c("Espero que ___ bé. (tu estar)", ["estiguis", "estàs", "estaràs"], "estiguis", "Desig + que."),
    c("Quan ___, truca'm. (tu arribar)", ["arribis", "arribes", "arribaràs"], "arribis", "Quan amb futur → subjuntiu."),
    c("Estudio perquè ___ aprovar. (jo poder)", ["pugui", "puc", "podria"], "pugui", "Finalitat: perquè + subjuntiu."),
    c("No vinc perquè ___ cansat. (jo estar)", ["estic", "estigui", "estigués"], "estic", "Perquè causal: indicatiu."),
    c("Truca'm abans que ___. (tu sortir)", ["surtis", "surts", "sortiràs"], "surtis", "abans que + subjuntiu."),
    c("Encara que ___, hi aniré. (ploure)", ["plogui", "plou", "ploure"], "plogui", "Encara que (dubte) + subjuntiu."),
    c("Quina frase és correcta?", ["Vull venir.", "Vull que vingui jo.", "Vull que jo vingui."], "Vull venir.", "Mateix subjecte: infinitiu."),
    c("Quina frase és correcta?", ["Dubto que ho sàpiga.", "Dubto que ho sap.", "Dubto que ho sabrà."], "Dubto que ho sàpiga.", "Dubte + subjuntiu."),
    g("Vull que ___ (ell, venir) demà.", ["vingui"], "vingui."),
    g("Espero que ___ (vosaltres, poder) venir.", ["pugueu"], "pugueu."),
    g("M'agrada que ___ (tu, ser) sincer.", ["siguis"], "siguis."),
    g("Digues-li que ___ (venir, ell).", ["vingui"], "vingui."),
    g("Parla perquè tothom ___ (entendre) el missatge.", ["entengui"], "entengui."),
    g("Quan ___ (tu, saber) la resposta, digues-m'ho.", ["sàpigues"], "sàpigues."),
    f("Corregeix: «Vull que véns demà.»", ["Vull que vinguis demà"], "subjuntiu."),
    f("Corregeix: «Quan arribaràs, truca'm.»", ["Quan arribis, truca'm"], "Quan + subjuntiu."),
    f("Corregeix: «Dubto que sap la resposta.»", ["Dubto que sàpiga la resposta"], "sàpiga."),
    t("Canvia: «Vinc.» → «Vol que ___.»", ["Vol que vingui"], "vingui."),
    t("Canvia: «Truco.» → «Espero que ___.»", ["Espero que truqui"], "truqui.")
  ],
  dictation: ["Vull que vinguis amb nosaltres.", "Espero que puguis venir demà.", "Quan arribis, truca'm.", "Dubto que sàpiga la resposta.", "Estudio perquè pugui aprovar l'examen.", "Encara que plogui, hi aniré."]
};

const V8: Basic = {
  id: "v8", n: 8, title: "Subjuntiu imperfet i plusquamperfet", goal: "Formar i usar el subjuntiu imperfet (cantés) i plusquamperfet (hagués cantat), amb les hipòtesis de si.",
  cards: [
    { title: "Quan s'usa", html: `<div class="when"><div class="lbl">S'usa quan</div><p>Hipòtesis irreals en present i en passat: Si <b>tingués</b> temps, viatjaria més. Si ho <b>hagués sabut</b>, t'hauria trucat.</p><div class="lbl">En castellà</div><p class="tr">Si tuviera tiempo, viajaría más. Si lo hubiera sabido, te habría llamado.</p></div>` },
    { title: "Formes (estàndard)", html: `<table><tr><th></th><th>parlar</th><th>perdre</th><th>dormir</th><th>tenir</th></tr><tr><td>jo</td><td>parlés</td><td>perdés</td><td>dormís</td><td>tingués</td></tr><tr><td>tu</td><td>parlessis</td><td>perdessis</td><td>dormissis</td><td>tinguessis</td></tr><tr><td>ell</td><td>parlés</td><td>perdés</td><td>dormís</td><td>tingués</td></tr><tr><td>nosaltres</td><td>parléssim</td><td>perdéssim</td><td>dormíssim</td><td>tinguéssim</td></tr><tr><td>vosaltres</td><td>parlésseu</td><td>perdésseu</td><td>dormísseu</td><td>tinguésseu</td></tr><tr><td>ells</td><td>parlessin</td><td>perdessin</td><td>dormissin</td><td>tinguessin</td></tr></table><p>Irregulars: <i>fer → fes</i> (jo fes, tu fessis), <i>dir → digués</i>, <i>anar → anés</i>, <i>ser → fos</i>, <i>estar → estigués</i>, <i>haver → hagués</i>, <i>veure → veiés</i>, <i>voler → volgués</i>, <i>poder → pogués</i>.</p>` },
    { title: "Plusquamperfet de subjuntiu", html: `<p><b>hagués + participi</b>: <i>hagués parlat, haguessis parlat, hagués parlat, haguéssim parlat, haguésseu parlat, haguessin parlat</i>.</p><p><i>Si <b>hagués estudiat</b>, hauria aprovat.</i> (no va estudiar)</p>` },
    { title: "Les tres hipòtesis amb «si»", html: `<table><tr><th>Tipus</th><th>Si…</th><th>Resultat</th><th>Exemple</th></tr><tr><td>real / possible</td><td>present d'indicatiu</td><td>futur o present</td><td>Si <b>estudio</b>, <b>aprovaré</b>.</td></tr><tr><td>irreal present / improbable</td><td>subjuntiu imperfet</td><td>condicional</td><td>Si <b>estudiés</b>, <b>aprovaria</b>.</td></tr><tr><td>irreal passat</td><td>subjuntiu plusquamperfet</td><td>condicional perfet</td><td>Si <b>hagués estudiat</b>, <b>hauria aprovat</b>.</td></tr></table>` },
    { title: "Altres usos del subjuntiu imperfet", html: `<ul><li><i>Volia que <b>vinguessis</b>.</i> (verb principal al passat)</li><li><i>Em va demanar que <b>l'ajudés</b>.</i></li><li><i>Encara que <b>fos</b> tard, vam sortir.</i></li><li><i><b>Tant de bo</b> <b>fos</b> aquí!</i> (desig irreal)</li></ul>` },
    { title: "Errors típics", html: `<ul><li>❌ <s>Si tindria temps</s> → ✅ <b>Si tingués temps</b>.</li><li>❌ <s>Si hauria estudiat</s> → ✅ <b>Si hagués estudiat</b>.</li><li>❌ <s>Volia que véns</s> → ✅ <b>Volia que vinguessis</b>.</li><li>❌ <s>Si seria ric</s> → ✅ <b>Si fos ric</b>.</li></ul>` }
  ],
  vocab: [
    { ca: "si tingués", es: "si tuviera" }, { ca: "si fos", es: "si fuera" }, { ca: "si pogués", es: "si pudiera" }, { ca: "si volgués", es: "si quisiera" }, { ca: "si anés", es: "si fuera (ir)" }, { ca: "si digués", es: "si dijera" },
    { ca: "si hagués", es: "si hubiera" }, { ca: "hagués parlat", es: "hubiera hablado" }, { ca: "hauria parlat", es: "habría hablado" }, { ca: "tant de bo", es: "ojalá" }, { ca: "volia que", es: "quería que" }, { ca: "va demanar que", es: "pidió que" }
  ],
  items: [
    c("Si ___ temps, vindria. (jo tenir)", ["tingués", "tindria", "tinc"], "tingués", "Si + imperfet de subjuntiu."),
    c("Si ___ ric, viatjaria. (jo ser)", ["fos", "seria", "sigui"], "fos", "fos."),
    c("Si ___ anar, hi aniria. (jo poder)", ["pogués", "podria", "pugui"], "pogués", "pogués."),
    c("Si ___ diners, compraria un pis. (jo tenir)", ["tingués", "tinguis", "tindré"], "tingués", "tingués."),
    c("Si ___ la veritat, t'ho diria. (jo saber)", ["sabés", "sabria", "sàpiga"], "sabés", "sabés."),
    c("Si ___ estudiat, hauria aprovat. (jo haver)", ["hagués", "hauria", "he"], "hagués", "hagués + participi."),
    c("Si ___ vingut, ho hauries vist. (tu haver)", ["haguessis", "hauràs", "has"], "haguessis", "haguessis."),
    c("Volia que ___ a la festa. (tu venir)", ["vinguessis", "vinguis", "véns"], "vinguessis", "Verb passat → imperfet."),
    c("Em va demanar que l'___. (jo ajudar)", ["ajudés", "ajudi", "ajudo"], "ajudés", "ajudés."),
    c("Tant de bo ___ aquí! (ell ser)", ["fos", "és", "sigui"], "fos", "fos."),
    c("Encara que ___ tard, vam sortir. (ser)", ["fos", "és", "sigui"], "fos", "Passat → imperfet."),
    c("Si estudio, ___.", ["aprovaré", "aprovaria", "hauria aprovat"], "aprovaré", "real → futur."),
    c("Si estudiés, ___.", ["aprovaria", "aprovaré", "hauria aprovat"], "aprovaria", "irreal → condicional."),
    c("Si hagués estudiat, ___.", ["hauria aprovat", "aprovaria", "aprovaré"], "hauria aprovat", "irreal passat."),
    c("Quina frase és correcta?", ["Si tingués temps, vindria.", "Si tindria temps, vindria.", "Si tinc temps, vindria."], "Si tingués temps, vindria.", "Hipòtesi irreal."),
    c("Quina frase és correcta?", ["Si hagués sabut, t'ho hauria dit.", "Si hauria sabut, t'ho hauria dit.", "Si havia sabut, t'ho diria."], "Si hagués sabut, t'ho hauria dit.", "Irreal passat."),
    c("Quina frase és correcta?", ["Volia que vinguessis.", "Volia que vinguis.", "Volia que véns."], "Volia que vinguessis.", "Concordança de temps."),
    g("Si ___ (jo, fer) bon temps, aniria a la platja.", ["fes"], "Imperfet de fer: fes."),
    g("Si ___ (jo, poder), t'ajudaria.", ["pogués"], "pogués."),
    g("Si ___ (tu, dir) la veritat, tot seria més fàcil.", ["diguessis"], "diguessis."),
    g("Si ___ (nosaltres, anar) a Palma, ho veuríem.", ["anéssim"], "anéssim."),
    g("Si ___ (ell, haver) arribat abans, ho hauria vist.", ["hagués"], "hagués."),
    g("Volia que ___ (vosaltres, venir) amb mi.", ["vinguésseu"], "vinguésseu."),
    f("Corregeix: «Si tindria diners, viatjaria.»", ["Si tingués diners, viatjaria"], "tingués."),
    f("Corregeix: «Si hauria estudiat, hauria aprovat.»", ["Si hagués estudiat, hauria aprovat"], "hagués estudiat."),
    f("Corregeix: «Volia que véns amb mi.»", ["Volia que vinguessis amb mi"], "vinguessis."),
    t("Passa a irreal: «Si tinc temps, vinc.»", ["Si tingués temps, vindria"], "tingués / vindria."),
    t("Passa a irreal del passat: «Si estudio, aprovo.»", ["Si hagués estudiat, hauria aprovat"], "hagués estudiat / hauria aprovat.")
  ],
  dictation: ["Si tingués temps, vindria amb vosaltres.", "Si hagués estudiat més, hauria aprovat.", "Volia que vinguessis a la festa.", "Tant de bo fos aquí!", "Encara que fos tard, vam sortir.", "Em va demanar que l'ajudés."]
};

const V9: Basic = {
  id: "v9", n: 9, title: "Infinitiu, gerundi i perífrasis verbals", goal: "Usar bé el gerundi, l'infinitiu i les perífrasis (haver de, soler, acabar de, anar a), evitant els calcs del castellà.",
  cards: [
    { title: "Quan s'usa", html: `<div class="when"><div class="lbl">S'usa quan</div><p>Acció en curs, obligació i hàbit: <b>Estic estudiant</b>. <b>He de</b> marxar. <b>Acabo de</b> dinar.</p><div class="lbl">En castellà</div><p class="tr">Estoy estudiando. Tengo que irme. Acabo de comer.</p></div>` },
    { title: "El gerundi: formes", html: `<p><b>-ar → -ant</b> (parlant) · <b>-re/-er → -ent</b> (perdent) · <b>-ir → -int</b> (dormint, servint).</p><p>Irregulars: <i>fer → fent, dir → dient, veure → veient, ser → sent, anar → anant, tenir → tenint, venir → venint</i>.</p>` },
    { title: "El gerundi: usos correctes", html: `<ul><li><b>Manera</b>: <i>Va entrar <b>corrent</b>.</i></li><li><b>Simultaneïtat</b>: <i>Menja <b>mirant</b> la tele.</i></li><li><b>Condició/causa</b>: <i><b>Estudiant</b> més, aprovaràs.</i></li><li><b>Perífrasi d'acció en curs</b>: <i>Estic <b>estudiant</b>.</i></li></ul>` },
    { title: "El gerundi: usos incorrectes", html: `<ul><li>❌ <s>Una caixa contenint llibres</s> → ✅ una caixa <b>que conté</b> llibres.</li><li>❌ <s>Una llei regulant el tràfic</s> → ✅ una llei <b>que regula</b> el tràfic.</li><li>❌ <s>Va morir, sent enterrat al poble</s> → ✅ <b>i va ser enterrat</b>.</li></ul><div class="tip">Un gerundi no pot ser adjectiu del substantiu: usa una relativa (<i>que + verb</i>). Només hi ha excepcions lexicalitzades (<i>aigua corrent, ardent</i>).</div>` },
    { title: "Perífrasis freqüents", html: `<table><tr><th>Perífrasi</th><th>Sentit</th><th>Exemple</th></tr><tr><td>haver de + inf.</td><td>obligació</td><td>He d'estudiar.</td></tr><tr><td>soler + inf.</td><td>hàbit</td><td>Solc llevar-me d'hora.</td></tr><tr><td>acabar de + inf.</td><td>passat recent</td><td>Acabo d'arribar.</td></tr><tr><td>estar + gerundi</td><td>acció en curs</td><td>Estic llegint.</td></tr><tr><td>anar + inf. (passat)</td><td>passat perifràstic</td><td>Vaig comprar pa.</td></tr><tr><td>tornar a + inf.</td><td>repetició</td><td>Torna a trucar.</td></tr><tr><td>començar a / posar-se a</td><td>inici</td><td>Es va posar a ploure.</td></tr><tr><td>seguir / continuar + gerundi</td><td>continuïtat</td><td>Segueix treballant.</td></tr></table>` },
    { title: "Calcs del castellà", html: `<ul><li>❌ <s>Tinc que</s> → ✅ <b>Haig de / He de</b></li><li>❌ <s>Vaig a fer</s> (futur) → ✅ <b>Faré</b> / <b>Vaig a fer-ho</b> només com a moviment físic</li><li>❌ <s>Acabo de + gerundi</s> → ✅ <b>Acabo d'arribar</b></li><li>❌ <s>Al arribar</s> → ✅ <b>En arribar</b> / <b>Quan arribi</b></li><li>❌ <s>Vaig dir de venir</s> → ✅ <b>Vaig dir que vingués</b></li></ul>` }
  ],
  vocab: [
    { ca: "parlant", es: "hablando" }, { ca: "perdent", es: "perdiendo" }, { ca: "dormint", es: "durmiendo" }, { ca: "fent", es: "haciendo" }, { ca: "dient", es: "diciendo" }, { ca: "veient", es: "viendo" },
    { ca: "haver de", es: "tener que" }, { ca: "soler", es: "soler" }, { ca: "acabar de", es: "acabar de" }, { ca: "tornar a", es: "volver a" }, { ca: "posar-se a", es: "ponerse a" }, { ca: "en arribar", es: "al llegar" }
  ],
  items: [
    c("Gerundi de «parlar»:", ["parlant", "parlent", "parlint"], "parlant", "-ant."),
    c("Gerundi de «perdre»:", ["perdent", "perdant", "perdint"], "perdent", "-ent."),
    c("Gerundi de «dormir»:", ["dormint", "dormant", "dorment"], "dormint", "-int."),
    c("Gerundi de «fer»:", ["fent", "fant", "faient"], "fent", "fent."),
    c("Gerundi de «dir»:", ["dient", "dint", "digent"], "dient", "dient."),
    c("Gerundi de «veure»:", ["veient", "vent", "veuent"], "veient", "veient."),
    c("Quina frase és correcta?", ["Una caixa que conté llibres.", "Una caixa contenint llibres.", "Una caixa continent llibres."], "Una caixa que conté llibres.", "Gerundi adjectiu: no."),
    c("Quina frase és correcta?", ["Una llei que regula el tràfic.", "Una llei regulant el tràfic.", "Una llei reguladora el tràfic."], "Una llei que regula el tràfic.", "Relativa."),
    c("Quina frase és correcta?", ["He d'estudiar més.", "Tinc que estudiar més.", "Tinc d'estudiar més."], "He d'estudiar més.", "haver de."),
    c("Quina frase és correcta?", ["En arribar, em vaig dutxar.", "Al arribar, em vaig dutxar.", "A l'arribar, em vaig dutxar."], "En arribar, em vaig dutxar.", "en + infinitiu."),
    c("Quina frase és correcta?", ["Acabo d'arribar.", "Acabo arribant.", "Acabo d'arribant."], "Acabo d'arribar.", "acabar de + infinitiu."),
    c("Quina frase és correcta?", ["Estic llegint un llibre.", "Estic llegir un llibre.", "Estic de llegir un llibre."], "Estic llegint un llibre.", "estar + gerundi."),
    c("Quina frase és correcta?", ["Va dir que vingués.", "Va dir de venir.", "Va dir que ve."], "Va dir que vingués.", "dir que + subjuntiu."),
    c("«Solc llevar-me d'hora» expressa:", ["hàbit", "obligació", "passat recent"], "hàbit", "soler."),
    c("«Es va posar a ploure» expressa:", ["inici", "hàbit", "obligació"], "inici", "posar-se a."),
    c("«Torna a trucar» expressa:", ["repetició", "inici", "final"], "repetició", "tornar a."),
    g("Menja ___ (mirar) la tele.", ["mirant"], "mirant."),
    g("Estic ___ (estudiar) per a l'examen.", ["estudiant"], "estudiant."),
    g("Acabo ___ (arribar) de la feina.", ["d'arribar"], "acabar de + inf."),
    g("___ (arribar), em vaig dutxar. (en)", ["En arribar"], "en + infinitiu."),
    g("Ell ___ (soler) llevar-se d'hora.", ["sol"], "sol."),
    g("Nosaltres ___ (haver de) estudiar.", ["hem d'"], "hem de."),
    f("Corregeix: «Una caixa contenint llibres.»", ["Una caixa que conté llibres"], "Relativa."),
    f("Corregeix: «Tinc que marxar.»", ["He de marxar"], "haver de."),
    f("Corregeix: «Al arribar a casa, vaig sopar.»", ["En arribar a casa, vaig sopar"], "en + infinitiu."),
    f("Corregeix: «Acabo de arribar.»", ["Acabo d'arribar"], "d'arribar."),
    t("Fes-ho amb gerundi: «Menja i mira la tele.»", ["Menja mirant la tele"], "gerundi simultani."),
    t("Fes-ho amb perífrasi: «Fa poc que he arribat.»", ["Acabo d'arribar"], "acabar de.")
  ],
  dictation: ["Estic estudiant per a l'examen.", "Acabo d'arribar de la feina.", "Una llei que regula el tràfic.", "En arribar, em vaig dutxar.", "Solc llevar-me d'hora els dies de feina.", "He d'estudiar més."]
};

const V10: Basic = {
  id: "v10", n: 10, title: "Formes verbals de les Illes", goal: "Reconèixer les formes balears i valorar quan es poden usar a l'examen (el balear és ple de dret a la prova).",
  cards: [
    { title: "Quan s'usa", html: `<div class="when"><div class="lbl">S'usa quan</div><p>Són formes pròpies i normatives de les Illes; es poden usar a l'examen si ets coherent en tot el text. Si dubtes, tria la forma estàndard.</p><div class="lbl">En castellà</div><p class="tr">Formas propias y normativas de las Islas.</p></div>` },
    { title: "Present d'indicatiu balear", html: `<table><tr><th></th><th>estàndard</th><th>balear</th></tr><tr><td>jo canto</td><td>canto</td><td>cant</td></tr><tr><td>jo perdo</td><td>perdo</td><td>perd</td></tr><tr><td>jo dormo</td><td>dormo</td><td>dorm</td></tr><tr><td>jo sóc</td><td>sóc</td><td>som</td></tr><tr><td>jo tinc</td><td>tinc</td><td>tenc</td></tr><tr><td>jo vinc</td><td>vinc</td><td>venc</td></tr><tr><td>jo dic</td><td>dic</td><td>dic</td></tr><tr><td>jo faig</td><td>faig</td><td>fas</td></tr></table><p>La 1a persona del singular sol acabar sense -o. Si fas servir la forma estàndard, fes-la servir sempre; si fas servir la balear, igual.</p>` },
    { title: "Altres formes balears", html: `<ul><li><b>1a persona del plural</b> de verbs en -ar: <i>cantam</i> (estàndard: cantem).</li><li><b>Imperfet de subjuntiu</b>: <i>cantàs, cantassis, cantàs, cantàssim…</i> (estàndard: cantés).</li><li><b>Pronom «mos»</b> per «ens»: <i>mos veim</i>.</li><li><b>Article salat</b>: <i>es pare, sa mare, ses cases</i> (a l'escriptura formal es fa servir l'article estàndard).</li><li><b>Imperfet</b>: <i>cantava</i> (igual), <i>teníem</i>.</li></ul>` },
    { title: "Què s'accepta a l'examen", html: `<p>La <b>GOIB</b> accepta formes balears en l'oral i en l'escrit, <b>sempre que siguin normatives</b> (les recull l'IEC i el DIEC). Regles pràctiques:</p><ul><li>Sé coherent: no barregis «jo cant» i «jo canto».</li><li>L'article salat (<i>es, sa</i>) <b>no</b> s'usa a l'escriptura formal.</li><li>A l'escrit formal convé tenir ben dominades les formes estàndard.</li></ul><div class="tip">Aquesta lliçó està pendent de revisar amb una font normativa balear; tria el que et diguin el teu professor o el DIEC.</div>` },
    { title: "Errors habituals", html: `<ul><li>❌ <s>jo som</s> en un text estàndard i <s>jo sóc</s> més endavant → incoherència.</li><li>❌ <s>mos</s> en un escrit formal → ✅ <b>ens</b>.</li><li>❌ <s>es nin</s> en un escrit formal → ✅ <b>el nin</b>.</li></ul>` }
  ],
  vocab: [
    { ca: "jo cant", es: "yo canto" }, { ca: "jo som", es: "yo soy" }, { ca: "jo tenc", es: "yo tengo" }, { ca: "cantam", es: "cantamos" }, { ca: "cantàs", es: "cantara" }, { ca: "mos", es: "nos" },
    { ca: "es", es: "el (salat)" }, { ca: "sa", es: "la (salat)" }, { ca: "normatiu", es: "normativo" }, { ca: "coherència", es: "coherencia" }, { ca: "DIEC", es: "diccionario normativo" }, { ca: "estàndard", es: "estándar" }
  ],
  items: [
    c("Forma balear de «jo canto»:", ["jo cant", "jo canto", "jo cantam"], "jo cant", "sense -o."),
    c("Forma balear de «jo sóc»:", ["jo som", "jo sóc", "jo sun"], "jo som", "som."),
    c("Forma balear de «jo tinc»:", ["jo tenc", "jo tinc", "jo tengo"], "jo tenc", "tenc."),
    c("Forma balear de «nosaltres cantem»:", ["cantam", "cantem", "cantim"], "cantam", "-am."),
    c("Forma balear de «cantés»:", ["cantàs", "cantés", "cantara"], "cantàs", "cantàs."),
    c("Pronom balear per a «ens»:", ["mos", "nos", "ens"], "mos", "mos."),
    c("En un escrit formal, l'article és:", ["el / la", "es / sa", "lo / la"], "el / la", "article estàndard."),
    c("Quina frase és coherent (balear)?", ["Jo cant i jo som mestra.", "Jo cant i jo sóc mestra.", "Jo canto i jo som mestra."], "Jo cant i jo som mestra.", "coherència."),
    c("Quina frase és coherent (estàndard)?", ["Jo canto i sóc mestra.", "Jo cant i sóc mestra.", "Jo canto i som mestra."], "Jo canto i sóc mestra.", "coherència."),
    c("A l'examen escrit formal:", ["Ens veiem demà.", "Mos veim demà.", "Es veim demà."], "Ens veiem demà.", "formal."),
    g("Jo ___ (cantar, forma balear) cada matí.", ["cant"], "cant."),
    g("Jo ___ (ser, forma balear) mestra.", ["som"], "som."),
    g("Nosaltres ___ (parlar, forma balear) català.", ["parlam"], "parlam."),
    f("Corregeix per coherència (estàndard): «Jo canto i som mestra.»", ["Jo canto i sóc mestra"], "estàndard."),
    f("Corregeix per coherència (balear): «Jo cant i sóc mestra.»", ["Jo cant i som mestra"], "balear."),
    c("Forma balear de «jo perdo»:", ["jo perd", "jo perdo", "jo perdam"], "jo perd", "sense -o."),
    c("Forma balear de «jo dormo»:", ["jo dorm", "jo dormo", "jo dormam"], "jo dorm", "sense -o."),
    c("Forma balear de «jo vinc»:", ["jo venc", "jo vinc", "jo vengo"], "jo venc", "venc."),
    c("Forma balear de «nosaltres parlem»:", ["parlam", "parlem", "parlim"], "parlam", "-am."),
    c("L'article salat (es, sa) s'usa:", ["a l'oral i en registre informal", "a l'escrit formal de l'examen", "mai, ni a l'oral"], "a l'oral i en registre informal", "No a l'escrit formal."),
    c("Per ser coherent en un text, has de:", ["triar una forma i mantenir-la", "alternar estàndard i balear", "usar només el balear"], "triar una forma i mantenir-la", "Coherència."),
    c("Quina frase és correcta (estàndard)?", ["Nosaltres cantem.", "Nosaltres cantam.", "Nosaltres cantim."], "Nosaltres cantem.", "estàndard."),
    g("Jo ___ (tenir, forma balear) una germana.", ["tenc"], "tenc."),
    g("Jo ___ (perdre, forma balear) el temps.", ["perd"], "perd."),
    g("Jo ___ (venir, forma balear) de Palma.", ["venc"], "venc."),
    f("Corregeix per a un escrit formal: «Mos veim demà.»", ["Ens veiem demà"], "ens veiem.")
  ],
  dictation: ["Jo cant cada matí.", "Jo som mestra a Eivissa.", "Nosaltres cantam i ballam.", "Jo canto i sóc mestra.", "Ens veiem demà al matí.", "Parlam català a casa."]
};

export const VERBS: Basic[] = [V1, V2, V3, V4, V5, V6, V7, V8, V9, V10];
