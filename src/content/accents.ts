/**
 * Accents des de zero: 8 lliçons progressives (síl·labes i síl·laba tònica → agudes → planes → esdrúixoles, monosíl·labs i canvis
 * → accent obert i tancat → dièresi → accents diacrítics → mètode TONA de revisió).
 * Normativa IEC 2016 (15 diacrítics: bé, déu, és, mà, més, món, pèl, què, sé, sí, sòl, són, té, ús, vós; dona i adeu, sense accent).
 */
import type { Basic } from "./basics";
import type { PracticeItem } from "./units";

const c = (q: string, options: string[], answer: string, e: string): PracticeItem => ({ type: "choice", q, options, answer, e });
const g = (q: string, answers: string[], e: string): PracticeItem => ({ type: "gap", q, answers, e });
const f = (q: string, answers: string[], e: string): PracticeItem => ({ type: "fix", q, answers, e });
const t = (q: string, answers: string[], e: string): PracticeItem => ({ type: "transform", q, answers, e });
/** Escriu la frase amb els accents correctes (comparació exacta). */
const px = (q: string, answers: string[], e: string): PracticeItem => ({ type: "fix", q, answers, e, exact: true });

const A1: Basic = {
  id: "a1", n: 1, title: "Síl·labes i síl·laba tònica: la base de tot", goal: "Dividir una paraula en síl·labes, trobar la que sona més forta i saber si és aguda, plana o esdrúixola.",
  cards: [
    { title: "L'accent no és decoració", html: `<p>L'<b>accent gràfic</b> (la marqueta sobre la vocal) fa dues feines: <b>diu on sona més fort</b> la paraula i <b>com sona</b> la vocal (oberta o tancada).</p><p>Hi ha dos signes:</p><table><tr><th>Signe</th><th>Nom</th><th>Vocals</th></tr><tr><td><b>&#96;</b></td><td>accent <b>greu</b></td><td>à · è · ò</td></tr><tr><td><b>´</b></td><td>accent <b>agut</b></td><td>é · ó · í · ú</td></tr></table><ul><li>La <b>a</b> sempre porta accent greu (à).</li><li>La <b>i</b> i la <b>u</b> sempre porten accent agut (í, ú).</li><li>La <b>e</b> i la <b>o</b> poden portar greu o agut (è/é, ò/ó): és el so obert o tancat.</li><li>L'accent <b>mai</b> va sobre una consonant.</li></ul>` },
    { title: "Les síl·labes: la tècnica de l'aplaudiment", html: `<p>Una <b>síl·laba</b> és un colp de veu. Per comptar-les, <b>aplaudeix</b> mentre dius la paraula a poc a poc:</p><ul><li><i>ca-sa</i> → 2 aplaudiments</li><li><i>te-lè-fon</i> → 3</li><li><i>or-di-na-dor</i> → 4</li><li><i>pa</i> → 1 (<b>monosíl·lab</b>)</li></ul><div class="tip"><b>Truc:</b> cada síl·laba té <b>una vocal</b> que sona com a nucli. Compta les vocals que se senten, no les lletres.</div>` },
    { title: "La síl·laba tònica: la que sona més forta", html: `<p>En qualsevol paraula de més d'una síl·laba, <b>una</b> sona més forta: és la <b>síl·laba tònica</b>. Per trobar-la, <b>crida la paraula</b> com si l'haguessis de cridar des de lluny:</p><ul><li><i>caFÈ!</i> → la tònica és <b>fè</b></li><li><i>CAsa!</i> → la tònica és <b>ca</b></li><li><i>MÚsica!</i> → la tònica és <b>mú</b></li></ul>` },
    { title: "Tres tipus de paraules", html: `<table><tr><th>Tipus</th><th>On cau la força</th><th>Exemples</th></tr><tr><td><b>Aguda</b></td><td>última síl·laba</td><td>ca-<b>fè</b>, a-pro-<b>var</b>, can-<b>çó</b></td></tr><tr><td><b>Plana</b></td><td>penúltima síl·laba</td><td><b>ca</b>-sa, <b>lli</b>-bre, te-<b>lè</b>-fon, e-<b>xa</b>-men</td></tr><tr><td><b>Esdrúixola</b></td><td>antepenúltima (o abans)</td><td><b>mú</b>-si-ca, <b>pà</b>-gi-na, <b>À</b>-fri-ca</td></tr></table><p>Les paraules d'una sola síl·laba (pa, mal, bo) són <b>monosíl·labs</b>.</p>` },
    { title: "El mètode, en tres passos", html: `<ol><li><b>Divideix</b> la paraula en síl·labes (aplaudiment).</li><li><b>Troba la tònica</b> (crida la paraula).</li><li><b>Classifica</b>: aguda, plana o esdrúixola.</li></ol><p>Quan sàpigues això, <b>les regles d'accent</b> de les pròximes lliçons són automàtiques: cada tipus té la seva regla.</p>` }
  ],
  vocab: [
    { ca: "l'accent gràfic", es: "la tilde" }, { ca: "l'accent greu", es: "el acento grave" }, { ca: "l'accent agut", es: "el acento agudo" }, { ca: "la síl·laba", es: "la sílaba" },
    { ca: "la síl·laba tònica", es: "la sílaba tónica" }, { ca: "aguda", es: "aguda" }, { ca: "plana", es: "llana" }, { ca: "esdrúixola", es: "esdrújula" },
    { ca: "monosíl·lab", es: "monosílabo" }, { ca: "la vocal", es: "la vocal" }, { ca: "la consonant", es: "la consonante" }, { ca: "obert / tancat", es: "abierto / cerrado" }
  ],
  items: [
    c("Quantes síl·labes té «casa»?", ["2", "1", "3"], "2", "ca-sa."),
    c("Quantes síl·labes té «telèfon»?", ["3", "2", "4"], "3", "te-lè-fon."),
    c("Quantes síl·labes té «ordinador»?", ["4", "3", "5"], "4", "or-di-na-dor."),
    c("Quantes síl·labes té «música»?", ["3", "2", "4"], "3", "mú-si-ca."),
    c("Quantes síl·labes té «pàgina»?", ["3", "2", "4"], "3", "pà-gi-na."),
    c("Quantes síl·labes té «cançó»?", ["2", "1", "3"], "2", "can-çó."),
    c("Quina és la síl·laba tònica de «cafè»?", ["fè", "ca"], "fè", "ca-FÈ."),
    c("Quina és la síl·laba tònica de «casa»?", ["ca", "sa"], "ca", "CA-sa."),
    c("Quina és la síl·laba tònica de «música»?", ["mú", "si", "ca"], "mú", "MÚ-si-ca."),
    c("Quina és la síl·laba tònica de «ordinador»?", ["dor", "or", "di", "na"], "dor", "or-di-na-DOR."),
    c("Quina és la síl·laba tònica de «llibre»?", ["lli", "bre"], "lli", "LLI-bre."),
    c("«cafè» és una paraula…", ["aguda", "plana", "esdrúixola"], "aguda", "La força cau a l'última síl·laba."),
    c("«casa» és una paraula…", ["plana", "aguda", "esdrúixola"], "plana", "La força cau a la penúltima."),
    c("«música» és una paraula…", ["esdrúixola", "aguda", "plana"], "esdrúixola", "La força cau a l'antepenúltima."),
    c("«telèfon» és una paraula…", ["plana", "aguda", "esdrúixola"], "plana", "te-LÈ-fon: penúltima."),
    c("«pàgina» és una paraula…", ["esdrúixola", "plana", "aguda"], "esdrúixola", "PÀ-gi-na."),
    c("«aprovar» és una paraula…", ["aguda", "plana", "esdrúixola"], "aguda", "a-pro-VAR."),
    c("«examen» és una paraula…", ["plana", "aguda", "esdrúixola"], "plana", "e-XA-men."),
    c("«Àfrica» és una paraula…", ["esdrúixola", "plana", "aguda"], "esdrúixola", "À-fri-ca."),
    c("Quin signe porta la vocal de «cafè»?", ["accent greu (`)", "accent agut (´)", "dièresi (¨)"], "accent greu (`)", "è: accent greu."),
    c("Quin signe porta la vocal de «cançó»?", ["accent agut (´)", "accent greu (`)", "dièresi (¨)"], "accent agut (´)", "ó: accent agut."),
    c("Quines vocals poden portar accent greu?", ["a, e, o", "i, u", "només a"], "a, e, o", "à, è, ò."),
    c("Quin accent porta sempre la «i»?", ["agut (í)", "greu (ì)"], "agut (í)", "i i u: només agut."),
    c("L'accent gràfic mai no va sobre…", ["una consonant", "una vocal", "la síl·laba tònica"], "una consonant", "Només es posa sobre vocals."),
    c("Una paraula d'una sola síl·laba és…", ["un monosíl·lab", "una aguda", "una plana"], "un monosíl·lab", "pa, mal, bo."),
    g("La síl·laba que sona més forta es diu síl·laba ___.", ["tònica"], "Síl·laba tònica."),
    g("Una paraula amb la força a l'última síl·laba és ___.", ["aguda"], "Aguda."),
    g("Una paraula amb la força a la penúltima síl·laba és ___.", ["plana"], "Plana."),
    g("Una paraula amb la força a l'antepenúltima síl·laba és ___.", ["esdrúixola"], "Esdrúixola."),
    t("Separa en síl·labes (amb guionets): «telèfon»", ["te-lè-fon"], "3 síl·labes."),
    t("Separa en síl·labes (amb guionets): «música»", ["mú-si-ca"], "3 síl·labes."),
    t("Separa en síl·labes (amb guionets): «ordinador»", ["or-di-na-dor"], "4 síl·labes."),
    t("Separa en síl·labes (amb guionets): «pàgina»", ["pà-gi-na"], "3 síl·labes."),
    t("Separa en síl·labes (amb guionets): «cotxe»", ["cot-xe"], "2 síl·labes."),
    t("Separa en síl·labes (amb guionets): «treball»", ["tre-ball"], "2 síl·labes.")
  ],
  dictation: ["El cafè és molt calent.", "Aquesta música m'agrada.", "Tinc un telèfon nou.", "Demà tinc examen.", "Aquesta cançó és molt bonica.", "L'ordinador és a la taula."]
};

