import { COULEURS } from '@/contenu/couleurs';
import type { Couleur, MeubleAvecPhotos } from './types';

/** La photo numéro n d'un meuble ; à défaut, sa première photo. */
export function photo(m: MeubleAvecPhotos, couleur: Couleur, n = 1): string {
  const liste = m.photos[couleur] ?? m.photos[m.couleurs[0]]!;
  return liste[n - 1] ?? liste[0];
}

export const nomCouleur = (c: Couleur) => COULEURS[c].nom;
