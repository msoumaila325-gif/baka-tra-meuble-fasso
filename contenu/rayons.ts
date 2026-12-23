import type { Vue } from '@/lib/types';

/* Les menus du site. photo : [meuble, couleur]. */
export const CATEGORIES = [
  { id: 'canapes', nom: 'Canapés', photo: ['sikasso', 'beige'] },
  { id: 'fauteuils', nom: 'Fauteuils et chaises', photo: ['mopti', 'beige'] },
  { id: 'tables', nom: 'Tables', photo: ['kita', 'beige'] },
  { id: 'lits', nom: 'Lits et chevets', photo: ['bandiagara', 'noyer'] },
  { id: 'rangements', nom: 'Rangements', photo: ['douentza', 'brun'] },
  { id: 'bureaux', nom: 'Bureaux', photo: ['kati', 'chene'] }
] as const satisfies readonly { id: string; nom: string; photo: Vue }[];

export const PIECES = [
  { id: 'salon', nom: 'Salon', photo: ['sikasso', 'beige'] },
  { id: 'chambre', nom: 'Chambre', photo: ['tombouctou', 'gris'] },
  { id: 'salle-a-manger', nom: 'Salle à manger', photo: ['san', 'chene'] },
  { id: 'bureau', nom: 'Bureau', photo: ['fana', 'brun'] }
] as const satisfies readonly { id: string; nom: string; photo: Vue }[];

/* Matières mises en avant sur l'accueil. */
export const MATIERES = [
  { id: 'bois', nom: 'Bois', titre: 'Meubles en bois', photo: ['san', 'chene'] },
  { id: 'velours', nom: 'Velours', titre: 'Meubles en velours', photo: ['koulouba', 'vert'] },
  { id: 'tissu', nom: 'Tissu', titre: 'Meubles en tissu', photo: ['segou', 'gris'] },
  { id: 'cuir', nom: 'Cuir', titre: 'Meubles en cuir', photo: ['kayes', 'cognac'] }
] as const satisfies readonly { id: string; nom: string; titre: string; photo: Vue }[];
