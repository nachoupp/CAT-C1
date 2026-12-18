import { Page, Card, ExtLink, Note } from "../../components/ui";

const GROUPS: { title: string; items: { name: string; href: string; note: string }[] }[] = [
  { title: "Per començar de zero (A1)", items: [
    { name: "Comprensions orals A1", href: "https://www.auladecatala.com/comprensions-orals-a1/", note: "Àudios curts amb preguntes." },
    { name: "Comprensions lectores A1", href: "https://www.auladecatala.com/comprensions-lectores-a1/", note: "Textos breus amb activitats." },
    { name: "Recursos per aprendre català", href: "https://www.auladecatala.com/catala-inicial/recursos/", note: "Materials per a alumnat acabat d'arribar." },
    { name: "Viure a Catalunya. Vocabulari en imatges (PDF)", href: "https://projectes.xtec.cat/aula-acollida/wp-content/uploads/usu59/2025/09/Viure-a-Catalunya.-Vocabulari-en-imatges.pdf", note: "Vocabulari il·lustrat per temes (Generalitat, 2024), per mirar i repassar." },
    { name: "Viure a les Illes Balears. Vocabulari en imatges", href: "https://caib.es/webgoib/vols-aprendre-catal%C3%A0-", note: "L'edició de les Illes (Institut d'Estudis Baleàrics): descarrega'n el PDF." },
    { name: "Exercicis de vocabulari", href: "https://ca.ver-taal.com/vocabulari.htm", note: "Vocabulari per temes amb exercicis." }
  ] },
  { title: "Diccionaris i consulta", items: [
    { name: "Diccionari de l'IEC (DIEC)", href: "http://dlc.iec.cat/", note: "El diccionari normatiu: la referència de l'examen." },
    { name: "Diccionari.cat", href: "http://www.diccionari.cat/", note: "Diccionari general." },
    { name: "Diccionari escolar (DICDIDAC)", href: "http://www.dicdidac.cat/", note: "Definicions senzilles per a nivells baixos." },
    { name: "Diccionari multilingüe", href: "http://www.multilingue.cat/", note: "Català–castellà i altres llengües." },
    { name: "TERMCAT", href: "http://www.termcat.cat/ca/Diccionaris_En_Linia/", note: "Diccionaris terminològics en línia." },
    { name: "Conjugador de verbs", href: "http://www.verbscatalans.com/", note: "Totes les formes verbals." }
  ] },
  { title: "Lectura i cultura", items: [
    { name: "Enciclopèdia catalana", href: "http://www.enciclopedia.cat/", note: "Per ampliar vocabulari i temes." },
    { name: "LletrA. Literatura catalana", href: "http://lletra.uoc.edu/", note: "Textos literaris." },
    { name: "Mapa literari català", href: "http://www.mapaliterari.cat/ca/", note: "Autors i llocs." }
  ] }
];

/** Recursos externs de base (Aula de català i altres), amb l'atribució que demana la llicència. */
export default function Resources() {
  return (
    <Page title="Recursos de base" subtitle="Enllaços fiables per començar poc a poc i consultar." back={{ to: "nivells", label: "Nivells" }}>
      {GROUPS.map((g) => (
        <section key={g.title} className="mt-4">
          <h2 className="mb-2 px-1 text-[13px] font-semibold uppercase tracking-wider text-muted">{g.title}</h2>
          <Card className="divide-y divide-line">
            {g.items.map((x) => (
              <div key={x.href} className="px-4 py-3">
                <ExtLink href={x.href}>{x.name} ↗</ExtLink>
                <div className="text-[13.5px] text-muted">{x.note}</div>
              </div>
            ))}
          </Card>
        </section>
      ))}
      <Note>«Viure a Catalunya. Vocabulari en imatges» © Generalitat de Catalunya, Departament de Cultura (llicència CC BY-NC-ND 4.0): només l'enllacem, no n'hem adaptat el contingut; les lliçons L17–L26 són d'elaboració pròpia. Els enllaços de l'A1 provenen d'Aula de català (auladecatala.com), amb llicència Creative Commons Reconeixement–NoComercial 4.0. L'app només els enllaça; el contingut és dels seus autors.</Note>
    </Page>
  );
}
