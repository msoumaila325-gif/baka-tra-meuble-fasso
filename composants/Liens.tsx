'use client';

import Link from 'next/link';
import type { ComponentProps, ReactNode } from 'react';
import { lienWhatsapp } from '@/lib/whatsapp';
import type { Couleur, IdMeuble } from '@/lib/types';
import { useBoutique } from './Boutique';
import { Suite, Whatsapp } from './Icones';

/** Lien vers la fiche d'un meuble, dans une couleur précise si on la donne. */
export function LienMeuble({ id, couleur, ...reste }: { id: IdMeuble; couleur?: Couleur } & Omit<ComponentProps<typeof Link>, 'href' | 'id'>) {
  const { choisirCouleur } = useBoutique();
  return <Link href={`/meuble/${id}`} onNavigate={() => { if (couleur) choisirCouleur(id, couleur); }} {...reste} />;
}

/** Lien en forme de bouton, avec une flèche. */
export const Bouton = ({ href, classe = 'plein', children }: { href: string; classe?: string; children: ReactNode }) => (
  <Link className={classe} href={href}>{children}<Suite /></Link>
);

export const BoutonWhatsapp = ({ message, children }: { message: string; children: ReactNode }) => (
  <a className="plein wa" href={lienWhatsapp(message)} target="_blank" rel="noopener"><Whatsapp />{children}</a>
);