const A2: Basic = {
  id: "a2", n: 2, title: "Les paraules agudes", goal: "Saber quan s'accentua una paraula aguda (cafè, camí, després) i quan no (ordinador, treball).",
  cards: [
    { title: "Repàs: l'aguda", html: `<p>Una <b>aguda</b> té la força a l'<b>última</b> síl·laba: <i>ca-<b>fè</b>, ca-<b>mí</b>, es-<b>tàs</b>, des-<b>prés</b></i>.</p><p>No totes porten accent. Depèn de <b>com acaben</b>.</p>` },
    { title: "La regla de les agudes", html: `<div class="tip"><b>Una aguda s'accentua si acaba en vocal (a, e, i, o, u) o en vocal + s (as, es, is, os, us).</b></div><table><tr><th>Final</th><th>Exemples</th></tr><tr><td><b>-a</b></td><td>sofà, demà, està</td></tr><tr><td><b>-e</b></td><td>també, perquè, cafè</td></tr><tr><td><b>-i</b></td><td>camí, aquí, així</td></tr><tr><td><b>-o</b></td><td>cançó, nació, raó</td></tr><tr><td><b>-u</b></td><td>ningú, comú</td></tr><tr><td><b>-as, -es, -is, -os, -us</b></td><td>estàs, després, anglès, anís, famós, autobús</td></tr></table><p>(També <b>-en</b> i <b>-in</b>: <i>comprèn, Berlín</i>; són casos poc freqüents.)</p>` },
    { title: "Agudes que NO s'accentuen", html: `<p>Si l'aguda acaba en <b>consonant</b> (que no sigui la -s precedida de vocal), <b>no porta accent</b>:</p><ul><li><i>ordinador, treball, aprovar, animal, ciutat, final</i></li><li><b>Tots els infinitius</b> en -ar, -er, -ir: <i>parlar, menjar, sortir</i></li><li><b>Plurals en -ns, -rs, -ts</b>: <i>cançons, camins, papers, ciutats</i></li></ul>` },
    { title: "Plurals: la regla canvia amb l'acabament", html: `<p>Aplica la regla a la <b>paraula tal com queda</b>:</p><table><tr><th>Singular</th><th>Plural</th><th>Per què</th></tr><tr><td>cafè</td><td>cafè<b>s</b></td><td>acaba en -es: accent</td></tr><tr><td>sofà</td><td>sofà<b>s</b></td><td>acaba en -as: accent</td></tr><tr><td>cançó</td><td>cançon<b>s</b></td><td>acaba en -ns: <b>sense accent</b></td></tr><tr><td>camí</td><td>camin<b>s</b></td><td>acaba en -ns: <b>sense accent</b></td></tr><tr><td>nació</td><td>nacion<b>s</b></td><td>acaba en -ns: <b>sense accent</b></td></tr></table>` },
    { title: "El futur: l'aplicació més útil", html: `<p>Les formes del futur en <b>-é, -às, -à</b> porten accent perquè són agudes en vocal o -as:</p><table><tr><th></th><th>parlar</th><th>tenir</th></tr><tr><td>jo</td><td>parlaré</td><td>tindré</td></tr><tr><td>tu</td><td>parlaràs</td><td>tindràs</td></tr><tr><td>ell</td><td>parlarà</td><td>tindrà</td></tr><tr><td>nosaltres</td><td>parlarem</td><td>tindrem</td></tr><tr><td>ells</td><td>parlaran</td><td>tindran</td></tr></table><p>Observa: <b>parlarem</b> i <b>parlaran</b> no porten accent (acaben en consonant).</p>` }
  ],
  vocab: [
    { ca: "sofà", es: "sofá" }, { ca: "demà", es: "mañana" }, { ca: "camí", es: "camino" }, { ca: "aquí", es: "aquí" }, { ca: "així", es: "así" }, { ca: "ningú", es: "nadie" },
    { ca: "després", es: "después" }, { ca: "estàs", es: "estás" }, { ca: "autobús", es: "autobús" }, { ca: "nació", es: "nación" }, { ca: "ordinador", es: "ordenador" }, { ca: "treball", es: "trabajo" }
  ],
  items: [
    c("Quina és correcta?", ["sofà", "sofa"], "sofà", "Aguda en vocal -a: accent."),
    c("Quina és correcta?", ["demà", "dema"], "demà", "Aguda en -a: accent."),
    c("Quina és correcta?", ["camí", "cami"], "camí", "Aguda en -i: accent."),
    c("Quina és correcta?", ["aquí", "aqui"], "aquí", "Aguda en -i: accent."),
    c("Quina és correcta?", ["així", "aixi"], "així", "Aguda en -i: accent."),
    c("Quina és correcta?", ["ningú", "ningu"], "ningú", "Aguda en -u: accent."),
    c("Quina és correcta?", ["cançó", "canço"], "cançó", "Aguda en -o: accent."),
    c("Quina és correcta?", ["nació", "nacio"], "nació", "Aguda en -o: accent."),
    c("Quina és correcta?", ["després", "despres"], "després", "Aguda en -es: accent."),
    c("Quina és correcta?", ["estàs", "estas"], "estàs", "Aguda en -as: accent."),
    c("Quina és correcta?", ["autobús", "autobus"], "autobús", "Aguda en -us: accent."),
    c("Quina és correcta?", ["també", "tambe"], "també", "Aguda en -e: accent."),
    c("Quina és correcta?", ["ordinador", "ordinadór", "ordinadòr"], "ordinador", "Aguda en consonant: sense accent."),
    c("Quina és correcta?", ["treball", "trebáll", "trebàll"], "treball", "Aguda en consonant: sense accent."),
    c("Quina és correcta?", ["aprovar", "aprovàr", "aprovár"], "aprovar", "Infinitiu: sense accent."),
    c("Quina és correcta?", ["ciutat", "ciutàt", "ciutát"], "ciutat", "Aguda en consonant: sense accent."),
    c("Quin és el plural correcte de «cançó»?", ["cançons", "cançóns", "canços"], "cançons", "Acaba en -ns: aguda en consonant, sense accent."),
    c("Quin és el plural correcte de «camí»?", ["camins", "camíns", "camís"], "camins", "Acaba en -ns: sense accent."),
    c("Quin és el plural correcte de «cafè»?", ["cafès", "cafes", "cafèns"], "cafès", "Acaba en -es: accent."),
    c("Quin és el plural correcte de «sofà»?", ["sofàs", "sofas", "sofans"], "sofàs", "Acaba en -as: accent."),
    c("Quina forma del futur és correcta?", ["parlaré", "parlare", "parláre"], "parlaré", "Aguda en -e: accent."),
    c("Quina forma del futur és correcta?", ["tindrà", "tindra", "tíndra"], "tindrà", "Aguda en -a: accent."),
    c("Quina forma del futur és correcta?", ["parlaran", "parlarán", "parlarân"], "parlaran", "Acaba en -n: sense accent."),
    g("Demà jo ho ___ (fer).", ["faré"], "Futur 1a persona: faré."),
    g("Demà tu ho ___ (fer).", ["faràs"], "Futur 2a persona: faràs."),
    g("Demà ell ___ (venir).", ["vindrà"], "Futur 3a persona: vindrà."),
    g("Demà ells ___ (venir).", ["vindran"], "Sense accent: acaba en -n."),
    px("Escriu amb accents: «Despres de dinar anirem al cafe.»", ["Després de dinar anirem al cafè."], "després (-es), cafè (-e)."),
    px("Escriu amb accents: «Dema tindre un examen i estudiare molt.»", ["Demà tindré un examen i estudiaré molt."], "demà (-a), tindré (-e), estudiaré (-e)."),
    px("Escriu amb accents: «Aixi no ho podem fer.»", ["Així no ho podem fer."], "així (-i)."),
    px("Escriu amb accents: «Ens veiem aqui dema a la nit.»", ["Ens veiem aquí demà a la nit."], "aquí (-i), demà (-a)."),
    px("Escriu amb accents: «Ningu va venir a la reunio.»", ["Ningú va venir a la reunió."], "ningú (-u), reunió (-o)."),
    px("Escriu amb accents: «Despres us trucare.»", ["Després us trucaré."], "després (-es), trucaré (-e).")
  ],
  dictation: ["Demà tindré un examen.", "Després anirem al cafè.", "Ningú sap quan vindrà.", "Així ho farem.", "Aquí hi ha un sofà nou.", "El camí és llarg."]
};

