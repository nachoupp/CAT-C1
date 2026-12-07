/**
 * Puntuació des de zero: 9 lliçons progressives (frase i punt → coma → punt i coma i dos punts → interrogació/exclamació
 * → cometes, parèntesis i ratlles → majúscules i xifres → revisió d'un text sencer).
 * Format com Fonaments. Els exercicis «exact» comparen la puntuació i les majúscules tal qual.
 */
import type { Basic } from "./basics";
import type { PracticeItem } from "./units";

const c = (q: string, options: string[], answer: string, e: string): PracticeItem => ({ type: "choice", q, options, answer, e });
const g = (q: string, answers: string[], e: string): PracticeItem => ({ type: "gap", q, answers, e });
/** Escriu la frase ben puntuada (comparació exacta). */
const px = (q: string, answers: string[], e: string): PracticeItem => ({ type: "fix", q, answers, e, exact: true });
/** Posa només el signe que falta (comparació exacta). */
const pg = (q: string, answers: string[], e: string): PracticeItem => ({ type: "gap", q, answers, e, exact: true });

const P1: Basic = {
  id: "p1", n: 1, title: "Per què puntuem? La frase i el punt", goal: "Entendre què fan els signes i dominar la frase, el punt i seguit, el punt i a part i el punt final.",
  cards: [
    { title: "Els signes manen sobre el sentit", html: `<p>Quan parlem, la veu fa pauses, puja i baixa. Quan escrivim, aquesta música <b>no es veu</b>: la fan els signes de puntuació. Sense ells, el lector no sap on respirar ni què vol dir la frase.</p><p>Mira com un sol signe canvia el significat:</p><ul><li><i>Anem a menjar<b>,</b> nens.</i> → convido els nens a dinar.</li><li><i>Anem a menjar nens.</i> → els nens són el menjar 😱</li></ul><div class="tip"><b>Idea clau:</b> puntuar no és «posar comes on respiro». És <b>ordenar el sentit</b> perquè l'altre t'entengui sense haver-te sentit.</div>` },
    { title: "La frase: la unitat mínima", html: `<p>Una <b>frase</b> és un grup de paraules amb <b>sentit complet</b>. Normalment té un verb conjugat i diu alguna cosa sencera.</p><ul><li>✅ <i>Ahir va ploure molt.</i> (sentit complet)</li><li>✅ <i>Vine!</i> (frase d'una sola paraula)</li><li>❌ <i>Quan va arribar a casa.</i> (queda penjada: ¿què va passar?)</li><li>❌ <i>Perquè estava cansat.</i> (és una explicació sense res a explicar)</li></ul><p>Una frase <b>comença amb majúscula</b> i <b>acaba amb un signe final</b> (punt, interrogant, exclamació o punts suspensius).</p>` },
    { title: "Tres tipus de punt", html: `<table><tr><th>Signe</th><th>Què fa</th><th>Com s'escriu després</th></tr><tr><td><b>Punt i seguit</b></td><td>Acaba una frase, però <b>l'idea continua</b></td><td>A la mateixa línia, amb <b>majúscula</b></td></tr><tr><td><b>Punt i a part</b></td><td>Acaba un paràgraf: <b>canvia d'idea</b></td><td>Salt de línia, nou paràgraf, majúscula</td></tr><tr><td><b>Punt final</b></td><td>Tanca tot el text</td><td>No hi ha res més</td></tr></table><p><i>Ahir vam anar a Maó. Vam passejar pel port. (punt i seguit: mateixa idea, el passeig)</i></p><p><i>Ahir vam anar a Maó.</i> ⏎ <i>Avui toca estudiar. (punt i a part: idea nova)</i></p>` },
    { title: "Tres preguntes abans de posar un punt", html: `<ol><li><b>Té sentit complet</b> el que acabo d'escriure? (si no, encara no és una frase)</li><li><b>Començo una cosa nova</b> a la frase següent? (si és una idea nova → punt i a part; si segueix la mateixa → punt i seguit)</li><li>Puc <b>dir-ho d'una tirada</b> sense perdre el fil? (si és massa llarg, tallo en dues frases)</li></ol><div class="tip"><b>Per a l'examen:</b> cada paràgraf de desenvolupament ha de tractar <b>una sola idea principal</b>. Quan en comences una altra, fas punt i a part.</div>` },
    { title: "Errors que cal evitar", html: `<ul><li>❌ <s>Ahir vam anar a Maó. va ser un dia llarg.</s> → ✅ <b>… Maó. Va ser …</b> (majúscula després de punt)</li><li>❌ <s>Vaig arribar a casa estava cansat</s> (dues frases enganxades) → ✅ <b>Vaig arribar a casa. Estava cansat.</b></li><li>❌ <s>Perquè no m'agrada. Vaig marxar.</s> (frase penjada) → ✅ <b>Vaig marxar perquè no m'agradava.</b></li><li>❌ Un paràgraf de 20 línies sense cap punt → ✅ talla'l en frases de 15–25 paraules.</li></ul>` }
  ],
  vocab: [
    { ca: "el signe de puntuació", es: "el signo de puntuación" }, { ca: "el punt", es: "el punto" }, { ca: "la coma", es: "la coma" }, { ca: "la majúscula", es: "la mayúscula" },
    { ca: "la minúscula", es: "la minúscula" }, { ca: "la frase", es: "la oración, la frase" }, { ca: "el paràgraf", es: "el párrafo" }, { ca: "el sentit", es: "el sentido" },
    { ca: "la pausa", es: "la pausa" }, { ca: "punt i seguit", es: "punto y seguido" }, { ca: "punt i a part", es: "punto y aparte" }, { ca: "punt final", es: "punto final" }
  ],
  items: [
    c("Quina frase vol dir que els nens es mengen?", ["Anem a menjar nens.", "Anem a menjar, nens."], "Anem a menjar nens.", "Sense coma, «nens» és el complement del verb (el que mengem). Amb coma, és el vocatiu (a qui parlem)."),
    c("Quina frase convida els nens a dinar?", ["Anem a menjar, nens.", "Anem a menjar nens."], "Anem a menjar, nens.", "La coma separa el vocatiu: ens adrecem als nens."),
    c("Quin signe tanca una frase afirmativa completa?", ["El punt", "La coma", "Els dos punts"], "El punt", "El punt tanca una frase afirmativa; la coma només fa una pausa dins la frase."),
    c("Després d'un punt, la paraula següent s'escriu amb…", ["majúscula", "minúscula", "depèn de la frase"], "majúscula", "Sempre: punt + majúscula (excepte abreviatures, que veurem després)."),
    c("Vols continuar amb la mateixa idea, a la mateixa línia. Quin punt fas?", ["Punt i seguit", "Punt i a part", "Punt final"], "Punt i seguit", "El punt i seguit separa frases dins un mateix paràgraf."),
    c("Comences una idea nova i salts de línia. Quin punt fas?", ["Punt i a part", "Punt i seguit", "Punt final"], "Punt i a part", "El punt i a part tanca el paràgraf."),
    c("Quin punt tanca tot el text?", ["Punt final", "Punt i seguit", "Punt i a part"], "Punt final", "Només hi ha un punt final: l'últim."),
    c("Quina seqüència és una frase completa?", ["Va arribar tard a la feina.", "Quan va arribar a la feina.", "Perquè va arribar tard."], "Va arribar tard a la feina.", "Les altres dues són subordinades sense frase principal: queden penjades."),
    c("Quin fragment NO és una frase completa?", ["Si demà plou.", "Demà plourà.", "Plou!"], "Si demà plou.", "«Si…» necessita una conseqüència: «Si demà plou, no sortirem.»"),
    c("Quina escriptura és correcta?", ["Ahir vam anar a Maó. Va ser un dia llarg.", "Ahir vam anar a Maó. va ser un dia llarg.", "ahir vam anar a Maó. Va ser un dia llarg."], "Ahir vam anar a Maó. Va ser un dia llarg.", "Majúscula a l'inici i després de cada punt."),
    c("Un paràgraf de desenvolupament, en un escrit d'examen, ha de tractar…", ["una sola idea principal", "totes les idees del tema", "només exemples"], "una sola idea principal", "Una idea = un paràgraf. Quan canvies d'idea, punt i a part."),
    c("Què fan, sobretot, els signes de puntuació?", ["Ordenar el sentit per al lector", "Decorar el text", "Indicar on respirar"], "Ordenar el sentit per al lector", "El lector no t'ha sentit: els signes li diuen com has de llegir."),
    c("Quina frase té dues frases enganxades sense separar?", ["Vaig arribar a casa estava cansat.", "Vaig arribar a casa. Estava cansat.", "Vaig arribar a casa cansat."], "Vaig arribar a casa estava cansat.", "Hi ha dos verbs i dues idees: cal un punt entre «casa» i «estava»."),
    c("«Plou.» és una frase perquè…", ["té sentit complet", "és llarga", "porta comes"], "té sentit complet", "Una frase no necessita ser llarga: necessita sentit complet."),
    c("On acaba un paràgraf?", ["Amb un punt i a part", "Amb una coma", "Amb dos punts"], "Amb un punt i a part", "Punt + salt de línia."),
    pg("Posa el signe que falta al final: «Ahir va ploure molt___»", ["."], "Frase afirmativa completa: punt final."),
    pg("Posa el signe que falta al final: «Demà tinc l'examen___»", ["."], "Frase afirmativa: punt."),
    g("La primera paraula d'una frase s'escriu amb ___. (majúscula / minúscula)", ["majúscula"], "Inici de frase: majúscula."),
    g("Quan comences una idea nova fas punt i a ___.", ["part"], "Punt i a part."),
    g("El signe que separa frases d'una mateixa idea és el punt i ___.", ["seguit"], "Punt i seguit."),
    px("Escriu-la bé amb majúscula i punt: «ahir va ploure molt»", ["Ahir va ploure molt."], "Majúscula inicial i punt final."),
    px("Escriu-la bé amb majúscula i punt: «demà tinc examen»", ["Demà tinc examen."], "Majúscula inicial i punt final."),
    px("Separa en dues frases: «Vaig arribar a casa estava cansat»", ["Vaig arribar a casa. Estava cansat."], "Punt i seguit i majúscula."),
    px("Separa en dues frases: «Ahir vam anar a Maó vam passejar pel port»", ["Ahir vam anar a Maó. Vam passejar pel port."], "Dues accions, dues frases."),
    px("Corregeix la majúscula: «Em va dir que vindria. però no va venir.»", ["Em va dir que vindria. Però no va venir."], "Després de punt: majúscula."),
    c("Quina versió és més clara en un text formal?", ["Plovia molt. Per això no vam sortir.", "Plovia molt per això no vam sortir", "plovia molt. per això no vam sortir."], "Plovia molt. Per això no vam sortir.", "Dues idees, dues frases, majúscules i punt final."),
    c("Quin d'aquests NO és un signe de puntuació?", ["la majúscula", "la coma", "el punt i coma"], "la majúscula", "La majúscula és ortografia (grafia), no un signe de puntuació."),
    c("Quantes frases hi ha a: «Va arribar. Va seure. No va dir res.»?", ["3", "1", "2"], "3", "Un punt per frase: 3 frases curtes, un ritme ràpid."),
    c("A «Quan vas arribar? Estava cansada.», què marca el final de la primera frase?", ["l'interrogant", "la coma", "el punt"], "l'interrogant", "Les preguntes tanquen amb ? (ho veurem a P6).")
  ],
  dictation: ["Ahir va ploure molt. No vam sortir de casa.", "Anem a menjar, nens.", "Vaig arribar a casa. Estava molt cansada.", "El dilluns comença el curs. Tothom torna a l'escola.", "Cada paràgraf tracta una sola idea.", "Quan arribis, truca'm."]
};

