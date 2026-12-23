import { readdirSync } from 'node:fs';
import { join } from 'node:path';
import { cache } from 'react';
import { MEUBLES } from '@/contenu/meubles';
import { CATEGORIES, MATIERES, PIECES } from '@/contenu/rayons';
import type { Meuble, MeubleAvecPhotos, IdMeuble } from './types';

const DOSSIER = join(process.cwd(), 'public/images/produits');

/** Les meubles, avec les photos présentes dans public/images/produits/<id>/. */
export const chargerMeubles = cache((): MeubleAvecPhotos[] => MEUBLES.map(m => {
  let fichiers: string[];
  try { fichiers = readdirSync(join(DOSSIER, m.id)); }
  catch { throw new Error(`Le dossier public/images/produits/${m.id} n'existe pas (meuble « ${m.nom} »).`); }

  const photos: MeubleAvecPhotos['photos'] = {};
  for (const couleur of m.couleurs) {
    const numero = (f: string) => Number(f.match(new RegExp(`^${couleur}-(\\d+)\\.(jpe?g|png|webp)$`, 'i'))?.[1] ?? 0);
    photos[couleur] = fichiers.filter(numero).sort((a, b) => numero(a) - numero(b)).map(f => `/images/produits/${m.id}/${f}`);
    if (!photos[couleur].length) throw new Error(`Il manque la photo ${couleur}-1.jpg dans public/images/produits/${m.id} (meuble « ${m.nom} »).`);
  }
  return { ...m, photos };
}));

export const trouverMeuble = (id: IdMeuble) => chargerMeubles().find(m => m.id === id)!;

/** Les pages de liste : tous les meubles, une catégorie, une pièce ou une matière. */
type Liste = { id: string; nom: string; garder: (m: Meuble) => boolean };
export const LISTES: Liste[] = [
  { id: 'catalogue', nom: 'Tous les meubles', garder: () => true },
  ...CATEGORIES.map(c => ({ id: c.id, nom: c.nom, garder: (m: Meuble) => m.categorie === c.id })),
  ...PIECES.map(p => ({ id: p.id, nom: p.nom, garder: (m: Meuble) => m.pieces.includes(p.id) })),
  ...MATIERES.map(x => ({ id: x.id, nom: x.titre, garder: (m: Meuble) => m.matiere === x.nom }))
];
