import type { Couleur, IdMeuble, IdPiece, Vue } from '@/lib/types';

/* Grandes photos de l'accueil.
   photo : fichier de public/images/scenes/ ; mot : le texte écrit à la main sur la photo (\n pour aller à la ligne). */
export const UNE = [
  { photo: 'djoliba-beige.jpg', description: 'Canapé d’angle Djoliba, beige', sur: 'Le salon', titre: 'Des meubles pour une maison où l’on est bien', texte: 'Regardez les photos, choisissez vos couleurs, écrivez-nous.', bouton: 'Voir les meubles', lien: '/catalogue', mot: 'Bienvenue\nà la maison' },
  { photo: 'san-chene.jpg', description: 'Table à manger San, chêne', sur: 'La salle à manger', titre: 'Une grande table pour toute la famille', texte: 'Des tables en bois et des chaises à assortir.', bouton: 'Voir la salle à manger', lien: '/salle-a-manger', mot: 'À table\u00a0!' },
  { photo: 'tombouctou-vert.jpg', description: 'Lit Tombouctou, vert', sur: 'La chambre', titre: 'Un lit de velours vert pour bien dormir', texte: 'Le lit Tombouctou existe aussi en bleu et en gris.', bouton: 'Voir la chambre', lien: '/chambre', mot: 'Bonne nuit' }
];

/* Le meuble dont on change la couleur sur l'accueil : sa photo 2 doit montrer la même pièce dans chaque couleur. */
export const AMBIANCE: IdMeuble = 'mopti';

/* Accueil : les 4 petites photos du bloc idées, puis la rangée de 6 photos. */
export const IDEES: Vue[] = [['koulouba', 'vert'], ['badala', 'jaune'], ['segou', 'gris'], ['kati', 'chene']];
export const EN_SITUATION: Vue[] = [['kita', 'turquoise'], ['sikasso', 'bleu'], ['hombori', 'noyer'], ['bougouni', 'gris'], ['bandiagara', 'noyer'], ['fana', 'brun']];

/* Page Inspirations. */
export const GALERIE: { vue: Vue; piece: IdPiece }[] = [
  { vue: ['badala', 'jaune'], piece: 'salon' }, { vue: ['tombouctou', 'gris'], piece: 'chambre' },
  { vue: ['niono', 'noyer'], piece: 'salle-a-manger' }, { vue: ['kati', 'chene'], piece: 'bureau' },
  { vue: ['koulouba', 'bleu'], piece: 'salon' }, { vue: ['bandiagara', 'noyer'], piece: 'chambre' },
  { vue: ['kita', 'turquoise'], piece: 'salle-a-manger' }, { vue: ['bougouni', 'gris'], piece: 'salon' },
  { vue: ['fana', 'brun'], piece: 'bureau' }, { vue: ['segou', 'gris'], piece: 'salon' },
  { vue: ['macina', 'noyer'], piece: 'chambre' }, { vue: ['kita', 'bleu'], piece: 'salle-a-manger' }
];

/* Meubles posés sur la grande photo du salon (x et y en % de l'image). */
export const SCENE: { id: IdMeuble; couleur: Couleur; x: number; y: number }[] = [
  { id: 'kayes', couleur: 'cognac', x: 66, y: 50 },
  { id: 'bougouni', couleur: 'gris', x: 11, y: 66 }
];