const P2: Basic = {
  id: "p2", n: 2, title: "La coma (1): llistes, vocatius, dates i adreces", goal: "Posar la coma on cal: enumeracions, vocatius, lloc i data, i no posar-la entre subjecte i verb.",
  cards: [
    { title: "La coma és una pausa curta", html: `<p>El punt <b>tanca</b>. La coma <b>no tanca res</b>: només fa una pausa curta dins la mateixa frase i la veu <b>no baixa</b>.</p><p>Compara en veu alta:</p><ul><li><i>Compro pa<b>,</b> llet<b>,</b> ous i fruita<b>.</b></i> → la veu es queda en suspens a cada coma i baixa al punt.</li></ul><div class="tip"><b>Compte:</b> «on respiro» no és un bon criteri (cadascú respira on vol). Fes servir els <b>casos</b> que veurem: enumeració, vocatiu, lloc i data, incisos, connectors…</div>` },
    { title: "Enumeracions: A, B, C i D", html: `<p>Separem amb coma els elements d'una llista. Els dos últims s'uneixen amb <b>i, o, ni</b> <u>sense coma</u> davant (en la majoria dels casos).</p><ul><li>✅ <i>Compro pa, llet, ous i fruita.</i></li><li>❌ <s>Compro pa, llet, ous, i fruita.</s></li><li>✅ <i>M'agrada nedar, córrer i caminar.</i></li><li>✅ <i>És una ciutat gran, bonica i tranquil·la.</i> (adjectius en sèrie)</li><li>✅ <i>No parla ni català ni anglès.</i> (ni…ni: sense comes)</li></ul><p>Truc: si pots escriure «<b>i</b>» entre dos elements, o hi ha «i» o hi ha coma. Mai les dues coses alhora.</p>` },
    { title: "El vocatiu: quan parles amb algú", html: `<p>El <b>vocatiu</b> és el nom (o el títol) de la persona a qui parles. Va <b>entre comes</b> si és al mig, i amb una coma si és al principi o al final.</p><ul><li><i><b>Marta,</b> vine aquí.</i></li><li><i>Vine aquí<b>, Marta</b>.</i></li><li><i>Vine<b>, Marta,</b> que és tard.</i></li></ul><p>Compara:</p><ul><li><i>Què menges<b>,</b> Joan?</i> → pregunto a en Joan.</li><li><i>Què menges Joan?</i> → ❌ fa pensar que parlem d'un menjar que és «Joan».</li></ul>` },
    { title: "Lloc i data, i adreces", html: `<p>Posem coma entre el <b>lloc</b> i la <b>data</b>, i entre el <b>carrer</b> i el <b>número</b>.</p><ul><li><i>Eivissa<b>,</b> 7 de desembre de 2026</i></li><li><i>Carrer d'Isidor Macabich<b>,</b> 9</i></li><li><i>Palma<b>,</b> 3 de març de 2027</i></li></ul>` },
    { title: "La regla d'or: no separis el subjecte del verb", html: `<p>Entre el <b>subjecte</b> i el <b>verb</b>, o entre el <b>verb</b> i el seu <b>complement</b>, <b>no hi va mai una coma sola</b>.</p><ul><li>❌ <s>Els alumnes de C1, van aprovar.</s> → ✅ <b>Els alumnes de C1 van aprovar.</b></li><li>❌ <s>Va dir, que vindria.</s> → ✅ <b>Va dir que vindria.</b></li><li>❌ <s>Vull, que vinguis.</s> → ✅ <b>Vull que vinguis.</b></li></ul><div class="tip"><b>Truc per no fallar:</b> abans de posar una coma, pregunta't: <b>és una llista, un vocatiu, un lloc/data o una adreça?</b> Si no ho és, <b>no la posis</b> (a les pròximes lliçons n'afegirem més casos).</div>` }
  ],
  vocab: [
    { ca: "la coma", es: "la coma" }, { ca: "l'enumeració", es: "la enumeración" }, { ca: "el vocatiu", es: "el vocativo" }, { ca: "la data", es: "la fecha" },
    { ca: "l'adreça", es: "la dirección" }, { ca: "el subjecte", es: "el sujeto" }, { ca: "el verb", es: "el verbo" }, { ca: "el complement", es: "el complemento" },
    { ca: "la llista", es: "la lista" }, { ca: "separar", es: "separar" }, { ca: "adreçar-se a algú", es: "dirigirse a alguien" }, { ca: "en veu alta", es: "en voz alta" }
  ],
  items: [
    c("Quina enumeració està ben puntuada?", ["Compro pa, llet, ous i fruita.", "Compro pa, llet, ous, i fruita.", "Compro pa llet ous i fruita."], "Compro pa, llet, ous i fruita.", "Comes entre elements; sense coma davant la «i» final."),
    c("Quina enumeració està ben puntuada?", ["Parla català, castellà, anglès i francès.", "Parla català castellà, anglès, i francès.", "Parla català, castellà, anglès, i francès."], "Parla català, castellà, anglès i francès.", "Sense coma davant «i»."),
    c("Quina frase té el vocatiu ben puntuat?", ["Marta, vine aquí.", "Marta vine aquí.", "Marta, vine, aquí."], "Marta, vine aquí.", "El vocatiu al principi porta una coma darrere."),
    c("Quina frase té el vocatiu ben puntuat?", ["Vine aquí, Marta.", "Vine aquí Marta.", "Vine, aquí Marta."], "Vine aquí, Marta.", "El vocatiu al final porta una coma davant."),
    c("Quina frase té el vocatiu al mig ben puntuat?", ["Vine ara, Marta, que és tard.", "Vine ara Marta, que és tard.", "Vine ara, Marta que és tard."], "Vine ara, Marta, que és tard.", "Al mig, el vocatiu va entre dues comes."),
    c("Si parlem amb en Joan, quina és correcta?", ["Què menges, Joan?", "Què menges Joan?"], "Què menges, Joan?", "Vocatiu amb coma."),
    c("Quina és la manera correcta d'escriure lloc i data?", ["Eivissa, 7 de desembre de 2026", "Eivissa 7 de desembre de 2026", "Eivissa; 7 de desembre de 2026"], "Eivissa, 7 de desembre de 2026", "Coma entre el lloc i la data."),
    c("Quina és la manera correcta d'escriure una adreça?", ["Carrer d'Isidor Macabich, 9", "Carrer d'Isidor Macabich 9", "Carrer d'Isidor Macabich. 9"], "Carrer d'Isidor Macabich, 9", "Coma entre el carrer i el número."),
    c("Quina frase té una coma incorrecta?", ["Els alumnes de C1, van aprovar.", "Joan, vine aquí.", "Compro pa, llet i ous."], "Els alumnes de C1, van aprovar.", "No es posa coma sola entre el subjecte i el verb."),
    c("Quina frase té una coma incorrecta?", ["Va dir, que vindria demà.", "Maria, digues-ho.", "Va dir que vindria demà."], "Va dir, que vindria demà.", "No es posa coma entre el verb i el seu complement («que vindria demà»)."),
    c("Per què porta coma «Joan, tanca la porta»?", ["És un vocatiu (m'adreço a algú)", "És una enumeració", "És una data"], "És un vocatiu (m'adreço a algú)", "Joan és la persona a qui parlem."),
    c("Per què porta comes «Vull pa, llet i ous»?", ["És una enumeració", "És un vocatiu", "És un inciso"], "És una enumeració", "Tres elements d'una llista."),
    c("Davant la «i» que tanca una enumeració, normalment…", ["no es posa coma", "sempre es posa coma", "es posa un punt"], "no es posa coma", "«i» ja fa de separador."),
    c("Quina frase és correcta?", ["No parla ni català ni anglès.", "No parla, ni català, ni anglès.", "No parla ni, català ni, anglès."], "No parla ni català ni anglès.", "Amb «ni… ni…» en una llista curta no hi va coma."),
    c("Quina frase és correcta?", ["És una ciutat gran, bonica i tranquil·la.", "És una ciutat gran bonica, i tranquil·la.", "És una ciutat, gran, bonica i tranquil·la."], "És una ciutat gran, bonica i tranquil·la.", "Adjectius en sèrie: com una enumeració."),
    c("Quin cas NO justifica una coma?", ["Separar el subjecte del verb", "Una enumeració", "Un vocatiu"], "Separar el subjecte del verb", "Mai una coma sola entre subjecte i verb."),
    pg("Posa la coma que falta: «Marta___ vine aquí.»", [","], "Vocatiu al principi."),
    pg("Posa la coma que falta: «Vine aquí___ Marta.»", [","], "Vocatiu al final."),
    pg("Posa la coma que falta: «Han vingut en Pere___ la Marta i en Joan.»", [","], "Enumeració: Pere, Marta i Joan."),
    pg("Posa la coma que falta: «Carrer de Sant Jaume___ 12»", [","], "Carrer i número."),
    g("El nom de la persona a qui parles es diu ___.", ["vocatiu"], "Vocatiu."),
    px("Puntua: «Compro pa llet ous i fruita.»", ["Compro pa, llet, ous i fruita."], "Comes entre elements; sense coma davant «i»."),
    px("Puntua: «Ahir vam comprar tomàquets enciams cebes i alls.»", ["Ahir vam comprar tomàquets, enciams, cebes i alls."], "Enumeració de quatre elements."),
    px("Puntua: «M'agrada nedar córrer i caminar.»", ["M'agrada nedar, córrer i caminar."], "Enumeració de verbs."),
    px("Puntua: «Marta vine aquí.»", ["Marta, vine aquí."], "Vocatiu al principi."),
    px("Puntua: «Vine ara Marta.»", ["Vine ara, Marta."], "Vocatiu al final."),
    px("Puntua: «Joan digues-me la veritat.»", ["Joan, digues-me la veritat."], "Vocatiu al principi."),
    px("Puntua el lloc i la data: «Eivissa 7 de desembre de 2026»", ["Eivissa, 7 de desembre de 2026", "Eivissa, 7 de desembre de 2026."], "Coma entre el lloc i la data."),
    px("Puntua l'adreça: «Carrer de Sant Jaume 12»", ["Carrer de Sant Jaume, 12"], "Coma entre carrer i número."),
    px("Treu la coma sobrera: «Els alumnes de C1, van aprovar.»", ["Els alumnes de C1 van aprovar."], "No hi va coma entre subjecte i verb."),
    px("Treu la coma sobrera: «Va dir, que vindria.»", ["Va dir que vindria."], "No hi va coma entre verb i complement.")
  ],
  dictation: ["Compro pa, llet, ous i fruita.", "Marta, vine aquí, que és tard.", "Eivissa, 7 de desembre de 2026.", "Els alumnes de C1 van aprovar l'examen.", "Parla català, castellà, anglès i francès.", "Va dir que vindria demà."]
};