const A3: Basic = {
  id: "a3", n: 3, title: "Les paraules planes", goal: "Saber quan s'accentua una paraula plana (fàcil, mòbil, exàmens) i quan no (llibre, examen, cotxes).",
  cards: [
    { title: "Repàs: la plana", html: `<p>Una <b>plana</b> té la força a la <b>penúltima</b> síl·laba: <i><b>ca</b>-sa, <b>lli</b>-bre, <b>fà</b>-cil, <b>mò</b>-bil</i>.</p>` },
    { title: "La regla de les planes (la inversa de les agudes)", html: `<div class="tip"><b>Una plana s'accentua quan NO acaba en vocal, ni en vocal + s, ni en -en / -in.</b> És a dir: quan acaba en <b>consonant</b> «forta».</div><table><tr><th>Final</th><th>Exemples</th></tr><tr><td>-l</td><td>fàcil, difícil, útil, mòbil, dèbil, àngel</td></tr><tr><td>-r</td><td>caràcter, càncer</td></tr><tr><td>-c, -t, -m</td><td>lèxic, mèrit, àlbum</td></tr><tr><td>-ns, -rs, -ls</td><td>exàmens, orígens, caràcters, fàcils</td></tr></table>` },
    { title: "Planes que NO s'accentuen", html: `<table><tr><th>Final</th><th>Exemples</th></tr><tr><td><b>vocal</b></td><td>casa, llibre, taula, cotxe, jove</td></tr><tr><td><b>vocal + s</b></td><td>cotxes, llibres, llapis, autobusos</td></tr><tr><td><b>-en, -in</b></td><td>examen, origen, orfen</td></tr></table><div class="tip"><b>Compte:</b> <i>examen</i> no porta accent, però el plural <b>exàmens</b> sí, perquè acaba en -ns (no és -en).</div>` },
    { title: "Pensa-ho com un joc de dos finals", html: `<p>Mira l'<b>últim so</b> de la paraula. Només hi ha dues famílies:</p><ul><li><b>Final «tou»</b> (vocal, vocal + s, -en, -in) → les agudes s'accentuen, les planes <b>no</b>.</li><li><b>Final «dur»</b> (altres consonants) → les agudes <b>no</b> s'accentuen, les planes <b>sí</b>.</li></ul>` },
    { title: "Cuidado amb el castellà", html: `<table><tr><th>Castellà</th><th>Català</th></tr><tr><td>fácil</td><td>fàcil</td></tr><tr><td>móvil</td><td>mòbil</td></tr><tr><td>carácter</td><td>caràcter</td></tr><tr><td>examen</td><td>examen</td></tr><tr><td>joven</td><td>jove</td></tr></table><p>Dues diferències: (1) el castellà només té accent agut, el català també <b>greu</b>; (2) hi ha paraules que en castellà s'accentuen i en català no, o al revés. <b>Aplica la regla catalana</b>, no copiïs el castellà.</p>` }
  ],
  vocab: [
    { ca: "fàcil", es: "fácil" }, { ca: "difícil", es: "difícil" }, { ca: "útil", es: "útil" }, { ca: "mòbil", es: "móvil" }, { ca: "dèbil", es: "débil" }, { ca: "àngel", es: "ángel" },
    { ca: "caràcter", es: "carácter" }, { ca: "lèxic", es: "léxico" }, { ca: "examen", es: "examen" }, { ca: "exàmens", es: "exámenes" }, { ca: "origen", es: "origen" }, { ca: "orígens", es: "orígenes" }
  ],
  items: [
    c("Quina és correcta?", ["fàcil", "facil", "fácil"], "fàcil", "Plana en -l: accent; a: sempre greu."),
    c("Quina és correcta?", ["difícil", "dificil", "dificíl"], "difícil", "Plana en -l: accent a la tònica (dií)."),
    c("Quina és correcta?", ["útil", "util", "utíl"], "útil", "Plana en -l: accent sobre la u tònica."),
    c("Quina és correcta?", ["mòbil", "mobil", "mobíl"], "mòbil", "Plana en -l: accent."),
    c("Quina és correcta?", ["dèbil", "debil", "debíl"], "dèbil", "Plana en -l: accent."),
    c("Quina és correcta?", ["àngel", "angel", "angèl"], "àngel", "Plana en -l: accent."),
    c("Quina és correcta?", ["caràcter", "caracter", "caractèr"], "caràcter", "Plana en -r: accent."),
    c("Quina és correcta?", ["lèxic", "lexic", "lexíc"], "lèxic", "Plana en -c: accent."),
    c("Quina és correcta?", ["llibre", "llíbre", "llibré"], "llibre", "Plana en vocal: sense accent."),
    c("Quina és correcta?", ["cotxe", "cótxe", "cotxé"], "cotxe", "Plana en vocal: sense accent."),
    c("Quina és correcta?", ["taula", "tàula", "taulà"], "taula", "Plana en vocal: sense accent."),
    c("Quina és correcta?", ["examen", "exàmen", "examèn"], "examen", "Plana en -en: sense accent."),
    c("Quina és correcta?", ["origen", "orígen", "origèn"], "origen", "Plana en -en: sense accent."),
    c("Quina és correcta?", ["llapis", "llàpis", "llapís"], "llapis", "Plana en vocal + s (-is): sense accent."),
    c("Quina és correcta?", ["autobusos", "autobúsos", "autobusòs"], "autobusos", "Plana en -os: sense accent."),
    c("Quin és el plural correcte de «examen»?", ["exàmens", "examens", "examèns"], "exàmens", "Acaba en -ns (no en -en): plana en consonant: accent."),
    c("Quin és el plural correcte de «origen»?", ["orígens", "origens", "originès"], "orígens", "Acaba en -ns: accent."),
    c("Quin és el plural correcte de «caràcter»?", ["caràcters", "caracters", "caràctèrs"], "caràcters", "Plana en -rs: accent."),
    c("Quin és el plural correcte de «fàcil»?", ["fàcils", "facils", "fácils"], "fàcils", "Plana en -ls: accent."),
    c("Quin és el plural correcte de «jove»?", ["joves", "jóves", "jovés"], "joves", "Plana en -es: sense accent."),
    c("Una plana s'accentua quan acaba en…", ["consonant «dura» (-l, -r, -c, -ns…)", "vocal", "vocal + s"], "consonant «dura» (-l, -r, -c, -ns…)", "Inversa de les agudes."),
    c("Quina plana NO s'accentua?", ["cotxes", "fàcil", "mòbil"], "cotxes", "-es: vocal + s: sense accent."),
    g("Un examen molt ___ (contrari de «difícil»).", ["fàcil"], "Plana en -l: accent."),
    g("El meu ___ (telèfon portàtil) no funciona.", ["mòbil"], "Plana en -l: accent."),
    g("Un diccionari és molt ___ (que serveix).", ["útil"], "Plana en -l: accent."),
    g("Aprovar els ___ (plural de examen).", ["exàmens"], "Plana en -ns: accent."),
    px("Escriu amb accents: «El nou mobil és molt util.»", ["El nou mòbil és molt útil."], "mòbil, útil: planes en -l."),
    px("Escriu amb accents: «L'examen de dema sera facil.»", ["L'examen de demà serà fàcil."], "demà, serà (agudes), fàcil (plana en -l)."),
    px("Escriu amb accents: «Els examens són difícils.»", ["Els exàmens són difícils."], "exàmens: plana en -ns."),
    px("Escriu amb accents: «El caracter dels orígens.»", ["El caràcter dels orígens."], "caràcter (plana en -r); orígens ja és correcte."),
    px("Escriu amb accents: «Aquest lexic es molt util.»", ["Aquest lèxic és molt útil."], "lèxic, és, útil.")
  ],
  dictation: ["Aquest examen és molt fàcil.", "El nou mòbil és molt útil.", "Els exàmens són difícils.", "El caràcter d'aquest nen és fort.", "Els orígens d'aquesta paraula són llatins.", "Compro un llibre i un llapis."]
};

