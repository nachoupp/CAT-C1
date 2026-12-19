# Full de ruta

Metodologia completa: document «Método Parla C1 · Metodología y hoja de ruta» (Claude Docs).

## Fet
- **v4**: arquitectura React 19 + TS + Tailwind 4, CI, PWA, IA al servidor, LanguageTool.
- **v5**: mètode per unitats (descobreix → practica → escriu guiat → parla 4/3/2 → examen amb reescriptura),
  ruta de 18 unitats en 4 fases amb controls, unitats 1-3 completes, gamificació (XP per esforç, nivells B1→C1
  lligats als controls, ratxa setmanal amb comodí, medalles), quadern d'errors amb repàs espaiat,
  píndoles correctores en directe (detector propi + LanguageTool), carpeta d'exàmens (Examen Parla 1 complet
  i exàmens oficials GOIB amb àudio, full de respostes i clau), sense comptes enrere a la pantalla principal.

- **v5.1**: fase 1 completa (unitats 1-6) amb 12+ exemples i 35+ exercicis per unitat (cada ronda en sorteja 20),
  «Practica més», exercicis i exemples nous amb IA, professor interactiu: regles sempre a la vista, la regla
  de cada pregunta es destaca en respondre i s'explica per què les altres opcions són incorrectes.

- **v5.2**: comptes amb Supabase (registre per correu, recuperació de contrasenya, progrés sincronitzat i fusionat
  entre dispositius), IA i veu protegides amb sessió, veu neuronal catalana (/api/tts: Azure o ElevenLabs),
  reproductor d'àudio propi (velocitat, ±5 s, repetició, límit d'audicions als simulacres).
- **v5.3**: veu del Projecte Aina (Matxa, accent balear) com a proveïdor preferent, amb reserva automàtica a Azure/ElevenLabs.
- **v5.4**: "Grava't i et corregeixo": gravació al navegador, transcripció Scribe v2 (ElevenLabs), mètriques de fluïdesa (paraules/minut, crosses, pauses, varietat, connectors), correcció amb els 5 criteris de l'oral, errors al quadern i reformulacions per escoltar i repetir. També dins el pas "Parla" de cada unitat.
- **v5.5**: unitats 1–6 ampliades a 60+ exercicis cadascuna (frase correcta, pronoms, estil indirecte, registre, lèxic, ortografia); la correcció accepta la paraula o la frase sencera.
- **v6.0**: fase 2 de la ruta (unitats 7-9 amb regles i Control 3), Examen Parla 2, escoltes de pràctica i dictats amb veu natural, àudios oficials dins del reproductor, escàner amb OCR i correcció, botó de pantalla encesa, panell d'estat dels serveis, model Gemini amb reserva automàtica, versió visible a Perfil.
- **v6.1**: Fase 0 · Fonaments (10 lliçons des de zero: nombres, ordinals i dates, colors, família, verbs bàsics, articles i possessius, accents per regla i per temes, lletres i sons) amb vocabulari amb àudio, pràctica i dictat; la sessió d'avui comença pels fonaments; 85 frases de dictat i 14 escoltes; diccionari català ⇄ castellà dins l'app.

- **v6.2**: Profe IA amb límit de temps i cadena de models Gemini (2.5-flash, lite…) amb reintents; voces estables (cua i reintents, sense canvi silenciós de veu); globus de paraula en tocar-la; explicació de cada opció incorrecta (no existeix / altra estructura / altre temps); truc D-U-C dels nombres i trucs d'estudi; guia d'estil per tipus de text.
- **v6.3**: conversa en veu amb micro (mans lliures) i correcció final; diccionari amb historial, família de paraules, locucions, registre, sinònims per matís i «Les meves paraules» amb repàs espaiat; correcció de textos amb errors marcats, tipus d'error, consells per criteri, frases millorables i revisió d'estructura; guia d'estil interactiva (connectors, registre, frases llargues, repeticions); Profe IA en xat amb context del quadern, fotos i dictat.
- **v6.4**: unitats 10–12 completes (burocràcia, economia i consum, disseny i publicitat) amb lliçó, model, exemples, 40+ exercicis, esquelet, oral, examen i regles. Contingut generat amb IA: cal revisar-lo.
- **v6.5**: unitats 13–15 completes (paisatge i gastronomia, humor i ironia, societat) amb lliçó, model, exemples, 40+ exercicis, esquelet, oral, examen i regles. Contingut generat amb IA: cal revisar-lo (sobretot frases fetes i refranys).

## Proper
1. Unitats 7-9 (fase 2) i Control 3.
2. Examen Parla 2 i 3.
3. Sincronització entre dispositius amb compte.
4. Banc Àrea 2 ampliat i etiquetat per tema.
5. Correcció automàtica de l'oral a partir del dictat.

