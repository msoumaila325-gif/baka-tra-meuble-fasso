/* ------------------------------------------------------------------
   Tout ce que vous pouvez changer sans toucher au reste du site :
   le numéro WhatsApp, les catégories et la liste des meubles.
   Photos d'un meuble : images/produits/<id>/<couleur>-1.jpg (fond blanc),
   -2 (dans la pièce), -3 (détail), -4 (matière).
------------------------------------------------------------------- */
const REGLAGES = {
  nom: 'BAKA-TRA MEUBLE FASSO',
  whatsapp: '' // numéro avec indicatif, chiffres seulement, ex. '223XXXXXXXX'
};

const CATEGORIES = [
  { id: 'canapes', nom: 'Canapés', image: 'koulouba/vert' },
  { id: 'fauteuils', nom: 'Fauteuils et chaises', image: 'bougouni/brun' },
  { id: 'tables', nom: 'Tables', image: 'niono/noyer' },
  { id: 'lits', nom: 'Lits et chevets', image: 'tombouctou/vert' },
  { id: 'rangements', nom: 'Rangements', image: 'douentza/brun' },
  { id: 'bureaux', nom: 'Bureaux', image: 'kati/chene' }
];

const COULEURS = {
  vert: ['Vert', '#174f38'], bleu: ['Bleu', '#1f3b66'], turquoise: ['Turquoise', '#2f8f92'],
  jaune: ['Jaune', '#d3a51c'], bordeaux: ['Bordeaux', '#6b1737'], cognac: ['Cognac', '#b06a2c'],
  brun: ['Brun', '#55382d'], noyer: ['Noyer', '#7d4526'], chene: ['Chêne', '#c79a63'],
  beige: ['Beige', '#d3c6b1'], gris: ['Gris', '#8d8a86'], noir: ['Noir', '#26262a']
};