const P3: Basic = {
  id: "p3", n: 3, title: "La coma (2): incisos, apòsits i relatives", goal: "Posar dues comes quan s'afegeix informació extra, i distingir una relativa explicativa d'una especificativa.",
  cards: [
    { title: "El truc del tall", html: `<p>Un <b>inciso</b> és un afegit que podries treure sense destruir la frase. Va <b>entre dues comes</b>, com si fos un parèntesi.</p><p><i>Eivissa<b>,</b> l'illa més gran de les Pitiüses<b>,</b> rep molts turistes.</i></p><ol><li>Tapa el fragment: <i>Eivissa rep molts turistes.</i> → la frase sobreviu ✅</li><li>Doncs aquest fragment va entre comes.</li></ol><div class="tip"><b>Les dues comes van juntes</b>, com un parèntesi que s'obre i es tanca. ❌ <s>Eivissa, l'illa més gran de les Pitiüses rep…</s> (falta la de tancament).</div>` },
    { title: "L'apòsit", html: `<p>L'<b>apòsit</b> és un nom (o grup) que explica un altre nom just al costat. Va entre comes.</p><ul><li><i>Joan Fuster<b>,</b> assagista valencià<b>,</b> va néixer a Sueca.</i></li><li><i>Maó<b>,</b> la capital de Menorca<b>,</b> té un port natural.</i></li><li><i>La Marta<b>,</b> la meva germana<b>,</b> viu a Palma.</i></li></ul>` },
    { title: "Relatives: explicativa o especificativa?", html: `<p>La mateixa relativa pot canviar el sentit segons les comes:</p><table><tr><th>Amb comes (explicativa)</th><th>Sense comes (especificativa)</th></tr><tr><td><i>Els alumnes<b>,</b> que estudien molt<b>,</b> aproven.</i><br>→ <b>tots</b> els alumnes estudien i aproven.</td><td><i>Els alumnes que estudien molt aproven.</i><br>→ aproven <b>només els que</b> estudien.</td></tr></table><div class="tip"><b>Regla:</b> si la relativa <b>afegeix</b> informació (es podria treure), va <b>entre comes</b>. Si <b>identifica</b> de quins parlem (no es pot treure sense canviar el sentit), <b>sense comes</b>.</div>` },
    { title: "Expressions que s'intercalen", html: `<p>Algunes paraules s'intercalen dins la frase i van entre comes: <b>per exemple, doncs, és a dir, en realitat, sobretot, en canvi, per tant, tanmateix, de fet</b>.</p><ul><li><i>Aquest hotel<b>,</b> per exemple<b>,</b> té piscina.</i></li><li><i>La proposta<b>,</b> doncs<b>,</b> és clara.</i></li><li><i>El resultat<b>,</b> de fet<b>,</b> va ser millor del previst.</i></li></ul>` },
    { title: "Participis i gerundis incisos", html: `<p>Un participi o un gerundi que afegeix informació sobre el subjecte també va entre comes:</p><ul><li><i>Els visitants<b>,</b> cansats del viatge<b>,</b> van dormir aviat.</i> (tots estaven cansats)</li><li><i>La Marta<b>,</b> rient<b>,</b> va entrar.</i></li></ul><p><b>Checklist de l'inciso:</b> 1) el puc treure?  2) he posat les <b>dues</b> comes?  3) no he separat el subjecte del verb?</p>` }
  ],
  vocab: [
    { ca: "l'inciso", es: "el inciso" }, { ca: "l'apòsit", es: "la aposición" }, { ca: "la relativa explicativa", es: "la oración de relativo explicativa" }, { ca: "la relativa especificativa", es: "la oración de relativo especificativa" },
    { ca: "intercalar", es: "intercalar" }, { ca: "afegir informació", es: "añadir información" }, { ca: "treure", es: "quitar" }, { ca: "per exemple", es: "por ejemplo" },
    { ca: "és a dir", es: "es decir" }, { ca: "de fet", es: "de hecho" }, { ca: "doncs", es: "pues, así pues" }, { ca: "en canvi", es: "en cambio" }
  ],
  items: [
    c("Quina frase té l'inciso ben puntuat?", ["Eivissa, l'illa més gran de les Pitiüses, rep molts turistes.", "Eivissa, l'illa més gran de les Pitiüses rep molts turistes.", "Eivissa l'illa més gran de les Pitiüses, rep molts turistes."], "Eivissa, l'illa més gran de les Pitiüses, rep molts turistes.", "L'inciso va entre dues comes."),
    c("Quina frase té l'apòsit ben puntuat?", ["Joan Fuster, assagista valencià, va néixer a Sueca.", "Joan Fuster, assagista valencià va néixer a Sueca.", "Joan Fuster assagista valencià, va néixer a Sueca."], "Joan Fuster, assagista valencià, va néixer a Sueca.", "Apòsit: dues comes."),
    c("Quina frase vol dir que TOTS els alumnes estudien?", ["Els alumnes, que estudien molt, aproven.", "Els alumnes que estudien molt aproven."], "Els alumnes, que estudien molt, aproven.", "Amb comes, la relativa només afegeix informació (explicativa)."),
    c("Quina frase vol dir que només aproven els que estudien?", ["Els alumnes que estudien molt aproven.", "Els alumnes, que estudien molt, aproven."], "Els alumnes que estudien molt aproven.", "Sense comes, la relativa limita de quins parlem (especificativa)."),
    c("Quin tipus de relativa va entre comes?", ["L'explicativa", "L'especificativa", "Cap"], "L'explicativa", "Afegeix informació; es pot treure."),
    c("Quin tipus de relativa NO porta comes?", ["L'especificativa", "L'explicativa", "Totes"], "L'especificativa", "Identifica de quins parlem."),
    c("Quina frase té una coma incorrecta?", ["L'home, que vam veure ahir és el meu veí.", "L'home que vam veure ahir és el meu veí.", "L'home, que vam veure ahir, és el meu veí."], "L'home, que vam veure ahir és el meu veí.", "Falta la coma de tancament: un inciso porta sempre dues comes."),
    c("Quina frase té els connectors ben puntuats?", ["Aquest hotel, per exemple, té piscina.", "Aquest hotel per exemple, té piscina.", "Aquest hotel, per exemple té piscina."], "Aquest hotel, per exemple, té piscina.", "«per exemple» intercalat: entre comes."),
    c("«La proposta, doncs, és clara.» Per què les comes?", ["«doncs» s'intercala com un inciso", "és una enumeració", "és un vocatiu"], "«doncs» s'intercala com un inciso", "Es pot treure: «La proposta és clara»."),
    c("Quin és el truc per detectar un inciso?", ["Provar de treure'l i veure si la frase continua tenint sentit", "Comptar paraules", "Posar-hi sempre dues comes"], "Provar de treure'l i veure si la frase continua tenint sentit", "Truc del tall."),
    c("Quina frase és correcta?", ["Maó, la capital de Menorca, té un port natural.", "Maó la capital de Menorca, té un port natural.", "Maó, la capital de Menorca té un port natural."], "Maó, la capital de Menorca, té un port natural.", "Apòsit entre comes."),
    c("Quina frase és correcta si TOTS els visitants estaven cansats?", ["Els visitants, cansats del viatge, van dormir aviat.", "Els visitants cansats del viatge van dormir aviat."], "Els visitants, cansats del viatge, van dormir aviat.", "Inciso explicatiu: entre comes."),
    c("«Els cotxes que són elèctrics no contaminen.» Això vol dir que…", ["només els elèctrics no contaminen", "tots els cotxes són elèctrics", "cap cotxe contamina"], "només els elèctrics no contaminen", "Sense comes = especificativa: limita de quins cotxes parlem."),
    c("«Els cotxes, que són elèctrics, no contaminen.» Això vol dir que…", ["tots els cotxes són elèctrics", "només alguns són elèctrics", "cap és elèctric"], "tots els cotxes són elèctrics", "Amb comes = explicativa: tots són elèctrics."),
    c("Quantes comes porta un inciso?", ["Dues", "Una", "Cap"], "Dues", "Obertura i tancament, com un parèntesi."),
    px("Puntua: «Eivissa l'illa més gran de les Pitiüses rep molts turistes.»", ["Eivissa, l'illa més gran de les Pitiüses, rep molts turistes."], "Apòsit entre dues comes."),
    px("Puntua: «Joan Fuster assagista valencià va néixer a Sueca.»", ["Joan Fuster, assagista valencià, va néixer a Sueca."], "Apòsit entre dues comes."),
    px("Puntua: «Maó la capital de Menorca té un port natural.»", ["Maó, la capital de Menorca, té un port natural."], "Apòsit entre dues comes."),
    px("Puntua: «La Marta la meva germana viu a Palma.»", ["La Marta, la meva germana, viu a Palma."], "Apòsit entre dues comes."),
    px("Puntua: «El director que va arribar tard no va dir res.» (sabem de quin director parlem; només afegim informació)", ["El director, que va arribar tard, no va dir res."], "Relativa explicativa: entre comes."),
    px("Puntua: «Aquest hotel per exemple té piscina.»", ["Aquest hotel, per exemple, té piscina."], "Connector intercalat: entre comes."),
    px("Puntua: «La proposta doncs és clara.»", ["La proposta, doncs, és clara."], "«doncs» intercalat."),
    px("Puntua: «El resultat de fet va ser millor del previst.»", ["El resultat, de fet, va ser millor del previst."], "«de fet» intercalat."),
    px("Puntua (tots els visitants estaven cansats): «Els visitants cansats del viatge van dormir aviat.»", ["Els visitants, cansats del viatge, van dormir aviat."], "Inciso explicatiu: entre comes."),
    px("Puntua (aproven només els que han estudiat): «Els alumnes, que han estudiat, aproven.»", ["Els alumnes que han estudiat aproven."], "Relativa especificativa: sense comes."),
    pg("Posa la coma de tancament: «Eivissa, l'illa més gran de les Pitiüses___ rep molts turistes.»", [","], "Un inciso necessita dues comes."),
    pg("Posa la coma d'obertura: «Maó___ la capital de Menorca, té un port natural.»", [","], "Un inciso necessita dues comes."),
    g("Un fragment que afegeix informació i es pot treure s'anomena ___.", ["inciso"], "Inciso."),
    g("Una relativa que només afegeix informació és ___ (explicativa / especificativa).", ["explicativa"], "Explicativa: entre comes.")
  ],
  dictation: ["Eivissa, l'illa més gran de les Pitiüses, rep molts turistes.", "Joan Fuster, assagista valencià, va néixer a Sueca.", "Els alumnes que estudien molt aproven.", "Aquest hotel, per exemple, té piscina.", "La Marta, la meva germana, viu a Palma.", "La proposta, doncs, és clara."]
};

