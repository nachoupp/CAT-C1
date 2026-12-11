/**
 * Expressió B1–B2: connectors, text argumentatiu, per / per a, preposicions i règim, relatius, registre formal.
 */
import type { Basic } from "./basics";
import type { PracticeItem } from "./units";

const c = (q: string, options: string[], answer: string, e: string): PracticeItem => ({ type: "choice", q, options, answer, e });
const g = (q: string, answers: string[], e: string): PracticeItem => ({ type: "gap", q, answers, e });
const f = (q: string, answers: string[], e: string): PracticeItem => ({ type: "fix", q, answers, e });
const t = (q: string, answers: string[], e: string): PracticeItem => ({ type: "transform", q, answers, e });

const E1: Basic = {
  id: "e1", n: 1, title: "Connectors: lligar les idees", goal: "Usar connectors de contrast, causa, conseqüència, addició i ordre, i saber quin mode verbal porten.",
  cards: [
    { title: "Per què calen", html: `<p>Un text sense connectors és una llista de frases soltes. Els connectors diuen <b>quina relació</b> hi ha entre dues idees.</p><table><tr><th>Relació</th><th>Connectors</th></tr><tr><td>Addició</td><td>i, a més, a més a més, també, així mateix</td></tr><tr><td>Contrast</td><td>però, tanmateix, en canvi, no obstant això, ara bé</td></tr><tr><td>Causa</td><td>perquè, ja que, com que, a causa de</td></tr><tr><td>Conseqüència</td><td>per tant, doncs, així doncs, de manera que</td></tr><tr><td>Ordre</td><td>en primer lloc, a continuació, finalment</td></tr><tr><td>Exemple</td><td>per exemple, com ara</td></tr><tr><td>Conclusió</td><td>en conclusió, en definitiva, en resum</td></tr></table>` },
    { title: "Causa: perquè, ja que, com que", html: `<ul><li><b>Perquè</b> va després de la conseqüència: <i>Estic cansada <b>perquè</b> no he dormit.</i></li><li><b>Com que</b> va <b>abans</b> i porta indicatiu: <i><b>Com que</b> no he dormit, estic cansada.</i></li><li><b>Ja que</b> és més formal.</li></ul><p>No diguem <s>degut a que</s>: usem <b>a causa de</b> + nom, <b>perquè</b> + frase.</p>` },
    { title: "Contrast: tot i que, encara que, però", html: `<ul><li><b>Però</b>: <i>És car, però val la pena.</i> Sempre indicatiu.</li><li><b>Encara que</b> / <b>tot i que</b> + subjuntiu (hipotètic) o indicatiu (fet real): <i><b>Encara que</b> plogui, hi aniré.</i></li><li><b>Malgrat</b> / <b>tot i</b> + nom: <i><b>Malgrat</b> la pluja, vam sortir.</i></li></ul>` },
    { title: "Conseqüència i finalitat", html: `<ul><li><b>Per tant, doncs</b>: <i>No té raó; <b>per tant</b>, cal revisar-ho.</i></li><li><b>De manera que</b> + indicatiu (resultat), + subjuntiu (finalitat).</li><li><b>Perquè</b> + subjuntiu (per a que): <i>Ho dic <b>perquè</b> ho entenguis.</i></li></ul>` },
    { title: "Errors típics", html: `<ul><li>❌ <s>No és car, sino barat</s> · ✅ <b>No és car, sinó barat.</b> (sinó, amb accent)</li><li>❌ <s>degut a</s> · ✅ <b>a causa de</b></li><li>❌ <s>Tanmateix, però</s> · ✅ <b>Tanmateix,</b> (ja marca el contrast)</li><li>❌ <s>Com que plovia, per tant no vam sortir</s> · ✅ <b>Com que plovia, no vam sortir.</b></li></ul>` }
  ],
  vocab: [
    { ca: "tanmateix", es: "sin embargo" }, { ca: "no obstant això", es: "no obstante" }, { ca: "en canvi", es: "en cambio" }, { ca: "a més a més", es: "además" }, { ca: "per tant", es: "por tanto" }, { ca: "ja que", es: "ya que" },
    { ca: "com que", es: "como (causa)" }, { ca: "malgrat", es: "a pesar de" }, { ca: "encara que", es: "aunque" }, { ca: "de manera que", es: "de modo que" }, { ca: "en definitiva", es: "en definitiva" }, { ca: "ara bé", es: "ahora bien" }
  ],
  items: [
    c("Connector de contrast:", ["tanmateix", "per tant", "a més"], "tanmateix", "Contrast."),
    c("Connector de conseqüència:", ["per tant", "tanmateix", "encara que"], "per tant", "Conseqüència."),
    c("Connector d'addició:", ["a més a més", "en canvi", "ja que"], "a més a més", "Addició."),
    c("Connector de causa:", ["ja que", "per tant", "malgrat"], "ja que", "Causa."),
    c("___ no he dormit, estic cansat.", ["Com que", "Perquè", "Encara que"], "Com que", "Com que va al davant."),
    c("Estic cansat ___ no he dormit.", ["perquè", "com que", "tot i que"], "perquè", "Perquè va després."),
    c("___ la pluja, vam sortir.", ["Malgrat", "A causa de", "Perquè"], "Malgrat", "Contrast + nom."),
    c("Vam suspendre ___ la manca d'estudi.", ["a causa de", "malgrat", "encara que"], "a causa de", "Causa + nom."),
    c("No és car, ___ barat.", ["sinó", "sino", "però"], "sinó", "Negació + sinó."),
    c("És car, ___ val la pena.", ["però", "sinó", "tanmateix però"], "però", "Contrast sense negació."),
    c("Encara que ___, hi aniré. (ploure)", ["plogui", "plou", "ploure"], "plogui", "Hipòtesi: subjuntiu."),
    c("Ho dic perquè ho ___. (tu entendre)", ["entenguis", "entens", "entendràs"], "entenguis", "Finalitat: subjuntiu."),
    c("Quina frase és correcta?", ["A causa de la pluja, vam suspendre l'acte.", "Degut a la pluja, vam suspendre l'acte.", "Degut a que plovia, vam suspendre l'acte."], "A causa de la pluja, vam suspendre l'acte.", "«degut a» és un calc."),
    c("Quina frase és correcta?", ["Tanmateix, hi vaig anar.", "Tanmateix, però hi vaig anar.", "Però tanmateix hi vaig anar."], "Tanmateix, hi vaig anar.", "No es dupliquen."),
    c("Quina frase és correcta?", ["Com que plovia, no vam sortir.", "Com que plovia, així que no vam sortir.", "Perquè plovia, no vam sortir."], "Com que plovia, no vam sortir.", "Com que + causa al davant."),
    c("Per acabar un text:", ["En definitiva", "Tanmateix", "Ara bé"], "En definitiva", "Conclusió."),
    c("Per afegir un exemple:", ["per exemple", "per tant", "en canvi"], "per exemple", "Exemple."),
    g("___ és car, val la pena. (contrast, amb indicatiu)", ["Tot i que", "Encara que"], "Tot i que / encara que + indicatiu."),
    g("No és blau, ___ verd.", ["sinó"], "sinó."),
    g("___ no tenia diners, no va comprar res. (com)", ["Com que"], "Com que."),
    g("Ho dic ___ ho entenguis. (finalitat)", ["perquè"], "perquè."),
    g("No és fàcil; ___ , ho intentarem. (contrast, formal)", ["tanmateix", "no obstant això"], "tanmateix."),
    g("Hem de decidir-ho avui; ___ , cal reunir-nos. (per tant)", ["per tant"], "per tant."),
    f("Corregeix: «Degut a la pluja, no vam sortir.»", ["A causa de la pluja, no vam sortir"], "a causa de."),
    f("Corregeix: «No és car, sino barat.»", ["No és car, sinó barat"], "sinó."),
    f("Corregeix: «Tanmateix, però hi vaig anar.»", ["Tanmateix, hi vaig anar"], "Un sol connector."),
    t("Uneix amb «com que»: «No tinc temps. No vinc.»", ["Com que no tinc temps, no vinc"], "Com que + causa, conseqüència."),
    t("Uneix amb «encara que»: «Plou. Sortirem.»", ["Encara que plogui, sortirem"], "Subjuntiu.")
  ],
  dictation: ["Com que no tinc temps, no vinc.", "No és car, sinó barat.", "Tanmateix, hi vaig anar.", "Encara que plogui, sortirem.", "A causa de la pluja, vam suspendre l'acte.", "En definitiva, cal revisar-ho."]
};

