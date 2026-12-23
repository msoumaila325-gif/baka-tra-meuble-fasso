import Link from 'next/link';

export const metadata = { title: 'Page introuvable' };

export default function Introuvable() {
  return <div className="large bande"><div className="vide"><h1>Cette page n’existe pas</h1><p>Le meuble a peut-être été retiré du site.</p><Link className="plein" href="/catalogue">Voir les meubles</Link></div></div>;
}
