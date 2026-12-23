import { notFound } from 'next/navigation';
import { Catalogue } from '@/composants/Catalogue';
import { Fil } from '@/composants/Fil';
import { chargerMeubles, LISTES } from '@/lib/meubles';

type Props = { params: Promise<{ liste: string }> };
const trouver = async ({ params }: Props) => { const { liste } = await params; return LISTES.find(l => l.id === liste) ?? notFound(); };

export const dynamicParams = false;
export const generateStaticParams = () => LISTES.map(l => ({ liste: l.id }));
export const generateMetadata = async (props: Props) => ({ title: (await trouver(props)).nom });

export default async function PageListe(props: Props) {
  const { nom, garder } = await trouver(props);
  return <><Fil ici={nom} /><div className="large"><h1>{nom}</h1></div><Catalogue meubles={chargerMeubles().filter(garder)} /></>;
}
