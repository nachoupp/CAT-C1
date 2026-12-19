import { Page, List, Row, Icon } from "../../components/ui";
import { useStore } from "../../lib/store";
import { isoDate } from "../../lib/dates";
import { dueErrors } from "../../lib/notebook";

/** Espai personal: quadern, estadístiques, calendari i compte. */
export default function Jo() {
  const s = useStore((x) => x);
  const due = dueErrors(s, isoDate()).length;
  return (
    <Page title="Jo" subtitle="El teu quadern, el teu progrés, el teu compte i els ajustos (veu inclosa).">
      <List>
        <Row left={<Icon tone="escr">✎</Icon>} title="Quadern" detail={due > 0 ? `${due} errors per repassar · les teves paraules i la teoria per consultar` : "Els teus errors, les teves paraules i la teoria per consultar"} to="quadern" />
        <Row left={<Icon tone="good">◔</Icon>} title="Estadístiques i progrés" detail="Els teus punts, ratxes i resultats" to="perfil" />
        <Row left={<Icon tone="sist">▦</Icon>} title="Calendari" detail="Les teves dates i el pla de les setmanes" to="calendari" />
        <Row left={<Icon tone="fg">☺</Icon>} title="Compte" detail="Entra, sincronitza i canvia la contrasenya" to="compte" />
        <Row left={<Icon tone="accent">⚙</Icon>} title="Ajustos" detail="Veu (Aina o ElevenLabs), paraules tocables, serveis i còpia de dades" to="ajustos" />
      </List>
    </Page>
  );
}