const P4: Basic = {
  id: "p4", n: 4, title: "La coma (3): connectors, subordinades i «però»", goal: "Posar la coma amb els connectors d'inici, les subordinades abans de la principal, «però» i «sinó», i evitar comes sobreres.",
  cards: [
    { title: "Connectors a l'inici de frase", html: `<p>Els connectors que <b>obren la frase</b> porten coma darrere: <b>tanmateix, per tant, en canvi, així doncs, en primer lloc, per començar, d'una banda, no obstant això, en conclusió</b>.</p><ul><li><i>Tanmateix<b>,</b> no ho va aconseguir.</i></li><li><i>Per tant<b>,</b> hem de marxar.</i></li><li><i>En primer lloc<b>,</b> cal revisar el text.</i></li></ul><div class="tip"><b>Per a l'examen:</b> els connectors són or: però cada un porta coma. «<i>Tanmateix no</i>» és un error molt comú.</div>` },
    { title: "La subordinada que va davant", html: `<p>Quan una subordinada (<b>si, quan, encara que, com que, mentre, després que…</b>) va <b>abans</b> de la frase principal, porta coma darrere. Si va <b>després</b>, no en porta.</p><table><tr><th>Subordinada davant → coma</th><th>Subordinada darrere → sense coma</th></tr><tr><td><i>Si plou<b>,</b> no sortirem.</i></td><td><i>No sortirem si plou.</i></td></tr><tr><td><i>Quan arribis<b>,</b> truca'm.</i></td><td><i>Truca'm quan arribis.</i></td></tr><tr><td><i>Encara que estigui cansat<b>,</b> vindrà.</i></td><td><i>Vindrà encara que estigui cansat.</i></td></tr></table><p><b>Truc:</b> la coma és la bisagra entre «la part que prepara» i «la part que diu què passa».</p>` },
    { title: "Però i sinó: coma sempre", html: `<p>Davant de <b>però</b> i de <b>sinó</b> hi va coma.</p><ul><li><i>Vull venir<b>,</b> però no puc.</i></li><li><i>No és car<b>,</b> sinó barat.</i></li><li><i>No només vull aprovar<b>,</b> sinó treure un deu.</i></li></ul><p>Passa el mateix amb altres contraris: <i>…, tot i que…; …, mentre que…; …, en canvi…</i></p>` },
    { title: "Causals i conseqüències", html: `<ul><li>Si la causa va <b>al davant</b>, coma: <i>Com que plovia<b>,</b> vam quedar a casa.</i></li><li>Si va <b>al darrere</b>, normalment sense coma: <i>Vam quedar a casa perquè plovia.</i></li><li>Amb <b>ja que</b> i <b>puix que</b> sol anar coma: <i>Vam quedar a casa<b>,</b> ja que plovia.</i></li><li>Consecució: <i>Plovia molt<b>,</b> de manera que vam quedar a casa.</i></li></ul>` },
    { title: "El verb que no es repeteix", html: `<p>Quan un verb ja dit no es repeteix, la coma ocupa el seu lloc (<b>coma verbal</b>):</p><ul><li><i>La Maria estudia català<b>,</b> i en Joan<b>,</b> francès.</i></li><li><i>Jo vaig a Palma; ell<b>,</b> a Maó.</i></li></ul><div class="tip"><b>Quan NO hi va coma:</b> abans d'una completiva (<i>Crec que tens raó.</i>), d'una relativa especificativa, o entre un verb i el seu complement (<i>Vull que vinguis.</i>).</div>` }
  ],
  vocab: [
    { ca: "el connector", es: "el conector" }, { ca: "tanmateix", es: "sin embargo" }, { ca: "per tant", es: "por lo tanto" }, { ca: "en canvi", es: "en cambio" },
    { ca: "en primer lloc", es: "en primer lugar" }, { ca: "així doncs", es: "así pues" }, { ca: "però", es: "pero" }, { ca: "sinó", es: "sino" },
    { ca: "encara que", es: "aunque" }, { ca: "com que", es: "como (causal)" }, { ca: "ja que", es: "ya que" }, { ca: "de manera que", es: "de modo que" }
  ],
  items: [
    c("Quina frase està ben puntuada?", ["Si plou, no sortirem.", "Si plou no sortirem.", "Si, plou, no sortirem."], "Si plou, no sortirem.", "Subordinada davant: coma darrere."),
    c("Quina frase està ben puntuada?", ["No sortirem si plou.", "No sortirem, si plou.", "No, sortirem si plou."], "No sortirem si plou.", "Subordinada darrere: sense coma."),
    c("Quina frase està ben puntuada?", ["Quan arribis, truca'm.", "Quan arribis truca'm.", "Quan, arribis, truca'm."], "Quan arribis, truca'm.", "Coma darrere la subordinada anteposada."),
    c("Quina frase està ben puntuada?", ["Tanmateix, no va venir.", "Tanmateix no va venir.", "Tanmateix; no va venir."], "Tanmateix, no va venir.", "Connector d'inici: coma darrere."),
    c("Quina frase està ben puntuada?", ["Vull venir, però no puc.", "Vull venir però no puc.", "Vull venir. però no puc."], "Vull venir, però no puc.", "Coma davant «però»."),
    c("Quina frase està ben puntuada?", ["No és blanc, sinó negre.", "No és blanc sinó negre.", "No és blanc; sinó, negre."], "No és blanc, sinó negre.", "Coma davant «sinó»."),
    c("Quina frase té una coma incorrecta?", ["Crec, que vindrà demà.", "Si vols, véns.", "Vull venir, però no puc."], "Crec, que vindrà demà.", "No hi va coma davant d'una completiva."),
    c("Quina frase té una coma incorrecta?", ["Vull, que vinguis.", "Quan puguis, truca'm.", "Tanmateix, no va venir."], "Vull, que vinguis.", "Entre el verb i el complement no hi va coma."),
    c("Per què hi ha coma a «Tanmateix, no va venir»?", ["El connector obre la frase", "Hi ha una enumeració", "Hi ha un vocatiu"], "El connector obre la frase", "Els connectors d'inici van seguits de coma."),
    c("Per què hi ha coma a «Si plou, no sortirem»?", ["La subordinada va davant de la principal", "Hi ha un inciso", "Hi ha una enumeració"], "La subordinada va davant de la principal", "Subordinada anteposada."),
    c("Quina frase està ben puntuada?", ["Com que plovia, vam quedar a casa.", "Com que plovia vam quedar a casa.", "Com, que plovia vam quedar a casa."], "Com que plovia, vam quedar a casa.", "Causal anteposada: coma."),
    c("Quina frase està ben puntuada?", ["Vam quedar a casa perquè plovia.", "Vam quedar a casa, perquè, plovia.", "Vam quedar, a casa perquè plovia."], "Vam quedar a casa perquè plovia.", "Causal darrere: normalment sense coma."),
    c("Quina frase està ben puntuada?", ["Després de dues hores de viatge, vam arribar a Palma.", "Després de dues hores de viatge vam arribar a Palma.", "Després de dues hores, de viatge vam arribar a Palma."], "Després de dues hores de viatge, vam arribar a Palma.", "Complement circumstancial llarg al davant: coma."),
    c("Quina frase mostra el verb elidit?", ["La Maria estudia català, i en Joan, francès.", "La Maria estudia català i en Joan, estudia francès.", "La Maria, estudia català i en Joan francès."], "La Maria estudia català, i en Joan, francès.", "La coma substitueix «estudia»."),
    c("Quina és la millor opció per a un connector d'inici?", ["En primer lloc, cal revisar el text.", "En primer lloc cal revisar el text.", "En primer, lloc cal revisar el text."], "En primer lloc, cal revisar el text.", "Coma després del connector."),
    px("Puntua: «Quan arribis truca'm.»", ["Quan arribis, truca'm."], "Subordinada davant: coma."),
    px("Puntua: «Si tens temps vine a veure'ns.»", ["Si tens temps, vine a veure'ns."], "Subordinada davant: coma."),
    px("Puntua: «Encara que plogui sortirem.»", ["Encara que plogui, sortirem."], "Subordinada davant: coma."),
    px("Puntua: «Tanmateix no ho va aconseguir.»", ["Tanmateix, no ho va aconseguir."], "Connector d'inici: coma."),
    px("Puntua: «Per tant hem de marxar.»", ["Per tant, hem de marxar."], "Connector d'inici: coma."),
    px("Puntua: «En primer lloc cal revisar el text.»", ["En primer lloc, cal revisar el text."], "Connector d'inici: coma."),
    px("Puntua: «Vull venir però no puc.»", ["Vull venir, però no puc."], "Coma davant «però»."),
    px("Puntua: «No és car sinó barat.»", ["No és car, sinó barat."], "Coma davant «sinó»."),
    px("Puntua: «Després de dues hores de viatge vam arribar a Palma.»", ["Després de dues hores de viatge, vam arribar a Palma."], "Complement llarg al davant."),
    px("Treu la coma sobrera: «Crec, que tens raó.»", ["Crec que tens raó."], "Completiva: sense coma."),
    px("Treu la coma sobrera: «No sortirem, si plou.»", ["No sortirem si plou."], "Subordinada darrere: sense coma."),
    pg("Posa la coma que falta: «Com que plovia___ vam quedar a casa.»", [","], "Causal anteposada."),
    pg("Posa la coma que falta: «Hem treballat molt___ però no hem acabat.»", [","], "Coma davant «però»."),
    g("«Per tant», «tanmateix» i «en canvi» són ___. (connectors / vocatius)", ["connectors"], "Connectors discursius.")
  ],
  dictation: ["Quan arribis, truca'm.", "Tanmateix, no ho va aconseguir.", "Vull venir, però no puc.", "No és car, sinó barat.", "Si plou, no sortirem.", "Per tant, hem de marxar."]
};