const E2: Basic = {
  id: "e2", n: 2, title: "El text argumentatiu", goal: "Estructurar una opinió amb tesi, arguments, contraarguments i conclusió.",
  cards: [
    { title: "Les quatre parts", html: `<table><tr><th>Part</th><th>Què fa</th><th>Frases tipus</th></tr><tr><td>Introducció</td><td>Presenta el tema i la tesi</td><td>Cada cop més persones…; Crec que…</td></tr><tr><td>Arguments</td><td>2–3 raons amb exemples</td><td>En primer lloc…; A més…; Per exemple…</td></tr><tr><td>Contraargument</td><td>Admet l'altra opinió i la rebat</td><td>És cert que…, però…; Tanmateix…</td></tr><tr><td>Conclusió</td><td>Resumeix i tanca</td><td>En definitiva…; Per tot això…</td></tr></table>` },
    { title: "Com opinar amb diferents graus", html: `<ul><li><b>Fort</b>: <i>Estic convençut que…; És evident que…; Sens dubte…</i></li><li><b>Moderat</b>: <i>Crec que…; Al meu parer…; Em sembla que…</i></li><li><b>Dubte</b>: <i>Potser…; Tal vegada…; És possible que + subjuntiu</i></li></ul><p>Amb «crec que» va indicatiu: <i>Crec que <b>és</b> important.</i> Amb «no crec que» va subjuntiu: <i>No crec que <b>sigui</b> important.</i></p>` },
    { title: "Un exemple pas a pas", html: `<p><b>Tesi</b>: Crec que cal limitar l'ús del mòbil a l'escola.</p><p><b>Argument 1</b>: En primer lloc, distreu els alumnes.</p><p><b>Argument 2</b>: A més, redueix el temps de relació presencial.</p><p><b>Contraargument</b>: És cert que el mòbil és una eina útil; tanmateix, es pot usar en moments concrets.</p><p><b>Conclusió</b>: En definitiva, convé regular-ne l'ús, no prohibir-lo del tot.</p>` },
    { title: "Registre i estil", html: `<ul><li>Frases curtes i clares; un argument per paràgraf.</li><li>Evita «la gent», «coses» i «molt»: <i>molts ciutadans, aspectes, força</i>.</li><li>Evita la 1a persona excessiva; alterna «crec que» i «és evident que».</li><li>Revisa la puntuació: coma darrere del connector inicial (<i>Tanmateix,</i>).</li></ul>` },
    { title: "Errors típics", html: `<ul><li>❌ <s>No crec que és</s> → ✅ <b>No crec que sigui</b>.</li><li>❌ <s>Al meu parer, jo penso</s> (repetit) → ✅ <b>Al meu parer,</b> és…</li><li>❌ <s>Per a concloure</s> → ✅ <b>Per concloure</b> (finalitat amb per).</li><li>❌ <s>En conclusió, i per acabar, finalment</s> → un sol connector.</li></ul>` }
  ],
  vocab: [
    { ca: "la tesi", es: "la tesis" }, { ca: "l'argument", es: "el argumento" }, { ca: "el contraargument", es: "el contraargumento" }, { ca: "la conclusió", es: "la conclusión" }, { ca: "al meu parer", es: "en mi opinión" }, { ca: "és evident que", es: "es evidente que" },
    { ca: "estic convençut que", es: "estoy convencido de que" }, { ca: "és cert que", es: "es cierto que" }, { ca: "cal", es: "hay que" }, { ca: "convé", es: "conviene" }, { ca: "per concloure", es: "para concluir" }, { ca: "per tot això", es: "por todo ello" }
  ],
  items: [
    c("Quina part presenta la tesi?", ["La introducció", "Els arguments", "La conclusió"], "La introducció", "Tesi a l'inici."),
    c("Quina part resumeix i tanca?", ["La conclusió", "La introducció", "El contraargument"], "La conclusió", "Final."),
    c("«És cert que…, però…» serveix per:", ["admetre l'altra opinió", "concloure", "introduir la tesi"], "admetre l'altra opinió", "Contraargument."),
    c("Per afegir un segon argument:", ["A més,", "En definitiva,", "Per començar,"], "A més,", "Addició."),
    c("Per concloure:", ["En definitiva,", "En primer lloc,", "Tanmateix,"], "En definitiva,", "Conclusió."),
    c("Crec que ___ important. (ser)", ["és", "sigui", "fos"], "és", "Crec que + indicatiu."),
    c("No crec que ___ important. (ser)", ["sigui", "és", "serà"], "sigui", "No crec que + subjuntiu."),
    c("Estic convençut que ___ raó. (ell tenir)", ["té", "tingui", "tingués"], "té", "Convenciment: indicatiu."),
    c("És possible que ___ tard. (ell arribar)", ["arribi", "arriba", "arribarà"], "arribi", "Possibilitat: subjuntiu."),
    c("Dubto que ___ a temps. (ells arribar)", ["arribin", "arriben", "arribaran"], "arribin", "Dubte: subjuntiu."),
    c("Quina és la millor tesi?", ["Cal limitar l'ús del mòbil a classe.", "El mòbil existeix.", "A mi no m'agrada."], "Cal limitar l'ús del mòbil a classe.", "Una tesi és una opinió defensable."),
    c("Quin exemple recolza l'argument «el mòbil distreu»?", ["Un estudi mostra que els alumnes amb mòbil suspenen més.", "El meu cunyat en té un.", "Els mòbils són cars."], "Un estudi mostra que els alumnes amb mòbil suspenen més.", "Un bon exemple és rellevant."),
    c("Quina frase és correcta?", ["Per concloure, convé regular-ne l'ús.", "Per a concloure, convé regular-ne l'ús.", "A concloure, convé regular-ne l'ús."], "Per concloure, convé regular-ne l'ús.", "Per + infinitiu = finalitat."),
    c("Quina frase és correcta?", ["No crec que sigui una bona idea.", "No crec que és una bona idea.", "No crec que serà una bona idea."], "No crec que sigui una bona idea.", "Subjuntiu."),
    c("Quin registre és més adequat?", ["Molts ciutadans pensen que cal canviar-ho.", "La gent diu que això va fatal.", "Tots diuen que és una xorrada."], "Molts ciutadans pensen que cal canviar-ho.", "Registre formal."),
    g("___ meu parer, cal canviar-ho. (en mi opinión)", ["Al"], "Al meu parer."),
    g("En ___ lloc, distreu els alumnes.", ["primer"], "En primer lloc."),
    g("És ___ que és útil; tanmateix, cal regular-lo.", ["cert"], "És cert que."),
    g("No crec que ___ (ser) fàcil.", ["sigui"], "sigui."),
    g("Dubto que ___ (poder) venir.", ["pugui"], "pugui."),
    g("En ___ , convé regular-ne l'ús.", ["definitiva"], "En definitiva."),
    f("Corregeix: «No crec que és fàcil.»", ["No crec que sigui fàcil"], "Subjuntiu."),
    f("Corregeix: «Per a concloure, cal actuar.»", ["Per concloure, cal actuar"], "Per concloure."),
    f("Corregeix: «La gent diu que va fatal.»", ["Molts ciutadans diuen que va malament", "Molts ciutadans diuen que no funciona"], "Registre formal."),
    t("Fes-ho més formal: «Jo penso que és bo.»", ["Crec que és positiu", "Al meu parer, és positiu", "Crec que és bo"], "Evita la repetició de jo."),
    t("Passa a negatiu: «Crec que és fàcil.»", ["No crec que sigui fàcil"], "No crec que + subjuntiu.")
  ],
  dictation: ["Crec que cal limitar l'ús del mòbil a l'escola.", "En primer lloc, distreu els alumnes.", "És cert que és útil; tanmateix, cal regular-lo.", "No crec que sigui una bona idea.", "En definitiva, convé regular-ne l'ús.", "Per concloure, cal actuar."]
};

