/**
 * Banc de barbarismes, castellanismes i frases fetes. Cada lliçó es genera a partir d'una taula
 * (forma castellana → forma normativa) i d'unes frases per corregir i completar.
 */
import type { Basic } from "./basics";
import type { PracticeItem } from "./units";

type Pair = { es: string; ca: string; note?: string };
type Sent = { bad: string; good: string; why: string };
type Gap = { q: string; a: string; why: string };

const pick = <T,>(arr: readonly T[], i: number, n: number): T[] => Array.from({ length: n }, (_, j) => arr[(i + 1 + j * 3) % arr.length]);

function build(o: { id: string; n: number; title: string; goal: string; intro: string; pairs: Pair[]; sents: Sent[]; gaps: Gap[]; dictation: string[]; tip?: string; askAs?: (p: Pair) => string }): Basic {
  const ask = o.askAs ?? ((p: Pair) => `Com es diu en català «${p.es}»?`);
  const cas = o.pairs.map((p, i): PracticeItem => {
    const ds = pick(o.pairs.filter((x) => x.ca !== p.ca), i, 2).map((x) => x.ca);
    return { type: "choice", q: ask(p), options: [p.ca, ...ds], answer: p.ca, e: `${p.es} → ${p.ca}.${p.note ? " " + p.note : ""}` };
  });
  const fixes = o.sents.map((s): PracticeItem => ({ type: "fix", q: `Corregeix: «${s.bad}»`, answers: [s.good], e: s.why }));
  const gaps = o.gaps.map((g): PracticeItem => ({ type: "gap", q: g.q, answers: [g.a], e: g.why }));
  return {
    id: o.id, n: o.n, title: o.title, goal: o.goal,
    cards: [
      { title: "Idea clau", html: o.intro },
      { title: "La taula: castellà → català", html: `<table><tr><th>❌ Castellà o calc</th><th>✅ Forma normativa</th></tr>${o.pairs.map((p) => `<tr><td>${p.es}</td><td><b>${p.ca}</b>${p.note ? `<br><span class="muted">${p.note}</span>` : ""}</td></tr>`).join("")}</table>` },
      { title: "Com no cometre l'error", html: o.tip ?? `<ul><li>Aprèn la forma catalana en una frase sencera, no sola.</li><li>Quan dubtis, busca la paraula al diccionari normatiu (DIEC).</li><li>Repeteix en veu alta les que més t'escapen.</li></ul>` }
    ],
    vocab: o.pairs.slice(0, 14).map((p) => ({ ca: p.ca, es: p.es })),
    items: [...cas, ...fixes, ...gaps],
    dictation: o.dictation
  };
}