const P5: Basic = {
  id: "p5", n: 5, title: "El punt i coma i els dos punts", goal: "Triar entre coma, punt i coma i punt, i usar els dos punts per anunciar una llista, una cita o una explicació.",
  cards: [
    { title: "L'escala de la força", html: `<p>Pensa en els signes com un semàfor de pauses:</p><table><tr><th>Signe</th><th>Pausa</th><th>Idea</th></tr><tr><td><b>,</b> coma</td><td>curta</td><td>la frase continua</td></tr><tr><td><b>;</b> punt i coma</td><td>mitjana</td><td>idees molt lligades dins una mateixa frase</td></tr><tr><td><b>.</b> punt</td><td>llarga</td><td>la frase s'acaba</td></tr></table><div class="tip"><b>Truc:</b> si dubtes entre coma i punt, pregunta't si dues idees <b>van tan juntes</b> que no vols separar-les del tot. Si és «sí, però ja són dues idees», posa <b>punt i coma</b>.</div>` },
    { title: "Els dos punts: «atenció, ve això»", html: `<p>Els dos punts <b>anuncien</b> el que ve darrere. Davant sempre hi ha una <b>frase completa</b>.</p><ul><li><b>Enumeració:</b> <i>Necessito tres coses: pa, llet i ous.</i></li><li><b>Cita:</b> <i>Va preguntar: «Vens?»</i></li><li><b>Explicació, causa o conseqüència:</b> <i>Només hi havia una solució: marxar.</i></li><li><b>Salutació d'una carta formal:</b> <i>Benvolgut senyor:</i> (i la carta comença a la línia següent)</li></ul><p><b>Majúscula o minúscula?</b> Després de dos punts, <b>minúscula</b>, excepte si comença una <b>cita</b> o una carta.</p>` },
    { title: "Error típic: dos punts entre verb i complement", html: `<p>❌ <s>Necessito: pa, llet i ous.</s> → davant dels dos punts no hi ha frase completa («Necessito» necessita el seu complement).</p><p>✅ <b>Necessito pa, llet i ous.</b> (sense signe)</p><p>✅ <b>Necessito tres coses: pa, llet i ous.</b> (frase completa + anunci)</p>` },
    { title: "El punt i coma, cas 1: llistes complexes", html: `<p>Si els elements d'una llista ja tenen comes a dins, per no embolicar-nos separem els elements amb <b>punt i coma</b>.</p><p><i>Hi havia tres convidats: la Marta, de Palma<b>;</b> en Pere, de Maó<b>;</b> i la Joana, de Formentera.</i></p><p>Si fessis servir comes, no sabríem on acaba cada convidat.</p>` },
    { title: "El punt i coma, cas 2: idees lligades i connectors", html: `<p>Posem punt i coma abans de connectors com <b>tanmateix, per això, així doncs, per tant, en canvi</b>, quan la primera part ja és una frase llarga o tota ella és una idea molt lligada a la següent.</p><ul><li><i>Vaig estudiar molt<b>;</b> tanmateix, no vaig aprovar.</i></li><li><i>Jo vaig a Palma<b>;</b> ell, a Maó.</i> (el verb elidit)</li></ul><p>Observa: després del punt i coma, <b>minúscula</b>. I el connector va seguit de coma.</p><div class="tip"><b>Regla de seguretat:</b> si no estàs segur del punt i coma, <b>fes punt</b> i comença una frase nova. Mai és un error greu; un punt i coma mal posat sí que ho és.</div>` }
  ],
  vocab: [
    { ca: "el punt i coma", es: "el punto y coma" }, { ca: "els dos punts", es: "los dos puntos" }, { ca: "anunciar", es: "anunciar" }, { ca: "la cita", es: "la cita" },
    { ca: "la salutació", es: "el saludo" }, { ca: "la carta formal", es: "la carta formal" }, { ca: "la conseqüència", es: "la consecuencia" }, { ca: "la causa", es: "la causa" },
    { ca: "la pausa mitjana", es: "la pausa media" }, { ca: "lligat", es: "ligado, relacionado" }, { ca: "tanmateix", es: "sin embargo" }, { ca: "per això", es: "por eso" }
  ],
  items: [
    c("Quina frase usa bé els dos punts?", ["Necessito tres coses: pa, llet i ous.", "Necessito: pa, llet i ous.", "Necessito tres coses; pa, llet i ous."], "Necessito tres coses: pa, llet i ous.", "Davant dels dos punts hi ha d'haver una frase completa."),
    c("Quina frase té un error amb els dos punts?", ["Necessito: pa i llet.", "Tinc dos germans: la Marta i en Pere.", "Només hi havia una solució: marxar."], "Necessito: pa i llet.", "«Necessito» no és una frase completa sense el complement."),
    c("Quin signe és habitual a la salutació d'una carta formal?", ["Els dos punts", "El punt", "El punt i coma"], "Els dos punts", "«Benvolgut senyor:» i a la línia següent comença el text."),
    c("Quina frase és correcta?", ["Només hi havia una solució: marxar.", "Només hi havia una solució, marxar.", "Només hi havia una solució; Marxar."], "Només hi havia una solució: marxar.", "Els dos punts anuncien l'explicació; després, minúscula."),
    c("Després dels dos punts, normalment s'escriu…", ["minúscula", "majúscula", "punt"], "minúscula", "Excepcions: cita textual i carta."),
    c("Quina frase usa bé el punt i coma?", ["Vaig estudiar molt; tanmateix, no vaig aprovar.", "Vaig estudiar molt; que no vaig aprovar.", "Vaig; estudiar molt tanmateix no vaig aprovar."], "Vaig estudiar molt; tanmateix, no vaig aprovar.", "Punt i coma + connector + coma."),
    c("Quin signe té la pausa més llarga?", ["El punt", "La coma", "El punt i coma"], "El punt", "El punt tanca la frase."),
    c("Quina és la pausa mitjana?", ["El punt i coma", "La coma", "El punt"], "El punt i coma", "Entre la coma i el punt."),
    c("Quan és útil el punt i coma en una llista?", ["Quan cada element ja porta comes a dins", "Sempre", "Mai"], "Quan cada element ja porta comes a dins", "Evita l'embolic de comes."),
    c("Quina llista està ben puntuada?", ["Hi havia tres convidats: la Marta, de Palma; en Pere, de Maó; i la Joana, de Formentera.", "Hi havia tres convidats: la Marta, de Palma, en Pere, de Maó, i la Joana, de Formentera.", "Hi havia tres convidats; la Marta, de Palma: en Pere, de Maó: i la Joana, de Formentera."], "Hi havia tres convidats: la Marta, de Palma; en Pere, de Maó; i la Joana, de Formentera.", "Punt i coma separa els elements que ja porten coma."),
    c("Quina frase mostra el verb elidit amb punt i coma?", ["Jo vaig a Palma; ell, a Maó.", "Jo vaig a Palma; ell a Maó vaig.", "Jo vaig a Palma. ell, a Maó."], "Jo vaig a Palma; ell, a Maó.", "La coma ocupa el lloc del verb («va»)."),
    c("Després d'un punt i coma, la paraula següent comença en…", ["minúscula", "majúscula", "depèn de la frase"], "minúscula", "El punt i coma no tanca la frase."),
    c("Quin és el consell de seguretat per a l'examen?", ["Si dubtes del punt i coma, fes punt", "Posa sempre punt i coma", "No facis servir mai punt"], "Si dubtes del punt i coma, fes punt", "Un punt és una opció segura."),
    c("Quina frase porta la cita ben anunciada?", ["Va preguntar: «Vens?»", "Va preguntar «Vens?»", "Va preguntar; «Vens?»"], "Va preguntar: «Vens?»", "Els dos punts anuncien la cita."),
    c("A «Benvolgut senyor:» quin és el signe final?", ["els dos punts", "el punt", "la coma només"], "els dos punts", "Salutació d'una carta formal."),
    px("Puntua: «Hi havia una sola solució marxar.»", ["Hi havia una sola solució: marxar."], "Els dos punts anuncien l'explicació."),
    px("Puntua: «Necessito tres coses pa llet i ous.»", ["Necessito tres coses: pa, llet i ous."], "Anunci amb dos punts i enumeració amb comes."),
    px("Puntua: «Té dos germans la Marta i en Pere.»", ["Té dos germans: la Marta i en Pere."], "Enumeració anunciada."),
    px("Puntua la salutació: «Benvolgut senyor»", ["Benvolgut senyor:", "Benvolgut senyor,"], "Salutació formal: dos punts (o coma)."),
    px("Puntua amb punt i coma: «Vaig estudiar molt tanmateix no vaig aprovar.»", ["Vaig estudiar molt; tanmateix, no vaig aprovar.", "Vaig estudiar molt. Tanmateix, no vaig aprovar."], "Punt i coma o punt, i coma després del connector."),
    px("Puntua amb punt i coma: «Jo vaig a Palma ell a Maó.»", ["Jo vaig a Palma; ell, a Maó.", "Jo vaig a Palma, i ell, a Maó."], "La coma substitueix el verb elidit."),
    px("Treu el signe incorrecte: «Necessito: pa i llet.»", ["Necessito pa i llet."], "Cal frase completa abans dels dos punts."),
    pg("Posa el signe que falta: «Necessito tres coses___ pa, llet i ous.»", [":"], "Anunci d'una enumeració."),
    pg("Posa el signe que falta: «Només hi havia una solució___ marxar.»", [":"], "Anunci d'una explicació."),
    pg("Posa el signe que falta: «Vaig estudiar molt___ tanmateix, no vaig aprovar.»", [";"], "Punt i coma abans d'un connector."),
    g("El signe que anuncia una cita o una llista és ___.", ["els dos punts"], "Els dos punts."),
    g("El signe de pausa mitjana és el punt i ___.", ["coma"], "Punt i coma.")
  ],
  dictation: ["Necessito tres coses: pa, llet i ous.", "Només hi havia una solució: marxar.", "Vaig estudiar molt; tanmateix, no vaig aprovar.", "Jo vaig a Palma; ell, a Maó.", "Benvolgut senyor:", "Va preguntar: «Vens?»"]
};

