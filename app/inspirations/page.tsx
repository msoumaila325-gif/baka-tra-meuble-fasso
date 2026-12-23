import { Fil } from '@/composants/Fil';
import { Galerie } from '@/composants/Galerie';
import { Salon } from '@/composants/Salon';

export const metadata = { title: 'Inspirations' };

export default function PageInspirations() {
  return <><Fil ici="Inspirations" /><section className="large"><h1 style={{ marginBottom: 22 }}>Chez vous, pièce par pièce</h1><Galerie /></section><Salon /></>;
}
