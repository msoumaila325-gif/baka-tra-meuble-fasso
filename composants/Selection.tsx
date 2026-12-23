'use client';

import Image from 'next/image';
import Link from 'next/link';
import { nomCouleur, photo } from '@/lib/photos';
import { messageListe } from '@/lib/whatsapp';
import { useBoutique } from './Boutique';
import { BoutonWhatsapp, LienMeuble } from './Liens';

export function Selection() {
  const { meubles, selection, retirer } = useBoutique();
  const choisis = selection.map(c => ({ ...c, m: meubles.find(m => m.id === c.id)! }));
  if (!choisis.length) return (
    <div className="large bande"><div className="vide"><h2>Rien pour le moment</h2><p>Touchez le cœur d’un meuble pour l’ajouter ici.</p><Link className="plein" href="/catalogue">Voir les meubles</Link></div></div>
  );
  return (
    <div className="large choisis">
      <div>
        {choisis.map(c => (
          <article key={c.id + c.couleur} className="article">
            <LienMeuble className="fond" id={c.id} couleur={c.couleur} tabIndex={-1} aria-hidden="true"><Image src={photo(c.m, c.couleur)} alt="" width={150} height={120} /></LienMeuble>
            <div><h3><LienMeuble id={c.id} couleur={c.couleur}>{c.m.nom}</LienMeuble></h3><p className="sous">{nomCouleur(c.couleur)}</p></div>
            <button className="lien" aria-label={`Retirer ${c.m.nom}`} onClick={() => retirer(c)}>Retirer</button>
          </article>
        ))}
      </div>
      <aside className="resume"><h2>{choisis.length} meuble{choisis.length > 1 && 's'}</h2><p>WhatsApp s’ouvre avec cette liste déjà écrite. Nous vous répondons dans la discussion.</p>
        <BoutonWhatsapp message={messageListe(choisis.map(c => ({ nom: c.m.nom, couleur: c.couleur })))}>Envoyer sur WhatsApp</BoutonWhatsapp></aside>
    </div>
  );
}
