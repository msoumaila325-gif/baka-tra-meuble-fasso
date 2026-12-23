import { Fil } from '@/composants/Fil';
import { Selection } from '@/composants/Selection';

export const metadata = { title: 'Ma sélection' };

export default function PageSelection() {
  return <><Fil ici="Ma sélection" /><div className="large"><h1>Ma sélection</h1></div><Selection /></>;
}
