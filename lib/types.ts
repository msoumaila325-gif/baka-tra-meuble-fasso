import type { COULEURS } from '@/contenu/couleurs';
import type { MEUBLES } from '@/contenu/meubles';
import type { CATEGORIES, PIECES } from '@/contenu/rayons';

export type Couleur = keyof typeof COULEURS;
export type IdMeuble = (typeof MEUBLES)[number]['id'];
export type IdCategorie = (typeof CATEGORIES)[number]['id'];
export type IdPiece = (typeof PIECES)[number]['id'];

/** Une photo du site : le meuble et sa couleur. */
export type Vue = readonly [meuble: IdMeuble, couleur: Couleur];

/** Une ligne de contenu/meubles.ts. */
export type Meuble = {
  id: string;
  nom: string;
  type: string;
  categorie: 'canapes' | 'fauteuils' | 'tables' | 'lits' | 'rangements' | 'bureaux';
  pieces: readonly ('salon' | 'chambre' | 'salle-a-manger' | 'bureau')[];
  matiere: 'Bois' | 'Velours' | 'Tissu' | 'Cuir' | 'Métal';
  couleurs: readonly [Couleur, ...Couleur[]];
  nouveau?: boolean;
};

/** Un meuble avec les photos trouvées dans son dossier. */
export type MeubleAvecPhotos = Omit<Meuble, 'id'> & { id: IdMeuble; photos: Partial<Record<Couleur, string[]>> };

export type Choix = { id: IdMeuble; couleur: Couleur };