const P6: Basic = {
  id: "p6", n: 6, title: "Interrogació, exclamació i punts suspensius", goal: "Escriure bé les preguntes i les exclamacions (només al final) i usar tres punts suspensius amb sentit.",
  cards: [
    { title: "Només un signe, al final", html: `<p>En català, les preguntes i les exclamacions <b>només porten el signe de tancament</b>. No s'escriu el signe d'obertura (¿ ¡) com en castellà.</p><ul><li>✅ <i>Vols venir?</i> · ❌ <s>¿Vols venir?</s></li><li>✅ <i>Quina sorpresa!</i> · ❌ <s>¡Quina sorpresa!</s></li></ul><div class="tip"><b>Atenció a l'accent mental:</b> si escrius en castellà tens l'automatisme de posar ¿ ¡. En català, <b>no</b>. En un examen és un error visible.</div>` },
    { title: "Pregunta directa i pregunta indirecta", html: `<p>La pregunta <b>directa</b> porta interrogant. La <b>indirecta</b> (la que va dins d'una altra frase) <b>no</b>.</p><table><tr><th>Directa (amb ?)</th><th>Indirecta (sense ?)</th></tr><tr><td><i>Vindràs?</i></td><td><i>Em pregunto si vindràs.</i></td></tr><tr><td><i>Què vols?</i></td><td><i>Vull saber què vols.</i></td></tr><tr><td><i>On vius?</i></td><td><i>Em va preguntar on vivia.</i></td></tr></table>` },
    { title: "Majúscula després d'? i de !", html: `<ul><li>Si després comença una <b>frase nova</b>: majúscula. <i>Què fas? Vine.</i> · <i>Quina sorpresa! No m'ho esperava.</i></li><li>Les <b>interjeccions</b> (ai, oh, vaja, uf…) s'escriuen amb coma o amb exclamació: <i>Ai, quin mal!</i> · <i>Ai! Quin mal!</i></li><li>En textos formals: un sol <b>!</b>, mai <s>!!!</s> ni <s>?!</s>.</li></ul>` },
    { title: "Els punts suspensius: exactament tres", html: `<p>Els <b>punts suspensius</b> són <b>tres punts</b> (mai dos, mai quatre) que indiquen suspensió, dubte o una llista oberta.</p><ul><li><i>No sé què dir…</i> (suspensió)</li><li><i>Compro pa, llet, ous…</i> (llista oberta)</li><li><i>Vaja…, no m'ho esperava.</i> (pausa dubitativa)</li></ul><p><b>Mai amb «etc.»:</b> ❌ <s>pa, llet, ous, etc…</s> → ✅ <b>pa, llet, ous, etc.</b> (o bé <b>pa, llet, ous…</b>)</p><p>Després dels punts suspensius, <b>majúscula</b> només si comença una frase nova: <i>No sé què dir… Em deixes sense paraules.</i></p>` },
    { title: "La pregunta retòrica, un recurs de C1", html: `<p>En un text d'opinió pots fer una <b>pregunta retòrica</b> (no esperes resposta) per introduir un argument:</p><ul><li><i>Quin sentit té gastar tants diners en un projecte que ningú no demana?</i></li><li><i>Com podem parlar de progrés si l'habitatge és inaccessible?</i></li></ul><p>Fes-ne <b>una o dues</b>, no més: són un condiment, no el plat principal.</p>` }
  ],
  vocab: [
    { ca: "l'interrogant", es: "el signo de interrogación" }, { ca: "l'exclamació", es: "la exclamación" }, { ca: "els punts suspensius", es: "los puntos suspensivos" }, { ca: "la pregunta directa", es: "la pregunta directa" },
    { ca: "la pregunta indirecta", es: "la pregunta indirecta" }, { ca: "la pregunta retòrica", es: "la pregunta retórica" }, { ca: "la interjecció", es: "la interjección" }, { ca: "el dubte", es: "la duda" },
    { ca: "la suspensió", es: "la suspensión" }, { ca: "una llista oberta", es: "una lista abierta" }, { ca: "etc.", es: "etc." }, { ca: "la sorpresa", es: "la sorpresa" }
  ],
  items: [
    c("Quina és l'escriptura correcta en català?", ["Vols venir?", "¿Vols venir?", "Vols venir¿"], "Vols venir?", "En català només hi ha el signe de tancament."),
    c("Quina és l'escriptura correcta en català?", ["Quina sorpresa!", "¡Quina sorpresa!", "Quina sorpresa¡"], "Quina sorpresa!", "Sense signe d'obertura."),
    c("Quina és la pregunta indirecta ben escrita?", ["Em pregunto si vindrà.", "Em pregunto si vindrà?", "Em pregunto, si vindrà?"], "Em pregunto si vindrà.", "La indirecta va dins una frase afirmativa: punt final."),
    c("Quina frase conté una pregunta directa?", ["On vius?", "Em va dir on vivia.", "Vull saber on vius."], "On vius?", "Les altres són indirectes."),
    c("Quina és correcta?", ["Què fas? Vine.", "Què fas? vine.", "Què fas, Vine."], "Què fas? Vine.", "Després de ? comença una frase nova: majúscula."),
    c("Quants punts té un punts suspensius?", ["Tres", "Dos", "Quatre"], "Tres", "Sempre exactament tres."),
    c("Quina escriptura és correcta?", ["Compro pa, llet, ous, etc.", "Compro pa, llet, ous, etc…", "Compro pa, llet, ous, etc.…"], "Compro pa, llet, ous, etc.", "«etc.» i els punts suspensius no es posen junts."),
    c("Quina frase té la interjecció ben puntuada?", ["Oh, quina sorpresa!", "Oh; quina sorpresa!", "Oh: quina sorpresa!"], "Oh, quina sorpresa!", "Interjecció + coma (o bé Oh! Quina sorpresa!)."),
    c("En un text formal, quants signes d'exclamació posem?", ["Un", "Tres", "Cap, mai"], "Un", "Mai !!! en un escrit formal."),
    c("Una pregunta retòrica és la que…", ["no espera resposta i serveix per argumentar", "demana una dada", "s'escriu sense signe"], "no espera resposta i serveix per argumentar", "És un recurs d'opinió."),
    c("Quina frase conté una pregunta retòrica?", ["Quin sentit té gastar tants diners en un projecte que ningú no demana?", "Quina hora és?", "On és la biblioteca?"], "Quin sentit té gastar tants diners en un projecte que ningú no demana?", "No es pregunta per saber: es pregunta per criticar."),
    c("Quina frase és una llista oberta ben escrita?", ["Compro pa, llet, ous…", "Compro pa, llet, ous.....", "Compro pa, llet, ous.."], "Compro pa, llet, ous…", "Tres punts."),
    c("Quina frase indirecta és correcta?", ["Em va preguntar on vivia.", "Em va preguntar on vivia?", "¿Em va preguntar on vivia?"], "Em va preguntar on vivia.", "Pregunta indirecta: sense interrogant."),
    c("Quina és la millor opció en un escrit formal?", ["Quina sorpresa!", "Quina sorpresa!!!", "Quina sorpresa?!"], "Quina sorpresa!", "Un sol signe."),
    c("«No sé què dir…» Els punts suspensius indiquen…", ["suspensió o dubte", "una enumeració tancada", "una cita"], "suspensió o dubte", "Pausa expressiva."),
    pg("Posa el signe que falta: «Vols venir___»", ["?"], "Pregunta directa."),
    pg("Posa el signe que falta: «Quina sorpresa___»", ["!"], "Exclamació."),
    pg("Posa el signe que falta: «Em pregunto si vindrà___»", ["."], "Pregunta indirecta: punt."),
    pg("Posa el signe que falta: «No sé què dir___»", ["…", "..."], "Tres punts suspensius."),
    g("Una pregunta dins una altra frase és una pregunta ___. (directa / indirecta)", ["indirecta"], "Indirecta."),
    px("Corregeix: «¿Vols venir?»", ["Vols venir?"], "Només el signe de tancament."),
    px("Corregeix: «¡Quina sorpresa!»", ["Quina sorpresa!"], "Només el signe de tancament."),
    px("Corregeix: «Em pregunto si vindrà?»", ["Em pregunto si vindrà."], "Indirecta: punt final."),
    px("Corregeix: «Em va preguntar on vivia?»", ["Em va preguntar on vivia."], "Indirecta: punt final."),
    px("Corregeix: «Què fas? vine.»", ["Què fas? Vine."], "Majúscula després de ?."),
    px("Corregeix: «Compro pa, llet, ous, etc...»", ["Compro pa, llet, ous, etc."], "«etc.» no porta punts suspensius."),
    px("Corregeix: «Ai quin mal!»", ["Ai, quin mal!", "Ai! Quin mal!"], "Interjecció amb coma o amb exclamació."),
    px("Corregeix: «Quina sorpresa!!!»", ["Quina sorpresa!"], "Un sol signe en un text formal."),
    px("Corregeix: «On vius¿»", ["On vius?"], "Interrogant de tancament."),
    px("Transforma en indirecta: «Vindràs?» → «Em pregunto…»", ["Em pregunto si vindràs."], "Indirecta: si + verb, i punt.")
  ],
  dictation: ["Vols venir amb nosaltres?", "Quina sorpresa!", "Em pregunto si vindrà demà.", "Quin sentit té gastar tants diners?", "Ai, quin mal!", "No sé què dir…"]
};

const P7: Basic = {
  id: "p7", n: 7, title: "Cometes, parèntesis, guions i ratlles", goal: "Escriure cites amb «», aclariments amb (), incisos i diàlegs amb ratlla, i distingir guionet i ratlla.",
  cards: [
    { title: "Les cometes: «  » “  ” ‘  ’", html: `<p>En català, les cometes <b>principals</b> són les <b>baixes</b>: <b>« »</b>. Dins una cita ja entre « », es fan servir les <b>altes</b> <b>“ ”</b>, i dins aquestes, les <b>simples</b> <b>‘ ’</b>.</p><ul><li><i>Va dir: «Ja vinc.»</i></li><li><i>La mestra va escriure: «Va cridar “fora!” i va marxar.»</i></li></ul><p>Usos: <b>cites textuals</b>, <b>títols d'articles i poemes</b>, paraules usades <b>en sentit especial o irònic</b>, paraules d'altres llengües.</p>` },
    { title: "On posem els altres signes?", html: `<ul><li>Coma, punt, punt i coma i dos punts van <b>després</b> de les cometes de tancament quan la cita és <b>part de la frase</b>: <i>«Ja vinc», va dir.</i></li><li>El <b>?</b> i el <b>!</b> van <b>dins</b> si pertanyen a la cita: <i>Va preguntar: «Vens?»</i></li><li>Si el signe pertany a <b>tota la frase</b> i no només a la cita, va <b>fora</b>: <i>Has llegit l'article «Parlem de futur»?</i></li></ul>` },
    { title: "Els parèntesis: aclariments", html: `<p>Els <b>parèntesis</b> afegeixen una informació secundària (una data, una explicació, una abreviatura).</p><ul><li>✅ <i>Joan Fuster (1922-1992) va ser assagista.</i></li><li>✅ <i>Ens veiem a la UIB (Universitat de les Illes Balears).</i></li><li>❌ <s>Joan Fuster ( 1922-1992 ) va ser assagista.</s> (sense espais a dins)</li></ul><p>Els signes de la frase van <b>després</b> del parèntesi de tancament: <i>Ho vam fer (tot i que no calia).</i> Si el parèntesi conté una frase sencera, el punt va <b>dins</b>: <i>(Això ho explicarem més endavant.)</i></p>` },
    { title: "Guionet i ratlla: no són el mateix", html: `<table><tr><th>Signe</th><th>Forma</th><th>Per a què</th></tr><tr><td><b>Guionet</b></td><td>-</td><td>unir dues peces: <i>vull veure-la, dóna-me'l, porta-ho</i></td></tr><tr><td><b>Ratlla</b></td><td>—</td><td>incisos i diàlegs</td></tr></table><ul><li><b>Inciso:</b> <i>El cas —diu l'autor— és clar.</i> (com les dues comes, però amb més separació)</li><li><b>Diàleg:</b> <i>—Vens? —va preguntar la Marta.</i> · <i>—Sí —va respondre.</i></li></ul><div class="tip">El guionet <b>enganxa</b> (és curt, sense espais). La ratlla <b>separa</b> (és llarga, amb espai fora i res a dins).</div>` },
    { title: "Errors típics", html: `<ul><li>❌ <s>El cas -diu l'autor- és clar.</s> (guionet en lloc de ratlla) → ✅ <b>El cas —diu l'autor— és clar.</b></li><li>❌ <s>Vull veure—la.</s> → ✅ <b>Vull veure-la.</b></li><li>❌ <s>Va preguntar: «Vens»?</s> → ✅ <b>Va preguntar: «Vens?»</b></li><li>❌ <s>Va dir: «Ja vinc».,</s> (puntuació acumulada) → ✅ no repeteixis signes.</li></ul>` }
  ],
  vocab: [
    { ca: "les cometes", es: "las comillas" }, { ca: "el parèntesi", es: "el paréntesis" }, { ca: "el guionet", es: "el guion" }, { ca: "la ratlla", es: "la raya" },
    { ca: "la cita textual", es: "la cita textual" }, { ca: "el diàleg", es: "el diálogo" }, { ca: "l'aclariment", es: "la aclaración" }, { ca: "el títol", es: "el título" },
    { ca: "en sentit irònic", es: "en sentido irónico" }, { ca: "tancar", es: "cerrar" }, { ca: "obrir", es: "abrir" }, { ca: "un inciso", es: "un inciso" }
  ],
  items: [
    c("Quines són les cometes principals en català?", ["« »", "“ ”", "‘ ’"], "« »", "Les baixes són les principals."),
    c("Dins una cita escrita amb « », una altra cita porta…", ["“ ”", "« »", "cap signe"], "“ ”", "Cometes altes per a la segona cita."),
    c("Quina frase té la coma ben posada?", ["«Ja vinc», va dir.", "«Ja vinc,» va dir.", "«Ja vinc» , va dir."], "«Ja vinc», va dir.", "La coma va després de la cometa de tancament."),
    c("Quina frase té l'interrogant ben posat?", ["Va preguntar: «Vens?»", "Va preguntar: «Vens»?", "Va preguntar «Vens»?"], "Va preguntar: «Vens?»", "L'interrogant pertany a la cita: va dins."),
    c("Quina frase usa bé els parèntesis?", ["Joan Fuster (1922-1992) va ser assagista.", "Joan Fuster ( 1922-1992 ) va ser assagista.", "Joan Fuster(1922-1992) va ser assagista."], "Joan Fuster (1922-1992) va ser assagista.", "Espai fora, cap espai a dins."),
    c("Quina frase situa bé el punt amb parèntesis?", ["Ho vam fer (tot i que no calia).", "Ho vam fer (tot i que no calia.)", "Ho vam fer. (tot i que no calia)"], "Ho vam fer (tot i que no calia).", "El parèntesi és part de la frase: el punt final va fora."),
    c("Quin és el signe de la ratlla?", ["—", "-", "_"], "—", "La ratlla és llarga."),
    c("Quina frase usa bé la ratlla per a un inciso?", ["El cas —diu l'autor— és clar.", "El cas -diu l'autor- és clar.", "El cas —diu l'autor- és clar."], "El cas —diu l'autor— és clar.", "Dues ratlles com dues comes."),
    c("Quin diàleg està ben escrit?", ["—Vens? —va preguntar la Marta.", "- Vens? - va preguntar la Marta.", "—Vens?— va preguntar la Marta."], "—Vens? —va preguntar la Marta.", "Ratlla pegada a la paraula, i espai abans de la ratlla del narrador."),
    c("Quina forma és correcta?", ["Vull veure-la.", "Vull veure—la.", "Vull veure la."], "Vull veure-la.", "El pronom s'uneix amb guionet."),
    c("Quin signe s'usa per unir el pronom al verb?", ["El guionet", "La ratlla", "La barra"], "El guionet", "Dóna-me'l, porta-ho."),
    c("Els títols d'articles i poemes es posen entre…", ["cometes baixes", "parèntesis", "ratlles"], "cometes baixes", "«Parlem de futur»."),
    c("Quina cita és correcta?", ["La mestra va dir: «Ja n'hi ha prou.»", "La mestra va dir: «Ja n'hi ha prou».", "La mestra va dir; «Ja n'hi ha prou.»"], "La mestra va dir: «Ja n'hi ha prou.»", "Dos punts + cita: el punt va dins quan la cita és frase completa."),
    c("Quina cita és correcta?", ["«Em va dir “vine”», va comentar.", "«Em va dir «vine»», va comentar.", "“Em va dir «vine»”, va comentar."], "«Em va dir “vine”», va comentar.", "Cometes baixes fora, altes a dins."),
    c("Quina és la funció dels parèntesis?", ["Afegir informació secundària", "Anunciar una llista", "Separar subjecte i verb"], "Afegir informació secundària", "Una data, una aclariment, una abreviatura."),
    g("El signe llarg (—) s'anomena ___.", ["ratlla"], "La ratlla."),
    g("El signe curt (-) s'anomena ___.", ["guionet"], "El guionet."),
    g("Les cometes principals del català són les ___. (baixes / altes)", ["baixes"], "« »."),
    px("Puntua amb parèntesis: «Joan Fuster 1922-1992 va ser assagista.»", ["Joan Fuster (1922-1992) va ser assagista."], "Parèntesis per a les dates."),
    px("Puntua amb parèntesis: «Ens veiem a la UIB Universitat de les Illes Balears.»", ["Ens veiem a la UIB (Universitat de les Illes Balears)."], "Parèntesi per al desenvolupament de la sigla."),
    px("Corregeix: «Vull veure—la.»", ["Vull veure-la."], "El pronom s'uneix amb guionet."),
    px("Corregeix: «Dóna—me'l.»", ["Dóna-me'l."], "Guionet, no ratlla."),
    px("Corregeix: «Va preguntar: «Vens»?»", ["Va preguntar: «Vens?»"], "L'interrogant va dins de la cita."),
    pg("Posa el signe: «Va preguntar___ «Vens?»»", [":"], "Dos punts abans de la cita."),
    g("Per dividir un diàleg, cada intervenció comença amb una ___.", ["ratlla"], "Diàleg amb ratlla.")
  ],
  dictation: ["Va preguntar: «Vens?»", "«Ja vinc», va dir.", "Joan Fuster (1922-1992) va ser assagista.", "El cas, diu l'autor, és clar.", "Vull veure-la demà.", "Ho vam fer, tot i que no calia."]
};

