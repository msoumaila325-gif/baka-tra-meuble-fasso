import type { Meuble } from '@/lib/types';

/* ------------------------------------------------------------------
   LES MEUBLES DU SITE

   Pour ajouter un meuble :
   1. Créez un dossier à son nom dans public/images/produits/
      (en minuscules, sans accent ni espace), par exemple « segou ».
   2. Mettez-y ses photos, nommées couleur-numéro : vert-1.jpg, vert-2.jpg…
      La photo 1 est celle des listes, la 2 apparaît au survol.
      Mettez autant de photos que vous voulez (.jpg, .png ou .webp).
   3. Copiez une ligne ci-dessous et changez les textes.
      id est le nom du dossier.

   Une couleur qui n'existe pas encore s'ajoute dans contenu/couleurs.ts.
------------------------------------------------------------------- */
export const MEUBLES = [
  { id: 'koulouba', nom: 'Canapé Koulouba', type: '3 places, velours', categorie: 'canapes', pieces: ['salon'], matiere: 'Velours', couleurs: ['vert', 'bleu'], nouveau: true },
  { id: 'djoliba', nom: 'Canapé d’angle Djoliba', type: '5 places, méridienne', categorie: 'canapes', pieces: ['salon'], matiere: 'Velours', couleurs: ['bleu', 'beige'] },
  { id: 'segou', nom: 'Canapé d’angle Ségou', type: '4 places, tissu', categorie: 'canapes', pieces: ['salon'], matiere: 'Tissu', couleurs: ['vert', 'bleu', 'gris'], nouveau: true },
  { id: 'badala', nom: 'Canapé Badala', type: '3 places, dossier capitonné', categorie: 'canapes', pieces: ['salon'], matiere: 'Tissu', couleurs: ['jaune', 'gris'], nouveau: true },
  { id: 'kayes', nom: 'Canapé Kayes', type: '3 places, style chesterfield', categorie: 'canapes', pieces: ['salon'], matiere: 'Cuir', couleurs: ['cognac', 'bleu'] },
  { id: 'sikasso', nom: 'Canapé Sikasso', type: '3 places, tissu', categorie: 'canapes', pieces: ['salon'], matiere: 'Tissu', couleurs: ['bleu', 'beige'] },
  { id: 'mopti', nom: 'Fauteuil Mopti', type: 'Dossier arrondi, tissu', categorie: 'fauteuils', pieces: ['salon'], matiere: 'Tissu', couleurs: ['bordeaux', 'bleu', 'beige'], nouveau: true },
  { id: 'bougouni', nom: 'Fauteuil Bougouni', type: 'Accoudoirs en bois', categorie: 'fauteuils', pieces: ['salon'], matiere: 'Cuir', couleurs: ['brun', 'gris'] },
  { id: 'kita', nom: 'Chaise Kita', type: 'Avec accoudoirs, pieds bois', categorie: 'fauteuils', pieces: ['salle-a-manger'], matiere: 'Tissu', couleurs: ['turquoise', 'bleu', 'beige'], nouveau: true },
  { id: 'niono', nom: 'Table à manger Niono', type: '6 personnes', categorie: 'tables', pieces: ['salle-a-manger'], matiere: 'Bois', couleurs: ['noyer'] },
  { id: 'san', nom: 'Table à manger San', type: '8 personnes', categorie: 'tables', pieces: ['salle-a-manger'], matiere: 'Bois', couleurs: ['chene'] },
  { id: 'gao', nom: 'Table basse Gao', type: 'Un tiroir, une niche', categorie: 'tables', pieces: ['salon'], matiere: 'Bois', couleurs: ['chene'], nouveau: true },
  { id: 'kidal', nom: 'Table basse Kidal', type: 'Effet marbre, pieds métal', categorie: 'tables', pieces: ['salon'], matiere: 'Métal', couleurs: ['noir'] },
  { id: 'tombouctou', nom: 'Lit Tombouctou', type: '2 places, velours', categorie: 'lits', pieces: ['chambre'], matiere: 'Velours', couleurs: ['vert', 'bleu', 'gris'], nouveau: true },
  { id: 'bandiagara', nom: 'Lit Bandiagara', type: '2 places, bois marqueté', categorie: 'lits', pieces: ['chambre'], matiere: 'Bois', couleurs: ['noyer'] },
  { id: 'macina', nom: 'Chevet Macina', type: '2 tiroirs', categorie: 'lits', pieces: ['chambre'], matiere: 'Bois', couleurs: ['noyer'] },
  { id: 'nioro', nom: 'Commode Nioro', type: '6 tiroirs', categorie: 'rangements', pieces: ['chambre'], matiere: 'Bois', couleurs: ['noyer'] },
  { id: 'douentza', nom: 'Buffet Douentza', type: '2 portes, filets dorés', categorie: 'rangements', pieces: ['salle-a-manger'], matiere: 'Bois', couleurs: ['brun'], nouveau: true },
  { id: 'koutiala', nom: 'Meuble TV Koutiala', type: '5 niches', categorie: 'rangements', pieces: ['salon'], matiere: 'Bois', couleurs: ['chene'] },
  { id: 'dire', nom: 'Armoire Diré', type: '4 portes, 2 miroirs', categorie: 'rangements', pieces: ['chambre'], matiere: 'Bois', couleurs: ['chene'] },
  { id: 'hombori', nom: 'Bibliothèque Hombori', type: '5 étagères', categorie: 'rangements', pieces: ['salon', 'bureau'], matiere: 'Bois', couleurs: ['noyer'] },
  { id: 'banamba', nom: 'Étagère Banamba', type: 'Forme échelle', categorie: 'rangements', pieces: ['salon', 'bureau'], matiere: 'Métal', couleurs: ['chene'] },
  { id: 'kati', nom: 'Bureau Kati', type: '1 porte, 1 tiroir', categorie: 'bureaux', pieces: ['bureau'], matiere: 'Bois', couleurs: ['chene'] },
  { id: 'fana', nom: 'Bureau Fana', type: 'Bois et métal', categorie: 'bureaux', pieces: ['bureau'], matiere: 'Métal', couleurs: ['brun'] }
] as const satisfies readonly Meuble[];