const A4: Basic = {
  id: "a4", n: 4, title: "Esdrúixoles, monosíl·labs i com canvia l'accent", goal: "Accentuar sempre les esdrúixoles, no accentuar els monosíl·labs i reaplicar la regla quan la paraula canvia (plural, femení, adverbis).",
  cards: [
    { title: "Les esdrúixoles: sempre", html: `<div class="tip"><b>Les esdrúixoles porten SEMPRE accent</b>, sigui quin sigui l'acabament.</div><ul><li><i>música, pàgina, màquina, tècnica, període, Àfrica, Àsia, paciència</i></li><li>Compta des del final: si la força cau a la <b>tercera</b> síl·laba (o abans), accent segur.</li></ul>` },
    { title: "Pas de la regla «-ia / -ua»", html: `<p>A final de paraula, <b>-ia</b> i <b>-ua</b> són <b>dues síl·labes</b> (ri-a, gu-a). Per això aquestes paraules són esdrúixoles i porten accent:</p><table><tr><th>Català</th><th>Castellà</th></tr><tr><td><b>història</b> (his-<b>tò</b>-ri-a)</td><td>historia</td></tr><tr><td><b>família</b> (fa-<b>mí</b>-li-a)</td><td>familia</td></tr><tr><td><b>església</b> (es-<b>glé</b>-si-a)</td><td>iglesia</td></tr><tr><td><b>glòria</b></td><td>gloria</td></tr></table><div class="tip"><b>Atenció:</b> el castellà no accentua <i>historia, familia, iglesia</i>; el català <b>sí</b>. És un dels errors més freqüents.</div>` },
    { title: "Els monosíl·labs", html: `<p>Una sola síl·laba = no hi ha cap altra síl·laba amb qui competir: <b>no porten accent</b>.</p><ul><li><i>pa, mal, bo, cap, sol, mar, vol, riu, seu, tu, ell, mi</i></li></ul><p>Les úniques <b>excepcions</b> són els <b>accents diacrítics</b> (bé, és, què, sí, són…), que veurem a la lliçó 7.</p><div class="tip"><b>Compte:</b> en castellà s'escriu <i>tú, él, mí</i>. En català <b>no</b>: <i>tu, ell, mi</i>.</div>` },
    { title: "Quan la paraula canvia, la regla es reaplica", html: `<table><tr><th>Paraula</th><th>Canvi</th><th>Resultat</th></tr><tr><td>nació</td><td>plural</td><td>nacions (sense accent)</td></tr><tr><td>camí</td><td>plural</td><td>camins</td></tr><tr><td>francès</td><td>femení / plural</td><td>francesa, francesos</td></tr><tr><td>examen</td><td>plural</td><td>exàmens</td></tr><tr><td>origen</td><td>plural</td><td>orígens</td></tr><tr><td>país</td><td>plural</td><td>països</td></tr><tr><td>fàcil</td><td>plural</td><td>fàcils</td></tr></table><p><b>Mètode:</b> no copiïs l'accent de l'altra forma; torna a classificar la paraula nova.</p>` },
    { title: "Els adverbis en -ment", html: `<p>Els adverbis en <b>-ment</b> es formen amb l'adjectiu <b>femení</b> + <b>-ment</b> i <b>conserven l'accent</b> de l'adjectiu:</p><ul><li><i>fàcil → <b>fàcilment</b></i></li><li><i>ràpid → <b>ràpidament</b></i></li><li><i>difícil → <b>difícilment</b></i></li><li><i>únic → <b>únicament</b></i></li><li><i>bàsic → <b>bàsicament</b></i></li></ul>` }
  ],
  vocab: [
    { ca: "música", es: "música" }, { ca: "pàgina", es: "página" }, { ca: "màquina", es: "máquina" }, { ca: "història", es: "historia" }, { ca: "família", es: "familia" }, { ca: "església", es: "iglesia" },
    { ca: "països", es: "países" }, { ca: "nacions", es: "naciones" }, { ca: "fàcilment", es: "fácilmente" }, { ca: "ràpidament", es: "rápidamente" }, { ca: "únicament", es: "únicamente" }, { ca: "bàsicament", es: "básicamente" }
  ],
  items: [
    c("Quina és correcta?", ["música", "musica", "musíca"], "música", "Esdrúixola: sempre accent."),
    c("Quina és correcta?", ["pàgina", "pagina", "pagína"], "pàgina", "Esdrúixola: accent (a: sempre greu)."),
    c("Quina és correcta?", ["història", "historia", "históría"], "història", "Esdrúixola (his-tò-ri-a)."),
    c("Quina és correcta?", ["família", "familia", "famìlia"], "família", "Esdrúixola (fa-mí-li-a)."),
    c("Quina és correcta?", ["església", "esglesia", "esglèsia"], "església", "Esdrúixola (es-glé-si-a)."),
    c("Quina és correcta?", ["màquina", "maquina", "màquína"], "màquina", "Esdrúixola."),
    c("Quina és correcta?", ["Àfrica", "Africa", "Àfrìca"], "Àfrica", "Esdrúixola; les majúscules s'accentuen."),
    c("Les esdrúixoles porten accent…", ["sempre", "mai", "només si acaben en vocal"], "sempre", "Sense excepcions."),
    c("Quin monosíl·lab NO porta accent?", ["mal", "què", "sí"], "mal", "Els monosíl·labs només porten accent si són diacrítics."),
    c("En català, «tu» s'escriu…", ["tu", "tú"], "tu", "Monosíl·lab: sense accent."),
    c("En català, «ell» s'escriu…", ["ell", "él"], "ell", "Monosíl·lab: sense accent."),
    c("Quin és el plural correcte de «nació»?", ["nacions", "nacións", "nacioms"], "nacions", "Acaba en -ns: aguda en consonant."),
    c("Quin és el plural correcte de «país»?", ["països", "paisos", "paísos"], "països", "La i és àtona: dièresi (ï), no accent."),
    c("Quin és el femení de «francès»?", ["francesa", "francèsa", "franchesa"], "francesa", "Plana en vocal: sense accent."),
    c("Quin és el plural de «francès»?", ["francesos", "francèsos", "francesès"], "francesos", "Plana en -os: sense accent."),
    c("Quin és el plural correcte de «mòbil»?", ["mòbils", "mobils", "mòbíls"], "mòbils", "Plana en -ls: accent."),
    c("Quin és l'adverbi de «fàcil»?", ["fàcilment", "facilment", "fàcilmént"], "fàcilment", "L'adverbi conserva l'accent de l'adjectiu."),
    c("Quin és l'adverbi de «ràpid»?", ["ràpidament", "rapidament", "ràpidamént"], "ràpidament", "Conserva l'accent."),
    c("Quin és l'adverbi de «difícil»?", ["difícilment", "dificilment", "dificílment"], "difícilment", "Conserva l'accent."),
    c("Quin és l'adverbi de «únic»?", ["únicament", "unicament", "únícament"], "únicament", "Conserva l'accent."),
    g("L'adverbi de «bàsic» és ___.", ["bàsicament"], "Conserva l'accent."),
    g("El plural de «examen» és ___.", ["exàmens"], "Plana en -ns."),
    g("El plural de «camí» és ___.", ["camins"], "Aguda en -ns: sense accent."),
    g("El plural de «fàcil» és ___.", ["fàcils"], "Plana en -ls."),
    f("Corregeix: «Estudiem historia a classe.»", ["història"], "Esdrúixola: accent."),
    f("Corregeix: «Tinc una familia gran.»", ["família"], "Esdrúixola."),
    f("Corregeix: «Visitarem l'esglesia.»", ["església"], "Esdrúixola."),
    px("Escriu amb accents: «Resoldrem el problema rapidament i facilment.»", ["Resoldrem el problema ràpidament i fàcilment."], "Els adverbis conserven l'accent de l'adjectiu."),
    px("Escriu amb accents: «La historia de la familia és llarga.»", ["La història de la família és llarga."], "Esdrúixoles."),
    px("Escriu amb accents: «Visitarem l'esglesia i la biblioteca.»", ["Visitarem l'església i la biblioteca."], "Església és esdrúixola."),
    px("Escriu amb accents: «Tu i ell sou amics.»", ["Tu i ell sou amics."], "Cap accent: monosíl·labs no diacrítics.")
  ],
  dictation: ["La història de la família és llarga.", "Visitarem l'església aquesta tarda.", "Resoldrem el problema ràpidament.", "Aquesta pàgina és molt útil.", "Tu i ell sou amics.", "Els països tenen moltes nacions."]
};