const B1 = build({
  id: "b1", n: 1, title: "Adverbis i connectors castellans", goal: "Substituir els adverbis i connectors castellans més freqüents per la forma catalana.",
  intro: `<p>Els errors més freqüents a l'oral són les paraules curtes que es cuen de passada: <i>pues, ya, todavía, entonces</i>. Convé tenir la correspondència catalana a punt perquè surti sola.</p>`,
  pairs: [
    { es: "pues", ca: "doncs" }, { es: "ya", ca: "ja" }, { es: "todavía / aún", ca: "encara" }, { es: "entonces", ca: "aleshores / llavors" }, { es: "además", ca: "a més" }, { es: "sin embargo", ca: "tanmateix / no obstant això" },
    { es: "aunque", ca: "encara que / tot i que" }, { es: "siempre", ca: "sempre" }, { es: "nunca", ca: "mai" }, { es: "nada", ca: "res" }, { es: "nadie", ca: "ningú" }, { es: "bastante", ca: "prou" },
    { es: "quizás", ca: "potser" }, { es: "enseguida", ca: "de seguida" }, { es: "a veces", ca: "de vegades" }, { es: "a menudo", ca: "sovint" }, { es: "de repente", ca: "de sobte" }, { es: "sobre todo", ca: "sobretot" },
    { es: "por lo menos", ca: "almenys" }, { es: "por eso", ca: "per això" }
  ],
  sents: [
    { bad: "Pues no ho sé.", good: "Doncs no ho sé.", why: "pues → doncs." },
    { bad: "Ya he acabat.", good: "Ja he acabat.", why: "ya → ja." },
    { bad: "Todavía no he menjat.", good: "Encara no he menjat.", why: "todavía → encara." },
    { bad: "Además, vull dir una cosa.", good: "A més, vull dir una cosa.", why: "además → a més." },
    { bad: "Sin embargo, hi aniré.", good: "Tanmateix, hi aniré.", why: "sin embargo → tanmateix." },
    { bad: "Nunca he estat a Roma.", good: "Mai no he estat a Roma.", why: "nunca → mai." },
    { bad: "No hi ha nadie.", good: "No hi ha ningú.", why: "nadie → ningú." },
    { bad: "Quizás vindré demà.", good: "Potser vindré demà.", why: "quizás → potser." }
  ],
  gaps: [
    { q: "___ ho sé. (pues)", a: "Doncs", why: "doncs." }, { q: "___ he acabat. (ya)", a: "Ja", why: "ja." }, { q: "___ no he dinat. (todavía)", a: "Encara", why: "encara." },
    { q: "No vull ___ . (nada)", a: "res", why: "res." }, { q: "No ha vingut ___ . (nadie)", a: "ningú", why: "ningú." }, { q: "___ vindré demà. (quizás)", a: "Potser", why: "potser." }
  ],
  dictation: ["Doncs no ho sé.", "Ja he acabat els deures.", "Encara no he dinat.", "A més, vull dir una cosa.", "Mai no he estat a Roma.", "Potser vindré demà."],
  tip: `<ul><li>Amb <b>mai</b> i <b>res</b>, el català diu <i>No… res</i>, <i>Mai no…</i>.</li><li>«De vegades» i «a vegades» són vàlids; «a veces» no.</li><li>Fes-te una targeta amb les cinc que més t'escapen i digues-les en veu alta.</li></ul>`
});

const B2 = build({
  id: "b2", n: 2, title: "Verbs: calcs i formes incorrectes", goal: "Triar el verb català correcte on el castellà indueix a l'error.",
  intro: `<p>Molts calcs són verbs: <i>tenir que</i>, <i>donar-se compte</i>, <i>posar-se a</i>… El truc és memoritzar el verb català que ocupa el lloc del castellà.</p>`,
  pairs: [
    { es: "tener que", ca: "haver de" }, { es: "darse cuenta", ca: "adonar-se" }, { es: "ponerse a", ca: "posar-se a" }, { es: "volver", ca: "tornar" }, { es: "llegar", ca: "arribar" }, { es: "parecer", ca: "semblar" },
    { es: "encontrar", ca: "trobar" }, { es: "quedarse", ca: "quedar-se" }, { es: "dejar", ca: "deixar" }, { es: "echar de menos", ca: "enyorar / trobar a faltar" }, { es: "hacer falta", ca: "caldre / fer falta" }, { es: "pasar (el tiempo)", ca: "passar" },
    { es: "entender", ca: "entendre" }, { es: "seguir", ca: "seguir / continuar" }, { es: "preguntar", ca: "preguntar" }, { es: "olvidar", ca: "oblidar" }
  ],
  sents: [
    { bad: "Tinc que marxar.", good: "He de marxar.", why: "haver de." },
    { bad: "Em vaig donar compte de l'error.", good: "Em vaig adonar de l'error.", why: "adonar-se." },
    { bad: "M'agrada que sembli bé.", good: "M'agrada que sembli bé.", why: "Correcte; no cal canviar res." },
    { bad: "Em va semblar que plorava.", good: "Em va semblar que plorava.", why: "Correcte." },
    { bad: "T'enyoro molt.", good: "T'enyoro molt.", why: "Correcte." }
  ].filter((s) => s.bad !== s.good),
  gaps: [
    { q: "___ marxar. (haver de, jo)", a: "He de", why: "he de." }, { q: "Em vaig ___ de l'error. (adonar)", a: "adonar", why: "adonar-se." }, { q: "Ja ___ a casa. (arribar, nosaltres, present)", a: "arribem", why: "arribem." },
    { q: "Em va ___ que plovia. (semblar)", a: "semblar", why: "semblar." }, { q: "Ho he ___ al carrer. (trobar)", a: "trobat", why: "trobat." }, { q: "No ho ___ . (oblidar, tu, imperatiu negatiu)", a: "oblidis", why: "oblidis." },
    { q: "T'___ molt. (enyorar, jo)", a: "enyoro", why: "enyorar." }
  ],
  dictation: ["He de marxar aviat.", "Em vaig adonar de l'error.", "Cal que vinguis demà.", "Em va semblar que plorava.", "T'enyoro molt.", "Ho he trobat al carrer."]
});