## v6.7 — Gramàtica a fons: puntuació des de zero (prioritat)
- Nou curs P1–P9 (`src/content/punctuation.ts`): frase i punt → coma (llistes/vocatius, incisos, connectors/subordinades) → punt i coma i dos punts → ?, ! i punts suspensius → cometes, parèntesis, guions i ratlles → majúscules i xifres → mètode de revisió PUNTS.
- Nou mode d'exercici `exact` (puntuació i majúscules comptades): «Puntua…», «Posa el signe…».
- Pantalla «Gramàtica a fons» amb dos blocs (Puntuació, Pronoms febles); pendents: accents i formes verbals.

## v6.8 — Gramàtica a fons: accents des de zero (A1–A8)
- `src/content/accents.ts`: síl·labes i tònica → agudes → planes → esdrúixoles/monosíl·labs/canvis (plurals, adverbis en -ment) → accent obert i tancat → dièresi → 15 diacrítics (IEC 2016; dona i adeu sense accent) → mètode TONA.
- Correcció: «dóna» → «dona» a G6 i U10 (normativa 2017).

## v6.9 — Del A1 al C1 (fase 1 del pla v8)
- `src/content/levels.ts`: mapa de nivells A1–C1 (reutilitza Fonaments, Gramàtica a fons i Unitats) + prova de nivell de 30 preguntes.
- Pantalla «Del A1 al C1» (ruta `nivells`) i `prova-nivell`; el nivell d'inici es desa a `lessons["nivell-inici"]`. Sense bloquejos.

## v6.10 — A1: lèxic temàtic (L1–L5)
- `src/content/lexicon.ts`: L1 escola, L2 casa, L3 ciutat, L4 menjar i botigues, L5 cos i salut. Apareixen a A1 del mapa de nivells. Pendent: roba i estacions, oficis, animals, transport, festes.

## v6.11 — Formes verbals V1–V10
- Present regular i irregular, perfet i participis, imperfet i plusquamperfet, futur i condicional, imperatiu, subjuntiu present i imperfet, gerundi i perífrasis, formes de les Illes (aquesta darrera pendent de revisió amb font normativa balear).
- Repartides al mapa de nivells: A2 (V1–V2), B1 (V3–V6, V9), B2 (V7, V8, V10).

## v6.12 — Expressió E1–E5
- Connectors, text argumentatiu, per/per a i règim verbal, relatius, registre formal i calcs freqüents. B1 (E1, E3) i B2 (E2, E4, E5).

## v6.13 — Lèxic A1 L6–L10
- Roba i estacions, oficis, animals i natura, transport i viatges, festes i calendari.

## v6.13 — Lectures i escoltes A1–A2
- R1–R6: text amb àudio complet, comprensió (cert/fals, preguntes), llenguatge del text i dictat. A1: R1–R3; A2: R4–R6.
- Botons ▶ amb estat visible i reproducció automàtica (vocabulari i dictat).

## v6.14 — Dies i mesos (L11), recursos de base, opcions barrejades, barbarismes B1–B5, unitats 16–18

## v6.15 — Lèxic A2–B1 (L12–L16): salut, viatges, feina, oci i cultura, medi ambient i tecnologia

## v6.16 — Botó «Continua» just sota la resposta (sense haver de baixar)

## v6.17 — Ruta i Practica unides: mapa «El camí fins al C1» a dalt i entrenament lliure a sota (4 pestanyes)

## v6.18 — Lèxic quotidià L17–L26 (transports, natura, platja, casa, compres, restaurant, aliments, serveis, esports/hores, festes i frases) + enllaços als vocabularis en imatges de Catalunya i de les Illes (només enllaç; llicència CC BY-NC-ND)

## v6.19 — Conversa guiada (12 situacions A1–B1): l'interlocutor parla i tries entre respostes suggerides; traduccions, àudio automàtic i «continua sol» activables (idea de Mondly)

## v6.20 — Look modern: fons amb degradat, targetes més arrodonides amb ombra suau, barra inferior flotant, Ruta/Practica/Nivells en dues columnes en pantalla ampla

## v6.21 — Verbs: terminacions subratllades a les taules, fitxa «Quan s'usa» a V1–V10 i botó «Ara practica» fix a baix a totes les lliçons

## v6.22 — Navegació reorganitzada: Avui · Aprèn · Practica (5 habilitats) · Exàmens · Jo (quadern, progrés, calendari, compte)

## v6.23 — Veu estable: llavor fixa per text i estabilitat màxima a ElevenLabs, normalització de signes (cometes, guions llargs, punts suspensius)

## v6.24 — Veu: dies, mesos i estacions es pronuncien amb la seqüència com a context (dimarts, febrer, abril, juny, setembre…)