const A5: Basic = {
  id: "a5", n: 5, title: "Accent obert i tancat: à, è, é, ò, ó", goal: "Distingir l'accent greu (so obert) de l'agut (so tancat) a les paraules més freqüents.",
  cards: [
    { title: "Dos sons, dos signes", html: `<p>La <b>e</b> i la <b>o</b> tòniques tenen <b>dos sons</b>:</p><table><tr><th></th><th>So obert</th><th>So tancat</th></tr><tr><td><b>e</b></td><td><b>è</b> · pèsol, mèrit</td><td><b>é</b> · també, després</td></tr><tr><td><b>o</b></td><td><b>ò</b> · això, mòbil</td><td><b>ó</b> · cançó, balcó</td></tr></table><p>El signe <b>greu</b> (&#96;) marca el so <b>obert</b>; l'<b>agut</b> (´) marca el <b>tancat</b>. La <b>a</b> sempre és greu (à); la <b>i</b> i la <b>u</b> sempre són agudes (í, ú).</p>` },
    { title: "Com ho sé? Dues pistes i una llista", html: `<p><b>Pista 1:</b> escolta't dir la paraula. Obre la boca? (è, ò). La tens més tancada? (é, ó).</p><p><b>Pista 2:</b> els acabats <b>-ió</b> sempre són <b>ó</b> tancada: <i>nació, estació, informació, lliçó</i>.</p><p><b>Llista a memoritzar</b> (paraules freqüents):</p><table><tr><th>è (oberta)</th><th>é (tancada)</th><th>ò (oberta)</th><th>ó (tancada)</th></tr><tr><td>cafè<br>perquè<br>què<br>pèsol<br>mèrit<br>matèria<br>telèfon</td><td>també<br>després<br>només<br>accés<br>bé<br>créixer<br>cérvol</td><td>això<br>mòbil<br>òpera<br>còmode<br>pròleg<br>mòdul<br>repòs<br>arròs</td><td>cançó<br>balcó<br>lliçó<br>estómac<br>córrer<br>fórmula<br>cantó<br>pastós</td></tr></table>` },
    { title: "Parelles que confonem", html: `<ul><li><b>després</b> (adverbi, «luego») ≠ <b>desprès</b> (participi de <i>desprendre</i>, «desprendido»).</li><li><b>només</b> (<i>solamente</i>): é tancada.</li><li><b>perquè</b> (<i>porque</i>, <i>para que</i>): è oberta. ≠ <b>per què</b> (pregunta: <i>¿por qué?</i>).</li><li><b>què</b> (pronom interrogatiu): è oberta, i és un accent diacrític.</li></ul><p><b>Nota:</b> la norma també accepta, en valencià occidental, l'accent agut per a algunes paraules (café, interés). Aquí fem servir la forma estàndard, segura a tots els exàmens.</p>` },
    { title: "Estratègia per a l'examen", html: `<p>Si dubtes entre è/é o ò/ó, el <b>risc més gran no és el signe</b>, sinó <b>oblidar l'accent</b>. Posa l'accent amb la <b>regla</b> (aguda/plana/esdrúixola) i, si dubtes del signe, tria el de la <b>llista</b> que has memoritzat.</p>` }
  ],
  vocab: [
    { ca: "cafè", es: "café" }, { ca: "perquè", es: "porque" }, { ca: "també", es: "también" }, { ca: "després", es: "después" }, { ca: "només", es: "solo, solamente" }, { ca: "això", es: "eso" },
    { ca: "mòbil", es: "móvil" }, { ca: "cançó", es: "canción" }, { ca: "balcó", es: "balcón" }, { ca: "lliçó", es: "lección" }, { ca: "informació", es: "información" }, { ca: "estació", es: "estación" }
  ],
  items: [
    c("Quin signe marca el so obert d'una e o o?", ["L'accent greu (`)", "L'accent agut (´)", "La dièresi (¨)"], "L'accent greu (`)", "Greu = obert."),
    c("Quin signe marca el so tancat d'una e o o?", ["L'accent agut (´)", "L'accent greu (`)", "La dièresi (¨)"], "L'accent agut (´)", "Agut = tancat."),
    c("Quina paraula s'escriu amb é tancada?", ["només", "pèsol", "mèrit"], "només", "només: é tancada."),
    c("Quina paraula s'escriu amb é tancada?", ["després", "pèsol", "mèrit"], "després", "després: é tancada."),
    c("Quina paraula s'escriu amb é tancada?", ["també", "matèria", "telèfon"], "també", "també: é tancada."),
    c("Quina paraula s'escriu amb è oberta?", ["pèsol", "només", "després"], "pèsol", "pèsol: è oberta."),
    c("Quina paraula s'escriu amb è oberta?", ["matèria", "només", "també"], "matèria", "matèria: è oberta."),
    c("Quina paraula s'escriu amb è oberta?", ["telèfon", "només", "accés"], "telèfon", "telèfon: è oberta."),
    c("Quina paraula s'escriu amb ò oberta?", ["això", "cançó", "balcó"], "això", "això: ò oberta."),
    c("Quina paraula s'escriu amb ò oberta?", ["mòbil", "estómac", "córrer"], "mòbil", "mòbil: ò oberta."),
    c("Quina paraula s'escriu amb ò oberta?", ["òpera", "estómac", "fórmula"], "òpera", "òpera: ò oberta."),
    c("Quina paraula s'escriu amb ó tancada?", ["cançó", "mòdul", "pròleg"], "cançó", "cançó: ó tancada."),
    c("Quina paraula s'escriu amb ó tancada?", ["balcó", "còmode", "repòs"], "balcó", "balcó: ó tancada."),
    c("Quina paraula s'escriu amb ó tancada?", ["lliçó", "arròs", "mòbil"], "lliçó", "lliçó: ó tancada."),
    c("Els acabats en -ió porten…", ["ó tancada", "ò oberta", "o sense accent"], "ó tancada", "nació, estació, informació."),
    c("Quina és correcta? (adverbi «luego»)", ["després", "desprès"], "després", "desprès és el participi de desprendre."),
    c("Quina és correcta? («solamente»)", ["només", "nomès", "nomes"], "només", "només: é tancada."),
    c("Quina és correcta? («porque»)", ["perquè", "per que", "per què"], "perquè", "Una sola paraula, è oberta."),
    c("Quina és correcta? (pregunta «¿por qué?»)", ["Per què vens?", "Perquè vens?", "Per que vens?"], "Per què vens?", "Pregunta: per + què (diacrític)."),
    c("Quina és correcta?", ["informació", "informacio", "informatió"], "informació", "-ió: ó tancada."),
    c("Quina és correcta?", ["estació", "estacio", "estasió"], "estació", "Aguda en -o: accent."),
    c("Quina és correcta?", ["això", "aixó", "aixo"], "això", "ò oberta."),
    c("Quina és correcta?", ["balcó", "balcò", "balco"], "balcó", "ó tancada."),
    g("Aquest ___ (telèfon portàtil) és nou.", ["mòbil"], "ò oberta."),
    g("No m'agrada ___ (això) gens.", ["això"], "ò oberta."),
    g("Vam anar al ___ (balcó) a prendre el sol.", ["balcó"], "ó tancada."),
    g("La ___ (lliçó) d'avui és sobre els accents.", ["lliçó"], "ó tancada."),
    px("Escriu amb accents: «Despres de classe tambe aniré al cafe.»", ["Després de classe també aniré al cafè."], "després, també (é); cafè (è)."),
    px("Escriu amb accents: «Nomes vull aixo.»", ["Només vull això."], "només (é); això (ò)."),
    px("Escriu amb accents: «Aquesta canço es nova.»", ["Aquesta cançó és nova."], "cançó (ó); és (diacrític)."),
    px("Escriu amb accents: «Sortim al balco a prendre el cafe.»", ["Sortim al balcó a prendre el cafè."], "balcó (ó); cafè (è).")
  ],
  dictation: ["Després de classe també aniré al cafè.", "Només vull això.", "Aquesta cançó és nova.", "Sortim al balcó a prendre el sol.", "La lliçó d'avui és sobre els accents.", "El meu mòbil és nou."]
};