const B3 = build({
  id: "b3", n: 3, title: "Locucions i preposicions", goal: "Evitar els calcs «a nivell de», «en base a», «degut a», «de cara a» i d'altres.",
  intro: `<p>Aquests calcs són els que més sovint penalitzen la correcció a l'examen. Cada un té una alternativa catalana clara.</p>`,
  pairs: [
    { es: "a nivell de", ca: "quant a / pel que fa a" }, { es: "en base a", ca: "segons / d'acord amb" }, { es: "degut a", ca: "a causa de / per" }, { es: "de cara a", ca: "per a / amb vista a" }, { es: "a part de", ca: "a més de" },
    { es: "en quant a", ca: "quant a" }, { es: "al arribar", ca: "en arribar" }, { es: "por favor", ca: "si us plau" }, { es: "se tracta sobre", ca: "es tracta de" },
    { es: "sobre las 9", ca: "cap a les 9" }, { es: "en el caso de que", ca: "en cas que" }
  ],
  sents: [
    { bad: "A nivell de feina, tot va bé.", good: "Pel que fa a la feina, tot va bé.", why: "pel que fa a." },
    { bad: "En base a l'informe, decidirem.", good: "Segons l'informe, decidirem.", why: "segons." },
    { bad: "Degut a la pluja, no vam sortir.", good: "A causa de la pluja, no vam sortir.", why: "a causa de." },
    { bad: "Al arribar, em vaig dutxar.", good: "En arribar, em vaig dutxar.", why: "en + infinitiu." },
    { bad: "Vindré sobre les nou.", good: "Vindré cap a les nou.", why: "cap a les nou." },
    { bad: "Es tracta sobre un error.", good: "Es tracta d'un error.", why: "tractar-se de." },
    { bad: "En quant a mi, no hi ha problema.", good: "Quant a mi, no hi ha problema.", why: "quant a." },
    { bad: "En el cas de que plogui, no vindrem.", good: "En cas que plogui, no vindrem.", why: "en cas que." }
  ],
  gaps: [
    { q: "___ la feina, tot va bé. (pel que...)", a: "Pel que fa a", why: "pel que fa a." }, { q: "___ l'informe, decidirem. (segons)", a: "Segons", why: "segons." }, { q: "No vam sortir a ___ de la pluja.", a: "causa", why: "a causa de." },
    { q: "___ arribar, em vaig dutxar.", a: "En", why: "en arribar." }, { q: "Vindré ___ a les nou.", a: "cap", why: "cap a." }, { q: "___ que plogui, no vindrem. (cas)", a: "En cas", why: "en cas que." }
  ],
  dictation: ["Pel que fa a la feina, tot va bé.", "Segons l'informe, decidirem demà.", "A causa de la pluja, no vam sortir.", "En arribar, em vaig dutxar.", "Vindré cap a les nou.", "Es tracta d'un error."],
  tip: `<ul><li>«<b>Degut a</b>» és calc: «degut» només és el participi de <i>deure</i> (<i>l'import degut</i>).</li><li>«<b>A nivell de</b>» només es pot dir de nivells reals: <i>a nivell del mar</i>.</li><li>Quan dubtis, «<b>segons</b>» i «<b>pel que fa a</b>» no fallen mai.</li></ul>`
});