const P8: Basic = {
  id: "p8", n: 8, title: "Majúscules, minúscules, abreviatures i xifres", goal: "Saber quan s'usa la majúscula i la minúscula, i escriure bé abreviatures, sigles, dates, hores i percentatges.",
  cards: [
    { title: "Quan va la majúscula", html: `<ul><li>A l'<b>inici de la frase</b> i després de punt.</li><li><b>Noms propis</b> de persones, llocs i institucions: <i>Joan, Eivissa, Formentera, les Pitiüses, l'Ajuntament d'Eivissa, el Govern de les Illes Balears</i>.</li><li>Després de <b>dos punts</b> si comença una cita.</li></ul>` },
    { title: "Quan va la minúscula (sorpresa per als que vénen del castellà)", html: `<p>En català s'escriuen amb <b>minúscula</b>:</p><table><tr><td>els <b>dies</b> de la setmana</td><td><i>dilluns, dimarts…</i></td></tr><tr><td>els <b>mesos</b></td><td><i>març, desembre…</i></td></tr><tr><td>les <b>estacions</b></td><td><i>l'estiu, la primavera</i></td></tr><tr><td>les <b>llengües</b></td><td><i>el català, l'anglès</i></td></tr><tr><td>els <b>gentilicis</b></td><td><i>eivissenc, mallorquí, menorquí</i></td></tr><tr><td>els <b>càrrecs</b></td><td><i>la presidenta, el director</i></td></tr><tr><td>els <b>punts cardinals</b> (com a direcció)</td><td><i>al sud de l'illa</i></td></tr></table>` },
    { title: "Els títols", html: `<p>En un títol només té majúscula la <b>primera paraula</b> i els <b>noms propis</b>. No porta punt final.</p><ul><li>✅ <i>La plaça del Diamant</i></li><li>❌ <s>La Plaça Del Diamant.</s></li></ul>` },
    { title: "Abreviatures i sigles", html: `<table><tr><th>Tipus</th><th>Exemples</th></tr><tr><td><b>Abreviatures</b> (porten punt)</td><td><i>etc., p. ex., pàg., núm., Sr., Sra., Dr., Dra.</i></td></tr><tr><td><b>Sigles</b> (sense punts)</td><td><i>ONU, UE, DNI, GOIB, EOI, UIB</i></td></tr></table><p>Si l'abreviatura acaba la frase, <b>no fas dos punts</b>: <i>Compro pa, llet, ous, etc.</i></p>` },
    { title: "Xifres, dates, hores i percentatges", html: `<ul><li><b>Data:</b> <i>6 de març de 2027</i> (mes en minúscula, amb «de»).</li><li><b>Hora:</b> <i>10.30 h</i> (punt entre hora i minuts, espai abans de «h»).</li><li><b>Percentatge:</b> <i>20 %</i> (amb espai).</li><li><b>Decimals:</b> amb coma: <i>3,5</i> (no 3.5).</li></ul>` }
  ],
  vocab: [
    { ca: "la majúscula", es: "la mayúscula" }, { ca: "la minúscula", es: "la minúscula" }, { ca: "el nom propi", es: "el nombre propio" }, { ca: "el gentilici", es: "el gentilicio" },
    { ca: "l'abreviatura", es: "la abreviatura" }, { ca: "la sigla", es: "la sigla" }, { ca: "el percentatge", es: "el porcentaje" }, { ca: "el decimal", es: "el decimal" },
    { ca: "el títol", es: "el título" }, { ca: "el càrrec", es: "el cargo" }, { ca: "el punt cardinal", es: "el punto cardinal" }, { ca: "la llengua", es: "la lengua" }
  ],
  items: [
    c("Quina és correcta?", ["dilluns", "Dilluns", "DILLUNS"], "dilluns", "Els dies de la setmana, en minúscula."),
    c("Quina és correcta?", ["març", "Març", "MARÇ"], "març", "Els mesos, en minúscula."),
    c("Quina és correcta?", ["el català", "el Català", "el CATALÀ"], "el català", "Les llengües, en minúscula."),
    c("Quina és correcta?", ["eivissenc", "Eivissenc", "EIVISSENC"], "eivissenc", "Els gentilicis, en minúscula."),
    c("Quina és correcta?", ["Parla català i anglès.", "Parla Català i Anglès.", "parla català i anglès."], "Parla català i anglès.", "Llengües en minúscula; inici en majúscula."),
    c("Quina és correcta?", ["L'Ajuntament d'Eivissa va aprovar el pressupost.", "L'ajuntament d'eivissa va aprovar el pressupost.", "L'Ajuntament D'Eivissa va aprovar el pressupost."], "L'Ajuntament d'Eivissa va aprovar el pressupost.", "Nom d'institució amb majúscula; «d'» en minúscula."),
    c("Quina és correcta?", ["al sud de l'illa", "al Sud de l'illa", "al SUD de l'illa"], "al sud de l'illa", "Punt cardinal com a direcció: minúscula."),
    c("Quina és l'abreviatura correcta de «senyora»?", ["Sra.", "sra", "SRA"], "Sra.", "Abreviatura amb majúscula i punt."),
    c("Quina forma és correcta?", ["etc.", "etc", "ect."], "etc.", "Abreviatura de «etcètera»."),
    c("Quina és la forma correcta d'una sigla?", ["ONU", "O.N.U.", "Onu"], "ONU", "Sigles sense punts."),
    c("Quina és la forma correcta de l'hora?", ["10.30 h", "10,30 h", "10.30h"], "10.30 h", "Punt entre hora i minuts; espai abans de «h»."),
    c("Quina és la forma correcta del percentatge?", ["20 %", "20%", "20 per-cent"], "20 %", "Amb espai."),
    c("Quina és la forma correcta dels decimals?", ["3,5", "3.5", "3'5"], "3,5", "Coma decimal."),
    c("Quina és la forma correcta del títol?", ["La plaça del Diamant", "La Plaça Del Diamant", "LA PLAÇA DEL DIAMANT"], "La plaça del Diamant", "Només la primera paraula i el nom propi."),
    c("Un títol porta punt final?", ["No", "Sí"], "No", "Els títols no porten punt final."),
    c("Quina és la data correcta?", ["6 de març de 2027", "6 de Març de 2027", "6 març 2027"], "6 de març de 2027", "Mes en minúscula i amb «de»."),
    c("Quin d'aquests s'escriu amb majúscula?", ["Formentera", "estiu", "dimarts"], "Formentera", "Nom propi de lloc."),
    c("Quin d'aquests s'escriu amb minúscula?", ["mallorquí", "Mallorca", "Palma"], "mallorquí", "Gentilici."),
    g("Els mesos de l'any s'escriuen amb ___ (majúscula / minúscula).", ["minúscula"], "Minúscula."),
    g("Les llengües s'escriuen amb ___ (majúscula / minúscula).", ["minúscula"], "Minúscula."),
    px("Corregeix les majúscules: «el Dilluns 6 de Març vam anar a maó.»", ["El dilluns 6 de març vam anar a Maó."], "Dies i mesos en minúscula; Maó, nom propi."),
    px("Corregeix les majúscules: «parla Català i Anglès.»", ["Parla català i anglès."], "Llengües en minúscula."),
    px("Corregeix: «La sra. garcia és Eivissenca.»", ["La Sra. Garcia és eivissenca."], "Abreviatura i cognom amb majúscula; gentilici en minúscula."),
    px("Corregeix el títol: «La Plaça Del Diamant.»", ["La plaça del Diamant"], "Només la primera paraula i el nom propi; sense punt."),
    px("Escriu bé l'hora: «Les 10:30h»", ["Les 10.30 h"], "10.30 h."),
    px("Escriu bé el percentatge: «el 20% dels alumnes»", ["el 20 % dels alumnes"], "20 % amb espai."),
    pg("Posa el punt que falta: «Compro pa, llet, ous, etc___»", ["."], "L'abreviatura ja porta punt: serveix com a punt final."),
    pg("Posa el signe decimal: «Costa 3___5 euros.»", [","], "Coma decimal.")
  ],
  dictation: ["El dilluns 6 de març tinc l'examen.", "Parla català, anglès i francès.", "L'Ajuntament d'Eivissa va aprovar el pressupost.", "La Sra. Garcia és eivissenca.", "La reunió és a les 10.30 h.", "Compro pa, llet, ous, etc."]
};