const A6: Basic = {
  id: "a6", n: 6, title: "La dièresi: ï i ü", goal: "Saber quan una i o una u porta dièresi (veïna, països, llengües, traduïm) i quan no (reina, cuina, traduir).",
  cards: [
    { title: "Què és la dièresi", html: `<p>La <b>dièresi</b> (¨) només es posa sobre la <b>i</b> i la <b>u</b>: <b>ï, ü</b>. <b>No és un accent</b>: no diu quina síl·laba sona més forta. Fa una altra feina: <b>indica com es pronuncia</b> la i o la u.</p>` },
    { title: "Les tres feines de la dièresi", html: `<ol><li><b>Fa sonar la u</b> darrere de <b>q</b> o <b>g</b> abans de <b>e, i</b>: <i>llengües, pingüí, qüestió, aigües</i>. (Sense dièresi, la u no es llegiria: <i>guerra, quilo</i>.)</li><li><b>Separa dues vocals</b> que podrien fer un diftong: <i>veïna, raïm, països, saüc, diürn, paüra, Raül</i>.</li><li><b>Marca una i/u vocal</b> (no consonant) en formes verbals: <i>reduïa, conduïa, agraïen, traduïm</i>.</li></ol>` },
    { title: "Diftong o hiat? La clau", html: `<p><b>Diftong:</b> dues vocals en <b>una sola síl·laba</b> → no hi ha dièresi: <i>rei-na, cui-na, peix, ai-re, buit, ai-gua</i>.</p><p><b>Hiat:</b> dues vocals en <b>dues síl·labes</b>, i la segona és àtona → <b>dièresi</b>: <i>ve-ï-na, ra-ïm, pa-ï-sos, pa-ü-ra</i>.</p><div class="tip"><b>Truc de veu:</b> si quan la dius se senten <b>dues vocals separades</b> (ve-ï-na), hi va dièresi. Si es fusionen (rei-na), no.</div>` },
    { title: "Dièresi i accent: l'accent guanya", html: `<p>Si una i o una u ja porta <b>accent</b>, no porta dièresi: <b>país</b> (no <s>païs</s>), <b>suís</b>, <b>reduíem</b>. Però el plural <b>països</b> (la i ja no és tònica) sí que porta dièresi.</p>` },
    { title: "Quan NO hi ha dièresi", html: `<ul><li><b>Infinitiu, gerundi, futur i condicional</b> dels verbs en -ir: <i>conduir, traduint, traduiré, traduiria</i>.</li><li>Paraules amb <b>prefix en vocal</b>: <i>reunió, preuniversitari</i>.</li><li>Acabats en <b>-us / -um</b> llatins: <i>Màrius, linòleum</i>.</li><li>Acabats en <b>-isme / -ista</b>: <i>altruista, egoisme</i>.</li></ul>` }
  ],
  vocab: [
    { ca: "la dièresi", es: "la diéresis" }, { ca: "el diftong", es: "el diptongo" }, { ca: "l'hiat", es: "el hiato" }, { ca: "veïna", es: "vecina" }, { ca: "raïm", es: "uva" }, { ca: "països", es: "países" },
    { ca: "llengües", es: "lenguas" }, { ca: "pingüí", es: "pingüino" }, { ca: "qüestió", es: "cuestión" }, { ca: "traduïm", es: "traducimos" }, { ca: "paüra", es: "miedo, pavor" }, { ca: "aigües", es: "aguas" }
  ],
  items: [
    c("La dièresi només es posa sobre…", ["i, u", "a, e, o", "consonants"], "i, u", "ï, ü."),
    c("La dièresi és un accent?", ["No, indica la pronúncia", "Sí, igual que l'accent greu"], "No, indica la pronúncia", "No marca la síl·laba tònica."),
    c("Quina és correcta?", ["veïna", "veina"], "veïna", "ve-ï-na: dues vocals separades."),
    c("Quina és correcta?", ["raïm", "raim"], "raïm", "ra-ïm: hiat."),
    c("Quina és correcta?", ["països", "paisos"], "països", "pa-ï-sos: la i és àtona."),
    c("Quina és correcta?", ["llengües", "llengues"], "llengües", "g + ü + e: la u sona."),
    c("Quina és correcta?", ["pingüí", "pinguí"], "pingüí", "g + ü + i: la u sona."),
    c("Quina és correcta?", ["qüestió", "questió"], "qüestió", "q + ü + e: la u sona."),
    c("Quina és correcta?", ["aigües", "aigues"], "aigües", "g + ü + e."),
    c("Quina és correcta?", ["saüc", "sauc"], "saüc", "sa-üc: hiat."),
    c("Quina és correcta?", ["paüra", "paura"], "paüra", "pa-ü-ra: hiat."),
    c("Quina és correcta?", ["Raül", "Raul"], "Raül", "Ra-ül: hiat."),
    c("Quina és correcta?", ["traduïm", "traduim"], "traduïm", "Forma verbal amb i vocal."),
    c("Quina és correcta?", ["conduïa", "conduia"], "conduïa", "Imperfet de conduir."),
    c("Quina és correcta?", ["agraïen", "agraien"], "agraïen", "Imperfet d'agrair."),
    c("Quina és correcta?", ["reina", "reïna"], "reina", "Diftong: sense dièresi."),
    c("Quina és correcta?", ["cuina", "cuïna"], "cuina", "Diftong: sense dièresi."),
    c("Quina és correcta?", ["traduir", "traduïr"], "traduir", "Infinitiu: sense dièresi."),
    c("Quina és correcta?", ["traduint", "traduïnt"], "traduint", "Gerundi: sense dièresi."),
    c("Quina és correcta?", ["traduiré", "traduïré"], "traduiré", "Futur: sense dièresi."),
    c("Quina és correcta?", ["reunió", "reüunió"], "reunió", "Prefix en vocal: sense dièresi."),
    c("Quina és correcta?", ["altruista", "altruïsta"], "altruista", "-ista: sense dièresi."),
    c("Quina és correcta?", ["país", "païs"], "país", "Si porta accent, no porta dièresi."),
    c("El plural de «país» és…", ["països", "paísos", "paisos"], "països", "La i ja no és tònica: dièresi."),
    g("El plural de «llengua» és ___.", ["llengües"], "g + ü + e."),
    g("La dona del carrer és la ___ (femení de veí).", ["veïna"], "ve-ï-na."),
    g("Nosaltres ___ (traduir) el text.", ["traduïm"], "Present d'indicatiu: dièresi."),
    px("Escriu amb dièresi i accents: «Les llengues del pais.»", ["Les llengües del país."], "llengües (g + ü + e); país (accent)."),
    px("Escriu amb dièresi: «La veina té raim.»", ["La veïna té raïm."], "Hiat: veïna, raïm."),
    px("Escriu amb dièresi: «Nosaltres traduim aquest text.»", ["Nosaltres traduïm aquest text."], "Present de traduir."),
    px("Escriu amb dièresi i accents: «Els paisos tenen moltes llengues.»", ["Els països tenen moltes llengües."], "països, llengües."),
    px("Escriu amb dièresi i accents: «Aquesta questio és complicada.»", ["Aquesta qüestió és complicada."], "qüestió: q + ü + e; accent a -ó.")
  ],
  dictation: ["La veïna té raïm a casa.", "Els països tenen moltes llengües.", "Nosaltres traduïm aquest text.", "Aquesta qüestió és complicada.", "El pingüí viu al sud.", "La cuina de casa és gran."]
};