const B4 = build({
  id: "b4", n: 4, title: "Falsos amics i paraules de la casa", goal: "Distingir paraules que s'assemblen al castellà però no signifiquen el mateix.", intro: `<p>Hi ha paraules gairebé iguals en les dues llengües que tenen un altre ús. Les més insidioses són aquestes.</p>`,
  pairs: [
    { es: "ropa", ca: "roba", note: "No és «robar»." }, { es: "pelo", ca: "cabell / pèl", note: "El del cap és el cabell." }, { es: "rato", ca: "estona" }, { es: "cuento", ca: "conte" }, { es: "cuenta", ca: "compte" },
    { es: "salir", ca: "sortir" }, { es: "mesa", ca: "taula" }, { es: "caja", ca: "caixa" }, { es: "hijo", ca: "fill" }, { es: "mujer", ca: "dona" }, { es: "calle", ca: "carrer" },
    { es: "ciudad", ca: "ciutat" }, { es: "aceite", ca: "oli" }
  ],
  sents: [
    { bad: "Fa una estona que espero.", good: "Fa una estona que espero.", why: "Correcte." },
    { bad: "Fa un rato que espero.", good: "Fa una estona que espero.", why: "rato → estona." },
    { bad: "Em vaig posar la ropa.", good: "Em vaig posar la roba.", why: "roba." },
    { bad: "Té el pelo llarg.", good: "Té el cabell llarg.", why: "cabell." },
    { bad: "Vaig llegir un cuento.", good: "Vaig llegir un conte.", why: "conte." },
    { bad: "He de pagar el compte.", good: "He de pagar el compte.", why: "Correcte." },
    { bad: "Has d'anar a la calle.", good: "Has d'anar al carrer.", why: "carrer." },
    { bad: "Vull aceite d'oliva.", good: "Vull oli d'oliva.", why: "oli." }
  ].filter((s) => s.bad !== s.good),
  gaps: [
    { q: "Em poso la ___ . (ropa)", a: "roba", why: "roba." }, { q: "Té el ___ llarg. (pelo)", a: "cabell", why: "cabell." }, { q: "Fa una ___ que espero. (rato)", a: "estona", why: "estona." },
    { q: "Vaig llegir un ___ . (cuento)", a: "conte", why: "conte." }, { q: "El ___ d'oliva és bo. (aceite)", a: "oli", why: "oli." }, { q: "Visc en una ___ gran. (ciudad)", a: "ciutat", why: "ciutat." }
  ],
  dictation: ["Em poso la roba.", "Té el cabell llarg.", "Fa una estona que espero.", "Vaig llegir un conte.", "Vull oli d'oliva.", "Visc en una ciutat gran."]
});

type Idiom = { e: string; m: string; ex: string };
const IDIOMS: Idiom[] = [
  { e: "ploure a bots i barrals", m: "ploure molt", ex: "Ahir va ploure a bots i barrals." },
  { e: "tenir mala llet", m: "tenir mal geni o mala intenció", ex: "No et fiïs d'ell: té mala llet." },
  { e: "no tenir pèls a la llengua", m: "dir les coses sense embuts", ex: "La directora no té pèls a la llengua." },
  { e: "agafar el bou per les banyes", m: "afrontar un problema amb decisió", ex: "Cal agafar el bou per les banyes." },
  { e: "treure foc pels queixals", m: "estar molt enfadat", ex: "Treia foc pels queixals." },
  { e: "quedar-se de pedra", m: "quedar-se molt sorprès", ex: "Em vaig quedar de pedra." },
  { e: "de mica en mica", m: "poc a poc", ex: "De mica en mica ho aprendràs." },
  { e: "a corre-cuita", m: "amb molta pressa", ex: "Va sortir a corre-cuita." },
  { e: "fer cara de pomes agres", m: "fer mala cara", ex: "Feia cara de pomes agres." },
  { e: "ploure sobre mullat", m: "empitjorar una cosa ja dolenta", ex: "És ploure sobre mullat." },
  { e: "tenir la mosca al nas", m: "estar molest", ex: "Avui té la mosca al nas." },
  { e: "fer-se l'orni", m: "fer el desentès", ex: "No facis l'orni." },
  { e: "tocar el dos", m: "marxar", ex: "Va tocar el dos de seguida." },
  { e: "anar de bòlit", m: "estar molt ocupat o no arribar a tot", ex: "Vaig de bòlit aquesta setmana." }
];