const P9: Basic = {
  id: "p9", n: 9, title: "Puntuar un text sencer: el mètode PUNTS", goal: "Aplicar tot el que has après amb un mètode de revisió de cinc passos, i detectar els errors més freqüents d'examen.",
  cards: [
    { title: "El mètode PUNTS (cinc passos)", html: `<p>Quan revises un text, no mires «tot alhora». Passa-hi cinc vegades, una per cada lletra:</p><table><tr><th></th><th>Pas</th><th>Pregunta</th></tr><tr><td><b>P</b></td><td><b>P</b>unt</td><td>Cada frase té sentit complet i acaba amb punt? Hi ha frases enganxades?</td></tr><tr><td><b>U</b></td><td><b>U</b>na idea</td><td>Cada paràgraf tracta una sola idea? Hi ha un punt i a part quan en comença una altra?</td></tr><tr><td><b>N</b></td><td><b>N</b>o separis</td><td>He posat alguna coma entre subjecte i verb o entre verb i complement? Si és així, la trec.</td></tr><tr><td><b>T</b></td><td><b>T</b>all dels incisos</td><td>Els incisos, apòsits, relatives explicatives i connectors intercalats porten les <b>dues</b> comes?</td></tr><tr><td><b>S</b></td><td><b>S</b>ubordinades i connectors</td><td>Coma darrere de la subordinada anteposada i dels connectors d'inici? Coma davant «però» i «sinó»?</td></tr></table>` },
    { title: "Exemple de revisió: de brut a net", html: `<p><b>Text brut:</b></p><p><i>Tanmateix el director que va arribar tard no va dir res. Els alumnes de C1, van seguir treballant si plou no sortirem.</i></p><p><b>Revisió:</b></p><ul><li><b>P:</b> la segona frase són dues enganxades → separar.</li><li><b>N:</b> «Els alumnes de C1, van seguir» → treure la coma.</li><li><b>T:</b> «el director que va arribar tard» → inciso explicatiu → dues comes.</li><li><b>S:</b> «Tanmateix» obre la frase → coma. «Si plou, no sortirem».</li></ul><p><b>Text net:</b></p><p><i>Tanmateix, el director, que va arribar tard, no va dir res. Els alumnes de C1 van seguir treballant. Si plou, no sortirem.</i></p>` },
    { title: "Els set errors que més puntuen en contra", html: `<ol><li>Coma entre subjecte i verb.</li><li>Connector d'inici sense coma («<s>Tanmateix no…</s>»).</li><li>Un inciso amb una sola coma.</li><li>Interrogants o exclamacions amb signe d'obertura (¿ ¡).</li><li>«etc.» seguit de punts suspensius.</li><li>Majúscula en dies, mesos i llengües.</li><li>Paràgrafs d'una sola frase de cinc línies, sense punts.</li></ol>` },
    { title: "Estratègia d'examen", html: `<ul><li><b>Escriu frases de 15–25 paraules.</b> Més llargues, i et perdràs; més curtes, i el text sonarà tallat.</li><li><b>Si dubtes, fes punt</b> i comença una frase nova. És més segur que embolicar-se amb comes i punt i coma.</li><li><b>Reserva 5 minuts finals</b> per a una passada de revisió: 1) sentit, 2) signes (PUNTS), 3) ortografia.</li><li>Llegeix el teu text <b>en veu baixa</b>: on t'atures de manera natural sol caure un punt o una coma d'inciso.</li></ul>` }
  ],
  vocab: [
    { ca: "revisar", es: "revisar" }, { ca: "el mètode", es: "el método" }, { ca: "una passada", es: "una pasada" }, { ca: "enganxar", es: "pegar, unir" },
    { ca: "la frase llarga", es: "la oración larga" }, { ca: "el paràgraf", es: "el párrafo" }, { ca: "l'error freqüent", es: "el error frecuente" }, { ca: "puntuar", es: "puntuar" },
    { ca: "la subordinada", es: "la subordinada" }, { ca: "el connector", es: "el conector" }, { ca: "en veu baixa", es: "en voz baja" }, { ca: "l'autocorrecció", es: "la autocorrección" }
  ],
  items: [
    c("Quina versió està millor puntuada?", ["Quan vam arribar a Palma, la Marta, la meva germana, ja ens esperava.", "Quan vam arribar a Palma la Marta la meva germana, ja ens esperava.", "Quan vam arribar a Palma, la Marta la meva germana ja ens esperava."], "Quan vam arribar a Palma, la Marta, la meva germana, ja ens esperava.", "Coma després de la subordinada anteposada i dues comes per a l'apòsit."),
    c("Quina versió està millor puntuada?", ["Tanmateix, el projecte, que va costar molt, no va tenir èxit.", "Tanmateix el projecte que va costar molt, no va tenir èxit.", "Tanmateix, el projecte, que va costar molt no va tenir èxit."], "Tanmateix, el projecte, que va costar molt, no va tenir èxit.", "Connector d'inici amb coma i relativa explicativa entre dues comes."),
    c("Quin error té «Per això, els alumnes de C1, haurien de llegir cada dia.»?", ["Hi ha una coma entre el subjecte i el verb", "Falta una coma després de «Per això»", "Sobra el punt final"], "Hi ha una coma entre el subjecte i el verb", "«els alumnes de C1 haurien» no porta coma."),
    c("Quin error té «Pot ser, que plogui demà.»?", ["Hi ha una coma abans d'una completiva", "Falta la majúscula", "Falta un connector"], "Hi ha una coma abans d'una completiva", "«Pot ser que plogui demà» no porta coma."),
    c("Quin error té «Tanmateix el resultat no va ser bo.»?", ["Falta la coma després de «Tanmateix»", "Sobra la majúscula", "Falta un vocatiu"], "Falta la coma després de «Tanmateix»", "Connector d'inici: coma."),
    c("Quin error té «Eivissa, l'illa més gran de les Pitiüses rep molts turistes.»?", ["Falta la segona coma de l'inciso", "Sobra la primera coma", "Falta un punt i coma"], "Falta la segona coma de l'inciso", "Un inciso porta dues comes."),
    c("Quin error té «¿Vols venir amb nosaltres?»?", ["Sobra el signe d'obertura", "Falta una coma", "Falta una majúscula"], "Sobra el signe d'obertura", "En català només hi ha el signe de tancament."),
    c("Quin error té «Parla Català i Anglès.»?", ["Majúscules en llengües", "Falta una coma", "Sobra el punt"], "Majúscules en llengües", "Les llengües s'escriuen amb minúscula."),
    c("Què representa la P de PUNTS?", ["Punt: sentit complet i final de frase", "Pausa", "Paràgraf"], "Punt: sentit complet i final de frase", "Primer pas del mètode."),
    c("Què representa la U de PUNTS?", ["Una idea per paràgraf", "Unitat", "Una coma per frase"], "Una idea per paràgraf", "Una idea, un paràgraf."),
    c("Què representa la N de PUNTS?", ["No separis subjecte i verb amb una coma", "No hi ha comes", "Nova frase"], "No separis subjecte i verb amb una coma", "La regla d'or."),
    c("Què representa la T de PUNTS?", ["Tall dels incisos: dues comes", "Títol", "Temps verbal"], "Tall dels incisos: dues comes", "Incisos, apòsits i relatives explicatives."),
    c("Què representa la S de PUNTS?", ["Subordinades i connectors", "Signes finals", "Sentit"], "Subordinades i connectors", "Coma darrere de la subordinada anteposada i dels connectors."),
    c("Quina és la millor opció si dubtes entre coma i punt?", ["Fer punt i començar una frase nova", "Posar punt i coma sempre", "No posar res"], "Fer punt i començar una frase nova", "És la decisió més segura."),
    c("Quina és la mida ideal d'una frase en un escrit d'examen?", ["15–25 paraules", "Una sola paraula", "Més de 60 paraules"], "15–25 paraules", "Equilibri entre claredat i riquesa."),
    px("Puntua: «Tanmateix el director que va arribar tard no va dir res.»", ["Tanmateix, el director, que va arribar tard, no va dir res."], "Connector d'inici + relativa explicativa."),
    px("Puntua: «Si estudies cada dia aprovaràs l'examen.»", ["Si estudies cada dia, aprovaràs l'examen."], "Subordinada anteposada."),
    px("Puntua: «En primer lloc cal que els alumnes llegeixin cada dia.»", ["En primer lloc, cal que els alumnes llegeixin cada dia."], "Connector d'inici."),
    px("Puntua (aproven només els que llegeixen): «Els alumnes que llegeixen cada dia, aproven l'examen.»", ["Els alumnes que llegeixen cada dia aproven l'examen."], "Relativa especificativa: sense comes."),
    px("Puntua: «Vam arribar a Maó vam sopar al port i després vam tornar a casa.»", ["Vam arribar a Maó, vam sopar al port i després vam tornar a casa."], "Enumeració d'accions."),
    px("Puntua: «Marta la meva amiga de Palma vindrà demà però no es quedarà.»", ["Marta, la meva amiga de Palma, vindrà demà, però no es quedarà."], "Apòsit entre comes i coma davant «però»."),
    px("Corregeix: «Els alumnes de C1, van aprovar.»", ["Els alumnes de C1 van aprovar."], "Sense coma entre subjecte i verb."),
    px("Corregeix: «¿Vols venir?»", ["Vols venir?"], "Sense signe d'obertura."),
    px("Corregeix: «Compro pa, llet, etc...»", ["Compro pa, llet, etc."], "«etc.» sense punts suspensius."),
    px("Corregeix: «el Dilluns parlem Català.»", ["El dilluns parlem català."], "Majúscula inicial; dia i llengua en minúscula."),
    pg("Posa la coma que falta: «Tanmateix___ no ho va aconseguir.»", [","], "Connector d'inici."),
    pg("Posa la coma que falta: «Si plou___ no sortirem.»", [","], "Subordinada anteposada."),
    g("El mètode de revisió de puntuació es diu ___.", ["PUNTS", "punts"], "PUNTS."),
    g("Abans de lliurar l'examen, dedica uns ___ minuts a revisar. (5)", ["5", "cinc"], "Cinc minuts de revisió final.")
  ],
  dictation: ["Tanmateix, el director, que va arribar tard, no va dir res.", "Si estudies cada dia, aprovaràs l'examen.", "Els alumnes de C1 van aprovar l'examen.", "Vull venir, però no puc.", "Necessito tres coses: pa, llet i ous.", "Revisa el text amb el mètode PUNTS."]
};

/** Puntuació des de zero (9 lliçons progressives). */
export const PUNCT: Basic[] = [P1, P2, P3, P4, P5, P6, P7, P8, P9];