## v6.25 — Àrea 3 amb els exàmens oficials
- 26 consignes oficials del C1 del GOIB (gener 2020 – maig 2026), resumides i lligades al seu tipus de text; les de 2025-2026 queden marcades per als simulacres.
- Guia d'estil: tres tipus nous que surten a l'examen (ressenya, notícia, article per a revista) i, a cada tipus, quantes vegades ha sortit. La guia s'obre amb el tipus de la consigna.
- Avís de 0 punts per sota de 155 / 235 paraules (norma oficial), també dins la correcció amb IA.
- Enllaços de PDF i àudios de les 13 convocatòries a la web nova de l'IEB (iebalearics.org).

## v6.26 — Banc de l'Àrea 2 amb el pes de l'examen real
- De 36 a 193 preguntes, totes etiquetades per fenomen (ortografia, lèxic i barbarismes, verbs, preposicions, pronoms, relatius, frases fetes, puntuació). Preguntes pròpies, no copiades dels exàmens oficials.
- 3 textos amb 10 buits cadascun, com els ítems 21-30 de l'examen.
- Simulacre Àrea 2 (i Àrea 2 de l'Examen Parla): 20 frases amb el repartiment real (5 d'ortografia, 5 de lèxic, 3 de verbs…) + un text de 10 buits, que es veu sencer mentre respons.
- Repàs espaiat: es pot filtrar per tema.

## v6.27 — Llistes d'àudio completes: F1 (0–1.000.000, 37 entrades) i F2 (ordinals, 7 dies, 12 mesos, 4 estacions i hores)

## v6.27 — Simulacres de març amb exàmens oficials
- Claus oficials de les Àrees 1 i 2 de 12 convocatòries (totes menys gener 2022) carregades: la correcció dels exàmens oficials ja no demana copiar el solucionari. Accepta els ítems amb dues respostes vàlides.
- «Simulacre oficial» sencer: Àrea 1 amb àudios de dues audicions i full V/F i a/b/c, Àrea 2 amb full de 30, Àrea 3 amb les dues consignes de la convocatòria i correcció amb la rúbrica, Àrea 4 guiada. Informe amb nota per àrea i ítems fallats.
- Simulacre 1 (diagnòstic): maig 2024, 31 de gener. Simulacre 2 (assaig general): gener 2024, 21 de febrer. Totes dues dates al calendari.
- Conversa: errors del micròfon visibles i detector de pauses arreglat als mòbils.

## v6.28 — Veu d'Aina sense servidor propi
- `/api/tts` crida el Space de Hugging Face `projecte-aina/matxa-alvocat-tts-ca` amb `@gradio/client` (Olga i Quim, accent balear) com a primera veu, amb ElevenLabs de reserva si tarda més de 22 s o falla.
- L'app desperta el Space en obrir-se; avisa si s'està despertant i quan sona la reserva; després d'una reserva fa servir ElevenLabs 90 s i torna a provar Aina. L'àudio de reserva no es desa a la memòria cau.
- Perfil → Veu: Olga, Quim o ElevenLabs.

## v6.28 — Guia d'estructura a la conversa en veu (obrir, desenvolupar, matisar, tancar, esquelet amb IA i valoració de l'estructura), Taller guiat de redacció (pla, parts amb fórmules i connectors, revisió) i ona de recepció del micròfon

## v6.29 — Banc de fórmules orals (14 funcions, ~120 fórmules amb àudio) dins la guia de la conversa i com a pantalla pròpia

## v6.30 — Exposició oral guiada: guió per fases amb temps (introducció, 2 idees, contrast, conclusió), notes pròpies i marcador «ara toca» mentre graves

## v6.31 — Tria de veu amb prova
- Perfil → Veu: totes les veus d'Aina (balear, central, nord-occidental, valencià), ElevenLabs i la veu del dispositiu, cadascuna amb ▶ per escoltar una frase difícil sense canviar la veu triada.

## v6.32 — Aina per HTTP directe
- El Space d'Aina es crida amb l'API HTTP de Gradio (POST + resultat SSE) en lloc de `@gradio/client`, que a Vercel no responia i feia que totes les veus sonessin amb ElevenLabs.
- Perfil → Serveis: botó «Prova Aina» que mostra si respon i, si no, l'error exacte.

## v6.33 — Resposta visual en prémer
- Tots els botons s'encongeixen una mica en prémer-los (també a l'iPhone).
- Indicador global a dalt: «Carregant l'àudio…» i «Sonant · toca per aturar» per a qualsevol botó ▶.

## v6.34 — Jo: Ajustos visibles i botons d'enrere
- Nova pantalla Jo → Ajustos: veu, paraules tocables, serveis (amb «Prova Aina»), compte i còpia de dades. Abans era amagada dins d'«Estadístiques i progrés».
- Botó d'enrere a Quadern, Estadístiques, Ajustos i Parla; Calendari i Contrasenya nova tornen a Jo; en entrar al compte es torna a Jo. Els simulacres oficials marquen la pestanya Exàmens.
- Test que falla si una pàgina que no és una pestanya no té botó d'enrere.