const A7: Basic = {
  id: "a7", n: 7, title: "Els accents diacrítics: les 15 parelles", goal: "Escriure bé les 15 parelles (bé/be, és/es, què/que, sí/si…) i saber que dona i adeu ja no porten accent.",
  cards: [
    { title: "Què és un accent diacrític", html: `<p>Un <b>accent diacrític</b> distingeix dues paraules <b>iguals</b> d'una sola síl·laba però amb significat diferent. L'ortografia actual (IEC 2016) només en manté <b>15 parelles</b>:</p><table><tr><th>Amb accent</th><th>Sense accent</th></tr><tr><td><b>bé</b> (adverbi)</td><td><b>be</b> (animal; la lletra b)</td></tr><tr><td><b>déu</b> (divinitat)</td><td><b>deu</b> (10; font; del verb deure)</td></tr><tr><td><b>és</b> (verb ser)</td><td><b>es</b> (pronom)</td></tr><tr><td><b>mà</b> (part del cos)</td><td><b>ma</b> (possessiu)</td></tr><tr><td><b>més</b> (quantitat)</td><td><b>mes</b> (de l'any)</td></tr><tr><td><b>món</b> (planeta)</td><td><b>mon</b> (possessiu antic)</td></tr><tr><td><b>pèl</b> (cabell)</td><td><b>pel</b> (per + el)</td></tr><tr><td><b>què</b> (pronom)</td><td><b>que</b> (conjunció/relatiu)</td></tr><tr><td><b>sé</b> (saber)</td><td><b>se</b> (pronom)</td></tr><tr><td><b>sí</b> (afirmació)</td><td><b>si</b> (condició)</td></tr><tr><td><b>sòl</b> (terra)</td><td><b>sol</b> (astre; sol·lit)</td></tr><tr><td><b>són</b> (verb ser, 3a pl.)</td><td><b>son</b> (somni)</td></tr><tr><td><b>té</b> (verb tenir)</td><td><b>te</b> (pronom; infusió)</td></tr><tr><td><b>ús</b> (utilització)</td><td><b>us</b> (pronom)</td></tr><tr><td><b>vós</b> (tractament)</td><td><b>vos</b> (pronom)</td></tr></table>` },
    { title: "El truc: la paraula «forta» porta l'accent", html: `<p>En cada parella, la paraula amb <b>accent</b> és la <b>forta</b> (verb, adverbi, nom, pronom tònic) i la <b>sense accent</b> és la <b>feble</b> (pronom, article, conjunció, possessiu àton).</p><ul><li><b>és</b> (verb) vs <b>es</b> (pronom feble)</li><li><b>què</b> (pronom tònic) vs <b>que</b> (conjunció)</li><li><b>sí</b> (afirmació) vs <b>si</b> (condició)</li><li><b>té</b> (verb) vs <b>te</b> (pronom)</li><li><b>pèl</b> (nom) vs <b>pel</b> (contracció àtona)</li></ul>` },
    { title: "Una frase per recordar cada parella", html: `<ul><li><b>bé:</b> Ho has fet molt <b>bé</b>.</li><li><b>déu:</b> Els grecs adoraven un <b>déu</b> del sol. · Tinc <b>deu</b> euros.</li><li><b>és:</b> Ell <b>és</b> mestre. · Ell <b>es</b> renta les mans.</li><li><b>mà:</b> Em fa mal la <b>mà</b>. · <b>Ma</b> mare és professora.</li><li><b>més:</b> Vull <b>més</b> aigua. · El <b>mes</b> de març.</li><li><b>pèl:</b> Té el <b>pèl</b> llarg. · Passem <b>pel</b> carrer.</li><li><b>què:</b> <b>Què</b> vols? · Diu <b>que</b> vindrà. · De <b>què</b> parles?</li><li><b>sé:</b> <b>Sé</b> la resposta. · <b>Se</b>'n va anar.</li><li><b>sí:</b> <b>Sí</b>, vindré. · <b>Si</b> plou, no sortirem.</li><li><b>són:</b> Ells <b>són</b> amics. · Tinc molta <b>son</b>.</li><li><b>té:</b> Ella <b>té</b> un gos. · <b>Te</b>'l dono demà.</li><li><b>ús:</b> L'<b>ús</b> del mòbil. · <b>Us</b> truco demà.</li></ul>` },
    { title: "Atenció: ja no porten accent", html: `<ul><li>❌ <s>dóna</s> → ✅ <b>dona</b> (verb i nom): <i>La Marta et <b>dona</b> el llibre. · Una <b>dona</b> valenta.</i></li><li>❌ <s>adéu</s> → ✅ <b>adeu</b>: <i>Adeu, fins demà!</i></li></ul><p>Els plurals de les parelles mantenen l'accent: <i>béns, déus, pèls, quès, sís, sòls</i>.</p><div class="tip"><b>Diferències amb el castellà:</b> l'accent diacrític castellà (<i>tú, él, mí, sólo</i>) <b>no</b> existeix en català: <i>tu, ell, mi</i>. I «<i>solamente</i>» és <b>només</b>.</div>` },
    { title: "Pregunta i resposta: què, per què, perquè", html: `<ul><li><b>Què</b> vols? (pregunta, amb accent)</li><li><b>Per què</b> vens? (pregunta, dues paraules)</li><li><b>Perquè</b> m'ho han demanat. (resposta: «porque», una paraula)</li><li><b>Perquè</b> pugui venir. («para que»)</li><li>El llibre <b>que</b> llegeixo. (relatiu sense preposició)</li><li>El llibre de <b>què</b> parlo. (relatiu amb preposició)</li></ul>` }
  ],
  vocab: [
    { ca: "bé / be", es: "bien / cordero" }, { ca: "és / es", es: "es / se" }, { ca: "mà / ma", es: "mano / mi" }, { ca: "més / mes", es: "más / mes" }, { ca: "pèl / pel", es: "pelo / por el" }, { ca: "què / que", es: "qué / que" },
    { ca: "sé / se", es: "sé / se" }, { ca: "sí / si", es: "sí / si" }, { ca: "són / son", es: "son / sueño" }, { ca: "té / te", es: "tiene / te" }, { ca: "ús / us", es: "uso / os" }, { ca: "deu / déu", es: "diez / dios" }
  ],
  items: [
    c("Quina frase és correcta?", ["Ho has fet molt bé.", "Ho has fet molt be."], "Ho has fet molt bé.", "Adverbi: bé."),
    c("Quina frase és correcta?", ["Tinc deu euros.", "Tinc déu euros."], "Tinc deu euros.", "El número és deu."),
    c("Quina frase és correcta?", ["Ell és mestre.", "Ell es mestre."], "Ell és mestre.", "Verb ser: és."),
    c("Quina frase és correcta?", ["Ell es renta les mans.", "Ell és renta les mans."], "Ell es renta les mans.", "Pronom reflexiu: es."),
    c("Quina frase és correcta?", ["Em fa mal la mà.", "Em fa mal la ma."], "Em fa mal la mà.", "Part del cos: mà."),
    c("Quina frase és correcta?", ["Ma mare és professora.", "Mà mare és professora."], "Ma mare és professora.", "Possessiu: ma."),
    c("Quina frase és correcta?", ["Vull més aigua.", "Vull mes aigua."], "Vull més aigua.", "Quantitat: més."),
    c("Quina frase és correcta?", ["Març és el tercer mes de l'any.", "Març és el tercer més de l'any."], "Març és el tercer mes de l'any.", "Mes de l'any: sense accent."),
    c("Quina frase és correcta?", ["Té el pèl llarg.", "Té el pel llarg."], "Té el pèl llarg.", "Cabell: pèl."),
    c("Quina frase és correcta?", ["Passem pel carrer.", "Passem pèl carrer."], "Passem pel carrer.", "per + el: pel."),
    c("Quina frase és correcta?", ["Què vols?", "Que vols?"], "Què vols?", "Pronom interrogatiu: què."),
    c("Quina frase és correcta?", ["Diu que vindrà.", "Diu què vindrà."], "Diu que vindrà.", "Conjunció: que."),
    c("Quina frase és correcta?", ["No sé de què parles.", "No se de que parles.", "No sé de que parles."], "No sé de què parles.", "sé (saber) i de què (preposició + pronom)."),
    c("Quina frase és correcta?", ["Sí, vindré.", "Si, vindré."], "Sí, vindré.", "Afirmació: sí."),
    c("Quina frase és correcta?", ["Si plou, no sortirem.", "Sí plou, no sortirem."], "Si plou, no sortirem.", "Condició: si."),
    c("Quina frase és correcta?", ["Ells són amics.", "Ells son amics."], "Ells són amics.", "Verb ser: són."),
    c("Quina frase és correcta?", ["Tinc molta son.", "Tinc molta són."], "Tinc molta son.", "Somni: son."),
    c("Quina frase és correcta?", ["Ella té un gos.", "Ella te un gos."], "Ella té un gos.", "Verb tenir: té."),
    c("Quina frase és correcta?", ["Te'l dono demà.", "Té'l dono demà."], "Te'l dono demà.", "Pronom: te."),
    c("Quina frase és correcta?", ["L'ús del mòbil.", "L'us del mòbil."], "L'ús del mòbil.", "Utilització: ús."),
    c("Quina frase és correcta?", ["Us truco demà.", "Ús truco demà."], "Us truco demà.", "Pronom: us."),
    c("Quina frase és correcta?", ["Sé la resposta.", "Se la resposta."], "Sé la resposta.", "Verb saber: sé."),
    c("Quina forma és correcta des del 2017?", ["dona", "dóna"], "dona", "L'accent diacrític de dona/dóna s'ha eliminat."),
    c("Quina forma és correcta?", ["adeu", "adéu"], "adeu", "Adeu ja no porta accent."),
    c("En català, el pronom «tu» s'escriu…", ["tu", "tú"], "tu", "No hi ha diacrític: tu."),
    c("En català, «solamente» és…", ["només", "sólo", "solo"], "només", "Cap «sólo»: només."),
    g("Ell ___ (verb ser) professor.", ["és"], "Verb ser."),
    g("Ells ___ (verb ser) professors.", ["són"], "Verb ser, 3a persona plural."),
    g("Ella ___ (verb tenir) un gos.", ["té"], "Verb tenir."),
    g("Jo ___ (verb saber) la resposta.", ["sé"], "Verb saber."),
    g("Vols ___ (quantitat) aigua?", ["més"], "Quantitat: més."),
    g("Em fa mal la ___ (part del cos).", ["mà"], "Part del cos."),
    px("Escriu amb accents: «Ell es el meu germa.»", ["Ell és el meu germà."], "és (verb), germà (aguda en -a)."),
    px("Escriu amb accents: «Si, sé que tens mes de deu anys.»", ["Sí, sé que tens més de deu anys."], "Sí, sé, més; deu (número) sense accent."),
    px("Escriu amb accents: «Que vols que et digui?»", ["Què vols que et digui?"], "Què (interrogatiu) + que (conjunció)."),
    px("Escriu amb accents: «No se que fer.»", ["No sé què fer."], "sé (saber) + què (pronom)."),
    px("Escriu amb accents: «El pel del gos es mes llarg.»", ["El pèl del gos és més llarg."], "pèl, és, més.")
  ],
  dictation: ["Ho has fet molt bé.", "Ell és el meu germà.", "No sé què fer.", "Si plou, no sortirem.", "Ella té un gos.", "La Marta et dona el llibre."]
};

