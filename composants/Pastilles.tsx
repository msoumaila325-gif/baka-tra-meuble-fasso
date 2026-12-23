'use client';

import type { CSSProperties } from 'react';
import { COULEURS } from '@/contenu/couleurs';
import type { Couleur, MeubleAvecPhotos } from '@/lib/types';
import { useBoutique } from './Boutique';

export const teinte = (c: Couleur) => ({ '--c': COULEURS[c].teinte }) as CSSProperties;

/** Les pastilles de couleur d'un meuble. */
export function Pastilles({ m }: { m: MeubleAvecPhotos }) {
  const { couleurDe, choisirCouleur } = useBoutique();
  return (
    <div className="nuances" role="group" aria-label="Couleur">
      {m.couleurs.map(c => (
        <button key={c} className="nuance" data-couleur={c} aria-pressed={c === couleurDe(m)} aria-label={COULEURS[c].nom} title={COULEURS[c].nom} onClick={() => choisirCouleur(m.id, c)}>
          <i style={teinte(c)} />
        </button>
      ))}
    </div>
  );
}
