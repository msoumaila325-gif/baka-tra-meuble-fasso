import { Grille } from '@/composants/Carte';
import { Fil } from '@/composants/Fil';
import { chargerMeubles } from '@/lib/meubles';

export const metadata = { title: 'Nouveautés' };

export default function PageNouveautes() {
  return <><Fil ici="Nouveautés" /><div className="large" style={{ paddingBottom: 72 }}><h1 style={{ marginBottom: 28 }}>Nouveautés</h1><Grille meubles={chargerMeubles().filter(m => m.nouveau)} /></div></>;
}