const A8: Basic = {
  id: "a8", n: 8, title: "Revisar els accents d'un text: el mètode TONA", goal: "Aplicar tot el que has après amb un mètode de revisió de quatre passos i detectar els errors d'accent més freqüents.",
  cards: [
    { title: "El mètode TONA (quatre passos)", html: `<table><tr><th></th><th>Pas</th><th>Què faig</th></tr><tr><td><b>T</b></td><td><b>T</b>roba les síl·labes</td><td>Aplaudeix la paraula.</td></tr><tr><td><b>O</b></td><td><b>O</b>n sona més fort?</td><td>Crida-la: troba la síl·laba tònica.</td></tr><tr><td><b>N</b></td><td><b>N</b>om del tipus</td><td>Aguda, plana o esdrúixola?</td></tr><tr><td><b>A</b></td><td><b>A</b>plica la regla</td><td>Mira l'acabament; i comprova els casos especials: diacrítics (bé/be…), dièresi i accent obert/tancat.</td></tr></table>` },
    { title: "Exemple de revisió, pas a pas", html: `<p><b>Text brut:</b> <i>Despres de la reunio, tindre que anar al cafe amb ningu.</i></p><ul><li><b>despres</b> → des-<b>prés</b> (aguda, acaba en -es) → <b>després</b>.</li><li><b>reunio</b> → reu-<b>nió</b> (aguda en -o) → <b>reunió</b>.</li><li><b>tindre</b> → futur 1a pers. «tindré» (aguda en -e) → <b>tindré</b>. <i>(I «tindré que» no existeix: «hauré d'anar».)</i></li><li><b>cafe</b> → ca-<b>fè</b> (aguda en -e) → <b>cafè</b>.</li><li><b>ningu</b> → nin-<b>gú</b> (aguda en -u) → <b>ningú</b>.</li></ul><p><b>Text net:</b> <i>Després de la reunió, hauré d'anar al cafè amb ningú.</i></p>` },
    { title: "Els errors que més surten", html: `<ol><li><b>perque / perquè</b> · <b>tambe / també</b> · <b>despres / després</b> · <b>nomes / només</b> (agudes oblidades)</li><li><b>mes / més</b>, <b>si / sí</b>, <b>es / és</b>, <b>que / què</b> (diacrítics)</li><li><b>dóna / adéu</b> (ja no porten accent)</li><li><b>tú, él, mí</b> (no existeixen en català)</li><li><b>historia, familia, iglesia</b> (esdrúixoles sense accent)</li><li><b>facil, movil, util</b> (planes en -l sense accent)</li><li><b>examens</b> (és <i>exàmens</i>) i <b>origens</b> (és <i>orígens</i>)</li><li><b>pais, paisos</b> (<i>país, països</i>)</li><li><b>llengues, qüestio</b> (dièresi i accent oblidats)</li></ol>` },
    { title: "Català i castellà: el mapa de les diferències", html: `<table><tr><th>Castellà</th><th>Català</th></tr><tr><td>está, aquí</td><td>està, aquí</td></tr><tr><td>información</td><td>informació</td></tr><tr><td>historia</td><td>història</td></tr><tr><td>fácil, móvil</td><td>fàcil, mòbil</td></tr><tr><td>tú, él, mí</td><td>tu, ell, mi</td></tr><tr><td>sólo</td><td>només</td></tr></table><p>Dues regles de seguretat: el català usa també l'accent <b>greu</b> i accentua les <b>esdrúixoles en -ia</b>; no té els diacrítics <i>tú, él, mí</i>.</p>` },
    { title: "Estratègia d'examen i autocorrecció", html: `<ul><li>Els accents s'han d'aprendre per <b>regla</b>, no «a ull». Dona't <b>2 minuts</b> al final per recórrer el text en busca de paraules acabades en vocal, -as, -es, -is, -os, -us (agudes) i en -l, -r, -c (planes).</li><li>Passa la <b>llista de diacrítics</b>: bé, és, més, què, sí, té, sé, són.</li><li>Llegeix en veu baixa els temps verbals del futur: cada <i>-é, -às, -à</i> porta accent.</li><li>Quan dubtis entre è/é o ò/ó, tria el signe de la <b>llista</b> que has memoritzat, però no t'oblidis d'accentuar.</li></ul>` }
  ],
  vocab: [
    { ca: "revisar", es: "revisar" }, { ca: "el mètode", es: "el método" }, { ca: "l'acabament", es: "la terminación" }, { ca: "la regla", es: "la regla" }, { ca: "l'excepció", es: "la excepción" }, { ca: "el diacrític", es: "el diacrítico" },
    { ca: "també", es: "también" }, { ca: "perquè", es: "porque" }, { ca: "ningú", es: "nadie" }, { ca: "història", es: "historia" }, { ca: "fàcil", es: "fácil" }, { ca: "informació", es: "información" }
  ],
  items: [
    c("Què representa la T de TONA?", ["Troba les síl·labes", "Tria el signe", "Tanca l'accent"], "Troba les síl·labes", "Aplaudeix la paraula."),
    c("Què representa la O de TONA?", ["On sona més fort (síl·laba tònica)", "Obre l'accent", "Ordena la frase"], "On sona més fort (síl·laba tònica)", "Crida la paraula."),
    c("Què representa la N de TONA?", ["Nom del tipus: aguda, plana o esdrúixola", "No hi ha accent", "Nombre de lletres"], "Nom del tipus: aguda, plana o esdrúixola", "Classifica."),
    c("Què representa la A de TONA?", ["Aplica la regla i comprova els casos especials", "Afegeix un accent", "Anul·la l'accent"], "Aplica la regla i comprova els casos especials", "Regla d'acabament, diacrítics i dièresi."),
    c("Quina forma és correcta?", ["també", "tambe", "tambè"], "també", "Aguda en -e."),
    c("Quina forma és correcta?", ["perquè", "perque", "per que"], "perquè", "Una paraula, accent en -è."),
    c("Quina forma és correcta?", ["història", "historia"], "història", "Esdrúixola."),
    c("Quina forma és correcta?", ["informació", "información"], "informació", "En català: -ció, sense n."),
    c("Quina forma és correcta?", ["fàcil", "facil", "fácil"], "fàcil", "Plana en -l, accent greu."),
    c("Quina forma és correcta?", ["exàmens", "examens"], "exàmens", "Plana en -ns."),
    c("Quina forma és correcta?", ["països", "paisos"], "països", "Dièresi."),
    c("Quina forma és correcta?", ["llengües", "llengues"], "llengües", "Dièresi."),
    c("Quina forma és correcta?", ["tu", "tú"], "tu", "Cap diacrític."),
    c("Quina forma és correcta?", ["ell", "él"], "ell", "Cap diacrític."),
    c("Quina forma és correcta?", ["està", "esta", "está"], "està", "Aguda en -a: accent greu."),
    c("Quina forma és correcta?", ["dona", "dóna"], "dona", "Ja no porta accent."),
    c("Quina forma és correcta?", ["adeu", "adéu"], "adeu", "Ja no porta accent."),
    c("Quina frase té tots els accents bé?", ["Després de la reunió, anirem al cafè.", "Despres de la reunió, anirem al cafè.", "Després de la reunio, anirem al cafe."], "Després de la reunió, anirem al cafè.", "Agudes en -es, -o i -e."),
    c("Quina frase té tots els accents bé?", ["Demà tindré un examen molt fàcil.", "Dema tindre un examen molt facil.", "Demà tindré un exàmen molt fàcil."], "Demà tindré un examen molt fàcil.", "Examen no s'accentua (plana en -en)."),
    c("Quina frase té tots els accents bé?", ["Ningú sap què passarà.", "Ningu sap que passarà.", "Ningú sap que passara."], "Ningú sap què passarà.", "ningú, què, passarà."),
    c("Quin error té «Aquesta cançó es molt bonica.»?", ["Falta l'accent a «és»", "Sobra l'accent a «cançó»", "Falta la dièresi"], "Falta l'accent a «és»", "Verb ser: és."),
    c("Quin error té «Vull mes aigua.»?", ["Falta l'accent a «més»", "Sobra l'accent", "Falta una coma"], "Falta l'accent a «més»", "Quantitat: més."),
    c("Quin error té «La familia viu aquí.»?", ["Falta l'accent a «família»", "Sobra l'accent a «aquí»", "Falta una coma"], "Falta l'accent a «família»", "Esdrúixola."),
    g("Aquest examen és molt ___ (contrari de «difícil»).", ["fàcil"], "Plana en -l."),
    g("Demà jo ___ (fer) els deures.", ["faré"], "Futur 1a persona."),
    g("Nosaltres ___ (traduir) el text.", ["traduïm"], "Dièresi."),
    px("Escriu amb tots els accents: «Despres de la reunio, tambe aniré al cafe.»", ["Després de la reunió, també aniré al cafè."], "després, reunió, també, cafè."),
    px("Escriu amb tots els accents: «La historia de la familia es llarga.»", ["La història de la família és llarga."], "història, família, és."),
    px("Escriu amb tots els accents: «Dema tindre un examen facil.»", ["Demà tindré un examen fàcil."], "demà, tindré, fàcil; examen sense accent."),
    px("Escriu amb tots els accents: «Les llengues dels paisos son molt diferents.»", ["Les llengües dels països són molt diferents."], "llengües, països, són."),
    px("Escriu amb tots els accents: «Ningu sap que passara dema.»", ["Ningú sap què passarà demà."], "ningú, què, passarà, demà."),
    px("Escriu amb tots els accents: «Aquesta questio no es facil.»", ["Aquesta qüestió no és fàcil."], "qüestió, és, fàcil.")
  ],
  dictation: ["Després de la reunió, també aniré al cafè.", "La història de la família és llarga.", "Les llengües dels països són molt diferents.", "Ningú sap què passarà demà.", "Aquesta qüestió no és fàcil.", "Revisa els accents amb el mètode TONA."]
};

/** Accents des de zero (8 lliçons progressives). */
export const ACCENTS: Basic[] = [A1, A2, A3, A4, A5, A6, A7, A8];
