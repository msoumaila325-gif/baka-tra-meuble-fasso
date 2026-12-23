import Link from 'next/link';
import { Fragment } from 'react';

/** Le chemin en haut de page : Accueil / Canapés / Canapé Ségou. */
export const Fil = ({ liens = [], ici }: { liens?: { nom: string; href: string }[]; ici: string }) => (
  <nav className="fil large" aria-label="Fil d’Ariane"><Link href="/">Accueil</Link>{liens.map(l => <Fragment key={l.href}> / <Link href={l.href}>{l.nom}</Link></Fragment>)} / {ici}</nav>
);