/* nouveau: true place le meuble dans la page Nouveautés. */
const MEUBLES = [
  { id: 'koulouba', nom: 'Canapé Koulouba', type: '3 places, velours', cat: 'canapes', mat: 'Velours', nouveau: true, couleurs: ['vert', 'bleu'] },
  { id: 'djoliba', nom: 'Canapé d’angle Djoliba', type: '5 places, méridienne', cat: 'canapes', mat: 'Velours', couleurs: ['bleu', 'beige'] },
  { id: 'segou', nom: 'Canapé d’angle Ségou', type: '4 places, tissu', cat: 'canapes', mat: 'Tissu', nouveau: true, couleurs: ['vert', 'bleu', 'gris'] },
  { id: 'badala', nom: 'Canapé Badala', type: '3 places, dossier capitonné', cat: 'canapes', mat: 'Tissu', nouveau: true, couleurs: ['jaune', 'gris'] },
  { id: 'kayes', nom: 'Canapé Kayes', type: '3 places, style chesterfield', cat: 'canapes', mat: 'Cuir', couleurs: ['cognac', 'bleu'] },
  { id: 'sikasso', nom: 'Canapé Sikasso', type: '3 places, tissu', cat: 'canapes', mat: 'Tissu', couleurs: ['bleu', 'beige'] },
  { id: 'mopti', nom: 'Fauteuil Mopti', type: 'Dossier arrondi, tissu', cat: 'fauteuils', mat: 'Tissu', nouveau: true, couleurs: ['bordeaux', 'bleu', 'beige'] },
  { id: 'bougouni', nom: 'Fauteuil Bougouni', type: 'Accoudoirs en bois', cat: 'fauteuils', mat: 'Cuir', couleurs: ['brun', 'gris'] },
  { id: 'kita', nom: 'Chaise Kita', type: 'Avec accoudoirs, pieds bois', cat: 'fauteuils', mat: 'Tissu', nouveau: true, couleurs: ['turquoise', 'bleu', 'beige'] },
  { id: 'niono', nom: 'Table à manger Niono', type: '6 personnes', cat: 'tables', mat: 'Bois', couleurs: ['noyer'] },
  { id: 'san', nom: 'Table à manger San', type: '8 personnes', cat: 'tables', mat: 'Bois', couleurs: ['chene'] },
  { id: 'gao', nom: 'Table basse Gao', type: 'Un tiroir, une niche', cat: 'tables', mat: 'Bois', nouveau: true, couleurs: ['chene'] },
  { id: 'kidal', nom: 'Table basse Kidal', type: 'Effet marbre, pieds métal', cat: 'tables', mat: 'Métal', couleurs: ['noir'] },
  { id: 'tombouctou', nom: 'Lit Tombouctou', type: '2 places, velours', cat: 'lits', mat: 'Velours', nouveau: true, couleurs: ['vert', 'bleu', 'gris'] },
  { id: 'bandiagara', nom: 'Lit Bandiagara', type: '2 places, bois marqueté', cat: 'lits', mat: 'Bois', couleurs: ['noyer'] },
  { id: 'macina', nom: 'Chevet Macina', type: '2 tiroirs', cat: 'lits', mat: 'Bois', couleurs: ['noyer'] },
  { id: 'nioro', nom: 'Commode Nioro', type: '6 tiroirs', cat: 'rangements', mat: 'Bois', couleurs: ['noyer'] },
  { id: 'douentza', nom: 'Buffet Douentza', type: '2 portes, filets dorés', cat: 'rangements', mat: 'Bois', nouveau: true, couleurs: ['brun'] },
  { id: 'koutiala', nom: 'Meuble TV Koutiala', type: '5 niches', cat: 'rangements', mat: 'Bois', couleurs: ['chene'] },
  { id: 'dire', nom: 'Armoire Diré', type: '4 portes, 2 miroirs', cat: 'rangements', mat: 'Bois', couleurs: ['chene'] },
  { id: 'hombori', nom: 'Bibliothèque Hombori', type: '5 étagères', cat: 'rangements', mat: 'Bois', couleurs: ['noyer'] },
  { id: 'banamba', nom: 'Étagère Banamba', type: 'Forme échelle', cat: 'rangements', mat: 'Métal', couleurs: ['chene'] },
  { id: 'kati', nom: 'Bureau Kati', type: '1 porte, 1 tiroir', cat: 'bureaux', mat: 'Bois', couleurs: ['chene'] },
  { id: 'fana', nom: 'Bureau Fana', type: 'Bois et métal', cat: 'bureaux', mat: 'Métal', couleurs: ['brun'] }
];

/* Meubles posés sur la grande photo du salon (positions en % de l'image). */
const SCENE = [
  { id: 'kayes', couleur: 'cognac', x: 66, y: 50 },
  { id: 'bougouni', couleur: 'gris', x: 11, y: 66 }
];

/* Grandes photos de l'accueil : fichier de images/scenes/, meuble, couleur, titre, bouton. */
const UNE = [
  ['koulouba-vert', 'koulouba', 'vert', 'Du velours vert au salon', 'Voir le canapé'],
  ['tombouctou-vert', 'tombouctou', 'vert', 'Une chambre où l’on se sent bien', 'Voir le lit'],
  ['san-chene', 'san', 'chene', 'Une grande table pour la famille', 'Voir la table'],
  ['badala-jaune', 'badala', 'jaune', 'Un canapé couleur soleil', 'Voir le canapé']
];

/* Le meuble dont on change la couleur sur l'accueil (même pièce photographiée dans chaque couleur). */
const AMBIANCE = 'mopti';

/* Photos d'inspiration : [meuble, couleur, pièce]. */
const GALERIE = [
  ['badala', 'jaune', 'Salon'], ['tombouctou', 'gris', 'Chambre'], ['niono', 'noyer', 'Salle à manger'], ['kati', 'chene', 'Bureau'],
  ['koulouba', 'bleu', 'Salon'], ['bandiagara', 'noyer', 'Chambre'], ['kita', 'turquoise', 'Salle à manger'], ['bougouni', 'gris', 'Salon'],
  ['fana', 'brun', 'Bureau'], ['segou', 'gris', 'Salon'], ['macina', 'noyer', 'Chambre'], ['kita', 'bleu', 'Salle à manger']
];
