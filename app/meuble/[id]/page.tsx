import { notFound } from 'next/navigation';
import { Grille } from '@/composants/Carte';
import { Fiche } from '@/composants/Fiche';
import { Fil } from '@/composants/Fil';
import { CATEGORIES } from '@/contenu/rayons';
import { chargerMeubles } from '@/lib/meubles';

type Props = { params: Promise<{ id: string }> };
const trouver = async ({ params }: Props) => { const { id } = await params; return chargerMeubles().find(m => m.id === id) ?? notFound(); };

export const dynamicParams = false;
export const generateStaticParams = () => chargerMeubles().map(m => ({ id: m.id }));
export const generateMetadata = async (props: Props) => { const m = await trouver(props); return { title: m.nom, description: `${m.nom} : ${m.type}.` }; };

export default async function PageMeuble(props: Props) {
  const m = await trouver(props), tous = chargerMeubles().filter(x => x !== m);
  const categorie = CATEGORIES.find(c => c.id === m.categorie)!;
  const proches = [...tous.filter(x => x.categorie === m.categorie), ...tous.filter(x => x.categorie !== m.categorie)].slice(0, 4);
  return (
    <>
      <Fil liens={[{ nom: categorie.nom, href: `/${categorie.id}` }]} ici={m.nom} />
      <Fiche m={m} />
      <section className="large" style={{ paddingBottom: 72 }}><h2 style={{ marginBottom: 24 }}>À voir aussi</h2><Grille meubles={proches} /></section>
    </>
  );
}