const E3: Basic = {
  id: "e3", n: 3, title: "Per i per a", goal: "Triar entre per i per a, i evitar errors amb «a»/«en» i «de».",
  cards: [
    { title: "Per a: finalitat i destinatari", html: `<ul><li><b>Finalitat</b>: <i>Estudio <b>per a</b> aprovar.</i> (també «per aprovar»)</li><li><b>Destinatari</b>: <i>Aquest regal és <b>per a</b> tu.</i></li><li><b>Termini</b>: <i>Ho necessito <b>per a</b> demà.</i></li><li><b>Opinió</b>: <i><b>Per a</b> mi, és fàcil.</i></li></ul><p>Davant d'infinitiu, «per» i «per a» són vàlids; la tendència moderna prefereix <b>per</b>.</p>` },
    { title: "Per: causa, mitjà, lloc", html: `<ul><li><b>Causa</b>: <i>Ho va fer <b>per</b> por.</i></li><li><b>Mitjà</b>: <i>Parlem <b>per</b> telèfon.</i></li><li><b>Pas per un lloc</b>: <i>Passo <b>per</b> la plaça.</i></li><li><b>Distribució</b>: <i>Dos euros <b>per</b> persona.</i></li><li><b>Agent</b> de la passiva: <i>escrit <b>per</b> un autor.</i></li></ul>` },
    { title: "Preposicions: parelles que es confonen", html: `<ul><li><b>a casa d'en Pere</b> (davant de nom propi masculí: <i>d'en</i>), no <s>de en Pere</s>.</li><li><b>treballar de nit</b> / <b>de dia</b>, no <s>a la nit</s>.</li><li><b>Em sorprèn que vinguis</b>, no <s>Em sorprèn de que vinguis</s>.</li><li><b>pensar en algú</b>, no <s>pensar a algú</s>.</li></ul>` },
    { title: "Règim verbal: verbs amb preposició", html: `<table><tr><th>Verb</th><th>Preposició</th><th>Exemple</th></tr><tr><td>pensar</td><td>en</td><td>Penso en tu.</td></tr><tr><td>dependre</td><td>de</td><td>Depèn del temps.</td></tr><tr><td>tractar-se</td><td>de</td><td>Es tracta d'un error.</td></tr><tr><td>acostumar-se</td><td>a</td><td>M'he acostumat a llevar-me d'hora.</td></tr><tr><td>començar</td><td>a</td><td>Comença a ploure.</td></tr><tr><td>parlar</td><td>de</td><td>Parlem del problema.</td></tr><tr><td>fixar-se</td><td>en</td><td>Fixa't en això.</td></tr></table>` },
    { title: "Errors típics", html: `<ul><li>❌ <s>Em fixo a això</s> · ✅ <b>Em fixo en això</b>.</li><li>❌ <s>Depèn de que vingui</s> · ✅ <b>Depèn que vingui</b> (davant «que» no hi va «de»).</li><li>❌ <s>Es tracta sobre</s> · ✅ <b>Es tracta de</b>.</li><li>❌ <s>Em vaig adonar de que</s> · ✅ <b>Em vaig adonar que</b> / <b>d'això</b>.</li></ul>` }
  ],
  vocab: [
    { ca: "per a tu", es: "para ti" }, { ca: "per telèfon", es: "por teléfono" }, { ca: "per por", es: "por miedo" }, { ca: "dependre de", es: "depender de" }, { ca: "pensar en", es: "pensar en" }, { ca: "fixar-se en", es: "fijarse en" },
    { ca: "acostumar-se a", es: "acostumbrarse a" }, { ca: "tractar-se de", es: "tratarse de" }, { ca: "adonar-se de", es: "darse cuenta de" }, { ca: "parlar de", es: "hablar de" }, { ca: "començar a", es: "empezar a" }, { ca: "per a demà", es: "para mañana" }
  ],
  items: [
    c("Aquest regal és ___ tu.", ["per a", "per", "a"], "per a", "Destinatari: per a."),
    c("Ho necessito ___ demà.", ["per a", "per", "de"], "per a", "Termini."),
    c("Ho va fer ___ por.", ["per", "per a", "de"], "per", "Causa: per."),
    c("Parlem ___ telèfon.", ["per", "per a", "a"], "per", "Mitjà."),
    c("Passo ___ la plaça cada dia.", ["per", "per a", "a"], "per", "Pas per un lloc."),
    c("Dos euros ___ persona.", ["per", "per a", "de"], "per", "Distribució."),
    c("Penso ___ tu.", ["en", "a", "de"], "en", "pensar en."),
    c("Depèn ___ temps.", ["del", "al", "en el"], "del", "dependre de."),
    c("Es tracta ___ un error.", ["d'", "sobre", "en"], "d'", "tractar-se de."),
    c("M'he acostumat ___ llevar-me d'hora.", ["a", "de", "en"], "a", "acostumar-se a."),
    c("Fixa't ___ això.", ["en", "a", "de"], "en", "fixar-se en."),
    c("Em vaig adonar ___ l'error.", ["de", "a", "en"], "de", "adonar-se de."),
    c("Depèn ___ vingui. (davant «que»)", ["que", "de que", "del que"], "que", "Davant «que» cau la preposició."),
    c("Quina frase és correcta?", ["Es tracta d'un error.", "Es tracta sobre un error.", "Es tracta un error."], "Es tracta d'un error.", "tractar-se de."),
    c("Quina frase és correcta?", ["Em fixo en això.", "Em fixo a això.", "Em fixo de això."], "Em fixo en això.", "fixar-se en."),
    c("Quina frase és correcta?", ["Ho faig per ajudar-te.", "Ho faig de ajudar-te.", "Ho faig a ajudar-te."], "Ho faig per ajudar-te.", "Finalitat."),
    c("Quina frase és correcta?", ["Per a mi, és fàcil.", "A per mi, és fàcil.", "Per mi a, és fàcil."], "Per a mi, és fàcil.", "Opinió."),
    g("Aquest llibre és ___ tu. (per / per a)", ["per a"], "Destinatari."),
    g("Ho vaig fer ___ obligació.", ["per"], "Causa."),
    g("Penso ___ el futur.", ["en"], "pensar en."),
    g("Parlem ___ el problema.", ["d'", "del"], "parlar de."),
    g("Començo ___ entendre-ho.", ["a"], "començar a."),
    g("Em fixo ___ els detalls.", ["en"], "fixar-se en."),
    f("Corregeix: «Em fixo a això.»", ["Em fixo en això"], "fixar-se en."),
    f("Corregeix: «Depèn de que vingui.»", ["Depèn que vingui"], "Davant que, sense de."),
    f("Corregeix: «Es tracta sobre un error.»", ["Es tracta d'un error"], "tractar-se de."),
    t("Substitueix el connector: «Ho faig per a ajudar-te.»", ["Ho faig per ajudar-te"], "Per + infinitiu."),
    t("Ordena amb «per a»: «Necessito això. Demà.»", ["Necessito això per a demà"], "Termini.")
  ],
  dictation: ["Aquest regal és per a tu.", "Ho necessito per a demà.", "Parlem per telèfon.", "Depèn que vingui.", "Es tracta d'un error.", "M'he acostumat a llevar-me d'hora."]
};