const B5: Basic = {
  id: "b5", n: 5, title: "Frases fetes i locucions", goal: "Reconèixer i usar 14 frases fetes habituals en una redacció o a l'oral.",
  cards: [
    { title: "Per què serveixen", html: `<p>Una frase feta ben posada dona naturalitat a l'oral i a la redacció. Però només una o dues per text, i sempre amb sentit.</p>` },
    { title: "Les 14 que cal saber", html: `<table><tr><th>Frase feta</th><th>Vol dir</th><th>Exemple</th></tr>${IDIOMS.map((i) => `<tr><td><b>${i.e}</b></td><td>${i.m}</td><td><i>${i.ex}</i></td></tr>`).join("")}</table>` },
    { title: "Com usar-les", html: `<ul><li>Conjuga el verb: <i>Ahir <b>va ploure</b> a bots i barrals.</i></li><li>No les traduïs del castellà: les paraules són fixes.</li><li>No n'hi posis més de dues en un text.</li></ul>` }
  ],
  vocab: IDIOMS.map((i) => ({ ca: i.e, es: i.m })),
  items: [
    ...IDIOMS.map((i, k): PracticeItem => ({ type: "choice", q: `Què vol dir «${i.e}»?`, options: [i.m, IDIOMS[(k + 4) % IDIOMS.length].m, IDIOMS[(k + 9) % IDIOMS.length].m], answer: i.m, e: `${i.e}: ${i.m}.` })),
    ...IDIOMS.slice(0, 8).map((i, k): PracticeItem => ({ type: "choice", q: `Quina frase feta vol dir «${i.m}»?`, options: [i.e, IDIOMS[(k + 5) % IDIOMS.length].e, IDIOMS[(k + 10) % IDIOMS.length].e], answer: i.e, e: `${i.e}.` })),
    { type: "gap", q: "Ahir va ploure a ___ i barrals.", answers: ["bots"], e: "ploure a bots i barrals." },
    { type: "gap", q: "No té ___ a la llengua. (pèls)", answers: ["pèls"], e: "no tenir pèls a la llengua." },
    { type: "gap", q: "Em vaig quedar de ___ . (pedra)", answers: ["pedra"], e: "quedar-se de pedra." },
    { type: "gap", q: "Hem de ___ el bou per les banyes. (agafar)", answers: ["agafar"], e: "agafar el bou per les banyes." },
    { type: "gap", q: "De mica en ___ ho aprendràs.", answers: ["mica"], e: "de mica en mica." },
    { type: "fix", q: "Corregeix: «Va plovre a bots i barrals.»", answers: ["Va ploure a bots i barrals"], e: "ploure." },
    { type: "fix", q: "Corregeix: «No té pèls en la llengua.»", answers: ["No té pèls a la llengua"], e: "a la llengua." }
  ],
  dictation: ["Ahir va ploure a bots i barrals.", "La directora no té pèls a la llengua.", "Em vaig quedar de pedra.", "De mica en mica ho aprendràs.", "Va sortir a corre-cuita.", "Cal agafar el bou per les banyes."]
};

export const BARBARISMES: Basic[] = [B1, B2, B3, B4, B5];
