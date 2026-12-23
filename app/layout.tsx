import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import type { ReactNode } from 'react';
import { Boutique } from '@/composants/Boutique';
import { Entete } from '@/composants/Entete';
import { CATEGORIES, PIECES } from '@/contenu/rayons';
import { REGLAGES } from '@/contenu/reglages';
import { chargerMeubles } from '@/lib/meubles';
import './globals.css';

export const metadata: Metadata = {
  title: { default: REGLAGES.nom, template: `%s, ${REGLAGES.nom}` },
  description: 'Canapés, lits, tables, rangements et bureaux. Choisissez vos meubles et leurs couleurs, puis écrivez-nous sur WhatsApp.',
  icons: '/images/logo/favicon.png'
};

const liens = (liste: readonly { id: string; nom: string }[]) => <ul>{liste.map(x => <li key={x.id}><Link href={`/${x.id}`}>{x.nom}</Link></li>)}</ul>;

export default function Site({ children }: { children: ReactNode }) {
  return (
    <html lang="fr"><body>
      <a className="saut" href="#contenu">Aller au contenu</a>
      <div className="demo"><div className="large"><p>Site de démonstration : les meubles et les photos sont des exemples.</p><p>Choisissez, puis écrivez-nous sur WhatsApp</p></div></div>
      <Boutique meubles={chargerMeubles()}>
        <Entete />
        <main id="contenu" tabIndex={-1}>{children}</main>
      </Boutique>
      <footer>
        <div className="large pied">
          <div><Image src="/images/logo/logo.png" width={96} height={96} alt={`Logo ${REGLAGES.nom}`} /><p>Des meubles pour le salon, la chambre, la salle à manger et le bureau.</p></div>
          <div><h2>Meubles</h2>{liens(CATEGORIES)}</div>
          <div><h2>Pièces</h2>{liens(PIECES)}</div>
          <div><h2>Le magasin</h2>
            {liens([{ id: 'nouveautes', nom: 'Nouveautés' }, { id: 'inspirations', nom: 'Inspirations' }, { id: 'selection', nom: 'Ma sélection' }, { id: 'contact', nom: 'Contact' }])}
            <p>L’adresse, le téléphone et les horaires viendront ici.</p></div>
        </div>
        <p className="large credit">Photos provisoires : <a href="https://amazon-berkeley-objects.s3.amazonaws.com/index.html">Amazon Berkeley Objects</a>, Amazon.com, recadrées, licence <a href="https://creativecommons.org/licenses/by/4.0/">CC BY 4.0</a>.</p>
      </footer>
    </body></html>
  );
}
