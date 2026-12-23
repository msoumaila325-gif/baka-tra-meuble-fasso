'use client';

import Image from 'next/image';
import { useState } from 'react';
import { SCENE } from '@/contenu/accueil';
import { nomCouleur, photo } from '@/lib/photos';
import { messageListe } from '@/lib/whatsapp';
import { useBoutique } from './Boutique';
import { BoutonWhatsapp, LienMeuble } from './Liens';

/** Une grande photo de salon avec des numéros à toucher pour retrouver chaque meuble. */
export function Salon() {
  const { meubles } = useBoutique();
  const [actif, setActif] = useState(SCENE[0].id);
  const poses = SCENE.map((s, i) => ({ ...s, numero: i + 1, m: meubles.find(m => m.id === s.id)! }));
  return (
    <section className="salon bande" style={{ marginTop: 'clamp(40px,6vw,80px)' }}><div className="large">
      <div className="entete" data-entree><div><h2>Ce salon vous plaît&nbsp;?</h2><p>Touchez un numéro sur la photo pour retrouver le meuble.</p></div></div>
      <div className="photo" data-entree>
        <Image src="/images/scenes/salon-cuir.jpg" alt="Salon en bois avec un canapé en cuir cognac et un fauteuil gris" width={1800} height={960} sizes="(max-width:1240px) 100vw, 1240px" />
        {poses.map(s => <button key={s.id} className="point" aria-pressed={s.id === actif} aria-label={s.m.nom} style={{ left: `${s.x}%`, top: `${s.y}%` }} onClick={() => setActif(s.id)}>{s.numero}</button>)}
      </div>
      <div className="choix">
        {poses.map(s => (
          <article key={s.id} className={s.id === actif ? 'actif' : ''}><Image src={photo(s.m, s.couleur)} alt="" width={120} height={96} />
            <div><h3>{s.numero}. <LienMeuble id={s.id} couleur={s.couleur}>{s.m.nom}</LienMeuble></h3><p className="sous">{nomCouleur(s.couleur)}</p></div></article>
        ))}
        <div><BoutonWhatsapp message={messageListe(poses.map(s => ({ nom: s.m.nom, couleur: s.couleur })))}>Demander ce salon</BoutonWhatsapp></div>
      </div>
    </div></section>
  );
}