const E4: Basic = {
  id: "e4", n: 4, title: "Els relatius", goal: "Usar que, qui, on, el qual i què sense errors, i evitar el «que» galicat i el «de què» mal emprat.",
  cards: [
    { title: "Que: el relatiu bàsic", html: `<p><b>Que</b> substitueix el subjecte o el complement directe: <i>La noia <b>que</b> parla és la meva germana. El llibre <b>que</b> llegeixo és bo.</i></p>` },
    { title: "Qui, on, què", html: `<ul><li><b>Qui</b> (persones, amb preposició): <i>La noia <b>de qui</b> parlem. L'home <b>a qui</b> ho vaig dir.</i></li><li><b>On</b> (lloc): <i>La ciutat <b>on</b> visc.</i> (també «en què»)</li><li><b>Què</b> (coses, amb preposició): <i>El tema <b>de què</b> parlem. La cosa <b>a què</b> em refereixo.</i></li></ul>` },
    { title: "El qual i la qual", html: `<p>S'usa després de preposició i en frases formals: <i>La casa <b>en la qual</b> visc. Els amics <b>amb els quals</b> vaig venir.</i> Concorda en gènere i nombre amb l'antecedent.</p><table><tr><th>m. sing.</th><th>f. sing.</th><th>m. plur.</th><th>f. plur.</th></tr><tr><td>el qual</td><td>la qual</td><td>els quals</td><td>les quals</td></tr></table>` },
    { title: "Relatius amb preposició", html: `<table><tr><th>Preposició</th><th>Persona</th><th>Cosa</th></tr><tr><td>de</td><td>de qui</td><td>de què</td></tr><tr><td>a</td><td>a qui</td><td>a què</td></tr><tr><td>amb</td><td>amb qui</td><td>amb què</td></tr><tr><td>en</td><td>en qui</td><td>en què / on</td></tr></table><p>Exemples: <i>La professora <b>de qui</b> parlem. El mètode <b>amb què</b> estudio.</i></p>` },
    { title: "Errors típics", html: `<ul><li>❌ <s>La noia que vaig parlar</s> · ✅ <b>la noia amb qui vaig parlar</b>.</li><li>❌ <s>El tema que parlem</s> · ✅ <b>el tema del qual / de què parlem</b>.</li><li>❌ <s>L'home que la dona li va parlar</s> · ✅ <b>l'home a qui la dona va parlar</b>.</li><li>❌ <s>La casa que visc</s> · ✅ <b>la casa on visc</b>.</li></ul>` }
  ],
  vocab: [
    { ca: "que", es: "que" }, { ca: "de qui", es: "de quien" }, { ca: "a qui", es: "a quien" }, { ca: "on", es: "donde" }, { ca: "de què", es: "de lo que" }, { ca: "amb què", es: "con lo que" },
    { ca: "el qual", es: "el cual" }, { ca: "la qual", es: "la cual" }, { ca: "els quals", es: "los cuales" }, { ca: "les quals", es: "las cuales" }, { ca: "el tema", es: "el tema" }, { ca: "l'antecedent", es: "el antecedente" }
  ],
  items: [
    c("La noia ___ parla és la meva germana.", ["que", "qui", "on"], "que", "Subjecte: que."),
    c("El llibre ___ llegeixo és bo.", ["que", "qui", "què"], "que", "CD: que."),
    c("La ciutat ___ visc és petita.", ["on", "que", "qui"], "on", "Lloc: on."),
    c("La noia de ___ parlem és aquí.", ["qui", "què", "que"], "qui", "Persona + preposició."),
    c("El tema de ___ parlem és difícil.", ["què", "qui", "on"], "què", "Cosa + preposició."),
    c("L'home a ___ ho vaig dir és amable.", ["qui", "que", "on"], "qui", "Persona + a."),
    c("El mètode amb ___ estudio és eficaç.", ["què", "qui", "que"], "què", "Cosa + amb."),
    c("La casa en ___ visc és antiga.", ["la qual", "que", "qui"], "la qual", "El qual concorda."),
    c("Els amics amb ___ vaig venir són aquí.", ["els quals", "la qual", "que"], "els quals", "Plural masculí."),
    c("Les propostes sobre ___ parlem són bones.", ["les quals", "els quals", "la qual"], "les quals", "Plural femení."),
    c("Quina frase és correcta?", ["El tema de què parlem és difícil.", "El tema que parlem és difícil.", "El tema de que parlem és difícil."], "El tema de què parlem és difícil.", "de què amb accent."),
    c("Quina frase és correcta?", ["La casa on visc és gran.", "La casa que visc és gran.", "La casa de que visc és gran."], "La casa on visc és gran.", "on per al lloc."),
    c("Quina frase és correcta?", ["L'home a qui vaig parlar és amable.", "L'home que vaig parlar és amable.", "L'home que li vaig parlar és amable."], "L'home a qui vaig parlar és amable.", "Persona + a qui."),
    c("Quina frase és correcta?", ["La dona de qui parlem és metgessa.", "La dona que parlem és metgessa.", "La dona de què parlem és metgessa."], "La dona de qui parlem és metgessa.", "Persona: de qui."),
    c("Quina frase és correcta?", ["La feina per la qual vaig venir.", "La feina que vaig venir.", "La feina de la qual vaig venir."], "La feina per la qual vaig venir.", "per la qual."),
    g("La professora de ___ parlem és de Maó.", ["qui"], "Persona."),
    g("La casa ___ visc és gran. (lloc)", ["on"], "on."),
    g("El mètode amb ___ estudio és bo.", ["què"], "amb què."),
    g("L'home a ___ ho vaig dir marxa.", ["qui"], "a qui."),
    g("Les cases en ___ vivim són antigues. (les quals)", ["les quals"], "les quals."),
    g("El llibre ___ llegeixo és bo.", ["que"], "que."),
    f("Corregeix: «El tema que parlem és difícil.»", ["El tema de què parlem és difícil", "El tema del qual parlem és difícil"], "de què / del qual."),
    f("Corregeix: «La casa que visc és gran.»", ["La casa on visc és gran"], "on."),
    f("Corregeix: «L'home que li vaig parlar és amable.»", ["L'home a qui vaig parlar és amable"], "a qui."),
    t("Uneix amb relatiu: «Tinc un amic. El seu pare és metge.»", ["Tinc un amic el pare del qual és metge", "Tinc un amic que té el pare metge"], "Relatiu possessiu."),
    t("Uneix amb relatiu: «Visc en una casa. La casa és gran.»", ["Visc en una casa que és gran", "La casa on visc és gran"], "Relatiu.")
  ],
  dictation: ["La noia que parla és la meva germana.", "El tema de què parlem és difícil.", "La casa on visc és gran.", "L'home a qui ho vaig dir marxa.", "Els amics amb els quals vaig venir són aquí.", "El mètode amb què estudio és eficaç."]
};

