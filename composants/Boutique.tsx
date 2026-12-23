'use client';

import Link from 'next/link';
import { createContext, useContext, useEffect, useRef, useState, type ReactNode } from 'react';
import type { Choix, Couleur, IdMeuble, MeubleAvecPhotos } from '@/lib/types';

const CLE = 'bt-selection';

type Boutique = {
  meubles: MeubleAvecPhotos[];
  selection: Choix[];
  couleurDe: (m: MeubleAvecPhotos) => Couleur;
  choisirCouleur: (id: IdMeuble, couleur: Couleur) => void;
  estChoisi: (m: MeubleAvecPhotos) => boolean;
  /** Ajoute le meuble dans sa couleur affichée, ou l'enlève. Répond true si c'est un ajout. */
  basculer: (m: MeubleAvecPhotos) => boolean;
  retirer: (c: Choix) => void;
};
const Contexte = createContext<Boutique | null>(null);
export const useBoutique = () => useContext(Contexte)!;

/** Garde la sélection du visiteur (dans son navigateur) et la couleur affichée de chaque meuble. */
export function Boutique({ meubles, children }: { meubles: MeubleAvecPhotos[]; children: ReactNode }) {
  const [selection, setSelection] = useState<Choix[]>([]);
  const [couleurs, setCouleurs] = useState<Partial<Record<IdMeuble, Couleur>>>({});
  const [annonce, setAnnonce] = useState('');
  const minuterie = useRef<ReturnType<typeof setTimeout>>(undefined);

  useEffect(() => {
    try {
      const lue: Choix[] = JSON.parse(localStorage.getItem(CLE) ?? '[]');
      setSelection(lue.filter(c => meubles.some(m => m.id === c.id && m.couleurs.includes(c.couleur))));
    } catch { /* navigation privée ou contenu illisible : on part d'une liste vide */ }
  }, [meubles]);

  const garder = (liste: Choix[]) => {
    setSelection(liste);
    try { localStorage.setItem(CLE, JSON.stringify(liste)); } catch { /* idem */ }
  };
  const couleurDe = (m: MeubleAvecPhotos) => couleurs[m.id] ?? m.couleurs[0];
  const estChoisi = (m: MeubleAvecPhotos) => selection.some(c => c.id === m.id && c.couleur === couleurDe(m));
  const retirer = (c: Choix) => garder(selection.filter(x => x.id !== c.id || x.couleur !== c.couleur));

  const valeur: Boutique = {
    meubles, selection, couleurDe, estChoisi, retirer,
    choisirCouleur: (id, couleur) => setCouleurs(avant => ({ ...avant, [id]: couleur })),
    basculer: m => {
      const choix = { id: m.id, couleur: couleurDe(m) };
      if (estChoisi(m)) { retirer(choix); return false; }
      garder([...selection, choix]);
      setAnnonce(m.nom);
      clearTimeout(minuterie.current); minuterie.current = setTimeout(() => setAnnonce(''), 4500);
      return true;
    }
  };
  return (
    <Contexte value={valeur}>
      {children}
      <div id="annonce" role="status" aria-live="polite" className={annonce && 'vu'}>
        {annonce && <>{annonce} ajouté. <Link href="/selection" onClick={() => setAnnonce('')}>Voir ma sélection</Link></>}
      </div>
    </Contexte>
  );
}
