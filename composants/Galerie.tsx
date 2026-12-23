'use client';

import Image from 'next/image';
import { useRef, useState } from 'react';
import { GALERIE } from '@/contenu/accueil';
import { PIECES } from '@/contenu/rayons';
import { trier } from '@/lib/animations';
import { photo } from '@/lib/photos';
import { useBoutique } from './Boutique';
import { LienMeuble } from './Liens';

/** Les photos d'inspiration, à trier par pièce. */
export function Galerie() {
  const { meubles } = useBoutique();
  const grille = useRef<HTMLDivElement>(null);
  const [piece, setPiece] = useState('');
  const choisir = (id: string) => { setPiece(id); trier(grille.current!, x => !id || x.dataset.dans === id); };
  return (
    <>
      <div className="pieces" role="group" aria-label="Pièce">
        {[{ id: '', nom: 'Tous' }, ...PIECES].map(p => <button key={p.id} aria-pressed={p.id === piece} onClick={() => choisir(p.id)}>{p.nom}</button>)}
      </div>
      <div className="galerie-pieces" ref={grille} data-suite>
        {GALERIE.map(({ vue: [id, couleur], piece }) => {
          const m = meubles.find(x => x.id === id)!;
          return <LienMeuble key={id + couleur} id={id} couleur={couleur} data-dans={piece}><Image src={photo(m, couleur, 2)} alt="" width={600} height={600} sizes="(max-width:640px) 50vw, 310px" /><span>{m.nom}</span></LienMeuble>;
        })}
      </div>
    </>
  );
}