const E5: Basic = {
  id: "e5", n: 5, title: "Registre formal i barbarismes freqüents", goal: "Triar la paraula bona en lloc del calc del castellà i adaptar el registre.",
  cards: [
    { title: "Calcs freqüents", html: `<table><tr><th>❌ Calc</th><th>✅ Correcte</th></tr><tr><td>donar-se compte</td><td>adonar-se</td></tr><tr><td>tindre que</td><td>haver de</td></tr><tr><td>a nivell de</td><td>pel que fa a / quant a</td></tr><tr><td>degut a</td><td>a causa de</td></tr><tr><td>és per això que</td><td>per això</td></tr><tr><td>en base a</td><td>d'acord amb / segons</td></tr><tr><td>a part de</td><td>a més de</td></tr><tr><td>també no</td><td>tampoc</td></tr></table>` },
    { title: "Registre formal: què canvia", html: `<ul><li><b>Vocabulari</b>: <i>comprar → adquirir; dir → manifestar; mirar → observar</i> (quan escau).</li><li><b>Estructures</b>: evita contraccions informals i frases fetes.</li><li><b>Tractament</b>: «vostè» en comunicació formal.</li><li><b>Salutació</b>: <i>Estimada senyora,</i> / <i>Benvolgut senyor,</i>.</li><li><b>Comiat</b>: <i>Atentament,</i> / <i>Cordialment,</i>.</li></ul>` },
    { title: "Paraules que es confonen", html: `<table><tr><th>Mot</th><th>Sentit</th></tr><tr><td>sinó / si no</td><td>contrast / condició negativa</td></tr><tr><td>perquè / per què / per quin motiu</td><td>causa-finalitat / pregunta / pregunta indirecta</td></tr><tr><td>tanmateix</td><td>= però, malgrat tot (contrast)</td></tr><tr><td>tant de bo</td><td>desig (ojalá)</td></tr><tr><td>també / tampoc</td><td>afirmatiu / negatiu</td></tr></table>` },
    { title: "Perquè, per què, per quina raó", html: `<ul><li><b>Per què</b> (pregunta): <i>Per què no véns?</i></li><li><b>Perquè</b> (resposta): <i>No vinc perquè estic cansat.</i></li><li><b>El perquè</b> (nom): <i>No sé el perquè.</i></li></ul>` },
    { title: "Errors típics", html: `<ul><li>❌ <s>A nivell de</s> · ✅ <b>Pel que fa a</b>.</li><li>❌ <s>En base a</s> · ✅ <b>Segons / d'acord amb</b>.</li><li>❌ <s>Tindre que</s> · ✅ <b>Haver de</b>.</li><li>❌ <s>Donar-se compte</s> · ✅ <b>Adonar-se</b>.</li><li>❌ <s>També no</s> · ✅ <b>Tampoc</b>.</li></ul>` }
  ],
  vocab: [
    { ca: "adonar-se", es: "darse cuenta" }, { ca: "haver de", es: "tener que" }, { ca: "pel que fa a", es: "en cuanto a" }, { ca: "segons", es: "según" }, { ca: "d'acord amb", es: "de acuerdo con" }, { ca: "a més de", es: "además de" },
    { ca: "tampoc", es: "tampoco" }, { ca: "atentament", es: "atentamente" }, { ca: "estimat", es: "querido" }, { ca: "benvolgut", es: "apreciado" }, { ca: "vostè", es: "usted" }, { ca: "el perquè", es: "el porqué" }
  ],
  items: [
    c("Quina és correcta?", ["Pel que fa a la feina, tot va bé.", "A nivell de la feina, tot va bé.", "A nivell la feina, tot va bé."], "Pel que fa a la feina, tot va bé.", "Evita «a nivell de»."),
    c("Quina és correcta?", ["Segons l'informe, hi ha canvis.", "En base a l'informe, hi ha canvis.", "En base de l'informe, hi ha canvis."], "Segons l'informe, hi ha canvis.", "Segons."),
    c("Quina és correcta?", ["Em vaig adonar de l'error.", "Em vaig donar compte de l'error.", "Em vaig donar conte de l'error."], "Em vaig adonar de l'error.", "adonar-se."),
    c("Quina és correcta?", ["He de marxar.", "Tinc que marxar.", "Tindre que marxar."], "He de marxar.", "haver de."),
    c("Quina és correcta?", ["Ell tampoc ho sap.", "Ell també no ho sap.", "Ell també ho sap no."], "Ell tampoc ho sap.", "tampoc."),
    c("Quina és correcta?", ["A més de la feina, estudia.", "A part de la feina, estudia.", "A part la feina, estudia."], "A més de la feina, estudia.", "a més de."),
    c("___ no véns? (pregunta)", ["Per què", "Perquè", "Pel que"], "Per què", "Pregunta: per què."),
    c("No vinc ___ estic cansat. (resposta)", ["perquè", "per què", "per que"], "perquè", "Resposta."),
    c("No sé el ___. (nom)", ["perquè", "per què", "per que"], "perquè", "El perquè (nom)."),
    c("Salutació formal:", ["Estimada senyora,", "Ei, què tal?", "Hola, maca,"], "Estimada senyora,", "Formal."),
    c("Comiat formal:", ["Atentament,", "Fins ara,", "Xaparro,"], "Atentament,", "Formal."),
    c("Per tractar de «vostè»:", ["Podria ajudar-me?", "Pots ajudar-me?", "Em pots ajudar, tio?"], "Podria ajudar-me?", "Formal."),
    c("Registre més adequat:", ["Sol·licito una entrevista.", "Vull una entrevista ja.", "M'agradaria xerrar amb tu."], "Sol·licito una entrevista.", "Registre formal."),
    c("«Sinó» és:", ["contrast", "condició", "pregunta"], "contrast", "No és car, sinó barat."),
    c("«Si no» és:", ["condició negativa", "contrast", "causa"], "condició negativa", "Si no véns, ho faré sol."),
    g("Em vaig ___ de l'error. (adonar)", ["adonar"], "adonar-se."),
    g("Tu ___ (haver de) marxar.", ["has de"], "has de."),
    g("Pel que ___ a la feina, tot va bé.", ["fa"], "pel que fa a."),
    g("Ell ___ ho sap. (tampoc)", ["tampoc"], "tampoc."),
    g("___ no véns? (per què)", ["Per què"], "Pregunta."),
    g("No vinc ___ estic malalt. (perquè)", ["perquè"], "Resposta."),
    f("Corregeix: «A nivell de feina, tot va bé.»", ["Pel que fa a la feina, tot va bé"], "pel que fa a."),
    f("Corregeix: «Em vaig donar compte de l'error.»", ["Em vaig adonar de l'error"], "adonar-se."),
    f("Corregeix: «En base a l'informe, canviarem.»", ["Segons l'informe, canviarem", "D'acord amb l'informe, canviarem"], "Segons."),
    f("Corregeix: «Ell també no ho sap.»", ["Ell tampoc ho sap"], "tampoc."),
    t("Fes-ho formal: «Vull una entrevista.»", ["Sol·licito una entrevista", "Voldria sol·licitar una entrevista"], "Registre formal."),
    t("Evita el calc: «Tinc que estudiar.»", ["He d'estudiar"], "haver de.")
  ],
  dictation: ["Pel que fa a la feina, tot va bé.", "Segons l'informe, hi ha canvis.", "Em vaig adonar de l'error.", "Ell tampoc ho sap.", "No vinc perquè estic cansat.", "Estimada senyora, li escric per demanar informació."]
};

export const EXPRESSION: Basic[] = [E1, E2, E3, E4, E5];
